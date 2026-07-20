/**
 * Shared data models.
 *
 * These types are intentionally placed in the shared layer (not inside a single
 * module) because multiple future tools — Keyword Research, Title Generator, Tag
 * Generator, etc. — will operate on the same keyword concepts. Keeping one
 * canonical definition avoids drift between modules.
 */

/** Relative difficulty of ranking for a keyword. */
export type Competition = 'Low' | 'Medium' | 'High' | 'Unknown';

/** A single keyword row as understood across the whole toolkit. */
export interface Keyword {
  /** The keyword phrase. */
  term: string;
  /**
   * Monthly search volume. Values below the reporting threshold are normalised
   * to 0 at parse time (see the Keyword Research parser).
   */
  searchVolume: number;
  /** Competition / difficulty bucket. */
  competition: Competition;
}
