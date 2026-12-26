import { MhConcatSvg } from './MultiHeadVisuals';
import {
  B,
  DARK_INK,
  DEEP_BLUE,
  ED_BLUE,
  ED_NEUTRAL,
  ED_ORANGE,
  EdMarker,
  edRole,
  EdWordChip,
  MH_PE_TONE,
  MUTED,
  SA_NUM,
  SA_ROLE,
  SA_WORD_COLORS,
  SA_WORDS,
  SA_X,
  type SaRole,
  type SaRows,
  saSub,
  SaVec,
} from './shared';
import { slide } from './kit';
import {
  argmax,
  CROSS_HEADS,
  CROSS_HEADS_W,
  CROSS_R,
  CROSS_ZP,
  DEC_EMB,
  DEC_INPUT,
  DEC_MLP,
  DEC_OUT,
  DEC_PE,
  DEC_R,
  DEC_SELF,
  DEC_TARGET,
  DEC_X,
  DEC_ZP,
  EN_VOCAB,
  ENC_MLP,
  ENC_OUT,
  ENC_R,
  LOGITS,
  PROBS,
  showProducts,
  showRows,
  showWeights,
  transpose,
} from './transformerNumbers';

// ───────────────── Encoder and Decoder ─────────────────
const ED_ENC_BANDS = ['Token Embedding', 'Positional Encoding', 'Self-Attention', 'Residual Connection', 'MLP', 'Residual Connection'] as const;
const ED_ENC_BAND_Y = [118, 170, 222, 274, 326, 378] as const;

const ED_DEC_BANDS = ['Token Embedding', 'Positional Encoding', 'Các khối chú ý và MLP', 'Chọn từ kế tiếp'] as const;
const ED_BAND_Y = [126, 200, 274, 348] as const;

const ED_ENC_OUT: SaRows = showRows(ENC_OUT);
const ED_EOS_VEC = showRows([DEC_EMB[0]])[0];
const ED_OUT_VOCAB = EN_VOCAB;

function EdArchSvg({
  uid,
  decoder = false,
}: {
  uid: string;
  decoder?: boolean; // the Decoder next to the Encoder, otherwise what the Encoder is for
}) {
  const arr = `${uid}-edA`;
  const gray = '#94A3B8';
  const orange = { fill: '#FDEBD3', stroke: '#F0A04B', text: '#B45309' };
  const band = (x: number, y: number, label: string, dashed = false, h = 46) => (
    <g key={`${x}${y}`}>
      <rect x={x} y={y} width="320" height={h} rx="14" fill="#FFFFFF" stroke={dashed ? '#CBD5E1' : '#D5DEEA'} strokeWidth="1.8" strokeDasharray={dashed ? '6 5' : undefined} />
      <text x={x + 160} y={y + h / 2 + 6} textAnchor="middle" fontSize="15" fontWeight="700" fill={dashed ? MUTED : DARK_INK}>{label}</text>
    </g>
  );
  const down = (x: number, y1: number, y2: number, key: string) => (
    <line key={key} x1={x} y1={y1} x2={x} y2={y2} stroke={gray} strokeWidth="2.2" markerEnd={`url(#${arr})`} />
  );
  return (
    <svg viewBox="0 0 900 640" className="w-full max-w-5xl mx-auto h-auto" role="img" aria-label="Encoder và Decoder của Transformer">
      <defs>
        <marker id={arr} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
          <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill={gray} />
        </marker>
      </defs>

      {/* ── Encoder ── */}
      <g>
        {SA_WORDS.map((w, i) => (
          <g key={w}>
            <rect x={58 + i * 110} y="22" width="104" height="32" rx="12" fill={SA_WORD_COLORS[i].fill} />
            <text x={110 + i * 110} y="44" textAnchor="middle" fontSize="15" fontWeight="800" fill={SA_WORD_COLORS[i].text}>{w}</text>
          </g>
        ))}
        {down(220, 58, 68, 'ea')}
        <rect x="20" y="70" width="400" height="360" rx="24" fill="#FFFBEA" stroke="#F3C6D3" strokeWidth="2.6" />
        <text x="44" y="104" fontSize="22" fontWeight="800" fill={DARK_INK}>Encoder</text>
        {ED_ENC_BANDS.map((b, i) => band(60, ED_ENC_BAND_Y[i], b, false, 36))}
        {[0, 1, 2, 3, 4].map((i) => down(220, ED_ENC_BAND_Y[i] + 38, ED_ENC_BAND_Y[i + 1] - 2, `eb${i}`))}
        {down(220, 432, 462, 'ec')}
        <text x="100" y="494" textAnchor="end" fontSize="13.5" fontWeight="800" fill={DARK_INK}>Output của</text>
        <text x="100" y="512" textAnchor="end" fontSize="13.5" fontWeight="800" fill={DARK_INK}>Encoder</text>
        {ED_ENC_OUT.map((row, i) => (
          <SaVec key={`er${i}`} x={112} y={470 + i * 52} values={row} word={i} pitch={52} />
        ))}
      </g>

      {/* ── what the Encoder is for ── */}
      {!decoder && (
        <g>
          <text x="650" y="120" textAnchor="middle" fontSize="19" fontWeight="800" fill={DEEP_BLUE}>"Je" trước và sau Encoder</text>
          <text x="530" y="180" fontSize="14.5" fontWeight="800" fill={DARK_INK}>Vào, chỉ biết "Je"</text>
          <SaVec x={530} y={192} values={SA_X[0]} word={0} pitch={56} />
          <text x="530" y="256" fontSize="14" fill={MUTED}>X, nghĩa của từ cộng vị trí</text>
          <line x1="646" y1="282" x2="646" y2="326" stroke={gray} strokeWidth="2.4" markerEnd={`url(#${arr})`} />
          <text x="530" y="366" fontSize="14.5" fontWeight="800" fill={DARK_INK}>Ra, biết cả câu</text>
          <SaVec x={530} y={378} values={ED_ENC_OUT[0]} word={0} pitch={56} strong />
          <text x="530" y="444" fontSize="14" fill={MUTED}>đã trộn thông tin của "suis", "étudiant"</text>
        </g>
      )}

      {/* ── Decoder frame ── */}
      {decoder && (
        <g>
              <rect x="620" y="22" width="120" height="32" rx="12" fill={orange.fill} stroke={orange.stroke} strokeWidth="1.6" />
              <text x="680" y="44" textAnchor="middle" fontSize="15" fontWeight="800" fill={orange.text}>{'<EOS>'}</text>
          {down(680, 58, 68, 'da')}
          <rect x="480" y="70" width="400" height="360" rx="24" fill="#EEF6FF" stroke="#BBD3F2" strokeWidth="2.6" />
          <text x="504" y="104" fontSize="22" fontWeight="800" fill={DARK_INK}>Decoder</text>
          {ED_DEC_BANDS.map((b, i) => band(520, ED_BAND_Y[i], b, i >= 2))}
          {[0, 1, 2].map((i) => down(680, ED_BAND_Y[i] + 48, ED_BAND_Y[i + 1] - 2, `db${i}`))}
          {down(680, 432, 462, 'dc')}
              {['I', 'am', 'a', 'student', '<EOS>'].map((t, i) => (
                <g key={`${t}${i}`}>
                  <rect x={510 + i * 74} y="470" width="66" height="34" rx="12" fill={i === 4 ? orange.fill : '#FFFFFF'} stroke={i === 4 ? orange.stroke : '#CBD5E1'} strokeWidth="1.6" />
                  <text x={543 + i * 74} y="492" textAnchor="middle" fontSize="14" fontWeight="800" fill={i === 4 ? orange.text : DARK_INK}>{t}</text>
                </g>
              ))}
          {/* Encoder output goes into the Decoder */}
          <path d="M 332 546 H 452 V 297 H 516" fill="none" stroke="#64748B" strokeWidth="2.4" strokeLinejoin="round" markerEnd={`url(#${arr})`} />
        </g>
      )}

    </svg>
  );
}

