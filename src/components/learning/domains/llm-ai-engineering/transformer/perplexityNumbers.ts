// Log-probability of each token given the tokens before it, measured with the released weights on 2026-12-31.
// The first token has nothing before it, so it is not scored. React-free, so the test can check every number shown.
const sum = (v: readonly number[]): number => v.reduce((a, b) => a + b, 0);

export const sentenceProbability = (logs: readonly number[]): number => Math.exp(sum(logs));
export const averageLoss = (logs: readonly number[]): number => -sum(logs) / logs.length;
export const perplexity = (logs: readonly number[]): number => Math.exp(averageLoss(logs));

/** GPT-2 (124M). */
export const THANKS = { first: 'Thank', tokens: ['you', 'very', 'much', 'for', 'your', 'help'], logs: [-3.8098, -2.7232, -0.0085, -0.7542, -1.3662, -3.0559] } as const;
export const THANKS_SHORT = { first: 'Thank', tokens: THANKS.tokens.slice(0, 3), logs: THANKS.logs.slice(0, 3) } as const;
export const THANKS_SHUFFLED = { first: 'help', tokens: ['your', 'for', 'much', 'very', 'you', 'Thank'], logs: [-6.5285, -9.0256, -7.7448, -12.0587, -9.5757, -9.5181] } as const;
export const CAPITAL_LOGS = [
  { city: 'Sydney', logs: [-9.0696, -1.8066, -6.6833, -1.836, -4.1412] },
  { city: 'Canberra', logs: [-9.0696, -1.8066, -6.6833, -1.836, -4.7934] },
] as const;

/** "thích học AI" after "Tôi", split by two different tokenizers. GPT-2 splits "Tôi" too; those tokens are left out so both score the same text. */
export const VIETNAMESE = {
  gpt2: [-9.0441, -4.3931, -5.4759, -4.6935, -4.0736, -0.987, -2.9633, -4.8364, -14.0831],
  qwen: [-13.0216, -4.5326, -8.9879],
} as const;

/** Vocabulary size of GPT-2: the perplexity of a model that gives every token the same probability. */
export const GPT2_VOCAB = 50257;
