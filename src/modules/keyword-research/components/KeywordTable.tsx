import type { Competition, Keyword } from '@/shared/models/keyword';
import { cn } from '@/shared/lib/cn';

const COMPETITION_STYLES: Record<Competition, string> = {
  Low: 'bg-emerald-100 text-emerald-700',
  Medium: 'bg-amber-100 text-amber-700',
  High: 'bg-red-100 text-red-700',
  Unknown: 'bg-slate-100 text-slate-500',
};

/** Renders the keyword rows for a single section. */
export function KeywordTable({ keywords }: { keywords: Keyword[] }) {
  if (keywords.length === 0) {
    return (
      <p className="px-4 py-3 text-sm text-slate-400">No keywords here.</p>
    );
  }

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left text-xs uppercase tracking-wide text-slate-400">
          <th className="px-4 py-2 font-semibold">Keyword</th>
          <th className="w-40 px-4 py-2 text-right font-semibold">
            Search Volume
          </th>
          <th className="w-40 px-4 py-2 font-semibold">Competition</th>
        </tr>
      </thead>
      <tbody>
        {keywords.map((keyword, index) => (
          <tr
            key={`${keyword.term}-${index}`}
            className="border-t border-slate-100 hover:bg-slate-50"
          >
            <td className="px-4 py-2 font-medium text-slate-700">
              {keyword.term}
            </td>
            <td className="px-4 py-2 text-right tabular-nums text-slate-600">
              {keyword.searchVolume.toLocaleString()}
            </td>
            <td className="px-4 py-2">
              <span
                className={cn(
                  'inline-block rounded-full px-2 py-0.5 text-xs font-semibold',
                  COMPETITION_STYLES[keyword.competition],
                )}
              >
                {keyword.competition}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
