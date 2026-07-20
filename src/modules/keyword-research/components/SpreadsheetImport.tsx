import { useRef, useState } from 'react';
import { FileSpreadsheet, Upload } from 'lucide-react';
import { parseSpreadsheet } from '../lib/parseSpreadsheet';
import type { ParseResult } from '../types';

interface SpreadsheetImportProps {
  onImported: (result: ParseResult, fileName: string) => void;
}

/**
 * File picker that reads an XLSX spreadsheet and hands the parsed result back to
 * the page. All parsing is deterministic (see `parseSpreadsheet`).
 */
export function SpreadsheetImport({ onImported }: SpreadsheetImportProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleFile(file: File) {
    setError(null);
    setBusy(true);
    try {
      const buffer = await file.arrayBuffer();
      const result = parseSpreadsheet(buffer);
      if (result.keywords.length === 0) {
        setError(
          'No keywords were found. Ensure Column A contains keywords and row 1 is a header.',
        );
        return;
      }
      onImported(result, file.name);
    } catch (err) {
      setError(
        err instanceof Error
          ? `Could not read the file: ${err.message}`
          : 'Could not read the file.',
      );
    } finally {
      setBusy(false);
      // Reset so importing the same file again re-triggers onChange.
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void handleFile(file);
        }}
      />
      <button
        type="button"
        disabled={busy}
        onClick={() => inputRef.current?.click()}
        className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700 disabled:opacity-60"
      >
        {busy ? (
          <FileSpreadsheet className="h-4 w-4 animate-pulse" />
        ) : (
          <Upload className="h-4 w-4" />
        )}
        {busy ? 'Reading…' : 'Import spreadsheet'}
      </button>
      {error ? (
        <p className="mt-2 text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
