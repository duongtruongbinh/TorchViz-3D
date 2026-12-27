import { useId } from 'react';
import type { SlideFn } from '../deep-learning/transformer/kit';
import { AnchorContext } from '../deep-learning/transformer/shared';
import { ATTENTION_SLIDES } from './AttentionVisuals';
import { ABLATION_SLIDES, PATCHING_SLIDES } from './CausalVisuals';
import { DISCOVERY_SLIDES, IOI_SLIDES } from './CircuitVisuals';
import { FACT_SLIDES } from './FactVisuals';
import { FOUNDATION_SLIDES } from './FoundationsVisuals';
import { INDUCTION_SLIDES } from './InductionVisuals';
import { LAB_SLIDES } from './LabVisuals';

// One table of slides per chapter
const SLIDES = { ...FOUNDATION_SLIDES, ...ATTENTION_SLIDES, ...INDUCTION_SLIDES, ...ABLATION_SLIDES, ...PATCHING_SLIDES, ...IOI_SLIDES, ...DISCOVERY_SLIDES, ...FACT_SLIDES, ...LAB_SLIDES };

export type MechInterpSlide = keyof typeof SLIDES;

/** `anchor` repeats a lesson figure in a Code Lab, smaller and without its lead sentence. */
export function MechInterpVisual({ slide, anchor = false }: { slide: MechInterpSlide; anchor?: boolean }) {
  const uid = useId().replaceAll(':', '');
  const figure = (SLIDES[slide] as SlideFn | undefined)?.(uid);
  return (
    <AnchorContext.Provider value={anchor}>
      <div className={anchor ? 'mx-auto w-full max-w-2xl' : undefined}>{figure}</div>
    </AnchorContext.Provider>
  );
}
