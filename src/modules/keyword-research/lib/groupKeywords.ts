import type { Keyword } from '@/shared/models/keyword';
import type { KeywordSection } from '../types';

/**
 * Placeholder grouping logic for v0.1.
 *
 * The real business rules for these buckets are still being defined with the
 * consultancy. For now we use simple, transparent thresholds so the UI is fully
 * functional and the sections are populated in a sensible way. When the final
 * rules are agreed, only this file needs to change.
 */

// --- Placeholder thresholds (to be replaced with real business rules) --------
const HIGH_VOLUME = 250;

const isLowCompetition = (k: Keyword) =>
  k.competition === 'Low' || k.competition === 'Unknown';

/**
 * Assign a keyword to exactly one section id using placeholder rules.
 */
function classify(keyword: Keyword): KeywordSection['id'] {
  if (keyword.searchVolume === 0) return 'no-search-volume';

  const highVolume = keyword.searchVolume >= HIGH_VOLUME;
  const lowComp = isLowCompetition(keyword);

  if (highVolume && lowComp) return 'primary-opportunities';
  if (!highVolume && lowComp) return 'easy-entry-terms';
  if (highVolume && !lowComp) return 'scaling-terms';
  return 'support-keywords';
}

/** Static section definitions in display order. */
const SECTION_TEMPLATES: Omit<KeywordSection, 'keywords'>[] = [
  {
    id: 'primary-opportunities',
    title: 'Primary Opportunities',
    description: 'High volume with low competition — best targets.',
    accentClassName: 'bg-emerald-500',
    defaultOpen: true,
  },
  {
    id: 'easy-entry-terms',
    title: 'Easy Entry Terms',
    description: 'Lower volume, low competition — quick wins.',
    accentClassName: 'bg-sky-500',
    defaultOpen: true,
  },
  {
    id: 'scaling-terms',
    title: 'Scaling Terms',
    description: 'High volume but competitive — target as you grow.',
    accentClassName: 'bg-amber-500',
    defaultOpen: true,
  },
  {
    id: 'support-keywords',
    title: 'Support Keywords',
    description: 'Secondary terms that reinforce your listings.',
    accentClassName: 'bg-violet-500',
    defaultOpen: true,
  },
  {
    id: 'no-search-volume',
    title: 'Little or No Search Volume',
    description: 'Below the reporting threshold. Collapsed by default.',
    accentClassName: 'bg-slate-400',
    // Per requirements this section starts collapsed.
    defaultOpen: false,
  },
];

/**
 * Organise a flat keyword list into the five ordered bank sections.
 * Within each section keywords are sorted by search volume (descending).
 */
export function groupKeywords(keywords: Keyword[]): KeywordSection[] {
  const buckets = new Map<KeywordSection['id'], Keyword[]>(
    SECTION_TEMPLATES.map((section) => [section.id, []]),
  );

  for (const keyword of keywords) {
    buckets.get(classify(keyword))!.push(keyword);
  }

  return SECTION_TEMPLATES.map((section) => ({
    ...section,
    keywords: buckets
      .get(section.id)!
      .slice()
      .sort((a, b) => b.searchVolume - a.searchVolume),
  }));
}