// One copy of the Encoder unit per word, every step lit because all words are computed at once
const ED_UNIT_BANDS = ['Token Embedding', 'Positional Encoding', 'Q, K, V', 'Self-Attention', 'Residual Connection', 'MLP', 'Residual Connection'] as const;

function EdParallelSvg() {
  const pitch = 66;
  const y0 = 116;
  const last = (ED_UNIT_BANDS.length - 1) * pitch;
  return (
    <svg viewBox={`0 0 900 ${y0 + last + 82}`} className="w-full max-w-5xl mx-auto h-auto" role="img" aria-label="Ba từ đi qua ba bản sao của cùng các khối trong Encoder, tính cùng một lúc">
      <rect x="14" y="70" width="800" height={y0 + last} rx="24" fill="#FFFBEA" stroke="#F3C6D3" strokeWidth="2.6" />
      <text x="36" y="102" fontSize="20" fontWeight="800" fill={DARK_INK}>Encoder</text>
      {SA_WORDS.map((w, c) => {
        const x = 36 + c * 262;
        return (
          <g key={w}>
            <rect x={x + 60} y="18" width="110" height="30" rx="11" fill={SA_WORD_COLORS[c].fill} />
            <text x={x + 115} y="38" textAnchor="middle" fontSize="15" fontWeight="800" fill={SA_WORD_COLORS[c].text}>{w}</text>
            {ED_UNIT_BANDS.map((b, i) => {
              const y = y0 + i * pitch;
              return (
                <g key={i}>
                  <rect x={x} y={y} width="230" height="46" rx="14" fill="#EAF1FB" stroke={DEEP_BLUE} strokeWidth="2.4" />
                  <text x={x + 115} y={y + 29} textAnchor="middle" fontSize="15" fontWeight="700" fill={DARK_INK}>{b}</text>
                  {i < ED_UNIT_BANDS.length - 1 && <path d={`M ${x + 115} ${y + 48} V ${y + pitch - 3}`} stroke="#94A3B8" strokeWidth="2" fill="none" />}
                </g>
              );
            })}
          </g>
        );
      })}
      <text x="846" y={y0 + last / 2 + 30} textAnchor="middle" fontSize="20" fontWeight="800" fill={MUTED} fontStyle="italic">etc.</text>
    </svg>
  );
}

// The first blocks of the Decoder for the single token <EOS>, down to X or down to R
function EdDecFlowSvg({ uid, full = false }: { uid: string; full?: boolean }) {
  const arr = `${uid}-edDA`;
  const gray = '#94A3B8';
  const orange = { fill: '#FDEBD3', stroke: '#F0A04B', text: '#B45309' };
  const peTone = MH_PE_TONE;
  const xTone = SA_WORD_COLORS[0];
  const lab = (y: number, t: React.ReactNode, sub?: string) => (
    <g>
      <text x="190" y={y + 19} textAnchor="end" fontSize="13.5" fontWeight="800" fill={DARK_INK}>{t}</text>
      {sub && <text x="190" y={y + 35} textAnchor="end" fontSize="12" fill={MUTED}>{sub}</text>}
    </g>
  );
  const down = (y1: number, y2: number, x = 320) => <line x1={x} y1={y1} x2={x} y2={y2} stroke={gray} strokeWidth="2.2" markerEnd={`url(#${arr})`} />;
  const row = (m: ReadonlyArray<ReadonlyArray<number>>) => showRows([m[0]])[0]; // the first Decoder token, <EOS>
  const xv = row(DEC_X);
  const { q, k, v } = DEC_SELF;
  const qkv: Array<{ k: SaRole; v: readonly string[] }> = [
    { k: 'q', v: row(q) },
    { k: 'k', v: row(k) },
    { k: 'v', v: row(v) },
  ];
  const z = row(DEC_SELF.z);
  const roleTone = (k: SaRole) => ({ fill: SA_ROLE[k].fill, stroke: SA_ROLE[k].color, text: SA_ROLE[k].color });
  return (
    <svg viewBox={`0 0 900 ${full ? 600 : 256}`} className="w-full max-w-5xl mx-auto h-auto" role="img" aria-label="Các khối đầu tiên của Decoder xử lý token EOS">
      <defs>
        <marker id={arr} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
          <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill={gray} />
        </marker>
      </defs>
      <rect x="265" y="10" width="110" height="30" rx="11" fill={orange.fill} />
      <text x="320" y="30" textAnchor="middle" fontSize="15" fontWeight="800" fill={orange.text}>{'<EOS>'}</text>
      {down(42, 68)}

      {lab(70, 'Token Embedding')}
      <SaVec x={204} y={70} values={ED_EOS_VEC} word={0} pitch={56} tone={orange} />
      <text x="320" y="127" textAnchor="middle" fontSize="18" fontWeight="800" fill={MUTED}>+</text>
      {lab(134, 'Positional Encoding', 'vị trí đầu tiên')}
      <SaVec x={204} y={134} values={row(DEC_PE)} word={0} pitch={56} tone={peTone} />
      {down(178, 196)}
      {lab(198, 'X', 'từ + vị trí')}
      <SaVec x={204} y={198} values={xv} word={0} pitch={56} tone={xTone} />

      {full && (
        <g>
          {down(242, 266)}
          <rect x="160" y="268" width="320" height="96" rx="18" fill="#F4FBF3" stroke="#7FB27A" strokeWidth="2.4" />
          <text x="320" y="288" textAnchor="middle" fontSize="14" fontWeight="800" fill="#3E6B43">Masked Self-Attention</text>
          {qkv.map((r, i) => (
              <g key={r.k}>
                <text x={216 + i * 104} y="307" textAnchor="middle" fontSize="13" fontWeight="800" fill={SA_ROLE[r.k].color}>{SA_ROLE[r.k].name}</text>
                <SaVec x={168 + i * 104} y={314} values={r.v} word={0} pitch={44} size={14} tone={roleTone(r.k)} />
              </g>
            ))}
          {down(366, 384)}
          {lab(386, 'Z', 'đầu ra Self-Attention')}
          <SaVec x={260} y={386} values={z} word={0} pitch={56} tone={roleTone('v')} />
          {down(430, 442)}
          {lab(444, <>{'Z′ = Z · '}{saSub('W', 'O')}</>, '2 → 4 số')}
          <SaVec x={204} y={444} values={row(DEC_ZP)} word={0} pitch={56} tone={roleTone('v')} />
          {down(488, 498)}
          <circle cx="320" cy="508" r="11" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
          <text x="320" y="514" textAnchor="middle" fontSize="17" fontWeight="800" fill="#475569">+</text>
          <path d="M 442 219 H 500 V 508 H 336" fill="none" stroke="#64748B" strokeWidth="2.2" strokeLinejoin="round" markerEnd={`url(#${arr})`} />
          <text x="513" y="430" fontSize="13" fontWeight="800" fill="#475569">Residual</text>
          <text x="513" y="446" fontSize="13" fontWeight="800" fill="#475569">Connection</text>
          {down(520, 540)}
          {lab(542, 'R = X + Z′')}
          <SaVec x={204} y={542} values={row(DEC_R)} word={0} pitch={56} strong />
        </g>
      )}

    </svg>
  );
}

