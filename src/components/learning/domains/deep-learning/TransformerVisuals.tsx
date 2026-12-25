import { useId } from 'react';
import {
  EmbBlockBreakdownSlide,
  EmbIntroWordEmbeddingSlide,
  EmbNodeWrapupSlide,
  EmbOneHotExplainSlide,
  EmbOrderProblemSlide,
  EmbPositionalNeedSlide,
  EmbSimpleNnIdeaSlide,
  EmbTextToNumbersSlide,
  EmbTokenConceptSlide,
  EmbTokenIdLimitSlide,
  EmbTokenIdStepSlide,
  EmbTokenLevelsSlide,
  EmbTokenParallelSlide,
  EmbTokenVectorStepSlide,
  EmbTrainedJointlySlide,
  EmbVocabularySlide,
  TokEmbAnyLengthSlide,
  TokEmbBackpropOptimizeSlide,
  TokEmbChooseDimSlide,
  TokEmbDimScaleSlide,
  TokEmbEtudiantInputSlide,
  TokEmbEtudiantLinearSlide,
  TokEmbEtudiantRepresentationSlide,
  TokEmbForwardPassSlide,
  TokEmbInitActivationSlide,
  TokEmbJeRepresentationSlide,
  TokEmbLearnEBridgeSlide,
  TokEmbLinearOutputSlide,
  TokEmbMatrixToNnSlide,
  TokEmbNeuronPurposeSlide,
  TokEmbRecapSlide,
  TokEmbReuseAllSlide,
  TokEmbSimpleNnSlide,
  TokEmbVocabScaleSlide,
} from './transformer/EmbeddingVisuals';
import {
  type EdSlideId,
  EdStepSlide,
} from './transformer/EncoderDecoderVisuals';
import {
  type MhSlideId,
  MhStepSlide,
} from './transformer/MultiHeadVisuals';
import {
  PosEncAddSlotsSlide,
  PosEncAllTokensSliceSlide,
  PosEncFillRemainingSlide,
  PosEncFinalSumSlide,
  PosEncFlowWrapupSlide,
  PosEncFreqIntroSlide,
  PosEncGreenExampleSlide,
  PosEncIntroSlide,
  PosEncMiddleUnchangedSlide,
  PosEncOrangeExampleSlide,
  PosEncOrderProblemSlide,
  PosEncRepeatNoteSlide,
  PosEncSinCosSlide,
  PosEncSwapEmbSamePeSlide,
  PosEncSwapSetupSlide,
  PosEncToken0SliceSlide,
  PosEncUniqueSequenceSlide,
  PosEncWiderWavesSlide,
  PosEncXAxisIntroSlide,
} from './transformer/PositionalVisuals';
import {
  IntroProseSlide,
  MachineTranslationIntroSlide,
  RnnFeedbackLoopsSlide,
  RnnLongRangeSlide,
  RnnOverviewSlide,
  RnnParallelizationSlide,
  RnnSeq2SeqSlide,
  RnnSharingWeightsSlide,
  RnnToTransformerBridgeSlide,
  RnnTradeoffSlide,
} from './transformer/RnnVisuals';
import {
  AttentionIntuitionSlide,
  SaAssociationSlide,
  SaDotProductQuestionSlide,
  SaEncodeEachSlide,
  SaItQuestionSlide,
  SaPolysemyMoleSlide,
  SaSimilarityImpactSlide,
  type SaSlideId,
  SaStepSlide,
} from './transformer/SelfAttentionVisuals';

