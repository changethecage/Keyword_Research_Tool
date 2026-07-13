import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';

/**
 * The persistent desktop chrome: fixed left navigation + a scrollable content
 * region on the right. Every tool renders inside the content region.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full w-full overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}