// Decoder, word by word: input row (tokens fed so far) → Decoder → one output; the output is fed back
const ED_AR_TOKENS = DEC_INPUT;

const ED_AR_OUT = DEC_TARGET;

function EdArSvg({ uid, step }: { uid: string; step: 0 | 1 | 4 }) {
  const summary = step === 4;
  const arr = `${uid}-edAr`;
  const arrOr = `${uid}-edArO`;
  const gray = '#94A3B8';
  const orange = { fill: '#FDEBD3', stroke: '#F0A04B', text: '#B45309' };
  const inputs = ED_AR_TOKENS.slice(0, step + 1);
  const out = ED_AR_OUT[step];
  const chipW = 78;
  const x0 = 330;
  const chip = (t: string, i: number, hot: boolean) => {
    const isEos = t === '<EOS>' && i === 0;
    return (
      <g key={`in${i}`}>
        <rect x={x0 + i * (chipW + 8)} y="30" width={chipW} height="34" rx="12" fill={isEos ? orange.fill : '#FFFFFF'} stroke={hot ? '#B83280' : isEos ? orange.stroke : '#CBD5E1'} strokeWidth={hot ? 2.6 : 1.8} />
        <text x={x0 + i * (chipW + 8) + chipW / 2} y="52" textAnchor="middle" fontSize="14.5" fontWeight="800" fill={isEos ? orange.text : DARK_INK}>{t}</text>
      </g>
    );
  };
  const rowW = inputs.length * (chipW + 8) - 8;
  const midX = x0 + rowW / 2;
  const outX = 560;
  return (
    <svg viewBox="0 0 990 520" className="w-full max-w-5xl mx-auto h-auto" role="img" aria-label="Decoder dịch từng từ một: mỗi từ vừa dịch được đưa lại làm input cho bước sau">
      <defs>
        <marker id={arr} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
          <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill={gray} />
        </marker>
        <marker id={arrOr} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
          <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill="#B83280" />
        </marker>
      </defs>

      {/* Encoder (finished) */}
      <rect x="24" y="170" width="220" height="150" rx="22" fill="#FFFBEA" stroke="#F3C6D3" strokeWidth="2.6" />
      <text x="134" y="206" textAnchor="middle" fontSize="20" fontWeight="800" fill={DARK_INK}>Encoder</text>
      <text x="134" y="240" textAnchor="middle" fontSize="13.5" fill={MUTED}>đã hiểu câu gốc</text>
      <text x="134" y="260" textAnchor="middle" fontSize="13.5" fill={MUTED}>"Je suis étudiant"</text>
      <text x="134" y="292" textAnchor="middle" fontSize="14" fontWeight="800" fill={DARK_INK}>output của Encoder</text>
      <line x1="248" y1="260" x2="342" y2="260" stroke="#64748B" strokeWidth="2.4" markerEnd={`url(#${arr})`} />

      {/* Inputs of the Decoder */}
      <text x={x0} y="22" fontSize="13" fontWeight="800" fill={DARK_INK}>Input của Decoder</text>
      {inputs.map((t, i) => chip(t, i, i === inputs.length - 1 && step > 0))}
      <line x1={midX} y1="68" x2={midX} y2="150" stroke={gray} strokeWidth="2.2" markerEnd={`url(#${arr})`} />

      {/* Decoder */}
      <rect x="346" y="152" width="440" height="216" rx="24" fill="#EEF6FF" stroke="#BBD3F2" strokeWidth="2.6" />
      <text x="372" y="190" fontSize="22" fontWeight="800" fill={DARK_INK}>Decoder</text>
      <text x="566" y="262" textAnchor="middle" fontSize="14" fill={MUTED}>Token Embedding, Positional Encoding,</text>
      <text x="566" y="284" textAnchor="middle" fontSize="14" fill={MUTED}>các khối chú ý và MLP, chọn từ kế tiếp</text>

      {/* Output */}
      <line x1={outX + 6} y1="370" x2={outX + 6} y2="402" stroke={gray} strokeWidth="2.2" markerEnd={`url(#${arr})`} />
      <text x={outX - 150} y="436" textAnchor="end" fontSize="13" fontWeight="800" fill={DARK_INK}>Output (từ kế tiếp)</text>
      <rect x={outX - 40} y="408" width="92" height="40" rx="13" fill={out === '<EOS>' ? orange.fill : '#EAF1FB'} stroke={out === '<EOS>' ? orange.stroke : DEEP_BLUE} strokeWidth="2.6" />
      <text x={outX + 6} y="434" textAnchor="middle" fontSize="16" fontWeight="800" fill={out === '<EOS>' ? orange.text : DEEP_BLUE}>{out}</text>

      {/* Output row so far */}
      <text x="24" y="492" fontSize="13" fontWeight="800" fill={DARK_INK}>Đã dịch:</text>
      {ED_AR_OUT.slice(0, step + 1).map((t, i) => (
        <g key={`done${i}`}>
          <rect x={104 + i * 90} y="474" width="80" height="30" rx="10" fill={i === step ? '#EAF1FB' : '#FFFFFF'} stroke={i === step ? DEEP_BLUE : '#CBD5E1'} strokeWidth={i === step ? 2.2 : 1.6} />
          <text x={144 + i * 90} y="494" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={t === '<EOS>' ? orange.text : DARK_INK}>{t}</text>
        </g>
      ))}

      {/* Feedback: the output becomes the next input */}
      <rect x={x0 + inputs.length * (chipW + 8)} y="30" width={chipW} height="34" rx="12" fill="#FFFFFF" stroke="#B83280" strokeWidth="1.8" strokeDasharray="5 4" />
      <text x={x0 + inputs.length * (chipW + 8) + chipW / 2} y="53" textAnchor="middle" fontSize="15" fontWeight="800" fill="#B83280">{summary ? '…' : out}</text>
      <path d={`M ${outX + 56} 428 H 890 V 47 H ${x0 + inputs.length * (chipW + 8) + chipW + 10}`} fill="none" stroke="#B83280" strokeWidth="2.4" strokeDasharray="7 5" strokeLinejoin="round" markerEnd={`url(#${arrOr})`} />
      <text x="898" y="240" fontSize="13" fontWeight="800" fill="#B83280">đưa lại</text>
      <text x="898" y="258" fontSize="13" fontWeight="800" fill="#B83280">làm input</text>
      {summary && (
        <text x="566" y="332" textAnchor="middle" fontSize="19" fontWeight="800" fill="#B83280">Auto-regressive</text>
      )}
    </svg>
  );
}

// ── Encoder-Decoder attention, Multi-Head, MLP, Linear + Softmax ──
// Everything below follows the first Decoder token, <EOS> (row 0 of every Decoder matrix).
const CROSS = CROSS_HEADS[0]; // one head for the hand computation; the Multi-Head slide adds the other two
const first = (m: ReadonlyArray<ReadonlyArray<number>>): readonly string[] => showRows([m[0]])[0];

