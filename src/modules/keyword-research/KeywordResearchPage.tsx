import { useState } from 'react';
import { KeyRound, Search } from 'lucide-react';
import { EmptyState } from '@/shared/components/EmptyState';
import type { Keyword } from '@/shared/models/keyword';
import { SpreadsheetImport } from './components/SpreadsheetImport';
import { KeywordBank } from './components/KeywordBank';
import type { ParseResult } from './types';

/**
 * Keyword Research Tool page (v0.1).
 *
 * Flow: import an XLSX spreadsheet → deterministically parse it → display the
 * keywords in an organised, collapsible keyword bank.
 */
export function KeywordResearchPage() {
  const [keywords, setKeywords] = useState<Keyword[] | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [stats, setStats] = useState<ParseResult | null>(null);

  function handleImported(result: ParseResult, name: string) {
    setKeywords(result.keywords);
    setStats(result);
    setFileName(name);
  }

  return (
    <div className="mx-auto max-w-5xl px-8 py-8">
      <header className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Keyword Research
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Import a keyword spreadsheet to build an organised keyword bank.
          </p>
        </div>
        <SpreadsheetImport onImported={handleImported} />
      </header>

      {keywords && stats ? (
        <>
          <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
              <KeyRound className="h-4 w-4" />
              {keywords.length.toLocaleString()} keywords
            </span>
            {fileName ? <span>from {fileName}</span> : null}
            {stats.skippedRows > 0 ? (
              <span>({stats.skippedRows} empty rows skipped)</span>
            ) : null}
          </div>
          <KeywordBank keywords={keywords} />
        </>
      ) : (
        <EmptyState
          icon={<Search className="h-8 w-8" />}
          title="No keywords imported yet"
          description="Import an XLSX spreadsheet (Column A: Keyword, B: Search Volume, D: Competition) to get started."
        />
      )}
    </div>
  );
}
