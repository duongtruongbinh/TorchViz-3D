# Wiki change log

A chronological record of changes to the OKF knowledge bundle. (Reserved file —
no `type` frontmatter required.)

- **2026-12-31 — Two CIFAR-10 labs replace the lab on accuracy and speed.** `transformer-accuracy-code-lab` (1.8.2) adds
  SwiGLU, RoPE, a gate per head and Attention Residuals one at a time to a small Transformer trained from scratch, then asks
  Qwen2.5-0.5B 100 GSM8K problems with and without written steps. `transformer-speed-code-lab` (1.8.3) tries top-8 attention,
  three linear layers with one full layer, and MoE, and times them as the image grows. Techniques that did not help are
  reported as measured. The old id redirects to the first lab. The catalog now has 1064 lessons. Record:
  [docs/plans/2026-12-31-gpt3-retrospective-lesson.md](../docs/plans/2026-12-31-gpt3-retrospective-lesson.md), "Bản sửa 2".
- **2026-12-31 — New domain: Jev.** A course on Jev, a model that returns a probability for each option instead of text, and on
  where such a choice can replace an LLM call: classification, agent decisions, a full assistant. Four chapters, nine theory
  lessons, each with one interactive page and its own Code Lab on real data. Lab 1.2 calls the real Jev API on a
  customer churn table; elsewhere the answers of Jev are those printed in the TypeSafe docs. Other numbers come from cited papers or from running the lab pages. The catalog now has 20 domains, 133 tracks and 1063
  lessons. Record: [docs/plans/2026-12-31-jev-course.md](../docs/plans/2026-12-31-jev-course.md).
- **2026-12-31 — Transformer moved from Deep Learning to LLMs.** The 53 lessons keep their ids and order and now form LLMs
  chapters 1.1 to 1.8; their figures live in `domains/llm-ai-engineering/transformer/`. Perplexity was rewritten with
  probabilities measured on GPT-2 and Qwen2.5-0.5B. 31 older LLM lessons and 24 placeholders covering the same topics were
  removed, 16 evaluation and safety lessons went back to placeholders, and the old LLM renderer files are gone. Old links
  redirect (`toDomainId` on a route alias sends a moved chapter to another domain). Deep Learning chapters 1.6 to 1.9 are now
  1.5 to 1.8. The catalog now has 1045 lessons. Record:
  [docs/plans/2026-12-31-transformer-into-llm-domain.md](../docs/plans/2026-12-31-transformer-into-llm-domain.md).
- **2026-12-31 — Two nodes on remaking GPT-3 today.** `gpt3-retrospective` (1.5.51) fills in a five-part recipe (frame,
  position, MLP, size and data, how a task is given), then two branches: more accurate (Qwen gated attention, Kimi Attention
  Residuals, reasoning) and faster (DeepSeek Sparse Attention, Kimi Linear, MoE). `transformer-accuracy-speed-code-lab` (1.5.52)
  measures both directions on Qwen2.5-0.5B with GSM8K and WikiText-2. `where-to-start-research` is now 1.5.53, same id.
  The catalog now has 1100 lessons. Record:
  [docs/plans/2026-12-31-gpt3-retrospective-lesson.md](../docs/plans/2026-12-31-gpt3-retrospective-lesson.md).
- **2026-12-30 — Mechanistic Interpretability code reduced, same output.** Repeated blocks moved to one place (`NotedTable`,
  `percent`, `tokenWidth`, `INDUCTION_HEADS`), unused props and the duplicate `PUBLISHED` list are gone, so a new lesson needs
  only its `lesson()` entry. Every slide renders the same markup except two fixes: lab 1.5.22 pointed to a removed slide, and
  4.14 listed four wrong lesson numbers. A test now fails when an MDX file names a slide that does not exist.
  Ten labs lost repeated Python and print the same output; 4.2, 4.5, 4.6 and 4.9 now share one shape of `run(ids, heads, source)`. Record:
  [docs/plans/2026-12-30-mech-interp-code-reduction.md](../docs/plans/2026-12-30-mech-interp-code-reduction.md).
- **2026-12-30 — Mechanistic Interpretability chapter 8 rebuilt as four lessons.** 8.1 looks for the reason behind
  "chocolate in an omelette" in three places (answers, training data, latents). 8.2, now titled "Khi nào nên dùng SAE",
  compares SAEs with simpler methods on two known jobs and one unknown one. 8.3 retells the "Oliver Window" answer and keeps
  four numbered open questions; its second half became 8.4 `mi-first-experiment`, which tests whether the last 36 heads read
  "Window" themselves. `ApplicationVisuals.tsx` is replaced by one file per lesson. The catalog now has 1098 lessons. Record:
  [docs/plans/2026-12-29-mech-interp-later-nodes-question-first.md](../docs/plans/2026-12-29-mech-interp-later-nodes-question-first.md).
- **2026-12-30 — Mechanistic Interpretability chapter 7 rebuilt as five lessons.** 7.1 and 7.2 now trace one real
  answer, "to" after "My friend Oliver Window went", through public GPT-2 small transcoders, with every edge and
  switch-off measured for the course. 7.3 asks whether Claude 3.5 Haiku goes through Texas. Old 7.4 answered two
  questions, so it became 7.4 `mi-planning-rhyme` (was `mi-planning-and-arithmetic`) and 7.5 `mi-adding-and-telling`.
  `CircuitTracingVisuals.tsx` is replaced by one file per lesson. The catalog now has 1097 lessons. Record:
  [docs/plans/2026-12-29-mech-interp-later-nodes-question-first.md](../docs/plans/2026-12-29-mech-interp-later-nodes-question-first.md).
