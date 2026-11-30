import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

export interface DailyRuleUpdateItem {
  title: string;
  authority: string;
  effectiveDate: string;
  category: 'Tax' | 'Corporate' | 'Incorporation' | 'FEMA & Cross-Border' | 'Compliance';
  summary: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface DailyJurisdictionRules {
  slug: string;
  countryName: string;
  updatedForDate: string; // YYYY-MM-DD
  refreshedAtIso: string;
  headlineCorporateTax?: string;
  standardTimeline?: string;
  updates: DailyRuleUpdateItem[];
  sources: GroundingSource[];
}

interface JurisdictionMeta {
  name: string;
  regulators: string;
  focusTopics: string;
}

export const JURISDICTION_ALLOWLIST: Record<string, JurisdictionMeta> = {
  india: {
    name: 'India',
    regulators: 'MCA / ROC, CBDT (Income-tax Act, 2025), CBIC (GST), RBI (FEMA)',
    focusTopics:
      'SPICe+ company & LLP incorporation, Income-tax Act 2025 corporate and individual slabs, GST returns, MCA ROC annual filings (AOC-4, MGT-7, DIR-3 KYC), and RBI FEMA FDI/ODI reporting',
  },
  'united-states': {
    name: 'United States',
    regulators: 'IRS, FinCEN, State Secretaries of State (Delaware, Wyoming, Texas, California, New York)',
    focusTopics:
      'LLC and C-Corp incorporation, federal corporate tax, BOI / FinCEN reporting status, Form 5472 and state franchise tax compliance',
  },
  'united-kingdom': {
    name: 'United Kingdom',
    regulators: 'Companies House, HMRC',
    focusTopics:
      'Economic Crime and Corporate Transparency Act (ECCTA) identity verification, UK corporation tax rates, VAT registration threshold, Confirmation Statement, and statutory accounts',
  },
  canada: {
    name: 'Canada',
    regulators: 'Corporations Canada, Provincial Registries, CRA',
    focusTopics:
      'Federal and provincial incorporation, ISC beneficial ownership registry, federal/provincial corporate income tax, GST/HST, and T2 return compliance',
  },
  'united-arab-emirates': {
    name: 'United Arab Emirates',
    regulators: 'Federal Tax Authority (FTA), Ministry of Economy, DED, DIFC, ADGM, DMCC',
    focusTopics:
      '9% UAE Corporate Tax, Qualifying Free Zone Person (QFZP) 0% rules, 5% VAT, UBO and ESR compliance, Mainland vs Free Zone licensing',
  },
  singapore: {
    name: 'Singapore',
    regulators: 'ACRA, IRAS, MOM',
    focusTopics:
      'Private Limited company incorporation, ACRA BizFile updates, 17% corporate tax and start-up exemptions, 9% GST, ECI and Form C-S/C deadlines, Annual Return',
  },
  thailand: {
    name: 'Thailand',
    regulators: 'Department of Business Development (DBD), Revenue Department, BOI',
    focusTopics:
      'Thai Limited Company incorporation, Foreign Business Act (FBA), BOI promotion, 20% corporate income tax, 7% VAT, and annual audited financial statements',
  },
  philippines: {
    name: 'Philippines',
    regulators: 'SEC Philippines, BIR, PEZA / BOI',
    focusTopics:
      'Domestic Corporation and One Person Corporation (OPC), CREATE / CREATE MORE Act tax incentives, 25%/20% CIT, 12% VAT, GIS and AFS filings',
  },
  vietnam: {
    name: 'Vietnam',
    regulators: 'Department of Planning and Investment (DPI), General Department of Taxation',
    focusTopics:
      'IRC & ERC incorporation for foreign-owned LLC/JSC, 20% corporate income tax, VAT rate policies, statutory audit, and quarterly tax filings',
  },
  china: {
    name: 'China',
    regulators: 'SAMR, State Taxation Administration (STA), SAFE',
    focusTopics:
      'Company Law 5-year registered capital contribution rule, WFOE incorporation, 25% CIT and SME/HNTE incentives, VAT, and annual joint reporting',
  },
  'hong-kong': {
    name: 'Hong Kong',
    regulators: 'Companies Registry (CR), Inland Revenue Department (IRD)',
    focusTopics:
      'Private Limited incorporation, Unique Business Identifier (UBI), two-tier Profits Tax (8.25%/16.5%), FSIE regime, Significant Controllers Register, and Profits Tax Return',
  },
  russia: {
    name: 'Russia',
    regulators: 'Federal Tax Service (FTS / FNS)',
    focusTopics:
      'Limited Liability Company (OOO) registration, corporate profit tax rate changes, VAT, Unified Tax Account filings, and statutory accounting',
  },
  estonia: {
    name: 'Estonia',
    regulators: 'Estonian Business Register (Äriregister), Estonian Tax and Customs Board (EMTA)',
    focusTopics:
      'Private Limited Company (OÜ) and e-Residency formation, distributed corporate income tax rate updates, VAT rate updates, TSD and KMD filings, and Annual Report',
  },
  netherlands: {
    name: 'Netherlands',
    regulators: 'Chamber of Commerce (KvK), Dutch Tax and Customs Administration (Belastingdienst)',
    focusTopics:
      'Private Limited Company (B.V.) notarial deed incorporation, UBO register, Dutch CIT brackets, 21% BTW (VAT), and annual accounts filing',
  },
  germany: {
    name: 'Germany',
    regulators: 'Commercial Register (Handelsregister), Federal Central Tax Office (BZSt), Local Tax Office (Finanzamt)',
    focusTopics:
      'GmbH and UG formation, Transparency Register, Corporate Income Tax + Trade Tax, e-invoicing and 19% VAT (USt), and Bundesanzeiger publication',
  },
  indonesia: {
    name: 'Indonesia',
    regulators: 'BKPM / OSS-RBA, Ministry of Law (AHU), Directorate General of Taxes (DJP)',
    focusTopics:
      'PT PMA foreign investment company paid-up capital rules, LKPM quarterly investment reports, 22% CIT, VAT (PPN) rate updates, and Coretax filings',
  },
  mauritius: {
    name: 'Mauritius',
    regulators: 'Corporate and Business Registration Department (CBRD), FSC, MRA',
    focusTopics:
      'Domestic Company, Global Business Company (GBC), Authorised Company, 15% corporate tax with partial exemption and CCR levy, VAT, and annual returns',
  },
  australia: {
    name: 'Australia',
    regulators: 'ASIC, Australian Taxation Office (ATO)',
    focusTopics:
      'Pty Ltd incorporation, Director ID, resident director rule, 25%/30% corporate tax, 10% GST and BAS lodgments, and ASIC annual review',
  },
};

const VALID_CATEGORIES = new Set<DailyRuleUpdateItem['category']>([
  'Tax',
  'Corporate',
  'Incorporation',
  'FEMA & Cross-Border',
  'Compliance',
]);

const CACHE_DIR = path.resolve(process.cwd(), '.cache');
const CACHE_FILE = path.resolve(CACHE_DIR, 'daily-rules-cache.json');

type CacheStore = Record<string, DailyJurisdictionRules>;

const memoryCache: CacheStore = {};
const inFlightRefreshes = new Map<string, Promise<DailyJurisdictionRules>>();
let cacheLoaded = false;

export function getTodayDateKey(): string {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, '0');
  const day = String(now.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isValidJurisdictionSlug(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(JURISDICTION_ALLOWLIST, slug);
}

function loadDiskCacheOnce(): void {
  if (cacheLoaded) return;
  cacheLoaded = true;
  try {
    if (!fs.existsSync(CACHE_FILE)) return;
    const raw = fs.readFileSync(CACHE_FILE, 'utf8');
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
        if (isValidJurisdictionSlug(key) && isValidRulesRecord(value)) {
          memoryCache[key] = value;
        }
      }
    }
  } catch {
    // Ignore corrupted cache and regenerate cleanly on next refresh
  }
}

