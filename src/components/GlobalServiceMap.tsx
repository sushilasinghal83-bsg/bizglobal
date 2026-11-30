import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  geoDistance,
  geoGraticule,
  geoInterpolate,
  geoOrthographic,
  geoPath,
} from 'd3-geo';
import type { Feature, LineString } from 'geojson';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import { Globe2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  JURISDICTIONS,
  type Jurisdiction,
  type RegionName,
} from '../data/jurisdictions';
import { EASE_LUX, SPRING_SNAPPY } from './MotionPrimitives';

interface GlobalServiceMapProps {
  isDark: boolean;
  onSelectCountry: (slug: string) => void;
  activeRegion: 'All' | RegionName;
  onChangeRegion: (region: 'All' | RegionName) => void;
}

interface CountryPin {
  country: Jurisdiction;
  coords: [number, number];
  isBeacon: boolean;
}

interface CorridorArc {
  key: string;
  feature: Feature<LineString>;
  phaseOffset: number;
  isBridge: boolean;
}

interface HoveredPinState {
  country: Jurisdiction;
  screenX: number;
  screenY: number;
}

// Accurate [longitude, latitude] coordinates for all 18 BSG service locations
const COUNTRY_COORDS: Record<string, [number, number]> = {
  // Asia (8)
  india: [77.59, 12.97],
  singapore: [103.82, 1.35],
  'hong-kong': [114.17, 22.32],
  china: [121.47, 31.23],
  thailand: [100.5, 13.75],
  indonesia: [106.85, -6.21],
  vietnam: [106.63, 10.82],
  philippines: [120.98, 14.6],

  // Europe (5)
  'united-kingdom': [-0.12, 51.5],
  germany: [8.68, 50.11],
  netherlands: [4.9, 52.37],
  estonia: [24.75, 59.44],
  russia: [37.62, 55.75],

  // North America (2)
  'united-states': [-74.0, 40.71],
  canada: [-79.38, 43.65],

  // Middle East (1)
  'united-arab-emirates': [55.27, 25.2],

  // Africa (1)
  mauritius: [57.5, -20.16],

  // Oceania (1)
  australia: [151.21, -33.87],
};

// Highlighted peer-to-peer global financial beacons across all 6 regions
const GLOBAL_BEACON_SLUGS = new Set([
  'united-states',
  'canada',
  'united-kingdom',
  'germany',
  'netherlands',
  'russia',
  'united-arab-emirates',
  'india',
  'singapore',
  'hong-kong',
  'china',
  'mauritius',
  'australia',
]);

// Trans-oceanic great-circle bridges added atop the 18-node spherical spanning tree
const TRANS_OCEANIC_BRIDGES: Array<[string, string]> = [
  ['united-states', 'united-kingdom'],
  ['china', 'united-states'],
  ['singapore', 'australia'],
  ['united-arab-emirates', 'mauritius'],
];

const REGION_OPTIONS: Array<'All' | RegionName> = [
  'All',
  'Asia',
  'Europe',
  'North America',
  'Middle East',
  'Africa',
  'Oceania',
];

// Geographic center [lon, lat] for smoothly spinning the globe to face each region
const REGION_FOCUS_COORDS: Record<RegionName, [number, number]> = {
  Asia: [105, 16],
  Europe: [14, 54],
  'North America': [-77, 42],
  'Middle East': [55, 25],
  Africa: [57, -20],
  Oceania: [151, -33],
};

type Quat = [number, number, number, number];
const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function normalizeLon(lon: number): number {
  return ((((lon + 180) % 360) + 360) % 360) - 180;
}

function normalizeQuat(q: Quat): Quat {
  const len = Math.hypot(q[0], q[1], q[2], q[3]) || 1;
  return [q[0] / len, q[1] / len, q[2] / len, q[3] / len];
}

function multiplyQuat(a: Quat, b: Quat): Quat {
  return [
    a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
    a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
    a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
    a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0],
  ];
}

// Convert d3-geo Euler angles [lambda, phi, gamma] (degrees) to unit quaternion
function eulerToQuat(lambda: number, phi: number, gamma = 0): Quat {
  const l = (lambda * DEG_TO_RAD) / 2;
  const p = (phi * DEG_TO_RAD) / 2;
  const g = (gamma * DEG_TO_RAD) / 2;
  const cl = Math.cos(l);
  const sl = Math.sin(l);
  const cp = Math.cos(p);
  const sp = Math.sin(p);
  const cg = Math.cos(g);
  const sg = Math.sin(g);

  return normalizeQuat([
    cg * cp * cl + sg * sp * sl,
    sg * cp * cl - cg * sp * sl,
    -cg * sp * cl - sg * cp * sl,
    -sg * sp * cl + cg * cp * sl,
  ]);
}

// Convert unit quaternion back to d3-geo Euler angles [lambda, phi, gamma] (degrees)
function quatToEuler(q: Quat): [number, number, number] {
  const [w, x, y, z] = q;
  const sinP = clamp(-2 * (x * z + w * y), -1, 1);
  if (Math.abs(sinP) >= 0.999999) {
    const l = Math.atan2(2 * (x * y + w * z), 1 - 2 * (x * x + z * z)) * RAD_TO_DEG;
    return [l, Math.sign(sinP) * 90, 0];
  }
  const l = Math.atan2(2 * (w * z - x * y), 1 - 2 * (y * y + z * z)) * RAD_TO_DEG;
  const p = Math.asin(sinP) * RAD_TO_DEG;
  const g = Math.atan2(2 * (w * x - y * z), 1 - 2 * (x * x + y * y)) * RAD_TO_DEG;
  return [l, p, g];
}

