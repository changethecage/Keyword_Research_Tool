import { Search } from 'lucide-react';
import type { ToolModule } from '@/app/registry/types';
import { KeywordResearchPage } from './KeywordResearchPage';

/**
 * Module definition for the Keyword Research Tool. Registered in
 * `src/app/registry/moduleRegistry.ts`.
 */
export const keywordResearchModule: ToolModule = {
  id: 'keyword-research',
  title: 'Keyword Research',
  description: 'Import and organise Etsy keyword data into an actionable bank.',
  route: '/keyword-research',
  icon: Search,
  component: KeywordResearchPage,
};
