// Numbers behind the classification lesson. Paper values are copied from the tables named here, lab values from the output printed in lab 2.2.

/** Options of the lab, AG News in Vietnamese. */
export const SECTIONS = ['Thế giới', 'Thể thao', 'Kinh doanh', 'Công nghệ'] as const;

/** Share right on the same 200 AG News items: the open LLM that only picks a letter. */
export const LLM_PICK = 79.0;
/** TF-IDF with logistic regression, mean of 5 draws of n labelled examples per class. */
export const SMALL_MODEL: ReadonlyArray<readonly [examples: number, right: number]> = [
  [1, 32.5], [3, 38.5], [5, 45.9], [10, 52.9], [20, 59.2], [50, 71.9], [100, 78.4], [200, 82.6], [500, 86.2],
];
/** Lab 2.2 side by side, percent right. */
export const LAB_RESULT: ReadonlyArray<readonly [string, number]> = [
  ['LLM viết, có dặn kỹ', 72.5],
  ['LLM chọn, không cần ví dụ', LLM_PICK],
  ['Mô hình bé, 10 ví dụ mỗi mục', 52.9],
  ['Mô hình bé, 500 ví dụ mỗi mục', 86.2],
];

/** Four AG News test items, one per section, shortened and translated. */
export const NEWS: ReadonlyArray<{ lines: readonly string[]; section: number }> = [
  { lines: ['McTeer, 36 năm ở Cục Dự trữ Liên bang Mỹ,', 'sắp về đại học Texas A&M'], section: 2 },
  { lines: ['Peru: cảnh sát làm chết ba nông dân trồng coca,', 'bộ trưởng nói là để tự vệ'], section: 0 },
  { lines: ['SpaceShipOne tiến gần giải thưởng 10 triệu đô,', 'dù phi công gặp một phen xoáy mạnh'], section: 3 },
  { lines: ['Đội bóng chày Cardinals không nao núng dù đang', 'bị dẫn, nhiều người tự đến tập thêm'], section: 1 },
];
/** The LLM writes the section: two prompts, first 40 items. Runs are tokens written, the end token included. */
export const WRITTEN = [
  { prompt: 'Chọn một mục', answer: 'This news is about Sports. It…', exact: 1, runs: 29 },
  { prompt: 'Chọn một mục, chỉ ghi tên', answer: 'Sports', exact: 40, runs: 2 },
] as const;
/** One item of the lab with the probability of each section. */
export const PICKED = { lines: ['Peru: cảnh sát làm chết ba nông dân', 'trồng coca, bộ trưởng nói là để tự vệ'], p: [1, 0, 0, 0] };
/** Right on the first 30 technology items after each edit of the list of options. */
export const ADDED: ReadonlyArray<readonly [list: string, isNew: boolean, right: number]> = [['Ba mục cũ', false, 0], ['Công nghệ', true, 8], ['Khoa học và công nghệ', true, 14]];

/** arXiv 2609.37647v2, Table 2, accuracy in percent. Same requests to all three, none trained on the task. */
export const SAME_REQUESTS = [
  { set: 'Khen hay chê phim', count: '2 loại', jev: 96.5, qwen: 96.5, gemma: 95.6 },
  { set: 'Mục của tin tức', count: '4 mục', jev: 88.5, qwen: 86.7, gemma: 86.2 },
  { set: 'Cảm xúc trong tweet', count: '6 loại', jev: 58.5, qwen: 57.1, gemma: 56.9 },
  { set: 'Ý định của khách ngân hàng', count: '77 loại', jev: 79.7, qwen: 77.4, gemma: 67.0 },
  { set: 'Ý định khi nói với trợ lý', count: '151 loại', jev: 89.5, qwen: 88.8, gemma: 68.3 },
] as const;

/** arXiv 2611.20191v1, section 4: 46 test sets of 24 papers. */
export const SWAPPED = { matches: 12, between: 17, below: 17, trainedOnLabels: 38, matchesTrained: 4 };

/** arXiv 2610.26325v2, section 5.4: training labels a DeBERTa-v3-large needs before it is clearly above Jev. No upper end: not reached with the full training set. */
export const LABELS_NEEDED: ReadonlyArray<{ set: string; classes: number; from: number; to?: number }> = [
  { set: 'Lời lẽ thù ghét', classes: 3, from: 100, to: 250 },
  { set: 'Giọng tin tài chính', classes: 3, from: 250, to: 500 },
  { set: 'Loại câu hỏi', classes: 6, from: 1000, to: 2500 },
  { set: 'Ý định, bộ HWU64', classes: 64, from: 2500, to: 5000 },
  { set: 'Ý định, bộ CLINC150', classes: 150, from: 14939 },
];

/** arXiv 2610.31422v1, Table 1, macro-F1: Jev with English label descriptions, PhoBERT trained on the task. */
export const VIETNAMESE = [
  { set: 'Phàn nàn khi mua hàng', jev: 92.9, trained: 94.4 },
  { set: 'Ý định khi hỏi bác sĩ', jev: 80.2, trained: 89.5 },
  { set: 'Sinh viên khen hay chê', jev: 73.4, trained: 82.8 },
  { set: 'Mức độ xúc phạm', jev: 59.3, trained: 64.8 },
] as const;
/** Same paper, section 5.2: mean of 12 settings, before and after the accents are removed. */
export const NO_ACCENTS = { before: 69.4, after: 59.9 };

/** arXiv 2609.37647v2, section 4.3: requests that ask one yes/no question per label. Mean P(yes) 0.209, observed share of yes 0.041. */
export const MANY_LABELS = { said: 21, real: 4 };
