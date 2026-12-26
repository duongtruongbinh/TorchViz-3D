// The sentence every lesson of the course comes back to. "Oliver Window" is a made-up name.
import { Box, type ToneName } from '../deep-learning/transformer/kit';

export const SENTENCE = ['My', 'friend', 'Oliver', 'Window', 'went', 'to', 'school', '.', 'Then', 'Oliver', 'Window', 'went', 'home', '.', 'Today', 'Oliver'] as const;
export const SENTENCE_VI = 'Bạn tôi Oliver Window đi học. Rồi Oliver Window về nhà. Hôm nay Oliver';

const GAP = 4;
const width = (t: string) => t.length * 7.7 + (t.match(/[Wmw]/g)?.length ?? 0) * 3.4 + 14;
const LEFTS = SENTENCE.map((_, i) => SENTENCE.slice(0, i).reduce((x, t) => x + width(t) + GAP, 0));
const START = (900 - LEFTS[LEFTS.length - 1] - width(SENTENCE[SENTENCE.length - 1])) / 2;

/** Centre of token `i` on a 900-wide figure. */
export const tokenX = (i: number): number => START + LEFTS[i] + width(SENTENCE[i]) / 2;

export function SentenceRow({ y, tones = {}, fade }: { y: number; tones?: Readonly<Record<number, ToneName>>; fade?: boolean }) {
  return (
    <g>
      {SENTENCE.map((t, i) => <Box key={i} x={START + LEFTS[i]} y={y} w={width(t)} h={34} rx={10} t={t} size={14} tone={tones[i] ?? 'plain'} op={fade && !tones[i] ? 0.4 : 1} />)}
    </g>
  );
}
