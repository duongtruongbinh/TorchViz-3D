import type { LLM_MECHANISTIC_INTERPRETABILITY_MDX_COMPONENT_NAMES } from '../../../../content/learning/mdxComponents';
import type { LearningMdxComponent } from '../../learningMdxComponents';
import { MechInterpVisual } from './MechInterpVisual';

export const mechInterpMdxComponents = {
  MechInterpVisual: MechInterpVisual as LearningMdxComponent,
} satisfies Record<(typeof LLM_MECHANISTIC_INTERPRETABILITY_MDX_COMPONENT_NAMES)[number], LearningMdxComponent>;
