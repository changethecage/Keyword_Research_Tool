import type { Keyword } from '@/shared/models/keyword';

/** The five buckets the keyword bank organises terms into (v0.1). */
export type KeywordSectionId =
  | 'primary-opportunities'
  | 'easy-entry-terms'
  | 'scaling-terms'
  | 'support-keywords'
  | 'no-search-volume';

/** Presentation metadata + the keywords that fell into a section. */
export interface KeywordSection {
  id: KeywordSectionId;
  title: string;
  description: string;
  /** Tailwind class used for the section's accent rail + badge. */
  accentClassName: string;
  /** Whether the section starts collapsed in the UI. */
  defaultOpen: boolean;
  keywords: Keyword[];
}

/** Result returned by the spreadsheet parser. */
export interface ParseResult {
  keywords: Keyword[];
  /** Total data rows encountered (excluding the header row). */
  totalRows: number;
  /** Rows skipped because they had no keyword text. */
  skippedRows: number;
}
