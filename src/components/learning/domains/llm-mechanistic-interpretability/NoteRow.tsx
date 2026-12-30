// Anchor figure of chapter 3: a prompt, and under each word two cells, what the word is and the word it comes after.
// The second cell is the note an earlier head writes. Nothing in this figure moves from page to page.
import { Arrow, Box, DARK_INK, DEEP_BLUE, MUTED, T, TONES, type ToneName } from '../deep-learning/transformer/kit';

/** Six words put together at random, then the third one again. Measured on GPT-2 small. */
export const CHAIN = ['river', 'green', 'phone', 'table', 'seven', 'moon', 'phone'] as const;
/** The end of the running sentence of the course. */
export const OLIVER = ['Then', 'Oliver', 'Window', 'went', 'home', '.', 'Today', 'Oliver'] as const;

export const colX = (i: number): number => 162 + i * 96;
type Marks = Readonly<Record<number, ToneName>>;

const Cell = ({ i, y, h, t, tone, w = 84, dash }: { i: number; y: number; h: number; t: string; tone?: ToneName; w?: number; dash?: boolean }) => (
  <Box x={colX(i) - w / 2} y={y} w={w} h={h} rx={9} t={t} tone={tone ?? 'plain'} dash={dash} strong={tone !== undefined && tone !== 'gray'} size={15.5} />
);

type NoteRowProps = {
  words?: readonly string[];
  /** Tones of single cells, by column. */
  prompt?: Marks; self?: Marks; note?: Marks;
  /** Columns whose note is already written. Leave out to hide both rows of cells. */
  written?: readonly number[];
  /** The word before the first column, when the prompt starts earlier. */
  first?: string;
  /** What the model predicts next. */
  next?: { t: string; p?: string };
};

export const NoteRow = ({ words = CHAIN, prompt = {}, self = {}, note = {}, written, first = '–', next }: NoteRowProps) => (
  <g>
    <T x={108} y={138} anchor="end" color={MUTED}>prompt</T>
    {words.map((t, i) => <Box key={i} x={colX(i) - 42} y={112} w={84} h={40} rx={10} t={t} tone={prompt[i] ?? 'plain'} strong={prompt[i] !== undefined && prompt[i] !== 'gray'} size={t.length > 5 ? 16 : 17} />)}
    {next && <Box x={colX(words.length) - 42} y={112} w={84} h={40} rx={10} t={next.t} tone={next.p ? 'blue' : 'plain'} strong={!!next.p} dash={!next.p} size={17} />}
    {next?.p && <T x={colX(words.length)} y={84} size={14} color={MUTED}>GPT-2 đoán</T>}
    {next?.p && <T x={colX(words.length)} y={104} size={17} weight={800} color={DEEP_BLUE}>{next.p}</T>}
    {written && (
      <g>
        <T x={108} y={189} anchor="end">đây là</T>
        <T x={108} y={266} anchor="end">đứng sau</T>
        {words.map((t, i) => {
          const done = i === 0 || written.includes(i);
          return (
            <g key={i}>
              <rect x={colX(i) - 47} y={161} width={94} height={124} rx={12} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.4} />
              <Cell i={i} y={168} h={32} t={t} tone={self[i]} />
              <Cell i={i} y={244} h={34} t={i === 0 ? first : done ? words[i - 1] : '??'} tone={note[i]} dash={!done} />
            </g>
          );
        })}
      </g>
    )}
  </g>
);

/** Where a head looks: an arc above the prompt from the word being read to the word looked at. */
export const LookArc = ({ from, to, top, label, tone = 'green', dash, width = 4 }: { from: number; to: number; top: number; label?: string; tone?: ToneName; dash?: string; width?: number }) => {
  const c = 110 - (110 - top) / 0.75;
  const [a, b] = [colX(from), colX(to)];
  return (
    <g>
      <path d={`M ${a} 110 C ${a} ${c} ${b} ${c} ${b} 100`} fill="none" stroke={TONES[tone].stroke} strokeWidth={width} strokeDasharray={dash} />
      <Arrow pts={[[b, 96], [b, 110]]} color={TONES[tone].stroke} width={width * 0.8} />
      {label && <T x={(a + b) / 2} y={top - 9} size={17} weight={800} color={TONES[tone].text}>{label}</T>}
    </g>
  );
};

/** The earlier head copies the word on the left into the note of column `i`. */
export const WriteArrow = ({ i, width = 3.4, tone = 'green' }: { i: number; width?: number; tone?: ToneName }) => (
  <Arrow pts={[[colX(i - 1) + 16, 202], [colX(i) - 16, 242]]} color={TONES[tone].stroke} width={width} />
);

