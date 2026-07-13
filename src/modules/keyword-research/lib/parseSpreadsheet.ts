import * as XLSX from 'xlsx';
import type { Competition, Keyword } from '@/shared/models/keyword';
import type { ParseResult } from '../types';

/**
 * Deterministic XLSX parser for the v0.1 spreadsheet format.
 *
 * IMPORTANT: This parsing is 100% rule-based. No AI / heuristics are used to
 * "interpret" the file — we read fixed columns by position:
 *
 *   Column A (index 0) = Keyword
 *   Column B (index 1) = Search Volume  (values < VOLUME_FLOOR are stored as 0)
 *   Column C (index 2) = Ignored
 *   Column D (index 3) = Competition
 *
 * Assumptions (single supported format for v0.1):
 *   - Row 1 is a header row and is skipped.
 *   - Only the first worksheet is read.
 */

/** Search volumes strictly below this are normalised to 0. */
export const VOLUME_FLOOR = 25;

/** Row 1 (index 0) is treated as headers. */
const HEADER_ROWS = 1;

/**
 * Normalise the raw Search Volume cell into a non-negative integer, applying the
 * "< 25 becomes 0" reporting rule.
 */
function normaliseSearchVolume(raw: unknown): number {
  const value =
    typeof raw === 'number' ? raw : Number(String(raw ?? '').replace(/,/g, ''));

  if (!Number.isFinite(value) || value < VOLUME_FLOOR) {
    return 0;
  }
  return Math.round(value);
}

/**
 * Normalise the raw Competition cell into one of our known buckets.
 * Accepts common text labels; if a 0–1 numeric score is provided it is bucketed
 * deterministically. Anything unrecognised becomes "Unknown".
 */
function normaliseCompetition(raw: unknown): Competition {
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    if (raw <= 0.33) return 'Low';
    if (raw <= 0.66) return 'Medium';
    return 'High';
  }

  const text = String(raw ?? '')
    .trim()
    .toLowerCase();

  if (text === 'low' || text === 'l') return 'Low';
  if (text === 'medium' || text === 'med' || text === 'm') return 'Medium';
  if (text === 'high' || text === 'h') return 'High';
  return 'Unknown';
}

/**
 * Parse an XLSX file (provided as an ArrayBuffer) into keyword rows.
 */
export function parseSpreadsheet(data: ArrayBuffer): ParseResult {
  const workbook = XLSX.read(data, { type: 'array' });

  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) {
    return { keywords: [], totalRows: 0, skippedRows: 0 };
  }

  const sheet = workbook.Sheets[firstSheetName];

  // `header: 1` yields an array-of-arrays so we can address columns by index,
  // independent of the header labels used in the file.
  const rows = XLSX.utils.sheet_to_json<unknown[]>(sheet, {
    header: 1,
    blankrows: false,
    defval: '',
  });

  const dataRows = rows.slice(HEADER_ROWS);
  const keywords: Keyword[] = [];
  let skippedRows = 0;

  for (const row of dataRows) {
    const term = String(row[0] ?? '').trim();

    // A row with no keyword text is meaningless — skip it.
    if (!term) {
      skippedRows += 1;
      continue;
    }

    keywords.push({
      term,
      searchVolume: normaliseSearchVolume(row[1]),
      // Column C (index 2) is intentionally ignored.
      competition: normaliseCompetition(row[3]),
    });
  }

  return {
    keywords,
    totalRows: dataRows.length,
    skippedRows,
  };
}
