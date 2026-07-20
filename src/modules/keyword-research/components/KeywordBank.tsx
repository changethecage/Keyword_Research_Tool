import { CollapsibleSection } from '@/shared/components/CollapsibleSection';
import { groupKeywords } from '../lib/groupKeywords';
import type { Keyword } from '@/shared/models/keyword';
import { KeywordTable } from './KeywordTable';

/**
 * The interactive keyword bank: organises imported keywords into the five
 * collapsible sections defined by `groupKeywords`.
 */
export function KeywordBank({ keywords }: { keywords: Keyword[] }) {
  const sections = groupKeywords(keywords);

  return (
    <div className="space-y-3">
      {sections.map((section) => (
        <CollapsibleSection
          key={section.id}
          title={section.title}
          description={section.description}
          accentClassName={section.accentClassName}
          defaultOpen={section.defaultOpen}
          badge={
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
              {section.keywords.length}
            </span>
          }
        >
          <KeywordTable keywords={section.keywords} />
        </CollapsibleSection>
      ))}
    </div>
  );
}
