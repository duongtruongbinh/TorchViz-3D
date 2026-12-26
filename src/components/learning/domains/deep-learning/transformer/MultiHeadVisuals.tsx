import {
  B,
  DARK_INK,
  DEEP_BLUE,
  ED_ORANGE,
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
  SaLeadText,
  type SaRows,
  saSub,
  type SaTone,
  SaVec,
} from './shared';
import multiHeadLab from './multiHeadLab.json';
import { Box, Down, Fig, Grid, slide, T, TONES, Vec } from './kit';
import { ENC_EMB, ENC_HEADS, ENC_HEADS_W, ENC_PE, ENC_R, ENC_R_ONE, ENC_ZP, ENC_ZP_ONE, showRows, showWeights, WO_ONE_HEAD } from './transformerNumbers';

// ───────────────── recap of the encoder path, then Residual Connection ─────────────────
// One column per word (StatQuest layout), flow top → bottom. `stage` reveals one more band per slide.
const MH_EMB: SaRows = showRows(ENC_EMB, 1);
const MH_PE: SaRows = showRows(ENC_PE);

// W_O of a single head (2 → 4): z₁ goes to slot 1, z₂ to slot 3
const MH_WO: SaRows = showWeights(WO_ONE_HEAD);
const MH_ZP: SaRows = showRows(ENC_ZP_ONE);
const MH_R: SaRows = showRows(ENC_R_ONE);

// Three heads: each has its own weights, so the same X gives three different Z
const MH_Z_HEADS: ReadonlyArray<SaRows> = ENC_HEADS.map((h) => showRows(h.z));
const MH_ZP_MULTI: SaRows = showRows(ENC_ZP);
const MH_R_MULTI: SaRows = showRows(ENC_R);

const MH_HEAD_TONES: ReadonlyArray<SaTone | undefined> = [
  undefined,
  { fill: '#FCE7EF', stroke: '#D98BAA', text: '#9D3562' },
  { fill: '#E3F0FB', stroke: '#8DB8E6', text: '#2B6CB0' },
];

const MH_UNKNOWN = ['?', '?', '?', '?'] as const;

