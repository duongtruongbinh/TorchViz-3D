import type { LearningTableOfContents, LearningTocLessonSeed, LearningTocTrackSeed } from '../../../core/learning/types.ts';

// Lessons written so far. A lesson moves here when its MDX file lands.
const PUBLISHED = new Set<string>([
  'mi-why-look-inside',
  'mi-reading-a-sentence',
  'mi-attention-head',
  'mi-head-by-hand',
  'mi-mlp-block',
  'mi-directions',
  'mi-residual-stream',
  'mi-logits-and-credit',
  'mi-features-and-circuits',
  'mi-activations-code-lab',
  'mi-in-context-learning',
  'mi-what-heads-look-for',
  'mi-logit-lens',
  'mi-qk-ov-circuits',
  'mi-ov-circuit',
  'mi-head-composition',
  'mi-induction-circuit',
  'mi-induction-evidence',
  'mi-head-scores-code-lab',
  'mi-logit-lens-code-lab',
  'mi-qk-ov-code-lab',
  'mi-induction-circuit-code-lab',
  'mi-induction-training-code-lab',
  'mi-note-swap-code-lab',
  'mi-ablation',
  'mi-ablation-code-lab',
  'mi-activation-patching',
  'mi-head-patching',
  'mi-activation-patching-code-lab',
  'mi-ioi-circuit',
  'mi-ioi-circuit-check',
  'mi-ioi-code-lab',
  'mi-automated-circuit-discovery',
  'mi-attribution-patching',
  'mi-attribution-patching-code-lab',
  'mi-factual-recall',
  'mi-mlp-lookup',
  'mi-polysemantic-neurons',
  'mi-superposition',
  'mi-toy-model-code-lab',
  'mi-sparse-autoencoder',
  'mi-sae-evaluation',
  'mi-sae-code-lab',
  'mi-probing',
  'mi-concepts-as-directions',
  'mi-sentiment-probe-code-lab',
  'mi-steering',
  'mi-refusal-direction',
  'mi-steering-code-lab',
  'mi-danger-direction-code-lab',
  'mi-transcoders',
  'mi-attribution-graphs',
  'mi-two-step-reasoning',
  'mi-planning-rhyme',
  'mi-adding-and-telling',
  'mi-hidden-objectives',
  'mi-simple-baselines',
  'mi-open-problems',
  'mi-first-experiment',
]);

const lesson = (id: string, en: string, vi: string): LearningTocLessonSeed => ({
  id,
  title: { en, vi },
  status: 'available',
  contentStatus: PUBLISHED.has(id) ? 'published' : 'missing',
});