const ED_X_R = first(DEC_R);
const ED_X_WQ: SaRows = showWeights(CROSS_HEADS_W[0].q);
const ED_X_WK: SaRows = showWeights(CROSS_HEADS_W[0].k);
const ED_X_WV: SaRows = showWeights(CROSS_HEADS_W[0].v);
const ED_X_Q = first(CROSS.q);
const ED_X_K: SaRows = showRows(CROSS.k);
const ED_X_V: SaRows = showRows(CROSS.v);
const ED_X_SCORE = first(CROSS.scores);
const ED_X_W = first(CROSS.attn);
const ED_X_COLS = showProducts(CROSS.attn[0], transpose(CROSS.v));
const ED_X_PROD: SaRows = SA_WORDS.map((_, i) => ED_X_COLS.map((col) => col[i])); // weight × Value, one row per source word
const ED_X_Z = first(CROSS.z);

// Encoder-Decoder (cross) attention for the token <EOS>: the blocks stay on top, the detail is a zoom panel below
function EdCrossSvg({ uid, stage }: { uid: string; stage: 'need' | 'qkv' | 'weights' | 'out' }) {
  const a = `${uid}-edXa`;
  const gray = '#94A3B8';
  const zoom = stage !== 'need';
  const panelH = { need: 0, qkv: 540, weights: 710, out: 990 }[stage];
  const lbl = (x: number, y: number, t: string, anchor: 'start' | 'middle' | 'end' = 'start', color: string = DARK_INK) => (
    <text x={x} y={y} textAnchor={anchor} fontSize="14.5" fontWeight="800" fill={color}>{t}</text>
  );
  const vArrow = (x: number, y1: number, y2: number) => <line x1={x} y1={y1} x2={x} y2={y2} stroke={gray} strokeWidth="2.2" markerEnd={`url(#${a})`} />;
  return (
    <svg viewBox={zoom ? `0 0 1120 ${panelH + 416}` : '90 0 920 386'} className={`w-full mx-auto h-auto ${zoom ? 'max-w-none' : 'max-w-5xl'}`} role="img" aria-label="Encoder-Decoder Attention: kết hợp output của Encoder với vector của Decoder">
      <defs><EdMarker id={a} /></defs>
      <g transform="translate(80,0)">
      {/* ── the blocks ── */}
      <rect x="20" y="120" width="310" height="232" rx="22" fill="#FFFBEA" stroke="#F3C6D3" strokeWidth="2.6" />
      <text x="44" y="152" fontSize="20" fontWeight="800" fill={DARK_INK}>Encoder</text>
      <text x="44" y="177" fontSize="14.5" fill={MUTED}>output của Encoder</text>
      {ED_ENC_OUT.map((row, i) => <SaVec key={i} x={44} y={190 + i * 52} values={row} word={i} pitch={56} />)}
      <rect x="470" y="14" width="440" height="360" rx="24" fill="#EEF6FF" stroke="#BBD3F2" strokeWidth="2.6" />
      <text x="494" y="46" fontSize="20" fontWeight="800" fill={DARK_INK}>Decoder</text>
      <rect x="520" y="62" width="340" height="38" rx="12" fill="#FFFFFF" stroke="#D5DEEA" strokeWidth="1.8" />
      <text x="690" y="86" textAnchor="middle" fontSize="14" fontWeight="700" fill={DARK_INK}>Token Embedding + Positional Encoding</text>
      <line x1="690" y1="102" x2="690" y2="122" stroke={gray} strokeWidth="2" markerEnd={`url(#${a})`} />
      <rect x="520" y="124" width="340" height="44" rx="12" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.8" />
      <text x="690" y="151" textAnchor="middle" fontSize="14.5" fontWeight="800" fill={DARK_INK}>Masked Self-Attention + Residual</text>
      <line x1="690" y1="170" x2="690" y2="196" stroke={gray} strokeWidth="2" markerEnd={`url(#${a})`} />
      <text x="574" y="228" textAnchor="end" fontSize="14" fontWeight="800" fill={DARK_INK}>R</text>
      <SaVec x={584} y={198} values={ED_X_R} word={0} pitch={56} tone={ED_ORANGE} />
      <line x1="690" y1="242" x2="690" y2="272" stroke={gray} strokeWidth="2" markerEnd={`url(#${a})`} />
      <rect x="520" y="274" width="340" height="64" rx="14" fill="#F4FBF3" stroke="#7FB27A" strokeWidth="2.8" />
      <text x="690" y="312" textAnchor="middle" fontSize="17" fontWeight="800" fill="#3E6B43">Encoder-Decoder Attention</text>
      <path d="M 334 306 H 514" fill="none" stroke="#64748B" strokeWidth="2.6" markerEnd={`url(#${a})`} />
      {stage === 'need' && <text x="424" y="294" textAnchor="middle" fontSize="22" fontWeight="800" fill="#B83280">?</text>}

      </g>
      {zoom && (() => {
        // Three vertical columns (Query | Key | Value); each reads top → bottom: input, × W, = result.
        const col = (cx: number, kind: 'q' | 'k' | 'v', title: string, src: string, xLabel: string, xRows: ReadonlyArray<readonly string[]>, w: SaRows, res: SaRows) => {
          const x0 = cx - 160; // input (200 wide) × W (104 wide) centred in a 360-wide column
          const q = kind === 'q';
          const resName = kind.toUpperCase();
          const rh = 47;
          const midRes = 750 + ((res.length - 1) * rh + 42) / 2;
          return (
            <g transform="translate(0,22)">
              <text x={cx} y="452" textAnchor="middle" fontSize="17" fontWeight="800" fill={SA_ROLE[kind].color}>{title}</text>
              <text x={cx} y="474" textAnchor="middle" fontSize="14.5" fill={MUTED}>{src}</text>
              {lbl(x0 + 100, 502, xLabel, 'middle', q ? '#B45309' : DARK_INK)}
              {xRows.map((row, i) => <SaVec key={i} x={x0} y={512 + i * rh} values={row} word={q ? 0 : i} pitch={48} size={14} tone={q ? ED_ORANGE : undefined} />)}
              <text x={x0 + 211} y="610" textAnchor="middle" fontSize="20" fontWeight="800" fill={gray}>×</text>
              <text x={x0 + 273} y="502" textAnchor="middle" fontSize="14.5" fontWeight="800" fill={SA_ROLE[kind].color}>{saSub('W', resName, SA_ROLE[kind].color)}{' (4 × 2)'}</text>
              {w.map((row, j) => <SaVec key={j} x={x0 + 221} y={512 + j * rh} values={row} word={0} pitch={48} size={14} tone={ED_NEUTRAL} />)}
              {lbl(cx + 28, 736, `${resName} (${res.length} × 2)`, 'middle', SA_ROLE[kind].color)}
              <text x={cx - 50} y={midRes + 7} textAnchor="middle" fontSize="20" fontWeight="800" fill={gray}>=</text>
              {res.map((row, i) => <SaVec key={i} x={cx - 34} y={750 + i * rh} values={row} word={q ? 0 : i} pitch={58} size={15} tone={edRole(kind)} />)}
            </g>
          );
        };
        const sep = (x: number) => <line x1={x} y1="460" x2={x} y2="930" stroke="#7FB27A" strokeWidth="1.4" strokeDasharray="5 4" />;
        return (
          <g>
            <path d="M 600 338 L 36 400 M 940 338 L 1084 400" stroke="#7FB27A" strokeWidth="1.6" strokeDasharray="5 4" fill="none" />
            <rect x="20" y="400" width="1080" height={panelH} rx="20" fill="#F4FBF3" stroke="#7FB27A" strokeWidth="2" strokeDasharray="7 5" />
            <text x="40" y="430" fontSize="15" fontWeight="800" fill="#3E6B43">Bên trong Encoder-Decoder Attention</text>
            {stage === 'qkv' && <g>
            {col(200, 'q', 'Query', 'lấy từ Decoder', 'R (1 × 4)', [ED_X_R], ED_X_WQ, [ED_X_Q])}
            {sep(380)}
            {col(560, 'k', 'Key', 'lấy từ Encoder', 'Output Encoder (3 × 4)', ED_ENC_OUT, ED_X_WK, ED_X_K)}
            {sep(740)}
            {col(920, 'v', 'Value', 'lấy từ Encoder', 'Output Encoder (3 × 4)', ED_ENC_OUT, ED_X_WV, ED_X_V)}
            </g>}
            {(stage === 'weights' || stage === 'out') && (
              <g>
                {lbl(200, 464, 'Query (1 × 2)', 'middle', SA_ROLE.q.color)}
                {lbl(560, 462, 'Key (3 × 2)', 'middle', SA_ROLE.k.color)}
                {lbl(920, 462, 'Value (3 × 2)', 'middle', SA_ROLE.v.color)}
                <SaVec x={140} y={478} values={ED_X_Q} word={0} pitch={56} tone={edRole('q')} />
                {ED_X_K.map((row, i) => <SaVec key={i} x={500} y={478 + i * 48} values={row} word={i} pitch={56} tone={edRole('k')} />)}
                {ED_X_V.map((row, i) => <SaVec key={i} x={860} y={478 + i * 48} values={row} word={i} pitch={56} tone={edRole('v')} />)}
                {/* Query and Key meet in one operation first; only then do the scores come out */}
                {vArrow(200, 524, 548)}
                <text x="216" y="542" fontSize="14" fontWeight="700" fill={MUTED}>xoay</text>
                <text x="152" y="600" textAnchor="end" fontSize="14" fontWeight="800" fill={SA_ROLE.q.color}>Qᵀ (2 × 1)</text>
                <SaVec x={167} y={552} values={ED_X_Q} word={0} dir="col" pitch={40} tone={edRole('q')} />
                <path d="M 200 646 V 662 H 456" fill="none" stroke={gray} strokeWidth="2.2" markerEnd={`url(#${a})`} />
                {vArrow(560, 620, 638)}
                <rect x="460" y="640" width="200" height="44" rx="12" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.8" />
                <text x="560" y="668" textAnchor="middle" fontSize="16" fontWeight="800" fill={DARK_INK}>K · Qᵀ ÷ √2</text>
                {vArrow(560, 686, 712)}
                <g transform="translate(0,48)">
                {SA_WORDS.map((_, i) => (
                  <g key={i}>
                    <EdWordChip x={400} y={668 + i * 46 + 4} i={i} w={84} />
                    <rect x="515" y={668 + i * 46} width="90" height="38" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
                    <text x="560" y={668 + i * 46 + 25} textAnchor="middle" fontSize="15" fontWeight="800" fill={DARK_INK} style={SA_NUM}>{ED_X_SCORE[i]}</text>
                  </g>
                ))}
                {vArrow(560, 806, 832)}
                <rect x="470" y="834" width="180" height="50" rx="12" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.8" />
                <text x="560" y="865" textAnchor="middle" fontSize="16" fontWeight="800" fill={DARK_INK}>Softmax</text>
                {vArrow(560, 886, 912)}
                {SA_WORDS.map((_, i) => (
                  <g key={i}>
                    <EdWordChip x={400} y={918 + i * 46 + 4} i={i} w={84} />
                    <rect x="485" y={918 + i * 46} width="150" height="38" rx="12" fill="#EEF6FF" />
                    <rect x="485" y={918 + i * 46} width={150 * Number(ED_X_W[i])} height="38" rx="12" fill={DEEP_BLUE} opacity="0.28" />
                    <text x="560" y={918 + i * 46 + 25} textAnchor="middle" fontSize="16" fontWeight="800" fill={DEEP_BLUE} style={SA_NUM}>{ED_X_W[i]}</text>
                  </g>
                ))}
                <text x="660" y="942" fontSize="14" fontWeight="800" fill={DEEP_BLUE}>"Je" được chú ý nhiều nhất</text>
                </g>
              </g>
            )}
            {stage === 'out' && (
              <g>
                {/* continues below the attention weights: weights × Value → sum = Z */}
                {vArrow(560, 1100, 1128)}
                <text x="580" y="1120" fontSize="15" fontWeight="800" fill={DARK_INK}>Nhân trọng số với Value của từng từ</text>
                <path d="M 920 620 V 1207 H 626" fill="none" stroke={gray} strokeWidth="2.2" markerEnd={`url(#${a})`} />
                {SA_WORDS.map((_, i) => (
                  <g key={i}>
                    <EdWordChip x={400} y={1136 + i * 48 + 6} i={i} w={84} />
                    <SaVec x={490} y={1136 + i * 48} values={ED_X_PROD[i]} word={i} pitch={66} />
                  </g>
                ))}
                {vArrow(560, 1282, 1310)}
                <text x="580" y="1302" fontSize="15" fontWeight="800" fill={DARK_INK}>Cộng 3 hàng</text>
                <SaVec x={500} y={1318} values={ED_X_Z} word={0} pitch={56} tone={ED_BLUE} strong />
                <text x="640" y="1345" fontSize="14" fontWeight="800" fill={DEEP_BLUE}>Z</text>
              </g>
            )}
          </g>
        );
      })()}
    </svg>
  );
}

