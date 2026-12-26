// Pieces used by the figures of every chapter: the running sentence, attention arcs above or below it, small notes.
// The sentence every lesson of the course comes back to. "Oliver Window" is a made-up name.
import { Arrow, Box, MUTED, T, TONES, type ToneName } from '../deep-learning/transformer/kit';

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

/** Arc from the reading token to the token it looks at. `y` is the edge of the sentence row; `below` bends the arc downwards. */
export function Look({ from, to, y, h, w, label, tone = 'green', below }: { from: number; to: number; y: number; h: number; w: number; label?: string; tone?: ToneName; below?: boolean }) {
  const { stroke, text } = TONES[tone];
  const [a, b] = [tokenX(from), tokenX(to)];
  const s = below ? -1 : 1;
  return (
    <g>
      <path d={`M ${a} ${y} C ${a} ${y - s * h} ${b} ${y - s * h} ${b} ${y - s * 10}`} fill="none" stroke={stroke} strokeWidth={w} />
      <Arrow pts={[[b, y - s * 14], [b, y - s]]} color={stroke} width={3} />
      {label && <T x={(a + b) / 2} y={y - s * h * 0.75 + (below ? 24 : -9)} size={17} weight={800} color={text}>{label}</T>}
    </g>
  );
}

/** W with its subscript, inside an SVG text. */
export const Mat = ({ k }: { k: 'Q' | 'K' | 'V' | 'O' }) => <>W<tspan dy="0.28em" fontSize="0.72em">{k}</tspan><tspan dy="-0.2em">{'\u200B'}</tspan></>;

export const ILLUSTRATIVE = 'Số chỉ để minh họa';
export const Note = ({ x = 450, y, children }: { x?: number; y: number; children: React.ReactNode }) => <T x={x} y={y} size={14} weight={500} color={MUTED}>{children}</T>;