- **2026-12-30 — Mechanistic Interpretability lab 6.7 added.** `mi-danger-direction-code-lab` finds a "danger"
  direction in GPT-2 small from ten sentence pairs and tests what it reads. It only reads vectors. There is no code
  that adds or removes a refusal direction. The catalog now has 1096 lessons. Record:
  [docs/plans/2026-12-29-mech-interp-later-nodes-question-first.md](../docs/plans/2026-12-29-mech-interp-later-nodes-question-first.md).
- **2026-12-30 — Mechanistic Interpretability lessons 5.4 and 5.5 rebuilt.** Lesson 5.4 (`mi-sparse-autoencoder`)
  asks how much "window" and how much "surname" the vector of "Window" holds, and works through one small list by
  hand. Lesson 5.5 (`mi-sae-evaluation`) asks whether the list holds everything and whether its names are right. It
  shows that the SAE keeps only part of the note head 7.10 needs. Figures of 5.5 moved to `SaeCheckVisuals.tsx`. Record:
  [docs/plans/2026-12-29-mech-interp-later-nodes-question-first.md](../docs/plans/2026-12-29-mech-interp-later-nodes-question-first.md).
- **2026-12-30 — Mechanistic Interpretability lessons 4.1 to 4.12 made question first.** Every theory lesson of
  chapter 4 now opens with the question the previous one left, keeps one figure in place, says what each
  possible answer would look like before showing the measurement, and ends on the next question. The second
  half of old 4.3 became a lesson of its own, 4.4 `mi-head-patching` ("Head nào mang nó sang"), so old 4.4 to
  4.13 are now 4.5 to 4.14; ids are unchanged. New files are `HeadPatchVisuals.tsx`, `IoiCheckVisuals.tsx` and
  `GradientVisuals.tsx`. Lab code and output are unchanged. Record:
  [docs/plans/2026-12-29-mech-interp-later-nodes-question-first.md](../docs/plans/2026-12-29-mech-interp-later-nodes-question-first.md).
- **2026-12-30 — Mechanistic Interpretability lesson 4.12 split into 4.12 and 4.13.** Lesson 4.12
  (`mi-factual-recall`) is now only about causal tracing on one prompt with one measure, the probability
  of "Apple". It shows that a clean vector which brings the answer back may not be enough by itself, then tests
  this by holding the later MLPs at their mean output over other names. The new lesson 4.13
  (`mi-mlp-lookup`) has the MLP as a lookup table, ROME, and what editing does not show. Figures are in
  `TraceVisuals.tsx` and `FactVisuals.tsx`. Record:
  [docs/plans/2026-12-29-mech-interp-later-nodes-question-first.md](../docs/plans/2026-12-29-mech-interp-later-nodes-question-first.md).
- **2026-12-30 — Mechanistic Interpretability chapter 3 rebuilt.** Lesson 3.1 (`mi-induction-circuit`)
  now holds the whole idea: the A B … A pattern, a note written by an earlier head, a query that finds
  it, a value brought back, and the four small models 0.92, 0.15, 0.88, 0.09, each guessed before it is
  shown. Lesson 3.2 (`mi-head-composition`, before 3.1 until now) names K-, Q- and V-composition on the
  same figure and reads the real note. Lesson 3.3 asks how much induction heads matter in large models.
  The anchor figure is `NoteRow.tsx`; lab code is unchanged. Record:
  [docs/plans/2026-12-29-mech-interp-later-nodes-question-first.md](../docs/plans/2026-12-29-mech-interp-later-nodes-question-first.md).
- **2026-12-29 — Mechanistic Interpretability lessons 1.4 to 1.10 made question first.** Each lesson
  opens with the question the previous one left, shows a figure with `??`, gives two ways it could
  turn out where something is measured, then fills in the same figure. Lesson 1.4 is now "Head 7.10
  theo quy tắc nào": it changes the prompt and measures where head 7.10 looks, instead of working a
  toy head by hand. The toy head moved to `ToyHead.tsx`, used by 1.5 and chapter 2. Lesson 1.5 asks where
  "to" comes from after "My friend Oliver Window went", a word the prompt does not have yet.
  Lesson 1.6 draws the vector a neuron reads with as a ruler and lays real words on it (`RulerVisuals.tsx`, which replaces the
  1.6 half of `VectorVisuals.tsx`; the 1.7 half is now `StreamVisuals.tsx`). Record:
  [docs/plans/2026-12-29-mech-interp-later-nodes-question-first.md](../docs/plans/2026-12-29-mech-interp-later-nodes-question-first.md).
- **2026-12-29 — Mechanistic Interpretability lessons 1.1 to 1.4 reflowed.** Lesson 1.1 ends after
  "Trọng số và activation". Lesson 1.2 follows the last "Oliver" along the residual stream and picks
  head 7.10, 1.3 opens that head with measured numbers, and the new 1.4 works a small head out by
  hand. Old 1.4 to 1.9 became 1.5 to 1.10. The score head 7.10 adds to "Window" moved to 1.8. Two
  shared figures were added, `StreamMap.tsx` and `HeadBox.tsx`; the old stream figure, where
  Attention and MLP shared one plus node, is gone. Lesson 1.2 later took over the attention score
  and softmax of head 7.10, and 1.3 only recalls them on one page. Lesson 1.3 also
  answers how much the head adds to "Window" (1.02 of 15.98); 1.8 keeps the steps behind that number.
  Record:
  [docs/plans/2026-12-29-mech-interp-nodes-1-to-3-reflow.md](../docs/plans/2026-12-29-mech-interp-nodes-1-to-3-reflow.md).
- **2026-12-29 — Transformer Multi-Head lesson reworked per head.** The lesson keeps the three-word
  encoder figure on almost every page, puts the W_Q, W_K, W_V of the three heads side by side, lights
  one head at a time, then joins the three Z for all words. New figures are in `MultiHeadByHead.tsx`.
  Record: [docs/plans/2026-12-29-multi-head-per-head-first.md](../docs/plans/2026-12-29-multi-head-per-head-first.md).