// Apply symmetric screen-space spin deltas (degrees) in horizontal (dX) and vertical (dY) axes
function applyScreenSpin(q: Quat, deltaHorizDeg: number, deltaVertDeg: number): Quat {
  let next = q;
  if (deltaHorizDeg !== 0) {
    const h = (deltaHorizDeg * DEG_TO_RAD) / 2;
    const qHoriz: Quat = [Math.cos(h), 0, 0, Math.sin(h)];
    next = multiplyQuat(qHoriz, next);
  }
  if (deltaVertDeg !== 0) {
    const v = (deltaVertDeg * DEG_TO_RAD) / 2;
    const qVert: Quat = [Math.cos(v), 0, -Math.sin(v), 0];
    next = multiplyQuat(qVert, next);
  }
  return normalizeQuat(next);
}

// Shortest-arc spherical linear interpolation between two unit quaternions
function slerpQuat(a: Quat, b: Quat, t: number): Quat {
  let dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
  let target: Quat = b;
  if (dot < 0) {
    dot = -dot;
    target = [-b[0], -b[1], -b[2], -b[3]];
  }
  if (dot > 0.9995) {
    return normalizeQuat([
      a[0] + t * (target[0] - a[0]),
      a[1] + t * (target[1] - a[1]),
      a[2] + t * (target[2] - a[2]),
      a[3] + t * (target[3] - a[3]),
    ]);
  }
  const theta0 = Math.acos(clamp(dot, -1, 1));
  const theta = theta0 * t;
  const sinTheta0 = Math.sin(theta0);
  const s0 = Math.cos(theta) - (dot * Math.sin(theta)) / sinTheta0;
  const s1 = Math.sin(theta) / sinTheta0;
  return normalizeQuat([
    s0 * a[0] + s1 * target[0],
    s0 * a[1] + s1 * target[1],
    s0 * a[2] + s1 * target[2],
    s0 * a[3] + s1 * target[3],
  ]);
}

/**
 * Computes a clean Minimum Spanning Tree using true spherical angular distance
 * so all 58 dots connect naturally around the globe (including Pacific neighbors across ±180°).
 */
function buildSphericalSpanningEdges(nodes: CountryPin[]): Array<[CountryPin, CountryPin]> {
  if (nodes.length < 2) return [];
  const visited = new Set<number>([0]);
  const edges: Array<[CountryPin, CountryPin]> = [];

  while (visited.size < nodes.length) {
    let bestFrom = -1;
    let bestTo = -1;
    let bestDist = Infinity;

    for (const u of visited) {
      for (let v = 0; v < nodes.length; v++) {
        if (visited.has(v)) continue;
        const dist = geoDistance(nodes[u].coords, nodes[v].coords);
        if (dist < bestDist) {
          bestDist = dist;
          bestFrom = u;
          bestTo = v;
        }
      }
    }

    if (bestFrom === -1 || bestTo === -1) break;
    visited.add(bestTo);
    const a = nodes[bestFrom];
    const b = nodes[bestTo];
    if (a.coords[0] <= b.coords[0]) {
      edges.push([a, b]);
    } else {
      edges.push([b, a]);
    }
  }

  return edges;
}

function buildGeodesicFeature(
  start: [number, number],
  end: [number, number]
): Feature<LineString> {
  const dist = geoDistance(start, end);
  const steps = Math.max(10, Math.min(30, Math.round(dist * 16)));
  const interpolator = geoInterpolate(start, end);
  const coordinates: Array<[number, number]> = [];
  for (let i = 0; i <= steps; i++) {
    coordinates.push(interpolator(i / steps));
  }
  return {
    type: 'Feature',
    properties: {},
    geometry: {
      type: 'LineString',
      coordinates,
    },
  };
}

function getFocusedRegionName(centerLon: number, centerLat: number): RegionName {
  let closest: RegionName = 'Europe';
  let minDist = Infinity;
  const center: [number, number] = [normalizeLon(centerLon), centerLat];
  (Object.keys(REGION_FOCUS_COORDS) as RegionName[]).forEach((region) => {
    const d = geoDistance(center, REGION_FOCUS_COORDS[region]);
    if (d < minDist) {
      minDist = d;
      closest = region;
    }
  });
  return closest;
}

function getGlobeRadius(width: number, height: number): number {
  return Math.min(width * 0.4, height * 0.43, 232);
}

function isPointInGlobeCircle(
  x: number,
  y: number,
  width: number,
  height: number
): boolean {
  const cx = width / 2;
  const cy = height / 2;
  const radius = getGlobeRadius(width, height);
  return Math.hypot(x - cx, y - cy) <= radius;
}

