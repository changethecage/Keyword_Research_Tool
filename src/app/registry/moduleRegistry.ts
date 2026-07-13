import type { ToolModule } from './types';
import { keywordResearchModule } from '@/modules/keyword-research';

/**
 * The single source of truth for which tools exist in the toolkit.
 *
 * To add a future tool: build it under `src/modules/<tool>/`, export a
 * `ToolModule`, then add it to this array. The sidebar and router update
 * automatically.
 *
 * The first entry is treated as the default landing route.
 */
export const moduleRegistry: ToolModule[] = [keywordResearchModule];

/** Convenience accessor for the default (first) module. */
export const defaultModule = moduleRegistry[0];