- **2026-12-29 — Mechanistic Interpretability lesson 1.4 rebuilt, 1.3 extended.** Lesson 1.4
  keeps one board on every page (rows are neurons, weight columns are given, three columns are
  filled in), then reuses it for another token, for each of the two jobs taken away, and for
  four measured neurons of layer 10. Lesson 1.3 gained the same two "job taken away" pages.
- **2026-12-29 — Mechanistic Interpretability lessons 1.1 and 1.3 revised.** Lesson 1.1 now
  opens the lit square, shows how one head computes, and adds up what every head does to the
  score of "Window". Lesson 1.3 keeps one worksheet on every page and fills one column at a
  time; the same sheet ends with the measured numbers of head 7.10. Its figures moved from
  `BlockVisuals.tsx` to `HeadVisuals.tsx`.
- **2026-12-28 — Mechanistic Interpretability chapter 4 rewritten.** Eight lessons became
  twelve. Ablation has its own lab (4.2), the IOI circuit is split into finding the heads
  (4.6) and trying to break the result (4.7), and gradient estimates have a lesson (4.10)
  and a lab (4.11). The lab that edits head notes moved from 4.8 to 4.5. Lesson 4.12 now
  starts from facts measured on GPT-2 small before it turns to GPT-2 XL and ROME. Figures
  are in `AblationVisuals.tsx`, `PatchingVisuals.tsx`, `IoiVisuals.tsx`,
  `DiscoveryVisuals.tsx` and `FactVisuals.tsx`; `CausalVisuals.tsx` and
  `CircuitVisuals.tsx` are gone. Record:
  [docs/plans/2026-12-28-mech-interp-clarity-rewrite.md](../docs/plans/2026-12-28-mech-interp-clarity-rewrite.md).
- **2026-12-28 — Mechanistic Interpretability lesson 1.1, chapters 2 and 3 rewritten.** Each
  lesson now sets the task, shows what happens, points at what is odd, checks it, then
  concludes. A figure with two possible answers is followed by one slide per answer. OV has
  its own lesson (2.7), and a new lab (4.8) edits what five heads write and watches the
  answer change. Input, output and prompt stay in English. Figures are in `WhyVisuals.tsx`,
  `ContextVisuals.tsx`, `LensVisuals.tsx`, `QkOvVisuals.tsx`, `ComposeVisuals.tsx`,
  `InductionVisuals.tsx` and `LabVisuals.tsx`; `AttentionVisuals.tsx` is gone. Record:
  [docs/plans/2026-12-28-mech-interp-clarity-rewrite.md](../docs/plans/2026-12-28-mech-interp-clarity-rewrite.md).
- **2026-12-28 — Mechanistic Interpretability chapter 1 rewritten.** The course is being
  redone for readers who only half remember the Transformer. Chapter 1 went from four
  lessons to nine: how GPT-2 reads a sentence, one attention head and one MLP worked out by
  hand, directions and dot products, the residual stream, logits and credit, features and
  circuits, and a lab that repeats every calculation. `GptMap.tsx` now has one row per token.
  Figures are in `FoundationsVisuals.tsx`, `ReadingVisuals.tsx`, `BlockVisuals.tsx` and
  `VectorVisuals.tsx`. Record:
  [docs/plans/2026-12-28-mech-interp-clarity-rewrite.md](../docs/plans/2026-12-28-mech-interp-clarity-rewrite.md).
- **2026-12-27 — One focus per slide.** The blue bold phrase of a slide no longer competes
  with the title and the table head. `lessonTitleText` is now dark ink in every course;
  `Table` and `Sources` in `kit.tsx` are quieter (Transformer lessons included); figure
  labels of the Mechanistic Interpretability course are lighter through `--fig-label`.
  Its leads and tables were reviewed page by page so each lights one idea. Blue in its
  figures now marks only that idea; reading tokens, vectors and stream lines are gray.
- **2026-12-27 — Mechanistic Interpretability chapters 7 and 8.** Seven theory lessons:
  transcoders, attribution graphs, two-step reasoning, planning and arithmetic in Claude
  3.5 Haiku, then auditing a hidden objective, SAEs against simple baselines and open
  problems. All 42 lessons of the course are now written. Figures are in
  `CircuitTracingVisuals.tsx` and `ApplicationVisuals.tsx`.
- **2026-12-27 — Mechanistic Interpretability chapters 5 and 6.** Twelve lessons:
  polysemantic neurons, superposition, Sparse Autoencoders and how far to trust them,
  probing, concepts as directions, steering and the refusal direction, with four labs
  (toy model, GPT-2 features, sentiment probe, sentiment steering on Qwen2.5). Figures
  are in `SuperpositionVisuals.tsx`, `SaeVisuals.tsx` and `DirectionVisuals.tsx`. The
  refusal lesson is theory only.
- **2026-12-27 — Mechanistic Interpretability chapter 4.** Seven lessons on causal
  intervention: ablation, activation patching, the IOI circuit, automated circuit
  discovery and where facts are stored, with two labs. Figures are in
  `CausalVisuals.tsx`, `CircuitVisuals.tsx` and `FactVisuals.tsx`; per-head measurements
  are in `causalData.ts`. `shared.tsx` now builds the token row for any sentence.
- **2026-12-26 — Mechanistic Interpretability chapters 2 and 3.** Twelve lessons: in-context
  learning, what heads look at, logit lens, QK and OV circuits, head composition, the
  induction circuit and its evidence, with five labs. Figures are in
  `AttentionVisuals.tsx`, `InductionVisuals.tsx` and `LabVisuals.tsx`; `sentence.tsx` became
  `shared.tsx`. Every lab output is the printed output of the code on the page.
