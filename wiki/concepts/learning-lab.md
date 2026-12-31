---
title: Learning Lab
type: Active Subsystem
updated: 2026-12-28
---

# Learning Lab

This page documents the active Landing Page and Learning Lab architecture. The
current content migration and catalog decisions are recorded in
[docs/plans/2026-07-14-approved-llm-lessons-mdx-migration.md](../../docs/plans/2026-07-14-approved-llm-lessons-mdx-migration.md).

## Status

Learning Lab is the single learning container reached from Landing. It uses a
domain-first route:

```text
Learning Lab -> domain -> track -> lesson
```

Bare Research Papers and AI Projects domain URLs open their topic selectors.
The shell disables first-lesson route fallback for these hierarchical domains;
explicit track/lesson links still resolve normally. Other domains retain their
first-lesson default.

The catalog contains 19 domains, 128 tracks, and 1100 lesson nodes. Six hundred
forty-eight Vietnamese-first lessons have authored content: seventy-eight in `deep-learning`,
forty-nine in
`llm-ai-engineering`, eighty-five in `continual-learning-llm`, sixty-three in
`mlops-llmops-production-systems`, fifty-nine in `linear-algebra` (one applied-AI
overview followed by twenty-nine alternating theory/quiz pairs across 7 core
chapters), fifty-three in `research-papers`, fifteen in `evolutionary-algorithms`,
eight in `ai-projects`, eighty-nine in `fundamentals`, sixty-six in
`llm-unlearning`, fifty-nine in `llm-mechanistic-interpretability`, fourteen in `cv` (eight focused Chapter 1 nodes, an Image
Classification theory/quiz opening for Chapter 2, plus four tagged exercise
lessons), and ten in `aiops`.
The `llm-mechanistic-interpretability` domain has eight chapters and 59 lessons.
All eight chapters are written. Its MDX uses one component, `MechInterpVisual slide="…"`.
The course is being rewritten chapter by chapter for readers who only half remember the
Transformer; chapters 1 to 4 are done. The writing rules and the fixed Vietnamese terms are in
[docs/plans/2026-12-28-mech-interp-clarity-rewrite.md](../../docs/plans/2026-12-28-mech-interp-clarity-rewrite.md).
Slide tables follow the chapters. Chapter 1 is split over `WhyVisuals.tsx` (1.1), `FoundationsVisuals.tsx` (1.9, 1.10),
`ReadingVisuals.tsx` (1.2, 1.8), `HeadBoxVisuals.tsx` (1.3), `HeadVisuals.tsx` (1.4), `BlockVisuals.tsx` (1.5; toy numbers computed from
the small matrices at the top of each section), `RulerVisuals.tsx` (1.6) and `StreamVisuals.tsx` (1.7). Two figures are shared: `StreamMap.tsx`, the residual
stream with 12 layers of 12 heads (1.2, 1.3, 1.7), and `HeadBox.tsx`, the four matrices of head 7.10 with its measured numbers (1.3, 1.4). Chapter 2 is split over `ContextVisuals.tsx` (2.1, 2.2),
`LensVisuals.tsx` (2.4) and `QkOvVisuals.tsx` (2.6, 2.7), chapter 3 over `InductionVisuals.tsx` (3.1),
`ComposeVisuals.tsx` (3.2) and `EvidenceVisuals.tsx` (3.3), all on the prompt with notes of `NoteRow.tsx`. Chapter 4 is split over `AblationVisuals.tsx` (4.1),
`PatchingVisuals.tsx` (4.3), `HeadPatchVisuals.tsx` (4.4), `IoiVisuals.tsx` (4.7, its `MapBody` is also the figure of 4.8), `IoiCheckVisuals.tsx` (4.8), `DiscoveryVisuals.tsx` (4.10), `GradientVisuals.tsx` (4.11), `TraceVisuals.tsx` (4.13, one map of 6 tokens × 12 layers on every page) and `FactVisuals.tsx` (4.14), chapter 5 over `SuperpositionVisuals.tsx`
(5.1, 5.2), `SaeVisuals.tsx` (5.4) and `SaeCheckVisuals.tsx` (5.5), chapter 6 is `DirectionVisuals.tsx`, chapter 7 is split over
`TranscoderVisuals.tsx` (7.1), `AttributionVisuals.tsx` (7.2), `TwoStepVisuals.tsx` (7.3), `RhymeVisuals.tsx` (7.4) and `SumVisuals.tsx` (7.5),
chapter 8 is split over
`HiddenVisuals.tsx` (8.1), `BaselineVisuals.tsx` (8.2), `OpenVisuals.tsx` (8.3) and `TrialVisuals.tsx` (8.4), and lab pages are in `LabVisuals.tsx`.
`GptMap` is the anchor figure, one row per token. `shared.tsx` holds the "Đã biết / Chưa biết" table (`Known`), a table with a grey note under it (`NotedTable`),
named vectors (`NamedVec`), the plane with axes (`Plane`), the token row and attention arcs of
any sentence (`sentenceParts`) and the per-layer and per-head plots; `causalData.ts` holds measurements that several lessons show (all 144 heads, the five induction heads, the patching grid), so import them instead of typing them again. The drawing kit is imported from the Transformer
chapter, not copied.
The `research-papers` domain includes the eleven-node Quantifying Memorization
track, with nine reading lessons and two quizzes. Its `PaperExcerpt` component
is owned by the domain adapter and registered through the MDX allowlist.
PaperExcerpt renders explicitly delimited inline math through the shared
MathInline primitive, alongside its existing bold and highlight treatment.
The title-and-authors lesson has one page; the method-comparison and ICLR
impact sections were removed in the approved follow-up.
The nine-node Spurious Forgetting track adds seven Vietnamese reading lessons
and two quizzes on arXiv:2610.08718v1. It reuses the same excerpt and quiz
runtime. The post-Abstract quiz has sixteen conceptual questions, including
shared displacement, normalization across collapse/recovery, residual erosion,
and the purpose of common-shift subtraction; the later mechanism quiz has eight.
The track includes source-linked equations, illustrative calculations, controlled
Transformer interventions, and OLMo 2 1B results from Table 3. Weight edits are
described as temporary checkpoint evaluations of cumulative updates; their
new-fact trade-off and the paper's limits remain explicit.
Its opening lesson uses the authors' GIF to introduce collapse, recovery and
erosion before the research question; `LessonImage` serves the original
animation from the canonical R2 path with a source attribution in the lesson.
Section 3 starts with a separate plain-language overview page explaining the
minimal-model experiments and collapse/recovery/erosion insights before its
source excerpts and mathematical details. The author/title lesson stays one page.
The reading sequence presents observations before working hypotheses and
interventions, distinguishing reported results from interpretations. It retains
failed-recovery variants, unequal intervention effects, the new-fact trade-off,
and effects the minimal analysis does not explain; the paper's final mechanism
is treated as a claim to assess through this evidence chain.
Chapter 3 is one eleven-page node, retaining the existing associative-memory
lesson ID and all pages from the former common-shift and normalization nodes.
Its mechanism quiz follows as a separate node.
Sections 3–6 are reconciled against the original main-text paragraphs, including
their opening context, assumptions, controls, results and limitations. The four
reading lessons for these sections span 24 pages and retain Equations 1–5,
original Figures 2–5 and the cross-model analysis map in Table 1. Appendix
findings are included where cited as evidence; the lessons do not reproduce the
full appendices, bibliography or acknowledgments. The paragraph coverage ledger
is maintained in the existing Spurious Forgetting curriculum plan.
The other 452 nodes are navigable placeholders and render one shared localized
"content in progress" message. They do not carry legacy theory or practice
payloads. These headline counts are verified against the typed catalog by
`npm run check:catalog-stats`; see
[catalog-stats](../reference/catalog-stats.md) for the generated per-domain
breakdown.

