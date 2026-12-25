import { InlineMath } from '../../../learningMdxComponents';
import { Down, Fig, T } from './kit';
import {
  PosEncSumNetworksSvg,
} from './PositionalVisuals';
import {
  ArrowMarker,
  B,
  DARK_INK,
  DEEP_BLUE,
  MUTED,
  SA_ATTN,
  SA_NUM,
  SA_PROBLEM,
  SA_QKV,
  SA_ROLE,
  SA_SENTENCE_WORDS,
  SA_SUB,
  SA_W,
  SA_WEIGHT,
  SA_WEIGHT_TONE,
  SA_WORD_COLORS,
  SA_WORDS,
  SA_X,
  SA_Z,
  saCols,
  SaLeadText,
  type SaRole,
  type SaRows,
  SaSlide,
  saSub,
  type SaTone,
  SaVec,
  SaVecTable,
} from './shared';
import { ENC_HEADS, ENC_HEADS_W, ENC_X, matmul, showProducts, showRows, transpose, softmax } from './transformerNumbers';

// Node 5 Slide 1: Opening question — how does the model know "it" refers to "animal" and not "street"?
export function SaItQuestionSlide() {
  return (
    <div className="my-4 w-full space-y-8">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Trong câu bên dưới, làm sao để mô hình biết từ <strong className="text-[#205089]">"it"</strong> đang chỉ{' '}
        <strong className="text-[#205089]">"animal"</strong> mà không phải <strong className="text-[#205089]">"street"</strong>?
      </div>

      <svg viewBox="0 0 760 156" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Câu The animal didn't cross the street because it was too tired với dấu hỏi từ it trỏ về animal và street">
        {SA_SENTENCE_WORDS.map((w) => {
          const isIt = w.role === 'it';
          const focus = isIt || w.role === 'animal' || w.role === 'street';
          return (
            <text key={w.x} x={w.x} y="108" textAnchor="middle" fontSize="20" fontWeight={focus ? 800 : 500} fill={isIt ? DEEP_BLUE : DARK_INK}>{w.text}</text>
          );
        })}

        {/* Highlight underline directly under "it" */}
        <line x1="535" y1="116" x2="557" y2="116" stroke={DEEP_BLUE} strokeWidth="3" strokeLinecap="round" />

        {/* Dashed arc 1: it -> animal (?) */}
        <path
          d="M 546 82 C 546 16, 128 16, 128 80"
          fill="none"
          stroke={DEEP_BLUE}
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <circle cx="337" cy="33" r="13" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="1.6" />
        <text x="337" y="38" textAnchor="middle" fontSize="14" fontWeight="800" fill={DEEP_BLUE}>?</text>

        {/* Dashed arc 2: it -> street (?) */}
        <path
          d="M 546 82 C 546 46, 394 46, 394 80"
          fill="none"
          stroke="#94A3B8"
          strokeWidth="1.8"
          strokeDasharray="5 4"
        />
        <circle cx="470" cy="56" r="12" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
        <text x="470" y="61" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={MUTED}>?</text>
      </svg>
    </div>
  );
}

// Shared Self-Attention sentence arc SVG for Node 5 Slides 2–5
function SaSentenceArcsSvg({
  mode,
}: {
  mode: 'fan-it' | 'fan-tired' | 'assoc-below' | 'impact-both';
}) {
  const arrBlue = `tr-sa-arc-b-${mode}`;
  const animalX = 128;
  const streetX = 394;
  const itX = 546;
  const tiredX = 702;
  const arrRose = `tr-sa-arc-r-${mode}`;
  const arrRoseLight = `tr-sa-arc-rl-${mode}`;

  const targetX = mode === 'fan-tired' ? tiredX : itX;
  const loopX = mode === 'impact-both' ? targetX + 16 : targetX; // keeps the faint loop clear of the two arcs
  const showTopFan = mode !== 'assoc-below';
  const showBottomAssoc = mode === 'assoc-below' || mode === 'impact-both';
  const showSelfLoop = mode === 'fan-it' || mode === 'fan-tired' || mode === 'impact-both';

  return (
    <svg viewBox="0 0 760 218" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Sơ đồ mũi tên Self-Attention trên câu The animal didn't cross the street because it was too tired">
      <defs>
        <ArrowMarker id={arrBlue} color={DEEP_BLUE} />
        <marker id={arrRose} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
          <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill="#BE185D" />
        </marker>
        <marker id={arrRoseLight} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
          <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill="#F472B6" />
        </marker>
      </defs>

      {/* Top arcs: all words -> targetX ("it" or "tired.") */}
      {showTopFan &&
        SA_SENTENCE_WORDS.filter((w) => w.x !== targetX).map((w) => {
          const dist = Math.abs(targetX - w.x);
          const apexY = Math.max(16, 108 - dist * 0.19);
          const isAnimal = w.role === 'animal';
          const emphasizeAnimal = (mode === 'fan-it' || mode === 'impact-both') && isAnimal;
          const strokeWidth = mode === 'impact-both' && isAnimal ? 3.8 : emphasizeAnimal ? 2.8 : mode === 'fan-tired' ? 1.8 : 1.4;
          const opacity = emphasizeAnimal ? 1 : mode === 'impact-both' ? 0.22 : mode === 'fan-tired' ? 0.65 : 0.34;
          return (
            <path
              key={`fan-${mode}-${w.text}`}
              d={`M ${w.x} 118 Q ${(targetX + w.x) / 2} ${apexY} ${targetX} 118`}
              fill="none"
              stroke={DEEP_BLUE}
              strokeWidth={strokeWidth}
              opacity={opacity}
              markerEnd={`url(#${arrBlue})`}
            />
          );
        })}

      {/* Self-attention loop below target word */}
      {showSelfLoop && (
        <path
          d={`M ${loopX - 8} 150 C ${loopX - 18} 178, ${loopX + 18} 178, ${loopX + 8} 150`}
          fill="none"
          stroke={DEEP_BLUE}
          strokeWidth="1.8"
          opacity={mode === 'impact-both' ? 0.28 : 0.72}
          markerEnd={`url(#${arrBlue})`}
        />
      )}

      {/* Bottom association comparison arcs: it -> animal (strong) & it -> street (weak) */}
      {showBottomAssoc && (
        <g>
          <path d={`M ${itX - 12} 152 C ${itX - 12} 212, ${animalX + 60} 212, ${animalX + 5} 162`} fill="none" stroke="#BE185D" strokeWidth="2.8" markerEnd={`url(#${arrRose})`} />
          <path d={`M ${itX - 30} 152 C ${itX - 30} 178, ${streetX + 50} 178, ${streetX + 4} 162`} fill="none" stroke="#F472B6" strokeWidth="2" opacity="0.7" markerEnd={`url(#${arrRoseLight})`} />
        </g>
      )}

      {/* Sentence words */}
      {SA_SENTENCE_WORDS.map((w) => {
        const isFocus =
          w.role === 'animal' ||
          w.role === 'street' ||
          w.role === 'it' ||
          (mode === 'fan-tired' && w.role === 'tired');
        const isBlue =
          (w.role === 'it' && mode !== 'fan-tired') ||
          (w.role === 'tired' && mode === 'fan-tired') ||
          (w.role === 'animal' && (mode === 'fan-it' || mode === 'impact-both'));
        return (
          <text
            key={`w-${mode}-${w.text}`}
            x={w.x}
            y="140"
            textAnchor="middle"
            fontSize="20"
            fontWeight={isFocus ? '800' : '500'}
            fill={isBlue ? DEEP_BLUE : DARK_INK}
          >
            {w.text}
          </text>
        );
      })}

      {/* Underline directly under focus word */}
      {mode !== 'fan-tired' ? (
        <line x1={itX - 11} y1="147" x2={itX + 11} y2="147" stroke={DEEP_BLUE} strokeWidth="2.8" strokeLinecap="round" />
      ) : (
        <line x1={tiredX - 24} y1="147" x2={tiredX + 24} y2="147" stroke={DEEP_BLUE} strokeWidth="2.8" strokeLinecap="round" />
      )}
    </svg>
  );
}

// Node 5 Slide 2: All-to-all Self-Attention fan onto "it" + self-loop
export function AttentionIntuitionSlide() {
  return (
    <div className="my-4 w-full space-y-6">
      <SaLeadText>
        Vì vậy ta cần <strong className="text-[#205089]">Self-Attention</strong>, cơ chế tính độ tương đồng giữa{' '}
        <strong className="text-[#205089]">mỗi từ</strong> với <strong className="text-[#205089]">tất cả các từ trong câu</strong>, kể cả chính nó.
      </SaLeadText>

      <SaSentenceArcsSvg mode="fan-it" />
    </div>
  );
}

// Node 5 Slide 3: Similarities determine how the Transformer encodes each word ("tired.")
export function SaEncodeEachSlide() {
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Sau khi tính xong các <strong className="text-[#205089]">độ tương đồng</strong>, chúng được dùng để quyết định cách{' '}
        <strong className="text-[#205089]">Transformer</strong> mã hóa từng từ.
      </div>

      <SaSentenceArcsSvg mode="fan-tired" />
    </div>
  );
}

// Node 5 Slide 4: "it" is more commonly associated with "animal" than "street" in training data
export function SaAssociationSlide() {
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Ví dụ, qua rất nhiều câu đã học, từ <strong className="text-[#205089]">"it"</strong> thường gắn với{' '}
        <strong className="text-[#BE185D]">"animal"</strong> hơn là <strong className="text-[#64748B]">"street"</strong>.
      </div>

      <SaSentenceArcsSvg mode="assoc-below" />
    </div>
  );
}

// Node 5 Slide 5: Higher similarity score gives "animal" larger impact on encoding "it"
export function SaSimilarityImpactSlide() {
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Khi đó, <strong className="text-[#205089]">điểm tương đồng</strong> cao với{' '}
        <strong className="text-[#BE185D]">"animal"</strong> khiến nó có{' '}
        <strong className="text-[#205089]">ảnh hưởng lớn hơn</strong> đến cách Transformer mã hóa từ{' '}
        <strong className="text-[#205089]">"it"</strong>.
      </div>

      <SaSentenceArcsSvg mode="impact-both" />
    </div>
  );
}

