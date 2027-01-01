import type { JEV_MDX_COMPONENT_NAMES } from '../../../../content/learning/mdxComponents';
import type { LearningMdxComponent } from '../../learningMdxComponents';
import { JevVisual } from './JevVisual';

export const jevMdxComponents = {
  JevVisual: JevVisual as LearningMdxComponent,
} satisfies Record<(typeof JEV_MDX_COMPONENT_NAMES)[number], LearningMdxComponent>;
