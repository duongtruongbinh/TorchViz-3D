import type { LearningLocalizedText } from '../../core/learning/types.ts';

export type AuthoredQuiz = {
  kind: 'quiz';
  id: string;
  sectionRefId?: string;
  title: LearningLocalizedText;
  questions: Array<{
    id: string;
    title: LearningLocalizedText;
    prompt: LearningLocalizedText;
    mode: 'order' | 'single' | 'multi' | 'categorize';
    oneByOne?: boolean;
    hideUnsortedLabel?: boolean;
    unsortedLabel?: LearningLocalizedText;
    completeLabel?: LearningLocalizedText;
    options: Array<{
      id: string;
      label: LearningLocalizedText;
      isCorrect?: boolean;
      categoryId?: string;
    }>;
    categories?: Array<{
      id: string;
      label: LearningLocalizedText;
    }>;
    correctOrder?: string[];
    success: LearningLocalizedText;
    error: LearningLocalizedText;
  }>;
};
