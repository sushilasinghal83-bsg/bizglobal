import { useEffect, useState } from 'react';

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
  updatedForDate: string;
  refreshedAtIso: string;
  headlineCorporateTax?: string;
  standardTimeline?: string;
  updates: DailyRuleUpdateItem[];
  sources: GroundingSource[];
}

const sessionRulesCache = new Map<string, DailyJurisdictionRules>();

function getLocalTodayKey(): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  const d = String(now.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function useDailyRules(slug: string): {
  rules: DailyJurisdictionRules | null;
} {
  const cacheKey = `${slug}:${getLocalTodayKey()}`;
  const [rules, setRules] = useState<DailyJurisdictionRules | null>(
    () => sessionRulesCache.get(cacheKey) ?? null
  );

  useEffect(() => {
    const key = `${slug}:${getLocalTodayKey()}`;
    const cached = sessionRulesCache.get(key);
    if (cached) {
      setRules(cached);
      return;
    }

    setRules(null);
    const controller = new AbortController();

    fetch(`/api/rules/${encodeURIComponent(slug)}`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    })
      .then(async (res) => {
        if (!res.ok) return null;
        return (await res.json()) as DailyJurisdictionRules;
      })
      .then((data) => {
        if (controller.signal.aborted || !data || !Array.isArray(data.updates)) return;
        if (data.updates.length > 0) {
          sessionRulesCache.set(key, data);
          setRules(data);
        }
      })
      .catch(() => {
        // Silently keep baseline statutory content if offline or aborted
      });

    return () => controller.abort();
  }, [slug]);

  return { rules };
}
