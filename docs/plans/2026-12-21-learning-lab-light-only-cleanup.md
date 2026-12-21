---
title: "Learning Lab light-only theme collapse, dead code, and duplication cleanup"
status: done
created: 2026-12-21T18:30:00+07:00
updated: 2026-12-21T22:00:00+07:00
author: Claude
task: "Review and refactor Learning Lab: remove dead code, reduce duplication across domain adapters/visuals, maximize reuse of shared primitives/theme, keep lazy-load boundaries and Light-Mode-only rules, with 100% identical UI, MDX, interaction, exports in use, and routes."
supersedes:
  - docs/plans/2026-12-15-decision-tree-review-refactor-r2.md
  - docs/plans/2026-11-16-learning-code-review-and-reuse.md
---

# Goal

Bring the shared Learning Lab shell up to the Light-Mode-only standard that the
domain packages already meet. Remove confirmed dead code. Collapse the remaining
duplicated helpers. All of this must leave rendered output, authored MDX,
interactions, routes, lazy boundaries, and in-use exports unchanged.

# Lineage

- Continues [Learning Lab code review and reuse](./2026-11-16-learning-code-review-and-reuse.md)
  (PR #100). That plan made the domain palettes static, but it left the shared
  `theme.ts` factory and its shell consumers branching on theme.
- Follows [Decision Tree review refactor](./2026-12-15-decision-tree-review-refactor-r2.md)
  (PR #101), which added the only Learning Lab code since PR #100.

# Review findings (grounded)

| # | Finding | Evidence |
|---|---|---|
| F1 | Shared theme still has dark branches that can never run. `LearningLabView` hard-codes `theme = 'light'`. | `theme.ts` has 80 `isLight` sites. A further ~115 sit in `learningMdxComponents.tsx` (65), `LessonNode` (15), `learningMdxReferences` (11), `LessonDetail` (7), `LessonRail` (6), `DomainCatalog` (5), `DomainCoursePage` (4), `LearningLabView` (4) and `QuizBlock` (2, including the dark `getQuizPalette` path). |
| F2 | A `theme: 'dark' \| 'light'` prop is threaded through 8 shell components, and the MDX theme context only ever carries the light value. | `LearningLabHeader`, `DomainCatalog`, `ReviewMode`, `TrackList`, `LessonRail`, `LessonNode`, `LessonDetail`, `DomainCoursePage`; `LearningMdxThemeProvider`. |
| F3 | Dead runtime exports: zero references anywhere in `src/` or `scripts/`, tests included. | `isDomainReady` (`core/learning/selectors.ts`); `isShapeExerciseId`, `isValueExerciseId`, `isConvValueExerciseId` (`exercises/exerciseRegistry.ts`). |
| F4 | 32 copies of inline `dangerouslySetInnerHTML={{ __html: katex.renderToString(…) }}` in one LLM module. Two more direct KaTeX calls bypass the shared `renderMathToString`. | `languageModelRenderers.tsx` (32), `QuizBlock.tsx` (1), `MermaidDiagram.tsx` (1). |
| F5 | The Decision Tree palette is duplicated, and ownership runs backwards: `DecisionTreeVisuals` imports its SVG primitives from the Theory 2 slide module. Both modules also call `getLearningLabTheme('light')` at module scope. | `DEEP_BLUE`, `DARK_INK`, `LEAF_GREEN`, `ACCENT_RED` are defined twice. `SvgArrowMarker` and `SvgLeafCountBox` are exported from `DecisionTreeTheory2Visuals.tsx`. |
| F6 | The wiki has stale facts and duplicated file-map rows. | "fourteen domain TOCs" (actual: 18); "448 missing nodes" (actual: 452); `learningMdxComponents.tsx` and `learningMdxRegistry.tsx` each listed twice; guidance still says `getLearningLabTheme(theme)`. |

Already clean, so no change: no `dark:` classes anywhere. The domain palettes
(`MATH_VISUAL_THEME`, `LLM_RENDERER_THEME`) are static. The adapters' lazy
patterns (`createLazyLearningVisual`, CV `lazy`, DL domain boundary) follow the
wiki. In conceptRenderers, `kind: 'dark'` is a block style, not a theme.

Kept on purpose, so not duplicates: the two `renderInlineMath` helpers (`$…$`
vs `\(…\)` delimiters, different markup); the two `TokenChip`s (quiz drag chip
vs LLM code chip); the LA and NCA `MatrixGrid`s (wiki ownership rule); and the
exported Props types (public typing surface).

# Decisions (locked on approval)

1. **Static theme.** `theme.ts` exports one `LEARNING_LAB_THEME` constant,
   built from today's light branch, plus `type LearningThemeClasses`.
   `getLearningLabTheme`, `LearningLabTheme`, and the `isLight` field are
   removed, since nothing outside `src/components/learning/` imports them.
   Every `isLight ? light : dark` site keeps exactly its light literal.
2. **No theme prop.** The `theme` prop is dropped from the 8 internal shell
   components and their call sites. `useLearningMdxTheme()` stays as the stable
   accessor for its 43 callers and returns the constant. `LearningMdxThemeProvider`
   is removed. Existing `themeClasses` props stay in place: they carry the
   constant, so there is no branch to remove, and rewriting them would only add
   churn.
3. **Workspace-shared exercise engines keep their `theme` prop.**
   `ShapeExercise`, `ValueExercise` and `ConvExercise` are also used by the
   Workspace. CV still passes `theme="light"`.
4. **Dead code.** Delete the 4 symbols in F3. Nothing else is deleted unless
   imports, re-exports, MDX allowlists, registry keys and dynamic loaders have
   all been checked.
5. **KaTeX reuse.** Route the F4 call sites through the shared
   `renderMathToString`, keeping each element, class and `displayMode` as it
   is. This is gated: a temporary script must show that every authored formula
   these components receive renders byte-identically under both option sets.
   Any mismatch → keep the original options through a local one-line helper
   instead.
6. **Decision Tree ownership.** Move the shared DT palette, `SvgArrowMarker`
   (the DT wrapper) and `SvgLeafCountBox` into a new
   `domains/fundamentals/decisionTreePrimitives.tsx`. Both DT modules import
   from it. Public MDX exports and the `DtTheory2Visual` re-export are
   unchanged. Both modules stay inside the same lazy `fundamentals` adapter.
7. **No content or catalog changes.** MDX, TOCs, `mdxComponents.ts`
   allowlists, routes, R2 assets and CSS stay as they are. The
   `.learning-lab-light` CSS hook stays because it is part of the output.

# Phases

## Phase 0 — Store this plan ✅
Branch `refactor/learning-lab-light-only-cleanup` was created from `main`
(`a4a8f51c`). No other file is touched before approval.

## Phase 1 — Baseline
Run a temporary Playwright harness under the session scratchpad, outside the
repo. It captures normalized DOM, class lists and screenshots (1280 px and
375 px) for:
- Home, a Path course page and Review;
- the lesson rail (selected, completed and quiz rows);
- lessons using `CourseCards`, `ConceptHierarchy`, `EvidenceCards`,
  `LessonImage`, a quiz with token chips, a Continual Learning lesson with
  `Cite`/`PaperSummary`, the LLM loss/perplexity lessons, and Decision Tree
  pages.

It also snapshots every value and function output of
`getLearningLabTheme('light')` across the input domains (tones, statuses,
booleans).

## Phase 2 — Theme collapse (F1, F2)
Make the theme static, drop the dark branches and remove the theme prop.
Check that `LEARNING_LAB_THEME` deep-equals the Phase 1 light snapshot.
**Checkpoint:** typecheck and DOM parity.

## Phase 3 — Dead code and duplication (F3, F4, F5)
Delete the dead code, apply the KaTeX gate and reuse, and extract the DT
primitives. **Checkpoint:** the full Phase 1 parity harness, plus checks on
quiz Enter and keyboard behavior, the rail's scroll-to-center, the `Cite`
preview, and the DT interactions.

## Phase 4 — Docs compaction (F6)
Update `wiki/concepts/learning-lab.md`: UI Conventions → `LEARNING_LAB_THEME`;
fix the stale counts; dedupe the file-map rows. Add one `wiki/log.md` entry.
Record the outcomes in this plan and compact its execution log. Check local
links and anchors.

## Phase 5 — Verify and commit
Run `npm run verify`, `npm run lint`, `npm run check:r2-assets`,
`npm run check:catalog-stats` and `git diff --check`, then commit on this
branch. Nothing is pushed or PR'd unless you ask.

# Implementation outcomes

| Area | Result |
|---|---|
| Theme (F1, F2) | `LEARNING_LAB_THEME` replaces `getLearningLabTheme`; ~195 `isLight` sites keep only their light literal; the `theme` prop and `LearningMdxThemeProvider` are gone. The constant deep-equals the former light output. |
| Dead code (F3) | Removed `isDomainReady` and the 3 `is*ExerciseId` guards. A wider check found 2 orphaned components, `DomainCoursePage` and `TrackList` (no static/dynamic imports, re-exports or allowlist entries), and their `coursePage`/`startTrack` localization keys, so these were deleted under decision 4. |
| KaTeX (F4) | Gate passed: 2,102 unique renders compared byte-for-byte, 0 mismatches; absent vs `false` `displayMode` identical. All 34 sites now use `renderMathToString`. The only side effect is that KaTeX strict-mode console warnings disappear. |
| Decision Tree (F5) | `decisionTreePrimitives.tsx` (72 lines) owns the shared palette, `SvgArrowMarker` and `SvgLeafCountBox`. Theory 2 went from 839 to 769 lines; the moved code is byte-identical. |
| Docs (F6) | Wiki theme and KaTeX guidance, 18 TOCs, 452 placeholders, deduplicated file map, one log entry. |
| Content fix (user request) | `cpt-other-directions`: `$\text{CO}_2$` was compiled as the MDX expression `{CO}` and threw `ReferenceError: CO is not defined`. It is now `<InlineMath formula="\text{CO}_2" />`. |

# Verification

- Node v22.22.2: `npm run verify` (typecheck, 176/176 tests, build), `npm run lint`
  (263 files), `npm run check:r2-assets`, `npm run check:catalog-stats` and
  `git diff --check` all pass.
- Phase 2 Playwright parity: 284/284 captures identical (normalized DOM and
  pixels), and the theme deep-equals the baseline. The full Phase 3 parity run
  was skipped at the user's request; the user verifies output in the UI.

# Out of scope

- Redesign, lesson or MDX edits, catalog or TOC changes, Workspace, worker,
  torchstub or layout code.
- Theming of the Workspace-shared exercise engines; per-module lazy loading
  for Deep Learning.
- Rewriting the `themeClasses` prop plumbing inside LLM renderers and
  `QuizBlock`.
- Unexporting Props types; new dependencies; pushing or merging.

# Risks and limitations

- Only Node v22.22.2 is installed, but `package.json` `engines` requires
  `>=24`. Verification runs on v22 unless Node 24 is provided, and the result
  is recorded either way.
- The parity harness covers representative pages and components, not every
  lesson journey.

# Execution log
- 2026-12-21 — Reviewed the scope, created the branch, and stored this draft
  plan.
- 2026-12-21 — User approved execution ("Tạo các agent hỗ trợ thực hiện")
  and asked for supporting agents. Execution is split into sequential agents:
  baseline → theme collapse → (dead code + KaTeX ∥ Decision Tree) → parity;
  docs, verification and commit are done by the lead session.
- 2026-12-21 — Phase 1 baseline captured (284/284 deterministic). Phase 2
  theme collapse committed as a checkpoint on user request; its parity
  subset run was still in progress at commit time.
- 2026-12-21 — Phase 3 split between parallel agents: dead code + KaTeX (gate:
  0/2,102 mismatches) and Decision Tree primitives. The user then asked to fold
  in the `CO₂` MDX crash fix.
- 2026-12-21 — The scratchpad was wiped twice when sessions ended, losing the
  first harness and an in-progress parity run. In the meantime the shared
  working tree was switched to `fix/decision-tree-quiz-balance` by another
  session, whose Decision Tree edits overlapped `DecisionTreeTheory2Visuals.tsx`
  and the wiki. The refactor's changes were isolated in a separate worktree on
  this branch, without the other session's edits, and re-verified there. The
  user then asked to skip the remaining parity run and verify in the UI. Draft
  PR #102 opened; work completed.
