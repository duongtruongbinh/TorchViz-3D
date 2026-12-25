import {
  B,
  DARK_INK,
  DEEP_BLUE,
  MH_PE_TONE,
  MUTED,
  SA_NUM,
  SA_PROBLEM,
  SA_ROLE,
  SA_SENTENCE_WORDS,
  SA_WEIGHT,
  SA_WEIGHT_TONE,
  SA_WORD_COLORS,
  SA_WORDS,
  SA_X,
  SA_Z,
  type SaRows,
  SaSlide,
  saSub,
  type SaTone,
  SaVec,
} from './shared';

// ───────────────── Node 1.5.6: recap of the encoder path, then Residual Connection ─────────────────
// One column per word (StatQuest layout), flow bottom → top. `stage` reveals one more band per slide.
const MH_EMB: SaRows = [
  ['0.2', '−0.1', '1.2', '−0.4'],
  ['1.1', '0.6', '−1.3', '0.9'],
  ['−0.2', '−0.9', '0.9', '0.2'],
];

const MH_PE: SaRows = [
  ['0.00', '1.00', '0.00', '1.00'],
  ['0.84', '0.54', '0.31', '0.95'],
  ['0.91', '−0.42', '0.59', '0.81'],
];

// illustrative W_O (2 → 4): z₁ goes to slot 1, z₂ to slot 3
const MH_WO: SaRows = [
  ['1', '0', '0', '0'],
  ['0', '0', '1', '0'],
];

const MH_ZP: SaRows = SA_Z.map((z) => [z[0], '0.00', z[1], '0.00']);

export const MH_R: SaRows = [
  ['0.89', '0.90', '2.36', '0.60'],
  ['3.07', '1.14', '−0.54', '1.85'],
  ['1.98', '−1.32', '1.83', '1.01'],
];

// Illustrative outputs of two more heads (fake weights: the point is that the same input gives different outputs)
const MH_Z_HEADS: ReadonlyArray<SaRows> = [
  SA_Z,
  [['0.4', '−0.3'], ['−0.5', '0.9'], ['1.0', '0.2']],
  [['1.1', '0.7'], ['0.3', '−0.6'], ['−0.2', '1.1']],
];

const MH_HEAD_TONES: ReadonlyArray<SaTone | undefined> = [
  undefined,
  { fill: '#FCE7EF', stroke: '#D98BAA', text: '#9D3562' },
  { fill: '#E3F0FB', stroke: '#8DB8E6', text: '#2B6CB0' },
];

const MH_ZP_MULTI: SaRows = [
  ['0.58', '0.31', '−0.27', '0.74'],
  ['0.62', '−0.45', '0.38', '0.19'],
  ['−0.36', '0.52', '0.77', '−0.21'],
];

const MH_R_MULTI: SaRows = [
  ['0.78', '1.21', '0.93', '1.34'],
  ['2.56', '0.69', '−0.61', '2.04'],
  ['0.35', '−0.80', '2.26', '0.80'],
];

const MH_UNKNOWN = ['?', '?', '?', '?'] as const;