/** The query of column `from` meets the key of every column up to it. `hit` is the column that matches. */
export const QueryLines = ({ from, hit }: { from: number; hit?: number }) => (
  <g>
    <path d={`M ${colX(from)} 200 V 221 H ${colX(1)}`} fill="none" stroke={TONES.amber.stroke} strokeWidth={2.4} />
    {Array.from({ length: from }, (_, k) => k + 1).map((i) => <Arrow key={i} pts={[[colX(i), 221], [colX(i), 242]]} color={i === hit ? TONES.green.stroke : TONES.amber.stroke} width={i === hit ? 5 : 2} />)}
  </g>
);

/** What the head brings back, from column `from` to the word being read. */
export const ValueLine = ({ from, to, t }: { from: number; to: number; t: string }) => (
  <g>
    <Arrow pts={[[colX(from), 201], [colX(from), 222], [colX(to) - 44, 222]]} color={TONES.teal.stroke} width={4.4} />
    <T x={(colX(from) + colX(to)) / 2} y={214} color={TONES.teal.text}>value</T>
    <Box x={colX(to) - 42} y={206} w={84} h={32} rx={9} t={t} tone="teal" strong size={15} />
  </g>
);

/** One attention level per column, under the notes. */
export const Levels = ({ v, hot }: { v: readonly string[]; hot?: number }) => (
  <g>
    <T x={108} y={319} anchor="end" color={MUTED}>mức chú ý</T>
    {v.map((t, i) => <T key={i} x={colX(i)} y={320} size={i === hot ? 20 : 16} weight={i === hot ? 800 : 500} color={i === hot ? TONES.green.text : t === '??' ? MUTED : DARK_INK}>{t}</T>)}
  </g>
);

/** Name of a row on the right, once the row has a role. */
export const RoleName = ({ row, tone, children, at = 7 }: { row: 'self' | 'note'; tone: ToneName; children: React.ReactNode; at?: number }) => <T x={colX(at) - 40} y={row === 'self' ? 189 : 266} anchor="start" size={16} weight={800} color={TONES[tone].text}>{children}</T>;

/** The four small models of lab 3.5: is there a note, can the key read it, and how often is the next token right. */
const MODELS = [
  ['2 lớp', 'lớp trước ghi', 'read', 0.92],
  ['1 lớp', 'không ai ghi', 'none', 0.15],
  ['1 lớp, đưa sẵn ghi chú', 'có sẵn', 'read', 0.88],
  ['2 lớp, cắt đường vào key', 'lớp trước ghi', 'cut', 0.09],
] as const;

export const ModelsFig = ({ rows = 4, known = 4, focus }: { rows?: number; known?: number; focus?: number }) => (
  <g>
    {([[131, 'mô hình tí hon'], [337, 'ghi chú'], [574, 'key'], [752, 'đoán đúng token kế tiếp']] as const).map(([x, t]) => <T key={t} x={x} y={18} size={15} color={MUTED}>{t}</T>)}
    {MODELS.slice(0, rows).map(([name, note, link, v], r) => {
      const y = 32 + r * 66;
      const ok = link === 'read';
      return (
        <g key={name}>
          <Box x={16} y={y} w={230} h={48} t={name} tone={r === focus ? 'blue' : 'plain'} size={16} />
          <Box x={262} y={y} w={150} h={48} t={note} tone={link === 'none' ? 'plain' : 'green'} dash={link === 'none'} size={16} />
          {link !== 'none' && <Arrow pts={[[418, y + 24], [500, y + 24]]} color={ok ? TONES.green.stroke : '#CBD5E1'} width={3.6} />}
          {link === 'cut' && <path d={`M 444 ${y + 10} L 472 ${y + 38} M 472 ${y + 10} L 444 ${y + 38}`} stroke={TONES.red.stroke} strokeWidth={4} />}
          <Box x={506} y={y} w={136} h={48} t={ok ? 'đọc được' : 'không thấy gì'} tone={ok ? 'pink' : 'plain'} dash={!ok} size={16} />
          {r < known ? (
            <g>
              <rect x={662} y={y + 8} width={v * 160} height={32} rx={8} fill={ok ? DEEP_BLUE : '#94A3B8'} opacity={0.75} />
              <T x={672 + v * 160} y={y + 31} size={19} weight={800} anchor="start" color={ok ? DEEP_BLUE : MUTED}>{v.toFixed(2)}</T>
            </g>
          ) : <Box x={662} y={y + 4} w={78} h={40} t="??" dash size={20} />}
        </g>
      );
    })}
  </g>
);
