import { NavLink } from 'react-router-dom';
import { BarChart3 } from 'lucide-react';
import { moduleRegistry } from '@/app/registry/moduleRegistry';
import { cn } from '@/shared/lib/cn';

/**
 * Left navigation panel. Rendered from the module registry so future tools
 * appear here automatically once registered.
 */
export function Sidebar() {
  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="flex items-center gap-2 px-5 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
          <BarChart3 className="h-5 w-5" />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-slate-800">SEO Toolkit</p>
          <p className="text-xs text-slate-400">Consultant Suite</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-2">
        <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
          Tools
        </p>
        {moduleRegistry.map((module) => {
          const Icon = module.icon;
          return (
            <NavLink
              key={module.id}
              to={module.route}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
                  module.comingSoon && 'pointer-events-none opacity-50',
                )
              }
            >
              <Icon className="h-4.5 w-4.5" />
              <span className="flex-1">{module.title}</span>
              {module.comingSoon ? (
                <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-400">
                  SOON
                </span>
              ) : null}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-slate-100 px-5 py-3">
        <p className="text-xs text-slate-400">Version 0.1.0</p>
      </div>
    </aside>
  );
}