const chapters: LearningTocTrackSeed[] = [
  {
    id: 'mi-foundations',
    text: {
      title: { en: '1. Opening the Black Box', vi: '1. Mở hộp đen' },
      description: {
        en: 'Why we look inside a model, how each part of GPT-2 computes, and how the parts share one stream.',
        vi: 'Vì sao cần nhìn vào bên trong mô hình, từng phần của GPT-2 tính ra sao, và chúng trao đổi qua một kênh chung thế nào.',
      },
    },
    lessonIds: [
      lesson('mi-why-look-inside', 'Why Look Inside a Model', 'Vì sao cần mở mô hình'),
      lesson('mi-reading-a-sentence', 'How GPT-2 Reads a Sentence', 'GPT-2 đọc một câu như thế nào'),
      lesson('mi-attention-head', 'Inside One Attention Head', 'Bên trong một attention head'),
      lesson('mi-head-by-hand', 'Which Rule Head 7.10 Follows', 'Head 7.10 theo quy tắc nào'),
      lesson('mi-mlp-block', 'Inside the MLP Block', 'Bên trong khối MLP'),
      lesson('mi-directions', 'Reading What a Vector Holds', 'Đọc thông tin trong một vector'),
      lesson('mi-residual-stream', 'The Residual Stream Is a Shared Channel', 'Residual stream là kênh chung'),
      lesson('mi-logits-and-credit', 'From a Vector to an Answer', 'Từ vector ra câu trả lời'),
      lesson('mi-features-and-circuits', 'Features and Circuits', 'Feature và circuit'),
      lesson('mi-activations-code-lab', 'Lab: Reading GPT-2 Activations', 'Lab lấy activation từ GPT-2'),
    ],
  },
  {
    id: 'mi-attention-heads',
    text: {
      title: { en: '2. Reading Attention Heads', vi: '2. Đọc attention head' },
      description: {
        en: 'What each head looks for, what it copies, and what the model would predict after each layer.',
        vi: 'Mỗi head tìm gì, chép gì, và mô hình đoán gì sau từng lớp.',
      },
    },
    lessonIds: [
      lesson('mi-in-context-learning', 'In-Context Learning', 'In-context learning'),
      lesson('mi-what-heads-look-for', 'Each Head Looks for One Thing', 'Mỗi head tìm một thứ'),
      lesson('mi-head-scores-code-lab', 'Lab: Scoring the 144 Heads of GPT-2', 'Lab đo 144 head của GPT-2'),
      lesson('mi-logit-lens', 'Logit Lens', 'Logit lens'),
      lesson('mi-logit-lens-code-lab', 'Lab: Logit Lens', 'Lab logit lens'),
      lesson('mi-qk-ov-circuits', 'The QK Circuit: Where a Head Looks', 'QK circuit, head nhìn vào đâu'),
      lesson('mi-ov-circuit', 'The OV Circuit: What a Head Brings Back', 'OV circuit, head mang gì về'),
      lesson('mi-qk-ov-code-lab', 'Lab: Reading Heads from Weights', 'Lab đọc head từ trọng số'),
    ],
  },
  {
    id: 'mi-induction-heads',
    text: {
      title: { en: '3. Induction Heads', vi: '3. Induction head' },
      description: {
        en: 'How two heads work together to repeat a pattern, and how to prove it.',
        vi: 'Hai head phối hợp để lặp lại một mẫu ra sao, và cách chứng minh điều đó.',
      },
    },
    lessonIds: [
      lesson('mi-induction-circuit', 'How an Induction Head Works', 'Cách một induction head làm việc'),
      lesson('mi-head-composition', 'Three Ways Two Heads Compose', 'Ba cách hai head ghép với nhau'),
      lesson('mi-induction-evidence', 'How Much Induction Heads Matter', 'Induction head quan trọng tới đâu'),
      lesson('mi-induction-circuit-code-lab', 'Lab: Finding the Induction Circuit in the Weights', 'Lab tìm induction circuit trong trọng số'),
      lesson('mi-induction-training-code-lab', 'Lab: Watching an Induction Head Form', 'Lab xem induction head hình thành'),
    ],
  },
  {
    id: 'mi-causal-interventions',
    text: {
      title: { en: '4. Causal Interventions', vi: '4. Can thiệp nhân quả' },
      description: {
        en: 'Change one part of the model and measure what happens to the answer.',
        vi: 'Thay đổi một phần của mô hình rồi đo xem câu trả lời thay đổi thế nào.',
      },
    },
    lessonIds: [
      lesson('mi-ablation', 'Observation Is Not Enough', 'Quan sát chưa đủ'),
      lesson('mi-ablation-code-lab', 'Lab: Switching Heads Off', 'Lab tắt head'),
      lesson('mi-activation-patching', 'Activation Patching', 'Activation Patching'),
      lesson('mi-head-patching', 'Which Heads Carry the Name', 'Head nào mang cái họ'),
      lesson('mi-activation-patching-code-lab', 'Lab: Activation Patching', 'Lab Activation Patching'),
      lesson('mi-note-swap-code-lab', 'Lab: Editing What a Head Writes', 'Lab sửa ghi chú của head'),
      lesson('mi-ioi-circuit', 'The IOI Circuit, Finding Three Groups of Heads', 'Circuit IOI, tìm ba nhóm head'),
      lesson('mi-ioi-circuit-check', 'The IOI Circuit, Checking It', 'Circuit IOI, kiểm lại'),
      lesson('mi-ioi-code-lab', 'Lab: The IOI Circuit', 'Lab circuit IOI'),
      lesson('mi-automated-circuit-discovery', 'Automated Circuit Discovery', 'Tìm circuit tự động'),
      lesson('mi-attribution-patching', 'Estimating With Gradients', 'Ước lượng bằng gradient'),
      lesson('mi-attribution-patching-code-lab', 'Lab: Attribution Patching', 'Lab ước lượng bằng gradient'),
      lesson('mi-factual-recall', 'Causal Tracing', 'Causal Tracing'),
      lesson('mi-mlp-lookup', 'The MLP as a Lookup Table', 'MLP như một bảng tra'),
    ],
  },
  {
    id: 'mi-superposition-sae',
    text: {
      title: { en: '5. Superposition and Sparse Autoencoders', vi: '5. Superposition và Sparse Autoencoder' },
      description: {
        en: 'Why one neuron carries several meanings, and how to pull those meanings apart.',
        vi: 'Vì sao một neuron mang nhiều nghĩa, và cách tách các nghĩa đó ra.',
      },
    },
    lessonIds: [
      lesson('mi-polysemantic-neurons', 'One Neuron, Many Meanings', 'Một neuron mang nhiều nghĩa'),
      lesson('mi-superposition', 'Superposition', 'Superposition'),
      lesson('mi-toy-model-code-lab', 'Lab: A Toy Model of Superposition', 'Lab mô hình đồ chơi'),
      lesson('mi-sparse-autoencoder', 'Sparse Autoencoders', 'Sparse Autoencoder'),
      lesson('mi-sae-evaluation', 'Evaluating Sparse Autoencoders', 'Đánh giá Sparse Autoencoder'),
      lesson('mi-sae-code-lab', 'Lab: Reading GPT-2 Features', 'Lab đọc feature của GPT-2'),
    ],
  },
  {
    id: 'mi-probing-steering',
    text: {
      title: { en: '6. Probing and Steering', vi: '6. Probing và Steering' },
      description: {
        en: 'Read a concept from the activations, then add it back to change the answer.',
        vi: 'Đọc một khái niệm từ activation, rồi cộng nó vào để đổi câu trả lời.',
      },
    },
    lessonIds: [
      lesson('mi-probing', 'Probing', 'Probing'),
      lesson('mi-concepts-as-directions', 'Concepts as Directions', 'Khái niệm là một hướng'),
      lesson('mi-sentiment-probe-code-lab', 'Lab: A Sentiment Probe', 'Lab probe cảm xúc'),
      lesson('mi-steering', 'Steering', 'Steering'),
      lesson('mi-refusal-direction', 'The Refusal Direction', 'Hướng từ chối'),
      lesson('mi-steering-code-lab', 'Lab: Sentiment Steering', 'Lab steering cảm xúc'),
      lesson('mi-danger-direction-code-lab', 'Lab: Reading a Danger Direction', 'Lab đọc hướng nguy hiểm'),
    ],
  },
  {
    id: 'mi-circuit-tracing',
    text: {
      title: { en: '7. Circuit Tracing', vi: '7. Circuit tracing' },
      description: {
        en: 'Replace the hard-to-read parts of a model and trace how an answer is formed.',
        vi: 'Thay các phần khó đọc của mô hình rồi lần theo đường tạo ra câu trả lời.',
      },
    },
    lessonIds: [
      lesson('mi-transcoders', 'Transcoders', 'Transcoder'),
      lesson('mi-attribution-graphs', 'Attribution Graphs', 'Attribution graph'),
      lesson('mi-two-step-reasoning', 'Two-Step Reasoning', 'Hai bước suy luận'),
      lesson('mi-planning-rhyme', 'Choosing the Rhyme Ahead', 'Chọn vần từ trước'),
      lesson('mi-adding-and-telling', 'Adding and Telling', 'Lời kể và việc làm'),
    ],
  },
  {
    id: 'mi-applications-limits',
    text: {
      title: { en: '8. Applications and Limits', vi: '8. Ứng dụng và giới hạn' },
      description: {
        en: 'Where interpretability helps today, where simpler methods win, and what is still open.',
        vi: 'Interpretability giúp được gì hiện nay, khi nào cách đơn giản tốt hơn, và điều gì chưa có lời giải.',
      },
    },
    lessonIds: [
      lesson('mi-hidden-objectives', 'Auditing Hidden Objectives', 'Kiểm tra mục tiêu ẩn'),
      lesson('mi-simple-baselines', 'When to Use an SAE', 'Khi nào nên dùng SAE'),
      lesson('mi-open-problems', 'Open Problems', 'Những câu hỏi còn mở'),
      lesson('mi-first-experiment', 'Your First Experiment', 'Tự làm một thí nghiệm'),
    ],
  },
];

export const learningTableOfContents = {
  id: 'llm-mechanistic-interpretability',
  text: {
    title: { en: 'LLM Mechanistic Interpretability', vi: 'LLM Mechanistic Interpretability' },
    description: {
      en: 'Open a real language model, find which part does what, and test the claim by changing that part.',
      vi: 'Mở một mô hình ngôn ngữ thật, tìm xem phần nào làm việc gì, rồi kiểm chứng bằng cách thay đổi phần đó.',
    },
  },
  status: 'active',
  fallbackLocales: ['vi'],
  chapters,
  sectionKinds: ['theory', 'code'],
} satisfies LearningTableOfContents;
