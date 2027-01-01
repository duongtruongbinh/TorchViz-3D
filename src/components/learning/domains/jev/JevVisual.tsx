import { useId } from 'react';
import { cx } from '../../theme';
import type { SlideFn } from '../llm-ai-engineering/transformer/kit';
import { AnchorContext } from '../llm-ai-engineering/transformer/shared';
import { AGENT_SLIDES } from './AgentVisuals';
import { CALIBRATION_SLIDES } from './CalibrationVisuals';
import { CHOOSE_SLIDES } from './ChooseVisuals';
import { CLASSIFY_SLIDES } from './ClassifyVisuals';
import { ESCALATE_SLIDES } from './EscalateVisuals';
import { INSIDE_SLIDES } from './InsideVisuals';
import { LIMITS_SLIDES } from './LimitsVisuals';
import { QUESTION_TYPE_SLIDES } from './QuestionTypeVisuals';
import { SYSTEM_SLIDES } from './SystemVisuals';

// One table of slides per file, in lesson order
const SLIDES = {
  ...CHOOSE_SLIDES,
  ...INSIDE_SLIDES,
  ...QUESTION_TYPE_SLIDES,
  ...CLASSIFY_SLIDES,
  ...AGENT_SLIDES,
  ...CALIBRATION_SLIDES,
  ...ESCALATE_SLIDES,
  ...LIMITS_SLIDES,
  ...SYSTEM_SLIDES,
};

type JevSlide = keyof typeof SLIDES;

/** `anchor` repeats a lesson figure in a Code Lab, smaller and without its lead sentence. */
export function JevVisual({ slide, anchor = false }: { slide: JevSlide; anchor?: boolean }) {
  const uid = useId().replaceAll(':', '');
  const figure = (SLIDES[slide] as SlideFn | undefined)?.(uid);
  return (
    <AnchorContext.Provider value={anchor}>
      <div className={cx('[--fig-label:500]', anchor && 'mx-auto w-full max-w-2xl')}>{figure}</div>
    </AnchorContext.Provider>
  );
}