function MhEncoderFlow({
  uid,
  stage,
  zpFill = 0,
  rFill = 0,
  spot,
  panel,
  bandLabels = false,
  heads = false,
}: {
  uid: string;
  stage: number; // 0 words · 1 token emb · 2 + pos enc · 3 X · 4 Self-Attention · 5 Z · 6 Z′ · 7 bypass · 8 R
  zpFill?: number; // words whose Z′ is already computed
  rFill?: number; // words whose R is already computed
  spot?: 'size' | 'grad';
  panel?: 'wo' | 'wo-calc' | 'add';
  bandLabels?: boolean;
  heads?: boolean; // faded copies stacked behind Self-Attention and Z (several heads)
}) {
  const colX = [40, 308, 576] as const;
  const CW = 232;
  const cx = (c: number) => colX[c] + CW / 2;
  const Y = { word: 26, emb: 88, pe: 156, mix: 143, x: 234, sa: 310, z: 408, zp: 528, plus: 592, r: 614 } as const; // flow runs top → bottom
  const vis = (n: number) => stage >= n;
  const gray = '#94A3B8';
  const arrowUp = (x: number, y1: number, y2: number, key: string) => (
    <line key={key} x1={x} y1={y1} x2={x} y2={y2} stroke={gray} strokeWidth="2.2" markerEnd={`url(#${uid}-mhA)`} />
  );
  const plusNode = (x: number, y: number, key: string) => (
    <g key={key}>
      <circle cx={x} cy={y} r="11" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
      <path d={`M ${x - 5} ${y} H ${x + 5} M ${x} ${y - 5} V ${y + 5}`} stroke="#64748B" strokeWidth="1.8" />
    </g>
  );
  const label = (y: number, text: React.ReactNode, sub?: string, color: string = DARK_INK) => (
    <g>
      <text x="8" y={y + (sub ? -2 : 5)} textAnchor="end" fontSize="13.5" fontWeight="800" fill={color}>{text}</text>
      {sub && <text x="8" y={y + 14} textAnchor="end" fontSize="11.5" fill={MUTED}>{sub}</text>}
    </g>
  );
  const woX = 840;
  const calcLine = (y: number, parts: React.ReactNode, key: string | number) => (
    <text key={key} x={woX} y={y} fontSize="14.5" fill={MUTED} style={SA_NUM}>{parts}</text>
  );
  return (
    <svg viewBox="-190 0 1290 700" className="w-full max-w-6xl mx-auto h-auto" role="img" aria-label="Đường đi của câu qua Token Embedding, Positional Encoding, Self-Attention và Residual Connection">
      <defs>
        <marker id={`${uid}-mhA`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
          <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill={gray} />
        </marker>
        <marker id={`${uid}-mhB`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
          <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill="#64748B" />
        </marker>
        <marker id={`${uid}-mhR`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
          <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill={SA_PROBLEM} />
        </marker>
      </defs>

      {/* band labels on the left */}
      {label(Y.word + 17, 'Câu')}
      {vis(1) && label(Y.emb + 21, 'Token Embedding')}
      {vis(2) && label(Y.pe + 21, 'Positional Encoding')}
      {vis(3) && label(Y.x + 21, 'X', 'từ + vị trí', DEEP_BLUE)}
      {vis(4) && label(Y.sa + 35, 'Self-Attention', heads ? 'nhiều head' : undefined)}
      {vis(5) && label(Y.z + 21, 'Z', heads ? 'mỗi head 2 số' : '2 số mỗi từ', DEEP_BLUE)}
      {vis(6) && label(Y.zp + 21, <>{'Z′ = Z · '}{saSub('W', 'O')}</>, '4 số mỗi từ', DEEP_BLUE)}
      {vis(8) && label(Y.r + 21, 'R = X + Z′', 'đầu ra mới', DEEP_BLUE)}

      {SA_WORDS.map((w, c) => {
        const x0 = colX[c];
        const mid = cx(c);
        const zpVals = c < zpFill ? (heads ? MH_ZP_MULTI[c] : MH_ZP[c]) : MH_UNKNOWN;
        const rVals = c < rFill ? (heads ? MH_R_MULTI[c] : MH_R[c]) : MH_UNKNOWN;
        return (
          <g key={`col${c}`}>
            {/* word */}
            <rect x={mid - 60} y={Y.word} width="120" height="34" rx="12" fill={SA_WORD_COLORS[c].fill} />
            <text x={mid} y={Y.word + 23} textAnchor="middle" fontSize="16" fontWeight="800" fill={SA_WORD_COLORS[c].text}>{w}</text>
            {vis(1) && (
              <g>
                {arrowUp(mid, Y.word + 38, Y.emb - 4, `a1${c}`)}
                <SaVec x={x0} y={Y.emb} values={MH_EMB[c]} word={c} pitch={56} />
              </g>
            )}
            {vis(2) && (
              <g>
                {plusNode(mid, Y.mix, `p${c}`)}
                <SaVec x={x0} y={Y.pe} values={MH_PE[c]} word={c} pitch={56} tone={MH_PE_TONE} />
              </g>
            )}
            {vis(3) && (
              <g>
                {arrowUp(mid, Y.pe + 46, Y.x - 4, `a3${c}`)}
                <SaVec x={x0} y={Y.x} values={SA_X[c]} word={c} pitch={56} strong={spot === 'size'} />
              </g>
            )}
            {vis(4) && (
              <g>
                {heads && [2, 1].map((k) => (
                  <g key={`hb${k}`} opacity={k === 1 ? 0.55 : 0.28}>
                    <rect x={x0 + 30 + k * 14} y={Y.sa + k * 10} width="172" height="70" rx="14" fill="#ECF8EC" stroke="#3FA34D" strokeWidth="2.2" />
                    <text x={mid + k * 14} y={Y.sa + k * 10 + 20} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#2F7D3A">Self-Attention</text>
                    {(['q', 'k', 'v'] as const).map((r, i) => (
                      <text key={r} x={mid + k * 14 - 46 + i * 46} y={Y.sa + k * 10 + 53} textAnchor="middle" fontSize="23" fontWeight="800" fill={SA_ROLE[r].color}>{r.toUpperCase()}</text>
                    ))}
                  </g>
                ))}
                {arrowUp(mid, Y.x + 46, Y.sa - 4, `a4${c}`)}
                <rect x={x0 + 30} y={Y.sa} width="172" height="70" rx="14" fill="#ECF8EC" stroke="#3FA34D" strokeWidth="2.2" />
                <text x={mid} y={Y.sa + 20} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#2F7D3A">Self-Attention</text>
                {(['q', 'k', 'v'] as const).map((r, i) => (
                  <text key={r} x={mid - 46 + i * 46} y={Y.sa + 53} textAnchor="middle" fontSize="23" fontWeight="800" fill={SA_ROLE[r].color}>{r.toUpperCase()}</text>
                ))}
              </g>
            )}
            {vis(5) && (
              <g>
                {arrowUp(mid, Y.sa + 74, Y.z - 4, `a5${c}`)}
                {heads ? (
                  [2, 1, 0].map((k) => (
                    <g key={`hz${k}`} opacity={k === 0 ? 1 : k === 1 ? 0.6 : 0.35}>
                      <SaVec x={mid - 52 + k * 44} y={Y.z + k * 28} values={MH_Z_HEADS[k][c]} word={c} pitch={48} size={14} tone={MH_HEAD_TONES[k]} />
                    </g>
                  ))
                ) : (
                  <SaVec x={mid - 60} y={Y.z} values={SA_Z[c]} word={c} pitch={56} strong={spot === 'size'} />
                )}
              </g>
            )}
            {vis(6) && (
              <g>
                {arrowUp(mid, Y.z + 46, Y.zp - 4, `a6${c}`)}
                <text x={mid - 12} y={Y.z + 98} textAnchor="end" fontSize="12.5" fontWeight="800" fill={DEEP_BLUE}>{'× '}{saSub('W', 'O')}</text>
                <SaVec x={x0} y={Y.zp} values={zpVals} word={c} pitch={56} />
              </g>
            )}
            {vis(7) && (
              <g>
                {arrowUp(mid, Y.zp + 46, Y.plus - 13, `a7${c}`)}
                {plusNode(mid, Y.plus, `rp${c}`)}
                <path d={`M ${x0} ${Y.x + 21} H ${x0 - 14} V ${Y.plus} H ${mid - 14}`} fill="none" stroke="#64748B" strokeWidth="2.4" strokeLinejoin="round" markerEnd={`url(#${uid}-mhB)`} />
              </g>
            )}
            {vis(8) && (
              <g>
                {arrowUp(mid, Y.plus + 13, Y.r - 4, `a8${c}`)}
                <SaVec x={x0} y={Y.r} values={rVals} word={c} pitch={56} strong={rFill > c} />
              </g>
            )}
            {spot === 'grad' && (
              <path d={`M ${mid - 14} ${Y.plus} H ${x0 - 14} V ${Y.x + 21} H ${x0 - 2}`} fill="none" stroke={SA_PROBLEM} strokeWidth="3.2" strokeDasharray="7 5" strokeLinejoin="round" markerEnd={`url(#${uid}-mhR)`} />
            )}
          </g>
        );
      })}
      {vis(7) && <text x="8" y="490" textAnchor="end" fontSize="13.5" fontWeight="800" fill="#475569">Residual</text>}
      {vis(7) && <text x="8" y="506" textAnchor="end" fontSize="13.5" fontWeight="800" fill="#475569">Connection</text>}

      {spot === 'size' && (
        <g fontSize="15" fontWeight="800" fill={SA_PROBLEM}>
          <text x={colX[2] + CW + 16} y={Y.x + 27}>← 4 số</text>
          <text x={colX[2] + CW + 16} y={Y.z + 27}>← 2 số</text>
        </g>
      )}
      {spot === 'grad' && (
        <g>
          <text x={woX} y="430" fontSize="14.5" fontWeight="800" fill={SA_PROBLEM}>gradient (tín hiệu sửa lỗi)</text>
          <text x={woX} y="456" fontSize="14.5" fill={MUTED}>chạy ngược từ trên xuống,</text>
          <text x={woX} y="478" fontSize="14.5" fill={MUTED}>đường tắt cho nó một lối</text>
          <text x={woX} y="500" fontSize="14.5" fill={MUTED}>đi thẳng về X.</text>
        </g>
      )}

      {/* right-hand panel: W_O and hand computations for "Je" */}
      {(panel === 'wo' || panel === 'wo-calc') && (
        <g>
          <text x={woX} y="406" fontSize="15" fontWeight="800" fill={DARK_INK}>{saSub('W', 'O')} (2 số → 4 số)</text>
          {MH_WO.map((r, i) => (
            <SaVec key={`wo${i}`} x={woX} y={420 + i * 50} values={r} word={0} pitch={44} tone={SA_WEIGHT_TONE} size={14} />
          ))}
        </g>
      )}
      {panel === 'wo-calc' && (
        <g>
          <text x={woX} y="518" fontSize="14" fontWeight="800" fill={DARK_INK}>Z′ của "Je"</text>
          {[0, 1, 2, 3].map((k) =>
            calcLine(
              546 + k * 28,
              <>
                {`${SA_Z[0][0]}×${MH_WO[0][k]} + ${SA_Z[0][1]}×${MH_WO[1][k]} = `}
                <tspan fontWeight="800" fill={SA_WORD_COLORS[0].text}>{MH_ZP[0][k]}</tspan>
              </>,
              k,
            ),
          )}
        </g>
      )}
      {panel === 'add' && (
        <g>
          <text x={woX} y="480" fontSize="14" fontWeight="800" fill={DARK_INK}>R của "Je" = X + Z′</text>
          {[0, 1, 2, 3].map((k) =>
            calcLine(
              516 + k * 36,
              <>
                {`${SA_X[0][k]} + ${MH_ZP[0][k]} = `}
                <tspan fontWeight="800" fill={SA_WORD_COLORS[0].text}>{MH_R[0][k]}</tspan>
              </>,
              k,
            ),
          )}
        </g>
      )}
      {bandLabels && (
        <g fontSize="15" fontWeight="800" fill={DEEP_BLUE}>
          {[
            [Y.emb + 21, 'Token Embedding', <>Token Embedding</>],
            [Y.pe + 21, 'Positional Encoding', <>Positional Encoding</>],
            [Y.sa + 35, 'Self-Attention', <>Self-Attention</>],
            [Y.zp + 21, 'Linear', <>{'Linear '}{saSub('W', 'O')}</>],
            [Y.plus, 'Residual Connection', <>Residual Connection</>],
          ].map(([y, k, t]) => (
            <g key={k as string}>
              <line x1="868" y1={y as number} x2="826" y2={y as number} stroke="#CBD5E1" strokeWidth="2" markerEnd={`url(#${uid}-mhA)`} />
              <text x="880" y={(y as number) + 5}>{t}</text>
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

function MhHeadsIdeaSvg({ uid }: { uid: string }) {
  const rows = [
    { label: 'Head 1: "it" là ai?', from: 7, to: 1, color: '#B83280' },
    { label: 'Head 2: "it" đang ở trạng thái nào?', from: 7, to: 10, color: '#2B6CB0' },
    { label: 'Head 3: "cross" tác động lên cái gì?', from: 3, to: 5, color: '#2F855A' },
  ] as const;
  return (
    <svg viewBox="0 0 780 400" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Ba head chú ý vào ba kiểu quan hệ khác nhau trong cùng một câu">
      <defs>
        {rows.map((r, i) => (
          <marker key={r.color} id={`${uid}-mhH${i}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
            <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill={r.color} />
          </marker>
        ))}
      </defs>
      {rows.map((r, i) => {
        const y0 = 20 + i * 128;
        const xa = SA_SENTENCE_WORDS[r.from].x + 18;
        const xb = SA_SENTENCE_WORDS[r.to].x + 18;
        const base = y0 + 96;
        return (
          <g key={r.label}>
            <text x="56" y={y0 + 8} fontSize="15" fontWeight="800" fill={r.color}>{r.label}</text>
            <path d={`M ${xa} ${base - 22} C ${xa} ${base - 74}, ${xb} ${base - 74}, ${xb} ${base - 26}`} fill="none" stroke={r.color} strokeWidth="2.4" markerEnd={`url(#${uid}-mhH${i})`} />
            {SA_SENTENCE_WORDS.map((w, k) => {
              const on = k === r.from || k === r.to;
              return (
                <text key={w.text} x={w.x} y={base} fontSize="15" fontWeight={on ? 800 : 500} fill={on ? r.color : '#94A3B8'}>{w.text}</text>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

// Slides 20-21 of the Multi-Head lesson: the outputs of the heads are concatenated, then W_O brings them back to 4 numbers
export function MhConcatSvg({ uid, showWo, label, zHeads, zOut }: { uid: string; showWo: boolean; label?: string; zHeads?: ReadonlyArray<readonly string[]>; zOut?: readonly string[] }) {
  const c = 0; // "Je" (or the Decoder token passed through `label`)
  const headZ = (k: number) => zHeads?.[k] ?? MH_Z_HEADS[k][c];
  const outZ = zOut ?? MH_ZP_MULTI[c];
  const x0 = 250;
  const seg = 108; // width of one head output (2 numbers, pitch 50)
  const arr = `${uid}-mhC`;
  const heads = ['Head 1', 'Head 2', 'Head 3'] as const;
  const headTone = (k: number) => MH_HEAD_TONES[k] ?? SA_WORD_COLORS[c];
  const midX = x0 + (seg * 3) / 2;
  return (
    <svg viewBox="0 0 760 480" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Đầu ra của ba head được ghép lại thành 6 số, rồi qua W_O ra 4 số">
      <defs>
        <marker id={arr} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
          <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill="#94A3B8" />
        </marker>
      </defs>
      <text x={midX} y="22" textAnchor="middle" fontSize="15" fontWeight="800" fill={SA_WORD_COLORS[c].text}>{label ?? 'Của từ "Je"'}</text>

      {/* each head's own output */}
      <text x="226" y="84" textAnchor="end" fontSize="14" fontWeight="800" fill={DARK_INK}>Đầu ra từng head</text>
      <text x="226" y="102" textAnchor="end" fontSize="12" fill={MUTED}>mỗi head 2 số</text>
      {heads.map((h, k) => (
        <g key={h}>
          <text x={x0 + k * seg + seg / 2} y="54" textAnchor="middle" fontSize="13" fontWeight="800" fill={headTone(k).text}>{h}</text>
          <SaVec x={x0 + k * seg} y={66} values={headZ(k)} word={c} pitch={50} tone={MH_HEAD_TONES[k]} />
          <line x1={x0 + k * seg + seg / 2} y1="112" x2={x0 + k * seg + seg / 2} y2="156" stroke="#94A3B8" strokeWidth="2.2" markerEnd={`url(#${arr})`} />
        </g>
      ))}

      {/* concatenated row */}
      <text x="226" y="190" textAnchor="end" fontSize="14" fontWeight="800" fill={DARK_INK}>Ghép lại</text>
      <text x="226" y="208" textAnchor="end" fontSize="12" fill={MUTED}>nối 3 × 2 = 6 số</text>
      {heads.map((h, k) => (
        <SaVec key={`cc${h}`} x={x0 + k * seg} y={166} values={headZ(k)} word={c} pitch={50} tone={MH_HEAD_TONES[k]} />
      ))}
      <rect x={x0 - 4} y="162" width={seg * 3 + 8} height="50" rx="18" fill="none" stroke="#64748B" strokeWidth="2.2" />
      <path d={`M ${x0} 226 V 234 H ${x0 + seg * 3} V 226`} fill="none" stroke="#64748B" strokeWidth="2" />
      <text x={midX} y="254" textAnchor="middle" fontSize="14" fontWeight="800" fill="#475569">một vector 6 số</text>

      {showWo && (
        <g>
          <line x1={midX} y1="262" x2={midX} y2="274" stroke="#94A3B8" strokeWidth="2.2" />
          <line x1={midX} y1="304" x2={midX} y2="314" stroke="#94A3B8" strokeWidth="2.2" markerEnd={`url(#${arr})`} />
          <rect x={midX - 84} y="276" width="168" height="26" rx="13" fill={SA_WEIGHT.fill} stroke={SA_WEIGHT.stroke} strokeWidth="1.6" />
          <text x={midX} y="294" textAnchor="middle" fontSize="14" fontWeight="800" fill={SA_WEIGHT.text}>{'× '}{saSub('W', 'O')}{' (6 → 4)'}</text>
          <text x="226" y="352" textAnchor="end" fontSize="14" fontWeight="800" fill={DEEP_BLUE}>Z′</text>
          <text x="226" y="370" textAnchor="end" fontSize="12" fill={MUTED}>4 số, cùng cỡ với X</text>
          <SaVec x={midX - 120} y={318} values={outZ} word={c} pitch={56} strong />
        </g>
      )}
    </svg>
  );
}

function MhInitSvg() {
  const rows = [
    { name: 'Head 1', color: '#B83280', text: 'một kiểu quan hệ riêng (1)' },
    { name: 'Head 2', color: '#2B6CB0', text: 'một kiểu quan hệ riêng (2)' },
    { name: 'Head 3', color: '#2F855A', text: 'một kiểu quan hệ riêng (3)' },
  ] as const;
  const mats = [
    { k: 'q', label: 'W_Q' },
    { k: 'k', label: 'W_K' },
    { k: 'v', label: 'W_V' },
  ] as const;
  const shade = (i: number, m: number, c: number, r: number) => ((i * 7 + m * 13 + c * 5 + r * 11 + i * m * 3) % 9) / 9;
  return (
    <svg viewBox="0 0 800 420" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Mỗi head khởi tạo ngẫu nhiên khác nhau, backprop tối ưu, rồi mỗi head chuyên một kiểu quan hệ">
      <defs>
        <marker id="tr-mh-init-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
          <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill="#64748B" />
        </marker>
      </defs>
      <text x="215" y="30" textAnchor="middle" fontSize="15" fontWeight="800" fill={DARK_INK}>Lúc đầu: trọng số ngẫu nhiên</text>
      <text x="215" y="50" textAnchor="middle" fontSize="12.5" fill={MUTED}>mỗi head một bộ khác nhau</text>
      <text x="640" y="30" textAnchor="middle" fontSize="15" fontWeight="800" fill={DARK_INK}>Sau huấn luyện</text>
      <text x="640" y="50" textAnchor="middle" fontSize="12.5" fill={MUTED}>mỗi head chuyên một kiểu quan hệ</text>
      {rows.map((row, i) => {
        const y0 = 84 + i * 110;
        return (
          <g key={row.name}>
            <text x="20" y={y0 + 40} fontSize="15" fontWeight="800" fill={row.color}>{row.name}</text>
            {mats.map((m, mi) => {
              const x0 = 96 + mi * 100;
              const color = SA_ROLE[m.k].color;
              return (
                <g key={m.k}>
                  <rect x={x0 - 4} y={y0 - 4} width="84" height="68" rx="10" fill="#F8FAFC" />
                  {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
                    <rect key={`${r}${c}`} x={x0 + c * 19} y={y0 + r * 19} width="17" height="17" rx="4" fill={color} opacity={0.12 + 0.7 * shade(i, mi, c, r)} />
                  )))}
                  <text x={x0 + 38} y={y0 + 82} textAnchor="middle" fontSize="12.5" fontWeight="800" fill={color}>{saSub('W', m.label.slice(2), color)}</text>
                </g>
              );
            })}
            <line x1="400" y1={y0 + 34} x2="470" y2={y0 + 34} stroke="#64748B" strokeWidth="2.4" markerEnd="url(#tr-mh-init-arr)" />
            <text x="435" y={y0 + 22} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#475569">backprop</text>
            <rect x="490" y={y0 + 12} width="300" height="44" rx="14" fill="#FFFFFF" stroke={row.color} strokeWidth="2" />
            <text x="640" y={y0 + 40} textAnchor="middle" fontSize="14.5" fontWeight="700" fill={row.color}>{row.text}</text>
          </g>
        );
      })}
    </svg>
  );
}

function MhHeadCountSvg() {
  const rows = [
    { name: 'Transformer gốc (base)', d: 512, h: 8, tone: '#94A3B8' },
    { name: 'GPT-2 small', d: 768, h: 12, tone: DEEP_BLUE },
    { name: 'GPT-2 medium', d: 1024, h: 16, tone: DEEP_BLUE },
    { name: 'GPT-2 large', d: 1280, h: 20, tone: DEEP_BLUE },
    { name: 'GPT-2 XL', d: 1600, h: 25, tone: DEEP_BLUE },
  ] as const;
  const x0 = 250;
  const k = 0.33;
  return (
    <svg viewBox="0 0 880 350" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Số head của Transformer gốc và các cỡ GPT-2, mỗi head 64 chiều">
      <text x={x0} y="24" fontSize="13" fill={MUTED}>mỗi ô là một head (64 số); độ dài thanh = d_model. GPT-2 dùng từ 12 đến 25 head.</text>
      {rows.map((r, i) => {
        const y = 48 + i * 56;
        const w = (r.d / r.h) * k;
        return (
          <g key={r.name}>
            <text x="20" y={y + 18} fontSize="14.5" fontWeight="800" fill={DARK_INK}>{r.name}</text>
            <text x="20" y={y + 36} fontSize="12.5" fill={MUTED}>{r.h} head × 64 = {r.d}</text>
            {Array.from({ length: r.h }).map((_, j) => (
              <rect key={j} x={x0 + j * w} y={y} width={w - 3} height="34" rx="7" fill={r.tone} opacity={0.18 + 0.5 * ((j % 3) / 2)} />
            ))}
            <text x={x0 + r.d * k + 12} y={y + 23} fontSize="15" fontWeight="800" fill={r.tone === DEEP_BLUE ? DEEP_BLUE : MUTED}>{r.h} head</text>
          </g>
        );
      })}
      <text x="20" y="334" fontSize="13" fill={MUTED}>Nhiều head dư thừa có thể cắt bỏ mà ít ảnh hưởng (Michel và cộng sự, 2019).</text>
    </svg>
  );
}

export type MhSlideId =
  | 'mh-recap-sentence'
  | 'mh-recap-emb'
  | 'mh-recap-pos'
  | 'mh-recap-x'
  | 'mh-recap-sa'
  | 'mh-recap-z'
  | 'mh-size-problem'
  | 'mh-wo-idea'
  | 'mh-wo-calc'
  | 'mh-wo-all'
  | 'mh-res-bypass'
  | 'mh-res-add'
  | 'mh-res-all'
  | 'mh-res-keep'
  | 'mh-res-grad'
  | 'mh-summary'
  | 'mh-heads-stack'
  | 'mh-heads-out'
  | 'mh-heads-idea'
  | 'mh-heads-init'
  | 'mh-heads-expect'
  | 'mh-heads-count'
  | 'mh-heads-concat'
  | 'mh-heads-wo'
  | 'mh-heads-summary';

export function MhStepSlide({ id, uid }: { id: MhSlideId; uid: string }) {
  const f = (props: Omit<React.ComponentProps<typeof MhEncoderFlow>, 'uid'>) => <MhEncoderFlow uid={uid} {...props} />;
  switch (id) {
    case 'mh-recap-sentence':
      return <SaSlide lead={<>Cùng nhìn lại đường đi của câu <B>"Je suis étudiant"</B> qua các node đã học.</>}>{f({ stage: 0 })}</SaSlide>;
    case 'mh-recap-emb':
      return <SaSlide lead={<>Node <B>Token Embedding</B> đổi văn bản thô (raw text) về dạng <B>vector</B> để máy tính có thể hiểu được.</>}>{f({ stage: 1 })}</SaSlide>;
    case 'mh-recap-pos':
      return <SaSlide lead={<>Node <B>Positional Encoding</B> cộng thêm một giá trị <B>duy nhất cho mỗi vị trí</B>, giúp mô hình phân biệt được khi thứ tự các từ bị đảo.</>}>{f({ stage: 2 })}</SaSlide>;
    case 'mh-recap-x':
      return <SaSlide lead={<>Cộng lại ta được <B>X</B>: mỗi từ mang cả nghĩa lẫn vị trí.</>}>{f({ stage: 3 })}</SaSlide>;
    case 'mh-recap-sa':
      return <SaSlide lead={<>X đi vào <B>Self-Attention</B> (với Q, K, V), cho biết mỗi từ cần <B>chú ý vào những từ nào</B> khác trong câu. Ba hộp là cùng một Self-Attention.</>}>{f({ stage: 4 })}</SaSlide>;
    case 'mh-recap-z':
      return <SaSlide lead={<>Ra khỏi Self-Attention, mỗi từ có <B>2 số mới</B> (Z), đã trộn thông tin của cả câu, giúp mô hình hiểu được <B>ngữ cảnh và ngữ nghĩa</B> của từ.</>}>{f({ stage: 5 })}</SaSlide>;
    case 'mh-size-problem':
      return <SaSlide lead={<>Để ý: X có <B>4 số</B> nhưng Z chỉ có <B>2 số</B>. Thông thường X và Z có thể khác kích thước, nên chưa thể áp dụng kỹ thuật <B>skip connection</B> (cộng lại).</>}>{f({ stage: 5, spot: 'size' })}</SaSlide>;
    case 'mh-wo-idea':
      return <SaSlide lead={<>Thêm một <B>lớp Linear W<sub>O</sub></B> đưa 2 số về lại 4 số (trọng số minh họa, học được khi huấn luyện).</>}>{f({ stage: 6, panel: 'wo' })}</SaSlide>;
    case 'mh-wo-calc':
      return <SaSlide lead={<>Tính cho "Je": Z = [0.69, 1.16] nhân với W<sub>O</sub> ra <B>Z′ = [0.69, 0, 1.16, 0]</B>.</>}>{f({ stage: 6, panel: 'wo-calc', zpFill: 1 })}</SaSlide>;
    case 'mh-wo-all':
      return <SaSlide lead={<>Mọi từ dùng chung W<sub>O</sub>, nên cả ba từ đều có Z′ gồm <B>4 số</B>, cùng kích thước với X.</>}>{f({ stage: 6, zpFill: 3 })}</SaSlide>;
    case 'mh-res-bypass':
      return <SaSlide lead={<>Giờ kéo thêm một <B>đường tắt</B> đưa X vòng qua Self-Attention, tới thẳng ô cộng. Đường tắt này gọi là <B>Residual Connection</B>.</>}>{f({ stage: 7, zpFill: 3 })}</SaSlide>;
    case 'mh-res-add':
      return <SaSlide lead={<>Ô cộng lấy <B>X cộng Z′</B>: với "Je" ta được [0.89, 0.90, 2.36, 0.60].</>}>{f({ stage: 8, zpFill: 3, rFill: 1, panel: 'add' })}</SaSlide>;
    case 'mh-res-all':
      return <SaSlide lead={<>Làm cho cả ba từ: đầu ra mới <B>R = X + Z′</B>, vẫn 4 số mỗi từ.</>}>{f({ stage: 8, zpFill: 3, rFill: 3 })}</SaSlide>;
    case 'mh-res-keep':
      return <SaSlide lead={<>Vì sao cần đường tắt? Nhờ nó, <B>thông tin gốc của từ không bị mất</B>: Self-Attention chỉ cộng thêm phần điều chỉnh lên trên X.</>}>{f({ stage: 8, zpFill: 3, rFill: 3 })}</SaSlide>;
    case 'mh-res-grad':
      return <SaSlide lead={<>Lý do thứ hai: mạng sâu rất dễ bị <B>vanishing gradient</B>, phần lớn do gradient phải đi qua nhánh có nhiều hàm kích hoạt, mỗi lần qua lại nhỏ đi. Đường tắt cho gradient chạy thẳng về, nên mạng <B>dễ huấn luyện hơn</B>.</>}>{f({ stage: 8, zpFill: 3, rFill: 3, spot: 'grad' })}</SaSlide>;
    case 'mh-summary':
      return <SaSlide lead={<>Tóm lại, phần này gồm: <B>Token Embedding</B>, <B>Positional Encoding</B>, <B>Self-Attention</B> và <B>Residual Connection</B>.</>}>{f({ stage: 8, zpFill: 3, rFill: 3, bandLabels: true })}</SaSlide>;
    case 'mh-heads-stack':
      return <SaSlide lead={<>Ta có thể <B>xếp chồng nhiều Self-Attention</B>, mỗi cái là một <B>head</B> với bộ trọng số riêng, cùng nhìn vào X.</>}>{f({ stage: 4, heads: true })}</SaSlide>;
    case 'mh-heads-out':
      return <SaSlide lead={<>Cùng một X, nhưng mỗi head cho ra một <B>Z khác nhau</B>.</>}>{f({ stage: 5, heads: true })}</SaSlide>;
    case 'mh-heads-idea':
      return (
        <SaSlide lead={<>Trọng số khác nhau nên mỗi head chú ý vào <B>một kiểu quan hệ khác</B> giữa các từ trong cùng một câu.</>}>
          <MhHeadsIdeaSvg uid={uid} />
        </SaSlide>
      );
    case 'mh-heads-init':
      return (
        <SaSlide lead={<>Mỗi head bắt đầu từ <B>trọng số ngẫu nhiên khác nhau</B>, rồi <B>backprop</B> tự tối ưu. Khởi tạo khác nhau giúp các head đi theo <B>những hướng khác nhau</B>.</>}>
          <MhInitSvg />
        </SaSlide>
      );
    case 'mh-heads-expect':
      return (
        <SaSlide lead={<>Đó đúng là điều ta mong muốn, và nhiều nghiên cứu sau này đã <B>xác nhận</B> các head thật sự chuyên biệt hóa.</>}>
          <div className="mx-auto max-w-3xl space-y-3">
            {[
              ['Vaswani và cộng sự, 2017', 'Bài báo Transformer gốc: hình minh họa attention cho thấy các head học những việc khác nhau, nhiều head liên quan đến cấu trúc cú pháp và ngữ nghĩa.'],
              ['Clark và cộng sự, 2019', 'Phân tích BERT: có head chú ý vào từ kế tiếp, vào dấu phân cách, và có head bắt đúng quan hệ cú pháp như tân ngữ của động từ.'],
              ['Voita và cộng sự, 2019', 'Dịch máy: một số ít head đảm nhiệm phần việc chính, như head chú ý vị trí, head cú pháp và head cho từ hiếm.'],
            ].map(([who, what]) => (
              <div key={who} className="rounded-2xl bg-[#F8FAFC] px-5 py-4">
                <div className="font-extrabold text-[#205089]" style={{ fontSize: '16px' }}>{who}</div>
                <div className="text-[#030509]" style={{ fontSize: '15.5px' }}>{what}</div>
              </div>
            ))}
          </div>
        </SaSlide>
      );
    case 'mh-heads-count':
      return (
        <SaSlide lead={<>Kỳ vọng: <B>càng nhiều head</B> càng học được nhiều kiểu quan hệ. Đánh đổi: mỗi head <B>nhỏ lại</B> và thêm một ma trận chú ý riêng cho mỗi head.</>}>
          <MhHeadCountSvg />
        </SaSlide>
      );
    case 'mh-heads-concat':
      return (
        <SaSlide lead={<>Đầu ra của các head được <B>ghép lại</B> thành một vector 6 số (ví dụ cho "Je").</>}>
          <MhConcatSvg uid={uid} showWo={false} />
        </SaSlide>
      );
    case 'mh-heads-wo':
      return (
        <SaSlide lead={<>Rồi đưa qua W<sub>O</sub> ra <B>4 số</B>, cùng kích thước với X nên đường tắt cộng được.</>}>
          <MhConcatSvg uid={uid} showWo />
        </SaSlide>
      );
    case 'mh-heads-summary':
      return <SaSlide lead={<><B>Multi-Head Attention</B>: nhiều Self-Attention chạy song song, mỗi head học một kiểu quan hệ, rồi ghép lại.</>}>{f({ stage: 8, zpFill: 3, rFill: 3, heads: true })}</SaSlide>;
  }
}