function saveDiskCache(): void {
  try {
    if (!fs.existsSync(CACHE_DIR)) {
      fs.mkdirSync(CACHE_DIR, { recursive: true });
    }
    fs.writeFileSync(CACHE_FILE, JSON.stringify(memoryCache, null, 2), 'utf8');
  } catch {
    // Non-fatal if filesystem is read-only; in-memory daily cache remains active
  }
}

function isValidRulesRecord(value: unknown): value is DailyJurisdictionRules {
  if (!value || typeof value !== 'object') return false;
  const v = value as Partial<DailyJurisdictionRules>;
  return (
    typeof v.slug === 'string' &&
    typeof v.countryName === 'string' &&
    typeof v.updatedForDate === 'string' &&
    Array.isArray(v.updates) &&
    Array.isArray(v.sources)
  );
}

function sanitizeHttpUrl(rawUri: unknown): string | null {
  if (typeof rawUri !== 'string' || !rawUri.trim()) return null;
  try {
    const parsed = new URL(rawUri.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function extractJsonObject(rawText: string): Record<string, unknown> | null {
  const cleaned = rawText
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  try {
    const parsed = JSON.parse(cleaned) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
  } catch {
    // Attempt extracting the outermost JSON object if wrapped in prose
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace >= 0 && lastBrace > firstBrace) {
      try {
        const sliced = cleaned.slice(firstBrace, lastBrace + 1);
        const parsed = JSON.parse(sliced) as unknown;
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          return parsed as Record<string, unknown>;
        }
      } catch {
        return null;
      }
    }
  }
  return null;
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const QUOTA_COOLDOWN_MS = 15 * 60 * 1000;
let quotaCooldownUntil = 0;

function isQuotaOrRateLimitError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return (
    msg.includes('429') ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('quota') ||
    msg.includes('rate-limit')
  );
}

function isTransientUpstreamError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return (
    isQuotaOrRateLimitError(err) ||
    msg.includes('503') ||
    msg.includes('UNAVAILABLE') ||
    msg.includes('500') ||
    msg.includes('ETIMEDOUT')
  );
}