export function GlobalServiceMap({
  isDark,
  onSelectCountry,
  activeRegion,
  onChangeRegion,
}: GlobalServiceMapProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [hoveredPin, setHoveredPin] = useState<HoveredPinState | null>(null);
  const [isOverGlobe, setIsOverGlobe] = useState(false);
  const [viewingRegion, setViewingRegion] = useState<RegionName>('Middle East');
  const [stageBounds, setStageBounds] = useState<{ width: number; height: number }>({
    width: 960,
    height: 540,
  });

  // Memoize world landmass geometry, holographic 15° graticule, and 58 country pins once
  const { landFeatures, graticule, allPins, pinBySlug } = useMemo(() => {
    const topology = worldAtlas as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const countriesGeo = feature(topology, topology.objects.countries);
    // Filter Antarctica for cleaner executive globe proportions
    const visibleFeatures = countriesGeo.features.filter(
      (f) => String(f.id) !== '010'
    );

    const grat = geoGraticule().step([15, 15])();

    const pins: CountryPin[] = JURISDICTIONS.map((country) => ({
      country,
      coords: COUNTRY_COORDS[country.slug] || [0, 0],
      isBeacon: GLOBAL_BEACON_SLUGS.has(country.slug),
    }));

    const lookup = new Map<string, CountryPin>();
    pins.forEach((p) => lookup.set(p.country.slug, p));

    return {
      landFeatures: visibleFeatures,
      graticule: grat,
      allPins: pins,
      pinBySlug: lookup,
    };
  }, []);

  const matchesRegion = useCallback(
    (country: Jurisdiction) => {
      if (activeRegion === 'All') return true;
      return (
        country.region === activeRegion ||
        Boolean(country.additionalRegions?.includes(activeRegion))
      );
    },
    [activeRegion]
  );

  // Build flowing spherical geodesic corridors covering ALL active dots
  const activeCorridors = useMemo<CorridorArc[]>(() => {
    const regionPins =
      activeRegion === 'All'
        ? allPins
        : allPins.filter((p) => matchesRegion(p.country));

    if (regionPins.length < 2) return [];

    const edgeKeys = new Set<string>();
    const rawEdges = buildSphericalSpanningEdges(regionPins);
    const arcs: CorridorArc[] = [];

    rawEdges.forEach(([a, b]) => {
      const pairKey = [a.country.slug, b.country.slug].sort().join('--');
      if (edgeKeys.has(pairKey)) return;
      edgeKeys.add(pairKey);
      const midLon = (a.coords[0] + b.coords[0]) / 2;
      arcs.push({
        key: pairKey,
        feature: buildGeodesicFeature(a.coords, b.coords),
        phaseOffset: ((midLon + 180) / 360) * 64,
        isBridge: false,
      });
    });

    if (activeRegion === 'All') {
      TRANS_OCEANIC_BRIDGES.forEach(([fromSlug, toSlug], idx) => {
        const pairKey = [fromSlug, toSlug].sort().join('--');
        if (edgeKeys.has(pairKey)) return;
        const a = pinBySlug.get(fromSlug);
        const b = pinBySlug.get(toSlug);
        if (!a || !b) return;
        edgeKeys.add(pairKey);
        arcs.push({
          key: pairKey,
          feature: buildGeodesicFeature(a.coords, b.coords),
          phaseOffset: idx * 18,
          isBridge: true,
        });
      });
    }

    return arcs;
  }, [allPins, pinBySlug, activeRegion, matchesRegion]);

  const activeCount = useMemo(
    () => allPins.filter((p) => matchesRegion(p.country)).length,
    [allPins, matchesRegion]
  );

  // Mutable animation engine refs (zero React re-render overhead at 60fps)
  const animRef = useRef({
    quat: eulerToQuat(-34, -18, 0), // Start centered around Europe / Middle East / Africa / Asia-west
    velX: 0,
    velY: 0,
    targetQuat: null as Quat | null,
    pointerInside: false,
    pointerOverCircle: false,
    pointerX: 0,
    pointerY: 0,
    pointerMovedSinceTarget: false,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    lastPointerX: 0,
    lastPointerY: 0,
    dragDistance: 0,
    lockedSlug: null as string | null,
    lastTooltipX: -999,
    lastTooltipY: -999,
    lastRegionUpdateAt: 0,
    currentViewingRegion: 'Middle East' as RegionName,
    canvasWidth: 960,
    canvasHeight: 540,
    reducedMotion: false,
  });

  // Sync latest React props/data into ref for the 60fps loop
  const latestDataRef = useRef({
    isDark,
    activeRegion,
    activeCorridors,
    matchesRegion,
  });
  latestDataRef.current = { isDark, activeRegion, activeCorridors, matchesRegion };

  // Smoothly spin the globe to face the selected region whenever activeRegion changes
  useEffect(() => {
    const state = animRef.current;
    state.pointerMovedSinceTarget = false;

    if (activeRegion === 'All') {
      state.targetQuat = null;
      return;
    }

    const [lon, lat] = REGION_FOCUS_COORDS[activeRegion];
    state.targetQuat = eulerToQuat(-lon, -lat, 0);
    state.currentViewingRegion = activeRegion;
    setViewingRegion(activeRegion);
  }, [activeRegion]);

  // Measure stage dimensions responsively
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const updateSize = () => {
      const rect = stageEl.getBoundingClientRect();
      const w = Math.max(320, Math.round(rect.width));
      const h = Math.max(380, Math.round(rect.height));
      animRef.current.canvasWidth = w;
      animRef.current.canvasHeight = h;
      setStageBounds({ width: w, height: h });
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(stageEl);
    return () => observer.disconnect();
  }, []);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    animRef.current.reducedMotion = mq.matches;
    const onChange = (e: MediaQueryListEvent) => {
      animRef.current.reducedMotion = e.matches;
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Main 60fps high-DPI holographic wireframe globe engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const frontProjection = geoOrthographic().clipAngle(90);
    const backProjection = geoOrthographic().clipAngle(null);
    const frontPath = geoPath(frontProjection, ctx);
    const backPath = geoPath(backProjection, ctx);

    let rafId = 0;
    let isRunning = false;
    let isVisibleOnScreen = true;
    let lastTimestamp = performance.now();

    const startLoop = () => {
      if (isRunning || !isVisibleOnScreen || document.hidden) return;
      isRunning = true;
      lastTimestamp = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    };

    const stopLoop = () => {
      if (!isRunning) return;
      isRunning = false;
      cancelAnimationFrame(rafId);
    };

    const renderFrame = (now: number) => {
      if (!isRunning) return;
      const dt = Math.min(0.05, Math.max(0, (now - lastTimestamp) / 1000));
      lastTimestamp = now;
      const frameScale = dt * 60;
      const timeSec = now / 1000;

      const state = animRef.current;
      const {
        isDark: darkMode,
        activeRegion: curRegion,
        activeCorridors: curCorridors,
        matchesRegion: curMatches,
      } = latestDataRef.current;

      const width = state.canvasWidth;
      const height = state.canvasHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (
        canvas.width !== Math.round(width * dpr) ||
        canvas.height !== Math.round(height * dpr)
      ) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      const cx = width / 2;
      const cy = height / 2;
      const radius = getGlobeRadius(width, height);
      const isOverCircle =
        state.pointerInside &&
        Math.hypot(state.pointerX - cx, state.pointerY - cy) <= radius;

      if (state.pointerOverCircle !== isOverCircle) {
        state.pointerOverCircle = isOverCircle;
        setIsOverGlobe(isOverCircle);
      }

      // 1. Project current positions to detect hover on any front-facing dot inside the globe circle
      const currentEuler = quatToEuler(state.quat);
      frontProjection
        .translate([cx, cy])
        .scale(radius)
        .rotate(currentEuler);

      const centerGeo: [number, number] =
        (frontProjection.invert?.([cx, cy]) as [number, number] | null) || [0, 0];

      let hoveredCandidate: { pin: CountryPin; x: number; y: number } | null = null;
      if (isOverCircle && !state.isDragging) {
        let bestScore = Infinity;
        for (const pin of allPins) {
          const angDist = geoDistance(centerGeo, pin.coords);
          if (angDist > Math.PI / 2 - 0.03) continue;
          const pt = frontProjection(pin.coords);
          if (!pt) continue;
          const px = pt[0];
          const py = pt[1];
          const d = Math.hypot(state.pointerX - px, state.pointerY - py);
          const inReg = curMatches(pin.country);
          const threshold = inReg ? 19 : 12;
          if (d <= threshold) {
            // Favor active region dots slightly when pins overlap
            const score = inReg ? d * 0.85 : d + 5;
            if (score < bestScore) {
              bestScore = score;
              hoveredCandidate = { pin, x: px, y: py };
            }
          }
        }
      }

      // 2. Update symmetric 3D spherical rotation physics (pauses ONLY when cursor is over the globe circle)
      if (!state.isDragging) {
        if (hoveredCandidate) {
          // Hovering a country dot inside the globe circle: smoothly settle velocity to 0
          const damp = Math.pow(0.7, frameScale);
          state.velX *= damp;
          state.velY *= damp;
          state.quat = applyScreenSpin(
            state.quat,
            state.velX * frameScale,
            state.velY * frameScale
          );
          state.targetQuat = null;
        } else if (
          state.targetQuat !== null &&
          (!isOverCircle || !state.pointerMovedSinceTarget)
        ) {
          // Shortest-arc 3D SLERP spin toward selected region
          const ease = 1 - Math.pow(1 - 0.09, frameScale);
          state.quat = slerpQuat(state.quat, state.targetQuat, ease);
          state.velX *= 0.75;
          state.velY *= 0.75;
          const dot = Math.abs(
            state.quat[0] * state.targetQuat[0] +
              state.quat[1] * state.targetQuat[1] +
              state.quat[2] * state.targetQuat[2] +
              state.quat[3] * state.targetQuat[3]
          );
          if (dot > 0.999995) {
            state.quat = state.targetQuat;
          }
        } else if (isOverCircle) {
          // Pointer is directly over the globe circle: stop ambient rotation and gently settle any drag momentum
          const damp = Math.pow(0.84, frameScale);
          state.velX *= damp;
          state.velY *= damp;
          if (Math.abs(state.velX) < 0.001) state.velX = 0;
          if (Math.abs(state.velY) < 0.001) state.velY = 0;
          if (state.velX !== 0 || state.velY !== 0) {
            state.quat = applyScreenSpin(
              state.quat,
              state.velX * frameScale,
              state.velY * frameScale
            );
          }
          if (state.pointerMovedSinceTarget) {
            state.targetQuat = null;
          }
        } else {
          // Pointer is outside the globe circle (or outside the box): keep smooth ambient global orbit
          const damp = Math.pow(0.92, frameScale);
          state.velX *= damp;
          state.velY *= damp;

          const idleDrift =
            !state.reducedMotion && curRegion === 'All' ? -0.14 : 0;
          state.quat = applyScreenSpin(
            state.quat,
            (state.velX + idleDrift) * frameScale,
            state.velY * frameScale
          );
        }
      }

      // Update projections with final 3D quaternion orientation for this frame
      const finalEuler = quatToEuler(state.quat);
      frontProjection
        .translate([cx, cy])
        .scale(radius)
        .rotate(finalEuler);
      backProjection
        .translate([cx, cy])
        .scale(radius)
        .rotate(finalEuler);

      const finalCenter: [number, number] =
        (frontProjection.invert?.([cx, cy]) as [number, number] | null) || [0, 0];

      // Update focused region indicator calmly (max ~4 times/sec)
      if (now - state.lastRegionUpdateAt > 240) {
        state.lastRegionUpdateAt = now;
        const nearestRegion =
          curRegion === 'All'
            ? getFocusedRegionName(finalCenter[0], finalCenter[1])
            : curRegion;
        if (nearestRegion !== state.currentViewingRegion) {
          state.currentViewingRegion = nearestRegion;
          setViewingRegion(nearestRegion);
        }
      }

      // Sync hovered pin React state only on meaningful changes
      if (hoveredCandidate) {
        const pt = frontProjection(hoveredCandidate.pin.coords);
        const sx = pt ? pt[0] : hoveredCandidate.x;
        const sy = pt ? pt[1] : hoveredCandidate.y;
        const slugChanged = state.lockedSlug !== hoveredCandidate.pin.country.slug;
        const movedEnough =
          Math.hypot(sx - state.lastTooltipX, sy - state.lastTooltipY) > 1.5;

        if (slugChanged || movedEnough) {
          state.lockedSlug = hoveredCandidate.pin.country.slug;
          state.lastTooltipX = sx;
          state.lastTooltipY = sy;
          setHoveredPin({
            country: hoveredCandidate.pin.country,
            screenX: sx,
            screenY: sy,
          });
        }
      } else if (state.lockedSlug) {
        state.lockedSlug = null;
        state.lastTooltipX = -999;
        state.lastTooltipY = -999;
        setHoveredPin(null);
      }

      // 3. Draw Holographic Wireframe Globe (Theme-reactive Light & Dark palettes)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // 3A. Ambient Atmospheric Halo behind sphere
      const outerHalo = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.78,
        cx,
        cy,
        radius * 1.38
      );
      if (darkMode) {
        outerHalo.addColorStop(0, 'rgba(201, 164, 92, 0.14)');
        outerHalo.addColorStop(0.5, 'rgba(201, 164, 92, 0.05)');
        outerHalo.addColorStop(1, 'rgba(11, 29, 51, 0)');
      } else {
        outerHalo.addColorStop(0, 'rgba(201, 164, 92, 0.18)');
        outerHalo.addColorStop(0.55, 'rgba(11, 29, 51, 0.045)');
        outerHalo.addColorStop(1, 'rgba(245, 247, 250, 0)');
      }
      ctx.fillStyle = outerHalo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.38, 0, Math.PI * 2);
      ctx.fill();

      // 3B. Outer Concentric Holographic Orbital Rings & Precision Degree Ticks
      ctx.save();
      ctx.translate(cx, cy);

      // Subtle outer dashed orbital track
      ctx.save();
      ctx.rotate(state.reducedMotion ? 0 : timeSec * 0.04);
      ctx.beginPath();
      ctx.setLineDash([3, 8]);
      ctx.arc(0, 0, radius * 1.095, 0, Math.PI * 2);
      ctx.strokeStyle = darkMode
        ? 'rgba(201, 164, 92, 0.24)'
        : 'rgba(11, 29, 51, 0.22)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
      ctx.restore();

      // Fine calibration ring with 36 holographic tick marks
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.045, 0, Math.PI * 2);
      ctx.strokeStyle = darkMode
        ? 'rgba(201, 164, 92, 0.18)'
        : 'rgba(201, 164, 92, 0.38)';
      ctx.lineWidth = 0.75;
      ctx.stroke();

      for (let i = 0; i < 36; i++) {
        const angle = (i * Math.PI * 2) / 36;
        const isMajor = i % 9 === 0;
        const innerR = radius * 1.045;
        const outerR = innerR + (isMajor ? 8 : 4);
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * innerR, Math.sin(angle) * innerR);
        ctx.lineTo(Math.cos(angle) * outerR, Math.sin(angle) * outerR);
        ctx.strokeStyle = darkMode
          ? isMajor
            ? 'rgba(229, 201, 135, 0.6)'
            : 'rgba(201, 164, 92, 0.24)'
          : isMajor
            ? 'rgba(201, 164, 92, 0.88)'
            : 'rgba(11, 29, 51, 0.24)';
        ctx.lineWidth = isMajor ? 1.2 : 0.75;
        ctx.stroke();
      }
      ctx.restore();

      // 3C. Clip inside Spherical Hologram Volume
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // Translucent Hologram Core (Crisp White/Light Grey glass in Light Mode, Primary/Secondary Navy in Dark Mode)
      const sphereBg = ctx.createRadialGradient(
        cx - radius * 0.28,
        cy - radius * 0.28,
        radius * 0.08,
        cx,
        cy,
        radius * 1.05
      );
      if (darkMode) {
        sphereBg.addColorStop(0, '#102B49');
        sphereBg.addColorStop(0.6, '#0B1D33');
        sphereBg.addColorStop(1, '#071424');
      } else {
        sphereBg.addColorStop(0, '#FFFFFF');
        sphereBg.addColorStop(0.62, '#F5F7FA');
        sphereBg.addColorStop(1, '#E6ECF3');
      }
      ctx.fillStyle = sphereBg;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

      // 3D. Back-Hemisphere Hologram Wireframe Pass (translucent see-through depth)
      ctx.beginPath();
      backPath(graticule);
      ctx.strokeStyle = darkMode
        ? 'rgba(201, 164, 92, 0.06)'
        : 'rgba(11, 29, 51, 0.065)';
      ctx.lineWidth = 0.55;
      ctx.stroke();

      ctx.beginPath();
      for (const land of landFeatures) {
        backPath(land);
      }
      ctx.strokeStyle = darkMode
        ? 'rgba(201, 164, 92, 0.12)'
        : 'rgba(16, 43, 73, 0.11)';
      ctx.lineWidth = 0.6;
      ctx.stroke();

      // Faint ghost dots for active countries currently on the far side of the sphere
      for (const pin of allPins) {
        if (!curMatches(pin.country)) continue;
        const angDist = geoDistance(finalCenter, pin.coords);
        if (angDist <= Math.PI / 2) continue;
        const pt = backProjection(pin.coords);
        if (!pt) continue;
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], 1.5, 0, Math.PI * 2);
        ctx.fillStyle = darkMode
          ? 'rgba(201, 164, 92, 0.2)'
          : 'rgba(201, 164, 92, 0.34)';
        ctx.fill();
      }

      // Translucent depth veil separating rear hologram from crisp front hemisphere
      const depthVeil = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.15,
        cx,
        cy,
        radius
      );
      if (darkMode) {
        depthVeil.addColorStop(0, 'rgba(11, 29, 51, 0.44)');
        depthVeil.addColorStop(0.8, 'rgba(11, 29, 51, 0.22)');
        depthVeil.addColorStop(1, 'rgba(201, 164, 92, 0.08)');
      } else {
        depthVeil.addColorStop(0, 'rgba(255, 255, 255, 0.58)');
        depthVeil.addColorStop(0.78, 'rgba(245, 247, 250, 0.28)');
        depthVeil.addColorStop(1, 'rgba(201, 164, 92, 0.07)');
      }
      ctx.fillStyle = depthVeil;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

      // 3E. Front-Hemisphere Holographic Wireframe Graticule (15° spherical grid)
      ctx.beginPath();
      frontPath(graticule);
      ctx.strokeStyle = darkMode
        ? 'rgba(201, 164, 92, 0.17)'
        : 'rgba(11, 29, 51, 0.12)';
      ctx.lineWidth = 0.65;
      ctx.stroke();

      // Front-Hemisphere Translucent Land Fill + Crisp Navy / Gold Wireframe Outlines
      ctx.beginPath();
      for (const land of landFeatures) {
        frontPath(land);
      }
      ctx.fillStyle = darkMode
        ? 'rgba(16, 43, 73, 0.46)'
        : 'rgba(16, 43, 73, 0.09)';
      ctx.fill();
      ctx.strokeStyle = darkMode
        ? 'rgba(229, 201, 135, 0.64)'
        : 'rgba(11, 29, 51, 0.58)';
      ctx.lineWidth = darkMode ? 0.85 : 0.9;
      ctx.stroke();

      // Subtle holographic scanlines across sphere surface
      ctx.fillStyle = darkMode
        ? 'rgba(229, 201, 135, 0.02)'
        : 'rgba(11, 29, 51, 0.016)';
      for (let sy = cy - radius; sy < cy + radius; sy += 5) {
        ctx.fillRect(cx - radius, sy, radius * 2, 1);
      }

      // 3F. Flowing 3D Geodesic Gold Corridors across ALL Active Dots
      const dashSpeed = state.reducedMotion ? 8 : 26;
      for (const arc of curCorridors) {
        // Subtle glowing geodesic track
        ctx.save();
        ctx.beginPath();
        frontPath(arc.feature);
        ctx.strokeStyle = darkMode
          ? arc.isBridge
            ? 'rgba(229, 201, 135, 0.28)'
            : 'rgba(201, 164, 92, 0.24)'
          : arc.isBridge
            ? 'rgba(201, 164, 92, 0.44)'
            : 'rgba(201, 164, 92, 0.34)';
        ctx.lineWidth = arc.isBridge ? 1.2 : 0.95;
        ctx.stroke();

        // Animated flowing gold pulse dashes
        ctx.beginPath();
        frontPath(arc.feature);
        ctx.setLineDash([5, 11]);
        ctx.lineDashOffset = -(timeSec * dashSpeed) - arc.phaseOffset;
        ctx.strokeStyle = darkMode
          ? arc.isBridge
            ? 'rgba(229, 201, 135, 0.95)'
            : 'rgba(229, 201, 135, 0.82)'
          : arc.isBridge
            ? 'rgba(201, 164, 92, 0.98)'
            : 'rgba(201, 164, 92, 0.9)';
        ctx.lineWidth = arc.isBridge ? 1.75 : 1.4;
        ctx.lineCap = 'round';
        ctx.shadowColor = darkMode
          ? 'rgba(229, 201, 135, 0.55)'
          : 'rgba(201, 164, 92, 0.48)';
        ctx.shadowBlur = darkMode ? 4 : 3;
        ctx.stroke();
        ctx.restore();
      }

      // 3G. Front-Hemisphere Interactive Country Dots + Wave Radar Ripples
      const radarSpeed = state.reducedMotion ? 0.14 : 0.38;
      for (const pin of allPins) {
        const angDist = geoDistance(finalCenter, pin.coords);
        if (angDist > Math.PI / 2 - 0.015) continue;
        const pt = frontProjection(pin.coords);
        if (!pt) continue;

        const [px, py] = pt;
        const inReg = curMatches(pin.country);
        const isLocked = state.lockedSlug === pin.country.slug;
        const limbFade = clamp(Math.cos(angDist) * 1.65, 0.24, 1);

        if (!inReg && !isLocked) {
          ctx.beginPath();
          ctx.arc(px, py, 2.0, 0, Math.PI * 2);
          ctx.fillStyle = darkMode
            ? `rgba(201, 164, 92, ${(0.22 * limbFade).toFixed(2)})`
            : `rgba(11, 29, 51, ${(0.22 * limbFade).toFixed(2)})`;
          ctx.fill();
          continue;
        }

        // Synchronized west-to-east sonar wave across all active dots
        const wavePhase = (timeSec * radarSpeed + (pin.coords[0] + 180) / 360) % 1;
        const easedWave = 1 - Math.pow(1 - wavePhase, 2.2);
        const maxRipple = isLocked ? 16 : pin.isBeacon ? 11.5 : 8.5;
        const rippleR = 2.6 + easedWave * maxRipple;
        const rippleAlpha = (1 - wavePhase) * (isLocked ? 0.95 : 0.78) * limbFade;

        ctx.beginPath();
        ctx.arc(px, py, rippleR, 0, Math.PI * 2);
        ctx.strokeStyle = darkMode
          ? isLocked
            ? `rgba(229, 201, 135, ${rippleAlpha.toFixed(3)})`
            : `rgba(201, 164, 92, ${rippleAlpha.toFixed(3)})`
          : isLocked
            ? `rgba(11, 29, 51, ${rippleAlpha.toFixed(3)})`
            : `rgba(201, 164, 92, ${rippleAlpha.toFixed(3)})`;
        ctx.lineWidth = isLocked ? 1.5 : pin.isBeacon ? 1.05 : 0.85;
        ctx.stroke();

        // Soft radial Gold glow halo
        const glowR = isLocked ? 14 : pin.isBeacon ? 8.5 : 6.2;
        const glow = ctx.createRadialGradient(px, py, 0.5, px, py, glowR);
        glow.addColorStop(
          0,
          darkMode
            ? `rgba(229, 201, 135, ${((isLocked ? 0.92 : 0.68) * limbFade).toFixed(3)})`
            : `rgba(201, 164, 92, ${((isLocked ? 0.72 : 0.5) * limbFade).toFixed(3)})`
        );
        glow.addColorStop(
          0.55,
          `rgba(201, 164, 92, ${((isLocked ? 0.38 : 0.22) * limbFade).toFixed(3)})`
        );
        glow.addColorStop(1, 'rgba(201, 164, 92, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(px, py, glowR, 0, Math.PI * 2);
        ctx.fill();

        // Precision holographic reticle on locked/hovered country dot
        if (isLocked) {
          ctx.save();
          ctx.strokeStyle = darkMode ? '#E5C987' : '#0B1D33';
          ctx.lineWidth = 1.2;
          const reticleR = 9.5;
          ctx.beginPath();
          ctx.arc(px, py, reticleR, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Core Service Node
        const coreR = isLocked ? 4.8 : pin.isBeacon ? 3.5 : 2.75;
        ctx.beginPath();
        ctx.arc(px, py, coreR, 0, Math.PI * 2);
        ctx.fillStyle = darkMode
          ? isLocked
            ? '#E5C987'
            : '#C9A45C'
          : isLocked
            ? '#0B1D33'
            : '#C9A45C';
        ctx.globalAlpha = limbFade;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = darkMode
          ? '#0B1D33'
          : isLocked
            ? '#E5C987'
            : '#0B1D33';
        ctx.lineWidth = isLocked ? 1.45 : 1.1;
        ctx.stroke();
      }

      // Inner atmospheric rim vignette for true spherical volume
      const innerRim = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.76,
        cx,
        cy,
        radius
      );
      if (darkMode) {
        innerRim.addColorStop(0, 'rgba(201, 164, 92, 0)');
        innerRim.addColorStop(0.86, 'rgba(201, 164, 92, 0.08)');
        innerRim.addColorStop(1, 'rgba(229, 201, 135, 0.32)');
      } else {
        innerRim.addColorStop(0, 'rgba(11, 29, 51, 0)');
        innerRim.addColorStop(0.84, 'rgba(11, 29, 51, 0.055)');
        innerRim.addColorStop(1, 'rgba(201, 164, 92, 0.28)');
      }
      ctx.fillStyle = innerRim;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore(); // End sphere clip

      // 3H. Luminous Holographic Rim Outline
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = darkMode
        ? 'rgba(229, 201, 135, 0.64)'
        : 'rgba(201, 164, 92, 0.82)';
      ctx.lineWidth = darkMode ? 1.35 : 1.5;
      ctx.shadowColor = darkMode
        ? 'rgba(201, 164, 92, 0.55)'
        : 'rgba(11, 29, 51, 0.18)';
      ctx.shadowBlur = darkMode ? 14 : 10;
      ctx.stroke();
      ctx.restore();

      if (isRunning) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const stageEl = stageRef.current;
    let observer: IntersectionObserver | null = null;
    if (stageEl && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((entry) => entry.isIntersecting);
          isVisibleOnScreen = visible;
          if (visible) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { rootMargin: '120px 0px' }
      );
      observer.observe(stageEl);
    }

    document.addEventListener('visibilitychange', handleVisibility);
    startLoop();

    return () => {
      stopLoop();
      observer?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [allPins, pinBySlug, graticule, landFeatures]);

  // Pointer handlers for hover steering, magnetic dot pause, full 360° drag-spin, and click/tap navigation
  const getLocalCoords = (e: React.PointerEvent<HTMLElement>) => {
    const rect =
      stageRef.current?.getBoundingClientRect() ??
      e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = animRef.current;
    const { x, y } = getLocalCoords(e);
    state.pointerInside = true;
    state.pointerX = x;
    state.pointerY = y;

    const overCircle = isPointInGlobeCircle(
      x,
      y,
      state.canvasWidth,
      state.canvasHeight
    );
    if (state.pointerOverCircle !== overCircle) {
      state.pointerOverCircle = overCircle;
      setIsOverGlobe(overCircle);
    }

    if (state.isDragging) {
      const dx = x - state.lastPointerX;
      const dy = y - state.lastPointerY;
      state.lastPointerX = x;
      state.lastPointerY = y;
      state.dragDistance += Math.hypot(dx, dy);

      // Identical sensitivity & coasting on both horizontal and vertical drag (mouse & touch)
      state.quat = applyScreenSpin(state.quat, dx * 0.36, -dy * 0.36);
      state.velX = dx * 0.22;
      state.velY = -dy * 0.22;
      state.targetQuat = null;
      return;
    }

    // Only release a tab-triggered spin once the user deliberately moves over the globe circle
    if (e.pointerType === 'mouse' && overCircle) {
      state.pointerMovedSinceTarget = true;
    }
  };

  const handlePointerLeave = () => {
    const state = animRef.current;
    state.pointerInside = false;
    state.pointerOverCircle = false;
    state.isDragging = false;
    state.lockedSlug = null;
    state.lastTooltipX = -999;
    state.lastTooltipY = -999;
    setIsOverGlobe(false);
    setHoveredPin(null);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = animRef.current;
    const { x, y } = getLocalCoords(e);
    if (!isPointInGlobeCircle(x, y, state.canvasWidth, state.canvasHeight)) {
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    state.isDragging = true;
    state.pointerInside = true;
    state.pointerOverCircle = true;
    setIsOverGlobe(true);
    state.pointerX = x;
    state.pointerY = y;
    state.dragStartX = x;
    state.dragStartY = y;
    state.lastPointerX = x;
    state.lastPointerY = y;
    state.dragDistance = 0;
    state.targetQuat = null;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = animRef.current;
    const wasDragging = state.isDragging;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const isTouch = e.pointerType !== 'mouse';
    const tapThreshold = isTouch ? 10 : 7;
    const wasClick = wasDragging && state.dragDistance < tapThreshold;
    state.isDragging = false;

    if (isTouch) {
      state.pointerInside = false;
      state.pointerOverCircle = false;
      setIsOverGlobe(false);
    }

    if (wasClick) {
      const { x, y } = getLocalCoords(e);
      const width = state.canvasWidth;
      const height = state.canvasHeight;
      const radius = getGlobeRadius(width, height);
      const hitProj = geoOrthographic()
        .clipAngle(90)
        .translate([width / 2, height / 2])
        .scale(radius)
        .rotate(quatToEuler(state.quat));
      const centerGeo: [number, number] =
        (hitProj.invert?.([width / 2, height / 2]) as [number, number] | null) || [
          0, 0,
        ];

      let clickedPin: CountryPin | null = null;
      let bestDist = isTouch ? 30 : 24;
      for (const pin of allPins) {
        if (geoDistance(centerGeo, pin.coords) > Math.PI / 2 - 0.02) continue;
        const pt = hitProj(pin.coords);
        if (!pt) continue;
        const d = Math.hypot(x - pt[0], y - pt[1]);
        if (d < bestDist) {
          bestDist = d;
          clickedPin = pin;
        }
      }

      if (clickedPin) {
        onSelectCountry(clickedPin.country.slug);
      }
    }
  };

  const globeDiameter = useMemo(
    () => Math.round(getGlobeRadius(stageBounds.width, stageBounds.height) * 2),
    [stageBounds.width, stageBounds.height]
  );

  // Keep floating tooltip cleanly clamped inside the globe viewport
  const tooltipStyle = useMemo(() => {
    if (!hoveredPin) return null;
    const clampedX = clamp(hoveredPin.screenX, 92, stageBounds.width - 92);
    const clampedY = clamp(hoveredPin.screenY - 18, 46, stageBounds.height - 28);
    return {
      left: `${clampedX}px`,
      top: `${clampedY}px`,
    };
  }, [hoveredPin, stageBounds]);

  return (
    <div className="relative rounded-2xl bg-[#FFFFFF] dark:bg-[#0B1D33] border border-[#0B1D33]/12 dark:border-[#C9A45C]/25 overflow-hidden shadow-[0_24px_60px_-28px_rgba(11,29,51,0.18)] dark:shadow-2xl transition-colors duration-300">
      {/* Top Primary Gold Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent"
      />

      {/* Interactive Header Bar inside Globe Console */}
      <div className="relative z-10 px-5 sm:px-7 pt-5 pb-4 border-b border-[#0B1D33]/10 dark:border-white/10 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-[#0B1D33] dark:bg-[#102B49] border border-[#C9A45C]/55 grid place-items-center text-[#E5C987] shrink-0">
              <Globe2 className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-sm sm:text-base font-semibold text-[#0B1D33] dark:text-[#FFFFFF]">
                Global Service Network · {activeCount}{' '}
                {activeCount === 1 ? 'Active Country' : 'Active Countries'}
              </p>
            </div>
          </div>

          {/* Quiet live hemisphere cue */}
          <div className="flex items-center gap-2 text-xs font-mono text-[#263445]/75 dark:text-[#FFFFFF]/65 shrink-0">
            <span>Focused</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#0B1D33] dark:text-[#E5C987] font-semibold">
              {hoveredPin ? hoveredPin.country.name : viewingRegion}
            </span>
          </div>
        </div>

        {/* Clean Single-Row Region Filter Rail with zero visible scrollbar */}
        <div className="overflow-x-auto no-scrollbar max-w-full">
          <div
            role="tablist"
            aria-label="Focus globe on service region"
            className="inline-flex flex-nowrap items-center gap-1 p-1 rounded-xl bg-[#F5F7FA] dark:bg-[#102B49] border border-[#0B1D33]/10 dark:border-white/10"
          >
            {REGION_OPTIONS.map((region) => {
              const active = activeRegion === region;
              return (
                <button
                  key={`map-${region}`}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    onChangeRegion(region);
                    animRef.current.lockedSlug = null;
                    setHoveredPin(null);
                  }}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#FFFFFF] dark:text-[#0B1D33] font-semibold'
                      : 'text-[#263445] dark:text-[#FFFFFF]/75 hover:text-[#0B1D33] dark:hover:text-[#E5C987]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="global-map-region-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-lg bg-[#0B1D33] dark:bg-gradient-to-r dark:from-[#C9A45C] dark:to-[#E5C987]"
                    />
                  )}
                  <span className="relative z-10">
                    {region === 'All' ? `All ${JURISDICTIONS.length}` : region}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Centered Round Holographic Wireframe Globe Stage */}
      <div
        ref={stageRef}
        className="relative w-full h-[430px] sm:h-[510px] lg:h-[550px] bg-[#F5F7FA] dark:bg-[#0B1D33] overflow-hidden select-none transition-colors duration-300"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gold-ambient-light dark:bg-gold-ambient opacity-80 dark:opacity-65 animate-ambient-breathe"
        />

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none relative z-10 w-full h-full block"
        />

        {/* Exact circular hit-target over the globe sphere: full 360° drag inside, native page scroll everywhere outside */}
        <div
          role="img"
          aria-label="Interactive round 3D holographic wireframe globe showing all 18 independent BizSetupGlobal incorporation and compliance locations worldwide"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerLeave}
          style={{ width: `${globeDiameter}px`, height: `${globeDiameter}px` }}
          className={`absolute left-1/2 top-1/2 z-[15] -translate-x-1/2 -translate-y-1/2 rounded-full touch-none ${
            hoveredPin
              ? 'cursor-pointer'
              : isOverGlobe
                ? 'cursor-grab active:cursor-grabbing'
                : 'cursor-grab'
          }`}
        />

        {/* Crisp Floating Glass Label anchored to the paused/hovered country dot */}
        <AnimatePresence>
          {hoveredPin && tooltipStyle && (
            <motion.div
              key={hoveredPin.country.slug}
              initial={{ opacity: 0, y: 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.94 }}
              transition={{ duration: 0.16, ease: EASE_LUX }}
              style={tooltipStyle}
              className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full px-3 py-1.5 rounded-lg bg-[#FFFFFF]/95 dark:bg-[#0B1D33]/95 backdrop-blur-md border border-[#C9A45C] shadow-lg whitespace-nowrap"
            >
              <div className="flex items-center gap-2">
                <span className="text-sm leading-none" aria-hidden="true">
                  {hoveredPin.country.flag}
                </span>
                <span className="font-display text-xs font-semibold text-[#0B1D33] dark:text-[#E5C987]">
                  {hoveredPin.country.name}
                </span>
                <span
                  aria-hidden="true"
                  className="text-[#0B1D33]/25 dark:text-white/30 text-[10px]"
                >
                  ·
                </span>
                <span className="font-mono text-[10px] text-[#263445]/80 dark:text-[#FFFFFF]/75">
                  {hoveredPin.country.region}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