import { MASK_SLIDES } from './transformer/MaskVisuals';
import { NORMALIZATION_SLIDES } from './transformer/NormalizationVisuals';
import { PREPROCESSING_SLIDES } from './transformer/PreprocessingVisuals';
import { REAL_MODEL_SLIDES } from './transformer/RealModelVisuals';
import { TOKENIZATION_SLIDES } from './transformer/TokenizationVisuals';
import { TRAINING_SLIDES } from './transformer/TrainingVisuals';
import { VOCABULARY_SLIDES } from './transformer/VocabularyVisuals';
import { DECODER_ONLY_SLIDES } from './transformer/DecoderOnlyVisuals';
import { BLOCK_DESIGN_SLIDES } from './transformer/BlockDesignVisuals';
import { MOE_SLIDES } from './transformer/MoeVisuals';
import { SCALING_SLIDES } from './transformer/ScalingVisuals';
import { POST_TRAINING_SLIDES } from './transformer/PostTrainingVisuals';
import { SERVING_SLIDES } from './transformer/ServingVisuals';
import { VISION_SLIDES } from './transformer/VisionVisuals';
import { INTERPRETABILITY_SLIDES } from './transformer/InterpretabilityVisuals';
import { ALTERNATIVES_SLIDES } from './transformer/AlternativesVisuals';
import { DIRECTIONS_SLIDES } from './transformer/DirectionsVisuals';
import { LAB_SLIDES } from './transformer/LabVisuals';
import type { SlideFn } from './transformer/kit';

// Lessons 1.5.8 onward: one table of slides per lesson
const LESSON_SLIDES = {
  ...TRAINING_SLIDES,
  ...MASK_SLIDES,
  ...NORMALIZATION_SLIDES,
  ...VOCABULARY_SLIDES,
  ...TOKENIZATION_SLIDES,
  ...PREPROCESSING_SLIDES,
  ...REAL_MODEL_SLIDES,
  ...DECODER_ONLY_SLIDES,
  ...BLOCK_DESIGN_SLIDES,
  ...MOE_SLIDES,
  ...SCALING_SLIDES,
  ...POST_TRAINING_SLIDES,
  ...SERVING_SLIDES,
  ...VISION_SLIDES,
  ...INTERPRETABILITY_SLIDES,
  ...ALTERNATIVES_SLIDES,
  ...DIRECTIONS_SLIDES,
  ...LAB_SLIDES,
};
const isLessonSlide = (slide: string): slide is keyof typeof LESSON_SLIDES => slide in LESSON_SLIDES;

export type TransformerSlide =
  | 'intro-prose'
  | 'rnn-overview'
  | 'rnn-seq2seq'
  | 'rnn-sharing-weights'
  | 'rnn-feedback-loops'
  | 'rnn-tradeoff'
  | 'rnn-long-range'
  | 'rnn-parallelization'
  | 'rnn-to-transformer'
  | 'machine-translation-intro'
  | 'emb-text-to-numbers'
  | 'emb-intro-word-embedding'
  | 'emb-simple-nn-idea'
  | 'emb-vocabulary'
  | 'emb-token-concept'
  | 'emb-token-levels'
  | 'emb-block-breakdown'
  | 'emb-token-id-step'
  | 'emb-token-id-limit'
  | 'emb-token-vector-step'
  | 'emb-token-parallel'
  | 'emb-order-problem'
  | 'emb-trained-jointly'
  | 'emb-onehot-explain'
  | 'emb-positional-need'
  | 'emb-node-wrapup'
  | 'tok-emb-simple-nn'
  | 'tok-emb-learn-e-bridge'
  | 'tok-emb-map-rows'
  | 'tok-emb-map-weights'
  | 'tok-emb-map-cols'
  | 'tok-emb-vocab-scale'
  | 'tok-emb-forward-pass'
  | 'tok-emb-choose-dim'
  | 'tok-emb-dim-scale'
  | 'tok-emb-neuron-purpose'
  | 'tok-emb-init-activation'
  | 'tok-emb-linear-output'
  | 'tok-emb-je-representation'
  | 'tok-emb-etudiant-input'
  | 'tok-emb-etudiant-linear'
  | 'tok-emb-etudiant-representation'
  | 'tok-emb-recap'
  | 'tok-emb-reuse-all'
  | 'tok-emb-any-length'
  | 'tok-emb-backprop-optimize'
  | 'pos-enc-order-problem'
  | 'pos-enc-intro'
  | 'pos-enc-add-slots'
  | 'pos-enc-sin-cos'
  | 'pos-enc-freq-intro'
  | 'pos-enc-xaxis-intro'
  | 'pos-enc-green-example'
  | 'pos-enc-orange-example'
  | 'pos-enc-fill-remaining'
  | 'pos-enc-token0-slice'
  | 'pos-enc-all-tokens-slice'
  | 'pos-enc-repeat-note'
  | 'pos-enc-wider-waves'
  | 'pos-enc-unique-sequence'
  | 'pos-enc-final-sum'
  | 'pos-enc-swap-setup'
  | 'pos-enc-swap-emb-same-pe'
  | 'pos-enc-middle-unchanged'
  | 'pos-enc-flow-wrapup'
  | 'sa-it-question'
  | 'attention-intuition'
  | 'sa-encode-each'
  | 'sa-association'
  | 'sa-similarity-impact'
  | 'sa-polysemy-mole'
  | 'sa-dot-product-question'
  | SaSlideId
  | MhSlideId
  | EdSlideId
  | keyof typeof LESSON_SLIDES;