// Vertical map of the Decoder, kept on the left of the remaining slides; the current block is highlighted
function EdMiniMap({ uid, active }: { uid: string; active: number }) {
  const a = `${uid}-edSt`;
  const boxes: ReadonlyArray<readonly [string, string?]> = [
    ['Token Embedding', '+ Positional Encoding'],
    ['Masked Self-Attention', '+ Residual'],
    ['Encoder-Decoder', 'Attention + Residual'],
    ['MLP', '+ Residual'],
    ['Linear'],
    ['Softmax'],
  ];
  return (
    <svg viewBox="0 0 210 440" className="h-auto w-full" role="img" aria-label="Các khối của Decoder từ trên xuống, khối đang xét được làm nổi bật">
      <defs><EdMarker id={a} /></defs>
      <text x="105" y="18" textAnchor="middle" fontSize="15" fontWeight="800" fill={DARK_INK}>Decoder</text>
      {boxes.map(([t, sub], i) => {
        const y = 30 + i * 70;
        const on = i === active;
        return (
          <g key={t}>
            <rect x="4" y={y} width="202" height="50" rx="13" fill={on ? '#EAF1FB' : '#FFFFFF'} stroke={on ? DEEP_BLUE : '#D5DEEA'} strokeWidth={on ? 3 : 1.8} />
            <g opacity={on ? 1 : 0.55} fill={on ? DEEP_BLUE : DARK_INK} textAnchor="middle" fontSize="14.5">
              <text x="105" y={y + (sub ? 21 : 30)} fontWeight="800">{t}</text>
              {sub && <text x="105" y={y + 39} fontWeight="600">{sub}</text>}
            </g>
            {i < boxes.length - 1 && <line x1="105" y1={y + 52} x2="105" y2={y + 68} stroke="#94A3B8" strokeWidth="2" markerEnd={`url(#${a})`} />}
          </g>
        );
      })}
    </svg>
  );
}

