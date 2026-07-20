import type { ComponentType } from 'react';
import type { LucideIcon } from 'lucide-react';

/**
 * A ToolModule is the contract every tool in the toolkit implements.
 *
 * The app shell (sidebar + router) is driven entirely by these definitions, so
 * adding a new tool (Title Generator, Tag Generator, ...) means creating a
 * module folder that exports one of these objects and registering it in
 * `moduleRegistry.ts`. No changes to the shell are required.
 */
export interface ToolModule {
  /** Stable unique id, e.g. "keyword-research". */
  id: string;
  /** Human-readable name shown in the sidebar and top bar. */
  title: string;
  /** Short description surfaced in the UI. */
  description: string;
  /** Route path (relative to root), e.g. "/keyword-research". */
  route: string;
  /** Sidebar icon. */
  icon: LucideIcon;
  /** The page component rendered when the route is active. */
  component: ComponentType;
  /**
   * When true the module is shown but not yet usable. Reserved for the future
   * tools listed in the project vision so they can appear in the nav as
   * "coming soon" without being implemented.
   */
  comingSoon?: boolean;
}