// Node 5 Slide 6: same sentence as Slides 1–5; static Token Embedding gives "it" the identical vector whether it means "animal" or "street"
export function SaPolysemyMoleSlide({ uid }: { uid: string }) {
  const arr = `tr-it-ctx-${uid}`;
  const itVec = ['5.8', '9.9', '2.5', '3.7', '9.1', '…', '2.1'] as const;
  const cases: ReadonlyArray<{ last: string; cx: number; meaning: string; color: string; hi: 'animal' | 'street' }> = [
    { last: 'tired."', cx: 190, meaning: 'it → animal', color: '#BE185D', hi: 'animal' },
    { last: 'wide."', cx: 570, meaning: 'it → street', color: '#475569', hi: 'street' },
  ];

  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Token Embedding ánh xạ từng từ độc lập, chưa xét ngữ cảnh. Vì vậy từ{' '}
        <strong className="text-[#205089]">"it"</strong> dù chỉ <strong className="text-[#BE185D]">"animal"</strong> hay{' '}
        <strong className="text-[#475569]">"street"</strong> vẫn mang <strong className="text-[#030509]">đúng cùng một vector</strong>.
      </div>

      <svg viewBox="0 0 760 392" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Từ it trong hai câu The animal didn't cross the street because it was too tired và too wide đều có cùng một vector embedding">
        <defs>
          <ArrowMarker id={arr} color={DEEP_BLUE} />
        </defs>

        <line x1="380" y1="10" x2="380" y2="386" stroke="#E2E8F0" strokeWidth="1.5" />

        {cases.map((c) => {
          const itX = c.cx - 30;
          const hiFill = (role: 'animal' | 'street') => (role === c.hi ? c.color : DARK_INK);
          return (
            <g key={c.last}>
              <text x={c.cx} y="38" textAnchor="middle" fontSize="19" fontWeight="500" fill={DARK_INK}>
                <tspan opacity="0.7">"The </tspan>
                <tspan fontWeight="800" fill={hiFill('animal')}>animal</tspan>
                <tspan opacity="0.7"> didn't cross the </tspan>
                <tspan fontWeight="800" fill={hiFill('street')}>street</tspan>
              </text>
              <text x={itX - 12} y="70" textAnchor="end" fontSize="19" fontWeight="500" fill={DARK_INK} opacity="0.7">because</text>
              <text x={itX} y="70" textAnchor="middle" fontSize="19" fontWeight="800" fill={DEEP_BLUE}>it</text>
              <text x={itX + 12} y="70" textAnchor="start" fontSize="19" fontWeight="500" fill={DARK_INK} opacity="0.7">was too {c.last}</text>

              <line x1={itX} y1="80" x2={itX} y2="110" stroke={DEEP_BLUE} strokeWidth="2.2" markerEnd={`url(#${arr})`} />
              {itVec.map((v, i) => (
                <g key={i}>
                  <rect x={itX - 32} y={118 + i * 34} width="64" height="30" rx="7" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="1.6" />
                  <text x={itX} y={138 + i * 34} textAnchor="middle" fontSize="14" fontWeight="800" fill={DEEP_BLUE} fontFamily="monospace">{v}</text>
                </g>
              ))}
              <text x={itX} y="372" textAnchor="middle" fontSize="16" fontWeight="800" fill={c.color} fontFamily="monospace">{c.meaning}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ─────────────── Node 5 (part 2, slides 8+): StatQuest-style — one idea per slide ───────────────
// Anchor rule: each figure keeps fixed coordinates across its group of slides, and a page only adds or
// highlights one thing.

const SA_XX: SaRows = showRows(matmul(ENC_X, transpose(ENC_X)));

const SA_QK: SaRows = showRows(ENC_HEADS[0].raw);

const SA_QK_SCALED: SaRows = showRows(ENC_HEADS[0].scores);

// W_V and V: one colour per column (the same colour follows a column from W_V into V)
const SA_VCOL: ReadonlyArray<SaTone> = [
  { fill: '#DDF3F1', stroke: '#5BB5AE', text: '#1F7A74' },
  { fill: '#FCE7EF', stroke: '#D98BAA', text: '#9D3562' },
];

const SA_V_TONE: SaTone = { fill: SA_ROLE.v.fill, stroke: SA_ROLE.v.color, text: SA_ROLE.v.color };

type SaGridSpec = {
  label: string;
  left: { title: React.ReactNode; color: string; sym: string; rows: SaRows };
  top: { title: React.ReactNode; color: string; cols: SaRows; heads?: boolean; tone?: SaTone };
  out: SaRows;
  formula: React.ReactNode;
  prods: SaRows; // the "Je" row (i = 0) with each column j: one product per element
};

const SA_GRID: Record<'xx' | 'qk' | 'av', SaGridSpec> = {
  xx: {
    label: 'S = X · Xᵀ',
    left: { title: 'X', color: DARK_INK, sym: 'x', rows: SA_X },
    top: { title: 'Xᵀ', color: DARK_INK, cols: SA_X, heads: true },
    out: SA_XX,
    formula: 'S = X · Xᵀ',
    prods: showProducts(ENC_X[0], ENC_X),
  },
  qk: {
    label: 'S = Q · Kᵀ',
    left: { title: 'Q', color: SA_ROLE.q.color, sym: 'q', rows: SA_QKV.q },
    top: { title: 'Kᵀ', color: SA_ROLE.k.color, cols: SA_QKV.k, heads: true },
    out: SA_QK,
    formula: 'S = Q · Kᵀ',
    prods: showProducts(ENC_HEADS[0].q[0], ENC_HEADS[0].k),
  },
  av: {
    label: 'Z = A · V',
    left: { title: 'A (% chú ý)', color: SA_WEIGHT.text, sym: 'a', rows: SA_ATTN },
    top: { title: 'V', color: SA_ROLE.v.color, cols: saCols(SA_QKV.v), tone: SA_V_TONE },
    out: SA_Z,
    formula: 'Z = A · V',
    prods: showProducts(ENC_HEADS[0].attn[0], transpose(ENC_HEADS[0].v)),
  },
};

function SaGrid({
  spec,
  pair,
  shown = 0,
  focus,
  sum = false,
  filled,
  values,
  lit,
  fadeIn,
  mark,
  note,
  noteColor = SA_PROBLEM,
  formula,
  wish = false,
  roles = false,
  panel,
}: {
  spec: SaGridSpec;
  pair?: readonly [number, number];
  shown?: number;
  focus?: readonly number[];
  sum?: boolean;
  filled: number; // cells filled, row by row
  values?: SaRows; // replaces the result cells (÷√2, softmax)
  lit?: readonly number[];
  fadeIn?: boolean;
  mark?: ReadonlyArray<readonly [number, number]>;
  note?: string;
  noteColor?: string;
  formula?: React.ReactNode | true;
  wish?: boolean; // the matrix we want: cells unknown, two requirements on the right
  roles?: boolean; // border the left rows as Query and the top columns as Key
  panel?: { head: React.ReactNode; lines: ReadonlyArray<readonly [string, string]> };
}) {
  const { left, top } = spec;
  const out = values ?? spec.out;
  const L = left.rows[0].length;
  const T = top.cols[0].length;
  const C = top.cols.length;
  const lw = L * 58 + 8;
  const lx0 = 344 - lw;
  const colCx = (j: number) => 420 + j * 96;
  const colH = T * 40 + 8;
  const colTop = 212 - colH;
  const elCy = (k: number) => colTop + 24 + k * 40;
  const rowY = (i: number) => 240 + i * 60;
  const all = [0, 1, 2];
  const [pi, pj] = pair ?? [-1, -1];
  const litRows = lit ?? (pair ? [pi] : filled === 0 ? all : filled <= C ? [0] : all);
  const litCols = pair ? [pj] : all;
  const faded = fadeIn ?? (!pair && filled >= 3 * C);
  const inOp = (on: boolean) => (on ? (faded ? 0.45 : 1) : 0.3);
  const isFilled = (i: number, j: number) => i * C + j < filled;
  const prodColor = pair ? SA_WORD_COLORS[pi].text : DARK_INK;
  return (
    <svg viewBox="0 0 900 456" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label={spec.label}>
      {/* top matrix: one column each */}
      <text x="372" y={colTop + colH / 2 + 5} textAnchor="end" fontSize="15" fontWeight="800" fill={top.color} opacity={faded ? 0.45 : 1}>
        {top.title}
      </text>
      {top.cols.map((v, j) => (
        <g key={`c${j}`} opacity={inOp(litCols.includes(j))}>
          {top.heads && (
            <text x={colCx(j)} y={colTop - 12} textAnchor="middle" fontSize="14" fontWeight="800" fill={SA_WORD_COLORS[j].text}>
              {SA_WORDS[j]}
            </text>
          )}
          <SaVec x={colCx(j) - 33} y={colTop} values={v} word={j} tone={top.tone} dir="col" pitch={40} focus={j === pj ? focus : undefined} />
        </g>
      ))}

      {/* left matrix: one row per word */}
      <text x={lx0 + lw / 2} y="226" textAnchor="middle" fontSize="15" fontWeight="800" fill={left.color} opacity={faded ? 0.45 : 1}>
        {left.title}
      </text>
      {left.rows.map((v, i) => (
        <g key={`r${i}`} opacity={inOp(litRows.includes(i))}>
          <text x={lx0 - 14} y={rowY(i) + 21} textAnchor="end" fontSize="15" fontWeight="800" fill={SA_WORD_COLORS[i].text}>{SA_WORDS[i]}</text>
          <text x={lx0 - 14} y={rowY(i) + 37} textAnchor="end" fontSize="13" fill={MUTED}>{`${left.sym}${SA_SUB[i]}`}</text>
          <SaVec x={lx0} y={rowY(i)} values={v} word={i} focus={i === pi ? focus : undefined} />
        </g>
      ))}

      {/* the result, filled in place */}
      {out.map((r, i) => {
        const cellFocus = mark ? mark.filter(([a]) => a === i).map(([, b]) => b) : i === pi && sum ? [pj] : undefined;
        return (
          <g key={`s${i}`} opacity={litRows.includes(i) ? 1 : 0.3}>
            <SaVec x={368} y={rowY(i)} values={r.map((val, j) => (wish ? '?' : isFilled(i, j) ? val : ''))} word={i} pitch={96} focus={cellFocus} />
          </g>
        );
      })}
      {pair && !sum && (
        <rect x={colCx(pj) - 40} y={rowY(pi) + 6} width="80" height="30" rx="9" fill="#FFFFFF" stroke={SA_WORD_COLORS[pi].stroke} strokeWidth="1.6" strokeDasharray="4 4" />
      )}

      {/* the dot product of the current pair, level with the elements of the column */}
      {pair &&
        Array.from({ length: Math.min(shown, T) }).map((_, k) => {
          const on = !focus || focus.includes(k);
          return (
            <text key={k} x="700" y={elCy(k) + 5} fontSize="14.5" fill={MUTED} opacity={on || sum ? 1 : 0.55} style={SA_NUM}>
              {`${left.rows[pi][k]} × ${top.cols[pj][k]} = `}
              <tspan fontWeight="800" fill={prodColor}>{spec.prods[pj][k]}</tspan>
            </text>
          );
        })}
      {pair && sum && (
        <g>
          <line x1="700" y1="214" x2="880" y2="214" stroke="#CBD5E1" strokeWidth="1.4" />
          <text x="700" y="240" fontSize="14.5" fill={MUTED}>
            cộng lại ={' '}
            <tspan fontWeight="800" fontSize="16" fill={prodColor} style={SA_NUM}>{out[pi][pj]}</tspan>
          </text>
        </g>
      )}

      {panel && (
        <g>
          <text x="700" y="76" fontSize="14" fontWeight="800" fill={DARK_INK}>{panel.head}</text>
          {panel.lines.map(([a, b], k) => (
            <text key={k} x="700" y={112 + k * 36} fontSize="14.5" fill={MUTED} style={SA_NUM}>
              {a}
              <tspan fontWeight="800" fill={SA_WORD_COLORS[0].text}>{b}</tspan>
            </text>
          ))}
        </g>
      )}

      {note && <text x="690" y={rowY(1) + 27} fontSize="16" fontWeight="800" fill={noteColor}>{note}</text>}
      {formula && (
        <text x={368 + (C * 96 + 8) / 2} y="440" textAnchor="middle" fontSize="15" fontWeight="800" fill={DARK_INK}>
          {formula === true ? spec.formula : formula}
        </text>
      )}
      {roles && (
        <g>
          <rect x={lx0 - 102} y="196" width={lw + 114} height="216" rx="16" fill="none" stroke={SA_ROLE.q.color} strokeWidth="2" strokeDasharray="7 5" />
          <text x={lx0 - 92} y="220" fontSize="15" fontWeight="800" fill={SA_ROLE.q.color}>Query: đi tìm</text>
          <rect x={colCx(0) - 45} y={colTop - 34} width={(C - 1) * 96 + 90} height={colH + 44} rx="16" fill="none" stroke={SA_ROLE.k.color} strokeWidth="2" strokeDasharray="7 5" />
          <text x={colCx(0) - 55} y={colTop - 14} textAnchor="end" fontSize="15" fontWeight="800" fill={SA_ROLE.k.color}>Key: được tìm</text>
        </g>
      )}
      {wish && (
        <g fontSize="15" fontWeight="800" fill={DEEP_BLUE}>
          <text x="690" y={rowY(0) + 14}>① Đường chéo</text>
          <text x="690" y={rowY(0) + 34} fontWeight="500" fill={DARK_INK}>không bắt buộc lớn nhất</text>
          <text x="690" y={rowY(2) + 4}>② Hai chiều khác nhau</text>
          <text x="690" y={rowY(2) + 24} fontWeight="500" fill={DARK_INK}>Je → suis ≠ suis → Je</text>
        </g>
      )}
    </svg>
  );
}

// Slides after the roles slide: the S grid unfolds into two chains written in formula order.
// Query, in the rows band: X · W_Q = Q, right next to S. Key, in the band above: W_Kᵀ · Xᵀ = Kᵀ, with
// Kᵀ right above S. Then S = Q · Kᵀ is filled in place, as before.
const SA_FLOW_PRODS = {
  q: showProducts(ENC_X[0], transpose(ENC_HEADS_W[0].q)),
  k: showProducts(ENC_X[0], transpose(ENC_HEADS_W[0].k)),
};

function SaQKFlow({
  stage,
  qFilled = 6,
  kFilled = 6,
  qPair,
  kPair,
  pair,
  sum = false,
  filled = 0,
  values,
  lit,
  mark,
  note,
  formula,
  panel,
  named = false,
  focus,
  softmaxBars = false,
  fadeLeft = false,
  uid,
}: {
  stage: 'q' | 'k' | 'qk' | 'lin'; // lin = every chain, outputs still '?' (the bridge slide before Query/Key)
  qFilled?: number; // Q cells, row by row
  kFilled?: number; // Kᵀ cells, word by word
  qPair?: readonly [number, number]; // (word, column of W_Q)
  kPair?: readonly [number, number]; // (column of W_K, word)
  pair?: readonly [number, number];
  sum?: boolean;
  filled?: number;
  values?: SaRows;
  lit?: readonly number[];
  mark?: ReadonlyArray<readonly [number, number]>;
  note?: string;
  formula?: React.ReactNode;
  panel?: { head: React.ReactNode; lines: ReadonlyArray<readonly [string, string]> };
  uid: string;
  fadeLeft?: boolean; // fade X, W_Q and Q so the finished matrix stands alone
  softmaxBars?: boolean; // softmax slide: the percentages, one row per word, below the scores
  focus?: 'q' | 'k'; // spotlight one chain (Q: X·W_Q=Q, K: X·W_K=K and Kᵀ); the rest fades
  named?: boolean | 'q' | 'k'; // draw the Query / Key dashed borders and labels (only once the names are introduced)
}) {
  const spec = SA_GRID.qk;
  const out = values ?? spec.out;
  const all = [0, 1, 2];
  // Query chain, in the rows band: X · W_Q = Q, then S
  const rowY = (i: number) => 380 + i * 60;
  const rowMid = rowY(1) + 21;
  const xX = 44; // 44..284
  const wqCx = (j: number) => 374 + j * 70; // W_Q columns: 341..477, centred (x = 409) with X-transpose above
  const wqTop = rowMid - 84;
  const qX = 548; // 548..672
  const sX = 684; // 684..956, pitch 88
  const EQ_X = 528; // both '=' signs (Kᵀ chain and Q chain) share this x
  const sCx = (j: number) => sX + 48 + j * 88;
  // Kᵀ (K turned on its side) sits right above S
  const keyMid = 200;
  const kRowY = (i: number) => rowY(i) - 250; // K chain, in the band above: X · W_K = K, same shape as the Q chain
  const kMid = kRowY(1) + 21;
  const wkTop = kMid - 84;
  const ktTop = keyMid - 52; // Kᵀ columns, pitch 48
  const ktCy = (k: number) => ktTop + 28 + k * 48;
  const [pi, pj] = pair ?? [-1, -1];
  const [qi, qj] = qPair ?? [-1, -1];
  const [kk, kj] = kPair ?? [-1, -1];
  const litRows = lit ?? (pair ? [pi] : filled === 0 ? all : filled <= 3 ? [0] : all);
  const litCols = pair ? [pj] : all;
  const inQK = stage === 'qk';
  const showK = stage !== 'q';
  const isLin = stage === 'lin';
  const qFocus = focus === 'q';
  const kFocus = focus === 'k';
  const showQName = named === true || named === 'q';
  const showKName = named === true || named === 'k';
  const dimTop = (!!values && !named && !focus) || qFocus; // scale / softmax: only the score matrix matters now
  const kOn = stage === 'k' || isLin || kFocus;
  const op = (on: boolean) => (on ? 1 : 0.3);
  const xOp = fadeLeft || kFocus ? 0.2 : qFocus || stage === 'q' || isLin ? 1 : 0.35;
  const wqOp = fadeLeft || kFocus ? 0.2 : qFocus || stage === 'q' || isLin ? 1 : 0.3;
  const qRowOn = (i: number) => (stage === 'q' ? !qPair || i === qi : inQK ? litRows.includes(i) : true);
  const sRowOn = (i: number) => (inQK ? litRows.includes(i) : true);
  const ink = (i: number) => SA_WORD_COLORS[i].text;
  const opSign = (x: number, y: number, t: string, o: number) => (
    <text x={x} y={y + 6} textAnchor="middle" fontSize="20" fontWeight="700" fill="#94A3B8" opacity={o}>{t}</text>
  );
  return (
    <svg viewBox={stage === 'q' ? '-50 170 1220 420' : `-50 0 1220 ${softmaxBars ? 780 : 620}`} className="w-full max-w-5xl mx-auto h-auto" role="img" aria-label="Q = X · W_Q, K = X · W_K, rồi S = Q · Kᵀ">
      <defs>
        <marker id={`${uid}-arrB`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
          <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill={DEEP_BLUE} />
        </marker>
        <marker id={`${uid}-arrK`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
          <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill={SA_ROLE.k.color} />
        </marker>
      </defs>
      {/* ── Key chain: X · W_K = K (same shape as the Query chain), then K is turned into Kᵀ ── */}
      {showK && (
        <g>
          <g opacity={fadeLeft || qFocus ? 0.2 : kOn ? 1 : 0.35}>
            <text x={xX + 120} y={kRowY(0) - 14} textAnchor="middle" fontSize="15" fontWeight="800" fill={DARK_INK}>X</text>
            {SA_X.map((v, i) => (
              <g key={`kx${i}`} opacity={op(!kPair || i === kj)}>
                <text x={xX - 14} y={kRowY(i) + 26} textAnchor="end" fontSize="15" fontWeight="800" fill={SA_WORD_COLORS[i].text}>{SA_WORDS[i]}</text>
                <SaVec x={xX} y={kRowY(i)} values={v} word={i} />
              </g>
            ))}
          </g>
          <g opacity={fadeLeft || qFocus ? 0.2 : kOn ? 1 : 0.3}>
            {opSign(312, kMid, '·', 1)}
            <text x={(wqCx(0) + wqCx(1)) / 2} y={wkTop - 12} textAnchor="middle" fontSize="15" fontWeight="800" fill={SA_ROLE.k.color}>
              {saSub('W', 'K', SA_ROLE.k.color)}
            </text>
            {SA_W.k.map((v, k) => (
              <g key={`wk${k}`} opacity={op(!kPair || k === kk)}>
                <SaVec x={wqCx(k) - 33} y={wkTop} values={v} word={0} tone={SA_WEIGHT_TONE} dir="col" pitch={40} />
              </g>
            ))}
          </g>
          {opSign(EQ_X, kMid, '=', fadeLeft || qFocus ? 0.2 : kOn ? 1 : 0.35)}
          {SA_QKV.k.map((v, i) => (
            <g key={`k${i}`} opacity={fadeLeft || qFocus ? 0.2 : kOn ? op(!kPair || i === kj) : 0.35}>
              <SaVec x={qX} y={kRowY(i)} values={v.map((val, k) => (isLin ? '?' : i * 2 + k < kFilled ? val : ''))} word={i} focus={kPair && i === kj ? [kk] : undefined} />
            </g>
          ))}
          {inQK && (
            <g opacity={dimTop ? 0.15 : filled > 0 && !kFocus ? 0.4 : 1}>
              <path d="M 625 122 C 625 68, 740 68, 734 108" fill="none" stroke={SA_ROLE.k.color} strokeWidth="2" markerEnd={`url(#${uid}-arrK)`} />
              <text x="680" y="62" textAnchor="middle" fontSize="15" fontWeight="800" fill={SA_ROLE.k.color}>xoay</text>
            </g>
          )}
          {inQK && SA_WORDS.map((w, j) => (
            <text key={`kh${j}`} x={sCx(j)} y={ktTop - 18} textAnchor="middle" fontSize="15" fontWeight="800" fill={SA_WORD_COLORS[j].text} opacity={dimTop ? 0.2 : op(litCols.includes(j))}>
              {w}
            </text>
          ))}
          {inQK && showKName && (
            <>
          <rect x={sCx(0) - 43} y={ktTop - 8} width={2 * 88 + 86} height="120" rx="16" fill="none" stroke={SA_ROLE.k.color} strokeWidth="2" strokeDasharray="7 5" />
          <text x={sCx(1)} y={ktTop + 136} textAnchor="middle" fontSize="15" fontWeight="800" fill={SA_ROLE.k.color}>Key: Kᵀ</text>
            </>
          )}
          {inQK && SA_QKV.k.map((v, j) => (
            <g key={`kt${j}`} opacity={dimTop ? 0.2 : op(litCols.includes(j))}>
              <SaVec x={sCx(j) - 33} y={ktTop} values={v} word={j} dir="col" pitch={48} />
            </g>
          ))}
        </g>
      )}

      {/* ── Query chain: X · W_Q = Q ── */}
      <g opacity={xOp}>
        <text x={xX + 120} y={rowY(0) - 14} textAnchor="middle" fontSize="15" fontWeight="800" fill={DARK_INK}>X</text>
        {SA_X.map((v, i) => (
          <g key={`x${i}`} opacity={op(!qPair || i === qi)}>
            <SaVec x={xX} y={rowY(i)} values={v} word={i} />
          </g>
        ))}
      </g>
      {SA_WORDS.map((w, i) => (
        <text key={`lbl${i}`} x={xX - 14} y={rowY(i) + 26} textAnchor="end" fontSize="15" fontWeight="800" fill={SA_WORD_COLORS[i].text} opacity={qRowOn(i) && sRowOn(i) ? 1 : 0.3}>
          {w}
        </text>
      ))}
      <g opacity={wqOp}>
        {opSign(312, rowMid, '·', 1)}
        <text x={(wqCx(0) + wqCx(1)) / 2} y={wqTop - 12} textAnchor="middle" fontSize="15" fontWeight="800" fill={SA_ROLE.q.color}>
          {saSub('W', 'Q', SA_ROLE.q.color)}
        </text>
        {SA_W.q.map((v, j) => (
          <g key={`wq${j}`} opacity={op(!qPair || j === qj)}>
            <SaVec x={wqCx(j) - 33} y={wqTop} values={v} word={0} tone={SA_WEIGHT_TONE} dir="col" pitch={40} />
          </g>
        ))}
      </g>
      {opSign(EQ_X, rowMid, '=', fadeLeft || kFocus ? 0.2 : qFocus || stage === 'q' || isLin ? 1 : 0.35)}
      {showQName && (
        <>
      <rect x={qX - 6} y={rowY(0) - 10} width="136" height="182" rx="16" fill="none" stroke={SA_ROLE.q.color} strokeWidth="2" strokeDasharray="7 5" />
      <text x={qX + 62} y={rowY(2) + 74} textAnchor="middle" fontSize="15" fontWeight="800" fill={SA_ROLE.q.color}>Query: Q</text>
        </>
      )}
      {SA_QKV.q.map((v, i) => (
        <g key={`q${i}`} opacity={fadeLeft || kFocus ? 0.2 : qFocus ? 1 : op(qRowOn(i))}>
          <SaVec x={qX} y={rowY(i)} values={v.map((val, j) => (isLin ? '?' : i * 2 + j < qFilled ? val : ''))} word={i} focus={qPair && i === qi ? [qj] : undefined} />
        </g>
      ))}

      {/* ── S = Q · Kᵀ, filled in place ── */}
      {out.map((r, i) => {
        const cellFocus = mark ? mark.filter(([a]) => a === i).map(([, b]) => b) : i === pi && sum ? [pj] : undefined;
        return (
          <g key={`s${i}`} opacity={focus ? 0.25 : op(sRowOn(i))}>
            <SaVec x={sX} y={rowY(i)} values={r.map((val, j) => (!inQK ? '?' : i * 3 + j < filled ? val : ''))} word={i} pitch={88} focus={cellFocus} />
          </g>
        );
      })}
      {pair && !sum && (
        <rect x={sCx(pj) - 38} y={rowY(pi) + 6} width="76" height="30" rx="9" fill="#FFFFFF" stroke={SA_WORD_COLORS[pi].stroke} strokeWidth="1.6" strokeDasharray="4 4" />
      )}

      {/* hand computation of one Q cell, in the free space above X */}
      {qPair && (
        <g>
          {[0, 1, 2, 3].map((m) => (
            <text key={`qp${m}`} x="296" y={196 + m * 32} textAnchor="end" fontSize="14.5" fill={MUTED} style={SA_NUM}>
              {`${SA_X[qi][m]} × ${SA_W.q[qj][m]} = `}
              <tspan fontWeight="800" fill={ink(qi)}>{SA_FLOW_PRODS.q[qj][m]}</tspan>
            </text>
          ))}
          <line x1="126" y1="306" x2="296" y2="306" stroke="#CBD5E1" strokeWidth="1.4" />
          <text x="296" y="330" textAnchor="end" fontSize="14.5" fill={MUTED}>
            cộng lại ={' '}
            <tspan fontWeight="800" fontSize="16" fill={ink(qi)} style={SA_NUM}>{SA_QKV.q[qi][qj]}</tspan>
          </text>
        </g>
      )}

      {/* hand computation of one K cell, right of K */}
      {kPair && (
        <g>
          {[0, 1, 2, 3].map((m) => (
            <text key={`kp${m}`} x="740" y={kRowY(0) + 24 + m * 34} fontSize="14.5" fill={MUTED} style={SA_NUM}>
              {`${SA_X[kj][m]} × ${SA_W.k[kk][m]} = `}
              <tspan fontWeight="800" fill={ink(kj)}>{SA_FLOW_PRODS.k[kk][m]}</tspan>
            </text>
          ))}
          <line x1="740" y1={kRowY(0) + 144} x2="910" y2={kRowY(0) + 144} stroke="#CBD5E1" strokeWidth="1.4" />
          <text x="740" y={kRowY(0) + 166} fontSize="14.5" fill={MUTED}>
            cộng lại ={' '}
            <tspan fontWeight="800" fontSize="16" fill={ink(kj)} style={SA_NUM}>{SA_QKV.k[kj][kk]}</tspan>
          </text>
        </g>
      )}

      {/* hand computation of one S cell, right of Kᵀ, level with its elements */}
      {pair && (
        <g>
          {[0, 1].map((k) => (
            <text key={k} x="972" y={ktCy(k) + 5} fontSize="14.5" fill={MUTED} style={SA_NUM}>
              {`${SA_QKV.q[pi][k]} × ${SA_QKV.k[pj][k]} = `}
              <tspan fontWeight="800" fill={ink(pi)}>{spec.prods[pj][k]}</tspan>
            </text>
          ))}
          {sum && (
            <g>
              <line x1="972" y1={ktCy(1) + 26} x2="1150" y2={ktCy(1) + 26} stroke="#CBD5E1" strokeWidth="1.4" />
              <text x="972" y={ktCy(1) + 50} fontSize="14.5" fill={MUTED}>
                cộng lại ={' '}
                <tspan fontWeight="800" fontSize="16" fill={ink(pi)} style={SA_NUM}>{out[pi][pj]}</tspan>
              </text>
            </g>
          )}
        </g>
      )}

      {softmaxBars && (
        <g>
          <line x1={sCx(1)} y1={rowY(2) + 50} x2={sCx(1)} y2={rowY(2) + 84} stroke={DEEP_BLUE} strokeWidth="2.2" markerEnd={`url(#${uid}-arrB)`} />
          <text x={sCx(1) + 14} y={rowY(2) + 72} fontSize="15" fontWeight="800" fill={DEEP_BLUE}>softmax từng hàng</text>
          {SA_ATTN.map((r, i) => (
            <g key={`sm${i}`}>
              <text x={sX - 14} y={rowY(2) + 118 + i * 60} textAnchor="end" fontSize="15" fontWeight="800" fill={SA_WORD_COLORS[i].text}>{SA_WORDS[i]}</text>
              <SaVec x={sX} y={rowY(2) + 92 + i * 60} values={r} word={i} pitch={88} />
            </g>
          ))}
        </g>
      )}
      {panel && (
        <g>
          <text x="972" y="60" fontSize="14" fontWeight="800" fill={DARK_INK}>{panel.head}</text>
          {panel.lines.map(([a, b], k) => (
            <text key={k} x="972" y={96 + k * 36} fontSize="14.5" fill={MUTED} style={SA_NUM}>
              {a}
              <tspan fontWeight="800" fill={SA_WORD_COLORS[0].text}>{b}</tspan>
            </text>
          ))}
        </g>
      )}
      {note && <text x="972" y={rowY(1) + 27} fontSize="16" fontWeight="800" fill={DEEP_BLUE}>{note}</text>}
      <text x={stage === 'q' || stage === 'k' ? qX + 62 : sCx(1)} y={stage === 'k' ? kRowY(0) - 14 : stage === 'q' ? rowY(0) - 14 : rowY(2) + 106} textAnchor="middle" fontSize="15" fontWeight="800" fill={DARK_INK}>
        {formula ?? (inQK ? 'S = Q · Kᵀ' : stage === 'q' ? <>{'Q = X · '}{saSub('W', 'Q')}</> : <>{'K = X · '}{saSub('W', 'K')}</>)}
      </text>
    </svg>
  );
}

// Slides 43–48: Value goes on top. X · W_V = V sits in the top band, V right above Z, and A (rows) multiplies
// V (columns) downward. Only Kᵀ, Q and A stay below (faded) as the anchor.
function SaVZFlow({
  vFilled = 6,
  zFilled = 0,
  zShow = false,
  pair,
  sum = false,
}: {
  vFilled?: number; // V cells, row by row
  zFilled?: number; // Z cells, row by row
  zShow?: boolean; // show the (still empty) Z
  pair?: readonly [number, number]; // (row of A / word, column of V)
  sum?: boolean;
}) {
  const dy = -90; // the lower block (A, Z) sits right under the Value chain
  const rowY = (i: number) => 380 + i * 60;
  const vY = (i: number) => 36 + i * 60;
  const vMid = vY(1) + 21;
  const xX = 480; // X: 480..720
  const wvCx = (j: number) => 795 + j * 70; // W_V columns: 762..898
  const vX = 980; // V and Z share this x, so V's columns sit right above Z's
  const sX = 684;
  const sCx = (j: number) => sX + 48 + j * 88;
  const [pi, pj] = pair ?? [-1, -1];
  const vColX = (j: number) => vX + 6 + j * 70; // V's two columns line up with Z's two columns
  const showZ = zShow || zFilled > 0 || pair !== undefined;
  const ink = (i: number) => SA_WORD_COLORS[i].text;
  const op = (on: boolean) => (on ? 1 : 0.3);
  const lowFade = 0.4;
  const opSign = (x: number, y: number, t: string) => (
    <text x={x} y={y + 6} textAnchor="middle" fontSize="20" fontWeight="700" fill="#94A3B8">{t}</text>
  );
  return (
    <svg viewBox="0 0 1170 510" className="w-full max-w-5xl mx-auto h-auto" role="img" aria-label="V = X · W_V ở trên, rồi Z = A · V">
      {/* ── Value chain, on top: X · W_V = V ── */}
      {SA_WORDS.map((w, i) => (
        <text key={`vl${i}`} x={xX - 14} y={vY(i) + 26} textAnchor="end" fontSize="15" fontWeight="800" fill={ink(i)}>{w}</text>
      ))}
      {SA_X.map((v, i) => (
        <SaVec key={`vx${i}`} x={xX} y={vY(i)} values={v} word={i} />
      ))}
      <text x={xX + 120} y={vY(2) + 74} textAnchor="middle" fontSize="15" fontWeight="800" fill={DARK_INK}>X</text>
      {opSign(741, vMid, '·')}
      <text x={(wvCx(0) + wvCx(1)) / 2} y={vMid - 96} textAnchor="middle" fontSize="15" fontWeight="800" fill={SA_ROLE.v.color}>
        {saSub('W', 'V', SA_ROLE.v.color)}
      </text>
      {SA_W.v.map((v, j) => (
        <SaVec key={`wv${j}`} x={wvCx(j) - 33} y={vMid - 84} values={v} word={0} tone={SA_VCOL[j]} dir="col" pitch={40} />
      ))}
      {opSign(934, vMid, '=')}
      <rect x={vX - 4} y={vY(0) - 22} width="156" height="204" rx="16" fill="none" stroke={SA_ROLE.v.color} strokeWidth="2" strokeDasharray="7 5" />
      <text x={vX + 74} y={vY(2) + 92} textAnchor="middle" fontSize="15" fontWeight="800" fill={SA_ROLE.v.color}>Value: V</text>
      {[0, 1].map((j) => (
        <g key={`vv${j}`} opacity={!pair || j === pj ? 1 : 0.3}>
          <SaVec x={vColX(j)} y={vY(0) - 13} values={SA_QKV.v.map((r, i) => (i * 2 + j < vFilled ? r[j] : ''))} word={0} tone={SA_VCOL[j]} dir="col" pitch={60} focus={pair && j === pj ? [0, 1, 2] : undefined} />
        </g>
      ))}
      {!showZ && <text x="250" y={vY(1) + 27} textAnchor="middle" fontSize="15" fontWeight="800" fill={DARK_INK}>{saSub('V = X · W', 'V')}</text>}
      <line x1="40" y1="262" x2="1130" y2="262" stroke="#E2E8F0" strokeWidth="1.4" />

      {/* ── lower block: the Attention matrix A, and Z ── */}
      <g transform={`translate(0, ${dy})`}>
        {SA_ATTN.map((r, i) => (
          <g key={`a${i}`} opacity={showZ ? (pair ? op(i === pi) : 1) : lowFade}>
            <SaVec x={sX} y={rowY(i)} values={r} word={i} pitch={88} focus={pair && i === pi ? [0, 1, 2] : undefined} />
          </g>
        ))}
        {showZ && (
          <g>
            <text x={sCx(1)} y={rowY(2) + 74} textAnchor="middle" fontSize="15" fontWeight="800" fill={SA_WEIGHT.text}>A (% chú ý)</text>
            <rect x={vX - 10} y={rowY(0) - 10} width="168" height="182" rx="16" fill="none" stroke={DEEP_BLUE} strokeWidth="2" strokeDasharray="7 5" />
            <text x={vX + 74} y={rowY(2) + 74} textAnchor="middle" fontSize="15" fontWeight="800" fill={DEEP_BLUE}>Z = A · V</text>
            {SA_Z.map((r, i) => (
              <g key={`z${i}`} opacity={pair ? op(i === pi) : 1}>
                <SaVec x={vX} y={rowY(i)} values={r.map((val, j) => (i * 2 + j < zFilled ? val : ''))} word={i} pitch={70} focus={pair && sum && i === pi ? [pj] : undefined} />
              </g>
            ))}
          </g>
        )}
      </g>

      {/* hand computation of one Z cell, in the free space left of Q */}
      {pair && (
        <g>
          {[0, 1, 2].map((m) => (
            <text key={`zp${m}`} x="420" y={330 + m * 34} fontSize="14.5" fill={MUTED} style={SA_NUM}>
              {`${SA_ATTN[pi][m]} × ${SA_QKV.v[m][pj]} = `}
              <tspan fontWeight="800" fill={ink(pi)}>{SA_GRID.av.prods[pj][m]}</tspan>
            </text>
          ))}
          {sum && (
            <g>
              <line x1="420" y1="418" x2="600" y2="418" stroke="#CBD5E1" strokeWidth="1.4" />
              <text x="420" y="442" fontSize="14.5" fill={MUTED}>
                cộng lại ={' '}
                <tspan fontWeight="800" fontSize="16" fill={ink(pi)} style={SA_NUM}>{SA_Z[pi][pj]}</tspan>
              </text>
            </g>
          )}
        </g>
      )}
    </svg>
  );
}

// Slide 51: the whole flow from the start — words → Token Embedding → X → Self-Attention → Z
function SaCompareSvg() {
  const rowY = (i: number) => 86 + i * 60;
  const wX = 70; // word chips
  const xX = 330; // X: 330..570
  const zX = 830; // Z: 830..962
  const arrow = (x1: number, x2: number, label: string, sub?: string) => (
    <g>
      <line x1={x1} y1={rowY(1) + 21} x2={x2 - 12} y2={rowY(1) + 21} stroke={DEEP_BLUE} strokeWidth="2.4" />
      <path d={`M ${x2} ${rowY(1) + 21} l -12 -6 v 12 z`} fill={DEEP_BLUE} />
      <text x={(x1 + x2) / 2} y={rowY(1) + 2} textAnchor="middle" fontSize="13.5" fontWeight="800" fill={DEEP_BLUE}>{label}</text>
      {sub && <text x={(x1 + x2) / 2} y={rowY(1) + 44} textAnchor="middle" fontSize="14" fill={MUTED}>{sub}</text>}
    </g>
  );
  return (
    <svg viewBox="0 0 1170 430" className="w-full max-w-5xl mx-auto h-auto" role="img" aria-label="Từ câu, qua Token Embedding ra X, qua Self-Attention ra Z">
      <text x={wX + 55} y="40" textAnchor="middle" fontSize="16" fontWeight="800" fill={DARK_INK}>Câu</text>
      {SA_WORDS.map((w, i) => (
        <g key={`w${i}`}>
          <rect x={wX} y={rowY(i)} width="110" height="42" rx="14" fill={SA_WORD_COLORS[i].fill} />
          <text x={wX + 55} y={rowY(i) + 27} textAnchor="middle" fontSize="16" fontWeight="800" fill={SA_WORD_COLORS[i].text}>{w}</text>
        </g>
      ))}
      {arrow(196, 312, 'Token Embedding', '+ vị trí')}
      <text x={xX + 120} y="40" textAnchor="middle" fontSize="16" fontWeight="800" fill={DARK_INK}>X</text>
      {SA_X.map((v, i) => (
        <SaVec key={`x${i}`} x={xX} y={rowY(i)} values={v} word={i} />
      ))}
      {arrow(594, 812, 'Self-Attention', 'Q, K, V')}
      <text x={zX + 66} y="40" textAnchor="middle" fontSize="16" fontWeight="800" fill={DARK_INK}>Z</text>
      <rect x={zX - 10} y={rowY(0) - 10} width="148" height="182" rx="16" fill="none" stroke={DEEP_BLUE} strokeWidth="2" strokeDasharray="7 5" />
      {SA_Z.map((r, i) => (
        <SaVec key={`z${i}`} x={zX} y={rowY(i)} values={r} word={i} pitch={62} />
      ))}
      <text x={xX + 120} y="298" textAnchor="middle" fontSize="14.5" fontWeight="800" fill={DARK_INK}>mỗi từ đứng một mình</text>
      <text x={xX + 120} y="320" textAnchor="middle" fontSize="13.5" fill={MUTED}>chỉ gồm nghĩa của từ và vị trí</text>
      <text x={zX + 66} y="298" textAnchor="middle" fontSize="14.5" fontWeight="800" fill={DARK_INK}>mỗi từ đã trộn cả câu</text>
      <text x={zX + 66} y="324" textAnchor="middle" fontSize="14.5" fontWeight="800" style={SA_NUM}>
        <tspan fill={SA_WORD_COLORS[0].text}>0.28</tspan>
        <tspan fill={MUTED}> × V(</tspan>
        <tspan fill={SA_WORD_COLORS[0].text}>Je</tspan>
        <tspan fill={MUTED}>) + </tspan>
        <tspan fill={SA_WORD_COLORS[1].text}>0.10</tspan>
        <tspan fill={MUTED}> × V(</tspan>
        <tspan fill={SA_WORD_COLORS[1].text}>suis</tspan>
        <tspan fill={MUTED}>)</tspan>
      </text>
      <text x={zX + 66} y="348" textAnchor="middle" fontSize="14.5" fontWeight="800" style={SA_NUM}>
        <tspan fill={MUTED}>+ </tspan>
        <tspan fill={SA_WORD_COLORS[2].text}>0.62</tspan>
        <tspan fill={MUTED}> × V(</tspan>
        <tspan fill={SA_WORD_COLORS[2].text}>étudiant</tspan>
        <tspan fill={MUTED}>) = z của "Je"</tspan>
      </text>
    </svg>
  );
}

// Slide 18: a word does not need to look at itself — same sentence and style as the one-way slide
function SaSelfSkipSvg({ uid }: { uid: string }) {
  const arrB = `tr-sa-ss-b-${uid}`;
  const arrG = `tr-sa-ss-g-${uid}`;
  return (
    <svg viewBox="0 0 760 250" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="it cần tìm animal để có thêm thông tin, nhưng không cần tìm chính it">
      <defs>
        <ArrowMarker id={arrB} color={DEEP_BLUE} />
        <ArrowMarker id={arrG} color="#94A3B8" />
      </defs>
      <path d="M 546 108 Q 337 10 132 106" fill="none" stroke={DEEP_BLUE} strokeWidth="2.6" markerEnd={`url(#${arrB})`} />
      <text x="337" y="46" textAnchor="middle" fontSize="15" fontWeight="800" fill={DEEP_BLUE}>"it" tìm "animal": có thông tin mới</text>
      {SA_SENTENCE_WORDS.map((w) => (
        <text
          key={w.x}
          x={w.x}
          y="134"
          textAnchor="middle"
          fontSize="20"
          fontWeight={w.role === 'it' || w.role === 'animal' ? 800 : 500}
          fill={w.role === 'it' ? DEEP_BLUE : w.role === 'animal' ? '#BE185D' : DARK_INK}
          opacity={w.role === 'it' || w.role === 'animal' ? 1 : 0.6}
        >
          {w.text}
        </text>
      ))}
      <path d="M 534 154 C 500 214, 596 214, 558 158" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 6" markerEnd={`url(#${arrG})`} />
      <text x="546" y="200" textAnchor="middle" fontSize="20" fontWeight="800" fill={SA_PROBLEM}>✕</text>
      <text x="546" y="232" textAnchor="middle" fontSize="14" fill={MUTED}>"it" không cần tìm chính "it"</text>
    </svg>
  );
}

// Slide 20: relations are one-way (same sentence as Slides 1–6)
function SaOneWaySvg({ uid }: { uid: string }) {
  const arrB = `tr-sa-ow-b-${uid}`;
  const arrG = `tr-sa-ow-g-${uid}`;
  return (
    <svg viewBox="0 0 760 250" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="it cần tìm animal, nhưng animal không cần tìm it">
      <defs>
        <ArrowMarker id={arrB} color={DEEP_BLUE} />
        <ArrowMarker id={arrG} color="#94A3B8" />
      </defs>
      <path d="M 546 108 Q 337 10 132 106" fill="none" stroke={DEEP_BLUE} strokeWidth="2.6" markerEnd={`url(#${arrB})`} />
      <text x="337" y="46" textAnchor="middle" fontSize="15" fontWeight="800" fill={DEEP_BLUE}>"it" cần tìm "animal"</text>
      {SA_SENTENCE_WORDS.map((w) => (
        <text
          key={w.x}
          x={w.x}
          y="134"
          textAnchor="middle"
          fontSize="20"
          fontWeight={w.role === 'it' || w.role === 'animal' ? 800 : 500}
          fill={w.role === 'it' ? DEEP_BLUE : w.role === 'animal' ? '#BE185D' : DARK_INK}
          opacity={w.role === 'it' || w.role === 'animal' ? 1 : 0.6}
        >
          {w.text}
        </text>
      ))}
      <path d="M 128 156 Q 337 252 542 158" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 6" markerEnd={`url(#${arrG})`} />
      <text x="337" y="206" textAnchor="middle" fontSize="20" fontWeight="800" fill={SA_PROBLEM}>✕</text>
      <text x="337" y="236" textAnchor="middle" fontSize="14" fill={MUTED}>"animal" không cần tìm "it"</text>
    </svg>
  );
}

// Slides 21 and 34: search analogy (Value part appears on Slide 34)
function SaSearchClean({ uid, showValue = false, labels = true, cards: showCards = true }: { uid: string; showValue?: boolean; labels?: boolean; cards?: boolean }) {
  const arr = `tr-sa-srch-${uid}`;
  const cards = [
    { title: 'Transformer từ A–Z', pct: '60%' },
    { title: 'Cách nấu phở bò', pct: '5%' },
    { title: 'Attention là gì?', pct: '35%' },
  ];
  const cy = [58, 136, 214] as const;
  const chip = (x: number, y: number, role: SaRole, w: number) => (
    <g>
      <rect x={x} y={y} width={w} height="24" rx="12" fill={SA_ROLE[role].fill} />
      <text x={x + w / 2} y={y + 16.5} textAnchor="middle" fontSize="12.5" fontWeight="800" fill={SA_ROLE[role].color}>{SA_ROLE[role].name}</text>
    </g>
  );
  return (
    <svg viewBox={showCards ? '0 0 780 270' : '-60 100 356 90'} className={`w-full mx-auto h-auto ${showCards ? 'max-w-4xl' : 'max-w-md'}`} role="img" aria-label="Ví dụ tìm kiếm video: Query, Key và Value">
      <defs>
        <ArrowMarker id={arr} color="#94A3B8" />
      </defs>
      {labels && chip(20, 98, 'q', 70)}
      <rect x="20" y="122" width="196" height="42" rx="21" fill="#FFFFFF" stroke={SA_ROLE.q.color} strokeWidth="1.8" />
      <text x="40" y="148" fontSize="14.5" fontWeight="600" fill={DARK_INK}>học Transformer</text>
      <circle cx="192" cy="140" r="6" fill="none" stroke={MUTED} strokeWidth="1.8" />
      <line x1="196.5" y1="144.5" x2="202" y2="150" stroke={MUTED} strokeWidth="1.8" strokeLinecap="round" />

      {(showCards ? cards : []).map((c, i) => (
        <g key={c.title}>
          <line x1="220" y1="143" x2="276" y2={cy[i]} stroke="#CBD5E1" strokeWidth="1.5" markerEnd={`url(#${arr})`} />
          <rect x="282" y={cy[i] - 26} width="232" height="52" rx="14" fill="#F8FAFC" />
          {labels && chip(294, cy[i] - 12, 'k', 44)}
          <text x={labels ? 348 : 300} y={cy[i] + 5} fontSize="14" fontWeight="600" fill={DARK_INK}>{c.title}</text>
          <rect x="526" y={cy[i] - 16} width="56" height="32" rx="12" fill={SA_WEIGHT.fill} />
          <text x="554" y={cy[i] + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={SA_WEIGHT.text}>{c.pct}</text>
          {showValue && (
            <g>
              <text x="596" y={cy[i] + 5} textAnchor="middle" fontSize="15" fill={MUTED}>×</text>
              {chip(608, cy[i] - 12, 'v', 58)}
              <line x1="668" y1={cy[i]} x2="684" y2="136" stroke="#CBD5E1" strokeWidth="1.5" markerEnd={`url(#${arr})`} />
            </g>
          )}
        </g>
      ))}
      {showCards && <text x="398" y="18" textAnchor="middle" fontSize="12.5" fill={MUTED}>tiêu đề từng video</text>}
      {showCards && <text x="554" y="18" textAnchor="middle" fontSize="12.5" fill={MUTED}>mức khớp</text>}
      {showValue && (
        <g>
          <text x="637" y="18" textAnchor="middle" fontSize="12.5" fill={MUTED}>nội dung</text>
          <rect x="690" y="104" width="84" height="64" rx="14" fill="#F1F5F9" />
          <text x="732" y="131" textAnchor="middle" fontSize="13" fontWeight="800" fill={DEEP_BLUE}>Kết quả</text>
          <text x="732" y="150" textAnchor="middle" fontSize="11.5" fill={DARK_INK}>trộn nội dung</text>
        </g>
      )}
    </svg>
  );
}

// Slide 40: shapes of the whole computation
function SaShapes({ uid }: { uid: string }) {
  const arr = `tr-sa-shp-${uid}`;
  const block = (x: number, cols: number, rows: number, fill: string, color: string, name: string, dims: string) => {
    const w = cols * 20;
    const h = rows * 20;
    const top = 60 - h / 2;
    return (
      <g>
        <rect x={x} y={top} width={w} height={h} rx="10" fill={fill} />
        <text x={x + w / 2} y={top + h / 2 + 5} textAnchor="middle" fontSize="15" fontWeight="800" fill={color}>{name}</text>
        <text x={x + w / 2} y={top + h + 18} textAnchor="middle" fontSize="12" fill={MUTED}>{dims}</text>
      </g>
    );
  };
  const op = (x: number, t: string) => <text x={x} y="66" textAnchor="middle" fontSize="18" fill="#94A3B8">{t}</text>;
  return (
    <svg viewBox="0 0 560 120" className="w-full max-w-2xl mx-auto h-auto" role="img" aria-label="Kích thước các ma trận trong Self-Attention">
      <defs>
        <ArrowMarker id={arr} color="#64748B" />
      </defs>
      {block(20, 2, 3, SA_ROLE.q.fill, SA_ROLE.q.color, 'Q', '3×2')}
      {op(76, '·')}
      {block(92, 3, 2, SA_ROLE.k.fill, SA_ROLE.k.color, 'Kᵀ', '2×3')}
      {op(168, '=')}
      {block(184, 3, 3, '#EEF2F7', DARK_INK, 'S', '3×3')}
      <text x="301" y="48" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_INK}>÷ √dₖ, softmax</text>
      <line x1="252" y1="60" x2="348" y2="60" stroke="#64748B" strokeWidth="1.6" markerEnd={`url(#${arr})`} />
      {block(358, 3, 3, SA_WEIGHT.fill, SA_WEIGHT.text, '%', '3×3')}
      {op(432, '·')}
      {block(446, 2, 3, SA_ROLE.v.fill, SA_ROLE.v.color, 'V', '3×2')}
      {op(500, '=')}
      {block(514, 2, 3, SA_WORD_COLORS[0].fill, SA_WORD_COLORS[0].text, 'Z', '3×2')}
    </svg>
  );
}

// ── slides ──

// Slide 7: How to capture semantic relationships? -> Dot Product (text only)
export function SaDotProductQuestionSlide() {
  return (
    <div className="my-4 w-full space-y-12">
      <SaLeadText>Vậy làm sao để học mối quan hệ ngữ nghĩa giữa các từ với nhau?</SaLeadText>
      <div className="text-center">
        <div className="text-sm font-semibold text-[#64748B] mb-2">Câu trả lời đơn giản là</div>
        <div className="inline-block rounded-2xl bg-[#EFF6FF] px-8 py-4">
          <span className="text-3xl sm:text-4xl font-extrabold text-[#205089]">Dot Product</span>
          <span className="block text-base text-[#64748B] mt-1">(tích vô hướng)</span>
        </div>
      </div>
    </div>
  );
}

/** The scores of "Je" in three cases. The last one grows them by √64, as a dot product of 64 numbers would. */
const SATURATION = [
  { title: 'Có chia cho √2', scores: ENC_HEADS[0].scores[0] },
  { title: 'Không chia, dₖ = 2', scores: ENC_HEADS[0].raw[0] },
  { title: 'Không chia, dₖ = 64', scores: ENC_HEADS[0].scores[0].map((v) => v * 8) },
];

const SoftmaxSaturation = () => (
  <Fig w={900} h={380} max="max-w-5xl" label={`Softmax của hàng Je trong ba trường hợp: ${SATURATION.map((c) => `${c.title} cho ${softmax(c.scores).map((p) => `${Math.round(p * 100)}%`).join(', ')}`).join('. ')}`}>
    {SATURATION.map(({ title, scores }, c) => {
      const x = 24 + c * 300;
      return (
        <g key={title}>
          <T x={x + 126} y={20} size={17}>{title}</T>
          {softmax(scores).map((p, k) => {
            const tone = SA_WORD_COLORS[k];
            const cx = x + 42 + k * 84;
            return (
              <g key={SA_WORDS[k]}>
                <rect x={cx - 37} y={38} width={74} height={40} rx="11" fill={tone.fill} />
                <T x={cx} y={64} size={16.5} color={tone.text}>{scores[k].toFixed(2)}</T>
                <rect x={cx - 26} y={308 - Math.max(2, p * 148)} width={52} height={Math.max(2, p * 148)} rx={p > 0.05 ? 7 : 1} fill={tone.stroke} />
                <T x={cx} y={300 - Math.max(2, p * 148)} size={16} color={tone.text}>{`${Math.round(p * 100)}%`}</T>
                <T x={cx} y={332} size={15} color={tone.text}>{SA_WORDS[k]}</T>
              </g>
            );
          })}
          <Down x={x + 126} y1={84} y2={122} />
          <T x={x + 140} y={108} size={15} anchor="start" color={DEEP_BLUE}>softmax</T>
        </g>
      );
    })}
    <T x={450} y={372} size={14} weight={500} color={MUTED}>Ba điểm là của hàng "Je". Các số ở cột dₖ = 64 chỉ để minh họa.</T>
  </Fig>
);

export type SaSlideId =
  | 'sa-input-nn'
  | 'sa-input-x'
  | 'sa-dot-setup'
  | 'sa-dot-sum'
  | 'sa-dot-suis'
  | 'sa-dot-etudiant'
  | 'sa-dot-scores'
  | 'sa-matrix-full'
  | 'sa-problem-diag'
  | 'sa-problem-sym'
  | 'sa-self-skip'
  | 'sa-problem-oneway'
  | 'sa-matrix-wish'
  | 'sa-linear-step'
  | 'sa-qk-idea'
  | 'sa-qk-focus-q'
  | 'sa-qk-roles'
  | 'sa-qk-db'
  | 'sa-qk-named-k'
  | 'sa-query-net'
  | 'sa-query-1'
  | 'sa-query-2'
  | 'sa-queries-all'
  | 'sa-key-net'
  | 'sa-key-1'
  | 'sa-key-2'
  | 'sa-keys-all'
  | 'sa-qk-setup'
  | 'sa-qk-je'
  | 'sa-qk-suis'
  | 'sa-qk-etudiant'
  | 'sa-qk-scores'
  | 'sa-qk-matrix'
  | 'sa-qk-scale'
  | 'sa-qk-softmax'
  | 'sa-attn-done'
  | 'sa-softmax-saturation'
  | 'sa-value-idea'
  | 'sa-value-net'
  | 'sa-values-all'
  | 'sa-av-setup'
  | 'sa-value-scale'
  | 'sa-value-sum'
  | 'sa-z-all'
  | 'sa-formula'
  | 'sa-qkv-recap'
  | 'sa-compare';

export function SaStepSlide({ id, uid }: { id: SaSlideId; uid: string }) {
  switch (id) {
    case 'sa-input-nn':
      return (
        <SaSlide lead={<>Đây là đầu ra của Node Positional Encoding cho câu "Je suis étudiant".</>}>
          <PosEncSumNetworksSvg plainPos fadeInputs />
        </SaSlide>
      );
    case 'sa-input-x':
      return (
        <SaSlide lead={<>Mỗi từ giờ là <B>một vector 4 số</B>. Ta gọi chúng là x₁, x₂, x₃.</>}>
          <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] items-center gap-4 max-w-5xl mx-auto">
            <PosEncSumNetworksSvg wordColors plainPos fadeInputs />
            <SaVecTable title="X" sym="x" rows={SA_X} />
          </div>
        </SaSlide>
      );
    case 'sa-dot-setup':
      return (
        <SaSlide lead={<>Lấy <B>hàng "Je"</B> của X nhân với <B>cột "Je"</B> của Xᵀ (<B>Dot Product</B>).</>}>
          <SaGrid spec={SA_GRID.xx} pair={[0, 0]} filled={0} />
        </SaSlide>
      );
    case 'sa-dot-sum':
      return (
        <SaSlide lead={<>Nhân từng cặp số rồi <B>cộng tất cả lại</B>: điểm của "Je" với chính nó là <B>2.65</B>, điền vào ô giao nhau.</>}>
          <SaGrid spec={SA_GRID.xx} pair={[0, 0]} shown={4} sum filled={1} />
        </SaSlide>
      );
    case 'sa-dot-suis':
      return (
        <SaSlide lead={<>Giữ nguyên hàng "Je", đổi sang <B>cột "suis"</B>: điểm là <B>1.34</B>.</>}>
          <SaGrid spec={SA_GRID.xx} pair={[0, 1]} shown={4} sum filled={2} />
        </SaSlide>
      );
    case 'sa-dot-etudiant':
      return (
        <SaSlide lead={<>Với <B>cột "étudiant"</B>: điểm là <B>1.35</B>.</>}>
          <SaGrid spec={SA_GRID.xx} pair={[0, 2]} shown={4} sum filled={3} />
        </SaSlide>
      );
    case 'sa-dot-scores':
      return (
        <SaSlide lead={<>Hàng "Je" đã đủ ba điểm, và điểm cao nhất lại là với <B>chính nó</B>.</>}>
          <SaGrid spec={SA_GRID.xx} filled={3} mark={[[0, 0]]} />
        </SaSlide>
      );
    case 'sa-matrix-full':
      return (
        <SaSlide lead={<>Làm như vậy cho mọi từ, ta được <B>ma trận điểm S</B>. Ma trận này <strong style={{ color: SA_PROBLEM }}>có hai vấn đề</strong>.</>}>
          <SaGrid spec={SA_GRID.xx} filled={9} formula />
        </SaSlide>
      );
    case 'sa-problem-diag':
      return (
        <SaSlide lead={<>Vấn đề thứ nhất là <B>đường chéo lớn nhất</B>. Ở đây từ nào cũng khớp với chính nó nhất.</>}>
          <SaGrid spec={SA_GRID.xx} filled={9} mark={[[0, 0], [1, 1], [2, 2]]} note="đường chéo lớn nhất" formula />
        </SaSlide>
      );
    case 'sa-problem-sym':
      return (
        <SaSlide lead={<>Vấn đề thứ hai là ma trận <B>đối xứng</B>. "Je" so với "suis" bằng đúng "suis" so với "Je".</>}>
          <SaGrid spec={SA_GRID.xx} filled={9} mark={[[0, 1], [1, 0]]} note="1.34 = 1.34" formula />
        </SaSlide>
      );
    case 'sa-self-skip':
      return (
        <SaSlide lead={<>Một từ vốn đã mang thông tin của mình, nên cái nó cần tìm nằm ở <B>các từ khác</B>.</>}>
          <SaSelfSkipSvg uid={uid} />
        </SaSlide>
      );
    case 'sa-problem-oneway':
      return (
        <SaSlide lead={<>Quan hệ giữa các từ thường chỉ <B>một chiều</B>.</>}>
          <SaOneWaySvg uid={uid} />
        </SaSlide>
      );
    case 'sa-matrix-wish':
      return (
        <SaSlide lead={<>Vậy ta cần một ma trận điểm <B>như thế nào</B>?</>}>
          <SaGrid spec={SA_GRID.xx} filled={9} wish formula="S = ?" />
        </SaSlide>
      );
    case 'sa-linear-step':
      return (
        <SaSlide lead={<>Để làm được vậy, ta nhân mỗi ma trận <B>X</B> với một <B>lớp Linear</B>, tức một ma trận trọng số.</>}>
          <SaQKFlow uid={uid} stage="lin" formula="S = ?" />
        </SaSlide>
      );
    case 'sa-qk-focus-q':
      return (
        <SaSlide lead={<>Mỗi hàng của Q cho biết một từ đang <B>đi tìm</B> điều gì ở các từ khác.</>}>
          <SaQKFlow uid={uid} stage="qk" filled={9} values={SA_ATTN} focus="q" formula="" />
        </SaSlide>
      );
    case 'sa-qk-idea':
      return (
        <SaSlide lead={<>Giống như việc <B>nhập từ khóa</B> vào thanh tìm kiếm.</>}>
          <SaSearchClean uid={uid} labels={false} cards={false} />
        </SaSlide>
      );
    case 'sa-qk-roles':
      return (
        <SaSlide lead={<>Nên ta đặt tên ma trận này là <B>Query</B>: những từ khóa đi tìm.</>}>
          <SaQKFlow uid={uid} stage="qk" filled={9} values={SA_ATTN} focus="q" named="q" formula="" />
        </SaSlide>
      );
    case 'sa-qk-db':
      return (
        <SaSlide lead={<>Còn mỗi cột của Kᵀ là các <B>đặc trưng</B> của một từ, giống tiêu đề video đem so với từ khóa để ra <B>mức khớp</B>.</>}>
          <SaSearchClean uid={uid} labels={false} />
        </SaSlide>
      );
    case 'sa-qk-named-k':
      return (
        <SaSlide lead={<>Nên ta gọi ma trận này là <B>Key</B>: thứ để được tìm ra.</>}>
          <SaQKFlow uid={uid} stage="qk" filled={9} values={SA_ATTN} focus="k" named="k" formula="" />
        </SaSlide>
      );
    case 'sa-query-net':
      return (
        <SaSlide lead={<>Lớp Linear thứ nhất là ma trận trọng số <B>W<sub>Q</sub></B>, học được khi huấn luyện.</>}>
          <SaQKFlow uid={uid} stage="q" qFilled={0} />
        </SaSlide>
      );
    case 'sa-query-1':
      return (
        <SaSlide lead={<>Số thứ nhất của Q cho "Je": hàng "Je" nhân <B>cột 1</B> của W<sub>Q</sub>, rồi cộng lại.</>}>
          <SaQKFlow uid={uid} stage="q" qFilled={1} qPair={[0, 0]} />
        </SaSlide>
      );
    case 'sa-query-2':
      return (
        <SaSlide lead={<>Số thứ hai với <B>cột 2</B>. Q của "Je" là <B>[2.10, −0.30]</B>.</>}>
          <SaQKFlow uid={uid} stage="q" qFilled={2} qPair={[0, 1]} />
        </SaSlide>
      );
    case 'sa-queries-all':
      return (
        <SaSlide lead={<>Làm tương tự cho "suis" và "étudiant" với <B>cùng W<sub>Q</sub></B>.</>}>
          <SaQKFlow uid={uid} stage="q" />
        </SaSlide>
      );
    case 'sa-key-net':
      return (
        <SaSlide lead={<>Lớp Linear thứ hai là một ma trận khác, <B>W<sub>K</sub></B>. Cách nhân vẫn vậy.</>}>
          <SaQKFlow uid={uid} stage="k" kFilled={0} />
        </SaSlide>
      );
    case 'sa-key-1':
      return (
        <SaSlide lead={<>Số thứ nhất của K cho "Je": hàng "Je" nhân <B>cột 1</B> của W<sub>K</sub>, rồi cộng lại.</>}>
          <SaQKFlow uid={uid} stage="k" kFilled={1} kPair={[0, 0]} />
        </SaSlide>
      );
    case 'sa-key-2':
      return (
        <SaSlide lead={<>Số thứ hai với <B>cột 2</B>. K của "Je" là <B>[1.40, −2.10]</B>.</>}>
          <SaQKFlow uid={uid} stage="k" kFilled={2} kPair={[1, 0]} />
        </SaSlide>
      );
    case 'sa-keys-all':
      return (
        <SaSlide lead={<>Làm tương tự cho "suis" và "étudiant" với <B>cùng W<sub>K</sub></B>. Giờ Q và K là hai ma trận khác nhau.</>}>
          <SaQKFlow uid={uid} stage="k" />
        </SaSlide>
      );
    case 'sa-qk-setup':
      return (
        <SaSlide lead={<>Để hàng nhân cột, ta <B>xoay K</B> thành <B>Kᵀ</B>. Ma trận điểm mới = <B>Q nhân Kᵀ</B>.</>}>
          <SaQKFlow uid={uid} stage="qk" />
        </SaSlide>
      );
    case 'sa-qk-je':
      return (
        <SaSlide lead={<>Hàng Q của "Je" nhân cột Kᵀ của "Je": điểm mới là <B>3.57</B>.</>}>
          <SaQKFlow uid={uid} stage="qk" pair={[0, 0]} sum filled={1} />
        </SaSlide>
      );
    case 'sa-qk-suis':
      return (
        <SaSlide lead={<>Giữ hàng "Je", đổi sang <B>cột "suis"</B>: <B>2.04</B>.</>}>
          <SaQKFlow uid={uid} stage="qk" pair={[0, 1]} sum filled={2} />
        </SaSlide>
      );
    case 'sa-qk-etudiant':
      return (
        <SaSlide lead={<>Với <B>cột "étudiant"</B>: <B>4.67</B>.</>}>
          <SaQKFlow uid={uid} stage="qk" pair={[0, 2]} sum filled={3} />
        </SaSlide>
      );
    case 'sa-qk-scores':
      return (
        <SaSlide lead={<>Giờ "Je" giống <B>"étudiant"</B> nhất, không còn là chính nó.</>}>
          <SaQKFlow uid={uid} stage="qk" filled={3} mark={[[0, 2]]} />
        </SaSlide>
      );
    case 'sa-qk-matrix':
      return (
        <SaSlide lead={<>Làm cho mọi từ: ma trận mới <B>không còn đối xứng</B>. Cả hai vấn đề đã được giải quyết.</>}>
          <SaQKFlow uid={uid} stage="qk" filled={9} mark={[[0, 2], [2, 0]]} note="4.67 ≠ −4.66" />
        </SaSlide>
      );
    case 'sa-qk-scale':
      return (
        <SaSlide lead={<>Chia mọi điểm cho <B>√dₖ</B> để các số không quá lớn. Chữ k chỉ ma trận <B>K</B> (Key), dₖ là số chiều của mỗi hàng trong K, ở đây là 2.</>}>
          <SaQKFlow
            uid={uid}
            stage="qk"
            filled={9}
            values={SA_QK_SCALED}
            lit={[0]}
            formula="S ÷ √2"
            panel={{ head: 'hàng "Je" ÷ √2 ≈ 1.41', lines: [['3.57 ÷ 1.41 = ', '2.53'], ['2.04 ÷ 1.41 = ', '1.45'], ['4.67 ÷ 1.41 = ', '3.31']] }}
          />
        </SaSlide>
      );
    case 'sa-qk-softmax':
      return (
        <SaSlide lead={<><B>Softmax</B> trên từng hàng biến điểm thành phần trăm: "Je" dành <B>62%</B> sự chú ý cho "étudiant".</>}>
          <SaQKFlow
            uid={uid}
            stage="qk"
            filled={9}
            values={SA_QK_SCALED}
            lit={[0, 1, 2]}
            formula=""
            softmaxBars
          />
        </SaSlide>
      );
    case 'sa-attn-done':
      return (
        <SaSlide lead={<>Đây là <B>ma trận trọng số Attention</B>. Mỗi hàng cho biết một từ chú ý vào từng từ bao nhiêu phần trăm.</>}>
          <SaQKFlow
            uid={uid}
            stage="qk"
            filled={9}
            values={SA_ATTN}
            fadeLeft
            formula="A = softmax(Q · Kᵀ ÷ √dₖ)"
            note="mỗi hàng = 100%"
          />
        </SaSlide>
      );
    case 'sa-softmax-saturation':
      return (
        <SaSlide lead={<>Không chia thì dₖ càng lớn, điểm càng lớn, và softmax dồn gần hết vào một từ. Đó là <B>softmax bão hòa</B> (saturation). Khi đó gradient gần bằng 0 nên mô hình khó học.</>}>
          <SoftmaxSaturation />
        </SaSlide>
      );
    case 'sa-value-idea':
      return (
        <SaSlide lead={<>Còn thiếu <B>nội dung</B> mỗi từ đem góp vào, giống nội dung của video. Ta gọi nó là <B>Value</B>.</>}>
          <SaSearchClean uid={uid} showValue />
        </SaSlide>
      );
    case 'sa-value-net':
      return (
        <SaSlide lead={<>Value cũng làm y hệt, với ma trận trọng số thứ ba <B>W<sub>V</sub></B>.</>}>
          <SaVZFlow vFilled={0} />
        </SaSlide>
      );
    case 'sa-values-all':
      return (
        <SaSlide lead={<>Mỗi từ có <B>một Value</B>.</>}>
          <SaVZFlow />
        </SaSlide>
      );
    case 'sa-av-setup':
      return (
        <SaSlide lead={<>Trộn Value theo phần trăm chú ý, tức lấy từng hàng của <B>A</B> nhân từng cột của <B>V</B>.</>}>
          <SaVZFlow zShow />
        </SaSlide>
      );
    case 'sa-value-scale':
      return (
        <SaSlide lead={<>Số thứ nhất của z₁: mỗi Value nhân với <B>% chú ý</B> của nó, rồi cộng lại.</>}>
          <SaVZFlow zFilled={1} pair={[0, 0]} sum />
        </SaSlide>
      );
    case 'sa-value-sum':
      return (
        <SaSlide lead={<>Có số thứ hai, ta được <B>z₁</B>, biểu diễn mới của "Je" đã mang ngữ cảnh cả câu.</>}>
          <SaVZFlow zFilled={2} pair={[0, 1]} sum />
        </SaSlide>
      );
    case 'sa-z-all':
      return (
        <SaSlide lead={<>Làm y hệt cho "suis" và "étudiant" với <B>cùng bộ trọng số</B>. Z là đầu ra của Self-Attention.</>}>
          <SaVZFlow zFilled={6} />
        </SaSlide>
      );
    case 'sa-formula':
      return (
        <SaSlide lead={<>Cả quá trình gói trong <B>một công thức</B>.</>}>
          <div className="text-center text-lg sm:text-xl text-[#030509]">
            <InlineMath formula="Z = \text{softmax}\left(\frac{Q K^\top}{\sqrt{d_k}}\right) V" />
          </div>
          <SaShapes uid={uid} />
        </SaSlide>
      );
    case 'sa-compare':
      return (
        <SaSlide lead={<><B>X</B> chỉ mô tả riêng từng từ ở vị trí của nó, còn <B>Z</B> đã mang ngữ cảnh cả câu.</>}>
          <SaCompareSvg />
        </SaSlide>
      );
    case 'sa-qkv-recap': {
      const cards: ReadonlyArray<{ role: SaRole; ask: string; use: string }> = [
        { role: 'q', ask: 'Tôi đang tìm gì?', use: 'đem đi so với Key của mọi từ' },
        { role: 'k', ask: 'Tôi có gì để được tìm?', use: 'được Query so khớp để ra điểm' },
        { role: 'v', ask: 'Tôi đóng góp gì?', use: 'được cộng lại theo % chú ý' },
      ];
      return (
        <SaSlide lead={<>Tóm lại, mỗi từ có <B>ba vai trò</B>.</>}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto px-2">
            {cards.map((c) => (
              <div key={c.role} className="rounded-2xl px-5 py-4" style={{ background: SA_ROLE[c.role].fill }}>
                <div className="text-lg font-extrabold" style={{ color: SA_ROLE[c.role].color }}>
                  {SA_ROLE[c.role].name}
                </div>
                <div className="text-[15px] font-semibold text-[#030509]">{c.ask}</div>
                <div className="text-sm text-[#64748B]">{c.use}</div>
              </div>
            ))}
          </div>
          <SaLeadText>
            Vì z được trộn từ các từ xung quanh, cùng một từ <B>"it"</B> trong hai câu khác nhau giờ có <B>biểu diễn khác nhau</B>.
          </SaLeadText>
        </SaSlide>
      );
    }
  }
}