function buildEmptyDeferredRules(slug: string, todayKey: string): DailyJurisdictionRules {
  const meta = JURISDICTION_ALLOWLIST[slug];
  return {
    slug,
    countryName: meta.name,
    updatedForDate: todayKey,
    refreshedAtIso: new Date().toISOString(),
    updates: [],
    sources: [],
  };
}

async function fetchFreshRulesFromGemini(
  slug: string,
  todayKey: string
): Promise<DailyJurisdictionRules | null> {
  const meta = JURISDICTION_ALLOWLIST[slug];
  const ai = getGeminiClient();

  const prompt = [
    `Date today: ${todayKey}.`,
    `Research the latest active corporate incorporation, company law, direct tax, indirect tax (VAT/GST), and statutory compliance rules currently in force for ${meta.name} as of ${todayKey}.`,
    `Key authorities to verify: ${meta.regulators}.`,
    `Focus areas: ${meta.focusTopics}.`,
    `Return ONLY valid JSON (no markdown fences, no commentary) with this exact structure:`,
    `{`,
    `  "headlineCorporateTax": "Concise current headline corporate tax rate string (or empty string if unchanged)",`,
    `  "standardTimeline": "Concise current standard incorporation processing timeline string (or empty string if unchanged)",`,
    `  "updates": [`,
    `    {`,
    `      "title": "Short rule or amendment title",`,
    `      "authority": "Official authority name in English (local name in brackets if non-India)",`,
    `      "effectiveDate": "Effective date or current financial/tax year",`,
    `      "category": "Tax" | "Corporate" | "Incorporation" | "FEMA & Cross-Border" | "Compliance",`,
    `      "summary": "1-2 concise factual sentences describing the latest statutory rule, rate, threshold, or filing requirement in force."`,
    `    }`,
    `  ]`,
    `}`,
    `Provide 3 to 5 high-signal, verified current regulatory points in "updates". Use plain English for all non-India authorities and statutes with official local names in brackets only on first mention.`,
  ].join('\n');

  const attempts: Array<{ model: string; useSearch: boolean }> = [
    { model: 'gemini-4-hydrogen', useSearch: true },
    { model: 'gemini-3.1-flash-lite', useSearch: true },
    { model: 'gemini-3.1-flash-lite', useSearch: false },
  ];

  let response: Awaited<ReturnType<typeof ai.models.generateContent>> | null = null;
  let hitQuota = false;

  for (const attempt of attempts) {
    try {
      response = await ai.models.generateContent({
        model: attempt.model,
        contents: prompt,
        config: {
          systemInstruction: attempt.useSearch
            ? 'You are a Chartered Accountant regulatory research engine. Use Google Search grounding to verify the latest active corporate, tax, incorporation, and statutory compliance rules in force today. Output strictly valid JSON matching the requested schema without markdown formatting.'
            : 'You are a Chartered Accountant regulatory research engine. Summarize the latest verified corporate, tax, incorporation, and statutory compliance rules in force. Output strictly valid JSON matching the requested schema without markdown formatting.',
          ...(attempt.useSearch ? { tools: [{ googleSearch: {} }] } : {}),
        },
      });
      break;
    } catch (err) {
      if (isQuotaOrRateLimitError(err)) {
        hitQuota = true;
        continue;
      }
      if (isTransientUpstreamError(err)) {
        continue;
      }
      return null;
    }
  }

  if (!response) {
    if (hitQuota) {
      quotaCooldownUntil = Date.now() + QUOTA_COOLDOWN_MS;
    }
    return null;
  }

  const text = response.text ?? '';
  const parsed = extractJsonObject(text);

  const updates: DailyRuleUpdateItem[] = [];
  if (parsed && Array.isArray(parsed.updates)) {
    for (const rawItem of parsed.updates.slice(0, 6)) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const item = rawItem as Record<string, unknown>;
      const title = typeof item.title === 'string' ? item.title.trim() : '';
      const summary = typeof item.summary === 'string' ? item.summary.trim() : '';
      if (!title || !summary) continue;

      const authority =
        typeof item.authority === 'string' && item.authority.trim()
          ? item.authority.trim()
          : meta.regulators.split(',')[0].trim();
      const effectiveDate =
        typeof item.effectiveDate === 'string' && item.effectiveDate.trim()
          ? item.effectiveDate.trim()
          : `Current (${todayKey})`;
      const rawCat = typeof item.category === 'string' ? item.category.trim() : 'Compliance';
      const category: DailyRuleUpdateItem['category'] = VALID_CATEGORIES.has(
        rawCat as DailyRuleUpdateItem['category']
      )
        ? (rawCat as DailyRuleUpdateItem['category'])
        : 'Compliance';

      updates.push({
        title,
        authority,
        effectiveDate,
        category,
        summary,
      });
    }
  }

  // Extract validated Google Search grounding citations
  const sources: GroundingSource[] = [];
  const seenUris = new Set<string>();
  const groundingChunks =
    response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];

  for (const chunk of groundingChunks) {
    const web = chunk?.web;
    if (!web) continue;
    const safeUri = sanitizeHttpUrl(web.uri);
    if (!safeUri || seenUris.has(safeUri)) continue;
    seenUris.add(safeUri);
    const title =
      typeof web.title === 'string' && web.title.trim()
        ? web.title.trim()
        : new URL(safeUri).hostname;
    sources.push({ title, uri: safeUri });
    if (sources.length >= 6) break;
  }

  const headlineCorporateTax =
    parsed &&
    typeof parsed.headlineCorporateTax === 'string' &&
    parsed.headlineCorporateTax.trim().length > 0 &&
    parsed.headlineCorporateTax.trim().length <= 80
      ? parsed.headlineCorporateTax.trim()
      : undefined;

  const standardTimeline =
    parsed &&
    typeof parsed.standardTimeline === 'string' &&
    parsed.standardTimeline.trim().length > 0 &&
    parsed.standardTimeline.trim().length <= 80
      ? parsed.standardTimeline.trim()
      : undefined;

  return {
    slug,
    countryName: meta.name,
    updatedForDate: todayKey,
    refreshedAtIso: new Date().toISOString(),
    headlineCorporateTax,
    standardTimeline,
    updates,
    sources,
  };
}

