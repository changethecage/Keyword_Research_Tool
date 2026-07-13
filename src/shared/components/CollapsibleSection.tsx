import { useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/shared/lib/cn';

interface CollapsibleSectionProps {
  title: string;
  /** Small count / summary badge shown next to the title. */
  badge?: ReactNode;
  /** Optional accent color for the left rail + badge. */
  accentClassName?: string;
  description?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

/**
 * Reusable collapsible panel. Used by the Keyword Bank sections but kept generic
 * so any future tool can reuse it.
 */
export function CollapsibleSection({
  title,
  badge,
  accentClassName,
  description,
  defaultOpen = true,
  children,
}: CollapsibleSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-slate-50"
        aria-expanded={open}
      >
        <span
          className={cn('h-8 w-1.5 rounded-full bg-slate-300', accentClassName)}
        />
        <span className="flex-1">
          <span className="flex items-center gap-2">
            <span className="font-semibold text-slate-800">{title}</span>
            {badge}
          </span>
          {description ? (
            <span className="mt-0.5 block text-xs text-slate-500">
              {description}
            </span>
          ) : null}
        </span>
        <ChevronDown
          className={cn(
            'h-5 w-5 shrink-0 text-slate-400 transition-transform',
            open && 'rotate-180',
          )}
        />
      </button>
      {open ? (
        <div className="border-t border-slate-100">{children}</div>
      ) : null}
    </div>
  );
}