function MhEncoderFlow({
  uid,
  stage,
  zpFill = 0,
  rFill = 0,
  spot,
  panel,
  heads = false,
}: {
  uid: string;
  stage: number; // 0 words · 1 token emb · 2 + pos enc · 3 X · 4 Self-Attention · 5 Z · 6 Z′ · 7 bypass · 8 R
  zpFill?: number; // words whose Z′ is already computed
  rFill?: number; // words whose R is already computed
  spot?: 'size' | 'keep' | 'grad';
  panel?: 'wo' | 'wo-calc' | 'add';
  heads?: boolean; // faded copies stacked behind Self-Attention and Z (several heads)
}) {
  const colX = [40, 288, 536] as const;
  const CW = 224;
  const cx = (c: number) => colX[c] + CW / 2;
  const dh = heads ? 94 : 0; // room for three stacked Z
  const Y = { word: 26, emb: 88, pe: 156, mix: 143, x: 234, sa: 310, z: 408, zp: 520 + dh, plus: 592 + dh, r: 622 + dh }; // flow runs top → bottom
  // Early slides stop where the flow stops; everything stays anchored at the top
  const height = [72, 142, 210, 288, 394, 462 + dh, panel === 'wo-calc' ? 670 : 572 + dh, 618 + dh, 676 + dh][stage];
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
      <text x="8" y={y + (sub ? -2 : 5)} textAnchor="end" fontSize="14.5" fontWeight="800" fill={color}>{text}</text>
      {sub && <text x="8" y={y + 16} textAnchor="end" fontSize="13.5" fill={MUTED}>{sub}</text>}
    </g>
  );
  const woX = 796;
  const calcLine = (y: number, parts: React.ReactNode, key: string | number) => (
    <text key={key} x={woX} y={y} fontSize="14.5" fill={MUTED} style={SA_NUM}>{parts}</text>
  );
  return (
    <svg viewBox={`-165 0 1165 ${height}`} className="w-full max-w-6xl mx-auto h-auto" role="img" aria-label="Đường đi của câu qua Token Embedding, Positional Encoding, Self-Attention và Residual Connection">
      <defs>
        <marker id={`${uid}-mhA`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
          <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill={gray} />
        </marker>
        <marker id={`${uid}-mhB`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
          <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill={spot === 'keep' ? DEEP_BLUE : '#64748B'} />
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
      {vis(5) && label(Y.z + 21 + (heads ? 46 : 0), 'Z', heads ? 'mỗi head 2 số' : '2 số mỗi từ', DEEP_BLUE)}
      {vis(7) && label(Y.plus, 'Residual Connection', undefined, '#475569')}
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
                <SaVec x={x0} y={Y.emb} values={MH_EMB[c]} word={c} pitch={54} />
              </g>
            )}
            {vis(2) && (
              <g>
                {plusNode(mid, Y.mix, `p${c}`)}
                <SaVec x={x0} y={Y.pe} values={MH_PE[c]} word={c} pitch={54} tone={MH_PE_TONE} />
              </g>
            )}
            {vis(3) && (
              <g>
                {arrowUp(mid, Y.pe + 46, Y.x - 4, `a3${c}`)}
                <SaVec x={x0} y={Y.x} values={SA_X[c]} word={c} pitch={54} strong={spot === 'size' || spot === 'keep'} />
              </g>
            )}
            {vis(4) && (
              <g>
                {heads && [2, 1].map((k) => (
                  <rect key={`hb${k}`} x={mid - 86 + k * 9} y={Y.sa + k * 8} width="172" height="70" rx="14" fill="#ECF8EC" stroke="#3FA34D" strokeWidth="2" opacity={k === 1 ? 0.6 : 0.35} />
                ))}
                {arrowUp(mid, Y.x + 46, Y.sa - 4, `a4${c}`)}
                <rect x={mid - 86} y={Y.sa} width="172" height="70" rx="14" fill="#ECF8EC" stroke="#3FA34D" strokeWidth="2.2" />
                <text x={mid} y={Y.sa + 21} textAnchor="middle" fontSize="14" fontWeight="700" fill="#2F7D3A">Self-Attention</text>
                {(['q', 'k', 'v'] as const).map((r, i) => (
                  <text key={r} x={mid - 46 + i * 46} y={Y.sa + 53} textAnchor="middle" fontSize="23" fontWeight="800" fill={SA_ROLE[r].color}>{r.toUpperCase()}</text>
                ))}
              </g>
            )}
            {vis(5) && (
              <g>
                {arrowUp(mid, Y.sa + (heads ? 88 : 74), Y.z - 4, `a5${c}`)}
                {heads ? (
                  MH_Z_HEADS.map((z, k) => (
                    <SaVec key={`hz${k}`} x={mid - 58} y={Y.z + k * 47} values={z[c]} word={c} tone={MH_HEAD_TONES[k]} pitch={54} />
                  ))
                ) : (
                  <SaVec x={mid - 58} y={Y.z} values={SA_Z[c]} word={c} pitch={54} strong={spot === 'size'} />
                )}
              </g>
            )}
            {vis(6) && (
              <g>
                {arrowUp(mid, Y.z + 46 + dh, Y.zp - 4, `a6${c}`)}
                <text x={mid - 12} y={Y.zp - 27} textAnchor="end" fontSize="14" fontWeight="800" fill={DEEP_BLUE}>{'× '}{saSub('W', 'O')}</text>
                <SaVec x={x0} y={Y.zp} values={zpVals} word={c} pitch={54} />
              </g>
            )}
            {vis(7) && (
              <g>
                {arrowUp(mid, Y.zp + 46, Y.plus - 13, `a7${c}`)}
                {plusNode(mid, Y.plus, `rp${c}`)}
                <path d={`M ${x0} ${Y.x + 21} H ${x0 - 14} V ${Y.plus} H ${mid - 14}`} fill="none" stroke={spot === 'keep' ? DEEP_BLUE : '#64748B'} strokeWidth={spot === 'keep' ? 3.4 : 2.4} strokeLinejoin="round" markerEnd={`url(#${uid}-mhB)`} />
              </g>
            )}
            {vis(8) && (
              <g>
                {arrowUp(mid, Y.plus + 13, Y.r - 4, `a8${c}`)}
                <SaVec x={x0} y={Y.r} values={rVals} word={c} pitch={54} strong={rFill > c} />
              </g>
            )}
            {spot === 'grad' && (
              <path d={`M ${mid - 14} ${Y.plus} H ${x0 - 14} V ${Y.x + 21} H ${x0 - 2}`} fill="none" stroke={SA_PROBLEM} strokeWidth="3.2" strokeDasharray="7 5" strokeLinejoin="round" markerEnd={`url(#${uid}-mhR)`} />
            )}
          </g>
        );
      })}
      {spot === 'size' && (
        <g fontSize="15" fontWeight="800" fill={SA_PROBLEM}>
          <text x={colX[2] + CW + 16} y={Y.x + 27}>← 4 số</text>
          <text x={colX[2] + CW + 16} y={Y.z + 27}>← 2 số</text>
        </g>
      )}
      {spot === 'grad' && (
        <g>
          <text x={woX} y="430" fontSize="15" fontWeight="800" fill={SA_PROBLEM}>gradient</text>
          <text x={woX} y="454" fontSize="14.5" fill={MUTED}>chạy ngược từ dưới lên,</text>
          <text x={woX} y="476" fontSize="14.5" fill={MUTED}>theo đường tắt về thẳng X</text>
        </g>
      )}

      {/* right-hand panel: W_O and hand computations for "Je" */}
      {(panel === 'wo' || panel === 'wo-calc') && (
        <g>
          <text x={woX} y="402" fontSize="15" fontWeight="800" fill={DARK_INK}>{saSub('W', 'O')} (2 × 4)</text>
          {MH_WO.map((r, i) => (
            <SaVec key={`wo${i}`} x={woX} y={420 + i * 50} values={r} word={0} pitch={44} tone={SA_WEIGHT_TONE} size={14} />
          ))}
        </g>
      )}
      {panel === 'wo-calc' && (
        <g>
          <text x={woX} y="544" fontSize="14.5" fontWeight="800" fill={DARK_INK}>Z′ của "Je"</text>
          {[0, 1, 2, 3].map((k) =>
            calcLine(
              572 + k * 28,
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

// The outputs of the heads are concatenated, then W_O brings them back to 4 numbers
// Decoder only: the Residual Connection that follows, on the same figure
type MhConcatAdd = { name: string; values: readonly string[]; outName: string; out: readonly string[] };

export function MhConcatSvg({ uid, showWo, label, zHeads, zOut, add }: { uid: string; showWo: boolean; label?: string; zHeads?: ReadonlyArray<readonly string[]>; zOut?: readonly string[]; add?: MhConcatAdd }) {
  const c = 0; // "Je" (or the Decoder token passed through `label`)
  const headZ = (k: number) => zHeads?.[k] ?? MH_Z_HEADS[k][c];
  const outZ = zOut ?? MH_ZP_MULTI[c];
  const x0 = 250;
  const seg = 120; // width of one head output (2 numbers, pitch 56)
  const arr = `${uid}-mhC`;
  const heads = ['Head 1', 'Head 2', 'Head 3'] as const;
  const headTone = (k: number) => MH_HEAD_TONES[k] ?? SA_WORD_COLORS[c];
  const midX = x0 + (seg * 3) / 2;
  return (
    <svg viewBox={`40 0 680 ${add ? 560 : showWo ? 376 : 270}`} className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Đầu ra của ba head được ghép lại thành 6 số, rồi qua W_O ra 4 số">
      <defs>
        <marker id={arr} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
          <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill="#94A3B8" />
        </marker>
      </defs>
      <text x={midX} y="22" textAnchor="middle" fontSize="15" fontWeight="800" fill={SA_WORD_COLORS[c].text}>{label ?? 'Của từ "Je"'}</text>

      {/* each head's own output */}
      <text x="226" y="84" textAnchor="end" fontSize="14" fontWeight="800" fill={DARK_INK}>Đầu ra từng head</text>
      <text x="226" y="102" textAnchor="end" fontSize="13" fill={MUTED}>mỗi head 2 số</text>
      {heads.map((h, k) => (
        <g key={h}>
          <text x={x0 + k * seg + seg / 2} y="54" textAnchor="middle" fontSize="13" fontWeight="800" fill={headTone(k).text}>{h}</text>
          <SaVec x={x0 + k * seg} y={66} values={headZ(k)} word={c} pitch={56} tone={MH_HEAD_TONES[k]} />
          <line x1={x0 + k * seg + seg / 2} y1="112" x2={x0 + k * seg + seg / 2} y2="156" stroke="#94A3B8" strokeWidth="2.2" markerEnd={`url(#${arr})`} />
        </g>
      ))}

      {/* concatenated row */}
      <text x="226" y="190" textAnchor="end" fontSize="14" fontWeight="800" fill={DARK_INK}>Ghép lại</text>
      <text x="226" y="208" textAnchor="end" fontSize="13" fill={MUTED}>nối 3 × 2 = 6 số</text>
      {heads.map((h, k) => (
        <SaVec key={`cc${h}`} x={x0 + k * seg} y={166} values={headZ(k)} word={c} pitch={56} tone={MH_HEAD_TONES[k]} />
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
          <text x="226" y="337" textAnchor="end" fontSize="14" fontWeight="800" fill={DEEP_BLUE}>Z′</text>
          <text x="226" y="355" textAnchor="end" fontSize="13" fill={MUTED}>4 số, cùng cỡ với {add?.name ?? 'X'}</text>
          <SaVec x={midX - 116} y={318} values={outZ} word={c} pitch={56} strong={!add} />
          {add && (
            <g>
              <text x={midX} y="384" textAnchor="middle" fontSize="20" fontWeight="800" fill="#475569">+</text>
              <text x="226" y="419" textAnchor="end" fontSize="14" fontWeight="800" fill={DARK_INK}>{add.name}</text>
              <SaVec x={midX - 116} y={394} values={add.values} word={c} pitch={56} tone={ED_ORANGE} />
              <line x1={midX} y1="440" x2={midX} y2="468" stroke="#94A3B8" strokeWidth="2.2" markerEnd={`url(#${arr})`} />
              <text x="226" y="497" textAnchor="end" fontSize="14" fontWeight="800" fill={DEEP_BLUE}>{add.outName}</text>
              <SaVec x={midX - 116} y={472} values={add.out} word={c} pitch={56} strong />
            </g>
          )}
        </g>
      )}
    </svg>
  );
}

function MhInitSvg() {
  const rows = [
    { name: 'Head 1', color: '#B83280', text: 'kiểu quan hệ thứ nhất' },
    { name: 'Head 2', color: '#2B6CB0', text: 'kiểu quan hệ thứ hai' },
    { name: 'Head 3', color: '#2F855A', text: 'kiểu quan hệ thứ ba' },
  ] as const;
  const mats = [
    { k: 'q', label: 'W_Q' },
    { k: 'k', label: 'W_K' },
    { k: 'v', label: 'W_V' },
  ] as const;
  const shade = (i: number, m: number, c: number, r: number) => ((i * 7 + m * 13 + c * 5 + r * 11 + i * m * 3) % 9) / 9;
  return (
    <svg viewBox="0 0 800 450" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Mỗi head khởi tạo ngẫu nhiên khác nhau, backprop tối ưu, rồi mỗi head chuyên một kiểu quan hệ">
      <defs>
        <marker id="tr-mh-init-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
          <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill="#64748B" />
        </marker>
      </defs>
      <text x="215" y="30" textAnchor="middle" fontSize="15" fontWeight="800" fill={DARK_INK}>Lúc đầu: trọng số ngẫu nhiên</text>
      <text x="215" y="50" textAnchor="middle" fontSize="13.5" fill={MUTED}>mỗi head một bộ khác nhau</text>
      <text x="640" y="30" textAnchor="middle" fontSize="15" fontWeight="800" fill={DARK_INK}>Sau huấn luyện</text>
      <text x="640" y="50" textAnchor="middle" fontSize="13.5" fill={MUTED}>mỗi head chuyên một kiểu quan hệ</text>
      {rows.map((row, i) => {
        const y0 = 84 + i * 122;
        return (
          <g key={row.name}>
            <text x="20" y={y0 + 40} fontSize="15" fontWeight="800" fill={row.color}>{row.name}</text>
            {mats.map((m, mi) => {
              const x0 = 116 + mi * 92;
              const color = SA_ROLE[m.k].color;
              return (
                <g key={m.k}>
                  <rect x={x0 - 4} y={y0 - 4} width="45" height="83" rx="10" fill="#F8FAFC" />
                  {[0, 1, 2, 3].map((r) => [0, 1].map((c) => (
                    <rect key={`${r}${c}`} x={x0 + c * 19} y={y0 + r * 19} width="17" height="17" rx="4" fill={color} opacity={0.12 + 0.7 * shade(i, mi, c, r)} />
                  )))}
                  <text x={x0 + 18} y={y0 + 98} textAnchor="middle" fontSize="14" fontWeight="800" fill={color}>{saSub('W', m.label.slice(2), color)}</text>
                </g>
              );
            })}
            <line x1="400" y1={y0 + 34} x2="470" y2={y0 + 34} stroke="#64748B" strokeWidth="2.4" markerEnd="url(#tr-mh-init-arr)" />
            <text x="435" y={y0 + 22} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#475569">backprop</text>
            <rect x="490" y={y0 + 12} width="300" height="44" rx="14" fill="#FFFFFF" stroke={row.color} strokeWidth="2" />
            <text x="640" y={y0 + 40} textAnchor="middle" fontSize="14.5" fontWeight="700" fill={row.color}>{row.text}</text>
          </g>
        );
      })}
    </svg>
  );
}

// d_model divided between the heads: 3 heads × 2 numbers of the example above, next to an even split into 2 heads
const HEAD_TONES = ['green', 'pink', 'sky'] as const;

function MhSplitSvg() {
  const cols = [
    { cx: 310, n: 3, t: 'Ví dụ trong bài, 3 head', sum: '3 × 2 = 6 số', wo: '(6 → 4)' },
    { cx: 690, n: 2, t: 'Chia đều, 2 head', sum: '2 × 2 = 4 số, bằng X', wo: '(4 → 4)' },
  ] as const;
  const w = 100; // one head output: 2 numbers, pitch 46
  const rowLabel = (y: number, t: string) => <T x={112} y={y} anchor="end" weight={800}>{t}</T>;
  return (
    <Fig h={420} label="Ba head mỗi head 2 số ghép thành 6 số, hai head mỗi head 2 số ghép lại vừa đúng 4 số">
      {rowLabel(77, 'X của "Je"')}
      {rowLabel(187, 'Z từng head')}
      {rowLabel(277, 'Ghép lại')}
      {cols.map(({ cx, n, t, sum, wo }) => {
        const gap = 14;
        const hx = (k: number) => cx - (n * w + (n - 1) * gap) / 2 + k * (w + gap);
        return (
          <g key={t}>
            <T x={cx} y={26} size={17} weight={800} color={DEEP_BLUE}>{t}</T>
            <Vec x={cx - 96} y={50} v={SA_X[0]} pitch={46} />
            {HEAD_TONES.slice(0, n).map((tone, k) => (
              <g key={tone}>
                <Down x={hx(k) + w / 2} y1={98} y2={134} />
                <T x={hx(k) + w / 2} y={153} size={14} weight={800} color={TONES[tone].text}>Head {k + 1}</T>
                <Vec x={hx(k)} y={161} v={MH_Z_HEADS[k][0]} tone={tone} pitch={46} />
                <Down x={hx(k) + w / 2} y1={209} y2={245} />
                <Vec x={cx - (n * w) / 2 + k * w} y={251} v={MH_Z_HEADS[k][0]} tone={tone} pitch={46} />
              </g>
            ))}
            <T x={cx} y={316} size={16} weight={800} color={n === 2 ? DEEP_BLUE : DARK_INK}>{sum}</T>
            <Down x={cx} y1={326} y2={350} />
            <rect x={cx - 84} y={354} width="168" height="30" rx="15" fill={SA_WEIGHT.fill} stroke={SA_WEIGHT.stroke} strokeWidth="1.6" />
            <text x={cx} y={374} textAnchor="middle" fontSize="15" fontWeight="800" fill={SA_WEIGHT.text}>{'× '}{saSub('W', 'O')}{` ${wo}`}</text>
          </g>
        );
      })}
      <T x={690} y={408} size={14} weight={500} color={MUTED}>vẫn giữ để trộn kết quả của hai head</T>
    </Fig>
  );
}

// One 4 × 4 W_Q is the W_Q of two heads side by side, so Q can be computed once and then cut
const MH_WQ_BOTH = showWeights(ENC_HEADS_W[0].q.map((row, i) => [...row, ...ENC_HEADS_W[1].q[i]]));
const MH_Q_HEADS = ENC_HEADS.slice(0, 2).map((h) => showRows(h.q)[0]);

function MhCutSvg() {
  const tone = (k: number) => TONES[HEAD_TONES[k]];
  return (
    <Fig h={300} label="X nhân W_Q ra Q gồm 4 số, hai số đầu cho head 1, hai số sau cho head 2">
      <T x={116} y={62} weight={800}>X của "Je"</T>
      <Vec x={20} y={104} v={SA_X[0]} pitch={46} />
      <T x={232} y={132} size={22}>×</T>
      <text x="372" y="22" textAnchor="middle" fontSize="15" fontWeight="800" fill={DARK_INK}>{saSub('W', 'Q')} (4 × 4)</text>
      <Grid x={260} y={36} rows={4} cols={4} cw={52} ch={40} cell={(i, j) => ({ t: MH_WQ_BOTH[i][j], fill: tone(j < 2 ? 0 : 1).fill, color: tone(j < 2 ? 0 : 1).text })} />
      <T x={515} y={132} size={22}>=</T>
      <T x={654} y={62} weight={800}>Q của "Je", 4 số</T>
      {MH_Q_HEADS.map((q, k) => {
        const x = 546 + k * 108; // half of Q, 108 wide
        const hx = x + (k ? 22 : -22);
        return (
          <g key={HEAD_TONES[k]}>
            <Vec x={x} y={104} v={q} tone={HEAD_TONES[k]} pitch={50} />
            <Down x={x + 54} y1={152} y2={206} />
            <Vec x={hx} y={214} v={q} tone={HEAD_TONES[k]} pitch={50} strong />
            <T x={hx + 54} y={280} weight={800} color={tone(k).text}>Head {k + 1}</T>
          </g>
        );
      })}
      <line x1="654" y1="92" x2="654" y2="268" stroke="#64748B" strokeWidth="2" strokeDasharray="6 5" />
    </Fig>
  );
}

// W_Q of the original Transformer (d_model = 512): the same square, whole or cut into 8 strips
function MhSameParamsSvg() {
  const side = 224;
  const strip = side / 8;
  const y0 = 62;
  return (
    <Fig h={370} label="W_Q của 1 head 512 × 512 và của 8 head, mỗi head 512 × 64, đều có 262 144 tham số">
      {[
        { cx: 250, t: '1 head', size: '512 × 512', n: 1 },
        { cx: 650, t: '8 head, mỗi head 64 số', size: '8 × (512 × 64)', n: 8 },
      ].map(({ cx, t, size, n }) => (
        <g key={t}>
          <T x={cx} y={26} size={17} weight={800}>{t}</T>
          {n === 1
            ? <Box x={cx - side / 2} y={y0} w={side} h={side} rx={10} t={saSub('W', 'Q')} size={22} tone="blue" />
            : Array.from({ length: n }, (_, k) => <Box key={k} x={cx - side / 2 + k * strip + 1.5} y={y0} w={strip - 3} h={side} rx={6} t={k + 1} size={14} tone="blue" />)}
          <T x={cx} y={y0 + side + 32} size={15} weight={600} color={MUTED}>{size}</T>
          <T x={cx} y={y0 + side + 58} size={18} weight={800} color={DEEP_BLUE}>{'262\u00a0144 tham số'}</T>
        </g>
      ))}
    </Fig>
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
      <text x={x0} y="24" fontSize="14" fill={MUTED}>mỗi ô là một head 64 số, cả thanh dài bằng d_model</text>
      {rows.map((r, i) => {
        const y = 48 + i * 56;
        const w = (r.d / r.h) * k;
        return (
          <g key={r.name}>
            <text x="20" y={y + 18} fontSize="14.5" fontWeight="800" fill={DARK_INK}>{r.name}</text>
            <text x="20" y={y + 36} fontSize="13.5" fill={MUTED}>{r.h} head × 64 = {r.d}</text>
            {Array.from({ length: r.h }).map((_, j) => (
              <rect key={j} x={x0 + j * w} y={y} width={w - 3} height="34" rx="7" fill={r.tone} opacity={0.18 + 0.5 * ((j % 3) / 2)} />
            ))}
            <text x={x0 + r.d * k + 12} y={y + 23} fontSize="15" fontWeight="800" fill={r.tone === DEEP_BLUE ? DEEP_BLUE : MUTED}>{r.h} head</text>
          </g>
        );
      })}
      <text x="20" y="334" fontSize="14" fill={MUTED}>Nhiều head dư thừa có thể cắt bỏ mà ít ảnh hưởng (Michel và cộng sự, 2019).</text>
    </svg>
  );
}

// Attention matrices of the 4-head model trained in the Multi-Head lab (output of its code page)
const { words: LAB_WORDS, attention: LAB_ATTENTION } = multiHeadLab;
const LAB_CW = 37;

/** Rows of attention weights: darker means larger, weights from 0.1 up are written out. */
function LabWeights({ x, y, rows, labels }: { x: number; y: number; rows: ReadonlyArray<readonly number[]>; labels: readonly string[] }) {
  return (
    <g>
      {LAB_WORDS.map((w, j) => <T key={`c${j}`} x={x + j * LAB_CW + LAB_CW / 2} y={y - 8} size={12} weight={600}>{w}</T>)}
      {rows.map((row, i) => (
        <g key={`r${i}`}>
          <T x={x - 8} y={y + i * 33 + 21} size={13} weight={600} anchor="end">{labels[i]}</T>
          {row.map((v, j) => (
            <g key={`c${j}`}>
              <rect x={x + j * LAB_CW} y={y + i * 33} width={LAB_CW - 2} height={31} rx="4" fill={DEEP_BLUE} fillOpacity={Math.max(0.04, v)} />
              {v >= 0.1 && <T x={x + j * LAB_CW + LAB_CW / 2 - 1} y={y + i * 33 + 20} size={12} color={v > 0.65 ? '#FFFFFF' : DARK_INK}>{v.toFixed(2)}</T>}
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}

const LabMatrices = () => (
  <Fig h={800} label="Ma trận Attention 10 × 10 của bốn head cho cùng một câu, mỗi head tập trung vào những ô khác nhau">
    {LAB_ATTENTION.map((rows, h) => {
      const x = 66 + (h % 2) * 454;
      const y = 54 + Math.floor(h / 2) * 408;
      return (
        <g key={`h${h}`}>
          <T x={x + LAB_CW * 5} y={y - 32} size={16} weight={800} color={DEEP_BLUE}>Head {h + 1}</T>
          <LabWeights x={x} y={y} rows={rows} labels={LAB_WORDS} />
        </g>
      );
    })}
  </Fig>
);

const LabHerRows = () => (
  <Fig w={460} h={160} max="max-w-xl" label="Hàng của từ her trong ma trận Attention của bốn head">
    <LabWeights x={74} y={24} rows={LAB_ATTENTION.map((m) => m[9])} labels={['Head 1', 'Head 2', 'Head 3', 'Head 4']} />
  </Fig>
);

const flow = (lead: React.ReactNode, props: Omit<React.ComponentProps<typeof MhEncoderFlow>, 'uid'>) => slide(lead, (uid) => <MhEncoderFlow uid={uid} {...props} />);

export const MULTI_HEAD_SLIDES = {
  'mhl-matrices': () => <LabMatrices />,
  'mhl-her': () => <LabHerRows />,
  'mh-recap-sentence': flow(<>Cùng nhìn lại đường đi của câu <B>"Je suis étudiant"</B> qua các node đã học.</>, { stage: 0 }),
  'mh-recap-emb': flow(<><B>Token Embedding</B> đổi mỗi từ thành một <B>vector</B>.</>, { stage: 1 }),
  'mh-recap-pos': flow(<><B>Positional Encoding</B> cộng thêm giá trị riêng của <B>từng vị trí</B>, nên đảo thứ tự từ là ra vector khác.</>, { stage: 2 }),
  'mh-recap-x': flow(<>Cộng lại ta được <B>X</B>, mang cả nghĩa lẫn vị trí của từng từ.</>, { stage: 3 }),
  'mh-recap-sa': flow(<>X đi vào <B>Self-Attention</B> để mỗi từ biết cần chú ý vào những từ nào. Ba hộp là <B>cùng một</B> Self-Attention.</>, { stage: 4 }),
  'mh-recap-z': flow(<>Ra khỏi Self-Attention, mỗi từ có <B>2 số mới</B> đã trộn thông tin của cả câu.</>, { stage: 5 }),
  'mh-size-problem': flow(<>X có <B>4 số</B> nhưng Z chỉ có <B>2 số</B>, nên chưa thể cộng hai vector này với nhau.</>, { stage: 5, spot: 'size' }),
  'mh-wo-idea': flow(<>Thêm một <B>lớp Linear W<sub>O</sub></B> để đưa 2 số về lại 4 số.</>, { stage: 6, panel: 'wo' }),
  'mh-wo-calc': flow(<>Với "Je", Z nhân W<sub>O</sub> ra <B>Z′</B> gồm 4 số.</>, { stage: 6, panel: 'wo-calc', zpFill: 1 }),
  'mh-wo-all': flow(<>Mọi từ <B>dùng chung W<sub>O</sub></B>, nên từ nào cũng có Z′ cùng kích thước với X.</>, { stage: 6, zpFill: 3 }),
  'mh-res-bypass': flow(<>Giờ kéo một <B>đường tắt</B> đưa X vòng qua Self-Attention tới thẳng ô cộng. Đường này gọi là <B>Residual Connection</B>.</>, { stage: 7, zpFill: 3 }),
  'mh-res-add': flow(<>Ô cộng lấy <B>X cộng Z′</B> theo từng số.</>, { stage: 8, zpFill: 3, rFill: 1, panel: 'add' }),
  'mh-res-all': flow(<>Làm tương tự cho cả ba từ, ta được đầu ra mới <B>R</B>, vẫn 4 số mỗi từ.</>, { stage: 8, zpFill: 3, rFill: 3 }),
  'mh-res-keep': flow(<>Nhờ đường tắt, <B>thông tin gốc của từ</B> vẫn còn nguyên. Self-Attention chỉ cộng thêm phần điều chỉnh lên X.</>, { stage: 8, zpFill: 3, rFill: 3, spot: 'keep' }),
  'mh-res-grad': flow(<>Đường tắt còn giúp huấn luyện. Qua mạng sâu, gradient là tích của rất nhiều đạo hàm nên dễ <B>tiêu biến</B>. Đi theo phép cộng, nó <B>về thẳng X</B>.</>, { stage: 8, zpFill: 3, rFill: 3, spot: 'grad' }),
  'mh-summary': flow(<>Đây là toàn bộ đường đi với <B>một Self-Attention</B>, từ câu gốc đến R.</>, { stage: 8, zpFill: 3, rFill: 3 }),
  'mh-heads-stack': flow(<>Ta có thể dùng <B>nhiều Self-Attention</B> cùng nhìn vào X. Mỗi cái là một <B>head</B> với bộ trọng số riêng.</>, { stage: 4, heads: true }),
  'mh-heads-out': flow(<>Cùng một X, nhưng mỗi head cho ra một <B>Z khác nhau</B>.</>, { stage: 5, heads: true }),
  'mh-heads-idea': slide(<>Trọng số khác nhau nên mỗi head chú ý vào <B>một kiểu quan hệ khác</B> giữa các từ trong cùng một câu.</>, (uid) => <MhHeadsIdeaSvg uid={uid} />),
  'mh-heads-init': slide(<>Mỗi head bắt đầu từ <B>trọng số ngẫu nhiên khác nhau</B>, nên khi backprop tối ưu, các head có thể đi theo những hướng khác nhau.</>, <MhInitSvg />),
  'mh-heads-expect': slide(<>Các nghiên cứu sau này tìm thấy những head <B>chuyên biệt hóa</B> như vậy trong mô hình đã huấn luyện.</>, (
    <div className="mx-auto max-w-3xl space-y-3">
      {[
        ['Vaswani và cộng sự, 2017', 'Hình minh họa trong bài báo Transformer gốc cho thấy các head làm những việc khác nhau, nhiều head liên quan đến cấu trúc của câu.'],
        ['Clark và cộng sự, 2019', 'Trong BERT có head chú ý vào từ kế tiếp, vào token phân cách, và có head bắt đúng quan hệ như tân ngữ của động từ.'],
        ['Voita và cộng sự, 2019', 'Trong mô hình dịch máy, một số ít head làm phần việc chính, gồm head vị trí, head cú pháp và head cho từ hiếm.'],
      ].map(([who, what]) => (
        <div key={who} className="rounded-2xl bg-[#F8FAFC] px-5 py-4">
          <div className="font-extrabold text-[#205089]" style={{ fontSize: '16px' }}>{who}</div>
          <div className="text-[#030509]" style={{ fontSize: '15.5px' }}>{what}</div>
        </div>
      ))}
    </div>
  )),
  'mh-heads-count': slide(<><B>Càng nhiều head</B> thì càng có thể học nhiều kiểu quan hệ. Các mô hình này giữ mỗi head ở 64 chiều, nên muốn thêm head thì phải tăng d<sub>model</sub>.</>, <MhHeadCountSvg />),
  'mh-heads-concat': slide(<>Đầu ra của các head được <B>ghép lại</B> thành một vector 6 số.</>, (uid) => <MhConcatSvg uid={uid} showWo={false} />),
  'mh-heads-wo': slide(<>W<sub>O</sub> đưa 6 số về <B>4 số</B>, cùng kích thước với X nên đường tắt cộng được.</>, (uid) => <MhConcatSvg uid={uid} showWo />),
  'mh-heads-summary': flow(<>Nhiều Self-Attention chạy song song rồi ghép lại như vậy gọi là <B>Multi-Head Attention</B>.</>, { stage: 8, zpFill: 3, rFill: 3, heads: true }),
  'mh-heads-split': slide(<>Số chiều của X gọi là <B>d<sub>model</sub></B>, ở đây là 4. Mô hình thật thường <B>chia đều</B> d<sub>model</sub> cho các head, nên ghép lại là vừa đủ.</>, <MhSplitSvg />),
  'mh-heads-cut': slide(<>Chỗ được cắt là <B>Q</B>, không phải X. Mỗi head vẫn nhìn cả X, vì X nhân W<sub>Q</sub> ra Q đủ 4 số rồi mới cắt cho hai head. K và V cũng được cắt như vậy.</>, (
    <>
      <MhCutSvg />
      <SaLeadText>Q dài bằng X, nên ngay từ đầu cần chọn số chiều của X <B>chia hết cho số head</B>. Transformer gốc chọn 512 chiều và 8 head, mỗi head được 64 số.</SaLeadText>
    </>
  )),
  'mh-heads-params': slide(<>Vì chia đều nên thêm head <B>không thêm tham số</B>. Đổi lại, mỗi head có ít chiều hơn. Đây là W<sub>Q</sub> khi d<sub>model</sub> = 512 như Transformer gốc.</>, <MhSameParamsSvg />),
};
