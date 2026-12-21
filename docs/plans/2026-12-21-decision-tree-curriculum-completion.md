---
title: "Decision Tree (2) COMP3020 completion, Regression placeholder, and Laplace Smoothing lesson"
status: done
created: 2026-12-21T20:30:00+07:00
updated: 2026-12-21T20:30:00+07:00
author: Antigravity
task: "Expand Decision Tree (2) with remaining COMP3020 ML theory, add Decision Tree for Regression (in-progress placeholder) and Decision Tree with Laplace Smoothing (published theory lesson), and keep quiz, catalog stats, and wiki synced."
---

# Goal

Complete the Decision Tree theory sequence in `fundamentals` (`decision-trees-ensembles` track) on branch `fix/decision-tree-quiz-balance` while strictly following Light-Mode-only styling and Learning Lab component reuse rules:

1. **Expand `Decision Tree (2)` (`decision-tree-2`)** from 7 slides to 11 slides to cover all remaining COMP3020 ML reference topics (`Lecture_02_Decision_Trees.pdf`, `Lecture_03_Nearest_Neighbors.pdf`, `Recitation_07_Midterm_Review.pdf`, `Exam_Mock_Midterm.pdf`, `midterm-2026-solutions.pdf`).
2. **Add two new Decision Tree theory nodes** after `decision-tree-splitting-quiz` (before `random-forests`) in `src/content/learning/fundamentals/table-of-contents.ts`:
   - `decision-tree-regression` — **Decision Tree cho Regression**: registered as an in-progress placeholder (`status: 'locked'`, `contentStatus: 'missing'`), rendering the shared localized "content in progress" state.
   - `decision-tree-laplace-smoothing` — **Decision Tree kết hợp Laplace Smoothing**: published multi-page Vietnamese theory lesson (`status: 'available'`, `contentStatus: 'published'`) with concrete numerical examples and Light-Mode visuals.
3. **Sync `decision-tree-splitting-quiz`** to cover the newly added `Decision Tree (2)` concepts while preserving strict quiz hygiene (0 correct answers as longest option, uniform `a/b/c/d` distribution).
4. **Update docs & catalog stats**: regenerate `wiki/reference/catalog-stats.md` and update `wiki/concepts/learning-lab.md` and `wiki/log.md`.

# Scope & Concrete Changes

## 1. Expand `Decision Tree (2)` (4 new slides)
Files:
- `src/content/learning/fundamentals/1.3.2-decision-tree-2.vi.mdx`
- `src/components/learning/domains/fundamentals/DecisionTreeTheory2Visuals.tsx` (reusing `decisionTreePrimitives.tsx`, Light Mode only)

New slides:
1. **`boolean-expressiveness` — Biểu diễn hàm Boolean (AND, OR, XOR) & Expressiveness**:
   - Side-by-side trees for `AND`, `OR`, `XOR` showing DT can represent any discrete function.
   - Explicitly highlights the **XOR trap** (`Recitation_07` P9): each single feature has `IG = 0` at the root, yet a depth-2 tree achieves 100% accuracy.
2. **`greedy-vs-accuracy` — ID3 Tham lam (Greedy) & Vì sao Training Accuracy kém**:
   - Why exhaustive tree search is intractable → top-down greedy induction (ID3) does **not** guarantee the smallest or globally optimal tree (**Mock Midterm P5**).
   - Lecture 02 `Wind` vs `Humidity` intuition showing why splitting by immediate training accuracy is inferior to Entropy / Information Gain.
3. **`overfitting-and-mdl` — Generalization, Nhiễu nhãn & Kiểm soát độ phức tạp**:
   - Training error vs True error, noisy training example forcing unnecessary deep splits.
   - Complexity controls: `max_depth`, max leaf nodes, Pruning, and **Minimum Description Length (MDL)**: $L(\text{Model}) + L(\text{Data} \mid \text{Model})$, plus **Validation Selection Bias** when tuning `max_depth` (**Midterm 2026 P9**).
4. **`geometry-and-traps` — Biên quyết định, Eager vs Lazy & Bẫy thi thường gặp**:
   - Axis-aligned boxes decision boundary; Eager Learning (DT) vs Lazy Learning (k-NN).
   - Noise-feature robustness (50 random noise features: ID3 still picks the informative feature via IG while Euclidean k-NN degrades — **Midterm 2026 P2**).
   - High-cardinality `Order ID` trap (**Midterm 2026 P20**), one-leaf tree = majority class, and two highly correlated features (`Recitation_07` P9).

## 2. Two New Decision Tree Nodes in `fundamentals` TOC
Files:
- `src/content/learning/fundamentals/table-of-contents.ts`
- `src/content/learning/fundamentals/1.3.1-decision-tree-laplace-smoothing.vi.mdx` (or `1.3.3-decision-tree-laplace-smoothing.vi.mdx` — non-colliding filename prefix)

Nodes added after `decision-tree-splitting-quiz` and before `random-forests`:
1. **`decision-tree-regression`** (`title: { en: 'Decision Tree for Regression', vi: 'Decision Tree cho Regression' }`):
   - `status: 'locked'`, `contentStatus: 'missing'` (in-progress placeholder, no MDX file).
2. **`decision-tree-laplace-smoothing`** (`title: { en: 'Decision Tree with Laplace Smoothing', vi: 'Decision Tree kết hợp Laplace Smoothing' }`):
   - `status: 'available'`, `contentStatus: 'published'`.
   - 4–5 concise pages following `.agents/skills/learning-lab-authoring/SKILL.md`:
     - Page 0: Vấn đề ước lượng xác suất cực đoan ($0$ hoặc $1$) tại nút lá ít mẫu (`1 Yes / 0 No` vs `100 Yes / 0 No`).
     - Page 1: Công thức Laplace Smoothing $P(c \mid \text{leaf}) = \frac{n_c + \alpha}{n + \alpha K}$ (trường hợp chuẩn $\alpha = 1$, $K = 2$ cho nhị phân).
     - Page 2: Ví dụ tính tay so sánh xác suất trước và sau làm mượt trên lá nhỏ vs lá lớn (cho thấy lá lớn hầu như không đổi, lá nhỏ được kéo về $0.5$).
     - Page 3: Tác động lên Log-Loss / Cross-Entropy, xếp hạng xác suất (AUC/Calibration) và lựa chọn tham số $\alpha$.

## 3. Sync `decision-tree-splitting-quiz`
File:
- `src/content/learning/fundamentals/1.3.1-decision-tree-splitting-quiz.vi.mdx`
- Add 4 questions covering the 4 new `Decision Tree (2)` slides (XOR trap, ID3 greedy vs optimal, Overfitting/MDL & Validation Selection Bias, 50 noise features / Order ID), bringing the quiz to **16 questions** with exact **4–4–4–4** `a/b/c/d` distribution and **0** questions where the correct option is the longest.

## 4. Verification & Docs Sync
- Run `npm run verify` (typecheck + all tests + build)
- Run `npm run check:catalog-stats` (and regenerate `wiki/reference/catalog-stats.md` if counts changed)
- Update `wiki/concepts/learning-lab.md` and `wiki/log.md`
- Verify quiz length/distribution script reports 0 violations.
