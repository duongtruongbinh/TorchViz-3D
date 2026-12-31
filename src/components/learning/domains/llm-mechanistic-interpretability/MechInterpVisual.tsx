import { useId } from 'react';
import type { SlideFn } from '../llm-ai-engineering/transformer/kit';
import { AnchorContext } from '../llm-ai-engineering/transformer/shared';
import { cx } from '../../theme';
import { ABLATION_SLIDES } from './AblationVisuals';
import { BASELINE_SLIDES } from './BaselineVisuals';
import { HIDDEN_SLIDES } from './HiddenVisuals';
import { OPEN_SLIDES } from './OpenVisuals';
import { TRIAL_SLIDES } from './TrialVisuals';
import { MLP_SLIDES } from './BlockVisuals';
import { GRAPH_SLIDES } from './AttributionVisuals';
import { TRANSCODER_SLIDES } from './TranscoderVisuals';
import { RHYME_SLIDES } from './RhymeVisuals';
import { SUM_SLIDES } from './SumVisuals';
import { TWO_STEP_SLIDES } from './TwoStepVisuals';
import { DISCOVERY_SLIDES } from './DiscoveryVisuals';
import { COMPOSITION_SLIDES } from './ComposeVisuals';
import { CONTEXT_SLIDES } from './ContextVisuals';
import { CONCEPT_SLIDES, PROBE_SLIDES, REFUSAL_SLIDES, STEERING_SLIDES } from './DirectionVisuals';
import { EVIDENCE_SLIDES } from './EvidenceVisuals';
import { FACT_SLIDES } from './FactVisuals';
import { FOUNDATION_SLIDES } from './FoundationsVisuals';
import { HEAD_BOX_SLIDES } from './HeadBoxVisuals';
import { ATTRIBUTION_SLIDES } from './GradientVisuals';
import { HEAD_PATCH_SLIDES } from './HeadPatchVisuals';
import { HEAD_SLIDES } from './HeadVisuals';
import { INDUCTION_SLIDES } from './InductionVisuals';
import { IOI_CHECK_SLIDES } from './IoiCheckVisuals';
import { IOI_SLIDES } from './IoiVisuals';
import { LAB_SLIDES } from './LabVisuals';
import { LENS_SLIDES } from './LensVisuals';
import { PATCHING_SLIDES } from './PatchingVisuals';
import { QK_OV_SLIDES } from './QkOvVisuals';
import { SAE_CHECK_SLIDES } from './SaeCheckVisuals';
import { SAE_SLIDES } from './SaeVisuals';
import { READING_AND_LOGIT_SLIDES } from './ReadingVisuals';
import { RULER_SLIDES } from './RulerVisuals';
import { STREAM_SLIDES } from './StreamVisuals';
import { NEURON_SLIDES, SUPERPOSITION_SLIDES } from './SuperpositionVisuals';
import { TRACE_SLIDES } from './TraceVisuals';
import { WHY_SLIDES } from './WhyVisuals';

// One table of slides per file, in lesson order
const SLIDES = {
  ...WHY_SLIDES, ...FOUNDATION_SLIDES, ...READING_AND_LOGIT_SLIDES, ...HEAD_BOX_SLIDES, ...HEAD_SLIDES, ...MLP_SLIDES, ...RULER_SLIDES, ...STREAM_SLIDES,
  ...CONTEXT_SLIDES, ...LENS_SLIDES, ...QK_OV_SLIDES, ...INDUCTION_SLIDES, ...COMPOSITION_SLIDES, ...EVIDENCE_SLIDES, ...ABLATION_SLIDES, ...PATCHING_SLIDES, ...HEAD_PATCH_SLIDES, ...IOI_SLIDES, ...IOI_CHECK_SLIDES, ...DISCOVERY_SLIDES, ...ATTRIBUTION_SLIDES, ...TRACE_SLIDES, ...FACT_SLIDES,
  ...NEURON_SLIDES, ...SUPERPOSITION_SLIDES, ...SAE_SLIDES, ...SAE_CHECK_SLIDES, ...PROBE_SLIDES, ...CONCEPT_SLIDES, ...STEERING_SLIDES, ...REFUSAL_SLIDES,
  ...TRANSCODER_SLIDES, ...GRAPH_SLIDES, ...TWO_STEP_SLIDES, ...RHYME_SLIDES, ...SUM_SLIDES, ...HIDDEN_SLIDES, ...BASELINE_SLIDES, ...OPEN_SLIDES, ...TRIAL_SLIDES, ...LAB_SLIDES,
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