- **2026-12-26 — New course: LLM Mechanistic Interpretability.** A new domain with
  eight chapters and 42 lessons, theory interleaved with labs on GPT-2 small. The
  four lessons of chapter 1 are written, the rest are placeholders. Figures live in
  `domains/llm-mechanistic-interpretability/` and reuse the Transformer `kit.tsx`;
  `GptMap.tsx` is the anchor figure of the course. Chapter 1 was then revised: one
  residual stream per token, a word's score as a sum, and no claim that a single
  head is needed for the answer. Record:
  [docs/plans/2026-12-26-llm-mechanistic-interpretability-course.md](../docs/plans/2026-12-26-llm-mechanistic-interpretability-course.md).
- **2026-12-26 — Weight Tying is its own lesson.** Lesson 1.5.37 `weight-tying` takes
  the shared-matrix slides out of the real-model lesson and adds a worked score
  table, a published result and three real models. The real-model lesson (now
  1.5.38) shows the architecture map before each idea. Lessons after it moved up by
  one number, chapter 1.5 has 51 lessons. Record:
  [docs/plans/2026-12-25-transformer-code-labs.md](../docs/plans/2026-12-25-transformer-code-labs.md).
- **2026-12-26 — Residual stream in the Residual Connection lesson.** Ten new slides
  explain the word residual, the deep-network problem before and after ResNet, and
  the residual stream across blocks and words. New file
  `transformer/ResidualVisuals.tsx`. Record:
  [docs/plans/2026-12-25-transformer-code-labs.md](../docs/plans/2026-12-25-transformer-code-labs.md).
- **2026-12-26 — Decoder lessons follow the architecture figure.** Five Decoder
  lessons became three (overview, Masked Self-Attention, Encoder-Decoder
  Attention) and the mask moved in front of training. Chapter 1.5 now has 50
  lessons, so files after 1.5.26 were renumbered. The overview has a slide on the
  two inputs of the Decoder, drawn on the architecture map. Record:
  [docs/plans/2026-12-25-transformer-code-labs.md](../docs/plans/2026-12-25-transformer-code-labs.md).
- **2026-12-26 — Purpose of the MLP and its activation.** The MLP lesson now contrasts
  MLP with Attention, shows what the block is for and why it needs an activation
  function. New file `transformer/MlpVisuals.tsx`. The Multi-Head lab prints the
  attention matrix of each head. Record:
  [docs/plans/2026-12-25-transformer-code-labs.md](../docs/plans/2026-12-25-transformer-code-labs.md).
- **2026-12-26 — Splitting d_model in the Multi-Head lesson.** Three new slides show
  the even split, how Q is cut for each head and why the parameter count stays the
  same. Record:
  [docs/plans/2026-12-25-transformer-code-labs.md](../docs/plans/2026-12-25-transformer-code-labs.md).
- **2026-12-26 — One slide table per Transformer visuals file.** Replaced the long
  slide switches with `*_SLIDES` records in every file and removed unused props and
  branches. Rendered slides were compared before and after. Record:
  [docs/plans/2026-12-25-transformer-code-labs.md](../docs/plans/2026-12-25-transformer-code-labs.md).
- **2026-12-26 — Remarks and closing pages in the Transformer Code Labs.** Every cell
  and output now has a guiding sentence, and all 18 labs end with a "Nhận xét" page
  comparing results. The Vocabulary lab moved after Tokenization. Record:
  [docs/plans/2026-12-25-transformer-code-labs.md](../docs/plans/2026-12-25-transformer-code-labs.md).
- **2026-12-26 — Code Lab code moved onto the pages.** Removed the `labs/` folder.
  Shared Python is in `transformer/labCode.ts` and appears on each lab as a closed
  `LabSetup` block, helper cells sit in the new shared `CodeToggle`. The labs no
  longer download files. Opening pages now quote the outputs shown in the lab. Record:
  [docs/plans/2026-12-25-transformer-code-labs.md](../docs/plans/2026-12-25-transformer-code-labs.md).
- **2026-12-26 — Transformer Code Labs in English and Vietnamese.** Changed the
  shared lab task from French to English into English to Vietnamese, reran every
  lab, and wrote the code pages of all 18 labs with lesson figures as anchors.
  Record:
  [docs/plans/2026-12-25-transformer-code-labs.md](../docs/plans/2026-12-25-transformer-code-labs.md).
- **2026-12-25 — Transformer chapter split and Code Labs.** Split chapter 1.5
  into 34 shorter lessons with 18 Code Labs between them, vocabulary and
  tokenizers first. Redrew Word Embedding around a zoom panel on the architecture
  map, merged the Token Embedding lesson into it, and removed that node. The
  PyTorch code and measured results of the labs are in `labs/transformer/`. Each
  lab has an opening page built from those results, table left and figure right; the
  embedding and positional encoding labs also have their code pages. Synced catalog totals (1040 nodes, 588 published). Record:
  [docs/plans/2026-12-25-transformer-code-labs.md](../docs/plans/2026-12-25-transformer-code-labs.md).
- **2026-12-25 — Transformer chapter review and expansion.** Redid lessons 1.5.1
  to 1.5.7 with numbers computed from one toy model and a complete Encoder block,
  and added seventeen lessons (1.5.8 to 1.5.24) on training, masking,
  normalization, tokenization, real models and eight research branches. Split the
  visuals into `domains/deep-learning/transformer/`. Synced catalog totals (1012
  nodes, 560 published). Record:
  [docs/plans/2026-12-24-transformer-chapter-review-expansion.md](../docs/plans/2026-12-24-transformer-chapter-review-expansion.md).
- **2026-12-21 — Learning Lab light-only shell and reuse cleanup.** Replaced the
  `getLearningLabTheme(theme)` factory with the static `LEARNING_LAB_THEME`,
  removing unreachable dark branches and the shell `theme` prop; routed direct
  KaTeX calls through `renderMathToString`; moved shared Decision Tree palette
  and SVG helpers into `decisionTreePrimitives.tsx`; deleted unreferenced
  selectors, exercise guards, `DomainCoursePage`, `TrackList`, and their
  localization keys. Rendered output is unchanged. Record:
  [docs/plans/2026-12-21-learning-lab-light-only-cleanup.md](../docs/plans/2026-12-21-learning-lab-light-only-cleanup.md).
