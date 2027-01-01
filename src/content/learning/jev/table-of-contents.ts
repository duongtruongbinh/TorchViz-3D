import type { LearningTableOfContents, LearningTocLessonSeed, LearningTocTrackSeed } from '../../../core/learning/types.ts';

const lesson = (id: string, en: string, vi: string): LearningTocLessonSeed => ({
  id,
  title: { en, vi },
  status: 'available',
  contentStatus: 'published',
});

const chapters: LearningTocTrackSeed[] = [
  {
    id: 'jev-what-it-is',
    text: {
      title: { en: '1. What Jev Is', vi: '1. Jev là gì' },
      description: {
        en: 'What Jev returns, what is known about its inside, and its four kinds of question.',
        vi: 'Jev trả về gì, bên trong đã biết tới đâu, và bốn kiểu câu hỏi.',
      },
    },
    lessonIds: [
      lesson('jev-choose-without-writing', 'Choosing Without Writing', 'Chọn đáp án mà không viết chữ'),
      lesson('jev-api-churn-code-lab', 'Lab: Calling Jev on Customer Churn', 'Lab gọi API Jev, đoán khách rời đi'),
      lesson('jev-inside-and-rebuilds', 'Inside Jev and Its Rebuilds', 'Bên trong Jev và các bản làm lại'),
      lesson('jev-read-llm-code-lab', 'Lab: Reading Probabilities from an Open LLM', 'Lab đọc xác suất từ LLM mở'),
      lesson('jev-question-types', 'The Four Question Types of Jev', 'Bốn kiểu câu hỏi của Jev'),
      lesson('jev-question-types-code-lab', 'Lab: Building Choice, Noul and Score', 'Lab tự viết Choice, Noul, Score'),
    ],
  },
  {
    id: 'jev-replace-llm',
    text: {
      title: { en: '2. Where It Replaces an LLM', vi: '2. Thay LLM ở đâu' },
      description: {
        en: 'Classification and agent decisions, first with an LLM and then with one choice.',
        vi: 'Bài toán phân loại và quyết định của agent, trước dùng LLM viết, sau chỉ cần một lần chọn.',
      },
    },
    lessonIds: [
      lesson('jev-replace-classification', 'Replacing an LLM in Classification', 'Thay LLM trong bài toán phân loại'),
      lesson('jev-classification-code-lab', 'Lab: Three Ways to Classify', 'Lab ba cách phân loại'),
      lesson('jev-agent-decisions', 'Replacing an LLM in Agent Decisions', 'Thay LLM khi agent phải quyết định'),
      lesson('jev-agent-code-lab', 'Lab: Picking a Tool for an Agent', 'Lab chọn công cụ cho agent'),
    ],
  },
  {
    id: 'jev-trust',
    text: {
      title: { en: '3. How Far to Trust the Probability', vi: '3. Tin xác suất tới đâu' },
      description: {
        en: 'What 0.93 should mean, and what to do when the model is unsure.',
        vi: '0.93 nên có nghĩa gì, và làm gì khi mô hình không chắc.',
      },
    },
    lessonIds: [
      lesson('jev-calibration', 'What 0.93 Should Mean', 'Nói 0.93 thì đúng bao nhiêu'),
      lesson('jev-calibration-code-lab', 'Lab: Measuring and Fixing the Probability', 'Lab đo và chỉnh xác suất'),
      lesson('jev-accept-or-escalate', 'Accept When Confident, Escalate When Unsure', 'Chắc thì nhận, không chắc thì chuyển'),
      lesson('jev-escalate-code-lab', 'Lab: Passing Hard Questions On', 'Lab chuyển câu khó'),
    ],
  },
  {
    id: 'jev-limits',
    text: {
      title: { en: '4. Where It Fails and How to Use It', vi: '4. Khi nào không nên thay' },
      description: {
        en: 'Three ways it picks wrong, and a full system built from choices and one LLM.',
        vi: 'Ba chỗ nó chọn sai, và cả một hệ thống ráp từ các lần chọn và một LLM.',
      },
    },
    lessonIds: [
      lesson('jev-where-it-fails', 'Three Ways Jev Picks Wrong', 'Ba chỗ Jev chọn sai'),
      lesson('jev-where-it-fails-code-lab', 'Lab: Making It Pick Wrong', 'Lab làm cho nó chọn sai'),
      lesson('jev-whole-system', 'Putting the System Together', 'Ráp cả hệ thống'),
      lesson('jev-whole-system-code-lab', 'Lab: An Assistant from Start to End', 'Lab trợ lý từ đầu đến cuối'),
    ],
  },
];

export const learningTableOfContents = {
  id: 'jev',
  text: {
    title: { en: 'Jev', vi: 'Jev' },
    description: {
      en: 'A model that picks an answer without writing text: what it returns, when to trust it, and where it fails.',
      vi: 'Mô hình chọn đáp án mà không viết chữ: nó trả gì, khi nào tin được, và hỏng ở đâu.',
    },
  },
  status: 'active',
  fallbackLocales: ['vi'],
  chapters,
  sectionKinds: ['theory', 'code'],
} satisfies LearningTableOfContents;
