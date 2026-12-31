import type { LLM_MDX_COMPONENT_NAMES } from '../../../../content/learning/mdxComponents';
import type { LearningMdxComponent } from '../../learningMdxComponents';
import { LabSetup } from './transformer/LabSetup';
import { TransformerVisual } from './TransformerVisuals';

type LlmComponentName = (typeof LLM_MDX_COMPONENT_NAMES)[number];

export const llmMdxComponents = {
  LabSetup: LabSetup as LearningMdxComponent,
  TransformerVisual: TransformerVisual as LearningMdxComponent,
} satisfies Record<LlmComponentName, LearningMdxComponent>;