- **2026-12-21 — Decision Tree (1–2) curriculum, R2 migration, and visual code reduction.**
  Expanded `decision-tree-splitting` (`Decision Tree (1)`), added three tagged exercise nodes
  (`decision-tree-root-intuition-practice`, `decision-tree-badminton-practice`,
  `decision-tree-driver-practice`) plus the seven-slide `decision-tree-2` theory node and
  aligned eight-question quiz, and refined Deep Learning Chapter 0 copy. Migrated the Corrado
  Gini portrait to Cloudflare R2 (`fundamentals/dt_corrado_gini.png`) via `LessonImage`,
  reused canonical `diagramPrimitives.SvgArrowMarker`, removed dead simulator/workbench code,
  and deduplicated `DecisionTreeVisuals.tsx` + `DecisionTreeTheory2Visuals.tsx` (7,453 →
  3,811 lines, preserving output). Synced catalog totals (991 nodes, 539 published, 92
  `fundamentals`) and compacted branch history into
  [docs/plans/2026-12-15-decision-tree-review-refactor-r2.md](../docs/plans/2026-12-15-decision-tree-review-refactor-r2.md).

- **2026-11-16 — Learning Lab reuse and domain review.** Reviewed all 18 catalog
  domains and nine adapters. Shared lazy/SVG helpers, centralized light palettes,
  scoped SVG/radio identifiers per instance, added highlight timer cleanup, and
  removed confirmed unused code. Corrected excerpt region semantics; preserved
  lesson content and visual design. Consolidated reuse guidance in the
  [Learning Lab wiki](concepts/learning-lab.md#learning-ui-ownership-and-component-reuse)
  and compacted this change's history into the existing
  [review plan](../docs/plans/2026-11-16-learning-code-review-and-reuse.md).

- **2026-10-15 — Consolidated Spurious Forgetting Chapter 3.** Merged its three
  theory nodes into one eleven-page chapter with the original page content
  preserved. The track now has nine nodes (seven theory, two quiz); catalog
  totals are 964 nodes and 503 published lessons. Updated the canonical wiki,
  generated statistics and existing catalog count assertions.

- **2026-10-15 — Spurious Forgetting source coverage audit.** Reconciled the six
  reading lessons for Sections 3–6 against the original main text; restored
  paragraph context, Section 4/5 openings, controls, results and limitations.
  Added original Figures 2/4/5 and Table 1 through the CDN, retained equations
  and existing examples, and recorded the source coverage ledger in the existing
  curriculum plan. Updated the canonical Learning Lab scope description.

- **2026-10-14 — Spurious Forgetting paper track.** Added eleven published
  Research Papers nodes, including two quizzes, for arXiv:2610.08718v1. Reused
  the existing MDX runtime and synchronized catalog counts. Explanations separate
  common access loss from fact-specific erosion and include the measured
  old/new accuracy trade-off of SVD checkpoint edits. See the
  [curriculum plan](../docs/plans/2026-10-14-spurious-forgetting-paper-curriculum.md).

- **2026-10-15 — Retired Flowchart card-and-arrow design.** Removed the shared
  renderer and MDX allowlist entry, dropped the Abstract diagram, and migrated
  the other six consumers to numbered prose. Authoring instructions prohibit
  recreating the design; a regression check rejects future authored use.

- **2026-10-07 — SVM branch finalized.** Expanded SVM (1–3) lessons and
  quizzes, added Perceptron update/convergence exercises, and made SVM (4)
  a one-page solver placeholder. Removed unused illustration modes and
  overlays. Synced catalog counts (963 nodes, 501 published) and updated
  [the curriculum plan](../docs/plans/2026-09-24-machine-learning-curriculum.md).
  Typecheck, 23 focused tests, MDX/KaTeX checks, catalog stats, and whitespace
  checks passed; full verify/build were skipped at user request.

- **2026-10-07 — SVM (2) quiz.** Added twenty Vietnamese questions covering
  vector length and direction, dot product signs and ranking, line/plane
  equations, normal vectors, and point classification. Published the existing
  adjacent quiz node and aligned
  theory/quiz concept IDs. Verification and build were skipped at user request.

- **2026-10-04 — SVM threshold motivation.** Replaced the abstract opening
  with a five-stage number-line example showing a misplaced threshold, a
  questionable prediction, and maximal margin. Added a lazy `fundamentals`
  visualization adapter that reuses the shared stepper, with stage copy in MDX.
  SVM stays in chapter 2. See
  [the curriculum plan](../docs/plans/2026-09-24-machine-learning-curriculum.md).

- **2026-10-02 — Quantifying Memorization paper track.** Published eleven
  research-papers nodes, including two audited quizzes; registered a domain
  paper excerpt renderer, synchronized catalog counts, and compacted the
  [curriculum plan](../docs/plans/2026-10-02-quantifying-memorization-comprehensive-curriculum.md).

- **2026-09-24 — Machine Learning curriculum consolidated and code labs structured as placeholders.**
  Reconciled the Machine Learning curriculum with main: externalized tensor prerequisites to Linear Algebra,
  integrated core concepts into problem-driven regression and classification chapters, separated regression and
  classification evaluation metrics, added missing algorithms (k-NN, Naive Bayes, SVM, GMM) and uncertainty
  modeling (split/seed variability, bootstrap CI, prediction intervals). The six hands-on code labs are
  registered in the typed catalog as locked placeholders (473 published, 448 placeholders after rebase). Consolidated all
  branch plans into a single authoritative plan. See
  [the curriculum plan](../docs/plans/2026-09-24-machine-learning-curriculum.md).

- **2026-08-19 — Learning Lab UI Architecture Refactored & Deduplicated.**
  Established a clear 4-layer UI architecture (Global Theme/Shell, Reference Engine,
  Domain Adapters, Math Primitives). Extracted the reference engine (`Cite`, `PaperSummary`,
  `LessonReferences`, `@floating-ui/react`) and Continual Learning adapter (`StageContinuityMap`)
  into isolated dynamic modules loaded strictly on demand. Refactored Linear Algebra domain
  controls (`MathVisualCard`, `MathRangeControl`, `MathSegmentedControl`, `MathStepperControls`,
  `MatrixGrid`, `AugmentedMatrixGrid`, `matrixPrimitives.tsx`), eliminated duplicate matrix cell
  and info-panel implementations, upgraded one-of-N selectors to WAI-ARIA radiogroup standards
  with keyboard roving focus, pruned dead theme tokens, and removed Tailwind `.dark` usage in theme-context
  components. Documented UI ownership layers and 10 agent reuse rules across the wiki and repo guides.
  Details recorded in [docs/plans/2026-08-19-learning-lab-ui-refactor.md](../docs/plans/2026-08-19-learning-lab-ui-refactor.md).

- **2026-08-19 — Linear Algebra reframed for applied AI.** Added a standalone
  Chapter 0 overview that connects tabular data and RGB images to scalar,
  vector, matrix, and tensor representations, then leads into the operations
  used throughout AI. Narrowed the domain description to essential applied-AI
  linear algebra while preserving the existing 29 Theory/Quiz pairs across the
  7 core chapters. Standardized all 59 Linear Algebra MDX filenames as
  `<chapter>.1.<node>-<lesson-id>.vi.mdx`, starting the overview at Chapter 0
  and keeping every theory and Quiz node in typed-TOC order.

- **2026-08-18 — Linear Algebra completed with 58 lessons and audited math/visuals.**
  Published all 7 chapters (29 theory lessons and 29 quiz lessons) following the
  Gilbert Strang / MIT 18.06 outline. Migrated 2D Cartesian mathematics to Mafs 0.21.0
  and consolidated shared visual primitives (`MathCanvas`, `MathVisualCard`, `MatrixEquationRow`,
  `RightAngleMarker`, `MathSegmentedControl`, `demoMath`). Audited exact SVD Frobenius
  energy/errors, trace cyclic property, centered PCA projection residuals, stable
  singular determinant bounds, and rebalanced all 101 quiz questions evenly across
  options A-D. Fragmented plan files were consolidated into
  [one master plan](../docs/plans/2026-08-18-linear-algebra-full-curriculum-and-refinement.md).

- **2026-08-17 — Learning Lab moved to recoverable on-demand boundaries.** Cold
  Home now uses canonical generated summaries and a small language-preference
  store, requesting no Workspace template, TOC, MDX, search, adapter, reference,
  or image payload. Path materializes one domain TOC and opens its first lesson
  by default; lesson rendering imports one locale MDX plus only capabilities it
  needs, while Review alone owns the full catalog. Search is per-domain and
  query-triggered. Retry-safe caches, localized finite error states,
  domain-qualified lesson identity, stable image boxes, and deterministic
  MDX/TOC dev invalidation harden the async boundaries. The Learning shell fell
  from a 2,547.88 kB raw / 672.35 kB gzip eager baseline to about 70.30 kB /
  20.60 kB; the Linear Algebra TOC and search payload are 5.86 kB / 2.12 kB and
  42.39 kB / 12.87 kB respectively. Five branch checkpoints were compacted into
  [one final plan](../docs/plans/2026-08-17-learning-home-initial-load.md).

- **2026-07-14 — RequirementCard code-wrap fix.** Long inline code (e.g. a URL in a
  bash command) in `RequirementCard` no longer forces the card wider than its
  siblings. Two CSS changes in `learningMdxComponents.tsx`:
  `[&_p]:min-w-0` overrides the grid item `min-width: auto` so `<p>` can shrink
  below its content's intrinsic width, and `[&_code]:break-words` replaces
  `overflow-x-auto` so text wraps mid-word/URL to fit the card. A code comment
  in the component explains the rationale.

- **2026-07-14 — Project history, docs, and tests consolidated.** Compacted 19
  superseded plan files into five surviving owner records, reducing
  the pre-task history from 30 files/5,194 lines to 12 total files/2,892 lines
  including the new cleanup record, while preserving decisions and absorbed
  filenames. Synchronized AGENTS, README,
  architecture, and wiki claims with the typed-TOC/locale-MDX Learning Lab.
  Reorganized synchronous unit scenarios into labeled tables, reducing the
  Node test report from 107 to 68 cases without removing behavior categories;
  kept timing, Python subprocess, and MDX validator cases isolated.
- **2026-07-14 — Learning Lab documentation normalized.** Renamed the active
  concept page from `learning-lab-refactor.md` to `learning-lab.md`, updated all
  repository backlinks, and kept "refactor" naming on historical plan files
  only. Consolidated the three branch-specific 2026-07-14 content/MDX/CV plans
  into one compact final architecture and execution record without adding a
  new documentation page.
- **2026-07-14 — CV exercises restored as authored lessons.** Added four
  Vietnamese CV exercise lessons for convolution/pooling shape and value work,
  each with a canonical catalog node, an `exercise` tag, one MDX fixture, and a
  lazy adapter over the shared exercise engines. Restored Path/Review switching
  as a derived view over published tagged lessons and connected applicable
  Workspace Forward Pass nodes to canonical Learning Lab URLs. No practice
  subnode, practice query, parallel Review content list, or live-node transfer
  was reintroduced.
- **2026-07-14 — Learning Lab content ownership simplified.** Moved localized
  domain, track, and lesson-node metadata into the twelve typed TOCs and reduced
  `src/lib/localization.ts` to system/UI copy. Only the five published LLM MDX
  lessons retain authored content; the other 606 nodes now use one shared
  localized placeholder. Removed the Learning Lab practice registry, Review
  mode, practice renderers/adapters, RL-only exercise components, and the
  Workspace-to-Learning practice handoff while preserving catalog routes,
  aliases, standalone Workspace exercises, LLM paging/quizzes, locale fallback,
  and authored search.
- **2026-07-14 — Legacy lesson extras removed.** Removed the unused
  `lesson/extras/` directory and the compatibility-only `LessonExtras` ->
  `LessonExtraRenderer` -> `ConceptPanelBlock` chain after confirming that no
  catalog lesson still declares `extras`. Moved the active quiz renderer to
  `lesson/QuizBlock.tsx`, folded the lesson frame and localized-text helper into
  their existing shared modules, and removed legacy extra assembly from
  `LessonDetail`. MDX remains the authored-content path; non-MDX placeholder
  theory/practice rendering is unchanged.
- **2026-07-14 — Learning MDX runtime tree flattened.** Removed the shared
  `src/components/learning/mdx/` directory, moved its two substantive modules
  to `learningMdxComponents.tsx` and `learningMdxRegistry.tsx`, and absorbed the
  eleven-line runtime domain map into the registry. This removes one source
  file and the redundant `mdx/` directory without changing content discovery,
  validation, locale fallback, search, or domain rendering. The active
  Node/Vite validator remains under `scripts/` to keep build-only dependencies
  outside browser-owned `src/` code.
- **2026-07-14 — Learning Lab MDX convention generalized.** Replaced the
  LLM-specific discovery/search/assembly path with the shared
  `src/content/learning/<domain>/<lesson>.<locale>.mdx` convention.
  `LessonDetail` and `LessonRail` no longer import or branch on LLM modules;
  validation and generated search documents cover every Learning Lab MDX file.
  LLM AI Engineering remains the only migrated reference domain with exactly
  five approved Vietnamese files and a small optional component map. Replaced
  `MdxRoadmap` with named domain components and moved LLM media ids out of the
  shared lesson-extra layer.
- **2026-07-14 — LLM MDX content pilot.** Added a build-time MDX authoring path
  inside the existing React/Vite Learning Lab, migrated the Vietnamese-first
  `minimal-llm-project-skeleton` requirements lesson, removed its duplicate
  legacy extra/renderer branch, and extended lesson search to localized MDX
  body text, headings, and keywords with Vietnamese-diacritic normalization.
  Lesson modules were discovered by filename glob with an explicit Vietnamese
  fallback; the later completion entry below records the final generated-search
  boundary.
- **2026-07-13 — LLM domain docs compacted.** Established the approved boundary
  for nodes 1-5 and reduced redundant branch code against `main`. That pre-MDX
  record is now absorbed into the current
  [Learning Lab content migration](../docs/plans/2026-07-14-approved-llm-lessons-mdx-migration.md).
- **2026-07-05 — LLM data pipeline clarity.** Clarified the Learning Lab LLM
  data pipeline visual/copy so GPT logits, shifted training targets,
  cross-entropy over vocabulary, and generation-time decode are separated for
  beginners.
- **2026-07-02 — Learning lesson panel flattening.** Documented the Learning Lab
  convention that the main lesson detail surface should remain one flat panel,
  with section spacing/dividers and subtle left accents instead of nested cards.
- **2026-07-02 — Learning Lab domain package cleanup.** Trimmed the LLM domain
  package docs to describe the current approval-gated roadmap extras, local
  approval gate, scoped asset ids, and direct domain renderer use instead of a
  premature custom renderer registry.
- **2026-07-01 — LLM-from-scratch course content.** Updated the
  [Learning Lab](concepts/learning-lab.md) page to document
  the Vietnamese-first LLM AI Engineering course path and its theory -> hand
  calculation/quiz -> code teaching rhythm.
- **2026-07-01 — LLM-from-scratch visuals and formulas.** Extended the
  [Learning Lab](concepts/learning-lab.md) page for the
  LLM-from-scratch course's planned React-free visual/formula metadata, concrete
  checkpoint exercises, and code-step contracts.
- **2026-07-02 — LLM-from-scratch gist reference alignment.** Downloaded the
  supplied "Building LLMs From Scratch" gist into `docs/reference/` *(directory
  since removed from the repo)* and aligned
  the LLM course copy/checkpoints with source-grounded paraphrases plus explicit
  placeholders for out-of-scope extension labs.
- **2026-06-29 — Landing home redesign.** Refined the outer Landing page into a
  quieter dark technical composition with less glow, clearer Workspace/Learning
  cards, wider touch targets, reduced-motion support, and desktop-only route
  lines.
- **2026-06-29 — Learning Lab sidebar hierarchy.** Documented the shallow
  Learning Lab sidebar model: Home stays at the top, domains remain top-level,
  and track/lesson structure stays in the right-side main content instead of a
  sidebar tree. The TorchViz logo is now the Landing return affordance.
- **2026-06-29 — Learning Lab Home role.** Clarified that the `/learning` Home
  page is a text-focused TorchViz-3D project introduction, while domain
  navigation remains in the sidebar.
- **2026-06-24 — Architecture bulk collapse controls.** Updated the
  [state store](concepts/state-store.md) reference for the new `expandAll()` and
  `collapseAll()` actions, including the intentional top-level root exclusion.
- **2026-06-21 — Initialization.** Created the OKF v0.1 bundle under `wiki/` as
  the first task executed under the new workflow
  ([docs/plans/2026-06-21-llm-wiki-okf-plan.md](../docs/plans/2026-06-21-llm-wiki-okf-plan.md),
  Phase 4). Pages: root `index.md`, `architecture.md`, `glossary.md`; concepts
  (`torchstub`, `pyodide-worker`, `ir-contract`, `layout-engine`, `state-store`,
  `rendering`); a guide (`add-a-layer`); reference (`templates`, `gotchas`); and
  the section `index.md` listings. Authored against the code at the time, with
  two corrections where the prose docs then lagged the implementation:
  `WRAPPER_LINE_OFFSET` is auto-derived (not a hardcoded `7`), and op coloring
  lives in `src/lib/visualKind.ts` rather than the older constants-based color
  matcher names.
- **2026-06-21 — Learning Lab scaffold docs.** Added a planned subsystem page for
  the scaffold-only Landing Page and Learning Lab refactor
  ([wiki/concepts/learning-lab.md](concepts/learning-lab.md)),
  linked it from the wiki index and architecture pages, and added an embedded
  Codex init prompt derived from `CLAUDE.md`.
- **2026-06-21 — Landing/AppShell MVP docs.** Updated the Learning Lab scaffold
  docs after MVP 1 made `AppShell` and landing components active runtime
  behavior. Learning Lab, learning core helpers, and `uiStore` remain inert.
- **2026-06-21 — Landing bento UI docs.** Folded the finalized Landing hero
  summary into the existing
  [learning-lab](concepts/learning-lab.md) page instead of
  creating a separate Landing page. The docs now note the live graph preview,
  compact Workspace/Learning cards, anchor-based routes, and disabled Learning
  Lab state.
- **2026-06-21 — Landing docs consolidation.** Consolidated the separate
  Landing iteration plan pages into one Landing UI iteration page and clarified
  that small follow-up docs should update existing pages instead of creating
  new pages.
- **2026-06-24 — Learning Path activation.** Activated Learning Lab as a
  separate Path/Review surface from Landing and documented the first-pass
  exercise separation: Learning Lab references existing exercise IDs/concepts
  while the Workspace/Demo exercise flow remains unchanged.
- **2026-06-24 — Learning Lab embedded practice.** Updated Learning Lab from
  reference-only cards to inline exercises with answer checking, reset, and
  hints. Practice cards reuse existing shape/value model builders through a
  shared exercise adapter, keeping Learning Path content metadata-only.
- **2026-06-26 — Learning Lab domain refactor.** Merged Reinforcement Learning
  into Learning Lab as a domain, replaced the sibling RL surface route with
  Learning Lab domain routes, and documented the shared domain catalog/practice
  renderer boundary.
- **2026-06-26 — Desloppify cleanup batch.** Removed unused scaffold files
  (`answerCheck.ts`, `uiStore.ts`, and `LearningDrawer.tsx`), added worker
  timeout recovery, tightened input-shape validation, and enabled unused-symbol
  TypeScript checks.
- **2026-06-26 — Complete Desloppify backlog.** Finished the remaining
  cleanup backlog by self-hosting Tailwind, Pyodide, Monaco, and text font
  assets; moving Learning Lab display metadata through catalog/localization
  adapters; sharing Learning Lab theme tokens and exercise modal lifecycle;
  adding route smoke coverage; and documenting the root entrypoint convention.
- 2026-07-14 — Hardened the Vietnamese-first LLM MDX checkpoint: all lesson
  files now share one verified component contract, unapproved MDX ids are
  rejected, and raw search discovery no longer couples `LessonRail` to the LLM
  React render registry.
- 2026-07-14 — Migrated the LLM component checkpoint quiz to Vietnamese MDX,
  preserving its five-page flow and shared quiz state behavior while removing
  the duplicate legacy payload.
- 2026-07-14 — Migrated the six-page LLM data-pipeline checkpoint quiz to the
  same MDX quiz adapter and removed its duplicate legacy payload.
- 2026-07-14 — Migrated the nine-page LLM data-pipeline overview to MDX using
  named adapters over the existing lifecycle and Transformer visualizations.
- 2026-07-14 — Migrated the final eleven-page LLM roadmap to MDX and removed
  the legacy `extras.ts` catalog bridge; retained an open compaction checkpoint
  for duplicated raw-search/compiled roadmap payload and renderer id dispatch.
- **2026-07-14 — Completed five-lesson LLM MDX pipeline.** Replaced eager raw
  MDX search imports with AST-generated virtual search documents, added shared
  deterministic validation for metadata/components/static expressions/pages,
  compacted the roadmap to Vietnamese-only authored values with renderer-boundary
  fallback, and verified all 99 tests plus production build. The Learning Lab
  chunk decreased from 329.27 kB to 274.65 kB minified.
- **2026-07-14 — Final LLM MDX compaction.** Removed two intermediate search
  modules and the shared-renderer-to-LLM dependency, replaced three blank
  roadmap pages with natural Markdown, reduced the roadmap to 428 lines, and
  reduced the Learning Lab chunk again to 272.13 kB minified. All 99 tests and
  the production build pass.
- **2026-07-14 — Typed Learning Lab table of contents.** Replaced the twelve
  static domain catalog modules and seed assembly with one typed
  `table-of-contents.ts` manifest per domain, kept the stable React-free catalog
  export shared by Vite/runtime/Node, and moved all twelve live practice
  descriptors into a validated registry. Added independent navigation/content
  lifecycle state, retained five published Vietnamese LLM MDX lessons and 606
  navigable placeholders, removed the duplicate LLM approval list and dead
  references module, and preserved exact normalized catalog parity.
- **2026-07-14 — Learning core boundary cleanup.** Moved the concrete catalog
  instance beside the twelve TOCs, kept pure materialization/contracts/selectors
  in `src/core/learning`, and relocated Vite search, visible-lesson policy,
  authored renderer DTOs, and MDX allowlists to their owning content/UI layers.
  Added a regression test for the one-way React-free core boundary; all 107
  tests and the production build pass.