export async function getDailyRulesForJurisdiction(
  slug: string
): Promise<DailyJurisdictionRules> {
  if (!isValidJurisdictionSlug(slug)) {
    throw new Error(`Unsupported jurisdiction slug: ${slug}`);
  }

  loadDiskCacheOnce();
  const todayKey = getTodayDateKey();
  const cached = memoryCache[slug];
  if (cached && cached.updatedForDate === todayKey && cached.updates.length > 0) {
    return cached;
  }

  // Respect temporary quota cooldown or missing API key without throwing errors
  if (!process.env.GEMINI_API_KEY || Date.now() < quotaCooldownUntil) {
    if (cached && cached.updates.length > 0) {
      return cached;
    }
    return buildEmptyDeferredRules(slug, todayKey);
  }

  const inflightKey = `${slug}:${todayKey}`;
  const existing = inFlightRefreshes.get(inflightKey);
  if (existing) {
    return existing;
  }

  const refreshPromise = fetchFreshRulesFromGemini(slug, todayKey)
    .then((fresh) => {
      if (fresh && fresh.updates.length > 0) {
        memoryCache[slug] = fresh;
        saveDiskCache();
        return fresh;
      }
      if (cached && cached.updates.length > 0) {
        return cached;
      }
      return buildEmptyDeferredRules(slug, todayKey);
    })
    .catch(() => {
      if (cached && cached.updates.length > 0) {
        return cached;
      }
      return buildEmptyDeferredRules(slug, todayKey);
    })
    .finally(() => {
      inFlightRefreshes.delete(inflightKey);
    });

  inFlightRefreshes.set(inflightKey, refreshPromise);
  return refreshPromise;
}