export function TransformerVisual({ slide, assetPath }: { slide: TransformerSlide; assetPath?: string }) {
  const uid = useId().replaceAll(':', '');
  if (isLessonSlide(slide)) return (LESSON_SLIDES[slide] as SlideFn)(uid);
  switch (slide) {
    case 'intro-prose':
      return <IntroProseSlide assetPath={assetPath} />;
    case 'rnn-overview':
      return <RnnOverviewSlide uid={uid} />;
    case 'rnn-seq2seq':
      return <RnnSeq2SeqSlide uid={uid} />;
    case 'rnn-sharing-weights':
      return <RnnSharingWeightsSlide uid={uid} />;
    case 'rnn-feedback-loops':
      return <RnnFeedbackLoopsSlide uid={uid} />;
    case 'rnn-tradeoff':
      return <RnnTradeoffSlide />;
    case 'rnn-long-range':
      return <RnnLongRangeSlide uid={uid} />;
    case 'rnn-parallelization':
      return <RnnParallelizationSlide uid={uid} />;
    case 'rnn-to-transformer':
      return <RnnToTransformerBridgeSlide uid={uid} />;
    case 'machine-translation-intro':
      return <MachineTranslationIntroSlide uid={uid} />;
    case 'emb-text-to-numbers':
      return <EmbTextToNumbersSlide uid={uid} />;
    case 'emb-intro-word-embedding':
      return <EmbIntroWordEmbeddingSlide uid={uid} />;
    case 'emb-simple-nn-idea':
      return <EmbSimpleNnIdeaSlide />;
    case 'emb-vocabulary':
      return <EmbVocabularySlide uid={uid} />;
    case 'emb-token-concept':
      return <EmbTokenConceptSlide />;
    case 'emb-token-levels':
      return <EmbTokenLevelsSlide />;
    case 'emb-block-breakdown':
      return <EmbBlockBreakdownSlide uid={uid} />;
    case 'emb-token-id-step':
      return <EmbTokenIdStepSlide uid={uid} />;
    case 'emb-token-id-limit':
      return <EmbTokenIdLimitSlide uid={uid} />;
    case 'emb-token-vector-step':
      return <EmbTokenVectorStepSlide uid={uid} />;
    case 'emb-token-parallel':
      return <EmbTokenParallelSlide uid={uid} />;
    case 'emb-trained-jointly':
      return <EmbTrainedJointlySlide uid={uid} />;
    case 'emb-onehot-explain':
      return <EmbOneHotExplainSlide uid={uid} />;
    case 'emb-order-problem':
      return <EmbOrderProblemSlide uid={uid} />;
    case 'emb-positional-need':
      return <EmbPositionalNeedSlide uid={uid} />;
    case 'emb-node-wrapup':
      return <EmbNodeWrapupSlide uid={uid} />;
    case 'tok-emb-simple-nn':
      return <TokEmbSimpleNnSlide uid={uid} />;
    case 'tok-emb-learn-e-bridge':
      return <TokEmbLearnEBridgeSlide uid={uid} />;
    case 'tok-emb-map-rows':
      return <TokEmbMatrixToNnSlide uid={uid} focus="rows" />;
    case 'tok-emb-map-weights':
      return <TokEmbMatrixToNnSlide uid={uid} focus="weights" />;
    case 'tok-emb-map-cols':
      return <TokEmbMatrixToNnSlide uid={uid} focus="cols" />;
    case 'tok-emb-vocab-scale':
      return <TokEmbVocabScaleSlide uid={uid} />;
    case 'tok-emb-forward-pass':
      return <TokEmbForwardPassSlide uid={uid} />;
    case 'tok-emb-choose-dim':
      return <TokEmbChooseDimSlide uid={uid} />;
    case 'tok-emb-dim-scale':
      return <TokEmbDimScaleSlide uid={uid} />;
    case 'tok-emb-neuron-purpose':
      return <TokEmbNeuronPurposeSlide uid={uid} />;
    case 'tok-emb-init-activation':
      return <TokEmbInitActivationSlide uid={uid} />;
    case 'tok-emb-linear-output':
      return <TokEmbLinearOutputSlide uid={uid} />;
    case 'tok-emb-je-representation':
      return <TokEmbJeRepresentationSlide uid={uid} />;
    case 'tok-emb-etudiant-input':
      return <TokEmbEtudiantInputSlide uid={uid} />;
    case 'tok-emb-etudiant-linear':
      return <TokEmbEtudiantLinearSlide uid={uid} />;
    case 'tok-emb-etudiant-representation':
      return <TokEmbEtudiantRepresentationSlide uid={uid} />;
    case 'tok-emb-recap':
      return <TokEmbRecapSlide uid={uid} />;
    case 'tok-emb-reuse-all':
      return <TokEmbReuseAllSlide uid={uid} />;
    case 'tok-emb-any-length':
      return <TokEmbAnyLengthSlide uid={uid} />;
    case 'tok-emb-backprop-optimize':
      return <TokEmbBackpropOptimizeSlide uid={uid} />;
    case 'pos-enc-order-problem':
      return <PosEncOrderProblemSlide uid={uid} />;
    case 'pos-enc-intro':
      return <PosEncIntroSlide uid={uid} />;
    case 'pos-enc-add-slots':
      return <PosEncAddSlotsSlide uid={uid} />;
    case 'pos-enc-sin-cos':
      return <PosEncSinCosSlide uid={uid} />;
    case 'pos-enc-freq-intro':
      return <PosEncFreqIntroSlide uid={uid} />;
    case 'pos-enc-xaxis-intro':
      return <PosEncXAxisIntroSlide uid={uid} />;
    case 'pos-enc-green-example':
      return <PosEncGreenExampleSlide uid={uid} />;
    case 'pos-enc-orange-example':
      return <PosEncOrangeExampleSlide uid={uid} />;
    case 'pos-enc-fill-remaining':
      return <PosEncFillRemainingSlide uid={uid} />;
    case 'pos-enc-token0-slice':
      return <PosEncToken0SliceSlide uid={uid} />;
    case 'pos-enc-all-tokens-slice':
      return <PosEncAllTokensSliceSlide uid={uid} />;
    case 'pos-enc-repeat-note':
      return <PosEncRepeatNoteSlide uid={uid} />;
    case 'pos-enc-wider-waves':
      return <PosEncWiderWavesSlide uid={uid} />;
    case 'pos-enc-unique-sequence':
      return <PosEncUniqueSequenceSlide uid={uid} />;
    case 'pos-enc-final-sum':
      return <PosEncFinalSumSlide uid={uid} />;
    case 'pos-enc-swap-setup':
      return <PosEncSwapSetupSlide uid={uid} />;
    case 'pos-enc-swap-emb-same-pe':
      return <PosEncSwapEmbSamePeSlide uid={uid} />;
    case 'pos-enc-middle-unchanged':
      return <PosEncMiddleUnchangedSlide uid={uid} />;
    case 'pos-enc-flow-wrapup':
      return <PosEncFlowWrapupSlide uid={uid} />;
    case 'sa-it-question':
      return <SaItQuestionSlide />;
    case 'attention-intuition':
      return <AttentionIntuitionSlide />;
    case 'sa-encode-each':
      return <SaEncodeEachSlide />;
    case 'sa-association':
      return <SaAssociationSlide />;
    case 'sa-similarity-impact':
      return <SaSimilarityImpactSlide />;
    case 'sa-polysemy-mole':
      return <SaPolysemyMoleSlide uid={uid} />;
    case 'sa-dot-product-question':
      return <SaDotProductQuestionSlide />;
    case 'sa-input-nn':
    case 'sa-input-x':
    case 'sa-dot-setup':
    case 'sa-dot-sum':
    case 'sa-dot-suis':
    case 'sa-dot-etudiant':
    case 'sa-dot-scores':
    case 'sa-matrix-full':
    case 'sa-problem-diag':
    case 'sa-problem-sym':
    case 'sa-self-skip':
    case 'sa-problem-oneway':
    case 'sa-matrix-wish':
    case 'sa-linear-step':
    case 'sa-qk-idea':
    case 'sa-qk-roles':
    case 'sa-qk-focus-q':
    case 'sa-qk-db':
    case 'sa-qk-named-k':
    case 'sa-query-net':
    case 'sa-query-1':
    case 'sa-query-2':
    case 'sa-queries-all':
    case 'sa-key-net':
    case 'sa-key-1':
    case 'sa-key-2':
    case 'sa-keys-all':
    case 'sa-qk-setup':
    case 'sa-qk-je':
    case 'sa-qk-suis':
    case 'sa-qk-etudiant':
    case 'sa-qk-scores':
    case 'sa-qk-matrix':
    case 'sa-qk-scale':
    case 'sa-qk-softmax':
    case 'sa-attn-done':
    case 'sa-value-idea':
    case 'sa-value-net':
    case 'sa-values-all':
    case 'sa-av-setup':
    case 'sa-value-scale':
    case 'sa-value-sum':
    case 'sa-z-all':
    case 'sa-formula':
    case 'sa-qkv-recap':
    case 'sa-compare':
      return <SaStepSlide id={slide} uid={uid} />;
    case 'mh-recap-sentence':
    case 'mh-recap-emb':
    case 'mh-recap-pos':
    case 'mh-recap-x':
    case 'mh-recap-sa':
    case 'mh-recap-z':
    case 'mh-size-problem':
    case 'mh-wo-idea':
    case 'mh-wo-calc':
    case 'mh-wo-all':
    case 'mh-res-bypass':
    case 'mh-res-add':
    case 'mh-res-all':
    case 'mh-res-keep':
    case 'mh-res-grad':
    case 'mh-summary':
    case 'mh-heads-stack':
    case 'mh-heads-out':
    case 'mh-heads-idea':
    case 'mh-heads-init':
    case 'mh-heads-expect':
    case 'mh-heads-count':
    case 'mh-heads-concat':
    case 'mh-heads-wo':
    case 'mh-heads-summary':
      return <MhStepSlide id={slide} uid={uid} />;
    case 'ed-enc-mlp-what':
    case 'ed-enc-mlp-res':
    case 'ed-encoder-intro':
    case 'ed-encoder-goal':
    case 'ed-decoder-intro':
    case 'ed-dec-link':
    case 'ed-dec-input':
    case 'ed-decoder-goal':
    case 'ed-ar-first':
    case 'ed-ar-second':
    case 'ed-ar-third':
    case 'ed-ar-fourth':
    case 'ed-ar-end':
    case 'ed-ar-summary':
    case 'ed-dec-embed':
    case 'ed-dec-onehot':
    case 'ed-unit-one':
    case 'ed-unit-copies':
    case 'ed-par-emb':
    case 'ed-par-pe':
    case 'ed-par-qkv':
    case 'ed-par-sa':
    case 'ed-par-res':
    case 'ed-par-mlp':
    case 'ed-par-gpu':
    case 'ed-dec-unit':
    case 'ed-dec-same-diff':
    case 'ed-dec-next-input':
    case 'ed-dec-pe':
    case 'ed-dec-sa':
    case 'ed-dec-qkv':
    case 'ed-dec-attn':
    case 'ed-dec-diff':
    case 'ed-dec-res':
    case 'ed-x-need':
    case 'ed-x-key':
    case 'ed-x-value':
    case 'ed-x-query':
    case 'ed-x-weights':
    case 'ed-x-out':
    case 'ed-x-res':
    case 'ed-x-multihead':
    case 'ed-mlp-what':
    case 'ed-mlp-res':
    case 'ed-out-linear':
    case 'ed-out-softmax':
    case 'ed-out-pick':
    case 'ed-out-next':
    case 'ed-summary':
      return <EdStepSlide id={slide} uid={uid} />;
  }
}
