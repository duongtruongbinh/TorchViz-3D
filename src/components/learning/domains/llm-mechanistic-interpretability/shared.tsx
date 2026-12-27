// Pieces used by the figures of every chapter: the running sentence, attention arcs above or below it, small notes.
// The sentence every lesson of the course comes back to. "Oliver Window" is a made-up name.
import { Arrow, Box, DEEP_BLUE, MUTED, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';

export const SENTENCE = ['My', 'friend', 'Oliver', 'Window', 'went', 'to', 'school', '.', 'Then', 'Oliver', 'Window', 'went', 'home', '.', 'Today', 'Oliver'] as const;
export const SENTENCE_VI = 'Bạn tôi Oliver Window đi học. Rồi Oliver Window về nhà. Hôm nay Oliver';

const GAP = 4;
const width = (t: string) => t.length * 7.7 + (t.match(/[Wmw]/g)?.length ?? 0) * 3.4 + 14;

type RowProps = { y: number; tones?: Readonly<Record<number, ToneName>>; fade?: boolean; swap?: Readonly<Record<number, string>> };
type LookProps = { from: number; to: number; y: number; h: number; w: number; label?: string; tone?: ToneName; below?: boolean; plain?: boolean };

/** Token positions, token row and attention arcs of one sentence, centred on a 900-wide figure. */
export function sentenceParts(words: readonly string[]) {
  const lefts = words.map((_, i) => words.slice(0, i).reduce((x, t) => x + width(t) + GAP, 0));
  const start = (900 - lefts[lefts.length - 1] - width(words[words.length - 1])) / 2;

  /** Centre of token `i`. */
  const tokenX = (i: number): number => start + lefts[i] + width(words[i]) / 2;

  /** `swap` shows other words at some positions (a corrupted copy of the sentence) without moving anything. */
  const SentenceRow = ({ y, tones = {}, fade, swap = {} }: RowProps) => (
    <g>
      {words.map((t, i) => <Box key={i} x={start + lefts[i]} y={y} w={width(t)} h={34} rx={10} t={swap[i] ?? t} size={14} tone={tones[i] ?? 'plain'} op={fade && !tones[i] ? 0.4 : 1} />)}
    </g>
  );

  /** Arc from the reading token to the token it looks at. `plain` leaves out the arrowhead, for a reader who knows no direction of reading yet. `y` is the edge of the sentence row; `below` bends the arc downwards. */
  const Look = ({ from, to, y, h, w, label, tone = 'green', below, plain }: LookProps) => {
    const { stroke, text } = TONES[tone];
    const [a, b] = [tokenX(from), tokenX(to)];
    const s = below ? -1 : 1;
    return (
      <g>
        <path d={`M ${a} ${y} C ${a} ${y - s * h} ${b} ${y - s * h} ${b} ${y - s * (plain ? 0 : 10)}`} fill="none" stroke={stroke} strokeWidth={w} />
        {!plain && <Arrow pts={[[b, y - s * 14], [b, y - s]]} color={stroke} width={3} />}
        {label && <T x={(a + b) / 2} y={y - s * h * 0.75 + (below ? 24 : -9)} size={17} weight={800} color={text}>{label}</T>}
      </g>
    );
  };
  return { tokenX, SentenceRow, Look };
}

export const { tokenX, SentenceRow, Look } = sentenceParts(SENTENCE);

/** W with its subscript, inside an SVG text. */
export const Mat = ({ k }: { k: 'Q' | 'K' | 'V' | 'O' }) => <>W<tspan dy="0.28em" fontSize="0.72em">{k}</tspan><tspan dy="-0.2em">{'\u200B'}</tspan></>;

export const ILLUSTRATIVE = 'Số chỉ để minh họa';
export const Note = ({ x = 450, y, children }: { x?: number; y: number; children: React.ReactNode }) => <T x={x} y={y} size={14} weight={500} color={MUTED}>{children}</T>;

type RunRow = { text: string; tone?: ToneName; v?: readonly string[]; vTone?: ToneName; note?: string; out: string; outTone?: ToneName; open?: boolean };

/** Two runs of the same model on one scale. Only the vector on the stream differs; `copy` is the arrow between the two vectors. */
export function TwoRuns({ rows, copy }: { rows: readonly [RunRow, RunRow]; copy?: { tone: ToneName; label: string } }) {
  return (
    <g>
      {rows.map((r, i) => {
        const y = 34 + i * 158;
        const after = TONES[copy && i === 1 ? copy.tone : 'gray'].stroke;
        return (
          <g key={i}>
            <Box x={8} y={y} w={232} h={56} t={r.text} tone={r.tone ?? 'plain'} size={15} />
            <Arrow pts={[[246, y + 28], [366, y + 28]]} width={4} head={false} />
            <Arrow pts={[[534, y + 28], [672, y + 28]]} width={4} color={after} />
            <Vec x={362} y={y + 4} v={r.v ?? ['2', '−1', '0', '3']} pitch={42} tone={r.vTone} />
            {r.note && <T x={450} y={i ? y + 76 : y - 14} color={TONES[r.vTone ?? 'gray'].text}>{r.note}</T>}
            <Box x={680} y={y} w={212} h={56} t={r.out} tone={r.outTone ?? 'plain'} size={17} dash={r.open} />
          </g>
        );
      })}
      {copy && <Arrow pts={[[450, 90], [450, 192]]} color={TONES[copy.tone].stroke} width={4.4} />}
      {copy && <T x={470} y={146} anchor="start" size={16} color={TONES[copy.tone].text}>{copy.label}</T>}
    </g>
  );
}

/** Lines over layers 0 to 11 on a 0 to 1 scale, each named at its end or start. */
export function LayerLines({ lines, lo = 0, band }: { lo?: number; lines: ReadonlyArray<{ t: string; at: readonly [number, number]; tone: ToneName; dash?: string; v: readonly number[] }>; band?: { from: number; to: number; t: string } }) {
  const px = (l: number) => 110 + l * 62;
  const py = (v: number) => 224 - ((v - lo) / (1 - lo)) * 190;
  return (
    <g>
      {band && <rect x={px(band.from)} y={26} width={px(band.to) - px(band.from)} height={198} fill={TONES.gray.fill} />}
      {band && <T x={px((band.from + band.to) / 2)} y={16} size={14} weight={600} color={MUTED}>{band.t}</T>}
      <path d={`M 110 26 V 224 H ${px(11) + 20}`} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
      {lo < 0 && <path d={`M 110 ${py(0)} H ${px(11) + 20}`} stroke="#CBD5E1" strokeWidth={1.4} />}
      {[0, 0.5, 1].map((v) => <T key={v} x={98} y={py(v) + 5} anchor="end" weight={600} color={MUTED}>{v}</T>)}
      {Array.from({ length: 12 }, (_, l) => <T key={l} x={px(l)} y={246} weight={600} color={MUTED}>{l}</T>)}
      <T x={px(11) + 20} y={268} anchor="end" size={14} weight={600} color={MUTED}>chép trước lớp</T>
      {lines.map((c) => (
        <g key={c.t}>
          <path d={c.v.map((v, l) => `${l ? 'L' : 'M'} ${px(l)} ${py(v)}`).join(' ')} fill="none" stroke={TONES[c.tone].stroke} strokeWidth={3.4} strokeDasharray={c.dash} strokeLinejoin="round" />
          {c.v.map((v, l) => <circle key={l} cx={px(l)} cy={py(v)} r={4} fill={TONES[c.tone].stroke} />)}
          <T x={px(c.at[0])} y={py(c.at[1])} size={16} weight={800} color={TONES[c.tone].text}>{c.t}</T>
        </g>
      ))}
    </g>
  );
}

/** Text of a number with a real minus sign. */
export const num = (v: number, digits = 0): string => v.toFixed(digits).replace('-', '−');

/** A vector whose numbers each carry a name, so a reader can follow what a calculation did to it. */
export function NamedVec({ x, y, v, names, tone, pitch = 84, focus }: { x: number; y: number; v: readonly string[]; names?: readonly string[]; tone?: ToneName; pitch?: number; focus?: readonly number[] }) {
  return (
    <g>
      <Vec x={x} y={y} v={v} tone={tone} pitch={pitch} focus={focus} />
      {names?.map((t, i) => <T key={t} x={x + 4 + pitch * (i + 0.5)} y={y - 9} size={14} weight={500} color={MUTED}>{t}</T>)}
    </g>
  );
}

/** What the lesson settled and what it left open. The second column is where the next lessons start. */
export const Known = ({ rows }: { rows: ReadonlyArray<readonly [React.ReactNode, React.ReactNode]> }) => <Table size={16} head={['Đã biết', 'Chưa biết']} rows={rows} />;

/** Flat plane with axes. `u` pixels per unit, `o` the origin. */
export function Plane({ o, u, xs, ys, ticks = true }: { o: readonly [number, number]; u: number; xs: readonly [number, number]; ys: readonly [number, number]; ticks?: boolean }) {
  const ints = ([a, b]: readonly [number, number]) => Array.from({ length: Math.floor(b) - Math.ceil(a) + 1 }, (_, i) => Math.ceil(a) + i).filter((v) => v !== 0);
  return (
    <g>
      <Arrow pts={[[o[0] + xs[0] * u, o[1]], [o[0] + xs[1] * u + 18, o[1]]]} width={1.6} />
      <Arrow pts={[[o[0], o[1] - ys[0] * u], [o[0], o[1] - ys[1] * u - 18]]} width={1.6} />
      {ticks && ints(xs).map((v) => <g key={`x${v}`}><path d={`M ${o[0] + v * u} ${o[1] - 4} v 8`} stroke="#94A3B8" strokeWidth={1.4} /><T x={o[0] + v * u} y={o[1] + 21} size={13.5} weight={500} color={MUTED}>{num(v)}</T></g>)}
      {ticks && ints(ys).map((v) => <g key={`y${v}`}><path d={`M ${o[0] - 4} ${o[1] - v * u} h 8`} stroke="#94A3B8" strokeWidth={1.4} /><T x={o[0] - 10} y={o[1] - v * u + 5} size={13.5} weight={500} anchor="end" color={MUTED}>{num(v)}</T></g>)}
    </g>
  );
}

export type Dot = readonly [head: string, x: number, y: number];

/** One dot per head. Heads listed in `named` get their name and a colour. */
export function Dots({ data, px, py, named }: { data: readonly Dot[]; px: (v: number) => number; py: (v: number) => number; named: Readonly<Record<string, readonly [ToneName, number, number]>> }) {
  return (
    <g>
      {data.filter(([h]) => !named[h]).map(([h, a, b]) => <circle key={h} cx={px(a)} cy={py(b)} r={5} fill="#94A3B8" opacity={0.5} />)}
      {data.filter(([h]) => named[h]).map(([h, a, b]) => {
        const [tone, dx, dy] = named[h];
        return (
          <g key={h}>
            <circle cx={px(a)} cy={py(b)} r={7} fill={tone === 'blue' ? DEEP_BLUE : TONES[tone].stroke} />
            <T x={px(a) + dx} y={py(b) + dy} size={15} weight={800} anchor={dx < 0 ? 'end' : 'start'} color={TONES[tone].text}>{h}</T>
          </g>
        );
      })}
    </g>
  );
}

export const Hot = ({ tone = 'blue', children }: { tone?: ToneName; children: React.ReactNode }) => (
  <span className="inline-block rounded-lg px-2 py-0.5 font-extrabold" style={{ background: TONES[tone].fill, color: TONES[tone].text }}>{children}</span>
);

/** Small grey line under an HTML table. */
export const TableNote = ({ children }: { children: React.ReactNode }) => <div className="mt-4 text-center text-[#64748B]" style={{ fontSize: '15px' }}>{children}</div>;

/** Arrow from the origin `o` along `v`, `u` pixels per unit, y pointing up. `at` places the label in the same units. */
export function Ray({ o, v, u, tone, label, at, anchor = 'middle', width = 4, dash, op }: { o: readonly [number, number]; v: readonly [number, number]; u: number; tone: ToneName; label?: string; at?: readonly [number, number]; anchor?: 'start' | 'middle' | 'end'; width?: number; dash?: string; op?: number }) {
  const [lx, ly] = at ?? [v[0] * 1.12, v[1] * 1.12];
  return (
    <g opacity={op}>
      <Arrow pts={[o, [o[0] + v[0] * u, o[1] - v[1] * u]]} color={TONES[tone].stroke} width={width} dash={dash} />
      {label && <T x={o[0] + lx * u} y={o[1] - ly * u} anchor={anchor} size={17} weight={800} color={TONES[tone].text}>{label}</T>}
    </g>
  );
}