function EdWithMap({ uid, active, children }: { uid: string; active: number; children: React.ReactNode }) {
  return (
    <div className="mx-auto flex max-w-5xl items-start gap-5">
      <div className="hidden w-[200px] shrink-0 md:block"><EdMiniMap uid={uid} active={active} /></div>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

// MLP (Feed-Forward) block, then its residual
function EdMlpSvg({ uid, stage, enc = false }: { uid: string; stage: 'what' | 'res'; enc?: boolean }) {
  const vIn = first(enc ? ENC_R : CROSS_R);
  const vHid = first(enc ? ENC_MLP.hidden : DEC_MLP.hidden);
  const vM = first(enc ? ENC_MLP.out : DEC_MLP.out);
  const vOut = first(enc ? ENC_OUT : DEC_OUT);
  const a = `${uid}-edMl`;
  const gray = '#94A3B8';
  const lab = (y: number, t: string, sub?: string) => (
    <g>
      <text x="130" y={y + 19} textAnchor="end" fontSize="13.5" fontWeight="800" fill={DARK_INK}>{t}</text>
      {sub && <text x="130" y={y + 35} textAnchor="end" fontSize="12" fill={MUTED}>{sub}</text>}
    </g>
  );
  const down = (y1: number, y2: number) => <line x1="320" y1={y1} x2="320" y2={y2} stroke={gray} strokeWidth="2.2" markerEnd={`url(#${a})`} />;
  const box = (y: number, t: string) => (
    <g>
      <rect x="200" y={y} width="240" height="40" rx="13" fill="#FFFFFF" stroke="#F0A04B" strokeWidth="2.2" />
      <text x="320" y={y + 26} textAnchor="middle" fontSize="15" fontWeight="800" fill="#B45309">{t}</text>
    </g>
  );
  return (
    <svg viewBox={`${enc ? -110 : 0} 0 ${enc ? 860 : 640} ${stage === 'what' ? 336 : 460}`} className="w-full max-w-5xl mx-auto h-auto" role="img" aria-label="Khối MLP hai lớp Linear rồi cộng Residual Connection">
      <defs><EdMarker id={a} /></defs>
      {lab(10, enc ? 'R' : "R′", enc ? '"Je" sau chú ý' : 'đầu vào của MLP')}
      <SaVec x={204} y={10} values={vIn} word={0} pitch={56} />
      {down(54, 76)}
      {box(78, 'Linear (4 → 8)')}
      {down(120, 144)}
      {lab(146, 'Lớp ẩn', 'sau hàm ReLU')}
      <SaVec x={142} y={146} values={vHid} word={0} pitch={44} tone={ED_NEUTRAL} />
      {down(190, 212)}
      {box(214, 'Linear (8 → 4)')}
      {down(256, 280)}
      {lab(282, 'M', 'đầu ra của MLP')}
      <SaVec x={204} y={282} values={vM} word={0} pitch={56} tone={ED_BLUE} />
      {stage === 'res' && (
        <g>
          {down(326, 352)}
          <circle cx="320" cy="364" r="11" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
          <text x="320" y="370" textAnchor="middle" fontSize="17" fontWeight="800" fill="#475569">+</text>
          <path d="M 442 31 H 520 V 364 H 336" fill="none" stroke="#64748B" strokeWidth="2.2" strokeLinejoin="round" markerEnd={`url(#${a})`} />
          <text x="532" y="200" fontSize="13" fontWeight="800" fill="#475569">Residual</text>
          <text x="532" y="216" fontSize="13" fontWeight="800" fill="#475569">Connection</text>
          {down(378, 404)}
          {lab(406, enc ? 'Output' : 'R″', enc ? 'của Encoder' : 'đầu ra của khối')}
          <SaVec x={204} y={406} values={vOut} word={0} pitch={56} strong />
        </g>
      )}
    </svg>
  );
}

// Linear to the target vocabulary → Softmax → pick the first translated word
function EdOutSvg({ uid, stage }: { uid: string; stage: 'linear' | 'pick' }) {
  const a = `${uid}-edOu`;
  const gray = '#94A3B8';
  const x0 = 141;
  const cell = (i: number) => x0 + 4 + 70 * i + 35;
  const toks = ED_OUT_VOCAB;
  const lab = (y: number, t: string, sub?: string) => (
    <g>
      <text x="120" y={y + 19} textAnchor="end" fontSize="13.5" fontWeight="800" fill={DARK_INK}>{t}</text>
      {sub && <text x="120" y={y + 35} textAnchor="end" fontSize="12" fill={MUTED}>{sub}</text>}
    </g>
  );
  const down = (y1: number, y2: number, x = 320) => <line x1={x} y1={y1} x2={x} y2={y2} stroke={gray} strokeWidth="2.2" markerEnd={`url(#${a})`} />;
  const box = (y: number, t: string) => (
    <g>
      <rect x="200" y={y} width="240" height="40" rx="13" fill="#FFFFFF" stroke="#F0A04B" strokeWidth="2.2" />
      <text x="320" y={y + 26} textAnchor="middle" fontSize="15" fontWeight="800" fill="#B45309">{t}</text>
    </g>
  );
  const tokRow = (y: number) =>
    toks.map((t, i) => (
      <text key={t} x={cell(i)} y={y} textAnchor="middle" fontSize="13.5" fontWeight={i === 2 ? '800' : '600'} fill={i === 2 ? DEEP_BLUE : MUTED}>{t}</text>
    ));
  return (
    <svg viewBox={`0 0 640 ${stage === 'linear' ? 224 : 490}`} className="w-full max-w-5xl mx-auto h-auto" role="img" aria-label="Linear ra 5 số, softmax thành xác suất, chọn từ có xác suất cao nhất">
      <defs><EdMarker id={a} /></defs>
      {lab(10, "R″", 'đầu ra của Decoder')}
      <SaVec x={204} y={10} values={first(DEC_OUT)} word={0} pitch={56} />
      {down(54, 76)}
      {box(78, `Linear (4 → ${toks.length})`)}
      {down(120, 144)}
      {lab(146, 'Điểm số', 'logits')}
      <SaVec x={x0} y={146} values={first(LOGITS)} word={0} pitch={70} tone={ED_NEUTRAL} />
      {tokRow(208)}
      {stage !== 'linear' && (
        <g>
          {down(218, 244)}
          <rect x="200" y="246" width="240" height="40" rx="13" fill="#FFFFFF" stroke="#B83280" strokeWidth="2.2" />
          <text x="320" y="272" textAnchor="middle" fontSize="15" fontWeight="800" fill="#B83280">Softmax</text>
          {down(288, 312)}
          {lab(314, 'Xác suất', 'cộng lại bằng 1')}
          <SaVec x={x0} y={314} values={first(PROBS)} word={0} pitch={70} tone={ED_BLUE} focus={stage === 'pick' ? [2] : undefined} />
          {tokRow(376)}
        </g>
      )}
      {stage === 'pick' && (
        <g>
          <line x1={cell(2)} y1="386" x2={cell(2)} y2="430" stroke={DEEP_BLUE} strokeWidth="2.6" markerEnd={`url(#${a})`} />
          <rect x={cell(2) - 56} y="432" width="112" height="44" rx="14" fill="#EAF1FB" stroke={DEEP_BLUE} strokeWidth="2.6" />
          <text x={cell(2)} y="461" textAnchor="middle" fontSize="19" fontWeight="800" fill={DEEP_BLUE}>"I"</text>
          <text x={cell(2) + 76} y="460" fontSize="14.5" fontWeight="800" fill={DEEP_BLUE}>xác suất cao nhất</text>
        </g>
      )}
    </svg>
  );
}

// Probability tables of all five steps: each step picks the highest-probability word
function EdStepsSvg() {
  const inputs = DEC_INPUT.map((_, t) => DEC_INPUT.slice(0, t + 1).join(' '));
  const colX = (i: number) => 330 + i * 86;
  return (
    <svg viewBox="0 0 960 440" className="w-full max-w-5xl mx-auto h-auto" role="img" aria-label="Xác suất từng từ ở mỗi bước dịch, chọn từ có xác suất cao nhất">
      <text x="24" y="34" fontSize="13.5" fontWeight="800" fill={DARK_INK}>Input của Decoder</text>
      {ED_OUT_VOCAB.map((t, i) => (
        <text key={t} x={colX(i) + 38} y="34" textAnchor="middle" fontSize="14" fontWeight="800" fill={MUTED}>{t}</text>
      ))}
      <text x="856" y="34" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={DEEP_BLUE}>Chọn</text>
      {showRows(PROBS).map((row, r) => {
        const y = 52 + r * 76;
        const best = argmax(PROBS[r]);
        return (
          <g key={r}>
            <text x="24" y={y + 28} fontSize="15" fontWeight="700" fill={DARK_INK}>{inputs[r]}</text>
            {row.map((v, i) => (
              <g key={i}>
                <rect x={colX(i)} y={y} width="76" height="44" rx="12" fill={i === best ? '#EAF1FB' : '#F8FAFC'} stroke={i === best ? DEEP_BLUE : '#E2E8F0'} strokeWidth={i === best ? 2.4 : 1.4} />
                <text x={colX(i) + 38} y={y + 28} textAnchor="middle" fontSize="16" fontWeight={i === best ? '800' : '600'} fill={i === best ? DEEP_BLUE : MUTED} style={SA_NUM}>{v}</text>
              </g>
            ))}
            <text x="772" y={y + 29} fontSize="22" fontWeight="800" fill="#94A3B8">→</text>
            <rect x="800" y={y + 2} width="112" height="40" rx="13" fill={best === 4 ? ED_ORANGE.fill : '#EAF1FB'} stroke={best === 4 ? ED_ORANGE.stroke : DEEP_BLUE} strokeWidth="2.2" />
            <text x="856" y={y + 28} textAnchor="middle" fontSize="16" fontWeight="800" fill={best === 4 ? ED_ORANGE.text : DEEP_BLUE}>{ED_OUT_VOCAB[best]}</text>
          </g>
        );
      })}
    </svg>
  );
}

// Whole Encoder-Decoder architecture, with the auto-regressive loop
function EdFullSvg({ uid }: { uid: string }) {
  const a = `${uid}-edFa`;
  const am = `${uid}-edFm`;
  const gray = '#94A3B8';
  const enc = ['Token Embedding', 'Positional Encoding', 'Multi-Head Self-Attention', 'Add (Residual)', 'MLP', 'Add (Residual)'];
  const dec = ['Token Embedding', 'Positional Encoding', 'Masked Multi-Head Self-Attention', 'Add (Residual)', 'Encoder-Decoder Attention', 'Add (Residual)', 'MLP', 'Add (Residual)', 'Linear', 'Softmax'];
  const y0 = 84;
  const pitch = 48;
  const bandBox = (x: number, y: number, t: string, kind: 'main' | 'add' | 'cross' | 'out') => (
    <g key={`${x}${y}`}>
      <rect x={x} y={y} width="264" height="36" rx="11" fill={kind === 'add' ? '#F1F5F9' : kind === 'cross' ? '#F4FBF3' : kind === 'out' ? '#FCE7EF' : '#FFFFFF'} stroke={kind === 'cross' ? '#7FB27A' : kind === 'out' ? '#D98BAA' : '#D5DEEA'} strokeWidth={kind === 'cross' ? 2.4 : 1.8} />
      <text x={x + 132} y={y + 23} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={DARK_INK}>{t}</text>
    </g>
  );
  const kindOf = (t: string): 'main' | 'add' | 'cross' | 'out' => (t.startsWith('Add') ? 'add' : t.startsWith('Encoder-') ? 'cross' : t === 'Linear' || t === 'Softmax' ? 'out' : 'main');
  const arrows = (x: number, n: number) =>
    Array.from({ length: n - 1 }).map((_, i) => <line key={i} x1={x + 132} y1={y0 + i * pitch + 38} x2={x + 132} y2={y0 + (i + 1) * pitch - 2} stroke={gray} strokeWidth="1.8" markerEnd={`url(#${a})`} />);
  const decBottom = y0 + (dec.length - 1) * pitch + 36;
  return (
    <svg viewBox="0 0 960 680" className="w-full max-w-5xl mx-auto h-auto" role="img" aria-label="Toàn bộ kiến trúc Encoder và Decoder">
      <defs>
        <EdMarker id={a} />
        <EdMarker id={am} color="#B83280" />
      </defs>
      {/* Encoder */}
      {SA_WORDS.map((w, i) => (
        <g key={w}>
          <rect x={46 + i * 96} y="14" width="88" height="28" rx="10" fill={SA_WORD_COLORS[i].fill} />
          <text x={90 + i * 96} y="33" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={SA_WORD_COLORS[i].text}>{w}</text>
        </g>
      ))}
      <line x1="170" y1="46" x2="170" y2="58" stroke={gray} strokeWidth="1.8" markerEnd={`url(#${a})`} />
      <rect x="20" y="60" width="304" height={enc.length * pitch + 42} rx="22" fill="#FFFBEA" stroke="#F3C6D3" strokeWidth="2.4" />
      <text x="40" y="82" fontSize="17" fontWeight="800" fill={DARK_INK}>Encoder</text>
      {enc.map((t, i) => bandBox(40, y0 + 12 + i * pitch, t, kindOf(t)))}
      {Array.from({ length: enc.length - 1 }).map((_, i) => <line key={i} x1="172" y1={y0 + 12 + i * pitch + 38} x2="172" y2={y0 + 12 + (i + 1) * pitch - 2} stroke={gray} strokeWidth="1.8" markerEnd={`url(#${a})`} />)}
      {/* Decoder */}
      <rect x="436" y="60" width="304" height={dec.length * pitch + 36} rx="22" fill="#EEF6FF" stroke="#BBD3F2" strokeWidth="2.4" />
      <text x="456" y="82" fontSize="17" fontWeight="800" fill={DARK_INK}>Decoder</text>
      {dec.map((t, i) => bandBox(456, y0 + i * pitch + 6, t, kindOf(t)))}
      {arrows(456, dec.length).map((el, i) => <g key={i} transform="translate(0 6)">{el}</g>)}
      {/* encoder output → cross attention */}
      <path d={`M 324 ${y0 + 12 + 5 * pitch + 18} H 380 V ${y0 + 4 * pitch + 24} H 450`} fill="none" stroke="#64748B" strokeWidth="2.4" strokeLinejoin="round" markerEnd={`url(#${a})`} />
      <text x="330" y={y0 + 12 + 5 * pitch + 58} fontSize="13" fontWeight="800" fill="#475569">output Encoder</text>
      {/* tokens in / out of the Decoder */}
      <rect x="500" y="14" width="176" height="28" rx="10" fill="#FDEBD3" stroke="#F0A04B" strokeWidth="1.6" />
      <text x="588" y="33" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#B45309">{'<EOS>'}, các từ đã dịch</text>
      <line x1="588" y1="46" x2="588" y2="58" stroke={gray} strokeWidth="1.8" markerEnd={`url(#${a})`} />
      <line x1="588" y1={decBottom + 12} x2="588" y2={decBottom + 36} stroke={gray} strokeWidth="1.8" markerEnd={`url(#${a})`} />
      <rect x="520" y={decBottom + 38} width="136" height="34" rx="12" fill="#EAF1FB" stroke={DEEP_BLUE} strokeWidth="2.2" />
      <text x="588" y={decBottom + 60} textAnchor="middle" fontSize="14.5" fontWeight="800" fill={DEEP_BLUE}>từ kế tiếp</text>
      <path d={`M 660 ${decBottom + 55} H 860 V 28 H 682`} fill="none" stroke="#B83280" strokeWidth="2.4" strokeDasharray="7 5" strokeLinejoin="round" markerEnd={`url(#${am})`} />
      <text x="872" y="240" fontSize="13" fontWeight="800" fill="#B83280">đưa lại</text>
      <text x="872" y="258" fontSize="13" fontWeight="800" fill="#B83280">làm input</text>
    </svg>
  );
}

export const ENCODER_DECODER_SLIDES = {
  'ed-enc-mlp-what': slide(<>Khối <B>MLP</B> gồm hai lớp Linear, ở giữa là <B>hàm kích hoạt</B> ReLU. Lớp đầu mở 4 số thành 8 số, lớp sau đưa về 4 số.</>, (uid) => <EdMlpSvg uid={uid} stage="what" enc />),
  'ed-enc-mlp-res': slide(<>Đầu ra của MLP lại được cộng <B>Residual Connection</B>. Kết quả là <B>output của Encoder</B> mà Decoder sẽ dùng.</>, (uid) => <EdMlpSvg uid={uid} stage="res" enc />),
  'ed-encoder-goal': slide(<>Cả phần vừa học gọi chung là <B>Encoder</B>. Nó <B>hiểu câu đầu vào</B>, biến mỗi từ thành một vector mang ngữ cảnh của cả câu.</>, (uid) => <EdArchSvg uid={uid} />),
  'ed-decoder-goal': slide(<><B>Decoder</B> nhận output của Encoder cùng một token bắt đầu, rồi <B>viết ra câu đích</B>. Ở đây token bắt đầu là {'<EOS>'}, nhiều mô hình khác dùng {'<SOS>'}.</>, (uid) => <EdArchSvg uid={uid} decoder />),
  'ed-ar-first': slide(<>Đầu tiên, Decoder nhận <B>{'<EOS>'}</B> cùng output của Encoder và dịch ra <B>"I"</B>.</>, (uid) => <EdArSvg uid={uid} step={0} />),
  'ed-ar-second': slide(<>Để dịch tiếp, ta <B>đưa lại từ vừa dịch ra</B> vào input. Decoder dịch ra <B>"am"</B>.</>, (uid) => <EdArSvg uid={uid} step={1} />),
  'ed-ar-summary': slide(<>Cứ lặp lại như vậy cho đến khi Decoder viết ra <B>{'<EOS>'}</B>. Cách làm này gọi là <B>Auto-regressive</B>, từ vừa sinh ra trở thành input để đoán từ kế tiếp.</>, (uid) => <EdArSvg uid={uid} step={4} />),
  'ed-par-gpu': slide(<>Mỗi từ đi qua một bản sao của cùng các khối, nên Encoder tính mọi từ <B>cùng một lúc</B>. Đó là thế mạnh của <B>GPU</B>, vì vậy câu dài vẫn được xử lý nhanh.</>, <EdParallelSvg />),
  'ed-dec-pe': slide(<>{'<EOS>'} đi qua <B>Token Embedding</B> của tiếng Anh, rồi cộng <B>Positional Encoding</B> của vị trí đầu tiên để ra X.</>, (uid) => <EdDecFlowSvg uid={uid} />),
  'ed-dec-res': slide(<>Phần còn lại <B>giống Encoder</B>, chỉ khác là Decoder có bộ trọng số riêng. Nhân W<sub>O</sub> rồi cộng Residual Connection, ta được <B>R</B> để đưa lên khối tiếp theo.</>, (uid) => <EdDecFlowSvg uid={uid} full />),
  'ed-x-need': slide(<>Decoder đã có R của {'<EOS>'} nhưng chưa nhìn thấy câu gốc. <B>Encoder-Decoder Attention</B> đưa output của Encoder vào.</>, (uid) => <EdCrossSvg uid={uid} stage="need" />),
  'ed-x-qkv': slide(<><B>Query</B> lấy từ <B>Decoder</B>. <B>Key</B> và <B>Value</B> lấy từ output của <B>Encoder</B>.</>, (uid) => <EdCrossSvg uid={uid} stage="qkv" />),
  'ed-x-weights': slide(<>So Query của {'<EOS>'} với Key của từng từ gốc, rồi qua <B>softmax</B> để biết nên chú ý từ gốc nào.</>, (uid) => <EdCrossSvg uid={uid} stage="weights" />),
  'ed-x-out': slide(<>Nhân trọng số với <B>Value</B> của từng từ gốc rồi cộng lại, ta được <B>Z</B>.</>, (uid) => <EdCrossSvg uid={uid} stage="out" />),
  'ed-x-multihead': slide(<>Khối này cũng là <B>Multi-Head</B>. Ghép Z của ba head, nhân W<sub>O</sub> rồi cộng <B>Residual Connection</B>, ta được R′.</>, (uid) => <EdWithMap uid={uid} active={2}><MhConcatSvg uid={uid} showWo label={'Của token <EOS>'} zHeads={CROSS_HEADS.map((h) => first(h.z))} zOut={first(CROSS_ZP)} add={{ name: 'R', values: ED_X_R, outName: 'R′', out: first(CROSS_R) }} /></EdWithMap>),
  'ed-mlp-res': slide(<>Tiếp theo là <B>MLP</B> và <B>Residual Connection</B> như ở Encoder, với bộ trọng số riêng.</>, (uid) => <EdWithMap uid={uid} active={3}><EdMlpSvg uid={uid} stage="res" /></EdWithMap>),
  'ed-out-linear': slide(<>Một lớp <B>Linear</B> đổi vector cuối thành 5 điểm số, mỗi điểm ứng với <B>một từ tiếng Anh</B> trong từ vựng.</>, (uid) => <EdWithMap uid={uid} active={4}><EdOutSvg uid={uid} stage="linear" /></EdWithMap>),
  'ed-out-pick': slide(<><B>Softmax</B> đổi 5 điểm số thành xác suất. Từ có xác suất cao nhất là <B>"I"</B>, đó là từ dịch đầu tiên.</>, (uid) => <EdWithMap uid={uid} active={5}><EdOutSvg uid={uid} stage="pick" /></EdWithMap>),
  'ed-out-next': slide(<>Với các từ sau, ta đưa từ vừa chọn vào input rồi <B>lặp lại</B>, cho đến khi chọn được <B>{'<EOS>'}</B>.</>, <EdStepsSvg />),
  'ed-summary': slide(<><B>Encoder</B> hiểu câu gốc. <B>Decoder</B> dựa vào đó và các từ đã dịch để chọn từ kế tiếp.</>, (uid) => <EdFullSvg uid={uid} />),
};