The authored CV sequence keeps `computer-vision-intro` as the stable opening
route while distributing its former 18 pages across focused nodes. Chapter 1
contains a short foundation pair, a Classical Computer Vision timeline and
quiz, a Neural Networks / Deep Learning timeline and quiz, one dual-use lesson
covering benefits, AI bias, privacy, surveillance, and safeguards, then a
future-and-learning-path node. Chapter 2 is titled Deep Learning Basics and
opens with Image Classification through a Linear Classifier / Softmax
Regression baseline before the existing convolution and pooling material.
Chapter 1 is intentionally a beginner-level conceptual overview: each
historical milestone explains its problem, key idea, and impact without teaching
derivations, architecture shapes, or implementation details owned by Chapter 2
and later chapters.
Machine Learning assumes independently studied Linear Algebra prerequisites.
Its model lessons briefly link to existing Linear Algebra content instead of
repeating tensor theory and a tensor quiz.
Retired `tensor-shape-fundamentals`, `shape-basics`, and `shape-basics-quiz` routes
resolve through TOC aliases (retired lesson bookmarks select `linear-activation`).
The first chapter, `linear-regression-foundations`, integrates problem framing,
splits, regression losses, generalization, bias/variance, L1/L2 and CV through a
housing example. After CV, three theory/quiz pairs cover split/seed variability,
bootstrap confidence intervals and prediction intervals. They distinguish
training/split variation, fixed-model metric uncertainty and new-response
uncertainty, with assumptions and four-question assessments. Classification
evaluation links back to the shared resampling principles. The chapter ends
with the `regression-metrics` theory/quiz pair. The second,
`logistic-classification`, contains Logistic Regression, Value flow/activation,
One-vs-Rest, k-NN, Naive Bayes, SVM, then the `classification-metrics` pair.
SVM opens with a five-stage number-line visualization in the lazy `fundamentals`
domain adapter (`domains/fundamentals/mdxComponents.tsx`). It reveals separated
training groups, a threshold close to group A, a new sample predicted B despite
being closer to A, the nearest-group distances, and a centered maximal-margin
threshold. Authored stage text and labels belong to the Vietnamese lesson MDX;
the renderer reuses `InteractiveStepper`. The sample's true label remains unknown.
The unsupervised chapter places Gaussian Mixture Models directly after K-Means
and before DBSCAN. Each new algorithm has four theory pages and a four-question
mixed-mode assessment with matching concept IDs. Activation remains directly
after the Logistic pair. There is no separate Core ML Concepts chapter or mixed
Evaluation Metrics lesson. Old core/combined/value-flow track bookmarks redirect;
existing lesson IDs retain their destinations, and `evaluation-metrics` bookmarks
map to the new regression metrics pair. Bare track bookmarks use the target
chapter's first lesson. Historical MDX filename prefixes remain unchanged for
existing lessons: typed TOC order controls navigation. Applied shape examples
remain model-specific; the user's learning-paradigms title is preserved.

Six Machine Learning code labs (`leakage-code-lab`, `linear-regression-code-lab`,
`mixed-classification-code-lab`, `model-comparison-code-lab`,
`clustering-code-lab`, and `nested-cv-code-lab`) are registered across their
respective chapters as locked placeholders (`contentStatus: 'missing'`). They
define the practical end-to-end curriculum roadmap (leakage detection, OLS to
Scikit-Learn, mixed classification pipelines, model benchmarking, unlabeled
clustering, and nested cross-validation), structured for standalone code package
authoring in an upcoming release milestone.

The authored LLM lessons are:

1. `minimal-llm-project-skeleton`
2. `llm-from-scratch-roadmap`
3. `llm-component-checkpoint-quiz`
4. `llm-system-components`
5. `llm-system-components-quiz`
6. `language-modeling-next-token`
7. `language-modeling-next-token-quiz`
8. `ar-language-model-inference-pipeline`
9. `ar-language-model-inference-pipeline-quiz`
10. `llm-output-head-and-loss`
11. `llm-output-head-and-loss-quiz`
12. `llm-next-token-loss`
13. `llm-next-token-loss-quiz`
14. `llm-scale-and-development`
15. `llm-scale-and-development-quiz`
16. `tokenization-why-it-matters`
17. `tokenization-why-it-matters-quiz`
18. `tokenizer-regex-from-scratch`
19. `tokenizer-regex-from-scratch-quiz`
20. `tokenization-bpe-tiktoken`
21. `tokenization-bpe-tiktoken-quiz`
22. `tokenization-token-ids-vocabulary`
23. `tokenization-token-ids-vocabulary-quiz`
24. `tokenization-raw-text-to-token-ids`
25. `llm-data-pipeline-overview`
26. `llm-data-pipeline-checkpoint-quiz`
27. `loss-perplexity-hand-calculation`
28. `benchmark-likelihood-quiz`
29. `evaluation-beyond-perplexity`
30. `llm-evaluation-foundations`
31. `evaluation-dataset-design`
32. `deterministic-and-reference-metrics`
33. `human-evaluation-rubrics`
34. `inter-rater-agreement`
35. `pointwise-and-pairwise-evaluation`
36. `llm-as-a-judge`
37. `llm-judge-biases`
38. `benchmark-selection-and-contamination`
39. `hallucination-and-factuality-evaluation`
40. `rag-evaluation`
41. `llm-safety-foundations`
42. `refusal-calibration`
43. `toxicity-bias-and-privacy`
44. `jailbreak-and-prompt-injection`
45. `guardrails-for-llm-applications`
46. `llm-red-teaming`
47. `production-regression-evals`
48. `evaluation-ab-testing`
49. `evaluation-harness-code`

Their authored prose, paging data, quizzes, references, and structured visual
inputs live in locale-specific MDX. LLM-specific visual and stateful components
remain React code under the LLM domain package. English UI currently falls back
to the Vietnamese lesson source until an English MDX file is authored.

The Continual Learning course contains 42 adjacent Theory/Quiz pairs across its
first six chapters, followed by one standalone Chapter 7 self-check lesson.
Content through the two Replay labs is the approved foundation. The second lab
adapts O-LoRA task order 1 into a four-task Pythia-160M Colab baseline and keeps
one stage-by-task evaluation contract for SeqFT, Replay, EWC, SI, and later CL
methods. Gemma2 appears only as the released implementation source for the EWC
port; it is not a checkpoint used by the course experiment;
later chapters follow the Shi et al. (2025) survey notes covering regularization,
architecture expansion, distillation, evaluation, vertical/horizontal continuity, CPT/DAP/CFT,
discussion, and a final cross-course synthesis. The synthesis uses one persisted,
beginner-readable checklist per earlier chapter and deliberately has no adjacent
quiz node. Each pair is defined once in its domain TOC and flattened into the
canonical lesson order. Both nodes publish atomically and carry the same stable
`conceptIds`; the quiz question IDs must equal that concept set exactly. This
prevents theory-only claims, orphan quizzes, and assessment content that was not
taught by its paired lesson.

