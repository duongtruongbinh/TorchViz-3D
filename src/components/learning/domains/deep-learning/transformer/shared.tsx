

export const DEEP_BLUE = '#205089';

export const DARK_INK = '#030509';

export const MUTED = '#64748B';

export const BORDER = '#CBD5E1';

export function ArrowMarker({ id, color }: { id: string; color: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill={color} />
    </marker>
  );
}

// Node 3 opening: Attention intuition ("The animal was tired, so it rested.")
// Shared sentence coordinates for Node 5 Slides 2–5
export const SA_SENTENCE_WORDS: ReadonlyArray<{ text: string; x: number; role?: 'animal' | 'street' | 'it' | 'tired' }> = [
  { text: '"The', x: 56 },
  { text: 'animal', x: 128, role: 'animal' },
  { text: "didn't", x: 206 },
  { text: 'cross', x: 274 },
  { text: 'the', x: 332 },
  { text: 'street', x: 394, role: 'street' },
  { text: 'because', x: 478 },
  { text: 'it', x: 546, role: 'it' },
  { text: 'was', x: 594 },
  { text: 'too', x: 642 },
  { text: 'tired."', x: 702, role: 'tired' },
];

export const SA_WORD_COLORS: ReadonlyArray<{ fill: string; stroke: string; text: string }> = [
  { fill: '#E9F4E4', stroke: '#7FB27A', text: '#3E6B43' }, // Je
  { fill: '#DCEAF7', stroke: '#6C9BCB', text: '#2F5F93' }, // suis
  { fill: '#F0ECF8', stroke: '#9C86C9', text: '#5E4B92' }, // étudiant
];

export const SA_WEIGHT = { fill: '#FBEFD5', stroke: '#D9B26A', text: '#8A6420' } as const;

export const SA_PROBLEM = '#C2410C';

export const SA_ROLE = {
  q: { name: 'Query', color: '#B7791F', fill: '#FDF3E1' },
  k: { name: 'Key', color: '#B83280', fill: '#FBE9F2' },
  v: { name: 'Value', color: '#2C7A7B', fill: '#E6F4F4' },
} as const;

export type SaRole = keyof typeof SA_ROLE;

export const SA_WORDS = ['Je', 'suis', 'étudiant'] as const;

export const SA_SUB = ['₁', '₂', '₃'] as const;

export const SA_NUM = { fontVariantNumeric: 'tabular-nums' } as const;

// Node 4 output (Token Embedding + Positional Encoding) for "Je suis étudiant"
export const SA_X: ReadonlyArray<readonly string[]> = [
  ['0.20', '0.90', '1.20', '0.60'],
  ['1.94', '1.14', '−0.99', '1.85'],
  ['0.71', '−1.32', '1.49', '1.01'],
];

// Illustrative learned projections (d = 4 → dₖ = 2), stored as the columns of W_Q, W_K, W_V
export const SA_W: Record<SaRole, ReadonlyArray<readonly string[]>> = {
  q: [['0', '1', '1', '0'], ['0', '−1', '0', '1']],
  k: [['1', '0', '1', '0'], ['0', '−1', '−1', '0']],
  v: [['1', '0', '0', '0'], ['0', '0', '1', '0']],
};

export const SA_QKV: Record<SaRole, ReadonlyArray<readonly string[]>> = {
  q: [['2.10', '−0.30'], ['0.15', '0.71'], ['0.17', '2.33']],
  k: [['1.40', '−2.10'], ['0.95', '−0.15'], ['2.20', '−0.17']],
  v: [['0.20', '1.20'], ['1.94', '−0.99'], ['0.71', '1.49']],
};

export const SA_Z: ReadonlyArray<readonly string[]> = [['0.69', '1.16'], ['1.13', '0.45'], ['1.27', '0.34']];

// ── drawing primitives ──

function saVecGeom(x: number, y: number, n: number, dir: 'row' | 'col', pitch: number) {
  const w = dir === 'row' ? n * pitch + 8 : 66;
  const h = dir === 'row' ? 42 : n * pitch + 8;
  return {
    w,
    h,
    cx: (i: number) => (dir === 'row' ? x + 4 + pitch * i + pitch / 2 : x + w / 2),
    cy: (i: number) => (dir === 'row' ? y + h / 2 : y + 4 + pitch * i + pitch / 2),
  };
}

// A vector is one soft capsule; the elements in `focus` are lifted onto white chips, the rest fade.
export function SaVec({
  x,
  y,
  values,
  word,
  dir = 'row',
  pitch,
  focus,
  strong = false,
  size = 15,
  tone,
}: {
  x: number;
  y: number;
  values: readonly string[];
  word: number;
  tone?: SaTone;
  dir?: 'row' | 'col';
  pitch?: number;
  focus?: readonly number[];
  strong?: boolean;
  size?: number;
}) {
  const c = tone ?? SA_WORD_COLORS[word];
  const p = pitch ?? (dir === 'row' ? 58 : 40);
  const g = saVecGeom(x, y, values.length, dir, p);
  const hw = dir === 'row' ? p - 8 : g.w - 12;
  const hh = dir === 'row' ? g.h - 12 : p - 8;
  return (
    <g>
      <rect x={x} y={y} width={g.w} height={g.h} rx="14" fill={c.fill} stroke={strong ? c.text : 'none'} strokeWidth={strong ? 2 : 0} />
      {values.map((v, i) => {
        const on = !focus || focus.includes(i);
        return (
          <g key={i} opacity={on ? 1 : 0.3}>
            {focus && on && <rect x={g.cx(i) - hw / 2} y={g.cy(i) - hh / 2} width={hw} height={hh} rx="9" fill="#FFFFFF" stroke={c.stroke} strokeWidth="1.6" />}
            <text x={g.cx(i)} y={g.cy(i) + size * 0.36} textAnchor="middle" fontSize={size} fontWeight="700" fill={c.text} style={SA_NUM}>
              {v}
            </text>
          </g>
        );
      })}
    </g>
  );
}

