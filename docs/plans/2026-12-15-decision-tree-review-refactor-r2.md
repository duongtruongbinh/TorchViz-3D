---
title: "Decision Tree curriculum expansion, R2 migration, and behavior-preserving refactor"
status: done
created: 2026-12-15T17:28:00+07:00
updated: 2026-12-21T17:55:00+07:00
author: Antigravity
task: "Expand Decision Tree (1–2) lessons and exercises, refine Deep Learning intro copy, migrate Corrado Gini portrait to Cloudflare R2, reduce dead/duplicated visual code while preserving 100% output, and compact branch docs."
supersedes:
  - docs/plans/2026-11-16-learning-code-review-and-reuse.md
---

# Goal

Finalize all changes on `feat/deep-learning-domain-edits` relative to `main` while preserving 100% of Learning Lab UI appearance, Light-Mode-only styling, and interactive behavior:

1. Publish the expanded `Decision Tree (1)` walkthrough (`decision-tree-splitting`), three standalone `exercise`-tagged practice nodes (`decision-tree-root-intuition-practice`, `decision-tree-badminton-practice`, `decision-tree-driver-practice`), the seven-slide `Decision Tree (2)` theory node (`decision-tree-2`), and the aligned eight-question quiz (`decision-tree-splitting-quiz`), alongside Deep Learning intro refinements.
2. Migrate the Corrado Gini portrait out of `public/` into the canonical Cloudflare R2 workflow (`src/assets/learning/fundamentals/dt_corrado_gini.png`) served via `LessonImage`.
3. Eliminate dead/unreachable code and duplicated SVG/table/workbench markup in `DecisionTreeVisuals.tsx` and `DecisionTreeTheory2Visuals.tsx`, reusing the shared `SvgArrowMarker` primitive from `src/components/learning/primitives/diagramPrimitives.tsx`.
4. Keep catalog tests, `wiki/concepts/learning-lab.md`, `wiki/reference/catalog-stats.md`, and `wiki/log.md` synchronized.

# Lineage

- Follows reuse and ownership rules from [Learning Lab code review and reuse](./2026-11-16-learning-code-review-and-reuse.md) and the [canonical Learning Lab wiki](../../wiki/concepts/learning-lab.md).
- Consolidates and replaces the obsolete untracked draft `2026-12-15-decision-tree-2-theory-node.md`.

# Decisions (locked)

- Keep all public `fundamentals` MDX exports (`DtParametricVsNonParametric`, `DtSimpleStructure`, `DtId3Workbench`, `DtRootIntuitionPractice`, `DtTheory2Visual`) backward-compatible and strictly Light Mode only (zero `dark:` classes or theme branching).
- Split `DtTheory2Visual` into sibling module `DecisionTreeTheory2Visuals.tsx` (re-exported from `DecisionTreeVisuals.tsx`) and wrap the canonical `SvgArrowMarker` from `src/components/learning/primitives/diagramPrimitives.tsx`.
- Extend `LessonImage` in `src/components/learning/learningMdxComponents.tsx` with optional `className`, `frameClassName`, and `captionClassName` (preserving all existing defaults) so portrait figures inside domain visuals reuse the R2 asset pipeline (`fundamentals/dt_corrado_gini.png`).
- Remove confirmed unused code (`OverfittingSimulator`, unused `DtId3Workbench` modes `'overfitting' | 'entropy-root' | 'entropy-feature' | 'ig'`, unreachable `useSharedDataset`/`DatasetSwitcher`, and 14 unread `DT_DATASETS` fields) while keeping `dataset?: DatasetId` optional (default `'badminton'`).

# Implementation outcomes

| Area | Result |
| --- | --- |
| Curriculum & TOC | Registered 4 new published `fundamentals` lessons (`decision-tree-root-intuition-practice`, `decision-tree-badminton-practice`, `decision-tree-driver-practice`, `decision-tree-2`), bringing totals to 991 nodes / 539 published / 92 `fundamentals` (7 reviewable exercises). Synced `1.3.2-decision-tree-2.vi.mdx` metadata and replaced raw `log₂` with `log cơ số 2`. |
| Deep Learning intro | Refined prose and image layout in `0.1`, `0.2`, `0.3`, and `0.5` MDX lessons plus `JournalLetter` Light-Mode card border and MDX list padding (`src/index.css`). |
| Cloudflare R2 asset | Moved `public/assets/corrado-gini.png` → `src/assets/learning/fundamentals/dt_corrado_gini.png`, deleted `public/`, synced to R2, and wired `assetPath="fundamentals/dt_corrado_gini.png"` through `LessonImage`. |
| Visual code reduction | Reduced combined Decision Tree visual code from 7,453 → 3,811 lines (-3,642 net lines, -48.9%): `DecisionTreeVisuals.tsx` (2,972 lines) + `DecisionTreeTheory2Visuals.tsx` (839 lines). Extracted `SvgLeafCountBox`, `SvgNodeBox`, `SvgBranchEdge`, `SvgArrowPath`, `IceCreamTableSvg`, `TreeKindColumn`, `FeatureSplitTreeSvg`, `TwoLevelId3TreeSvg`, `SvgMiniTable`, `InductiveBiasRow`, `FormulaOriginLayout`, and `ImpurityCurveChart`; wrapped canonical `diagramPrimitives.SvgArrowMarker`; removed all dead code and trailing-EOF whitespace. |
| Docs & catalog sync | Regenerated `wiki/reference/catalog-stats.md`, updated `wiki/concepts/learning-lab.md` and `wiki/log.md`, and compacted branch plans into this single record. |

# Out of scope

- Authoring a separate `decision-tree-2-quiz` node or changing pedagogical copy/geometry of the 74 `DtSimpleStructure` stages.
- Modifying `main` directly.

# Execution log

- **2026-12-15** — Audited `feat/deep-learning-domain-edits` baseline and stored initial refactor plan.
- **2026-12-16** — Approved and executed R2 migration, `LessonImage` optional layout props, `DecisionTreeTheory2Visuals.tsx` extraction, metadata/catalog-stats sync, and compact `DtParametricVsNonParametric` Page 1 redesign (7,453 → 6,280 lines).
- **2026-12-21** — Approved and executed Round 3 branch review & reduction: wrapped canonical `diagramPrimitives.SvgArrowMarker`, removed dead `OverfittingSimulator`/unused workbench modes/unused dataset fields, deduplicated `DtId3Workbench` and `DtSimpleStructure` (6,280 → 3,811 lines, 100% output preserved), removed obsolete untracked draft plan, compacted docs, and verified (`npm run verify`, `npm run lint`, `npm run check:r2-assets`, `npm run check:catalog-stats`, `git diff --check`).