The Linear Algebra course is scoped to the concepts needed for applied AI. It
starts with one standalone overview, then continues through 58 paired lessons
across 7 core chapters:
- Chapter 0: Linear Algebra for AI overview (1 lesson)
- Chapter 1: Vectors & Matrices (16 lessons)
- Chapter 2: Solving Linear Equations (8 lessons)
- Chapter 3: Vector Spaces & Subspaces (10 lessons)
- Chapter 4: Orthogonality & Least Squares (8 lessons)
- Chapter 5: Determinants (4 lessons)
- Chapter 6: Eigenvalues, Eigenvectors & Trace (8 lessons)
- Chapter 7: Singular Value Decomposition (4 lessons)

All 2D Cartesian math visualizations are powered by Mafs 0.21.0 inside a bare
`MathCanvas` wrapped by single-card `MathVisualCard` shells. Shared domain
primitives (`MatrixEquationRow`, `MatrixGrid`, `AugmentedMatrixGrid`, `RightAngleMarker`,
`MathSegmentedControl`) and pure calculations in `demoMath.ts` keep the domain
maintainable and prevent duplicate rendering bugs. All Mafs assets and domain
components remain lazy-loaded behind the linear-algebra domain loader.

The authored CV exercise lessons are:

1. `conv2d-shape-exercise`
2. `conv2d-value-exercise`
3. `pooling-shape-exercise`
4. `pooling-value-exercise`

Each CV exercise is a normal canonical lesson, not a practice subnode. Its MDX
owns the instructions and deterministic fixture while the CV domain adapter
lazy-loads the shared Shape, Value, or convolution interaction. Published
lessons tagged `exercise` automatically populate Review mode. Applicable
Conv2d and pooling nodes in the Workspace Forward Pass controls resolve through
catalog entry-point metadata and open the canonical lesson route.

Support Vector Machine (3) follows the standalone Perceptron exercise nodes.
Its three authored pages start with score boundaries at `±c`, choose `c=1`,
derive full margin width `2c/||w||`, and formulate hard and soft margin
optimization. The Fundamentals `SvmOptimizationIllustration` adapter uses
staged margin diagrams and individual slack examples with contextual elements
dimmed. The published Vietnamese quiz has 14 questions covering score scale,
margin constraints and width, the optimization objective, slack, and tuning
the hyperparameter `C`, including overfitting and underfitting risks. Mathematical quiz text uses the shared KaTeX renderer.

Support Vector Machine (4) currently has one placeholder page introducing
solver-based optimization and allowing learners to skip to Scikit-learn code.
Its pending topics are Lagrangian and multipliers, primal and dual, classifier
recovery, KKT and support vectors, soft-margin dual, kernel trick, and
prediction. Its quiz stays locked until authored.

Machine Learning has two standalone authored exercise nodes after SVM (2),
`perceptron-practice` and `perceptron-convergence-practice`. Each owns two pages
in its canonical Vietnamese MDX: a worked guide followed by automatic practice.
Both carry the `exercise` tag and appear in Review. SVM (2) contains only theory;
exercise pages are neither duplicated nor embedded in the theory node. The
shared lesson rail uses purple badges and titles for exercise-tagged nodes and
a purple selected row, distinct from theory, quiz and code lab styling.

The worked Perceptron example uses `PerceptronStateIllustration` in the
Fundamentals adapter for numbered points colored by their true labels and the
current decision line. Coordinates, labels, weights, and bias come from MDX.
Zero weights produce no decision
line; the authored explanation identifies the all-zero-score initial state.

Both exercises reuse the Fundamentals `PerceptronExercise` surface. It generates
small linearly separable integer datasets, provides editable/random initial
weights and bias, and clears answers and feedback when the problem changes.
The generation buttons sit above their respective data table and weight inputs.
The first exercise checks score, prediction, updated vector and bias for each
step of one sequential pass. The second checks pass counts and final weights
and bias for stochastic and batch convergence. Batch collects all mistakes
using the weights at the start of the pass before updating. Both use a positive
prediction at zero score. Convergence checks the whole dataset after each pass;
already-correct initial parameters take zero passes. Interactive convergence
is bounded at 5000 passes. The worked convergence example fixes bias to zero
and converges in two stochastic passes or three batch passes. Authored exercises
do not need a TorchViz Workspace entry point.

The Transformer chapter (`self-attention-and-transformer`, 35 lessons and 19
Code Labs) lives in `domains/deep-learning/transformer/`. It treats the model as
a black box first (vocabulary, tokenizers, text cleaning), then opens it block by
block. `ArchitectureMap.tsx` redraws figure 1 of the 2017 paper; it is the anchor
of the chapter, and lessons open with a `map-*` slide that lights up only their
own blocks. Every visuals file exports a `*_SLIDES` record (slide id to
figure, usually built with `slide(lead, figure)` from `kit.tsx`), and
`TransformerVisuals.tsx` merges them. To add a slide, add an entry to one of
those records. Newer files draw only with `kit.tsx` (capsules, boxes, arrows,
grids, bars, tables, sources); older ones also use `shared.tsx`. A lesson may take slides from several files, so refer to
lessons by title, not by number.

