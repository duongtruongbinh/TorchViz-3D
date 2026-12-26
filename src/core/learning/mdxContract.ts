export const SHARED_LEARNING_MDX_COMPONENT_NAMES = [
  'LessonNote',
  'TextHighlight',
  'LessonImage',
  'YouTubeEmbed',
  'JournalLetter',
  'MdxQuiz',
  'MdxPage',
  'RequirementCard',
  'RequirementsGrid',
  'CourseCards',
  'EvidenceCards',
  'ConceptFlow',
  'ConceptHierarchy',
  'ExperimentChecklist',
  'SelfCheckList',
  'ComparisonMatrix',
  'PaperTradeoff',
  'DatasetComposition',
  'MetricBars',
  'ConceptSpectrum',
  'InlineMath',
  'BlockMath',
  'EquationCallout',
  'CodeLabStep',
  'CodeToggle',
  'InteractiveStepper',
  'Mermaid',
  'MermaidDiagram',
  'Timeline',
] as const;

export const REFERENCE_AUTHORED_MDX_COMPONENT_NAMES = [
  'Cite',
  'PaperSummary',
] as const;

export type LearningMdxMetadata = {
  domainId: string;
  id: string;
  locale: string;
  title: string;
  headings: string[];
  headingContract?: 'exact';
  keywords: string[];
  conceptIds?: string[];
  referenceIds?: string[];
  pageCount?: number;
};

export type LearningMdxRuntimeCapabilities = {
  needsDomainAdapter: boolean;
  needsReferenceRuntime: boolean;
};

export type LearningMdxPath = {
  domainId: string;
  lessonId: string;
  locale: string;
};

export type LearningMdxSearchDocument = LearningMdxPath & {
  text: string;
};

export function parseLearningMdxPath(filePath: string): LearningMdxPath | null {
  const normalizedPath = filePath.replaceAll('\\', '/');
  const match = normalizedPath.match(/(?:^|\/)learning\/([^/]+)\/(?:.*\/)?([^/]+?)\.([a-z]{2,3}(?:-[a-z0-9]+)*)\.mdx$/i);
  return match ? {
    domainId: match[1],
    lessonId: match[2].replace(/^\d+(?:\.\d+)+-/, ''),
    locale: match[3].toLowerCase(),
  } : null;
}

export function getLearningMdxComponentNames(source: string): string[] {
  return [...new Set(
    [...source.matchAll(/(?<!['"])<\/?([A-Z][A-Za-z0-9]*)\b/g)].map((match) => match[1]),
  )];
}

export function getLearningMdxLocaleCandidates(
  requestedLocale: string,
  fallbackLocales: readonly string[] = [],
): string[] {
  return [...new Set([requestedLocale, ...fallbackLocales].map((locale) => locale.toLowerCase()))];
}

export function normalizeLearningSearch(value: string): string {
  return value.trim().toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
}