let schedulerStarted = false;

/**
 * Automatically refreshes India and any previously cached jurisdictions once every
 * calendar day without user prompting. Checks on server start and once per hour
 * for date rollover.
 */
export function startDailyRulesScheduler(): void {
  if (schedulerStarted) return;
  schedulerStarted = true;
  loadDiskCacheOnce();

  const runDailyCheck = async () => {
    if (!process.env.GEMINI_API_KEY || Date.now() < quotaCooldownUntil) return;
    const todayKey = getTodayDateKey();

    // Always keep India fresh every day, plus any other jurisdiction previously accessed
    const targets = new Set<string>(['india', ...Object.keys(memoryCache)]);
    for (const slug of targets) {
      if (!isValidJurisdictionSlug(slug)) continue;
      if (Date.now() < quotaCooldownUntil) break;
      const cached = memoryCache[slug];
      if (cached && cached.updatedForDate === todayKey && cached.updates.length > 0) {
        continue;
      }
      await getDailyRulesForJurisdiction(slug);
    }
  };

  // Run initial daily check shortly after boot (non-blocking)
  setTimeout(() => {
    void runDailyCheck();
  }, 1500);

  // Check every hour so rules automatically refresh on every new day
  const interval = setInterval(() => {
    void runDailyCheck();
  }, 60 * 60 * 1000);
  interval.unref?.();
}