Numbers are never typed into a figure when they can be computed:
`transformerNumbers.ts` runs the toy model ("Je suis étudiant" to "I am a
student") step by step from two-decimal values, `tokenization.ts` runs BPE,
WordPiece and the parameter count, and `researchNumbers.ts` covers the research
lessons. Each has tests. Numbers made up for a picture say so on the slide.
Thousands use a no-break space and decimals a point.

Code Labs (`transformer-*-code-lab`) follow the lesson they test and reuse one
English to Vietnamese sentence set, each changing one thing. `LabVisuals.tsx` draws
their opening page from one data record per lab, with numbers taken from the
outputs of the code pages. All Python lives on the pages, there is no separate code
folder. `<LabSetup parts="..." />` shows the shared code of a lab (sentences,
vocabulary, training loop, scoring) in one closed block, assembled from the named
parts in `transformer/labCode.ts`. `<CodeToggle title="...">` around a Python fence
closes a cell the reader runs but need not read, such as a plot or scoring helper.
Both can be copied while closed. On the code pages,
`<TransformerVisual slide="..." anchor />` repeats the lesson figure, smaller and
without its lead sentence, before the code that checks what the figure claims.
The last lab, `transformer-accuracy-speed-code-lab`, is the exception: it trains nothing and
measures a downloaded Qwen model on GSM8K and WikiText-2. New labs should do the same, use real data
where the change makes a large difference, not synthetic sentences or MNIST.
Code on a page is run verbatim before its output is pasted. Every cell has a sentence
saying what it does and every output a remark saying what to look at. The last page,
"Nhận xét", compares the results in a bar chart built by `end()` in `LabVisuals.tsx`.
Vietnamese text calls the parts of a split word "token" (or "subword" for the splitting
level), never "mảnh"; that word is only for image patches.

Decision Tree (`decision-tree-splitting`, three tagged exercise nodes
`decision-tree-root-intuition-practice`, `decision-tree-badminton-practice`, and
`decision-tree-driver-practice`, `decision-tree-2`, `decision-tree-splitting-quiz`,
`decision-tree-regression` (`Decision Tree - Regression`) and
`decision-tree-laplace-smoothing` (`Decision Tree + Laplace Smoothing`) as
in-progress locked placeholders) in the `decision-trees-ensembles` track uses
`DecisionTreeVisuals.tsx` and `DecisionTreeTheory2Visuals.tsx`, which share one
palette and SVG helper module (`decisionTreePrimitives.tsx`), under the lazy
`fundamentals` adapter (`DtParametricVsNonParametric`, `DtSimpleStructure`,
`DtId3Workbench`, `DtRootIntuitionPractice`, and `DtTheory2Visual`).
`decision-tree-2` spans 26 slides (including Boolean XOR expressiveness, ID3
greedy trap, inductive bias, train/test evaluation, overfitting/pruning,
validation selection bias, MDL step-by-step walkthrough, Order ID trap,
noise-feature robustness vs k-NN, and pros/cons) and serves its Corrado Gini portrait through
`LessonImage` from the canonical R2 path `fundamentals/dt_corrado_gini.png`. The
18-question `decision-tree-splitting-quiz` covers only theory taught in
`decision-tree-splitting` and `decision-tree-2` with balanced answer positions
and lengths.

Learning Lab has no catalog practice contract, practice filter/query, or
Review-specific content list. The Review surface is only a derived catalog view
over authored exercise lessons.

Canonical domain, track, and lesson routes are preserved. Seven legacy aliases,
including the Reinforcement Learning redirects, resolve to canonical catalog
nodes instead of duplicating content.

## Content Ownership

The ownership boundary is explicit:

```text
src/lib/localization.ts
  system/UI labels, accessibility text, and shared states

src/content/learning/<domain-id>/table-of-contents.ts
  localized domain/track/node metadata, ordering, status, fallback, aliases

src/content/learning/<domain-id>/[<chapter>.<section>.<node>-]<lesson-id>.<locale>.mdx
  authored lesson body, metadata, pages, quizzes, links, and visual inputs
```

The Continual Learning domain adds a React-free academic-source layer inside
its content package:

```text
scripts/generateContinualLearningReferences.mjs
  -> arXiv 2404.16789v3 source + bibliography
  -> papers.generated.ts (canonical paper metadata + section citation sets)

papers.ts
  -> stable claim rows + evidence role/exposure + course-analysis notes
  -> reviewed lesson paper sets resolved by stable paper IDs

citationEvidence.ts
  -> reviewed occurrence-level excerpts + search fragments + verification targets

locale MDX
  -> claim-level <Cite paper="..." evidence="..."> or explicit exception placement
  -> localized <PaperSummary>

compiled lesson assembly
  -> authored pages + one dedicated final reference page
  -> lesson-filtered evidence only on authored pages
  -> visible primary sources + expandable complete survey evidence set
```

Bibliographic identity is generated from the pinned survey version and must not
be copied into the TOC or `localization.ts`. The handwritten `papers.ts` coverage
map is the claim-to-paper audit surface: every current non-Quiz Continual
Learning lesson has one entry, and papers outside the survey (for example a
later lab paper) are registered there explicitly. The final lesson reference
surface is assembled from that React-free relationship rather than duplicating
large `referenceIds` arrays across locale files. The authored MDX `pageCount`
continues to describe authored content only; runtime assembly appends the
reference page and reports the combined count to the shared lesson pager.

Each claim row declares a stable ID and summary, the relevant survey locator,
its primary papers, and an exposure decision. `inline` and `paper-summary`
evidence must appear in the authored MDX; `reference-page` evidence must record
why it is useful as additional reading. Survey-section expansion is opt-in and
is reserved for a lesson that actually teaches the corresponding table or
literature landscape. It is not a shortcut for inheriting a whole section.

When adding or revising a survey-backed claim:

1. identify the exact survey section, paragraph, table, and citation cluster;
2. add or update the stable claim row in `papers.ts`, classifying each source as
   primary, additional, alternative, or qualifying evidence and choosing its
   `inline`, `paper-summary`, or `reference-page` exposure;
3. keep the original source next to named methods and empirical claims with `<Cite paper="..."
   locator="§/Table/Figure" />`;
4. use `<PaperSummary>` only when the reader needs the paper's question, setup,
   finding, limitation, and relevance to understand the lesson;
5. add a source missing from the pinned survey as an explicitly reviewed
   `additionalPapers` record; for a survey source, improve canonical metadata in
   the generator rather than editing `papers.generated.ts`;
6. regenerate the pinned snapshot and run the MDX/paper coverage tests. Include
   a complete survey cluster only when it materially supports the exact claim;
   otherwise keep only reviewed sources and state a further-reading reason.

Survey citations support taxonomy and synthesis. A named method, experiment,
quantitative result, or paper-specific limitation should cite the original
paper. Course-created examples and lab fixtures must be labeled as course
analysis rather than presented as externally reproduced evidence.

Inline citation previews use a second, occurrence-level contract in
`citationEvidence.ts`. A paper can support several local claims, so a paper ID
or broad locator is not an evidence ID. Each authored citation must use exactly
one of `<Cite paper="paper-id" evidence="evidence-id" />` or
`<Cite paper="paper-id" exception="exception-id" />`. Evidence must agree with
the lesson, claim, paper, and any locator authored in MDX. It stores an exact
source-language excerpt, an exact searchable substring, the closest honest
verification URL, target precision, reviewed source version/date, and quotation
basis. A link-only exception stores the same occurrence identity plus a
specific reason and reviewed canonical URL; it is not an empty evidence record.
Paraphrases remain in lesson prose and must never be rendered as paper quotes.

Verification targets prefer a versioned HTML paragraph anchor, then a canonical
PDF page, then a canonical landing page. The action label reflects that
precision. When exact deep linking is unavailable, the preview copies the
reviewed search fragment for `Ctrl/Cmd+F`. Run
`npm run audit:cl-citation-evidence` to verify anchors and search fragments
against their declared sources. Sources that block maintenance requests require
an explicit `manual-required` reason and browser review; the audit reports the
exception and never rewrites approved evidence.

The shared `Cite` opens a non-modal, portal-rendered preview when reviewed
evidence is present; explicit exceptions remain numeric links without a silent
empty tooltip. Hover and keyboard focus open the preview, touch uses the first
tap to pin it, and the explicit action opens the source. No source is fetched
during interaction. Evidence and exception data are injected only into authored
lesson pages, so the dedicated `Nguồn chính được dùng trong bài` page remains
ordinary links by construction. The Continual Learning domain currently has
227 authored citation occurrences across 43 theory/lab nodes: 226 reviewed
evidence records and one explicit link-only exception. The three authored
`PaperSummary` blocks remain prose analysis and do not instantiate previews.

Inline citation text is numeric and lesson-local: `[1]`, `[2]`, and so on. The
index uses the exact order of the final paper map, with featured sources first
and additional survey evidence continuing the same sequence rather than
restarting at 1. Repeated citations to one paper reuse one number even when
their occurrence-level evidence excerpts differ. `Cite` authors only the paper
ID plus either an evidence ID or an explicit exception ID; the preview and final
page retain the readable paper identity.

The optional hierarchical numeric prefix keeps authored files in typed-TOC
order without becoming part of the canonical lesson ID. The LLM course uses
chapter-local names such as `1.1.6-language-modeling-next-token.vi.mdx` and
`1.5.1-llm-data-pipeline-overview.vi.mdx`. Routes and `lessonMetadata.id`
always use the lesson ID without this organizational prefix.

New or deeply audited authored lessons can opt into strict heading validation
with `lessonMetadata.headingContract: 'exact'`. For these lessons, the ordered
`lessonMetadata.headings` array must match the authored Markdown heading list
exactly; generic MDX validation fails on missing, renamed, or reordered
headings. Existing lessons remain on the legacy metadata contract until they are
audited, so enabling the flag is an explicit content-migration step.

The Continual Learning domain applies the prefix consistently to every authored
file as `<chapter>.1.<node>-<lesson-id>.vi.mdx`. Its chapter number and node
number mirror the domain TOC exactly, including adjacent Quiz nodes; Chapter 7
ends at `7.1.1-continual-llm-synthesis.vi.mdx` because it has no Quiz node.

The Linear Algebra domain uses the same `<chapter>.1.<node>-<lesson-id>.vi.mdx`
convention for all 59 authored files. Its applied overview starts at
`0.1.1-linear-algebra-for-ai-overview.vi.mdx`; Chapters 1 through 7 then mirror
their TOC node order, including every adjacent Quiz node.

Every navigable lesson has one TOC node. A locale-specific MDX file exists only
when that locale has authored lesson content. File existence is not navigation
availability: TOC navigation status (`available | next | locked`) remains
separate from content status (`missing | draft | published`). Only published
content resolves through the authored MDX registry.

Domain/track/node titles must not be reintroduced into `localization.ts`.
Lesson-body prose must not be added to a TOC. A new authored lesson is added by
creating its locale MDX and advancing its TOC content status through an approved
change.

## Runtime and Build Boundaries

```text
typed domain TOCs
  -> src/content/learning/index.ts
  -> src/core/learning/materializeCatalog.ts
  -> React-free learningCatalog
  -> build/dev-only Home summary virtual module
  -> Learning Home cards and domain sidebar
  -> cached one-TOC materialization on Path domain entry
  -> canonical first-lesson resolution by product default
  -> cached full-catalog import on Review entry only
  -> selectors, routes, course pages, lesson rail

global language preference
  -> small Zustand preferences store
  -> Landing, Learning Lab, and Workspace consumers

Workspace templates, IR, and layout
  -> Workspace Zustand store
  -> deferred Workspace route only

locale MDX files
  -> scripts/learningContentMdx.ts validation/search/capability extraction
  -> non-eager Vite lesson-loader registry
  -> lazy LessonDetail boundary (only after a lesson is selected)
  -> selected lesson and first available requested/fallback locale only

authored lesson images, optional domain adapters, and reference data
  -> per-module capabilities from component use and canonical reference coverage
  -> non-eager Vite loaders
  -> selected lesson render only; quiz/no-reference lessons skip paper/evidence

authored MDX search documents
  -> one generated Vite virtual module per domain
  -> deferred until the active domain receives a non-empty query
  -> synchronous LessonRail lookup after resolution
```

The stable full catalog remains a normal TypeScript export, so Node tests and
core selectors consume the same React-free data as runtime code. Vite derives a
small Home projection from that canonical catalog at build/dev-server time; it
contains ordered domain metadata, readiness, and lesson counts, but no tracks,
lessons, aliases, or hand-maintained duplicate manifest. A separate virtual
module still owns generated search documents.

Learning Home is a lightweight runtime boundary. `LearningLabView` does not
statically import the full catalog or `LessonDetail`. Home and its domain
sidebar render from the generated summary. Entering a Path domain first loads
and materializes only its canonical `table-of-contents.ts`, then resolves the
domain's first lesson by product default. Review is the sole UI surface that
loads the concrete all-domain catalog. Both boundaries use a localized,
reduced-motion-safe loading surface until route resolution can continue. The
automatic first lesson intentionally proceeds to that one MDX module without
requesting sibling or foreign-domain lessons.

Lesson resolution independently loads the authored detail runtime and exactly
one compiled MDX module: the selected lesson in the first available locale from
the requested-locale/fallback order. Vite injects a small capability export into
each compiled module from authored component use and canonical Continual
Learning coverage. Optional adapters and paper/evidence data therefore load
only when that module needs them; quiz-only Continual Learning modules import
neither reference chunk. Lesson images remain non-eager and load only when
their page renders. The registry indexes Vite
loader keys but does not import sibling lessons or other domains. None of those
dependencies are part of a cold `#/learning` request or an unrelated Path
domain request.

Catalog, MDX, adapter, and search promise caches deduplicate in-flight work and
evict rejected entries. Catalog, lesson, search, and image surfaces distinguish
loading from failure and expose a localized retry instead of leaving a poisoned
cache or indefinite skeleton. Lesson paging, completion, and quiz reset use the
full domain/lesson identity.

Language is owned by `usePreferencesStore`, not the Workspace store. Landing
and Learning can therefore read and change the same global preference without
requesting Python templates, IR/layout helpers, worker code, or canvas modules.
The Workspace store still owns templates and editor/canvas state and loads only
behind the Workspace route.

Generated authored-text search payloads are dynamic imports split by domain.
Entering a domain requests none of them. The first non-empty query loads and
caches only the active domain's payload, then refreshes the rail filter when its
document map is ready. Catalog title/ID matching remains available through the
same filter path, and authored-body matching uses the resolved virtual
documents. This keeps Home and passive domain browsing independent from lesson
prose without introducing a second search contract or changing search semantics.
Development validation is scoped to the requested domain. MDX changes
invalidate that domain's virtual search payload, while typed-TOC changes restart
Vite so the Node-derived Home summary and catalog graph cannot remain stale.

MDX validation is generic across `src/content/learning/*/*.mdx`. It derives
identity from `<domain>/[<numeric-prefix>-]<lesson>.<locale>.mdx`, checks the file against the
catalog, rejects unpublished or unknown nodes, validates page and quiz ids, and
rejects imports, executable expressions, spread attributes, and components
outside the shared/domain allowlist. Raw MDX is not shipped beside the compiled
lesson module.

The Continual Learning paper audit additionally checks that all 43 non-Quiz
lessons have coverage, claim IDs are unique, paper IDs resolve, DOI/arXiv
identifiers are unique, authored `Cite`/`PaperSummary` IDs belong to the lesson
coverage, `paper-summary` decisions have a matching component, and optional MDX
`referenceIds` match the structured citations authored in that file. It also
rejects missing publication years and Scholar fallbacks on any source exposed by
a lesson. The generated snapshot currently represents 225 papers cited across
30 taught survey sections, plus twelve explicitly registered sources: the survey
itself, Synaptic Intelligence, the post-survey Spurious Forgetting lab paper,
the Gemma2 EWC study, the children’s ASR EWC/SI study,
the original GEM paper used to define diagonal-based BWT, Hinton et al.'s
foundational distillation paper, FitNets for intermediate-representation
distillation, the Kaplan et al. scaling-laws paper, the Chinchilla
compute-optimal training paper, Vi-Mistral-X for Vietnamese continual
pre-training, and Qi et al.'s safety-compromise fine-tuning paper. Forty-four
reviewed claim rows currently expose 198 of the 237 registry records. The remaining records stay available as survey-intake candidates but
are not rendered merely because they occur elsewhere in a broad survey section.

The core metrics lesson treats metric names as incomplete without their
reference baseline. Peak-based forgetting compares the current checkpoint with
the best prior score; the survey calls its negation BWT. The original GEM
convention instead compares the current checkpoint with the diagonal score
recorded immediately after each task was learned. The two BWT values coincide
only when every task's best prior score is its diagonal score. Authored lessons
and result tables should name the convention or show the formula whenever this
distinction matters.

The Chapter 2 `Regularization` overview separates the shared retention
objective from its `Weight Regularization` and `Function Regularization`
follow-ups. The Function Regularization node opens with a Task A to Task B
scenario: nearby weights do not guarantee preserved responses or old-task
performance, so the retention target shifts from parameter distance to model
behavior. It then treats continual distillation as that functional retention
constraint. A frozen earlier checkpoint supplies teacher targets while the
updated student optimizes both its current-task loss and a weighted retention
loss. The authored lesson distinguishes raw logits, softened probabilities,
and intermediate representations; contrasts LwF's dependence on new-task query
inputs with DER/DER++ replay of stored exemplars and historical logits; and
states explicitly that matching observed signals does not guarantee
preservation of all unobserved knowledge.

Two nodes deliberately retain large evidence sets: `dap-domain-landscape`
tracks the domain rows behind survey Table 2 (70 sources), while
`continual-finetuning-overview` maps the method/settings landscape behind Table
3 and §§4.3.1–4.3.2 (47 sources). Overview and synthesis nodes are guarded
against this expansion. Canonical metadata has no missing year and no rendered
paper falls back to Scholar. The sole remaining Scholar discovery link is the
currently unused `kandel2000principles` book record because the cited 2000
edition has no stable open primary landing page in the survey metadata.

Search indexes catalog metadata for all nodes and authored body text only for
published MDX. The shared placeholder body is not indexed, preventing 452
missing nodes from overwhelming authored results. Matching is case-insensitive
and Vietnamese-diacritic-insensitive.

## Active File Map

| Path | Responsibility |
|---|---|
| `src/components/learning/LearningLabView.tsx` | Route-aware Learning Lab shell and domain/track/lesson orchestration. |
| `src/components/learning/learningCatalogLoader.ts` | Cached one-domain Path catalog loader and Review-only full-catalog loader. |
| `src/components/learning/LearningLabHeader.tsx` | Path/Review mode, language, and responsive navigation controls. |
| `src/components/learning/shell/ReviewMode.tsx` | Tag-derived quick-review catalog for published exercise lessons. |
| `src/components/learning/shell/DomainCatalog.tsx` | Domain-first catalog entry surface. |
| `src/components/learning/lesson/LessonRail.tsx` | Searchable lesson rail, status filters, chapter collapse, and automatic scroll-to-center on lesson navigation. |
| `src/components/learning/lesson/LessonDetail.tsx` | Placeholder rendering plus asynchronous selected lesson/locale loading. |
| `src/components/learning/lesson/QuizBlock.tsx` | Shared stateful quiz behavior used by MDX. |
| `src/components/learning/learningMdxComponents.tsx` | Shared Markdown primitives, lesson context and frame, quiz adapter, and domain-neutral authored components (`CourseCards`, `EvidenceCards`, `ConceptFlow`, `MdxQuiz`). |
| `src/components/learning/learningMdxRegistry.tsx` | Non-eager compiled lesson lookup, capability-gated page assembly, and lazy domain/reference loaders. |
| `src/components/learning/domains/llm-ai-engineering/mdxComponents.tsx` | Stable LLM MDX adapter and public component map. |
| `src/components/learning/domains/llm-ai-engineering/*Renderers.tsx` | LLM-only tokenizer, language-model, and concept renderer families behind the stable `renderers.tsx` barrel. |
| `src/components/learning/domains/llm-ai-engineering/rendererTypes.ts` | Domain-local authored-content shapes shared by the LLM renderer families. |
| `src/components/learning/domains/llm-ai-engineering/rendererTheme.ts` | `LLM_RENDERER_THEME`: light-only semantic tokens shared by repeated LLM visual roles. |
| `src/components/learning/domains/llm-ai-engineering/rendererPrimitives.tsx` | Typed token, ID, callout, and playback primitives used by LLM renderers. |
| `src/components/learning/domains/llm-ai-engineering/probabilityCharts.tsx` | Shared probability-curve, sign-comparison, and exponent-comparison charts for LLM diagrams. |
| `src/components/learning/domains/cv/mdxComponents.tsx` | CV-only MDX adapter that lazy-loads shared exercise surfaces. |
| `src/components/exercises/*` | Shared exercise engines, registry, and Workspace launcher. |
| `src/content/learning/<domain-id>/table-of-contents.ts` | One typed React-free catalog manifest per domain. |
| `src/content/learning/<domain-id>/<lesson-id>.<locale>.mdx` | Optional authored locale source. |
| `src/content/learning/continual-learning-llm/papers.ts` | Continual Learning claim-to-section coverage, featured papers, post-survey sources, and lesson paper resolution. |
| `src/content/learning/continual-learning-llm/papers.generated.ts` | Generated pinned-survey bibliography and complete section citation sets; do not hand-edit. |
| `src/content/learning/continual-learning-llm/citationEvidence.ts` | Hand-reviewed occurrence-level excerpts and verification targets for inline citations. |
| `src/core/learning/citationEvidence.ts` | React-free shared citation-evidence contract and target labels. |
| `src/content/learning/index.ts` | Concrete catalog assembly over the eighteen domain TOCs. |
| `src/content/learning/mdxComponents.ts` | React-free shared/domain MDX component allowlist. |
| `src/core/learning/types.ts` | React-free catalog contracts. |
| `src/core/learning/materializeCatalog.ts` | Pure catalog construction and invariant validation. |
| `src/core/learning/mdxContract.ts` | React-free filename, metadata, locale, and search normalization contract. |
| `src/core/learning/retryablePromiseCache.ts` | Shared in-flight deduplication with rejected-entry eviction. |
| `src/core/learning/lessonIdentity.ts` | Stable domain/lesson UI and completion identity. |
| `src/core/learning/selectors.ts` | Pure catalog lookup helpers. |
| `src/store/usePreferencesStore.ts` | Global language preference without Workspace dependencies. |
| `src/components/learning/theme.ts` | Static light-only `LEARNING_LAB_THEME` tokens (`surface`, `button`, `rail`, `semantic` status tones, `focusRing`). |
| `src/components/learning/authoredTypes.ts` | Quiz and LLM renderer DTOs used by authored MDX adapters. |
| `src/components/learning/learningMdxReferences.tsx` | Lazy-loaded reference runtime (`Cite`, `PaperSummary`, `LessonReferences`, `@floating-ui/react`). |
| `src/components/learning/domains/continual-learning-llm/mdxComponents.tsx` | Continual Learning domain adapter (`StageContinuityMap`). |
| `src/components/learning/domains/linear-algebra/mdxComponents.tsx` | Linear Algebra domain adapter with feature-module lazy loading (`lazyNamed`). |
| `src/components/learning/domains/linear-algebra/primitives/` | Linear Algebra domain controls (`MathCanvas`, `MathVisualCard`, `MathInfoPanel`, `MathSegmentedControl`, `MatrixGrid`, `AugmentedMatrixGrid`, `matrixPrimitives.tsx`). |
| `src/components/learning/learningSearch.ts` | Cached per-domain UI adapter over generated Vite search documents. |
| `src/components/learning/lesson/visibleLesson.ts` | Rail/detail visible-lesson selection policy. |
| `scripts/learningContentMdx.ts` | Node/Vite MDX validation, generated runtime capabilities, per-domain search documents, and dev invalidation. |
| `scripts/learningHomeCatalog.ts` | Build/dev projection of canonical domain summaries plus TOC restart boundary. |
| `scripts/generateContinualLearningReferences.mjs` | Rebuilds the Continual Learning paper snapshot from Shi et al. arXiv v3 source and HTML bibliography. |
| `scripts/auditContinualLearningCitationEvidence.mjs` | Network maintenance audit for reviewed excerpt fragments and HTML anchors; never rewrites evidence. |

## UI Conventions

Learning Lab visual primitives live in `src/components/learning/theme.ts`.
Controls should use the static `LEARNING_LAB_THEME` (MDX components read it via
`useLearningMdxTheme()`) and its semantic helpers instead of adding unrelated colors, radii, hover states, or focus styles.
The active Learning Lab runtime is locked to Light Mode only. All shared,
domain, and lesson-level UI components must adhere strictly to the Light Mode
palette (#205089, #B8C8DA, #EFF3F8); do not author unreachable dark variants,
`dark:` classes, or theme-toggle branches. Reuse `themeClasses.semantic` and
`themeClasses.focusRing` for generic UI, keeping mathematical/visualization
colors in domain palettes: `MATH_VISUAL_THEME` in Linear Algebra's `theme.ts`
and `LLM_RENDERER_THEME` in LLM's `rendererTheme.ts`. Use these light constants
directly instead of theme factories, `isLight` mappings, or redundant theme
props. CV passes `theme="light"` to shared exercise engines; Workspace theming
remains independent. Render KaTeX through the shared `renderMathToString`,
`MathInline`, or `MathDisplay` (`src/components/learning/math/`) rather than
calling `katex.renderToString` directly.

Slides built on the Transformer `kit.tsx` keep one focus per page. The lead has one
bold blue phrase (`B`), or two when the page compares exactly two things, and the
figure or table lights only the place that shows it. Page titles are dark ink, the
head and first column of `Table` are quiet, and one cell is lit with `Hot` or one
column with `hl`. Blue belongs to the bold phrase only: the token being read, vectors,
residual stream lines and context boxes stay gray. Orange means wrong or worse. A course lightens the other figure
labels by setting `--fig-label` on its wrapper, as `MechInterpVisual` does.

`LearningLabView` keeps a shallow left sidebar: Home followed by top-level
domains. Track and lesson structure belongs in the main course/lesson surface.
Desktop keeps persistent navigation; compact layouts use dismissible drawers
for the domain sidebar and lesson table of contents.

Learning Home uses one concise curriculum heading followed by a responsive
portrait-card grid. Each domain card reuses the shared Lucide domain icon and a
distinct visual palette while keeping catalog-derived readiness and lesson
count. A domain is ready when every lesson node is published; ready domains are
shown first, while unfinished domains retain their relative catalog order and
use a muted treatment. Cards remain whole-card navigation targets and scale
from one column on compact screens to four or five columns on wider desktops
without horizontal overflow.

`LessonDetail` owns one outer panel. Markdown, formulas, visual components, and
quizzes use spacing and dividers rather than nested decorative panels. Runtime
lesson media is served exclusively from the configured Cloudflare R2 CDN under
`assets/learning/<domain>/`; it is not bundled from a local
`src/assets/learning/` fallback. `docs/assets/` is only for documentation
artifacts.

Inline text emphasis uses `TextHighlight` with blue or ochre light-palette
tones, including shared wording and individual names in question examples.

Shared authored visuals are semantic and data-driven. `ConceptFlow` renders
ordered stages, `ConceptHierarchy` renders one rooted concept branching to peer
children, with optional muted peers, nested levels, and convergent connections.
Its established spacing and typography remain the default; unusually dense
paper-taxonomy diagrams may opt into `density="compact"` locally.
`ComparisonMatrix` renders exact cross-field comparisons, and
`ConceptSpectrum` renders an ordered constraint/trade-off continuum.
`CourseCards` renders compact peer examples with an explicit example and
takeaway inside each semantic card; a card may opt into a fixed code-native
illustration band without changing the layout of cards that omit it. They live
in `learningMdxComponents.tsx`,
are registered in the global MDX allowlist, and accept only static MDX data.
Domain lessons must reuse these grammars instead of shipping look-alike local
card grids. `LessonImage` resolves a relative `assets/learning/` path against
the build-time CDN base URL and owns the common loading, error, and retry states.
Domain renderers that need authored raster media reuse `LessonImage` rather than
constructing CDN URLs or raw image loading behavior locally.

System copy, controls, empty states, filter labels, and language-toggle text
belong in `src/lib/localization.ts`. Catalog metadata and lesson content follow
the ownership boundary above.

Lesson traversal uses keyboard arrows: Up/Down move between lessons, Left/Right
move between section pages. The `LessonDetail` footer keeps the original section
pager (`← Back` / `Next →`) and the green `Too easy!` complete-and-advance
button; there are no on-screen lesson-arrow buttons. Quiz answers submit on
Enter. Both arrow-key handlers and the Enter handler are guarded
(`isTypingTarget` / `data-quiz`) so they never fire while typing in inputs, in
quiz options, or during drag interactions. After Enter submits a quiz answer, focus
returns to the lesson panel so the arrow keys resume navigating lessons and
section pages. When the lesson panel is focused on the last section with a next
lesson, pressing Enter again completes the lesson and continues (same as the
green `Too easy!` button).

The lesson rail automatically scrolls the selected lesson node into vertical
center whenever the active lesson changes (via click, keyboard, or programmatic
navigation). This uses `scrollIntoView({ block: 'center', behavior: 'smooth' })`
on the button element identified by `data-lesson-id`. The effect is driven by the
`selectedLesson.id` dependency in `LessonRail.tsx`, so it only fires when a
different lesson is selected, and it safely handles cases where the target
lesson node is not in the DOM (e.g., collapsed track or filtered out).

Unfinished lesson nodes use one blue marker/title treatment. Theory and Code
nodes retain chapter-local numbering; Quiz nodes are excluded from visible
numbering and use a dimmed question icon that regains emphasis on hover or
selection. Selected rows use a solid blue surface, while completed markers
remain green so progress continues to take precedence.

### Learning UI Ownership and Component Reuse

The numbered card-and-arrow `Flowchart` design is retired at the user's request.
Its renderer and MDX registration have been removed, so authored `<Flowchart>`
elements are rejected. Do not recreate this design under another name. Use plain
prose or numbered steps for a sequence; retain `ConceptFlow` for the separately
approved concept-card presentation when requested.

| Owner | Location | Reuse boundary |
| --- | --- | --- |
| Shared theme and shell | `src/components/learning/theme.ts`, `learningMdxComponents.tsx`, `LearningLabView.tsx`, `shell/InteractiveStepper.tsx`, `code/CodeLabStep.tsx` | Domain-neutral tokens and authored components: `CourseCards`, `EvidenceCards`, `ConceptFlow`, `LessonNote`, `LessonImage`, `MdxQuiz`, sequence controls, and code labs. |
| Reference engine | `src/components/learning/learningMdxReferences.tsx` | `Cite`, `PaperSummary`, `LessonReferences`, and Floating UI load only when `needsReferenceRuntime` is true. |
| Visual loading and SVG helpers | `src/components/learning/lazyLearningVisual.tsx`, `src/components/learning/primitives/diagramPrimitives.tsx` | Typed lazy wrapper/skeleton, arrow markers, and measured connectors; no domain renderer imports. |
| Domain adapters | `src/components/learning/domains/<domain>/mdxComponents.tsx` | Lazy mappings for `fundamentals`, `deep-learning`, `linear-algebra`, `continual-learning-llm`, `cv`, `llm-ai-engineering`, `evolutionary-algorithms`, `ai-projects`, and `research-papers`. |
| Math primitives | `src/components/learning/domains/linear-algebra/primitives/` | Math canvases, cards, controls, and matrix displays remain domain-owned; generic surfaces use shared theme tokens. |

#### Component Reuse Guidelines for Coding Agents

1. Reuse shared authored components before adding card grids or diagrams,
   including `ComparisonMatrix`, `PaperTradeoff`, and `DatasetComposition`.
   Follow [UI Conventions](#ui-conventions) for light palettes and semantic tones.
2. Assign ownership by meaning, regardless of caller count. Linear Algebra's
   mathematical `MatrixGrid` and Research Papers' NCA neighborhood grid remain
   separate APIs. `StageContinuityMap` stays in Continual Learning with shared
   semantic tones; neural-network primitives stay in Deep Learning. Editable
   numeric inputs and display-only step controls are not interchangeable.
3. Keep related renderers in feature modules. Reuse co-located `MathInfoPanel`
   in `MathVisualCard.tsx`; share matrix frames/dividers/cells and
   `getMatrixCellClasses` through `matrixPrimitives.tsx`, retaining separate
   `MatrixGrid` and `AugmentedMatrixGrid` public APIs.
4. Preserve `MathSegmentedControl` radio semantics: arrow keys, Home/End,
   synchronized DOM focus/roving `tabIndex`, and option-level `colorScheme`.
5. Keep references out of eager shell imports. Linear Algebra and Evolutionary
   Algorithms call `createLazyLearningVisual(loadingLabel)` at module scope,
   retaining accessible loading labels and dynamic module factories in their
   adapters. Deep Learning keeps its domain-level loading boundary.
6. Authored MDX may use only components declared by
   `getAllowedLearningMdxComponentNames(domainId)`.

#### Diagram Helpers

`SvgArrowMarker` accepts the original ID, color, dimensions, reference point,
orientation, and optional `viewBox`. Its default path is
`M 0 1 L 10 5 L 0 9 z`; use `path` or polygon `points` to preserve other shapes.

Create IDs with React `useId` outside loops/conditions; derive preset IDs from
one instance prefix plus a stable key. Definitions and `markerStart`/`markerEnd`
references must agree. `DiagramConnectorLayer` supplies a unique default;
callers providing explicit `markerId` must ensure uniqueness. Apply the same
rule to gradients, patterns, and clip paths, including Evolutionary area fills.

Deep Learning's `SvgBipartiteEdges`, `SvgMathNode`, palette, card/control shells,
and `useCodeHighlightPulse` stay in `domains/deep-learning/primitives.tsx`.
The pulse restarts for 500 ms on another change and clears its timer on unmount.
Research Papers excerpts expose authored accessible labels as named sections.

#### Reviewing Content PRs

- Inspect lessons, adapters, and the owners above before extraction; preserve
  useful domain boundaries and avoid configurable frameworks for one caller.
- Before deleting exports, check imports, re-exports, MDX allowlists, registry
  keys, and dynamic loaders; unused-local checks alone do not prove dead code.
- Remove duplicate sources of truth and fixed instance identifiers. Retain
  intentional examples, datasets, formulas, SVG coordinates, and constants.
- Preserve public props, authored content, routes, controls/state, and loading
  boundaries. Compare diagrams and loading states when extracting visual markup.
- Run `npm run verify` with the required Node version; check repeated SVG/form
  instances and timer cleanup when affected. Record results and limitations in
  the owning plan; update this map when ownership changes.

## Invariants

- `src/core/` remains React-free.
- Learning navigation enters through the unified catalog, not new top-level
  AppShell surfaces.
- Catalog identity is canonical; legacy ids are route aliases, not duplicate
  lesson nodes.
- Missing content uses the shared localized placeholder and has no authored
  theory, interaction, or practice descriptor.
- Authored lesson behavior enters through locale MDX and the generic registry.
- Published Continual Learning nodes form adjacent Theory/Quiz pairs with equal
  navigation and content status. Theory `conceptIds`, quiz `conceptIds`, and
  quiz question IDs are identical and unique within the pair.
- Continual Learning theory/lab titles remain compact in both locales, while
  every adjacent assessment node is labeled `Quiz`; descriptive assessment
  context lives in the question titles inside that node.
- Continual Learning quizzes distribute correct options across A–D at both the
  quiz and domain levels, and reject predictable ascending or descending
  three-answer runs such as A–B–C or D–C–B. Single-choice questions have exactly
  one correct option; distractors remain plausible alternatives from the taught
  concept's semantic neighborhood rather than unrelated filler.
- Every authored Continual Learning `Cite` belongs to exactly one occurrence and
  declares either reviewed evidence or a reasoned link-only exception. Evidence
  IDs, exception IDs, lesson/claim/paper relationships, source targets, exact
  search fragments, numbering, and unused records are enforced offline; Quiz
  and final reference pages never receive preview registries.
- Review membership is derived from `published` lesson nodes tagged `exercise`;
  there is no parallel review or practice content record.
- Workspace exercise handoff resolves a React-free catalog entry point and opens
  the canonical lesson route without a practice query or duplicated fixture.
- The forty-nine authored LLM lessons retain their routes, paging, quiz
  state/reset, locale fallback, authored search text, and light-only runtime
  behavior.
- Learning Lab changes must not reset Workspace editor/canvas state.
- Cold Learning Home must not request Workspace templates or domain TOCs; those
  graphs begin only at their Workspace and domain/Review boundaries.

## Related Pages

- [architecture](../architecture.md)
- [reinforcement-learning](reinforcement-learning.md)
- [state-store](state-store.md)
- [rendering](rendering.md)
- [reference/gotchas](../reference/gotchas.md)
