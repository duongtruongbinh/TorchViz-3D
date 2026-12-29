// The inside of head 7.10, the anchor of lesson 1.3: four weight matrices in one box, two that choose a word and two that bring its information back.
// Every number was measured on GPT-2 small at the last "Oliver" of the prompt drawn in `SentenceRow`. First three numbers of each vector.
import { DEEP_BLUE, T, TONES } from '../deep-learning/transformer/kit';
import { Mat } from './shared';

export type MatKey = 'Q' | 'K' | 'V' | 'O';

export const HEAD_710 = {
  /** Vector of the last "Oliver" on the residual stream before layer 7, what the head adds to it, and their sum. */
  before: ['−1.93', '0.23', '6.68', '…'],
  query: ['−3.07', '−2.73', '0.64', '…'],
  /** Values added up by attention, 64 numbers. */
  mixed: ['−1.76', '0.34', '0.72', '…'],
  out: ['0.25', '0.33', '−0.08', '…'],
  after: ['−1.68', '0.56', '6.60', '…'],
} as const;

export type HeadWord = { at: number; t: string; nth?: string; vec: readonly string[]; key: readonly string[]; value: readonly string[]; score: string; att: string };
/** Words of the prompt by position. `nth` tells the repeated ones apart. */
export const HEAD_WORDS = {
  3: { at: 3, t: 'Window', nth: 'lần 1', vec: ['−1.03', '0.28', '0.93'], key: ['0.05', '4.14', '−0.02'], value: ['−1.65', '0.55', '0.53'], score: '4.14', att: '0.16' },
  4: { at: 4, t: 'went', nth: 'lần 1', vec: ['−4.31', '−3.58', '1.75'], key: ['−0.01', '3.43', '−0.52'], value: ['−1.21', '0.62', '0.39'], score: '−2.49', att: '0.00' },
  9: { at: 9, t: 'Oliver', nth: 'lần 2', vec: ['−3.38', '0.10', '5.28'], key: ['−0.53', '4.31', '−2.08'], value: ['−1.64', '−0.72', '0.48'], score: '−2.83', att: '0.00' },
  10: { at: 10, t: 'Window', nth: 'lần 2', vec: ['−0.48', '−0.10', '4.59'], key: ['−0.35', '4.68', '0.53'], value: ['−1.83', '0.31', '0.80'], score: '5.74', att: '0.80' },
  11: { at: 11, t: 'went', nth: 'lần 2', vec: ['−2.74', '−4.28', '4.33'], key: ['−0.42', '3.78', '−1.03'], value: ['−1.38', '0.20', '0.51'], score: '−1.28', att: '0.00' },
  12: { at: 12, t: 'home', vec: ['3.66', '−3.57', '−1.35'], key: ['−1.35', '2.97', '−2.61'], value: ['0.45', '1.25', '0.15'], score: '−2.20', att: '0.00' },
  15: { at: 15, t: 'Oliver', nth: 'lần 3', vec: ['−1.93', '0.23', '6.68'], key: ['−1.00', '4.51', '−2.10'], value: ['−1.72', '−0.53', '0.40'], score: '−2.39', att: '0.00' },
} as const satisfies Record<number, HeadWord>;
/** The five words lesson 1.3 draws, in the order of the prompt. */
export const FIVE_WORDS: readonly HeadWord[] = [HEAD_WORDS[3], HEAD_WORDS[4], HEAD_WORDS[9], HEAD_WORDS[10], HEAD_WORDS[12]];

/** Centre of each matrix, and the size of the box. Something enters a matrix through the top edge and leaves through the bottom edge. */
export const MAT_X: Readonly<Record<MatKey, number>> = { Q: 234, K: 364, V: 536, O: 666 };
export const BOX_H = 124;

/** `on` lists the lit matrices, all of them when left out. `blank` hides what is inside. */
export const HeadBox = ({ y, on, blank }: { y: number; on?: readonly MatKey[]; blank?: boolean }) => (
  <g transform={`translate(0 ${y})`}>
    <rect x={150} y={0} width={600} height={BOX_H} rx={16} fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth={2.4} />
    {blank ? <T x={450} y={BOX_H / 2 + 12} size={34} color={DEEP_BLUE}>?</T> : (
      <g>
        <path d={`M 450 14 V ${BOX_H - 14}`} stroke="#E2E8F0" strokeWidth={1.6} />
        {(['Q', 'K', 'V', 'O'] as const).map((k, i) => (
          <g key={k} opacity={on && !on.includes(k) ? 0.25 : 1}>
            {Array.from({ length: 15 }, (_, c) => <rect key={c} x={MAT_X[k] - 53 + (c % 5) * 22} y={10 + Math.floor(c / 5) * 18} width={18} height={15} rx={3.5} fill={(c * 7 + i * 5) % 4 ? '#E3EAF2' : '#C9D5E3'} />)}
            <T x={MAT_X[k]} y={84} size={18}><Mat k={k} /></T>
          </g>
        ))}
        {([[299, 'chọn chữ để nhìn', ['Q', 'K']], [601, 'mang thông tin về', ['V', 'O']]] as const).map(([x, t, ks]) => (
          <T key={t} x={x} y={112} size={15} weight={800} color={TONES.blue.text} op={on && !on.some((k) => (ks as readonly MatKey[]).includes(k)) ? 0.25 : 1}>{t}</T>
        ))}
      </g>
    )}
  </g>
);
