// Numbers of lesson 4.1 and its lab. Papers: arXiv 2609.26550 (Table 12), 2610.35826v3, 2610.00831 (Table 1), 2609.37647 (Table 11).
// Runs: Qwen2.5-0.5B-Instruct, float32, the code printed on the pages of lab 4.2.

/** Percent right as a judge: kind of work, Jev 1.13, GPT-6, and the gap printed in the paper (0 for the two that only need reading, within about two points). */
export const SKILLS = [
  ['Chất lượng hội thoại', 86.1, 83.9, 0],
  ['Đúng với tài liệu kèm theo', 87.3, 88.4, 0],
  ['Kiến thức chuyên môn', 83.9, 90.9, 7.0],
  ['Code', 78.8, 91.7, 12.9],
  ['Toán', 81.8, 96.2, 14.3],
  ['Câu đố logic', 68.4, 95.9, 27.6],
] as const;

/** Jev 1.14 on 1 700 questions, original order against reversed. */
export const REVERSAL = { before: 860, after: 867, lost: 113, won: 120 };

/** banking20, mean of 11 open models: one order, then the mean over all 20 rotations. */
export const AVERAGING = [
  ['Đổi đáp án khi đảo ngược', 0.328, 0.138],
  ['Chọn đúng', 0.665, 0.737],
] as const;

/** Wrong answers among the most confident half, per 100. */
export const HALF_SURE = [
  ['Ý định khách ngân hàng', 4, 'câu sai', 'trong 100 câu chắc nhất'],
  ['Cảm xúc trong tin nhắn', 27, 'câu sai', 'trong 100 câu chắc nhất'],
] as const;

/** "Faye had 34 coloring books. If she gave away 3 of them, but then bought 48 more, how many would she have total?" (MultiArith), second question of the lab. */
export const SUM: { lines: readonly string[]; options: ReadonlyArray<readonly [string, number]>; right: string; steps: readonly string[] } = {
  lines: ['Faye có 34 quyển tô màu.', 'Faye cho đi 3 quyển, rồi mua thêm 48 quyển.', 'Giờ Faye có bao nhiêu quyển?'],
  options: [['85', 0.37], ['150', 0.21], ['79', 0.26], ['17', 0.16]],
  right: '79',
  steps: ['34 − 3 = 31', '31 + 48 = 79'],
};

/** "If you have leftover cake, where would you put it?" (CommonsenseQA, validation item 37) under the five rotations. `runs[k][i]` belongs to option i. */
export const ORDER: { question: string; options: readonly string[]; right: number; runs: ReadonlyArray<readonly number[]> } = {
  question: 'Bánh ngọt ăn còn thừa thì để ở đâu?',
  options: ['Thế khó xử', 'Tủ lạnh', 'Lò nướng', 'Tủ đầu giường', 'Tiệm bánh'],
  right: 1,
  runs: [
    [0.512, 0.331, 0.031, 0.044, 0.081],
    [0.250, 0.221, 0.080, 0.293, 0.156],
    [0.172, 0.614, 0.038, 0.072, 0.104],
    [0.170, 0.337, 0.337, 0.037, 0.119],
    [0.328, 0.194, 0.064, 0.131, 0.283],
  ],
};

/** First 30 sports items of AG News test (shuffle seed 0), same model, "What is this news about?". Right, wrong at 0.90 or more, wrong below. */
export const MISSING = [
  ['Đủ bốn mục', 30, 0, 0, 'đúng cả 30 tin'],
  ['Bỏ mục Thể thao', 0, 21, 9, '21 tin sai với 0.90 trở lên'],
  ['Bỏ Thể thao, thêm Khác', 1, 18, 11, 'chỉ 1 tin chọn Khác'],
] as const;
/** Jev 1.13 on CLINC150: share of out-of-scope requests that got the out-of-scope option. arXiv 2609.37647, section 4.1.1. */
export const OUT_OF_SCOPE = 77.6;

/** Lab 4.2: 20 MultiArith questions, 100 CommonsenseQA questions under 5 rotations. */
export const LAB = {
  /** Percent right. One order is the mean of 46, 57, 53, 48 and 46. */
  bars: [['Câu tính, chọn ngay', 45], ['Câu tính, viết từng bước', 95], ['Câu đời thường, một thứ tự', 50], ['Câu đời thường, trung bình', 57]] as ReadonlyArray<readonly [string, number]>,
  changed: 70,
};
