import { useId } from 'react';
import type { SlideFn } from '../deep-learning/transformer/kit';
import { AnchorContext } from '../deep-learning/transformer/shared';
import { cx } from '../../theme';
import { BASELINE_SLIDES, HIDDEN_SLIDES, OPEN_SLIDES } from './ApplicationVisuals';
import { ATTENTION_SLIDES } from './AttentionVisuals';
import { BLOCK_SLIDES } from './BlockVisuals';
import { ABLATION_SLIDES, PATCHING_SLIDES } from './CausalVisuals';
import { GRAPH_SLIDES, PLAN_SLIDES, TRANSCODER_SLIDES, TWO_STEP_SLIDES } from './CircuitTracingVisuals';
import { DISCOVERY_SLIDES, IOI_SLIDES } from './CircuitVisuals';
import { CONCEPT_SLIDES, PROBE_SLIDES, REFUSAL_SLIDES, STEERING_SLIDES } from './DirectionVisuals';
import { FACT_SLIDES } from './FactVisuals';
import { FOUNDATION_SLIDES } from './FoundationsVisuals';
import { INDUCTION_SLIDES } from './InductionVisuals';
import { LAB_SLIDES } from './LabVisuals';
import { SAE_CHECK_SLIDES, SAE_SLIDES } from './SaeVisuals';
import { READING_AND_LOGIT_SLIDES } from './ReadingVisuals';
import { NEURON_SLIDES, SUPERPOSITION_SLIDES } from './SuperpositionVisuals';
import { VECTOR_AND_STREAM_SLIDES } from './VectorVisuals';

// One table of slides per chapter
const SLIDES = {
  ...FOUNDATION_SLIDES, ...READING_AND_LOGIT_SLIDES, ...BLOCK_SLIDES, ...VECTOR_AND_STREAM_SLIDES,
  ...ATTENTION_SLIDES, ...INDUCTION_SLIDES, ...ABLATION_SLIDES, ...PATCHING_SLIDES, ...IOI_SLIDES, ...DISCOVERY_SLIDES, ...FACT_SLIDES,
  ...NEURON_SLIDES, ...SUPERPOSITION_SLIDES, ...SAE_SLIDES, ...SAE_CHECK_SLIDES, ...PROBE_SLIDES, ...CONCEPT_SLIDES, ...STEERING_SLIDES, ...REFUSAL_SLIDES,
  ...TRANSCODER_SLIDES, ...GRAPH_SLIDES, ...TWO_STEP_SLIDES, ...PLAN_SLIDES, ...HIDDEN_SLIDES, ...BASELINE_SLIDES, ...OPEN_SLIDES, ...LAB_SLIDES,
};

type MechInterpSlide = keyof typeof SLIDES;

/** `anchor` repeats a lesson figure in a Code Lab, smaller and without its lead sentence. */
export function MechInterpVisual({ slide, anchor = false }: { slide: MechInterpSlide; anchor?: boolean }) {
  const uid = useId().replaceAll(':', '');
  const figure = (SLIDES[slide] as SlideFn | undefined)?.(uid);
  return (
    <AnchorContext.Provider value={anchor}>
      <div className={cx('[--fig-label:500]', anchor && 'mx-auto w-full max-w-2xl')}>{figure}</div>
    </AnchorContext.Provider>
  );
}
