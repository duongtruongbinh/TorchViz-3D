import { useId } from 'react';
import { EMBEDDING_SLIDES } from './transformer/EmbeddingVisuals';
import { ENCODER_DECODER_SLIDES } from './transformer/EncoderDecoderVisuals';
import { MLP_SLIDES } from './transformer/MlpVisuals';
import { MULTI_HEAD_SLIDES } from './transformer/MultiHeadVisuals';
import { POSITIONAL_SLIDES } from './transformer/PositionalVisuals';
import { IntroProseSlide, RNN_SLIDES } from './transformer/RnnVisuals';
import { SELF_ATTENTION_SLIDES } from './transformer/SelfAttentionVisuals';
import { MASK_SLIDES } from './transformer/MaskVisuals';
import { NORMALIZATION_SLIDES } from './transformer/NormalizationVisuals';
import { PREPROCESSING_SLIDES } from './transformer/PreprocessingVisuals';
import { REAL_MODEL_SLIDES } from './transformer/RealModelVisuals';
import { RESIDUAL_SLIDES } from './transformer/ResidualVisuals';
import { TOKENIZATION_SLIDES } from './transformer/TokenizationVisuals';
import { TRAINING_SLIDES } from './transformer/TrainingVisuals';
import { VOCABULARY_SLIDES } from './transformer/VocabularyVisuals';
import { WEIGHT_TYING_SLIDES } from './transformer/WeightTyingVisuals';
import { PERPLEXITY_SLIDES } from './transformer/PerplexityVisuals';
import { DECODER_ONLY_SLIDES } from './transformer/DecoderOnlyVisuals';
import { BLOCK_DESIGN_SLIDES } from './transformer/BlockDesignVisuals';
import { MOE_SLIDES } from './transformer/MoeVisuals';
import { SCALING_SLIDES } from './transformer/ScalingVisuals';
import { POST_TRAINING_SLIDES } from './transformer/PostTrainingVisuals';
import { SERVING_SLIDES } from './transformer/ServingVisuals';
import { VISION_SLIDES } from './transformer/VisionVisuals';
import { INTERPRETABILITY_SLIDES } from './transformer/InterpretabilityVisuals';
import { ALTERNATIVES_SLIDES } from './transformer/AlternativesVisuals';
import { RETROSPECTIVE_SLIDES } from './transformer/RetrospectiveVisuals';
import { DIRECTIONS_SLIDES } from './transformer/DirectionsVisuals';
import { LAB_SLIDES } from './transformer/LabVisuals';
import { SMALL_MODEL_LAB_SLIDES } from './transformer/SmallModelLabVisuals';
import { MAP_SLIDES } from './transformer/ArchitectureMap';
import { EMBEDDING_LAB_SLIDES } from './transformer/EmbeddingLabVisuals';
import { EMBEDDING_ZOOM_SLIDES } from './transformer/EmbeddingZoomVisuals';
import type { SlideFn } from './transformer/kit';
import { AnchorContext } from './transformer/shared';

// One table of slides per file
const SLIDES = {
  ...RNN_SLIDES,
  ...EMBEDDING_SLIDES,
  ...POSITIONAL_SLIDES,
  ...SELF_ATTENTION_SLIDES,
  ...MULTI_HEAD_SLIDES,
  ...RESIDUAL_SLIDES,
  ...MLP_SLIDES,
  ...ENCODER_DECODER_SLIDES,
  ...TRAINING_SLIDES,
  ...MASK_SLIDES,
  ...NORMALIZATION_SLIDES,
  ...VOCABULARY_SLIDES,
  ...TOKENIZATION_SLIDES,
  ...PREPROCESSING_SLIDES,
  ...REAL_MODEL_SLIDES,
  ...WEIGHT_TYING_SLIDES,
  ...PERPLEXITY_SLIDES,
  ...DECODER_ONLY_SLIDES,
  ...BLOCK_DESIGN_SLIDES,
  ...MOE_SLIDES,
  ...SCALING_SLIDES,
  ...POST_TRAINING_SLIDES,
  ...SERVING_SLIDES,
  ...VISION_SLIDES,
  ...INTERPRETABILITY_SLIDES,
  ...ALTERNATIVES_SLIDES,
  ...RETROSPECTIVE_SLIDES,
  ...DIRECTIONS_SLIDES,
  ...LAB_SLIDES,
  ...SMALL_MODEL_LAB_SLIDES,
  ...MAP_SLIDES,
  ...EMBEDDING_ZOOM_SLIDES,
  ...EMBEDDING_LAB_SLIDES,
};

export type TransformerSlide = 'intro-prose' | keyof typeof SLIDES;

/** `anchor` repeats a lesson figure in a Code Lab, smaller and without its lead sentence. */
export function TransformerVisual({ anchor, ...props }: { slide: TransformerSlide; assetPath?: string; anchor?: boolean }) {
  if (!anchor) return <TransformerSlideView {...props} />;
  return (
    <AnchorContext.Provider value={true}>
      <div className="mx-auto w-full max-w-2xl"><TransformerSlideView {...props} /></div>
    </AnchorContext.Provider>
  );
}

function TransformerSlideView({ slide, assetPath }: { slide: TransformerSlide; assetPath?: string }) {
  const uid = useId().replaceAll(':', '');
  if (slide === 'intro-prose') return <IntroProseSlide assetPath={assetPath} />;
  return (SLIDES[slide] as SlideFn | undefined)?.(uid);
}