export function SaLeadText({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
      {children}
    </div>
  );
}

export function SaSlide({ lead, children }: { lead: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="my-4 w-full space-y-6">
      <SaLeadText>{lead}</SaLeadText>
      {children}
    </div>
  );
}

export const B = ({ children }: { children: React.ReactNode }) => <strong className="text-[#205089]">{children}</strong>;

// ── figures ──

// Slides 9, 27, 35, 39: one capsule per word
export function SaVecTable({ title, titleColor = DARK_INK, sym, rows, note }: { title: string; titleColor?: string; sym: string; rows: ReadonlyArray<readonly string[]>; note?: string }) {
  const n = rows[0].length;
  const capW = n * 58 + 8;
  const width = Math.max(116 + capW + 24, 360);
  const x0 = (width - capW) / 2 + 30;
  return (
    <svg viewBox={`0 0 ${width} ${note ? 262 : 232}`} className="w-full max-w-md mx-auto h-auto" role="img" aria-label={title}>
      <text x={width / 2} y="26" textAnchor="middle" fontSize="15" fontWeight="800" fill={titleColor}>{title}</text>
      {rows.map((row, i) => (
        <g key={SA_WORDS[i]}>
          <text x={x0 - 14} y={73 + i * 60} textAnchor="end" fontSize="15" fontWeight="800" fill={SA_WORD_COLORS[i].text}>{SA_WORDS[i]}</text>
          <text x={x0 - 14} y={89 + i * 60} textAnchor="end" fontSize="13" fill={MUTED}>{`${sym}${SA_SUB[i]}`}</text>
          <SaVec x={x0} y={52 + i * 60} values={row} word={i} />
        </g>
      ))}
      {note && <text x={width / 2} y="250" textAnchor="middle" fontSize="13" fill={MUTED}>{note}</text>}
    </svg>
  );
}

// Slides 10 onward: one matrix-multiplication grid, the anchor of the whole lesson. The layout is always
// "left rows × top columns = middle": row i of the left matrix with column j of the top matrix lands in
// cell (i, j), so every result is built in place.
// S = X · Xᵀ → Q = X · W_Q, K = X · W_K, V = X · W_V → S = Q · Kᵀ (÷√2, softmax) → Z = A · V
export type SaTone = { fill: string; stroke: string; text: string };

export type SaRows = ReadonlyArray<readonly string[]>;

export const SA_ATTN: SaRows = [
  ['0.28', '0.10', '0.62'],
  ['0.15', '0.40', '0.45'],
  ['0.02', '0.46', '0.52'],
];

export const SA_WEIGHT_TONE: SaTone = SA_WEIGHT;

export const saCols = (m: SaRows): SaRows => m[0].map((_, j) => m.map((r) => r[j]));

export const saSub = (base: string, sub: string, color?: string) => (
  <>
    {base}
    <tspan fontSize="11" dy="4" fill={color}>{sub}</tspan>
    <tspan dy="-4">{'\u200b'}</tspan>
  </>
);

export const MH_PE_TONE: SaTone = { fill: '#EAF1FB', stroke: '#9DB8E0', text: DEEP_BLUE };

export const ED_ORANGE: SaTone = { fill: '#FDEBD3', stroke: '#F0A04B', text: '#B45309' };

export const ED_NEUTRAL: SaTone = { fill: '#F1F5F9', stroke: '#94A3B8', text: '#334155' };

export const ED_VIOLET: SaTone = { fill: '#F0E9FB', stroke: '#8B6BC6', text: '#5B3F99' };

export const ED_BLUE: SaTone = { fill: '#EAF1FB', stroke: DEEP_BLUE, text: DEEP_BLUE };

export const edRole = (k: SaRole): SaTone => ({ fill: SA_ROLE[k].fill, stroke: SA_ROLE[k].color, text: SA_ROLE[k].color });

export function EdMarker({ id, color = '#94A3B8' }: { id: string; color?: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
      <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill={color} />
    </marker>
  );
}

export function EdWordChip({ x, y, i, w = 90 }: { x: number; y: number; i: number; w?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="30" rx="11" fill={SA_WORD_COLORS[i].fill} />
      <text x={x + w / 2} y={y + 20} textAnchor="middle" fontSize="14.5" fontWeight="800" fill={SA_WORD_COLORS[i].text}>{SA_WORDS[i]}</text>
    </g>
  );
}
