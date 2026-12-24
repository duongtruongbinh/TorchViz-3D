import { useId } from 'react';
import { InlineMath, LessonImage } from '../../learningMdxComponents';

const DEEP_BLUE = '#205089';
const DARK_INK = '#030509';
const MUTED = '#64748B';
const BORDER = '#CBD5E1';
const DEFAULT_PAPER_COVER_ASSET = 'deep-learning/attention_is_all_you_need_paper.png';

export type TransformerSlide =
  | 'intro-prose'
  | 'rnn-overview'
  | 'rnn-seq2seq'
  | 'rnn-sharing-weights'
  | 'rnn-feedback-loops'
  | 'rnn-tradeoff'
  | 'rnn-long-range'
  | 'rnn-parallelization'
  | 'rnn-to-transformer'
  | 'machine-translation-intro'
  | 'emb-text-to-numbers'
  | 'emb-intro-word-embedding'
  | 'emb-simple-nn-idea'
  | 'emb-vocabulary'
  | 'emb-token-concept'
  | 'emb-token-levels'
  | 'emb-block-breakdown'
  | 'emb-token-id-step'
  | 'emb-token-id-limit'
  | 'emb-token-vector-step'
  | 'emb-token-parallel'
  | 'emb-order-problem'
  | 'emb-trained-jointly'
  | 'emb-onehot-explain'
  | 'emb-positional-need'
  | 'emb-node-wrapup'
  | 'tok-emb-simple-nn'
  | 'tok-emb-learn-e-bridge'
  | 'tok-emb-map-rows'
  | 'tok-emb-map-weights'
  | 'tok-emb-map-cols'
  | 'tok-emb-vocab-scale'
  | 'tok-emb-forward-pass'
  | 'tok-emb-choose-dim'
  | 'tok-emb-dim-scale'
  | 'tok-emb-neuron-purpose'
  | 'tok-emb-init-activation'
  | 'tok-emb-linear-output'
  | 'tok-emb-je-representation'
  | 'tok-emb-etudiant-input'
  | 'tok-emb-etudiant-linear'
  | 'tok-emb-etudiant-representation'
  | 'tok-emb-recap'
  | 'tok-emb-reuse-all'
  | 'tok-emb-any-length'
  | 'tok-emb-backprop-optimize'
  | 'pos-enc-order-problem'
  | 'pos-enc-intro'
  | 'pos-enc-add-slots'
  | 'pos-enc-sin-cos'
  | 'pos-enc-freq-intro'
  | 'pos-enc-xaxis-intro'
  | 'pos-enc-green-example'
  | 'pos-enc-orange-example'
  | 'pos-enc-fill-remaining'
  | 'pos-enc-token0-slice'
  | 'pos-enc-all-tokens-slice'
  | 'pos-enc-repeat-note'
  | 'pos-enc-wider-waves'
  | 'pos-enc-unique-sequence'
  | 'pos-enc-final-sum'
  | 'pos-enc-swap-setup'
  | 'pos-enc-swap-emb-same-pe'
  | 'pos-enc-middle-unchanged'
  | 'pos-enc-flow-wrapup'
  | 'sa-it-question'
  | 'attention-intuition'
  | 'sa-encode-each'
  | 'sa-association'
  | 'sa-similarity-impact'
  | 'sa-polysemy-mole'
  | 'sa-dot-product-question'
  | SaSlideId
  | MhSlideId
  | EdSlideId;

function ArrowMarker({ id, color }: { id: string; color: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill={color} />
    </marker>
  );
}

// Slide 1: Prose intro (1/3 left) + Attention Is All You Need (2017) cover (2/3 right)
function IntroProseSlide({ assetPath }: { assetPath?: string }) {
  return (
    <div className="my-2 w-full grid grid-cols-1 md:grid-cols-3 items-center gap-8 px-2">
      <div className="md:col-span-1 space-y-5 text-left font-normal text-[#030509] leading-relaxed" style={{ fontSize: '19px' }}>
        <p>
          Từ các <strong className="text-[#205089]">LLM</strong> quen thuộc như ChatGPT, Claude, Gemini đến thế hệ{' '}
          <strong className="text-[#205089]">Chatbot</strong> và <strong className="text-[#205089]">AI Agent</strong> có thể tự
          lập kế hoạch, gọi công cụ và giải quyết tác vụ nhiều bước — hầu hết các hệ thống AI phổ biến hiện nay đều chạy trên một
          kiến trúc nền tảng chung: <strong className="text-[#205089]">Transformer</strong>.
        </p>
        <p>
          Kiến trúc này lần đầu được giới thiệu năm <strong className="text-[#205089]">2017</strong> trong bài báo kinh điển{' '}
          <strong className="text-[#205089]">Attention Is All You Need</strong> của nhóm nghiên cứu tại Google.
        </p>
      </div>

      <div className="md:col-span-2 flex justify-center">
        <LessonImage
          assetPath={assetPath ?? DEFAULT_PAPER_COVER_ASSET}
          alt="Trang đầu bài báo Attention Is All You Need (Vaswani et al., 2017)"
          aspectRatio="507 / 648"
          maxWidth="520px"
          className="w-full max-w-[520px]"
          frameClassName="w-full overflow-hidden rounded-lg border border-[#CBD5E1] shadow-sm bg-white"
        />
      </div>
    </div>
  );
}

// ============================================================
// Slides 2–5: Shared Unrolled RNN Diagram with Focus Dimming
// ============================================================
function RnnUnrolledSvg({
  uid,
  mode,
}: {
  uid: string;
  mode: 'overview' | 'seq2seq' | 'sharing' | 'feedback';
}) {
  const arrDark = `tr-rnn-d-${mode}-${uid}`;
  const arrMuted = `tr-rnn-m-${mode}-${uid}`;
  const isDimNodes = mode === 'sharing' || mode === 'feedback';
  const nodeFillIn = isDimNodes ? '#E2E8F0' : '#C6E0B4';
  const nodeFillHid = isDimNodes ? '#E2E8F0' : '#C6E0B4';
  const nodeFillOut = isDimNodes ? '#E2E8F0' : '#FCA5A5';
  const nodeTextIn = isDimNodes ? '#94A3B8' : '#14532D';
  const nodeTextHid = isDimNodes ? '#94A3B8' : '#14532D';
  const nodeTextOut = isDimNodes ? '#94A3B8' : '#7F1D1D';

  const vArrowStroke = mode === 'sharing' || mode === 'feedback' ? '#CBD5E1' : '#1E293B';
  const vArrowMarker = mode === 'sharing' || mode === 'feedback' ? arrMuted : arrDark;
  const wArrowStroke = mode === 'sharing' ? '#CBD5E1' : '#1E293B';
  const wArrowMarker = mode === 'sharing' ? arrMuted : arrDark;
  const uArrowStroke = mode === 'sharing' ? '#CBD5E1' : '#1E293B';
  const uArrowMarker = mode === 'sharing' ? arrMuted : arrDark;

  const WeightBadge = ({
    x,
    y,
    label,
    kind,
  }: {
    x: number;
    y: number;
    label: string;
    kind: 'W' | 'U' | 'V';
  }) => {
    if (mode !== 'overview' && mode !== 'sharing') return null;
    if (mode === 'overview') {
      return (
        <text x={x} y={y + 4} textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#1E293B">
          {label}
        </text>
      );
    }
    const styles = {
      W: { fill: '#FEF3C7', text: '#B45309' },
      U: { fill: '#DCFCE7', text: '#15803D' },
      V: { fill: '#DBEAFE', text: DEEP_BLUE },
    }[kind];
    return (
      <g>
        <rect x={x - 15} y={y - 12} width="30" height="24" rx="5" fill={styles.fill} />
        <text x={x} y={y + 5} textAnchor="middle" fontSize="13.5" fontWeight="800" fill={styles.text}>
          {label}
        </text>
      </g>
    );
  };

  if (mode === 'seq2seq') {
    const steps: ReadonlyArray<{
      x: number;
      inLabel: string;
      outLabel: string;
      scale: number;
      yOffset: number;
      muted?: boolean;
    }> = [
      { x: 350, inLabel: 'xₜ₋₂', outLabel: 'oₜ₋₁', scale: 1.12, yOffset: 8 },
      { x: 520, inLabel: 'xₜ₋₁', outLabel: 'oₜ', scale: 0.94, yOffset: -8 },
      { x: 656, inLabel: 'xₜ', outLabel: 'oₜ₊₁', scale: 0.72, yOffset: -22, muted: true },
    ];

    return (
      <svg viewBox="0 0 740 270" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Recurrent có nghĩa là Sequence to Sequence theo từng bước thời gian">
        <defs>
          <ArrowMarker id={arrDark} color="#1E293B" />
          <ArrowMarker id={arrMuted} color="#CBD5E1" />
        </defs>

        {/* Left rolled cell */}
        <g>
          <circle cx="88" cy="48" r="28" fill="#FCA5A5" />
          <text x="88" y="54" textAnchor="middle" fontSize="16" fontWeight="700" fill="#7F1D1D">O</text>
          <line x1="88" y1="118" x2="88" y2="82" stroke="#1E293B" strokeWidth="1.8" markerEnd={`url(#${arrDark})`} />
          <rect x="40" y="118" width="96" height="36" rx="8" fill="#C6E0B4" />
          <text x="88" y="141" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#14532D">Tanh</text>
          <path d="M 94 118 C 176 80, 176 192, 96 156" fill="none" stroke="#1E293B" strokeWidth="1.8" markerEnd={`url(#${arrDark})`} />
          <line x1="88" y1="202" x2="88" y2="160" stroke="#1E293B" strokeWidth="1.8" markerEnd={`url(#${arrDark})`} />
          <circle cx="88" cy="230" r="28" fill="#C6E0B4" />
          <text x="88" y="236" textAnchor="middle" fontSize="16" fontWeight="700" fill="#14532D">X</text>
        </g>

        <text x="206" y="144" textAnchor="middle" fontSize="28" fontWeight="700" fill="#1E293B">=</text>

        {/* Perspective connecting arrows */}
        <line x1="406" y1="142" x2="466" y2="128" stroke="#1E293B" strokeWidth="1.8" markerEnd={`url(#${arrDark})`} />
        <line x1="566" y1="124" x2="614" y2="114" stroke="#1E293B" strokeWidth="1.6" markerEnd={`url(#${arrDark})`} />

        {/* Unrolled perspective steps */}
        {steps.map((s) => {
          const r = 27 * s.scale;
          const bw = 96 * s.scale;
          const bh = 36 * s.scale;
          const cyHid = 136 + s.yOffset;
          const cyOut = cyHid - 86 * s.scale;
          const cyIn = cyHid + 86 * s.scale;
          const fillIn = s.muted ? '#E2E8F0' : '#C6E0B4';
          const fillOut = s.muted ? '#E2E8F0' : '#FCA5A5';
          const txtIn = s.muted ? '#94A3B8' : '#14532D';
          const txtOut = s.muted ? '#94A3B8' : '#7F1D1D';
          const stroke = s.muted ? '#CBD5E1' : '#1E293B';
          const marker = s.muted ? arrMuted : arrDark;
          return (
            <g key={s.inLabel}>
              <circle cx={s.x} cy={cyOut} r={r} fill={fillOut} />
              <text x={s.x} y={cyOut + 5} textAnchor="middle" fontSize={14 * s.scale} fontWeight="700" fill={txtOut}>{s.outLabel}</text>
              <line x1={s.x} y1={cyHid - bh / 2} x2={s.x} y2={cyOut + r + 5} stroke={stroke} strokeWidth="1.7" markerEnd={`url(#${marker})`} />
              <rect x={s.x - bw / 2} y={cyHid - bh / 2} width={bw} height={bh} rx="8" fill={fillIn} />
              <text x={s.x} y={cyHid + 5 * s.scale} textAnchor="middle" fontSize={14 * s.scale} fontWeight="700" fill={txtIn}>Tanh</text>
              <line x1={s.x} y1={cyIn - r} x2={s.x} y2={cyHid + bh / 2 + 5} stroke={stroke} strokeWidth="1.7" markerEnd={`url(#${marker})`} />
              <circle cx={s.x} cy={cyIn} r={r} fill={fillIn} />
              <text x={s.x} y={cyIn + 5} textAnchor="middle" fontSize={14 * s.scale} fontWeight="700" fill={txtIn}>{s.inLabel}</text>
            </g>
          );
        })}
      </svg>
    );
  }

  const unrolledXs = [330, 500, 670];
  const inLabels = ['xₜ₋₂', 'xₜ₋₁', 'xₜ'];
  const outLabels = ['oₜ₋₁', 'oₜ', 'oₜ₊₁'];

  return (
    <svg viewBox="0 0 740 270" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Sơ đồ trải phẳng mạng hồi quy RNN theo thời gian">
      <defs>
        <ArrowMarker id={arrDark} color="#1E293B" />
        <ArrowMarker id={arrMuted} color="#CBD5E1" />
      </defs>

      {/* Left rolled cell */}
      <g>
        <circle cx="88" cy="48" r="28" fill={nodeFillOut} />
        <text x="88" y="54" textAnchor="middle" fontSize="16" fontWeight="700" fill={nodeTextOut}>O</text>
        <line x1="88" y1="118" x2="88" y2="82" stroke={vArrowStroke} strokeWidth="1.8" markerEnd={`url(#${vArrowMarker})`} />
        <WeightBadge x={64} y={100} label="V" kind="V" />

        <rect x="40" y="118" width="96" height="36" rx="8" fill={nodeFillHid} />
        {!isDimNodes && (
          <text x="88" y="141" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={nodeTextHid}>Tanh</text>
        )}

        {/* Recurrent loop */}
        <path
          d="M 94 118 C 178 78, 178 194, 96 156"
          fill="none"
          stroke={uArrowStroke}
          strokeWidth={mode === 'feedback' ? 2.2 : 1.8}
          markerEnd={`url(#${uArrowMarker})`}
        />
        <WeightBadge x={162} y={102} label="U" kind="U" />
        {mode === 'feedback' && (
          <>
            <text x="136" y="92" textAnchor="middle" fontSize="11" fontWeight="700" fill={DEEP_BLUE}>output</text>
            <text x="136" y="188" textAnchor="middle" fontSize="11" fontWeight="700" fill={DEEP_BLUE}>input</text>
          </>
        )}

        <line x1="88" y1="202" x2="88" y2="160" stroke={wArrowStroke} strokeWidth="1.8" markerEnd={`url(#${wArrowMarker})`} />
        <WeightBadge x={64} y={180} label="W" kind="W" />
        {mode === 'feedback' && (
          <text x="64" y="185" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">input</text>
        )}

        <circle cx="88" cy="230" r="28" fill={nodeFillIn} />
        <text x="88" y="236" textAnchor="middle" fontSize="16" fontWeight="700" fill={nodeTextIn}>X</text>
      </g>

      <text x="206" y="144" textAnchor="middle" fontSize="28" fontWeight="700" fill="#1E293B">=</text>

      {/* Incoming feedback arrow for step 0 in feedback mode */}
      {mode === 'feedback' && (
        <g>
          <line x1="236" y1="136" x2="276" y2="136" stroke="#1E293B" strokeWidth="2.2" markerEnd={`url(#${arrDark})`} />
          <text x="256" y="126" textAnchor="middle" fontSize="11" fontWeight="700" fill={DEEP_BLUE}>input</text>
        </g>
      )}

      {/* Horizontal recurrent arrows between unrolled cells */}
      {unrolledXs.slice(0, -1).map((x, i) => {
        const nextX = unrolledXs[i + 1];
        const midX = (x + nextX) / 2;
        return (
          <g key={`u-arr-${x}`}>
            <line
              x1={x + 48}
              y1="136"
              x2={nextX - 54}
              y2="136"
              stroke={uArrowStroke}
              strokeWidth={mode === 'feedback' ? 2.2 : 1.8}
              markerEnd={`url(#${uArrowMarker})`}
            />
            <WeightBadge x={midX} y={118} label="U" kind="U" />
            {mode === 'feedback' && (
              <>
                <text x={x + 68} y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill={DEEP_BLUE}>output</text>
                <text x={nextX - 68} y="156" textAnchor="middle" fontSize="11" fontWeight="700" fill={DEEP_BLUE}>input</text>
              </>
            )}
          </g>
        );
      })}

      {/* 3 unrolled cells */}
      {unrolledXs.map((x, i) => (
        <g key={inLabels[i]}>
          <circle cx={x} cy="48" r="28" fill={nodeFillOut} />
          <text x={x} y="54" textAnchor="middle" fontSize="15" fontWeight="700" fill={nodeTextOut}>{outLabels[i]}</text>

          <line x1={x} y1="118" x2={x} y2="82" stroke={vArrowStroke} strokeWidth="1.8" markerEnd={`url(#${vArrowMarker})`} />
          <WeightBadge x={x + 24} y={100} label="V" kind="V" />

          <rect x={x - 48} y="118" width="96" height="36" rx="8" fill={nodeFillHid} />
          {!isDimNodes && (
            <text x={x} y="141" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={nodeTextHid}>Tanh</text>
          )}

          <line x1={x} y1="202" x2={x} y2="160" stroke={wArrowStroke} strokeWidth="1.8" markerEnd={`url(#${wArrowMarker})`} />
          <WeightBadge x={x + 24} y={180} label="W" kind="W" />
          {mode === 'feedback' && (
            <text x={x + 26} y="185" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">input</text>
          )}

          <circle cx={x} cy="230" r="28" fill={nodeFillIn} />
          <text x={x} y="236" textAnchor="middle" fontSize="15" fontWeight="700" fill={nodeTextIn}>{inLabels[i]}</text>
        </g>
      ))}
    </svg>
  );
}

function RnnOverviewSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Trước Transformer, <strong className="text-[#205089]">Recurrent Neural Network (RNN)</strong> là kiến trúc tiêu chuẩn cho
        dữ liệu chuỗi: một khối xử lý lặp đi lặp lại theo từng bước thời gian.
      </div>
      <RnnUnrolledSvg uid={uid} mode="overview" />
    </div>
  );
}

function RnnSeq2SeqSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Tính hồi quy đầu tiên là xử lý <strong className="text-[#205089]">Sequence to Sequence</strong>: nhận từng phần tử đầu
        vào và sinh đầu ra nối tiếp theo thứ tự thời gian.
      </div>
      <RnnUnrolledSvg uid={uid} mode="seq2seq" />
    </div>
  );
}

function RnnSharingWeightsSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Mọi bước thời gian đều <strong className="text-[#205089]">dùng chung một bộ trọng số (W, U, V)</strong> thay vì học bộ
        tham số riêng cho từng vị trí.
      </div>
      <RnnUnrolledSvg uid={uid} mode="sharing" />
    </div>
  );
}

function RnnFeedbackLoopsSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Trạng thái đầu ra của bước trước quay lại làm đầu vào của bước sau thông qua{' '}
        <strong className="text-[#205089]">vòng lặp phản hồi (Feedback Loops)</strong>.
      </div>
      <RnnUnrolledSvg uid={uid} mode="feedback" />
    </div>
  );
}

// Slide 6: Pros & Cons of Recurrent design (Sharing Weights + Feedback Loops)
function RnnTradeoffSlide() {
  const rows: ReadonlyArray<{ title: string; pro: string; con: string }> = [
    {
      title: 'Sharing Weights',
      pro: 'Xử lý chuỗi độ dài bất kỳ với số tham số cố định',
      con: 'Nhân lặp trọng số U qua nhiều hàm Tanh gây Vanishing / Exploding Gradient',
    },
    {
      title: 'Feedback Loops',
      pro: 'Lưu và truyền ngữ cảnh quá khứ qua từng bước thời gian',
      con: 'Bước sau phải chờ bước trước, không song song hóa được trên GPU',
    },
  ];

  return (
    <div className="my-4 w-full space-y-8">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Chính <strong className="text-[#205089]">Sharing Weights</strong> và{' '}
        <strong className="text-[#205089]">Feedback Loops</strong> vừa là ưu điểm, vừa tạo nên hai hạn chế cốt lõi của{' '}
        <strong className="text-[#205089]">RNN</strong>.
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        {rows.map((row) => (
          <div key={row.title} className="grid grid-cols-1 md:grid-cols-[175px_1fr] gap-4 items-start border-b border-[#E2E8F0] pb-5 last:border-b-0">
            <div className="text-base font-bold text-[#205089] pt-0.5">{row.title}</div>
            <div className="space-y-2.5">
              <div className="flex items-start gap-3 text-[15.5px] text-[#030509]">
                <svg viewBox="0 0 20 20" className="w-5 h-5 shrink-0 mt-0.5" fill="none" aria-hidden="true">
                  <path d="M4.5 10.5L8.2 14.2L15.8 6.2" stroke="#15803D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>{row.pro}</span>
              </div>
              <div className="flex items-start gap-3 text-[15.5px] text-[#030509]">
                <svg viewBox="0 0 20 20" className="w-5 h-5 shrink-0 mt-0.5" fill="none" aria-hidden="true">
                  <path d="M5.5 5.5L14.5 14.5M14.5 5.5L5.5 14.5" stroke="#B91C1C" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
                <span>{row.con}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Slide 7: RNN long-range vanishing memory with proportional color-banded hidden states
function RnnLongRangeSlide({ uid }: { uid: string }) {
  const arrId = `tr-rnn-lr-${uid}`;
  const palette = ['#205089', '#0EA5A4', '#F59E0B', '#6366F1', '#E11D48'] as const;
  const steps: ReadonlyArray<{
    token: string;
    state: string;
    time: string;
    x: number;
    shares: readonly number[];
  }> = [
    { token: 'passport', state: 'h₀', time: 't = 0', x: 76, shares: [1] },
    { token: 'taxi', state: 'h₁', time: 't = 1', x: 218, shares: [0.5, 0.5] },
    { token: 'queue', state: 'h₂', time: 't = 2', x: 360, shares: [0.25, 0.25, 0.5] },
    { token: 'immigration', state: 'h₃', time: 't = 3', x: 502, shares: [0.125, 0.125, 0.25, 0.5] },
    { token: '___', state: 'h₄', time: 't = 4', x: 644, shares: [0.0625, 0.0625, 0.125, 0.25, 0.5] },
  ];
  const boxW = 84;
  const boxH = 54;
  const boxY = 82;

  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        <strong className="text-[#205089]">RNN</strong> truyền thông tin qua chuỗi trạng thái ẩn nối tiếp, nên tín hiệu từ ngữ
        cảnh xa dễ bị pha loãng và suy hao bởi <strong className="text-[#205089]">Vanishing Gradient</strong>.
      </div>

      <svg viewBox="0 0 720 220" className="w-full max-w-3xl mx-auto h-auto" role="img" aria-label="Tín hiệu từ từ passport bị thu hẹp dần qua các trạng thái ẩn h0 đến h4 của RNN">
        <defs>
          <ArrowMarker id={arrId} color="#334155" />
          {steps.map((step, i) => (
            <clipPath key={step.state} id={`tr-rnn-clip-${uid}-${i}`}>
              <rect x={step.x - boxW / 2} y={boxY} width={boxW} height={boxH} rx="9" />
            </clipPath>
          ))}
        </defs>

        {/* Horizontal sequential arrows */}
        {steps.slice(0, -1).map((step, i) => (
          <line
            key={`h-arr-${step.state}`}
            x1={step.x + boxW / 2 + 4}
            y1={boxY + boxH / 2}
            x2={steps[i + 1].x - boxW / 2 - 8}
            y2={boxY + boxH / 2}
            stroke="#334155"
            strokeWidth="2.2"
            markerEnd={`url(#${arrId})`}
          />
        ))}

        {/* Hidden states, input arrows, output arrows */}
        {steps.map((step, i) => {
          const left = step.x - boxW / 2;
          let cursor = left;
          return (
            <g key={step.state}>
              {/* Top label & output arrow */}
              <text x={step.x} y="24" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#475569">
                {step.time}
              </text>
              <line
                x1={step.x}
                y1={boxY - 2}
                x2={step.x}
                y2="40"
                stroke="#334155"
                strokeWidth="2"
                markerEnd={`url(#${arrId})`}
              />

              {/* Proportional color bands inside rounded rectangle */}
              <g clipPath={`url(#tr-rnn-clip-${uid}-${i})`}>
                {step.shares.map((share, bandIdx) => {
                  const w = boxW * share;
                  const rx = cursor;
                  cursor += w;
                  return (
                    <rect
                      key={`${step.state}-${bandIdx}`}
                      x={rx}
                      y={boxY}
                      width={w + 0.5}
                      height={boxH}
                      fill={palette[bandIdx]}
                    />
                  );
                })}
              </g>

              {/* Crisp subtle border */}
              <rect
                x={left}
                y={boxY}
                width={boxW}
                height={boxH}
                rx="9"
                fill="none"
                stroke="#1E293B"
                strokeOpacity="0.18"
                strokeWidth="1.2"
              />

              {/* Centered h_t pill for legibility */}
              <rect
                x={step.x - 16}
                y={boxY + boxH / 2 - 11}
                width="32"
                height="22"
                rx="5"
                fill="#030509"
                fillOpacity="0.48"
              />
              <text
                x={step.x}
                y={boxY + boxH / 2 + 5}
                textAnchor="middle"
                fontSize="13.5"
                fontWeight="700"
                fill="#FFFFFF"
              >
                {step.state}
              </text>

              {/* Bottom input arrow & token */}
              <line
                x1={step.x}
                y1="178"
                x2={step.x}
                y2={boxY + boxH + 6}
                stroke="#334155"
                strokeWidth="2"
                markerEnd={`url(#${arrId})`}
              />
              <text
                x={step.x}
                y="202"
                textAnchor="middle"
                fontSize="14"
                fontWeight="700"
                fill={palette[i]}
              >
                {step.token}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// Slide 8: LSTM (left) & GRU (right) gated cells — still sequential O(n)
function RnnParallelizationSlide({ uid }: { uid: string }) {
  const arrLstm = `tr-lstm-${uid}`;
  const arrGru = `tr-gru-${uid}`;

  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Dù <strong className="text-[#205089]">LSTM</strong> và <strong className="text-[#205089]">GRU</strong> cải thiện trí nhớ
        bằng cổng, mỗi bước vẫn phải chờ bước trước nên mất <strong className="text-[#205089]">O(n) bước tuần tự</strong> trên GPU.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start max-w-5xl mx-auto">
        {/* Left: LSTM */}
        <div className="space-y-1 text-center">
          <div className="text-base font-bold text-[#205089]">LSTM</div>
          <svg viewBox="0 0 420 225" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Cấu trúc tế bào LSTM với forget gate, input gate và output gate">
            <defs>
              <ArrowMarker id={arrLstm} color={DARK_INK} />
            </defs>

            {/* Cell container */}
            <rect x="44" y="34" width="332" height="158" rx="20" fill="#DCFCE7" stroke={DEEP_BLUE} strokeWidth="1.5" strokeDasharray="5 4" />

            {/* Cell state highway c_{t-1} -> c_t */}
            <line x1="24" y1="58" x2="390" y2="58" stroke={DARK_INK} strokeWidth="2" markerEnd={`url(#${arrLstm})`} />
            <text x="14" y="62" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_INK}>cₜ₋₁</text>
            <text x="405" y="62" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_INK}>cₜ</text>

            {/* Bottom bus h_{t-1} & x_t */}
            <path d="M 24 170 L 266 170 Q 278 170 278 158 L 278 148" fill="none" stroke={DARK_INK} strokeWidth="2" />
            <path d="M 64 208 L 64 182 Q 64 170 76 170" fill="none" stroke={DARK_INK} strokeWidth="2" />
            <text x="14" y="174" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_INK}>hₜ₋₁</text>
            <text x="50" y="212" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_INK}>xₜ</text>

            {/* Forget gate stem & arrow */}
            <line x1="96" y1="170" x2="96" y2="73" stroke={DARK_INK} strokeWidth="1.8" markerEnd={`url(#${arrLstm})`} />

            {/* Input gate stem & curved arrow to candidate multiply */}
            <line x1="164" y1="170" x2="164" y2="148" stroke={DARK_INK} strokeWidth="1.8" />
            <path d="M 164 128 L 164 118 Q 164 108 176 108 L 201 108" fill="none" stroke={DARK_INK} strokeWidth="1.8" markerEnd={`url(#${arrLstm})`} />

            {/* Candidate tanh stem -> multiply -> add */}
            <line x1="216" y1="170" x2="216" y2="73" stroke={DARK_INK} strokeWidth="1.8" markerEnd={`url(#${arrLstm})`} />

            {/* Output gate arrow to output multiply */}
            <path d="M 278 128 L 278 118 Q 278 108 290 108 L 307 108" fill="none" stroke={DARK_INK} strokeWidth="1.8" markerEnd={`url(#${arrLstm})`} />

            {/* Cell state -> tanh -> output multiply -> h_t (right & top) */}
            <line x1="322" y1="58" x2="322" y2="108" stroke={DARK_INK} strokeWidth="1.8" />
            <path d="M 322 118 L 322 156 Q 322 170 336 170 L 390 170" fill="none" stroke={DARK_INK} strokeWidth="2" markerEnd={`url(#${arrLstm})`} />
            <path d="M 342 170 Q 354 170 354 156 L 354 64" fill="none" stroke={DARK_INK} strokeWidth="2" />
            <line x1="354" y1="52" x2="354" y2="20" stroke={DARK_INK} strokeWidth="2" markerEnd={`url(#${arrLstm})`} />
            <text x="366" y="18" textAnchor="start" fontSize="12.5" fontWeight="700" fill={DARK_INK}>hₜ</text>
            <text x="405" y="174" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_INK}>hₜ</text>

            {/* Gate pills */}
            <rect x="64" y="128" width="64" height="20" rx="5" fill="#FEF08A" />
            <text x="96" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={DARK_INK}>forget gate</text>

            <rect x="136" y="128" width="56" height="20" rx="5" fill="#FEF08A" />
            <text x="164" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={DARK_INK}>input gate</text>

            <rect x="248" y="128" width="60" height="20" rx="5" fill="#FEF08A" />
            <text x="278" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={DARK_INK}>output gate</text>

            {/* Tanh boxes */}
            <rect x="198" y="128" width="36" height="20" rx="4" fill="#FFFFFF" stroke={DARK_INK} strokeWidth="1.6" />
            <text x="216" y="142" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={DARK_INK}>tanh</text>

            <rect x="304" y="68" width="36" height="20" rx="4" fill="#FFFFFF" stroke={DARK_INK} strokeWidth="1.6" />
            <text x="322" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={DARK_INK}>tanh</text>

            {/* Pointwise ops */}
            {[
              [96, 58, '⊙'],
              [216, 58, '+'],
              [216, 108, '⊙'],
              [322, 108, '⊙'],
            ].map(([cx, cy, sym]) => (
              <g key={`${cx}-${cy}`}>
                <circle cx={Number(cx)} cy={Number(cy)} r="10" fill="#FFFFFF" stroke={DARK_INK} strokeWidth="1.6" />
                <text x={Number(cx)} y={Number(cy) + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INK}>{sym}</text>
              </g>
            ))}
          </svg>
        </div>

        {/* Right: GRU */}
        <div className="space-y-1 text-center">
          <div className="text-base font-bold text-[#205089]">GRU</div>
          <svg viewBox="0 0 420 225" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Cấu trúc tế bào GRU với reset gate và update gate">
            <defs>
              <ArrowMarker id={arrGru} color={DARK_INK} />
            </defs>

            {/* Cell container */}
            <rect x="44" y="34" width="332" height="158" rx="20" fill="#DCFCE7" stroke={DEEP_BLUE} strokeWidth="1.5" strokeDasharray="5 4" />

            {/* Hidden state highway h_{t-1} -> h_t */}
            <line x1="24" y1="58" x2="390" y2="58" stroke={DARK_INK} strokeWidth="2" markerEnd={`url(#${arrGru})`} />
            <line x1="358" y1="58" x2="358" y2="20" stroke={DARK_INK} strokeWidth="2" markerEnd={`url(#${arrGru})`} />
            <text x="14" y="62" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_INK}>hₜ₋₁</text>
            <text x="348" y="18" textAnchor="end" fontSize="12.5" fontWeight="700" fill={DARK_INK}>oₜ</text>
            <text x="398" y="48" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_INK}>hₜ</text>

            {/* Left branch from h_{t-1} down to gate bus (y=158) */}
            <path d="M 52 58 Q 64 58 64 70 L 64 146 Q 64 158 76 158 L 216 158 Q 226 158 226 148" fill="none" stroke={DARK_INK} strokeWidth="1.8" />
            {/* x_t entering gate bus & candidate bus (y=176) */}
            <path d="M 64 208 L 64 168 Q 64 158 76 158" fill="none" stroke={DARK_INK} strokeWidth="1.8" />
            <path d="M 64 186 Q 64 176 76 176 L 308 176 Q 320 176 320 164 L 320 148" fill="none" stroke={DARK_INK} strokeWidth="1.8" />
            <text x="50" y="212" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_INK}>xₜ</text>

            {/* Second branch from h_{t-1} down through reset multiply to candidate bus */}
            <path d="M 92 58 Q 104 58 104 70 L 104 152" fill="none" stroke={DARK_INK} strokeWidth="1.8" />
            <path d="M 104 164 Q 104 176 116 176" fill="none" stroke={DARK_INK} strokeWidth="1.8" />

            {/* Reset gate stem & curved arrow (r_t) to reset multiply */}
            <line x1="150" y1="158" x2="150" y2="148" stroke={DARK_INK} strokeWidth="1.8" />
            <path d="M 150 128 L 150 112 Q 150 102 138 102 L 119 102" fill="none" stroke={DARK_INK} strokeWidth="1.8" markerEnd={`url(#${arrGru})`} />
            <text x="136" y="96" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_INK}>rₜ</text>

            {/* Update gate -> (1-) -> multiply AND branch right -> multiply */}
            <line x1="226" y1="128" x2="226" y2="73" stroke={DARK_INK} strokeWidth="1.8" markerEnd={`url(#${arrGru})`} />
            <path d="M 226 112 Q 226 104 236 104 L 305 104" fill="none" stroke={DARK_INK} strokeWidth="1.8" markerEnd={`url(#${arrGru})`} />
            <text x="214" y="118" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_INK}>zₜ</text>

            {/* Candidate tanh -> multiply -> add */}
            <line x1="320" y1="128" x2="320" y2="73" stroke={DARK_INK} strokeWidth="1.8" markerEnd={`url(#${arrGru})`} />
            <text x="336" y="122" textAnchor="start" fontSize="11.5" fontWeight="700" fill={DARK_INK}>h̃ₜ</text>

            {/* Gate pills */}
            <rect x="118" y="128" width="64" height="20" rx="5" fill="#FEF08A" />
            <text x="150" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={DARK_INK}>reset gate</text>

            <rect x="192" y="128" width="68" height="20" rx="5" fill="#FEF08A" />
            <text x="226" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={DARK_INK}>update gate</text>

            {/* Tanh box */}
            <rect x="302" y="128" width="36" height="20" rx="4" fill="#FFFFFF" stroke={DARK_INK} strokeWidth="1.6" />
            <text x="320" y="142" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={DARK_INK}>tanh</text>

            {/* (1-) oval */}
            <ellipse cx="226" cy="86" rx="15" ry="9" fill="#FFFFFF" stroke={DARK_INK} strokeWidth="1.6" />
            <text x="226" y="90" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={DARK_INK}>1−</text>

            {/* Pointwise ops */}
            {[
              [104, 102, '⊙'],
              [226, 58, '⊙'],
              [320, 58, '+'],
              [320, 104, '⊙'],
            ].map(([cx, cy, sym]) => (
              <g key={`${cx}-${cy}`}>
                <circle cx={Number(cx)} cy={Number(cy)} r="10" fill="#FFFFFF" stroke={DARK_INK} strokeWidth="1.6" />
                <text x={Number(cx)} y={Number(cy) + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INK}>{sym}</text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}

// Slide 9: How Transformer solves RNN's 3 bottlenecks (RNN/LSTM -> Transformer)
function RnnToTransformerBridgeSlide({ uid }: { uid: string }) {
  const arrId = `tr-bridge-${uid}`;
  const rows: ReadonlyArray<{
    category: string;
    before: string;
    after: string;
    detail: string;
  }> = [
    {
      category: 'Tính toán',
      before: 'Tuần tự O(n)',
      after: 'Song song trên GPU',
      detail: 'Bỏ vòng lặp phản hồi, xử lý mọi token cùng lúc',
    },
    {
      category: 'Ngữ cảnh',
      before: 'Bộ nhớ ngắn hạn hₜ',
      after: 'Ngữ cảnh toàn cục',
      detail: 'Self-Attention nối thẳng mọi cặp token trong 1 bước',
    },
    {
      category: 'Gradient',
      before: 'Vanishing qua Uᵀ',
      after: 'Hạn chế Vanishing Gradient',
      detail: 'Bỏ chuỗi nhân lặp Uᵀ, giữ gradient ổn định nhờ Residual Connection và LayerNorm',
    },
  ];

  return (
    <div className="my-4 w-full space-y-8">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        <strong className="text-[#205089]">Transformer</strong> thay thế vòng lặp tuần tự bằng{' '}
        <strong className="text-[#205089]">Self-Attention</strong> và{' '}
        <strong className="text-[#205089]">Residual Connection</strong>, giải quyết đồng thời cả ba nút thắt của{' '}
        <strong className="text-[#205089]">RNN</strong>.
      </div>

      <div className="max-w-3xl mx-auto space-y-5">
        {rows.map((row) => (
          <div
            key={row.category}
            className="grid grid-cols-1 md:grid-cols-[100px_165px_36px_1fr] gap-3 items-center border-b border-[#E2E8F0] pb-4 last:border-b-0"
          >
            <div className="text-sm font-bold text-[#64748B]">{row.category}</div>
            <div className="text-[15px] font-medium text-[#64748B] opacity-75">{row.before}</div>
            <svg viewBox="0 0 36 20" className="w-8 h-5 hidden md:block" aria-hidden="true">
              <defs>
                <ArrowMarker id={`${arrId}-${row.category}`} color={DEEP_BLUE} />
              </defs>
              <line x1="2" y1="10" x2="28" y2="10" stroke={DEEP_BLUE} strokeWidth="2.2" markerEnd={`url(#${arrId}-${row.category})`} />
            </svg>
            <div className="space-y-0.5">
              <div className="text-base font-bold text-[#205089]">{row.after}</div>
              <div className="text-sm text-[#475569]">{row.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Slide 10: Machine Translation framing (French -> Transformer -> English)
function MachineTranslationIntroSlide({ uid }: { uid: string }) {
  const arrId = `tr-mt-${uid}`;
  return (
    <div className="my-4 w-full space-y-8">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Để làm quen với kiến trúc <strong className="text-[#205089]">Transformer</strong>, ta bắt đầu từ bài toán kinh điển đã
        khai sinh ra nó: <strong className="text-[#205089]">Dịch máy (Machine Translation)</strong>.
      </div>

      <svg viewBox="0 0 700 130" className="w-full max-w-3xl mx-auto h-auto" role="img" aria-label="Bài toán dịch máy từ tiếng Pháp Je suis étudiant qua Transformer sang tiếng Anh I am a student">
        <defs>
          <ArrowMarker id={arrId} color={DEEP_BLUE} />
        </defs>

        {/* Source: French */}
        <text x="115" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={MUTED}>Tiếng Pháp</text>
        <rect x="20" y="46" width="190" height="54" rx="10" fill="#FFFFFF" stroke={BORDER} strokeWidth="1.8" />
        <text x="115" y="79" textAnchor="middle" fontSize="15.5" fontWeight="600" fill={DARK_INK}>"Je suis étudiant"</text>

        {/* Arrow -> Transformer */}
        <line x1="214" y1="73" x2="262" y2="73" stroke={DEEP_BLUE} strokeWidth="2.2" markerEnd={`url(#${arrId})`} />

        {/* Transformer block */}
        <rect x="270" y="42" width="160" height="62" rx="12" fill={DEEP_BLUE} />
        <text x="350" y="79" textAnchor="middle" fontSize="16.5" fontWeight="700" fill="#FFFFFF">Transformer</text>

        {/* Arrow -> English */}
        <line x1="434" y1="73" x2="482" y2="73" stroke={DEEP_BLUE} strokeWidth="2.2" markerEnd={`url(#${arrId})`} />

        {/* Target: English */}
        <text x="585" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DEEP_BLUE}>Tiếng Anh</text>
        <rect x="490" y="46" width="190" height="54" rx="10" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="2" />
        <text x="585" y="79" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={DEEP_BLUE}>"I am a student"</text>
      </svg>
    </div>
  );
}

// ============================================================
// Node 2: Word Embedding
// ============================================================

function EmbTextToNumbersSvg({ uid, showEmbeddingBlock = false }: { uid: string; showEmbeddingBlock?: boolean }) {
  const arrId = `tr-emb1-${showEmbeddingBlock ? 'e' : 'n'}-${uid}`;
  const frRows: ReadonlyArray<[string, string]> = [
    ['Je', '[0.12, −0.45, …]'],
    ['suis', '[−0.31, 0.72, …]'],
    ['étudiant', '[0.64, 0.19, …]'],
  ];

  if (showEmbeddingBlock) {
    return (
      <svg viewBox="0 0 880 278" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Câu tiếng Pháp qua Embedding thành số, vào Transformer rồi qua Unembedding thành câu tiếng Anh">
        <defs>
          <ArrowMarker id={arrId} color={DEEP_BLUE} />
        </defs>

        {/* Source: French */}
        <text x="86" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill={MUTED}>Tiếng Pháp</text>
        <rect x="8" y="34" width="156" height="48" rx="9" fill="#FFFFFF" stroke={BORDER} strokeWidth="1.6" />
        <text x="86" y="63" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={DARK_INK}>"Je suis étudiant"</text>

        <line x1="168" y1="58" x2="192" y2="58" stroke={DEEP_BLUE} strokeWidth="2" markerEnd={`url(#${arrId})`} />

        {/* Highlighted Embedding block */}
        <rect x="200" y="32" width="122" height="52" rx="10" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="2.4" />
        <text x="261" y="63" textAnchor="middle" fontSize="14.5" fontWeight="800" fill={DEEP_BLUE}>Embedding</text>

        <line x1="326" y1="58" x2="352" y2="58" stroke={DEEP_BLUE} strokeWidth="2" markerEnd={`url(#${arrId})`} />

        {/* Un-highlighted Transformer block */}
        <rect x="360" y="34" width="124" height="48" rx="10" fill="#FFFFFF" stroke={BORDER} strokeWidth="1.6" />
        <text x="422" y="63" textAnchor="middle" fontSize="14.5" fontWeight="600" fill={MUTED}>Transformer</text>

        <line x1="488" y1="58" x2="514" y2="58" stroke={DEEP_BLUE} strokeWidth="2" markerEnd={`url(#${arrId})`} />

        {/* Highlighted Unembedding block */}
        <rect x="522" y="32" width="136" height="52" rx="10" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="2.4" />
        <text x="590" y="63" textAnchor="middle" fontSize="14.5" fontWeight="800" fill={DEEP_BLUE}>Unembedding</text>

        <line x1="662" y1="58" x2="686" y2="58" stroke={DEEP_BLUE} strokeWidth="2" markerEnd={`url(#${arrId})`} />

        {/* Target: English */}
        <text x="782" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill={MUTED}>Tiếng Anh</text>
        <rect x="694" y="34" width="176" height="48" rx="9" fill="#FFFFFF" stroke={BORDER} strokeWidth="1.6" />
        <text x="782" y="63" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={DARK_INK}>"I am a student"</text>

        {/* Down arrow from Embedding */}
        <line x1="261" y1="88" x2="261" y2="124" stroke={DEEP_BLUE} strokeWidth="2.2" markerEnd={`url(#${arrId})`} />

        {/* Numeric vectors under Embedding */}
        <rect x="156" y="132" width="210" height="126" rx="10" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="1.8" />
        {frRows.map(([tok, vec], i) => (
          <g key={tok}>
            <text x="168" y={162 + i * 36} fontSize="12.5" fontWeight="700" fill={DEEP_BLUE}>{tok}</text>
            <text x="234" y={162 + i * 36} fontSize="12" fontWeight="500" fill={DARK_INK} fontFamily="monospace">{vec}</text>
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 700 278" className="w-full max-w-3xl mx-auto h-auto" role="img" aria-label="Câu tiếng Pháp được chuyển thành các vector số trong Transformer">
      <defs>
        <ArrowMarker id={arrId} color={DEEP_BLUE} />
      </defs>

      {/* Top row: exact duplicate of Node 1 Slide 10 */}
      <text x="115" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={MUTED}>Tiếng Pháp</text>
      <rect x="20" y="34" width="190" height="50" rx="10" fill="#FFFFFF" stroke={BORDER} strokeWidth="1.8" />
      <text x="115" y="65" textAnchor="middle" fontSize="15" fontWeight="600" fill={DARK_INK}>"Je suis étudiant"</text>

      <line x1="214" y1="59" x2="262" y2="59" stroke={DEEP_BLUE} strokeWidth="2.2" markerEnd={`url(#${arrId})`} />

      <rect x="270" y="30" width="160" height="58" rx="12" fill={DEEP_BLUE} />
      <text x="350" y="65" textAnchor="middle" fontSize="16" fontWeight="700" fill="#FFFFFF">Transformer</text>

      <line x1="434" y1="59" x2="482" y2="59" stroke={DEEP_BLUE} strokeWidth="2.2" markerEnd={`url(#${arrId})`} />

      <text x="585" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DEEP_BLUE}>Tiếng Anh</text>
      <rect x="490" y="34" width="190" height="50" rx="10" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="2" />
      <text x="585" y="65" textAnchor="middle" fontSize="15" fontWeight="700" fill={DEEP_BLUE}>"I am a student"</text>

      {/* Down arrow from French input */}
      <line x1="115" y1="88" x2="115" y2="124" stroke={DEEP_BLUE} strokeWidth="2.2" markerEnd={`url(#${arrId})`} />

      {/* Left numeric vectors (French) */}
      <rect x="14" y="132" width="206" height="126" rx="10" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="1.8" />
      {frRows.map(([tok, vec], i) => (
        <g key={tok}>
          <text x="26" y={162 + i * 36} fontSize="12.5" fontWeight="700" fill={DEEP_BLUE}>{tok}</text>
          <text x="92" y={162 + i * 36} fontSize="12" fontWeight="500" fill={DARK_INK} fontFamily="monospace">{vec}</text>
        </g>
      ))}
    </svg>
  );
}

// Node 2 Slide 1: Duplicate of Slide 10 Node 1 with BOTH input & output arrows pointing down to numbers
function EmbTextToNumbersSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        <strong className="text-[#205089]">Transformer</strong> cũng là một dạng{' '}
        <strong className="text-[#205089]">Neural Network</strong>, nên các ký tự phải biểu diễn dưới dạng{' '}
        <strong className="text-[#205089]">con số</strong>.
      </div>
      <EmbTextToNumbersSvg uid={uid} />
    </div>
  );
}

// Node 2 Slide 2: Two-column intro to Word Embedding (text left, diagram with Embedding block right)
function EmbIntroWordEmbeddingSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full grid grid-cols-1 md:grid-cols-[1fr_1.55fr] items-center gap-8 px-2">
      <div className="text-left font-normal text-[#030509] leading-relaxed" style={{ fontSize: '19px' }}>
        Có nhiều cách để chuyển từ ngữ thành con số, nhưng với <strong className="text-[#205089]">Neural Network</strong>,
        phương pháp phổ biến nhất được gọi là <strong className="text-[#205089]">Word Embedding</strong>.
      </div>
      <div>
        <EmbTextToNumbersSvg uid={uid} showEmbeddingBlock />
      </div>
    </div>
  );
}

// Node 2 Slide 3: Main idea — simple neural network with one input per word/symbol in vocab
function EmbSimpleNnIdeaSlide() {
  const vocabInputs: ReadonlyArray<{ label: string; y: number }> = [
    { label: 'Je', y: 40 },
    { label: 'suis', y: 92 },
    { label: 'étudiant', y: 144 },
    { label: '<EOS>', y: 196 },
  ];
  const hiddenYs = [84, 152];
  const outYs = [40, 92, 144, 196];

  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Ý tưởng chính của <strong className="text-[#205089]">Word Embedding</strong> là dùng một{' '}
        <strong className="text-[#205089]">mạng neural đơn giản</strong> có{' '}
        <strong className="text-[#205089]">một đầu vào riêng</strong> cho từng từ và ký hiệu trong bộ từ vựng.
      </div>

      <svg viewBox="0 0 680 236" className="w-full max-w-3xl mx-auto h-auto" role="img" aria-label="Mạng neural đơn giản với mỗi từ và ký hiệu trong bộ từ vựng ứng với một nút đầu vào riêng">
        {/* Dimmed hidden -> output connections & output layer */}
        <g opacity="0.28">
          {hiddenYs.map((hy) =>
            outYs.map((oy) => (
              <line key={`ho-${hy}-${oy}`} x1="364" y1={hy} x2="546" y2={oy} stroke="#64748B" strokeWidth="1.6" />
            )),
          )}
          {outYs.map((oy, i) => (
            <circle key={`out-${i}`} cx="564" cy={oy} r="16" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
          ))}
        </g>

        {/* Focused input -> hidden connections */}
        {vocabInputs.map((inp) =>
          hiddenYs.map((hy) => (
            <line
              key={`ih-${inp.label}-${hy}`}
              x1="196"
              y1={inp.y}
              x2="332"
              y2={hy}
              stroke={DEEP_BLUE}
              strokeWidth="1.8"
              opacity="0.7"
            />
          )),
        )}

        {/* Hidden layer nodes */}
        {hiddenYs.map((hy, i) => (
          <circle key={`hid-${i}`} cx="348" cy={hy} r="17" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="2.2" />
        ))}

        {/* Focused input layer nodes + vocab labels */}
        {vocabInputs.map((inp) => (
          <g key={inp.label}>
            <text x="150" y={inp.y + 5} textAnchor="end" fontSize="15" fontWeight="700" fill={DEEP_BLUE}>
              {inp.label}
            </text>
            <circle cx="180" cy={inp.y} r="16" fill={DEEP_BLUE} />
          </g>
        ))}
      </svg>
    </div>
  );
}

// Node 2 Slide 4: Pre-defined Vocabulary (alphabetical vertical list + <EOS>)
function EmbVocabularySlide({ uid }: { uid: string }) {
  const arrId = `tr-vocab-${uid}`;
  const vocabItems: ReadonlyArray<{ token: string; special?: boolean }> = [
    { token: 'étudiant' },
    { token: 'Je' },
    { token: 'suis' },
    { token: '<EOS>', special: true },
  ];

  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Để có thể đưa <strong className="text-[#205089]">Input</strong> vào mạng này, ta phải định nghĩa trước bộ từ điển{' '}
        <strong className="text-[#205089]">Vocabulary</strong> chứa mọi từ và ký hiệu đặc biệt mà mô hình được phép sử dụng.
      </div>

      <svg viewBox="0 0 640 186" className="w-full max-w-2xl mx-auto h-auto" role="img" aria-label="Tập hợp các từ và ký hiệu đặc biệt thành danh sách dọc Vocabulary xếp theo alphabet">
        <defs>
          <ArrowMarker id={arrId} color={DEEP_BLUE} />
        </defs>

        {/* Left: sample sentences (vertically centered) */}
        <rect x="30" y="84" width="206" height="44" rx="9" fill="#FFFFFF" stroke={BORDER} strokeWidth="1.6" />
        <text x="133" y="111" textAnchor="middle" fontSize="14.5" fontWeight="600" fill={DARK_INK}>"Je suis étudiant"</text>

        {/* Arrow -> Vocabulary */}
        <line x1="252" y1="106" x2="344" y2="106" stroke={DEEP_BLUE} strokeWidth="2.2" markerEnd={`url(#${arrId})`} />

        {/* Right: Single vertical alphabetical column */}
        <text x="456" y="22" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={DEEP_BLUE}>Vocabulary (|V| = 4)</text>
        {vocabItems.map((item, idx) => {
          const y = 36 + idx * 35;
          return (
            <g key={item.token}>
              <rect
                x="366"
                y={y}
                width="180"
                height="29"
                rx="7"
                fill={item.special ? DEEP_BLUE : '#FFFFFF'}
                stroke={DEEP_BLUE}
                strokeWidth={item.special ? 2 : 1.5}
              />
              <text
                x="456"
                y={y + 19}
                textAnchor="middle"
                fontSize="13.5"
                fontWeight="700"
                fill={item.special ? '#FFFFFF' : DARK_INK}
              >
                {item.token}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// Node 2 Slide 5: Token concept continuing directly from Slide 4 vertical Vocabulary list
function EmbTokenConceptSlide() {
  const vocabItems: ReadonlyArray<{ token: string; special?: boolean }> = [
    { token: 'étudiant' },
    { token: 'Je' },
    { token: 'suis' },
    { token: '<EOS>', special: true },
  ];

  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Mỗi phần tử trong <strong className="text-[#205089]">Vocabulary</strong> — dù là một từ, một phần của từ hay ký hiệu
        đặc biệt như <strong className="text-[#205089]">&lt;EOS&gt;</strong> — đều được gọi chung là{' '}
        <strong className="text-[#205089]">Token</strong>.
      </div>

      <svg viewBox="0 0 640 170" className="w-full max-w-2xl mx-auto h-auto" role="img" aria-label="Mọi từ và ký hiệu đặc biệt trong Vocabulary đều gọi chung là Token">
        {/* Left: same vertical alphabetical Vocabulary list from Slide 4 */}
        {vocabItems.map((item, idx) => {
          const y = 18 + idx * 35;
          return (
            <g key={item.token}>
              <rect
                x="76"
                y={y}
                width="176"
                height="29"
                rx="7"
                fill={item.special ? DEEP_BLUE : '#FFFFFF'}
                stroke={DEEP_BLUE}
                strokeWidth={item.special ? 2 : 1.5}
              />
              <text
                x="164"
                y={y + 19}
                textAnchor="middle"
                fontSize="13.5"
                fontWeight="700"
                fill={item.special ? '#FFFFFF' : DARK_INK}
              >
                {item.token}
              </text>
            </g>
          );
        })}

        {/* Bracket 1: 3 words (y = 18..117) */}
        <path d="M 264 22 L 278 22 L 278 113 L 264 113" fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="278" y1="67" x2="294" y2="67" stroke="#94A3B8" strokeWidth="1.8" />
        <text x="304" y="72" fontSize="14.5" fontWeight="600" fill="#475569">Từ (Words)</text>

        {/* Bracket 2: <EOS> (y = 123..152) */}
        <line x1="264" y1="138" x2="294" y2="138" stroke={DEEP_BLUE} strokeWidth="1.8" />
        <text x="304" y="143" fontSize="14.5" fontWeight="600" fill={DEEP_BLUE}>Ký hiệu đặc biệt</text>

        {/* Outer grouping bracket -> Token */}
        <path d="M 436 22 L 452 22 L 452 148 L 436 148" fill="none" stroke={DEEP_BLUE} strokeWidth="2.2" strokeLinecap="round" />
        <line x1="452" y1="85" x2="472" y2="85" stroke={DEEP_BLUE} strokeWidth="2.2" />
        <rect x="478" y="63" width="112" height="44" rx="10" fill={DEEP_BLUE} />
        <text x="534" y="91" textAnchor="middle" fontSize="17" fontWeight="700" fill="#FFFFFF">Token</text>
      </svg>
    </div>
  );
}

// Node 2 Slide 6: Tokenization levels (Character, Word [focused], Subword)
function EmbTokenLevelsSlide() {
  const levels: ReadonlyArray<{
    name: string;
    tokens: readonly string[];
    focused?: boolean;
  }> = [
    { name: 'Character-level', tokens: ['s', 't', 'u', 'd', 'y', 'i', 'n', 'g'] },
    { name: 'Word-level', tokens: ['studying'], focused: true },
    { name: 'Subword-level', tokens: ['study', 'ing'] },
  ];

  return (
    <div className="my-4 w-full space-y-8">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Có nhiều mức tách <strong className="text-[#205089]">Token</strong> khác nhau (Character, Word, Subword), nhưng để đơn
        giản ta tạm xét ở mức <strong className="text-[#205089]">Word-level</strong>: mỗi{' '}
        <strong className="text-[#205089]">Token</strong> là một từ.
      </div>

      <div className="max-w-2xl mx-auto space-y-5">
        {levels.map((lv) => (
          <div
            key={lv.name}
            className={`grid grid-cols-1 sm:grid-cols-[150px_1fr] items-center gap-4 border-b border-[#E2E8F0] pb-4 last:border-b-0 ${
              lv.focused ? 'opacity-100' : 'opacity-35'
            }`}
          >
            <div className={`text-sm font-bold ${lv.focused ? 'text-[#205089]' : 'text-[#475569]'}`}>{lv.name}</div>
            <div className="flex flex-wrap gap-2">
              {lv.tokens.map((tok, i) => (
                <span
                  key={`${lv.name}-${i}`}
                  className={`px-3 py-1.5 rounded-lg font-mono text-sm font-semibold ${
                    lv.focused
                      ? 'bg-[#EFF6FF] text-[#205089] border-2 border-[#205089]'
                      : 'bg-white text-[#475569] border border-[#CBD5E1]'
                  }`}
                >
                  "{tok}"
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Shared StripeBar helper for Node 2 Embedding slides
function EmbeddingStripeBar({ x, y, stripes }: { x: number; y: number; stripes: readonly string[] }) {
  return (
    <g>
      {stripes.map((color, idx) => (
        <rect key={idx} x={x} y={y + idx * 4} width="26" height="4.2" fill={color} />
      ))}
      <rect x={x} y={y} width="26" height={stripes.length * 4} rx="2" fill="none" stroke="#CBD5E1" strokeWidth="0.8" />
    </g>
  );
}

// Shared persistent top pipeline anchor across Node 2 Slides 7–10 & Node 3
function EmbeddingPipelineAnchor({
  uid,
  active,
  showStepMeta = false,
  showOutputMatrix = false,
}: {
  uid: string;
  active: 'all' | 'token-id' | 'token-emb' | 'pos-enc';
  showStepMeta?: boolean;
  showOutputMatrix?: boolean;
}) {
  const arrBlue = `tr-anc-b-${active}-${uid}`;
  const arrGray = `tr-anc-g-${active}-${uid}`;
  const steps: ReadonlyArray<{
    id: 'token-id' | 'token-emb' | 'pos-enc';
    num: string;
    label: string;
    desc1: string;
    desc2: string;
    x: number;
    w: number;
  }> = [
    { id: 'token-id', num: '1', label: 'Token ID', desc1: 'Tra cứu chỉ số', desc2: 'trong Vocabulary', x: 184, w: 110 },
    { id: 'token-emb', num: '2', label: 'Token Embedding', desc1: 'Ánh xạ ID thành', desc2: 'dense vector ℝᵈ', x: 320, w: 142 },
    { id: 'pos-enc', num: '3', label: 'Positional Encoding', desc1: 'Cộng thêm thông tin', desc2: 'thứ tự vị trí', x: 488, w: 140 },
  ];

  const cyList = [2, 26, 50, 74] as const;

  return (
    <svg
      viewBox={showStepMeta ? `${showOutputMatrix ? '0 -36 896 184' : '0 -14 780 142'}` : '0 0 780 78'}
      className={showOutputMatrix ? 'w-full max-w-5xl mx-auto h-auto' : 'w-full max-w-4xl mx-auto h-auto'}
      role="img"
      aria-label="Luồng cố định từ câu nguồn qua Token ID, Token Embedding, Positional Encoding vào Transformer"
    >
      <defs>
        <ArrowMarker id={arrBlue} color={DEEP_BLUE} />
        <ArrowMarker id={arrGray} color="#94A3B8" />
      </defs>

      {/* Left: Source sentence (or 4 parallel tokens on Slide 14 wrap-up) */}
      {showOutputMatrix ? (
        <g>
          {['Je', 'suis', 'étudiant', '<EOS>'].map((tok, i) => {
            const cy = cyList[i];
            const isSpecial = tok === '<EOS>';
            return (
              <g key={tok}>
                <rect
                  x="60"
                  y={cy - 9.5}
                  width="74"
                  height="19"
                  rx="5"
                  fill={isSpecial ? DEEP_BLUE : '#FFFFFF'}
                  stroke={isSpecial ? DEEP_BLUE : BORDER}
                  strokeWidth="1.4"
                />
                <text
                  x="97"
                  y={cy + 4}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill={isSpecial ? '#FFFFFF' : DARK_INK}
                >
                  {tok}
                </text>
                <line x1="136" y1={cy} x2="167" y2={cy} stroke={DEEP_BLUE} strokeWidth="1.6" markerEnd={`url(#${arrBlue})`} />
              </g>
            );
          })}
        </g>
      ) : (
        <g opacity="0.45">
          <rect x="8" y="18" width="138" height="40" rx="8" fill="#FFFFFF" stroke={BORDER} strokeWidth="1.5" />
          <text x="77" y="43" textAnchor="middle" fontSize="12" fontWeight="600" fill={DARK_INK}>"Je suis étudiant"</text>
          <line x1="148" y1="38" x2="168" y2="38" stroke="#94A3B8" strokeWidth="1.6" markerEnd={`url(#${arrGray})`} />
        </g>
      )}

      {/* Dashed Embedding container */}
      <rect
        x="172"
        y={showOutputMatrix ? -12 : 8}
        width="468"
        height={showOutputMatrix ? 100 : 60}
        rx="12"
        fill="#FFFFFF"
        stroke={DEEP_BLUE}
        strokeWidth="1.6"
        strokeDasharray="5 4"
      />

      {/* Internal arrows */}
      <line
        x1="296"
        y1="38"
        x2="315"
        y2="38"
        stroke={active === 'all' || active === 'token-emb' ? DEEP_BLUE : '#CBD5E1'}
        strokeWidth="1.8"
        markerEnd={`url(#${active === 'all' || active === 'token-emb' ? arrBlue : arrGray})`}
      />
      <line
        x1="464"
        y1="38"
        x2="483"
        y2="38"
        stroke={active === 'all' || active === 'pos-enc' ? DEEP_BLUE : '#CBD5E1'}
        strokeWidth="1.8"
        markerEnd={`url(#${active === 'all' || active === 'pos-enc' ? arrBlue : arrGray})`}
      />

      {/* 3 Sub-blocks */}
      {steps.map((s) => {
        const isFocused = active === 'all' || active === s.id;
        return (
          <g key={s.id} opacity={isFocused ? 1 : 0.3}>
            <rect
              x={s.x}
              y={showOutputMatrix ? 6 : 18}
              width={s.w}
              height={showOutputMatrix ? 64 : 40}
              rx="8"
              fill={isFocused ? '#EFF6FF' : '#FFFFFF'}
              stroke={isFocused ? DEEP_BLUE : BORDER}
              strokeWidth={isFocused ? 2.2 : 1.4}
            />
            <text
              x={s.x + s.w / 2}
              y="43"
              textAnchor="middle"
              fontSize="12.5"
              fontWeight={isFocused ? '800' : '600'}
              fill={isFocused ? DEEP_BLUE : MUTED}
            >
              {s.label}
            </text>
            {showStepMeta && (
              <>
                <circle cx={s.x + s.w / 2} cy={showOutputMatrix ? -12 : 4} r="10.5" fill={DEEP_BLUE} />
                <text x={s.x + s.w / 2} y={showOutputMatrix ? -7.5 : 8.5} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#FFFFFF">
                  {s.num}
                </text>
                <text x={s.x + s.w / 2} y={showOutputMatrix ? 112 : 92} textAnchor="middle" fontSize="12.5" fontWeight="500" fill="#475569">
                  {s.desc1}
                </text>
                <text x={s.x + s.w / 2} y={showOutputMatrix ? 130 : 110} textAnchor="middle" fontSize="12.5" fontWeight="500" fill="#475569">
                  {s.desc2}
                </text>
              </>
            )}
          </g>
        );
      })}

      {/* Optional Output Matrix X (n x d) before Transformer */}
      {showOutputMatrix ? (
        <>
          {cyList.map((cy) => (
            <line key={cy} x1="642" y1={cy} x2="665" y2={cy} stroke={DEEP_BLUE} strokeWidth="1.6" markerEnd={`url(#${arrBlue})`} />
          ))}
          <g>
            <text x="716" y="-20" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={DEEP_BLUE}>X ∈ ℝⁿˣᵈ</text>
            <rect x="670" y="-12" width="92" height="100" rx="8" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="2.2" />
            {[
              ['#64748B', '#CBD5E1', '#475569', '#E2E8F0', '#334155', '#94A3B8', '#CBD5E1', '#475569'],
              ['#CBD5E1', '#334155', '#94A3B8', '#475569', '#E2E8F0', '#64748B', '#334155', '#94A3B8'],
              ['#475569', '#94A3B8', '#E2E8F0', '#334155', '#64748B', '#CBD5E1', '#475569', '#334155'],
              ['#334155', '#CBD5E1', '#64748B', '#94A3B8', '#334155', '#E2E8F0', '#64748B', '#CBD5E1'],
            ].map((row, rIdx) => (
              <g key={rIdx}>
                {row.map((c, cIdx) => (
                  <rect key={cIdx} x={676 + cIdx * 10.2} y={cyList[rIdx] - 7.5} width="9.2" height="15" rx="1.5" fill={c} />
                ))}
              </g>
            ))}
            {showStepMeta && (
              <>
                <text x="716" y="112" textAnchor="middle" fontSize="12.5" fontWeight="500" fill="#475569">
                  n hàng: số token
                </text>
                <text x="716" y="130" textAnchor="middle" fontSize="12.5" fontWeight="500" fill="#475569">
                  d cột: số chiều
                </text>
              </>
            )}
          </g>
          <g opacity="0.45">
            <line x1="766" y1="38" x2="786" y2="38" stroke="#94A3B8" strokeWidth="1.6" markerEnd={`url(#${arrGray})`} />
            <rect x="788" y="14" width="102" height="48" rx="8" fill="#FFFFFF" stroke={BORDER} strokeWidth="1.5" />
            <text x="839" y="43" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={DARK_INK}>Transformer</text>
          </g>
        </>
      ) : (
        <g opacity="0.45">
          <line x1="642" y1="38" x2="662" y2="38" stroke="#94A3B8" strokeWidth="1.6" markerEnd={`url(#${arrGray})`} />
          <rect x="666" y="18" width="106" height="40" rx="8" fill="#FFFFFF" stroke={BORDER} strokeWidth="1.5" />
          <text x="719" y="43" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={DARK_INK}>Transformer</text>
        </g>
      )}
    </svg>
  );
}

// Node 2 Slide 7: Overview of the 3 sub-blocks inside Embedding
function EmbBlockBreakdownSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Bên trong khối <strong className="text-[#205089]">Embedding</strong> thực chất gồm ba bước nối tiếp: ánh xạ sang{' '}
        <strong className="text-[#205089]">Token ID</strong>, tra cứu <strong className="text-[#205089]">Token Embedding</strong>,
        và cộng thêm <strong className="text-[#205089]">Positional Encoding</strong>.
      </div>

      <EmbeddingPipelineAnchor uid={uid} active="all" showStepMeta />
    </div>
  );
}

// Node 2 Slide 8: Step 1 ONLY — Lookup Token ID from numbered Vocabulary (0..3)
function EmbTokenIdStepSlide({ uid }: { uid: string }) {
  const arrId = `tr-etid-${uid}`;
  const vocab: ReadonlyArray<{ idx: number; token: string; active?: boolean; special?: boolean }> = [
    { idx: 0, token: 'étudiant', active: true },
    { idx: 1, token: 'Je', active: true },
    { idx: 2, token: 'suis', active: true },
    { idx: 3, token: '<EOS>', active: true, special: true },
  ];

  const rows: ReadonlyArray<{ token: string; id: number; special?: boolean }> = [
    { token: 'Je', id: 1 },
    { token: 'suis', id: 2 },
    { token: 'étudiant', id: 0 },
    { token: '<EOS>', id: 3, special: true },
  ];

  const vocabRowCy = (idx: number) => 70 + idx * 54 + 13;
  const seqRowCy = (i: number) => 66 + i * 54 + 17;

  return (
    <div className="my-4 w-full space-y-5">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Ở bước đầu tiên, từng từ trong câu được tra cứu trên <strong className="text-[#205089]">Vocabulary</strong> để lấy ra
        chỉ số nguyên cố định gọi là <strong className="text-[#205089]">Token ID</strong>.
      </div>

      <EmbeddingPipelineAnchor uid={uid} active="token-id" />

      <svg viewBox="0 0 600 306" className="w-full max-w-2xl mx-auto h-auto" role="img" aria-label="Tra cứu từng từ trong Vocabulary đánh số 0 đến 3 để lấy ra dãy Token ID 1, 2, 0, 3">
        <defs>
          <ArrowMarker id={arrId} color={DEEP_BLUE} />
        </defs>

        <text x="144" y="22" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={DEEP_BLUE}>Token ID</text>
        <text x="450" y="22" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={DEEP_BLUE}>Vocabulary (0–3)</text>

        {/* Left: Token ID column */}
        {rows.map((r, i) => {
          const y = 66 + i * 54;
          return (
            <g key={`tid-${r.token}`}>
              <rect
                x="78"
                y={y}
                width="132"
                height="34"
                rx="8"
                fill={r.special ? DEEP_BLUE : '#FFFFFF'}
                stroke={DEEP_BLUE}
                strokeWidth="2"
              />
              <text x="126" y={y + 22} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={r.special ? '#FFFFFF' : DARK_INK}>
                {r.token}
              </text>
              <line x1="172" y1={y + 6} x2="172" y2={y + 28} stroke={r.special ? 'rgba(255,255,255,0.35)' : BORDER} strokeWidth="1" />
              <text x="191" y={y + 22} textAnchor="middle" fontSize="14.5" fontWeight="800" fill={r.special ? '#FFFFFF' : DEEP_BLUE} fontFamily="monospace">
                {r.id}
              </text>
            </g>
          );
        })}

        {/* Lookup arrows: Token ID -> Vocabulary */}
        {rows.map((r, i) => {
          const y1 = seqRowCy(i);
          const y2 = vocabRowCy(r.id);
          return (
            <path
              key={`link-${r.token}`}
              d={`M 214 ${y1} C 286 ${y1}, 290 ${y2}, 358 ${y2}`}
              fill="none"
              stroke={DEEP_BLUE}
              strokeWidth="1.8"
              opacity="0.72"
              markerEnd={`url(#${arrId})`}
            />
          );
        })}

        {/* Right: Numbered Vocabulary */}
        {vocab.map((item) => {
          const y = 70 + item.idx * 54;
          return (
            <g key={item.token} opacity={item.active ? 1 : 0.28}>
              <rect
                x="366"
                y={y}
                width="168"
                height="26"
                rx="6"
                fill={item.special ? DEEP_BLUE : item.active ? '#EFF6FF' : '#FFFFFF'}
                stroke={item.active ? DEEP_BLUE : BORDER}
                strokeWidth={item.active ? 1.8 : 1.3}
              />
              <text
                x="386"
                y={y + 18}
                textAnchor="middle"
                fontSize="12"
                fontWeight="800"
                fill={item.special ? '#FFFFFF' : DEEP_BLUE}
                fontFamily="monospace"
              >
                {item.idx}
              </text>
              <line x1="404" y1={y + 5} x2="404" y2={y + 21} stroke={item.special ? 'rgba(255,255,255,0.35)' : BORDER} strokeWidth="1" />
              <text
                x="468"
                y={y + 18}
                textAnchor="middle"
                fontSize="13"
                fontWeight={item.active ? '700' : '500'}
                fill={item.special ? '#FFFFFF' : DARK_INK}
              >
                {item.token}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// Node 2 Slide 9: Limit of Token ID — duplicate of Slide 8 diagram with near/far distance annotations
function EmbTokenIdLimitSlide({ uid }: { uid: string }) {
  const arrBlue = `tr-lim-b-${uid}`;
  const arrRed = `tr-lim-r-${uid}`;
  const arrGray = `tr-lim-g-${uid}`;
  const vocab: ReadonlyArray<{ idx: number; token: string; highlight?: 'blue' | 'red'; special?: boolean }> = [
    { idx: 0, token: 'étudiant' },
    { idx: 1, token: 'Je', highlight: 'red' },
    { idx: 2, token: 'suis', highlight: 'red' },
    { idx: 3, token: '<EOS>', special: true },
  ];

  const rows: ReadonlyArray<{ token: string; id: number; special?: boolean }> = [
    { token: 'Je', id: 1 },
    { token: 'suis', id: 2 },
    { token: 'étudiant', id: 0 },
    { token: '<EOS>', id: 3, special: true },
  ];

  const vocabRowCy = (idx: number) => 70 + idx * 54 + 13;
  const seqRowCy = (i: number) => 66 + i * 54 + 17;

  return (
    <div className="my-4 w-full space-y-4">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        <strong className="text-[#205089]">Token ID</strong> chỉ là mã định danh gán theo thứ tự từ điển, hoàn toàn chưa mang{' '}
        <strong className="text-[#205089]">thông tin ngữ nghĩa</strong> hay mối quan hệ giữa các từ.
      </div>

      <EmbeddingPipelineAnchor uid={uid} active="token-id" />

      <svg viewBox="40 0 760 306" className="w-full max-w-3xl mx-auto h-auto" role="img" aria-label="Sơ đồ Token ID sang Vocabulary minh họa 1 (Je) và 2 (suis) có ID sát cạnh nhưng hoàn toàn không liên quan về nghĩa">
        <defs>
          <ArrowMarker id={arrBlue} color={DEEP_BLUE} />
          <ArrowMarker id={arrRed} color="#DC2626" />
          <ArrowMarker id={arrGray} color="#CBD5E1" />
        </defs>

        <text x="144" y="22" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={MUTED}>Token ID</text>
        <text x="430" y="22" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={DEEP_BLUE}>Vocabulary (0–3)</text>

        {/* Left: Token ID column (only Je and suis highlighted) */}
        {rows.map((r, i) => {
          const y = 66 + i * 54;
          const isEt = r.token === 'Je' || r.token === 'suis';
          return (
            <g key={`lim-tid-${r.token}`} opacity={isEt ? 1 : 0.25}>
              <rect
                x="78"
                y={y}
                width="132"
                height="34"
                rx="8"
                fill={r.special ? DEEP_BLUE : '#FFFFFF'}
                stroke={isEt ? DEEP_BLUE : BORDER}
                strokeWidth={isEt ? 2 : 1.4}
              />
              <text x="126" y={y + 22} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={r.special ? '#FFFFFF' : DARK_INK}>
                {r.token}
              </text>
              <line x1="172" y1={y + 6} x2="172" y2={y + 28} stroke={r.special ? 'rgba(255,255,255,0.35)' : BORDER} strokeWidth="1" />
              <text x="191" y={y + 22} textAnchor="middle" fontSize="14.5" fontWeight="800" fill={r.special ? '#FFFFFF' : DEEP_BLUE} fontFamily="monospace">
                {r.id}
              </text>
            </g>
          );
        })}

        {/* Lookup arrows */}
        {rows.map((r, i) => {
          const y1 = seqRowCy(i);
          const y2 = vocabRowCy(r.id);
          const isEt = r.token === 'Je' || r.token === 'suis';
          return (
            <path
              key={`lim-link-${r.token}`}
              d={`M 214 ${y1} C 276 ${y1}, 280 ${y2}, 338 ${y2}`}
              fill="none"
              stroke={isEt ? DEEP_BLUE : '#CBD5E1'}
              strokeWidth={isEt ? 2 : 1.4}
              opacity={isEt ? 0.9 : 0.3}
              markerEnd={`url(#${isEt ? arrBlue : arrGray})`}
            />
          );
        })}

        {/* Right: Vocabulary (0..3) with 1, 2 highlighted */}
        {vocab.map((item) => {
          const y = 70 + item.idx * 54;
          const isBlue = item.highlight === 'blue';
          const isRed = item.highlight === 'red';
          const isLit = isBlue || isRed;
          const stroke = isRed ? '#DC2626' : isBlue ? DEEP_BLUE : BORDER;
          const fill = isRed ? '#FEF2F2' : isBlue ? '#EFF6FF' : '#FFFFFF';
          const idFill = isRed ? '#DC2626' : DEEP_BLUE;
          return (
            <g key={`lim-v-${item.token}`} opacity={isLit ? 1 : 0.25}>
              <rect
                x="346"
                y={y}
                width="168"
                height="26"
                rx="6"
                fill={fill}
                stroke={stroke}
                strokeWidth={isLit ? 2 : 1.3}
              />
              <text x="366" y={y + 18} textAnchor="middle" fontSize="12" fontWeight="800" fill={idFill} fontFamily="monospace">
                {item.idx}
              </text>
              <line x1="384" y1={y + 5} x2="384" y2={y + 21} stroke={isRed ? '#FCA5A5' : isBlue ? '#93C5FD' : BORDER} strokeWidth="1" />
              <text x="448" y={y + 18} textAnchor="middle" fontSize="13" fontWeight={isLit ? '700' : '500'} fill={isRed ? '#B91C1C' : DARK_INK}>
                {item.token}
              </text>
            </g>
          );
        })}

        {/* Annotation (Red): 1 (Je) <-> 2 (suis) adjacent IDs, unrelated meaning */}
        <path
          d={`M 522 ${vocabRowCy(1)} L 538 ${vocabRowCy(1)} L 538 ${vocabRowCy(2)} L 522 ${vocabRowCy(2)}`}
          fill="none"
          stroke="#DC2626"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line x1="538" y1={(vocabRowCy(1) + vocabRowCy(2)) / 2} x2="560" y2={(vocabRowCy(1) + vocabRowCy(2)) / 2} stroke="#DC2626" strokeWidth="1.8" markerEnd={`url(#${arrRed})`} />
        <text x="568" y={(vocabRowCy(1) + vocabRowCy(2)) / 2 + 4} fontSize="12.5" fontWeight="700" fill="#DC2626">
          Sát cạnh dù khác nghĩa
        </text>

      </svg>

      <div className="text-center font-mono text-base font-bold text-[#DC2626]">
        1 (Je) + 1 (Je) ≠ 2 (suis)
      </div>
    </div>
  );
}

// Node 2 Slide 10: Step 2 — Token ID -> Token Embedding vectors
function EmbTokenVectorSvg({
  uid,
  highlightParallel = false,
}: {
  uid: string;
  highlightParallel?: boolean;
}) {
  const arrId = `tr-etvec-${highlightParallel ? 'par' : 'base'}-${uid}`;
  const rows: ReadonlyArray<{
    token: string;
    id: number;
    special?: boolean;
    tokStripes: readonly string[];
  }> = [
    {
      token: 'Je',
      id: 4,
      tokStripes: ['#64748B', '#CBD5E1', '#475569', '#E2E8F0', '#334155', '#94A3B8', '#CBD5E1', '#475569'],
    },
    {
      token: 'suis',
      id: 6,
      tokStripes: ['#CBD5E1', '#334155', '#94A3B8', '#475569', '#E2E8F0', '#64748B', '#334155', '#94A3B8'],
    },
    {
      token: 'étudiant',
      id: 2,
      tokStripes: ['#475569', '#94A3B8', '#E2E8F0', '#334155', '#64748B', '#CBD5E1', '#475569', '#334155'],
    },
    {
      token: '<EOS>',
      id: 7,
      special: true,
      tokStripes: ['#334155', '#CBD5E1', '#64748B', '#94A3B8', '#334155', '#E2E8F0', '#64748B', '#CBD5E1'],
    },
  ];

  return (
    <svg viewBox="0 0 760 236" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label={highlightParallel ? 'Bốn Token ID đi song song cùng lúc qua khối Token Embedding sang 4 dense vector' : 'Ánh xạ từ từng Token ID qua khối Token Embedding sang dense vector tương ứng'}>
      <defs>
        <ArrowMarker id={arrId} color={DEEP_BLUE} />
      </defs>

      <text x="114" y="22" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={MUTED}>Token ID</text>

      {highlightParallel && (
        <g>
          <text x="245" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill={DEEP_BLUE}>
            Song song (cùng lúc)
          </text>
          <rect
            x="188"
            y="34"
            width="116"
            height="190"
            rx="10"
            fill="#EFF6FF"
            stroke={DEEP_BLUE}
            strokeWidth="1.4"
            strokeDasharray="4 4"
            opacity="0.85"
          />
          <rect
            x="472"
            y="34"
            width="114"
            height="190"
            rx="10"
            fill="#EFF6FF"
            stroke={DEEP_BLUE}
            strokeWidth="1.4"
            strokeDasharray="4 4"
            opacity="0.85"
          />
          <text x="529" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill={DEEP_BLUE}>
            Song song (cùng lúc)
          </text>
        </g>
      )}

      {/* Middle tall Token Embedding box spanning all 4 rows */}
      <rect
        x="312"
        y="34"
        width="152"
        height="190"
        rx="12"
        fill="#EFF6FF"
        stroke={DEEP_BLUE}
        strokeWidth="2.2"
      />
      <text x="388" y="124" textAnchor="middle" fontSize="15" fontWeight="800" fill={DEEP_BLUE}>
        Token
      </text>
      <text x="388" y="144" textAnchor="middle" fontSize="15" fontWeight="800" fill={DEEP_BLUE}>
        Embedding
      </text>

      {rows.map((r, i) => {
        const y = 40 + i * 48;
        const cy = y + 16;
        return (
          <g key={r.token}>
            <rect
              x="48"
              y={y - 1}
              width="132"
              height="34"
              rx="8"
              fill={r.special ? DEEP_BLUE : '#FFFFFF'}
              stroke={r.special ? DEEP_BLUE : BORDER}
              strokeWidth="1.6"
            />
            <text x="96" y={cy + 5} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={r.special ? '#FFFFFF' : DARK_INK}>
              {r.token}
            </text>
            <line x1="142" y1={y + 5} x2="142" y2={y + 27} stroke={r.special ? 'rgba(255,255,255,0.35)' : BORDER} strokeWidth="1" />
            <text x="161" y={cy + 5} textAnchor="middle" fontSize="14" fontWeight="800" fill={r.special ? '#FFFFFF' : DEEP_BLUE} fontFamily="monospace">
              {r.id}
            </text>

            {/* Arrow: Token ID -> Token Embedding box */}
            <line x1="186" y1={cy} x2="304" y2={cy} stroke={DEEP_BLUE} strokeWidth="2" markerEnd={`url(#${arrId})`} />

            {/* Arrow: Token Embedding box -> Dense vector */}
            <line x1="468" y1={cy} x2="584" y2={cy} stroke={DEEP_BLUE} strokeWidth="2" markerEnd={`url(#${arrId})`} />

            <EmbeddingStripeBar x={596} y={y} stripes={r.tokStripes} />
            <text x="634" y={cy + 5} fontSize="14.5" fontWeight="700" fill={DEEP_BLUE}>x{i + 1} ∈ ℝᵈ</text>
          </g>
        );
      })}
    </svg>
  );
}

function EmbTokenVectorStepSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Mỗi <strong className="text-[#205089]">Token ID</strong> được ánh xạ sang một{' '}
        <strong className="text-[#205089]">dense vector</strong> giàu ngữ nghĩa (ví dụ{' '}
        <strong className="text-[#205089]">768 chiều</strong> trong <strong className="text-[#205089]">GPT-2</strong>) để các từ
        gần nghĩa nằm gần nhau — gọi là <strong className="text-[#205089]">Token Embedding</strong>.
      </div>

      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <EmbTokenVectorSvg uid={uid} />
    </div>
  );
}

// Node 2 Slide 11: Parallel processing of all 4 tokens at once
function EmbTokenParallelSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Khác với RNN phải xử lý lần lượt từng từ, cả 4 token được đưa qua khối{' '}
        <strong className="text-[#205089]">Token Embedding</strong> cùng lúc để tạo dense vector{' '}
        <strong className="text-[#205089]">song song</strong>.
      </div>

      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <EmbTokenVectorSvg uid={uid} highlightParallel />
    </div>
  );
}

// Shared top-summary + matrix-multiplication SVG for Node 2 Slides 11 & 12
function EmbMatrixBreakdownSvg({
  uid,
  focus,
}: {
  uid: string;
  focus: 'matrix' | 'onehot';
}) {
  const arrBlue = `tr-ej-b-${focus}-${uid}`;
  const arrGray = `tr-ej-g-${focus}-${uid}`;
  const oneHot = [0, 1, 0, 0] as const;
  const eRows: ReadonlyArray<{ idx: number; vals: string; active?: boolean }> = [
    { idx: 0, vals: ' 0.64   0.19  −0.52   …' },
    { idx: 1, vals: ' 0.12  −0.45   0.88   …', active: true },
    { idx: 2, vals: '−0.31   0.72   0.05   …' },
    { idx: 3, vals: ' 0.09  −0.73   0.33   …' },
  ];
  const jeStripes = ['#64748B', '#CBD5E1', '#475569', '#E2E8F0', '#334155', '#94A3B8', '#CBD5E1', '#475569'];

  const isMatrixFocus = focus === 'matrix';
  const isOneHotFocus = focus === 'onehot';

  return (
    <svg viewBox="0 0 760 300" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Từ dòng Je (id = 1) sang x1, mũi tên chỉ xuống phép nhân vector one-hot với ma trận Embedding E (4 x d) ra dense vector x1">
      <defs>
        <ArrowMarker id={arrBlue} color={DEEP_BLUE} />
        <ArrowMarker id={arrGray} color="#94A3B8" />
      </defs>

      {/* Top row: kept from Slide 10 (single "Je" row) */}
      <g opacity={isOneHotFocus ? 1 : 0.3}>
        <rect x="48" y="20" width="132" height="34" rx="8" fill="#FFFFFF" stroke={isOneHotFocus ? DEEP_BLUE : BORDER} strokeWidth="2" />
        <text x="96" y="42" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={DARK_INK}>Je</text>
        <line x1="142" y1="26" x2="142" y2="48" stroke={BORDER} strokeWidth="1" />
        <text x="161" y="42" textAnchor="middle" fontSize="14" fontWeight="800" fill={DEEP_BLUE} fontFamily="monospace">1</text>
      </g>

      <line x1="186" y1="37" x2="358" y2="37" stroke="#94A3B8" strokeWidth="1.8" opacity="0.45" />
      <line x1="418" y1="37" x2="582" y2="37" stroke="#94A3B8" strokeWidth="1.8" opacity="0.45" markerEnd={`url(#${arrGray})`} />

      <g opacity={isMatrixFocus ? 1 : 0.3}>
        <rect x="360" y="23" width="56" height="28" rx="7" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="1.8" />
        <text x="388" y="42" textAnchor="middle" fontSize="13" fontWeight="800" fill={DEEP_BLUE}>× E</text>
      </g>

      <g opacity={isOneHotFocus ? 1 : 0.28}>
        <EmbeddingStripeBar x={596} y={21} stripes={jeStripes} />
        <text x="634" y="42" fontSize="14.5" fontWeight="700" fill={isOneHotFocus ? DEEP_BLUE : MUTED}>x₁ ∈ ℝᵈ</text>
      </g>

      {/* Dashed expansion arrows down from each top block */}
      <line
        x1="114"
        y1="60"
        x2="114"
        y2="176"
        stroke={isOneHotFocus ? DEEP_BLUE : '#94A3B8'}
        strokeWidth="1.8"
        strokeDasharray="4 4"
        opacity={isOneHotFocus ? 1 : 0.3}
        markerEnd={`url(#${isOneHotFocus ? arrBlue : arrGray})`}
      />
      <line
        x1="388"
        y1="56"
        x2="388"
        y2="88"
        stroke={isMatrixFocus ? DEEP_BLUE : '#94A3B8'}
        strokeWidth="1.8"
        strokeDasharray="4 4"
        opacity={isMatrixFocus ? 1 : 0.3}
        markerEnd={`url(#${isMatrixFocus ? arrBlue : arrGray})`}
      />
      <line
        x1="650"
        y1="58"
        x2="650"
        y2="176"
        stroke={isOneHotFocus ? DEEP_BLUE : '#94A3B8'}
        strokeWidth={isOneHotFocus ? 1.8 : 1.6}
        strokeDasharray="4 4"
        opacity={isOneHotFocus ? 1 : 0.28}
        markerEnd={`url(#${isOneHotFocus ? arrBlue : arrGray})`}
      />

      {/* Bottom row: Left — One-hot vector (1 x 4) */}
      <g opacity={isOneHotFocus ? 1 : 0.28}>
        <text x="114" y="198" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DEEP_BLUE}>One-Hot (1 × 4)</text>
        <rect x="18" y="210" width="192" height="36" rx="8" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="2" />
        {oneHot.map((v, i) => (
          <g key={i}>
            {v === 1 && <rect x={23 + i * 46} y="215" width="40" height="26" rx="5" fill={DEEP_BLUE} />}
            <text
              x={43 + i * 46}
              y="233"
              textAnchor="middle"
              fontSize="13"
              fontWeight={v === 1 ? '800' : '500'}
              fill={v === 1 ? '#FFFFFF' : MUTED}
              fontFamily="monospace"
            >
              {v}
            </text>
          </g>
        ))}
      </g>

      {/* Multiply symbol */}
      <text x="236" y="234" textAnchor="middle" fontSize="22" fontWeight="700" fill="#94A3B8" opacity="0.45">×</text>

      {/* Bottom row: Middle — Learnable matrix E (8 x d) */}
      <g>
        <text x="388" y="110" textAnchor="middle" fontSize="13" fontWeight="700" fill={DEEP_BLUE} opacity={isMatrixFocus ? 1 : 0.28}>Ma trận E (4 × d)</text>
        <rect x="260" y="120" width="256" height="158" rx="10" fill="#FFFFFF" stroke={isMatrixFocus ? DEEP_BLUE : BORDER} strokeWidth={isMatrixFocus ? 2 : 1.6} opacity={isMatrixFocus ? 1 : 0.28} />
        {eRows.map((row) => {
          const y = 128 + row.idx * 36;
          const highlightRow = Boolean(row.active);
          return (
            <g key={row.idx} opacity={highlightRow ? 1 : (isMatrixFocus ? 0.5 : 0.2)}>
              <rect
                x="268"
                y={y}
                width="240"
                height="23"
                rx="5"
                fill={highlightRow ? '#EFF6FF' : '#FFFFFF'}
                stroke={highlightRow ? DEEP_BLUE : 'none'}
                strokeWidth={highlightRow ? 1.6 : 0}
              />
              <text
                x="284"
                y={y + 16}
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="800"
                fill={row.active ? DEEP_BLUE : MUTED}
                fontFamily="monospace"
              >
                {row.idx}
              </text>
              <text
                x="400"
                y={y + 16}
                textAnchor="middle"
                fontSize="12"
                fontWeight={row.active ? '700' : '500'}
                fill={row.active ? DEEP_BLUE : DARK_INK}
                fontFamily="monospace"
              >
                {row.vals}
              </text>
            </g>
          );
        })}
      </g>

      {/* Equals symbol */}
      <text x="540" y="234" textAnchor="middle" fontSize="22" fontWeight="700" fill={isOneHotFocus ? DEEP_BLUE : '#94A3B8'} opacity={isOneHotFocus ? 1 : 0.45}>=</text>

      {/* Bottom row: Right — Output dense vector x_1 (1 x d) */}
      <g opacity={isOneHotFocus ? 1 : 0.28}>
        <text x="650" y="198" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={isOneHotFocus ? DEEP_BLUE : MUTED}>1 × d</text>
        <rect x="562" y="206" width="176" height="44" rx="9" fill={isOneHotFocus ? '#EFF6FF' : '#FFFFFF'} stroke={isOneHotFocus ? DEEP_BLUE : BORDER} strokeWidth={isOneHotFocus ? 2 : 1.6} />
        <g transform="translate(572, 212)">
          <EmbeddingStripeBar x={0} y={0} stripes={jeStripes} />
        </g>
        <text x="608" y="233" fontSize="12" fontWeight={isOneHotFocus ? '700' : '600'} fill={isOneHotFocus ? DEEP_BLUE : MUTED} fontFamily="monospace">[0.12, −0.45, …]</text>
      </g>
    </svg>
  );
}

// Node 2 Slide 11: Focus ONLY on Embedding matrix E (4 x d)
function EmbTrainedJointlySlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-4">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Bảng <strong className="text-[#205089]">Token Embedding</strong> thực chất là ma trận trọng số{' '}
        <span className="text-[#205089]"><InlineMath formula="E \in \mathbb{R}^{|V| \times d}" /></span> được khởi tạo ngẫu nhiên
        và <strong className="text-[#205089]">huấn luyện chung</strong> cùng toàn bộ{' '}
        <strong className="text-[#205089]">Transformer</strong>.
      </div>

      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <EmbMatrixBreakdownSvg uid={uid} focus="matrix" />
    </div>
  );
}

// Node 2 Slide 12: Focus ONLY on converting a word ("Je") into a One-Hot vector
function EmbOneHotExplainSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-4">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Trước khi nhân với ma trận <InlineMath formula="E" />, mỗi từ được biến đổi thành một{' '}
        <strong className="text-[#205089]">vector One-Hot</strong> có giá trị <strong className="text-[#205089]">1</strong> tại
        đúng vị trí <strong className="text-[#205089]">Token ID</strong> và <strong className="text-[#205089]">0</strong> ở mọi
        vị trí còn lại.
      </div>

      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <EmbMatrixBreakdownSvg uid={uid} focus="onehot" />

      <div className="text-center text-base text-[#475569] max-w-3xl mx-auto">
        Trong code, thay vì tạo vector One-Hot để nhân ma trận, ta làm nhanh hơn nhiều bằng cách lấy trực tiếp hàng tương ứng:{' '}
        <strong className="text-[#205089] font-mono">E[1]</strong> (trong PyTorch:{' '}
        <strong className="text-[#205089] font-mono">nn.Embedding</strong>).
      </div>
    </div>
  );
}

// Shared swapped-sentence comparison for Node 2 Slides 12 & 13
function EmbSwapSentencesView({
  showPos,
}: {
  showPos: boolean;
}) {
  const catStripes = ['#205089', '#93C5FD', '#334155', '#CBD5E1', '#205089', '#64748B', '#93C5FD', '#334155'];
  const chaseStripes = ['#64748B', '#CBD5E1', '#475569', '#E2E8F0', '#64748B', '#94A3B8', '#CBD5E1', '#475569'];
  const mouseStripes = ['#0EA5A4', '#99F6E4', '#0F766E', '#CBD5E1', '#0EA5A4', '#5EEAD4', '#0F766E', '#99F6E4'];

  const posStripesList = [
    ['#E2E8F0', '#3B82F6', '#FCA5A5', '#205089', '#EF4444', '#93C5FD', '#F87171', '#DBEAFE'],
    ['#93C5FD', '#EF4444', '#60A5FA', '#FCA5A5', '#205089', '#F87171', '#DBEAFE', '#EF4444'],
    ['#F87171', '#205089', '#93C5FD', '#EF4444', '#60A5FA', '#FCA5A5', '#3B82F6', '#F87171'],
  ] as const;

  const sentA: ReadonlyArray<{ word: string; stripes: readonly string[]; pos: number }> = [
    { word: 'Mèo', stripes: catStripes, pos: 0 },
    { word: 'đuổi', stripes: chaseStripes, pos: 1 },
    { word: 'chuột', stripes: mouseStripes, pos: 2 },
  ];

  const sentB: ReadonlyArray<{ word: string; stripes: readonly string[]; pos: number }> = [
    { word: 'Chuột', stripes: mouseStripes, pos: 0 },
    { word: 'đuổi', stripes: chaseStripes, pos: 1 },
    { word: 'mèo', stripes: catStripes, pos: 2 },
  ];

  const renderSentence = (
    title: string,
    items: ReadonlyArray<{ word: string; stripes: readonly string[]; pos: number }>,
  ) => (
    <div className="space-y-3">
      <div className="text-center text-lg font-bold text-[#205089]">{title}</div>
      <svg viewBox="0 0 320 175" className="w-full max-w-[420px] mx-auto h-auto" role="img" aria-label={showPos ? `Biểu diễn Token Embedding cộng Positional Encoding cho câu ${title}` : `Biểu diễn chỉ có Token Embedding cho câu ${title}`}>
        <g transform={showPos ? 'translate(11, 0)' : 'translate(31, 0)'}>
          <text x="128" y="16" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={MUTED}>Token Emb</text>
          {showPos && (
            <g>
              <rect x="190" y="24" width="76" height="146" rx="10" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="1.4" strokeDasharray="4 4" opacity="0.85" />
              <text x="228" y="16" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DEEP_BLUE}>+ Pos</text>
            </g>
          )}
          {items.map((item, idx) => {
            const y = 30 + idx * 48;
            const cy = y + 16;
            return (
              <g key={`${title}-${item.pos}`}>
                <text x="76" y={cy + 5} textAnchor="end" fontSize="14.5" fontWeight="700" fill={DARK_INK}>{item.word}</text>
                <EmbeddingStripeBar x={115} y={y} stripes={item.stripes} />
                {showPos && (
                  <g>
                    <text x="174" y={cy + 6} textAnchor="middle" fontSize="18" fontWeight="700" fill={DEEP_BLUE}>+</text>
                    <EmbeddingStripeBar x={202} y={y} stripes={posStripesList[item.pos]} />
                    <text x="242" y={cy + 5} textAnchor="start" fontSize="14" fontWeight="800" fill={DEEP_BLUE} fontFamily="monospace">
                      {item.pos}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );

  return (
    <div className="space-y-3 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center md:divide-x md:divide-[#E2E8F0]">
        <div className="md:pr-6">{renderSentence('"Mèo đuổi chuột"', sentA)}</div>
        <div className="md:pl-6">{renderSentence('"Chuột đuổi mèo"', sentB)}</div>
      </div>
      {!showPos && (
        <div className="text-center text-sm font-semibold text-[#64748B]">
          Đảo vị trí từ nhưng các hàng độc lập — vector từ <span className="text-[#205089]">giữ nguyên</span>
        </div>
      )}
    </div>
  );
}

// Node 2 Slide 12: Problem — parallel independent rows lose word order
function EmbOrderProblemSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Vì các từ được xử lý <strong className="text-[#205089]">song song</strong> và{' '}
        <strong className="text-[#205089]">độc lập</strong>, mỗi hàng không có thông tin của hàng khác — đảo vị trí vẫn
        tạo ra <strong className="text-[#205089]">cùng một tập vector</strong>.
      </div>

      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <EmbSwapSentencesView showPos={false} />
    </div>
  );
}

// Node 2 Slide 13: Step 3 — Adding Positional Encoding solves word order
function EmbPositionalNeedSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Để phân biệt thứ tự câu, ta cộng thêm <strong className="text-[#205089]">Positional Encoding</strong> tương ứng
        với vị trí của từng từ.
      </div>

      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <EmbSwapSentencesView showPos />
    </div>
  );
}

// Node 2 Slide 14: Wrap-up — Input Matrix X ready for Transformer; details in upcoming nodes
function EmbNodeWrapupSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-8">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Từ chuỗi Input Vector hoàn chỉnh ở đầu ra khối{' '}
        <strong className="text-[#205089]">Embedding</strong>, dữ liệu đã sẵn sàng đi vào
        Transformer — cách xây dựng chi tiết Token Embedding và Positional Encoding sẽ được giải thích ở các node sau.
      </div>

      <EmbeddingPipelineAnchor uid={uid} active="all" showStepMeta showOutputMatrix />
    </div>
  );
}

// ============================================================
// Node 3: Token Embedding
// ============================================================

// Shared mini Linear activation graph box (45-degree y = x line on coordinate axes)
function LinearActivationBox({
  cx,
  cy,
  size = 44,
  stroke = DEEP_BLUE,
  markPoint,
}: {
  cx: number;
  cy: number;
  size?: number;
  stroke?: string;
  markPoint?: 'pos' | 'neg';
}) {
  const half = size / 2;
  const pad = size * 0.2;
  const px = markPoint === 'neg' ? cx - half * 0.42 : cx + half * 0.42;
  const py = markPoint === 'neg' ? cy + half * 0.42 : cy - half * 0.42;
  return (
    <g>
      <rect x={cx - half} y={cy - half} width={size} height={size} rx="8" fill="#FFFFFF" stroke={stroke} strokeWidth="2.2" />
      <line x1={cx - half + pad * 0.7} y1={cy} x2={cx + half - pad * 0.7} y2={cy} stroke="#CBD5E1" strokeWidth="1.2" />
      <line x1={cx} y1={cy - half + pad * 0.7} x2={cx} y2={cy + half - pad * 0.7} stroke="#CBD5E1" strokeWidth="1.2" />
      <line
        x1={cx - half + pad}
        y1={cy + half - pad}
        x2={cx + half - pad}
        y2={cy - half + pad}
        stroke={stroke === DEEP_BLUE ? DARK_INK : '#64748B'}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {markPoint && (
        <>
          <line
            x1={px}
            y1={cy}
            x2={px}
            y2={py}
            stroke="#DC2626"
            strokeWidth="1.4"
            strokeDasharray="2 2"
          />
          <circle cx={px} cy={py} r="3.2" fill="#DC2626" />
        </>
      )}
    </g>
  );
}

// Unified 4-stage Token Embedding Network SVG (identical skeleton across Node 3 Slides 1, 3, 4, 5)
function TokEmbNetworkSvg({
  uid,
  stage,
  showVocabEllipsis = false,
  showOutputEllipsis = false,
  showSourceSentence = false,
  mapFocus,
  activeToken = 'je',
  showSharedWeights = false,
}: {
  uid: string;
  stage: 'arch' | 'onehot' | 'dim' | 'full' | 'init' | 'output';
  showVocabEllipsis?: boolean;
  showOutputEllipsis?: boolean;
  showSourceSentence?: boolean;
  mapFocus?: 'rows' | 'weights' | 'cols';
  activeToken?: 'je' | 'etudiant';
  showSharedWeights?: boolean;
}) {
  const arrBlue = `tr-net-b-${stage}-${activeToken}-${uid}`;
  const arrGray = `tr-net-g-${stage}-${activeToken}-${uid}`;
  const vocabLabels = ['étudiant', 'Je', 'suis', '<EOS>'] as const;
  const nodeY = (idx: number) => 42 + idx * (224 / 3); // 4 input nodes spread over the same height
  const outYs = [118, 190];
  const isEtudiant = activeToken === 'etudiant';
  const activeIdx = isEtudiant ? 0 : 1;
  const activeLabel = isEtudiant ? 'étudiant' : 'Je';
  const weightSpecs: ReadonlyArray<[number, string, string, string, 'pos' | 'neg']> = isEtudiant
    ? [
        [outYs[0], '× 0.64', 'e₁', '0.64', 'pos'],
        [outYs[1], '× 0.19', 'e₂', '0.19', 'pos'],
      ]
    : [
        [outYs[0], '× 1.87', 'e₁', '1.87', 'pos'],
        [outYs[1], '× −0.78', 'e₂', '−0.78', 'neg'],
      ];

  const showOneHot = stage !== 'arch' && stage !== 'dim';
  const showWeights = stage === 'init' || stage === 'output';
  const showNumericOut = stage === 'output';

  const focusInput = mapFocus ? mapFocus === 'rows' : stage === 'arch' || stage === 'onehot' || stage === 'full' || stage === 'output';
  const focusWeights = mapFocus ? mapFocus === 'weights' : stage === 'full' || stage === 'init' || stage === 'output';
  const focusSigma = mapFocus ? mapFocus === 'weights' : stage === 'full' || stage === 'output';
  const focusLinear = mapFocus ? mapFocus === 'weights' : stage === 'full' || stage === 'init' || stage === 'output';
  const focusOutput = mapFocus ? mapFocus === 'cols' : stage === 'dim' || stage === 'full' || stage === 'output';

  return (
    <svg
      viewBox={
        showSourceSentence
          ? '-192 0 892 296'
          : showVocabEllipsis
            ? '-92 0 792 332'
            : showOutputEllipsis
              ? '0 0 822 296'
              : '0 0 700 296'
      }
      className="w-full max-w-4xl mx-auto h-auto"
      role="img"
      aria-label="Mạng Token Embedding đồng bộ 4 cột: Input 4 nút, nút tổng Sigma, hàm kích hoạt Linear và 2 nút Output"
    >
      <defs>
        <ArrowMarker id={arrBlue} color={DEEP_BLUE} />
        <ArrowMarker id={arrGray} color="#94A3B8" />
      </defs>

      {/* Column headers */}
      <text x="142" y="20" textAnchor="middle" fontSize="13" fontWeight="700" fill={focusInput ? DEEP_BLUE : MUTED}>
        {showOneHot ? `One-Hot ("${activeLabel}")` : 'Vocabulary (4)'}
      </text>
      <text x="352" y="20" textAnchor="middle" fontSize="13" fontWeight="800" fill={focusSigma ? DEEP_BLUE : MUTED}>
        Σ
      </text>
      <text x="448" y="20" textAnchor="middle" fontSize="13" fontWeight="800" fill={focusLinear ? DEEP_BLUE : MUTED}>
        Linear
      </text>
      <text x="606" y="20" textAnchor="middle" fontSize="13" fontWeight="800" fill={focusOutput ? DEEP_BLUE : MUTED}>
        {showNumericOut ? 'Token Embedding' : 'Output (d = 2)'}
      </text>

      {/* Inactive input -> Sigma lines (visible gray) */}
      {vocabLabels.map((lbl, idx) =>
        showOneHot && idx === activeIdx
          ? null
          : outYs.map((oy) => (
              <line
                key={`bg-${lbl}-${oy}`}
                x1="156"
                y1={nodeY(idx)}
                x2="335"
                y2={oy}
                stroke={mapFocus === 'weights' || stage === 'full' ? DEEP_BLUE : '#94A3B8'}
                strokeWidth={mapFocus === 'weights' || stage === 'full' ? 1.8 : 1.25}
                opacity={mapFocus === 'weights' || stage === 'full' ? 0.9 : mapFocus ? 0.22 : stage === 'arch' ? 0.58 : 0.48}
              />
            )),
      )}

      {/* Active token -> Sigma lines (when One-Hot is active) */}
      {showOneHot &&
        weightSpecs.map(([oy, wLabel]) => (
          <g key={`active-w-${wLabel}`}>
            <line
              x1="156"
              y1={nodeY(activeIdx)}
              x2="335"
              y2={oy}
              stroke={stage === 'onehot' || focusWeights ? DEEP_BLUE : '#94A3B8'}
              strokeWidth="2.5"
            />
            {showWeights && (
              <>
                <rect
                  x="216"
                  y={(nodeY(activeIdx) + oy) / 2 - 11}
                  width="60"
                  height="21"
                  rx="5"
                  fill="#EFF6FF"
                  stroke={DEEP_BLUE}
                  strokeWidth="1.3"
                />
                <text
                  x="246"
                  y={(nodeY(activeIdx) + oy) / 2 + 4}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="800"
                  fill={DEEP_BLUE}
                  fontFamily="monospace"
                >
                  {wLabel}
                </text>
              </>
            )}
          </g>
        ))}

      {/* Optional non-overlapping weight pills across rows showing the shared weight matrix E */}
      {showSharedWeights &&
        showWeights &&
        [
          { idx: 0, label: '× 0.64' },
          { idx: 2, label: '× −0.31' },
          { idx: 3, label: '× 0.09' },
        ]
          .map(({ idx, label }) => ({ cx: 204, cy: nodeY(idx) + 0.3 * (outYs[0] - nodeY(idx)), label }))
          .map(({ cx, cy, label }) => (
          <g key={`shared-w-${label}`} opacity="0.72">
            <rect
              x={cx - 27}
              y={cy - 9.5}
              width="54"
              height="19"
              rx="5"
              fill="#F8FAFC"
              stroke="#94A3B8"
              strokeWidth="1.2"
              strokeDasharray="3 2"
            />
            <text
              x={cx}
              y={cy + 3.5}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill={MUTED}
              fontFamily="monospace"
            >
              {label}
            </text>
          </g>
        ))}

      {/* Sigma -> arrow -> Linear -> arrow -> Output */}
      {weightSpecs.map(([oy, , sym, outVal, pointSign]) => (
        <g key={`stage-${sym}`}>
          {/* Circular Sigma node */}
          <g opacity={focusSigma ? 1 : 0.35}>
            <circle cx="352" cy={oy} r="17" fill="#FFFFFF" stroke={focusSigma ? DEEP_BLUE : '#94A3B8'} strokeWidth="2.2" />
            <text x="352" y={oy + 6} textAnchor="middle" fontSize="16" fontWeight="800" fill={focusSigma ? DEEP_BLUE : '#64748B'}>
              Σ
            </text>
          </g>

          {/* Arrow: Sigma -> Linear */}
          <line
            x1="371"
            y1={oy}
            x2="417"
            y2={oy}
            stroke={focusLinear && focusSigma ? DEEP_BLUE : '#94A3B8'}
            strokeWidth="2.2"
            opacity={focusLinear && focusSigma ? 1 : 0.45}
            markerEnd={`url(#${focusLinear && focusSigma ? arrBlue : arrGray})`}
          />

          {/* Linear y = x graph box */}
          <g opacity={focusLinear ? 1 : 0.35}>
            <LinearActivationBox
              cx={448}
              cy={oy}
              size={46}
              stroke={focusLinear ? DEEP_BLUE : '#94A3B8'}
              markPoint={stage === 'output' ? pointSign : undefined}
            />
            {stage === 'output' && (
              <text
                x="448"
                y={oy === outYs[0] ? oy - 32 : oy + 39}
                textAnchor="middle"
                fontSize="12"
                fontWeight="800"
                fill={DEEP_BLUE}
                fontFamily="monospace"
              >
                {`f(${outVal})`}
              </text>
            )}
          </g>

          {/* Arrow: Linear -> Output */}
          <line
            x1="474"
            y1={oy}
            x2="546"
            y2={oy}
            stroke={focusOutput ? DEEP_BLUE : '#94A3B8'}
            strokeWidth="2.2"
            opacity={focusOutput ? 1 : 0.4}
            markerEnd={`url(#${focusOutput ? arrBlue : arrGray})`}
          />

          {/* Output box (e1/e2 or numeric 1.87 / -0.78) */}
          <g opacity={focusOutput ? 1 : 0.35}>
            <rect
              x="554"
              y={oy - 19}
              width="104"
              height="38"
              rx="9"
              fill={focusOutput ? '#EFF6FF' : '#FFFFFF'}
              stroke={focusOutput ? DEEP_BLUE : '#94A3B8'}
              strokeWidth="2.2"
            />
            <text
              x="606"
              y={oy + 6}
              textAnchor="middle"
              fontSize={showNumericOut ? '15.5' : '14.5'}
              fontWeight="800"
              fill={focusOutput ? DEEP_BLUE : '#64748B'}
              fontFamily={showNumericOut ? 'monospace' : undefined}
            >
              {showNumericOut ? outVal : sym}
            </text>
          </g>
        </g>
      ))}

      {/* 4 individual white bordered input cells (0 / 1 when One-Hot is active) */}
      {vocabLabels.map((lbl, idx) => {
        const cy = nodeY(idx);
        const isActive = idx === activeIdx;
        const isLit = stage === 'arch' || stage === 'full' ? (mapFocus ? mapFocus === 'rows' : true) : isActive && focusInput;
        return (
          <g key={`in-${lbl}`} opacity={stage === 'arch' || stage === 'full' ? (mapFocus && mapFocus !== 'rows' ? 0.28 : 1) : isActive ? (focusInput ? 1 : 0.5) : 0.35}>
            <text
              x="116"
              y={cy + 4}
              textAnchor="end"
              fontSize="13"
              fontWeight={isLit ? '800' : '600'}
              fill={isLit && showOneHot ? DEEP_BLUE : DARK_INK}
            >
              {lbl}
            </text>
            <rect
              x="128"
              y={cy - 11.5}
              width="28"
              height="23"
              rx="6"
              fill="#FFFFFF"
              stroke={isLit ? DEEP_BLUE : '#94A3B8'}
              strokeWidth={isLit ? 2 : 1.4}
            />
            {showOneHot && (
              <text
                x="142"
                y={cy + 4}
                textAnchor="middle"
                fontSize="12"
                fontWeight={isActive ? '800' : '600'}
                fill={isLit ? DEEP_BLUE : MUTED}
                fontFamily="monospace"
              >
                {isActive ? '1' : '0'}
              </text>
            )}
          </g>
        );
      })}

      {showVocabEllipsis && (
        <g>
          {/* Vertical ellipsis dots below the last input node */}
          {[290, 302, 314].map((dotY) => (
            <circle key={dotY} cx="142" cy={dotY} r="2.6" fill={DEEP_BLUE} />
          ))}

          {/* Left square bracket [ covering full Vocabulary column */}
          <path
            d="M 52 32 L 42 32 L 42 320 L 52 320"
            fill="none"
            stroke={DEEP_BLUE}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="30"
            y="180"
            textAnchor="end"
            fontSize="13.5"
            fontWeight="800"
            fill={DEEP_BLUE}
          >
            |V| = 50K–128K
          </text>
        </g>
      )}
      {showSourceSentence && (
        <g>
          {/* Source sentence "Je suis étudiant" on the left of the Input column */}
          <rect
            x="-178"
            y="96"
            width="42"
            height="32"
            rx="7"
            fill="#EFF6FF"
            stroke={DEEP_BLUE}
            strokeWidth="2"
          />
          <text x="-157" y="117" textAnchor="middle" fontSize="14.5" fontWeight="800" fill={DEEP_BLUE}>
            Je
          </text>
          <text x="-126" y="117" textAnchor="start" fontSize="14.5" fontWeight="600" fill={MUTED} opacity="0.45">
            suis étudiant
          </text>

          {/* Clean arrow from "Je" down and right to "Je" in the Vocabulary column */}
          <path
            d={`M -157 128 L -157 ${nodeY(1) - 10} Q -157 ${nodeY(1)} -147 ${nodeY(1)} L 86 ${nodeY(1)}`}
            fill="none"
            stroke={DEEP_BLUE}
            strokeWidth="2.2"
            markerEnd={`url(#${arrBlue})`}
          />
        </g>
      )}

      {showOutputEllipsis && (
        <g>
          {/* Vertical ellipsis dots below e2 */}
          {[224, 236, 248].map((dotY) => (
            <circle key={dotY} cx="606" cy={dotY} r="2.6" fill={DEEP_BLUE} />
          ))}

          {/* Right square bracket ] covering output column */}
          <path
            d="M 668 98 L 678 98 L 678 254 L 668 254"
            fill="none"
            stroke={DEEP_BLUE}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="690" y="180" textAnchor="start" fontSize="13.5" fontWeight="800" fill={DEEP_BLUE}>
            d = 768–4,096
          </text>
        </g>
      )}
    </svg>
  );
}

// Node 3 Slide 3: Combined bridge — Ma trận E (4 x d) -> arrow -> Neural Net (MLP)
function TokEmbLearnEBridgeSlide({ uid }: { uid: string }) {
  const arrId = `tr-le-nn-${uid}`;
  const eRows: ReadonlyArray<{ idx: number; vals: string; active?: boolean }> = [
    { idx: 0, vals: ' 0.64   0.19  −0.52   …' },
    { idx: 1, vals: ' 0.12  −0.45   0.88   …', active: true },
    { idx: 2, vals: '−0.31   0.72   0.05   …' },
    { idx: 3, vals: ' 0.09  −0.73   0.33   …' },
  ];

  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Tiếp theo, chúng ta sẽ đi qua một ví dụ đơn giản về cách học ma trận{' '}
        <InlineMath formula="E" /> này. Ta sẽ dùng một lớp <strong className="text-[#205089]">MLP</strong> đơn giản để minh họa
        — lớp này được khai báo và <strong className="text-[#205089]">backprop chung</strong> với{' '}
        <strong className="text-[#205089]">Transformer</strong> sau này.
      </div>

      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[248px_88px_1fr] items-center gap-3 px-1">
        {/* Left: Ma trận E (4 x d) */}
        <svg viewBox="0 0 268 190" className="w-full max-w-[260px] mx-auto h-auto" role="img" aria-label="Ma trận E kích thước 4 x d">
          <text x="134" y="18" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={DEEP_BLUE}>
            Ma trận E (4 × d)
          </text>
          <rect x="6" y="28" width="256" height="148" rx="10" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="2.2" />
          {eRows.map((row) => {
            const y = 36 + row.idx * 34;
            return (
              <g key={row.idx} opacity={row.active ? 1 : 0.7}>
                <rect
                  x="14"
                  y={y}
                  width="240"
                  height="22"
                  rx="5"
                  fill={row.active ? '#EFF6FF' : '#FFFFFF'}
                  stroke={row.active ? DEEP_BLUE : 'none'}
                  strokeWidth={row.active ? 1.5 : 0}
                />
                <text x="30" y={y + 15.5} textAnchor="middle" fontSize="12" fontWeight="800" fill={row.active ? DEEP_BLUE : MUTED} fontFamily="monospace">
                  {row.idx}
                </text>
                <text x="146" y={y + 15.5} textAnchor="middle" fontSize="12" fontWeight={row.active ? '700' : '500'} fill={row.active ? DEEP_BLUE : DARK_INK} fontFamily="monospace">
                  {row.vals}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Middle: Arrow from Ma trận E -> MLP Neural Network */}
        <svg viewBox="0 0 92 60" className="hidden lg:block w-full h-auto" role="img" aria-label="Mũi tên chuyển từ Ma trận E sang mạng MLP">
          <defs>
            <ArrowMarker id={arrId} color={DEEP_BLUE} />
          </defs>
          <line x1="8" y1="30" x2="80" y2="30" stroke={DEEP_BLUE} strokeWidth="2.4" markerEnd={`url(#${arrId})`} />
        </svg>

        {/* Right: Simple MLP Neural Net */}
        <div>
          <TokEmbNetworkSvg uid={uid} stage="arch" />
        </div>
      </div>
    </div>
  );
}

// Shared Ma trận E (4 x d) -> arrows -> TokEmbNetworkSvg view for Node 3 Slides 4–7
function TokEmbMatrixToNnSlide({
  uid,
  focus,
}: {
  uid: string;
  focus: 'rows' | 'weights' | 'cols' | 'activate';
}) {
  const arrBlue = `tr-e2nn-b-${focus}-${uid}`;
  const arrGray = `tr-e2nn-g-${focus}-${uid}`;
  const eRows: ReadonlyArray<{ idx: number; c0: string; c1: string; rest: string }> = [
    { idx: 0, c0: ' 0.64', c1: ' 0.19', rest: '…' },
    { idx: 1, c0: ' 0.12', c1: '−0.45', rest: '…' },
    { idx: 2, c0: '−0.31', c1: ' 0.72', rest: '…' },
    { idx: 3, c0: ' 0.09', c1: '−0.73', rest: '…' },
  ];

  const isRows = focus === 'rows';
  const isWeights = focus === 'weights';
  const isCols = focus === 'cols';
  const isActivate = focus === 'activate';

  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        {isRows && (
          <>
            <strong className="text-[#205089]">4 hàng</strong> của ma trận <InlineMath formula="E" /> tương ứng với{' '}
            <strong className="text-[#205089]">4 nút đầu vào</strong> đại diện cho từng từ trong{' '}
            <strong className="text-[#205089]">Vocabulary</strong>.
          </>
        )}
        {isWeights && (
          <>
            Các giá trị trong ma trận <InlineMath formula="E" /> chính là{' '}
            <strong className="text-[#205089]">trọng số</strong> trên các đường nối đi vào nút tổng{' '}
            <strong className="text-[#205089]">Σ</strong>.
          </>
        )}
        {isActivate && (
          <>
            Khi một từ đi vào (ví dụ <strong className="text-[#205089]">"Je"</strong>), chỉ hàng và các{' '}
            <strong className="text-[#205089]">trọng số tương ứng</strong> với từ đó được kích hoạt.
          </>
        )}
        {isCols && (
          <>
            <strong className="text-[#205089]">d cột</strong> của ma trận <InlineMath formula="E" /> tương ứng với{' '}
            <strong className="text-[#205089]">d neuron đầu ra</strong> (ở đây chọn <InlineMath formula="d = 2" /> cho dễ quan sát).
          </>
        )}
      </div>

      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[248px_104px_1fr] items-center gap-3 px-1">
        {/* Left: Ma trận E (4 x d) with component focus highlight */}
        <svg viewBox="0 0 268 190" className="w-full max-w-[260px] mx-auto h-auto" role="img" aria-label="Ma trận E kích thước 4 x d với thành phần đang được giải thích nổi bật">
          <text x="134" y="18" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={DEEP_BLUE}>
            Ma trận E (4 × d)
          </text>
          <rect
            x="6"
            y="28"
            width="256"
            height="148"
            rx="10"
            fill="#FFFFFF"
            stroke={isWeights ? DEEP_BLUE : BORDER}
            strokeWidth={isWeights ? 2.2 : 1.6}
          />

          {/* Row-index column highlight (0–3) */}
          {isRows && (
            <rect x="14" y="34" width="34" height="136" rx="6" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="1.8" />
          )}

          {/* Weights area highlight */}
          {isWeights && (
            <rect x="56" y="34" width="196" height="136" rx="6" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="1.5" strokeDasharray="4 3" />
          )}

          {/* Single active row (Je, id 1) highlight ("Je") */}
          {isActivate && (
            <rect x="14" y="68" width="240" height="25" rx="6" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="2" />
          )}

          {/* Column highlights (d columns) */}
          {isCols && (
            <>
              <rect x="64" y="34" width="66" height="136" rx="6" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="1.8" />
              <rect x="138" y="34" width="66" height="136" rx="6" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="1.8" />
            </>
          )}

          {eRows.map((row) => {
            const y = 36 + row.idx * 34;
            const isJeRow = row.idx === 1;
            const rowLitIdx = isRows || (isActivate && isJeRow);
            const rowLitVal = isWeights || isCols || (isActivate && isJeRow);
            return (
              <g key={row.idx}>
                <text
                  x="31"
                  y={y + 15.5}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight={rowLitIdx ? '800' : '600'}
                  fill={rowLitIdx ? DEEP_BLUE : MUTED}
                  opacity={rowLitIdx ? 1 : 0.25}
                  fontFamily="monospace"
                >
                  {row.idx}
                </text>
                <text
                  x="97"
                  y={y + 15.5}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight={rowLitVal ? '700' : '500'}
                  fill={rowLitVal ? DEEP_BLUE : DARK_INK}
                  opacity={rowLitVal ? 1 : 0.25}
                  fontFamily="monospace"
                >
                  {row.c0}
                </text>
                <text
                  x="171"
                  y={y + 15.5}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight={rowLitVal ? '700' : '500'}
                  fill={rowLitVal ? DEEP_BLUE : DARK_INK}
                  opacity={rowLitVal ? 1 : 0.25}
                  fontFamily="monospace"
                >
                  {row.c1}
                </text>
                <text
                  x="228"
                  y={y + 15.5}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill={isActivate && isJeRow ? DEEP_BLUE : MUTED}
                  opacity={isWeights || (isActivate && isJeRow) ? 0.9 : 0.25}
                  fontFamily="monospace"
                >
                  {row.rest}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Middle: Mapping arrows (only active arrow highlighted) */}
        <svg viewBox="0 0 112 220" className="hidden lg:block w-full h-auto" role="img" aria-label="Mũi tên ánh xạ thành phần tương ứng từ Ma trận E sang mạng neural">
          <defs>
            <ArrowMarker id={arrBlue} color={DEEP_BLUE} />
            <ArrowMarker id={arrGray} color="#94A3B8" />
          </defs>

          <g opacity={isRows ? 1 : 0.22}>
            <text x="56" y="40" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={isRows ? DEEP_BLUE : MUTED}>4 hàng</text>
            <line x1="8" y1="50" x2="100" y2="50" stroke={isRows ? DEEP_BLUE : '#94A3B8'} strokeWidth={isRows ? 2.2 : 1.5} strokeDasharray="4 3" markerEnd={`url(#${isRows ? arrBlue : arrGray})`} />
          </g>

          <g opacity={isWeights || isActivate ? 1 : 0.22}>
            <text x="56" y="106" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={isWeights || isActivate ? DEEP_BLUE : MUTED}>
              {isActivate ? 'kích hoạt' : 'trọng số'}
            </text>
            <line x1="8" y1="116" x2="100" y2="116" stroke={isWeights || isActivate ? DEEP_BLUE : '#94A3B8'} strokeWidth={isWeights || isActivate ? 2.2 : 1.5} strokeDasharray="4 3" markerEnd={`url(#${isWeights || isActivate ? arrBlue : arrGray})`} />
          </g>

          <g opacity={isCols ? 1 : 0.22}>
            <text x="56" y="172" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={isCols ? DEEP_BLUE : MUTED}>d cột</text>
            <line x1="8" y1="182" x2="100" y2="182" stroke={isCols ? DEEP_BLUE : '#94A3B8'} strokeWidth={isCols ? 2.2 : 1.5} strokeDasharray="4 3" markerEnd={`url(#${isCols ? arrBlue : arrGray})`} />
          </g>
        </svg>

        {/* Right: Existing Slide 3 network with matching focus dimming */}
        <div>
          {isActivate ? (
            <TokEmbNetworkSvg uid={uid} stage="onehot" />
          ) : (
            <TokEmbNetworkSvg uid={uid} stage="arch" mapFocus={focus} />
          )}
        </div>
      </div>
    </div>
  );
}

// Keep legacy alias for backwards compatibility if referenced
function TokEmbSimpleNnSlide({ uid }: { uid: string }) {
  return <TokEmbMatrixToNnSlide uid={uid} focus="rows" />;
}

// Node 3 Slide 2: Real-world Vocabulary scale — text left, Slide 1 diagram with vertical ellipsis & [ bracket right
function TokEmbVocabScaleSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] items-center gap-8 px-2">
        <div className="text-left font-normal text-[#030509] leading-relaxed" style={{ fontSize: '19px' }}>
          Trong thực tế, số nút đầu vào bằng kích thước Vocabulary — thường lên đến 50K–128K token như{' '}
          <strong className="text-[#205089]">GPT-2 (50,257)</strong> hay{' '}
          <strong className="text-[#205089]">Llama 3 (128,256)</strong>.
        </div>
        <div>
          <TokEmbNetworkSvg uid={uid} stage="arch" showVocabEllipsis />
        </div>
      </div>
    </div>
  );
}

// Node 3 Slide 6: Feeding "Je" activates ONLY row 2 and its weights (synced with Slide 5 layout)
function TokEmbForwardPassSlide({ uid }: { uid: string }) {
  return <TokEmbMatrixToNnSlide uid={uid} focus="activate" />;
}

// Node 3 Slide 4: Choosing the number of output neurons (d = 2 for simplicity)
function TokEmbChooseDimSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Chúng ta sẽ bắt đầu tính tay một ví dụ đơn giản.
      </div>

      <TokEmbNetworkSvg uid={uid} stage="full" showSourceSentence />
    </div>
  );
}

// Node 3 Slide 5: Real-world output neuron count — text left, network with output ellipsis & ] bracket right
function TokEmbDimScaleSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] items-center gap-8 px-2">
        <div>
          <TokEmbNetworkSvg uid={uid} stage="dim" showOutputEllipsis />
        </div>
        <div className="text-left font-normal text-[#030509] leading-relaxed" style={{ fontSize: '19px' }}>
          Trong thực tế, số neurons này thường lớn hơn nhiều — chẳng hạn{' '}
          <strong className="text-[#205089]">768</strong> ở <strong className="text-[#205089]">GPT-2</strong> hay{' '}
          <strong className="text-[#205089]">4,096</strong> ở <strong className="text-[#205089]">Llama 3</strong>.
        </div>
      </div>
    </div>
  );
}

// Node 3 Slide 6: Purpose of embedding neurons — latent semantic feature axes
function TokEmbNeuronPurposeSlide({ uid }: { uid: string }) {
  const arrId = `tr-npurp-${uid}`;
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Mỗi neuron học cách biểu diễn một <strong className="text-[#205089]">đặc trưng ngữ nghĩa</strong> của từ, giúp các từ
        gần nghĩa nằm gần nhau trong không gian vector.
      </div>

      <svg viewBox="0 0 640 220" className="w-full max-w-2xl mx-auto h-auto" role="img" aria-label="Hai neurons e1 và e2 tạo thành hai trục tọa độ trong không gian ngữ nghĩa 2D">
        <defs>
          <ArrowMarker id={arrId} color={DEEP_BLUE} />
        </defs>

        {/* Left: 2 neurons e1, e2 */}
        <rect x="64" y="54" width="104" height="40" rx="9" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="2.2" />
        <text x="116" y="79" textAnchor="middle" fontSize="15" fontWeight="800" fill={DEEP_BLUE}>e₁</text>

        <rect x="64" y="124" width="104" height="40" rx="9" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="2.2" />
        <text x="116" y="149" textAnchor="middle" fontSize="15" fontWeight="800" fill={DEEP_BLUE}>e₂</text>

        {/* Mapping arrows -> 2D axes */}
        <path d="M 172 74 C 232 74, 240 42, 314 42" fill="none" stroke={DEEP_BLUE} strokeWidth="1.8" strokeDasharray="4 3" markerEnd={`url(#${arrId})`} />
        <path d="M 172 144 C 232 144, 250 184, 526 184" fill="none" stroke={DEEP_BLUE} strokeWidth="1.8" strokeDasharray="4 3" markerEnd={`url(#${arrId})`} />

        {/* Right: Clean 2D coordinate plane */}
        <line x1="330" y1="184" x2="554" y2="184" stroke={DEEP_BLUE} strokeWidth="2" markerEnd={`url(#${arrId})`} />
        <line x1="330" y1="184" x2="330" y2="24" stroke={DEEP_BLUE} strokeWidth="2" markerEnd={`url(#${arrId})`} />
        <text x="568" y="189" fontSize="14.5" fontWeight="800" fill={DEEP_BLUE}>e₂</text>
        <text x="330" y="16" textAnchor="middle" fontSize="14.5" fontWeight="800" fill={DEEP_BLUE}>e₁</text>

        {/* Semantic clusters */}
        <circle cx="408" cy="76" r="36" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="1.3" strokeDasharray="4 3" />
        <circle cx="394" cy="68" r="4.5" fill={DEEP_BLUE} />
        <text x="394" y="57" textAnchor="middle" fontSize="12" fontWeight="700" fill={DEEP_BLUE}>cat</text>
        <circle cx="422" cy="86" r="4.5" fill={DEEP_BLUE} />
        <text x="422" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fill={DEEP_BLUE}>dog</text>

        <circle cx="496" cy="144" r="4.5" fill="#64748B" />
        <text x="496" y="133" textAnchor="middle" fontSize="12" fontWeight="600" fill="#475569">car</text>
        <circle cx="524" cy="158" r="4.5" fill="#64748B" />
        <text x="524" y="172" textAnchor="middle" fontSize="12" fontWeight="600" fill="#475569">bus</text>
      </svg>
    </div>
  );
}

// Node 3 Slide 7: Random weight initialization + Linear activation (stop before computing output)
function TokEmbInitActivationSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Đầu tiên, ta khởi tạo các <strong className="text-[#205089]">trọng số ngẫu nhiên</strong> trên từng đường nối và chọn
        hàm kích hoạt <strong className="text-[#205089]">Linear</strong> cho lớp đầu ra.
      </div>

      <TokEmbNetworkSvg uid={uid} stage="init" />
    </div>
  );
}

// Node 3 Slide 5: Horizontal continuation — Sigma + Linear (y = x) -> exact weights [1.87, -0.78]
function TokEmbLinearOutputSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Khi đi qua nút tổng <strong className="text-[#205089]">Σ</strong> và hàm kích hoạt{' '}
        <strong className="text-[#205089]">Linear</strong>, mọi nhánh nhân với <strong className="text-[#205089]">0</strong> đều
        bị triệt tiêu nên đầu ra chính bằng <strong className="text-[#205089]">trọng số</strong> của từ đang bật.
      </div>

      <TokEmbNetworkSvg uid={uid} stage="output" />
    </div>
  );
}

// Node 3 Slide 13: Output values represent the word "Je" (diagram left, text right)
function TokEmbJeRepresentationSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] items-center gap-8 px-2">
        <div>
          <TokEmbNetworkSvg uid={uid} stage="output" />
        </div>
        <div className="text-left font-normal text-[#030509] leading-relaxed" style={{ fontSize: '19px' }}>
          Những giá trị đầu ra này hợp thành một vector đại diện cho từ{' '}
          <strong className="text-[#205089]">"Je"</strong>.
        </div>
      </div>
    </div>
  );
}

// Node 3 Slide 14: Feeding "étudiant" into the network (étudiant = 1, others = 0)
function TokEmbEtudiantInputSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Tương tự, ta tính toán cho từ <strong className="text-[#205089]">"étudiant"</strong> bằng cách đặt đầu vào tại{' '}
        <strong className="text-[#205089]">étudiant = 1</strong>, những vị trí còn lại{' '}
        <strong className="text-[#205089]">= 0</strong>.
      </div>

      <TokEmbNetworkSvg uid={uid} stage="onehot" activeToken="etudiant" />
    </div>
  );
}

// Node 3 Slide 15: Sum weighted branches and pass through Linear activation for "étudiant"
function TokEmbEtudiantLinearSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Ta tính tổng các nhánh đi vào nút <strong className="text-[#205089]">Σ</strong> và đưa qua hàm kích hoạt{' '}
        <strong className="text-[#205089]">Linear</strong>.
      </div>

      <TokEmbNetworkSvg uid={uid} stage="output" activeToken="etudiant" />
    </div>
  );
}

// Node 3 Slide 17: Recap with both completed networks stacked left + high-level summary text right
function TokEmbRecapSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-4">
      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] items-center gap-6 px-2">
        <div className="space-y-3">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-2">
            <TokEmbNetworkSvg uid={`${uid}-je`} stage="output" />
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-2">
            <TokEmbNetworkSvg uid={`${uid}-et`} stage="output" activeToken="etudiant" />
          </div>
        </div>
        <div className="text-left font-normal text-[#030509] leading-relaxed" style={{ fontSize: '19px' }}>
          Vậy là ta đã nắm được <strong className="text-[#205089]">high-level idea</strong> cách chuyển từ{' '}
          <strong className="text-[#205089]">text</strong> sang <strong className="text-[#205089]">số</strong>.
        </div>
      </div>
    </div>
  );
}

// Node 3 Slide 18: Left = Token ID -> Token Embedding diagram, Right = single clean shared NN
function TokEmbReuseAllSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Ta <strong className="text-[#205089]">dùng chung cùng một bộ trọng số</strong> (cùng{' '}
        <strong className="text-[#205089]">ma trận <InlineMath formula="E" /></strong>) cho mọi từ trong từ điển — mạng cho{' '}
        <strong className="text-[#205089]">"Je"</strong> và <strong className="text-[#205089]">"étudiant"</strong> chỉ khác
        nhau ở đầu vào <strong className="text-[#205089]">One-Hot</strong>.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.55fr] items-center gap-6 px-1 max-w-6xl mx-auto">
        <div>
          <EmbTokenVectorSvg uid={`${uid}-reuse`} />
        </div>
        <div className="rounded-xl border border-[#CBD5E1] bg-white p-1.5">
          <TokEmbNetworkSvg uid={`${uid}-je`} stage="output" showSharedWeights />
        </div>
      </div>
    </div>
  );
}
function TokEmbEtudiantRepresentationSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] items-center gap-8 px-2">
        <div>
          <TokEmbNetworkSvg uid={uid} stage="output" activeToken="etudiant" />
        </div>
        <div className="text-left font-normal text-[#030509] leading-relaxed" style={{ fontSize: '19px' }}>
          Những giá trị đầu ra này hợp thành một vector đại diện cho từ{' '}
          <strong className="text-[#205089]">"étudiant"</strong>.
        </div>
      </div>
    </div>
  );
}

// Node 3 Slide 19: Wrap-up — reusing the Embedding matrix handles variable-length input sentences
function TokEmbAnyLengthSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.55fr] items-center gap-6 px-1 max-w-6xl mx-auto">
        <div className="text-left font-normal text-[#030509] leading-relaxed" style={{ fontSize: '19px' }}>
          Điều này giúp chúng ta <strong className="text-[#205089]">linh hoạt</strong> với câu đầu vào có{' '}
          <strong className="text-[#205089]">độ dài khác nhau</strong> — chỉ cần dùng lại cùng một{' '}
          <strong className="text-[#205089]">ma trận Embedding</strong>.
        </div>
        <div className="rounded-xl border border-[#CBD5E1] bg-white p-1.5">
          <TokEmbNetworkSvg uid={`${uid}-anylen`} stage="output" showSharedWeights />
        </div>
      </div>
    </div>
  );
}

// Node 3 Slide 20: Random initialization -> Backpropagation -> Optimized Embedding Matrix E
function TokEmbBackpropOptimizeSlide({ uid }: { uid: string }) {
  const arrId = `tr-bp-opt-${uid}`;
  const randomRows: ReadonlyArray<{ idx: number; vals: string }> = [
    { idx: 0, vals: ' 0.91  −0.63   …' },
    { idx: 1, vals: '−0.44   0.82   …' },
    { idx: 2, vals: ' 0.12  −0.95   …' },
    { idx: 3, vals: '−0.77   0.18   …' },
  ];
  const learnedRows: ReadonlyArray<{ idx: number; vals: string }> = [
    { idx: 0, vals: ' 0.64   0.19   …' },
    { idx: 1, vals: ' 0.12  −0.45   …' },
    { idx: 2, vals: '−0.31   0.72   …' },
    { idx: 3, vals: ' 0.09  −0.73   …' },
  ];

  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="token-emb" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Ban đầu các trọng số được <strong className="text-[#205089]">khởi tạo ngẫu nhiên</strong>, sau đó qua quá trình{' '}
        <strong className="text-[#205089]">backpropagation</strong> chúng dần được{' '}
        <strong className="text-[#205089]">tối ưu</strong> cho tác vụ hiện tại (như dịch máy).
      </div>

      <svg viewBox="0 0 760 170" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Ma trận E từ khởi tạo ngẫu nhiên qua backpropagation dần tối ưu cho tác vụ dịch">
        <defs>
          <ArrowMarker id={arrId} color={DEEP_BLUE} />
        </defs>

        {/* Left: Random initialization */}
        <g opacity="0.65">
          <text x="150" y="24" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={MUTED}>
            Khởi tạo ngẫu nhiên
          </text>
          <rect x="28" y="38" width="244" height="116" rx="10" fill="#F8FAFC" stroke={BORDER} strokeWidth="1.8" strokeDasharray="4 3" />
          {randomRows.map((row) => {
            const y = 46 + row.idx * 26;
            return (
              <g key={`rand-${row.idx}`}>
                <text x="52" y={y + 15.5} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={MUTED} fontFamily="monospace">
                  {row.idx}
                </text>
                <text x="160" y={y + 15.5} textAnchor="middle" fontSize="12.5" fontWeight="500" fill="#475569" fontFamily="monospace">
                  {row.vals}
                </text>
              </g>
            );
          })}
        </g>

        {/* Middle: Backpropagation arrow */}
        <g>
          <text x="380" y="80" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={DEEP_BLUE}>
            backprop
          </text>
          <line x1="292" y1="97" x2="460" y2="97" stroke={DEEP_BLUE} strokeWidth="2.8" markerEnd={`url(#${arrId})`} />
          <text x="380" y="118" textAnchor="middle" fontSize="11.5" fontWeight="500" fill={MUTED}>
            cập nhật dần
          </text>
        </g>

        {/* Right: Optimized for translation */}
        <g>
          <text x="610" y="24" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={DEEP_BLUE}>
            Tối ưu cho tác vụ dịch
          </text>
          <rect x="488" y="38" width="244" height="116" rx="10" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="2.2" />
          {learnedRows.map((row) => {
            const y = 46 + row.idx * 26;
            return (
              <g key={`opt-${row.idx}`}>
                <text
                  x="512"
                  y={y + 15.5}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="600"
                  fill={MUTED}
                  fontFamily="monospace"
                >
                  {row.idx}
                </text>
                <text
                  x="618"
                  y={y + 15.5}
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight="500"
                  fill={DARK_INK}
                  fontFamily="monospace"
                >
                  {row.vals}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

// ============================================================
// Node 4: Positional Encoding (4-token vocab, d = 4 output)
// ============================================================

// Node 4 Slide 1: Stop at swapping words and posing the question (2 bold black swapped sentences)
function PosEncOrderProblemSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-8">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-2xl mx-auto" style={{ fontSize: '20px' }}>
        Khi <strong className="text-[#205089]">đảo thứ tự các từ</strong> trong câu, làm sao để mô hình{' '}
        <strong className="text-[#205089]">theo dõi được vị trí</strong> của từng từ?
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 py-2">
        <div className="text-2xl sm:text-3xl font-extrabold text-[#030509]">
          "Je suis étudiant"
        </div>
        <div className="text-2xl font-bold text-[#64748B]">↔</div>
        <div className="text-2xl sm:text-3xl font-extrabold text-[#030509]">
          "étudiant suis Je"
        </div>
      </div>
    </div>
  );
}

// Shared 3 duplicated 4-in -> 4-out horizontal Token Embedding networks (Node 4 Slides 2–11)
function PosEncNetworksSvg({
  showPosSlots = false,
  highlightDim,
  highlightTokenIdx,
  fillDimValues,
  showRepeatRow = false,
}: {
  showPosSlots?: boolean;
  highlightDim?: 0 | 1 | 2 | 3 | readonly (0 | 1 | 2 | 3)[];
  highlightTokenIdx?: 0 | 1 | 2;
  fillDimValues?: Partial<Record<0 | 1 | 2 | 3, readonly [string, string, string]>>;
  showRepeatRow?: boolean;
}) {
  const isDimLit = (d: 0 | 1 | 2 | 3) => {
    if (highlightDim === undefined) return true;
    return Array.isArray(highlightDim) ? highlightDim.includes(d) : highlightDim === d;
  };
  const vocab = ['Je', 'suis', 'étudiant', '<EOS>'] as const;
  const peColors = ['#16A34A', '#EA580C', '#2563EB', '#DC2626'] as const;

  const copies: ReadonlyArray<{
    token: string;
    activeIdx: number;
    vals: readonly [string, string, string, string];
  }> = [
    { token: 'Je', activeIdx: 0, vals: ['0.2', '−0.1', '1.2', '−0.4'] },
    { token: 'suis', activeIdx: 1, vals: ['1.1', '0.6', '−1.3', '0.9'] },
    { token: 'étudiant', activeIdx: 2, vals: ['−0.2', '−0.9', '0.9', '0.2'] },
  ];

  const cardW = showPosSlots ? 404 : 304;
  const viewW = showPosSlots ? 420 : 320;

  const renderHorizontalNet = (copy: (typeof copies)[number], yOffset: number) => {
    const rowY = (i: number) => yOffset + 12 + i * 24;
    const tokenLit = highlightTokenIdx === undefined || highlightTokenIdx === copy.activeIdx;
    return (
      <g key={copy.token} opacity={tokenLit ? 1 : 0.25}>
        <rect x="44" y={yOffset - 2} width={cardW} height="104" rx="12" fill="#FFFFFF" stroke={highlightTokenIdx === copy.activeIdx ? DEEP_BLUE : '#E2E8F0'} strokeWidth={highlightTokenIdx === copy.activeIdx ? 2 : 1.3} />

        {/* Full connections: 4 inputs -> 4 Linear boxes */}
        {vocab.map((lbl, i) =>
          vocab.map((_, j) => {
            const isActive = i === copy.activeIdx;
            return (
              <line
                key={`${copy.token}-w-${lbl}-${j}`}
                x1="142"
                y1={rowY(i) + 2}
                x2="218"
                y2={rowY(j) + 2}
                stroke={isActive ? DEEP_BLUE : '#CBD5E1'}
                strokeWidth={isActive ? 1.5 : 1}
                opacity={isActive ? 0.72 : 0.65}
              />
            );
          }),
        )}

        {/* 4 One-Hot input cells (+ labels hidden on Slide 12 abstract repeat view) */}
        {vocab.map((lbl, i) => {
          const cy = rowY(i) + 2;
          const isActive = i === copy.activeIdx;
          return (
            <g key={`${copy.token}-in-${lbl}`} opacity={isActive ? 1 : 0.35}>
              {!showRepeatRow && (
                <text
                  x="110"
                  y={cy + 4}
                  textAnchor="end"
                  fontSize="12"
                  fontWeight={isActive ? '800' : '600'}
                  fill={isActive ? DEEP_BLUE : DARK_INK}
                >
                  {lbl}
                </text>
              )}
              <rect
                x="118"
                y={cy - 9}
                width="24"
                height="18"
                rx="4.5"
                fill="#FFFFFF"
                stroke={isActive ? DEEP_BLUE : '#94A3B8'}
                strokeWidth={isActive ? 1.8 : 1.2}
              />
              <text
                x="130"
                y={cy + 4}
                textAnchor="middle"
                fontSize="11"
                fontWeight={isActive ? '800' : '600'}
                fill={isActive ? DEEP_BLUE : MUTED}
                fontFamily="monospace"
              >
                {isActive ? '1' : '0'}
              </text>
            </g>
          );
        })}

        {/* 4 Linear boxes -> 4 numeric Token Emb outputs (+ optional PE slots) */}
        {copy.vals.map((val, j) => {
          const cy = rowY(j) + 2;
          const dimIdx = j as 0 | 1 | 2 | 3;
          const dimLit = isDimLit(dimIdx);
          const filledVal = fillDimValues?.[dimIdx]?.[copy.activeIdx];
          const tintBgs = ['#F0FDF4', '#FFF7ED', '#EFF6FF', '#FEF2F2'] as const;
          return (
            <g key={`${copy.token}-out-${j}`}>
              <LinearActivationBox cx={232} cy={cy} size={19} stroke={DEEP_BLUE} />
              <line x1="244" y1={cy} x2="278" y2={cy} stroke={DEEP_BLUE} strokeWidth="1.4" />
              <rect x="282" y={cy - 9} width="54" height="18" rx="4.5" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="1.4" />
              <text x="309" y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={DEEP_BLUE} fontFamily="monospace">
                {val}
              </text>
              {showPosSlots && (
                <g opacity={dimLit ? 1 : 0.25}>
                  <text x="358" y={cy + 5} textAnchor="middle" fontSize="14.5" fontWeight="800" fill={DARK_INK}>
                    +
                  </text>
                  <rect
                    x="380"
                    y={cy - 9}
                    width="56"
                    height="18"
                    rx="4.5"
                    fill={filledVal ? tintBgs[j] : '#FFFFFF'}
                    stroke={peColors[j]}
                    strokeWidth={highlightDim !== undefined && dimLit ? 2.2 : 1.8}
                  />
                  {filledVal && (
                    <text
                      x="408"
                      y={cy + 4}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="800"
                      fill={peColors[j]}
                      fontFamily="monospace"
                    >
                      {filledVal}
                    </text>
                  )}
                </g>
              )}
            </g>
          );
        })}
      </g>
    );
  };

  return (
    <svg
      viewBox={`36 0 ${viewW} ${showRepeatRow ? 514 : 364}`}
      className={showPosSlots ? 'w-full max-w-2xl mx-auto h-auto' : 'w-full max-w-lg mx-auto h-auto'}
      role="img"
      aria-label={showPosSlots ? 'Ba mạng Token Embedding 4 đầu vào 4 đầu ra cộng thêm ô Positional Encoding' : 'Ba mạng Token Embedding 4 đầu vào 4 đầu ra chạy theo flow ngang'}
    >
      <text x="130" y="16" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={MUTED}>One-Hot (4)</text>
      <text x="232" y="16" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DEEP_BLUE}>Linear</text>
      <text x="309" y="16" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DEEP_BLUE}>Token Emb</text>
      {showPosSlots && (
        <text x="408" y="16" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DEEP_BLUE}>Pos Enc</text>
      )}

      {copies.map((copy, idx) => renderHorizontalNet(copy, 26 + idx * 114))}

      {showRepeatRow && (
        <g>
          <text x="246" y="384" textAnchor="middle" fontSize="22" fontWeight="800" fill={MUTED}>⋮</text>
          {(() => {
            const yOffset = 398;
            const rowY = (i: number) => yOffset + 12 + i * 24;
            const repVals: readonly [string, string, string, string] = ['0.91', '0.41', '−0.04', '1.00'];
            const repEmb: readonly [string, string, string, string] = ['0.2', '−0.1', '1.2', '−0.4'];
            return (
              <g>
                <rect x="44" y={yOffset - 2} width={cardW} height="104" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.3" />
                {vocab.map((lbl, i) =>
                  vocab.map((_, j) => {
                    const isActive = i === 1;
                    return (
                      <line
                        key={`rep-w-${lbl}-${j}`}
                        x1="142"
                        y1={rowY(i) + 2}
                        x2="218"
                        y2={rowY(j) + 2}
                        stroke={isActive ? DEEP_BLUE : '#CBD5E1'}
                        strokeWidth={isActive ? 1.5 : 1}
                        opacity={isActive ? 0.72 : 0.65}
                      />
                    );
                  }),
                )}
                {vocab.map((lbl, i) => {
                  const cy = rowY(i) + 2;
                  const isActive = i === 1;
                  return (
                    <g key={`rep-in-${lbl}`} opacity={isActive ? 1 : 0.35}>
                      <rect x="118" y={cy - 9} width="24" height="18" rx="4.5" fill="#FFFFFF" stroke={isActive ? DEEP_BLUE : '#94A3B8'} strokeWidth={isActive ? 1.8 : 1.2} />
                      <text x="130" y={cy + 4} textAnchor="middle" fontSize="11" fontWeight={isActive ? '800' : '600'} fill={isActive ? DEEP_BLUE : MUTED} fontFamily="monospace">
                        {isActive ? '1' : '0'}
                      </text>
                    </g>
                  );
                })}
                {repEmb.map((val, j) => {
                  const cy = rowY(j) + 2;
                  const dimLit = j === 0;
                  const tintBgs = ['#F0FDF4', '#FFF7ED', '#EFF6FF', '#FEF2F2'] as const;
                  return (
                    <g key={`rep-out-${j}`}>
                      <LinearActivationBox cx={232} cy={cy} size={19} stroke={DEEP_BLUE} />
                      <line x1="244" y1={cy} x2="278" y2={cy} stroke={DEEP_BLUE} strokeWidth="1.4" />
                      <rect x="282" y={cy - 9} width="54" height="18" rx="4.5" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="1.4" />
                      <text x="309" y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={DEEP_BLUE} fontFamily="monospace">
                        {val}
                      </text>
                      <g opacity={dimLit ? 1 : 0.25}>
                        <text x="358" y={cy + 5} textAnchor="middle" fontSize="14.5" fontWeight="800" fill={DARK_INK}>+</text>
                        <rect x="380" y={cy - 9} width="56" height="18" rx="4.5" fill={tintBgs[j]} stroke={peColors[j]} strokeWidth={dimLit ? 2.2 : 1.8} />
                        <text x="408" y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill={peColors[j]} fontFamily="monospace">
                          {repVals[j]}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </g>
            );
          })()}
        </g>
      )}
    </svg>
  );
}

// Node 4 Slide 2: 3 duplicated 4-in -> 4-out horizontal Token Embedding networks (NO + PE slots yet)
function PosEncIntroSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-4">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Trong ví dụ này, giả sử ta thiết kế mạng <strong className="text-[#205089]">Token Embedding</strong> với{' '}
        <strong className="text-[#205089]">4 đầu ra</strong> (<InlineMath formula="d = 4" />).
      </div>

      <PosEncNetworksSvg />
    </div>
  );
}

// Node 4 Slide 3: Add one positional value to each embedding dimension
function PosEncAddSlotsSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-4">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Để theo dõi vị trí, ta <strong className="text-[#205089]">cộng thêm</strong> vào mỗi giá trị embedding một{' '}
        <strong className="text-[#205089]">giá trị vị trí</strong> tương ứng.
      </div>

      <PosEncNetworksSvg showPosSlots />
    </div>
  );
}

// Shared 4 stacked Sinusoidal wave tracks SVG for Node 4 Slides 4–14
function PosEncWavesSvg({
  highlightDim,
  highlightAxis,
  highlightPos,
  showSampleValues = false,
  showRepeatLine = false,
}: {
  highlightDim?: 0 | 1 | 2 | 3 | readonly (0 | 1 | 2 | 3)[];
  highlightAxis?: 'x' | 'y';
  highlightPos?: 0 | 1 | 2 | readonly (0 | 1 | 2)[];
  showSampleValues?: boolean;
  showRepeatLine?: boolean;
}) {
  // Ordered bottom-to-top visually: dim 0 (green) at bottom, dim 3 (red) at top
  const tracks: ReadonlyArray<{
    dim: 0 | 1 | 2 | 3;
    label: string;
    color: string;
    tint: string;
    yMid: number;
    fn: (pos: number) => number;
  }> = [
    { dim: 3, label: 'dim 3 · cos', color: '#DC2626', tint: '#FEF2F2', yMid: 52, fn: (p) => Math.cos(p / 3.2) },
    { dim: 2, label: 'dim 2 · sin', color: '#2563EB', tint: '#EFF6FF', yMid: 126, fn: (p) => Math.sin(p / 3.2) },
    { dim: 1, label: 'dim 1 · cos', color: '#EA580C', tint: '#FFF7ED', yMid: 200, fn: (p) => Math.cos(p / 1) },
    { dim: 0, label: 'dim 0 · sin', color: '#16A34A', tint: '#F0FDF4', yMid: 274, fn: (p) => Math.sin(p / 1) },
  ];

  const isDimLit = (d: 0 | 1 | 2 | 3) => {
    if (highlightDim === undefined) return true;
    return Array.isArray(highlightDim) ? highlightDim.includes(d) : highlightDim === d;
  };
  const isPosLit = (p: number) => {
    if (highlightPos === undefined) return false;
    return Array.isArray(highlightPos) ? highlightPos.includes(p as 0 | 1 | 2) : highlightPos === p;
  };

  const x0 = 96;
  const xMax = 556;
  const posMax = showRepeatLine ? 22 : 4;
  const amp = 24;
  const toX = (p: number) => x0 + (p / posMax) * (xMax - x0);
  const toY = (yMid: number, v: number) => yMid - v * amp;

  const sampleTokens: ReadonlyArray<{ pos: number; label: string }> = [
    { pos: 0, label: 'pos 0 (Je)' },
    { pos: 1, label: 'pos 1 (suis)' },
    { pos: 2, label: 'pos 2 (étudiant)' },
    { pos: 3, label: 'pos 3' },
  ];

  const repeatY = toY(tracks[3].yMid, Math.sin(2));
  const repeatX1 = toX(2);
  const repeatX2 = toX(20);

  return (
    <svg viewBox="0 0 656 350" className="w-full h-auto" role="img" aria-label="Bốn dải sóng sin và cos xếp dọc tương ứng 4 chiều embedding lấy mẫu theo vị trí token">
      {/* Vertical slice highlight boxes spanning all 4 tracks (Slides 10, 11, 14) */}
      {!showRepeatLine &&
        sampleTokens.map((t) =>
          isPosLit(t.pos) ? (
            <rect
              key={`slice-${t.pos}`}
              x={toX(t.pos) - 20}
              y="18"
              width="40"
              height="294"
              rx="10"
              fill="#EFF6FF"
              stroke={DEEP_BLUE}
              strokeWidth="1.8"
              strokeDasharray="5 3"
            />
          ) : null,
        )}

      {/* Horizontal x-axis baseline under bottom track */}
      <line
        x1={x0}
        y1="312"
        x2={xMax + 14}
        y2="312"
        stroke={highlightAxis === 'x' ? DEEP_BLUE : '#94A3B8'}
        strokeWidth={highlightAxis === 'x' ? 2.8 : 1.6}
      />

      {/* Shared vertical dashed sample guide lines */}
      {!showRepeatLine &&
        sampleTokens.map((t) => {
          const xLit = highlightAxis === 'x' || isPosLit(t.pos);
          return (
            <g key={t.pos}>
              <line
                x1={toX(t.pos)}
                y1="22"
                x2={toX(t.pos)}
                y2="312"
                stroke={xLit ? DEEP_BLUE : '#CBD5E1'}
                strokeWidth={xLit ? 1.6 : 1.1}
                strokeDasharray="4 4"
              />
              <text x={toX(t.pos)} y="330" textAnchor="middle" fontSize="11" fontWeight="700" fill={xLit ? DEEP_BLUE : DARK_INK}>
                {t.label}
              </text>
            </g>
          );
        })}

      {showRepeatLine && (
        <g>
          <text x={toX(0)} y="330" textAnchor="middle" fontSize="11" fontWeight="700" fill={MUTED}>0</text>
          <text x={repeatX1} y="330" textAnchor="middle" fontSize="11" fontWeight="800" fill="#16A34A">pos 2</text>
          <text x={repeatX2} y="330" textAnchor="middle" fontSize="11" fontWeight="800" fill="#16A34A">pos 20</text>
          <text x={xMax} y="330" textAnchor="end" fontSize="11" fontWeight="600" fill={MUTED}>…</text>
        </g>
      )}

      {highlightAxis === 'y' && (
        <text x="12" y="16" fontSize="11.5" fontWeight="800" fill={DEEP_BLUE}>
          y-axis (giá trị PE)
        </text>
      )}
      {highlightAxis === 'x' && (
        <text x={xMax + 8} y="346" textAnchor="end" fontSize="11.5" fontWeight="800" fill={DEEP_BLUE}>
          x-axis (vị trí token)
        </text>
      )}

      {/* 4 Stacked Wave Tracks */}
      {tracks.map((w) => {
        const lit = isDimLit(w.dim);
        const pts: string[] = [];
        const steps = showRepeatLine ? 220 : 80;
        for (let i = 0; i <= steps; i++) {
          const p = (i / steps) * posMax;
          pts.push(`${toX(p).toFixed(1)},${toY(w.yMid, w.fn(p)).toFixed(1)}`);
        }
        return (
          <g key={w.label} opacity={lit ? 1 : highlightPos !== undefined ? 0.45 : 0.2}>
            {/* Track y-axis segment (-1..+1) */}
            <line
              x1={x0}
              y1={w.yMid - amp - 2}
              x2={x0}
              y2={w.yMid + amp + 2}
              stroke={highlightAxis === 'y' ? DEEP_BLUE : '#CBD5E1'}
              strokeWidth={highlightAxis === 'y' ? 2.6 : 1.4}
            />
            <line x1={x0} y1={w.yMid} x2={xMax + 10} y2={w.yMid} stroke="#E2E8F0" strokeWidth="1" />

            <text x={x0 - 8} y={w.yMid - amp + 4} textAnchor="end" fontSize="9.5" fontWeight={highlightAxis === 'y' ? '800' : '600'} fill={highlightAxis === 'y' ? DEEP_BLUE : MUTED} fontFamily="monospace">+1</text>
            <text x={x0 - 8} y={w.yMid + amp + 4} textAnchor="end" fontSize="9.5" fontWeight={highlightAxis === 'y' ? '800' : '600'} fill={highlightAxis === 'y' ? DEEP_BLUE : MUTED} fontFamily="monospace">−1</text>

            {/* Track label on right */}
            <text x={xMax + 18} y={w.yMid + 4} fontSize="11" fontWeight="700" fill={w.color} fontFamily="monospace">
              {w.label}
            </text>

            {/* Curve */}
            <polyline fill="none" stroke={w.color} strokeWidth={highlightDim !== undefined && lit ? 3.2 : 2.4} strokeLinecap="round" points={pts.join(' ')} />

            {/* Sample dots for pos 0..3 */}
            {!showRepeatLine &&
              sampleTokens.map((t) => {
                const val = w.fn(t.pos);
                const px = toX(t.pos);
                const py = toY(w.yMid, val);
                const dotSliceLit = isPosLit(t.pos);
                const showLabel = showSampleValues && highlightDim !== undefined && lit && !Array.isArray(highlightDim) && t.pos <= 2;
                return (
                  <g key={`${w.label}-${t.pos}`} opacity={highlightPos !== undefined ? (dotSliceLit ? 1 : 0.3) : 1}>
                    <circle cx={px} cy={py} r={dotSliceLit || (highlightDim !== undefined && lit) ? 4.8 : 3.6} fill={dotSliceLit ? w.color : '#FFFFFF'} stroke={dotSliceLit ? '#FFFFFF' : w.color} strokeWidth="2.1" />
                    {showLabel && (
                      <g>
                        <rect x={px - 22} y={py - 23} width="44" height="16" rx="4.5" fill={w.tint} stroke={w.color} strokeWidth="1.2" />
                        <text x={px} y={py - 11.5} textAnchor="middle" fontSize="10.5" fontWeight="800" fill={w.color} fontFamily="monospace">
                          {val.toFixed(2)}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

            {/* Exact repetition callout on Slide 12 green wave */}
            {showRepeatLine && w.dim === 0 && (
              <g>
                <line x1={repeatX1} y1={repeatY} x2={repeatX2} y2={repeatY} stroke="#16A34A" strokeWidth="1.8" strokeDasharray="5 3" />
                <circle cx={repeatX1} cy={repeatY} r="5" fill="#16A34A" stroke="#FFFFFF" strokeWidth="2" />
                <circle cx={repeatX2} cy={repeatY} r="5" fill="#16A34A" stroke="#FFFFFF" strokeWidth="2" />
                <rect x={(repeatX1 + repeatX2) / 2 - 42} y={repeatY - 22} width="84" height="18" rx="5" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.3" />
                <text x={(repeatX1 + repeatX2) / 2} y={repeatY - 9.5} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#16A34A" fontFamily="monospace">
                  y ≈ 0.91 (lặp)
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// Node 4 Slide 4: Most common method — Sinusoidal (Sin & Cos) Positional Encoding
function PosEncSinCosSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Cách phổ biến nhất để tạo giá trị vị trí là dùng các hàm tuần hoàn{' '}
        <strong className="text-[#205089]">Sin</strong> và <strong className="text-[#205089]">Cos</strong> với tần số khác nhau
        cho từng chiều.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] items-center gap-6 px-1 max-w-6xl mx-auto">
        <div>
          <PosEncNetworksSvg showPosSlots />
        </div>
        <div className="space-y-4">
          <PosEncWavesSvg />
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm sm:text-base text-[#030509]">
            <InlineMath formula="PE_{(pos, 2i)} = \sin\!\left(\frac{pos}{10000^{2i/d}}\right)" />
            <InlineMath formula="PE_{(pos, 2i+1)} = \cos\!\left(\frac{pos}{10000^{2i/d}}\right)" />
          </div>
        </div>
      </div>
    </div>
  );
}

const PE_FILLED_ALL: Record<0 | 1 | 2 | 3, readonly [string, string, string]> = {
  0: ['0.00', '0.84', '0.91'],
  1: ['1.00', '0.54', '−0.42'],
  2: ['0.00', '0.31', '0.59'],
  3: ['1.00', '0.95', '0.81'],
};

// Node 4 Slide 5: y-axis gives the positional encoding value
function PosEncFreqIntroSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Mỗi tần số cho ta một giá trị vị trí trên <strong className="text-[#205089]">trục y</strong> (<code>y-axis</code>, từ{' '}
        <InlineMath formula="-1" /> đến <InlineMath formula="+1" />) tương ứng với từng chiều của vector.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] items-center gap-6 px-1 max-w-6xl mx-auto">
        <div>
          <PosEncNetworksSvg showPosSlots />
        </div>
        <div>
          <PosEncWavesSvg highlightAxis="y" />
        </div>
      </div>
    </div>
  );
}

// Node 4 Slide 6: x-axis gives the token position in the sentence
function PosEncXAxisIntroSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Trong khi đó, <strong className="text-[#205089]">trục x</strong> (<code>x-axis</code>) cho biết{' '}
        <strong className="text-[#205089]">vị trí của từng từ</strong> trong câu (<InlineMath formula="pos = 0, 1, 2, \dots" />).
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] items-center gap-6 px-1 max-w-6xl mx-auto">
        <div>
          <PosEncNetworksSvg showPosSlots />
        </div>
        <div>
          <PosEncWavesSvg highlightAxis="x" />
        </div>
      </div>
    </div>
  );
}

// Node 4 Slide 7: Example with the green wave (dim 0 · sin) -> 0.00, 0.84, 0.91
function PosEncGreenExampleSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Ví dụ với đường sóng <strong className="text-[#16A34A]">màu xanh lá</strong> (<code>dim 0 · sin</code>), tại{' '}
        <InlineMath formula="pos = 0, 1, 2" /> ta thu được{' '}
        <strong className="text-[#16A34A] font-mono">0.00</strong>,{' '}
        <strong className="text-[#16A34A] font-mono">0.84</strong>,{' '}
        <strong className="text-[#16A34A] font-mono">0.91</strong>.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] items-center gap-6 px-1 max-w-6xl mx-auto">
        <div>
          <PosEncNetworksSvg showPosSlots highlightDim={0} fillDimValues={{ 0: PE_FILLED_ALL[0] }} />
        </div>
        <div>
          <PosEncWavesSvg highlightDim={0} showSampleValues />
        </div>
      </div>
    </div>
  );
}

// Node 4 Slide 8: Same for orange wave (dim 1 · cos) -> 1.00, 0.54, −0.42
function PosEncOrangeExampleSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Tương tự với đường sóng <strong className="text-[#EA580C]">màu cam</strong> (<code>dim 1 · cos</code>), ta thu được{' '}
        <strong className="text-[#EA580C] font-mono">1.00</strong>,{' '}
        <strong className="text-[#EA580C] font-mono">0.54</strong>,{' '}
        <strong className="text-[#EA580C] font-mono">−0.42</strong>.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] items-center gap-6 px-1 max-w-6xl mx-auto">
        <div>
          <PosEncNetworksSvg
            showPosSlots
            highlightDim={1}
            fillDimValues={{ 0: PE_FILLED_ALL[0], 1: PE_FILLED_ALL[1] }}
          />
        </div>
        <div>
          <PosEncWavesSvg highlightDim={1} showSampleValues />
        </div>
      </div>
    </div>
  );
}

// Node 4 Slide 9: Fill the remaining 2 waves (blue dim 2 · sin, red dim 3 · cos)
function PosEncFillRemainingSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Lặp lại tương tự cho 2 đường sóng còn lại (<strong className="text-[#2563EB]">xanh dương</strong> và{' '}
        <strong className="text-[#DC2626]">đỏ</strong>) để điền đầy đủ toàn bộ bảng vị trí.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] items-center gap-6 px-1 max-w-6xl mx-auto">
        <div>
          <PosEncNetworksSvg showPosSlots highlightDim={[2, 3]} fillDimValues={PE_FILLED_ALL} />
        </div>
        <div>
          <PosEncWavesSvg highlightDim={[2, 3]} />
        </div>
      </div>
    </div>
  );
}

// Node 4 Slide 10: Alternative vertical slice view — all 4 PE values of the FIRST token ("Je")
function PosEncToken0SliceSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Ở một góc nhìn khác, toàn bộ giá trị vị trí của <strong className="text-[#205089]">token đầu tiên ("Je")</strong> chính
        là <strong className="text-[#205089]">4 tọa độ y</strong> tại <InlineMath formula="pos = 0" />.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] items-center gap-6 px-1 max-w-6xl mx-auto">
        <div>
          <PosEncNetworksSvg showPosSlots highlightTokenIdx={0} fillDimValues={PE_FILLED_ALL} />
        </div>
        <div>
          <PosEncWavesSvg highlightPos={0} />
        </div>
      </div>
    </div>
  );
}

// Node 4 Slide 11: Same vertical slice view for the remaining tokens ("suis", "étudiant")
function PosEncAllTokensSliceSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Và tương tự cho các token còn lại: cứ gióng thẳng tại <InlineMath formula="pos = 1, 2" /> là thu được ngay vector vị trí
        của <strong className="text-[#205089]">"suis"</strong> và <strong className="text-[#205089]">"étudiant"</strong>.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] items-center gap-6 px-1 max-w-6xl mx-auto">
        <div>
          <PosEncNetworksSvg showPosSlots fillDimValues={PE_FILLED_ALL} />
        </div>
        <div>
          <PosEncWavesSvg highlightPos={[1, 2]} />
        </div>
      </div>
    </div>
  );
}

// Node 4 Slide 12: Note on Sine/Cosine repetition (two words can have close/same y-value on one wave)
function PosEncRepeatNoteSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Vì sóng <strong className="text-[#205089]">Sin</strong> và <strong className="text-[#205089]">Cos</strong> có tính{' '}
        <strong className="text-[#205089]">tuần hoàn</strong>, khi câu đủ dài, hai vị trí nguyên khác nhau (ví dụ{' '}
        <strong className="text-[#16A34A] font-mono">pos = 2</strong> và{' '}
        <strong className="text-[#16A34A] font-mono">pos = 20</strong>) vẫn có thể nhận giá trị gần như trùng nhau trên một
        chiều sóng (<strong className="text-[#16A34A] font-mono">≈ 0.91</strong>).
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] items-center gap-6 px-1 max-w-6xl mx-auto">
        <div>
          <PosEncNetworksSvg showPosSlots highlightDim={0} fillDimValues={PE_FILLED_ALL} showRepeatRow />
        </div>
        <div>
          <PosEncWavesSvg highlightDim={0} showRepeatLine />
        </div>
      </div>
    </div>
  );
}

// Node 4 Slide 13: Waves get wider (lower frequency) for higher embedding dimensions
function PosEncWiderWavesSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Tuy nhiên, khi chỉ số chiều embedding tăng lên, các đường sóng sẽ{' '}
        <strong className="text-[#205089]">giãn rộng hơn</strong> (chu kỳ dài hơn, ít lặp lại hơn).
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] items-center gap-6 px-1 max-w-6xl mx-auto">
        <div>
          <PosEncNetworksSvg showPosSlots highlightDim={[2, 3]} fillDimValues={PE_FILLED_ALL} />
        </div>
        <div>
          <PosEncWavesSvg highlightDim={[2, 3]} />
        </div>
      </div>
    </div>
  );
}

// Node 4 Slide 14: Wrap-up — every input word ends up with a unique sequence of position values
function PosEncUniqueSequenceSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Nhờ đó, dù đôi khi trùng giá trị ở một chiều riêng lẻ, <strong className="text-[#205089]">mỗi từ đầu vào</strong> vẫn
        có một <strong className="text-[#205089]">chuỗi giá trị vị trí duy nhất</strong>.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] items-center gap-6 px-1 max-w-6xl mx-auto">
        <div>
          <PosEncNetworksSvg showPosSlots fillDimValues={PE_FILLED_ALL} />
        </div>
        <div>
          <PosEncWavesSvg highlightPos={[1, 2]} />
        </div>
      </div>
    </div>
  );
}

// Shared 3-network horizontal Token Emb + Pos Enc = Input Vector SVG for Node 4 Slides 15–18
function PosEncSumNetworksSvg({
  swapped = false,
  showSum = true,
  highlightRow,
  wordColors = false,
  plainPos = false,
  fadeInputs = false,
}: {
  swapped?: boolean;
  showSum?: boolean;
  highlightRow?: 0 | 1 | 2;
  wordColors?: boolean;
  plainPos?: boolean; // one calm colour for all Pos Enc blocks (the Self-Attention slides)
  fadeInputs?: boolean; // fade everything left of '=' so only the Input Vector stands out
}) {
  const vocab = ['Je', 'suis', 'étudiant', '<EOS>'] as const;
  const peColors = plainPos ? ([DEEP_BLUE, DEEP_BLUE, DEEP_BLUE, DEEP_BLUE] as const) : (['#16A34A', '#EA580C', '#2563EB', '#DC2626'] as const);
  const tintBgs = plainPos ? (['#EFF6FF', '#EFF6FF', '#EFF6FF', '#EFF6FF'] as const) : (['#F0FDF4', '#FFF7ED', '#EFF6FF', '#FEF2F2'] as const);

  const peByPos: readonly [
    readonly [string, string, string, string],
    readonly [string, string, string, string],
    readonly [string, string, string, string],
  ] = [
    ['0.00', '1.00', '0.00', '1.00'],
    ['0.84', '0.54', '0.31', '0.95'],
    ['0.91', '−0.42', '0.59', '0.81'],
  ];

  const rows: ReadonlyArray<{
    token: string;
    activeIdx: number;
    emb: readonly [string, string, string, string];
    sum: readonly [string, string, string, string];
  }> = swapped
    ? [
        { token: 'étudiant', activeIdx: 2, emb: ['−0.2', '−0.9', '0.9', '0.2'], sum: ['−0.20', '0.10', '0.90', '1.20'] },
        { token: 'suis', activeIdx: 1, emb: ['1.1', '0.6', '−1.3', '0.9'], sum: ['1.94', '1.14', '−0.99', '1.85'] },
        { token: 'Je', activeIdx: 0, emb: ['0.2', '−0.1', '1.2', '−0.4'], sum: ['1.11', '−0.52', '1.79', '0.41'] },
      ]
    : [
        { token: 'Je', activeIdx: 0, emb: ['0.2', '−0.1', '1.2', '−0.4'], sum: ['0.20', '0.90', '1.20', '0.60'] },
        { token: 'suis', activeIdx: 1, emb: ['1.1', '0.6', '−1.3', '0.9'], sum: ['1.94', '1.14', '−0.99', '1.85'] },
        { token: 'étudiant', activeIdx: 2, emb: ['−0.2', '−0.9', '0.9', '0.2'], sum: ['0.71', '−1.32', '1.49', '1.01'] },
      ];

  return (
    <svg viewBox="36 0 540 364" className="w-full max-w-3xl mx-auto h-auto" role="img" aria-label="Ba mạng ngang cộng Token Embedding và Positional Encoding thành Input Vector cuối cùng">
      <text x="130" y="16" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={MUTED}>One-Hot (4)</text>
      <text x="232" y="16" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DEEP_BLUE}>Linear</text>
      <text x="309" y="16" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DEEP_BLUE}>Token Emb</text>
      <text x="408" y="16" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DEEP_BLUE}>Pos Enc</text>
      {showSum && (
        <text x="514" y="16" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={DEEP_BLUE}>Input Vector</text>
      )}

      {rows.map((copy, posIdx) => {
        const yOffset = 26 + posIdx * 114;
        const rowY = (i: number) => yOffset + 12 + i * 24;
        const isLit = highlightRow === undefined || highlightRow === posIdx;
        // words already processed on earlier pages keep their Input Vector colour
        const keepSum = wordColors && highlightRow !== undefined && posIdx < highlightRow;
        const peVals = peByPos[posIdx];
        return (
          <g key={`${copy.token}-${posIdx}`}>
          <g opacity={(isLit ? 1 : 0.25) * (fadeInputs ? 0.35 : 1)}>
            <rect
              x="44"
              y={yOffset - 2}
              width={showSum ? 516 : 404}
              height="104"
              rx="12"
              fill="#FFFFFF"
              stroke={highlightRow === posIdx ? (wordColors ? SA_WORD_COLORS[posIdx].stroke : DEEP_BLUE) : '#E2E8F0'}
              strokeWidth={highlightRow === posIdx ? 2 : 1.3}
            />

            {vocab.map((lbl, i) =>
              vocab.map((_, j) => {
                const isActive = i === copy.activeIdx;
                return (
                  <line
                    key={`${copy.token}-sum-w-${lbl}-${j}`}
                    x1="142"
                    y1={rowY(i) + 2}
                    x2="218"
                    y2={rowY(j) + 2}
                    stroke={isActive ? DEEP_BLUE : '#CBD5E1'}
                    strokeWidth={isActive ? 1.5 : 1}
                    opacity={isActive ? 0.72 : 0.65}
                  />
                );
              }),
            )}

            {vocab.map((lbl, i) => {
              const cy = rowY(i) + 2;
              const isActive = i === copy.activeIdx;
              return (
                <g key={`${copy.token}-sum-in-${lbl}`} opacity={isActive ? 1 : 0.35}>
                  <text x="110" y={cy + 4} textAnchor="end" fontSize="12" fontWeight={isActive ? '800' : '600'} fill={isActive ? DEEP_BLUE : DARK_INK}>
                    {lbl}
                  </text>
                  <rect x="118" y={cy - 9} width="24" height="18" rx="4.5" fill="#FFFFFF" stroke={isActive ? DEEP_BLUE : '#94A3B8'} strokeWidth={isActive ? 1.8 : 1.2} />
                  <text x="130" y={cy + 4} textAnchor="middle" fontSize="11" fontWeight={isActive ? '800' : '600'} fill={isActive ? DEEP_BLUE : MUTED} fontFamily="monospace">
                    {isActive ? '1' : '0'}
                  </text>
                </g>
              );
            })}

            {copy.emb.map((val, j) => {
              const cy = rowY(j) + 2;
              return (
                <g key={`${copy.token}-sum-out-${j}`}>
                  <LinearActivationBox cx={232} cy={cy} size={19} stroke={DEEP_BLUE} />
                  <line x1="244" y1={cy} x2="278" y2={cy} stroke={DEEP_BLUE} strokeWidth="1.4" />
                  <rect x="282" y={cy - 9} width="54" height="18" rx="4.5" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="1.4" />
                  <text x="309" y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={DEEP_BLUE} fontFamily="monospace">
                    {val}
                  </text>
                  <text x="358" y={cy + 5} textAnchor="middle" fontSize="14.5" fontWeight="800" fill={DARK_INK}>
                    +
                  </text>
                  <rect x="380" y={cy - 9} width="56" height="18" rx="4.5" fill={tintBgs[j]} stroke={peColors[j]} strokeWidth="1.8" />
                  <text x="408" y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill={peColors[j]} fontFamily="monospace">
                    {peVals[j]}
                  </text>
                </g>
              );
            })}
          </g>
          {showSum && (
            <g opacity={isLit || keepSum ? 1 : 0.25}>
              {copy.sum.map((val, j) => {
                const cy = rowY(j) + 2;
                return (
                  <g key={`${copy.token}-sum-res-${j}`}>
                    <text x="458" y={cy + 5} textAnchor="middle" fontSize="14.5" fontWeight="800" fill={DEEP_BLUE}>
                      =
                    </text>
                    <rect x="480" y={cy - 9} width="64" height="18" rx="4.5" fill={wordColors ? SA_WORD_COLORS[posIdx].fill : '#EFF6FF'} stroke={wordColors ? SA_WORD_COLORS[posIdx].stroke : DEEP_BLUE} strokeWidth="1.8" />
                    <text x="512" y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill={wordColors ? SA_WORD_COLORS[posIdx].text : DEEP_BLUE} fontFamily="monospace">
                      {val}
                    </text>
                  </g>
                );
              })}
            </g>
          )}
          </g>
        );
      })}
    </svg>
  );
}

// Node 4 Slide 15: Final sum Token Embedding + Positional Encoding -> Input Vector
function PosEncFinalSumSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-4">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Sau đó, ta chỉ việc <strong className="text-[#205089]">cộng trực tiếp</strong> các giá trị vị trí này vào{' '}
        <strong className="text-[#205089]">Token Embedding</strong> để làm đầu ra cuối cùng trước khi đưa vào{' '}
        <strong className="text-[#205089]">Transformer</strong>.
      </div>

      <PosEncSumNetworksSvg />
    </div>
  );
}

// Node 4 Slide 16: What if we swap the input sentence to "étudiant suis Je"?
function PosEncSwapSetupSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-6">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-2xl mx-auto" style={{ fontSize: '19px' }}>
        Bây giờ, thử <strong className="text-[#205089]">đảo thứ tự câu</strong> thành{' '}
        <strong className="text-[#205089]">"étudiant suis Je"</strong> xem điều gì xảy ra.
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 py-4">
        <div className="text-2xl font-semibold text-[#64748B]">"Je suis étudiant"</div>
        <div className="text-2xl font-bold text-[#205089]">→</div>
        <div className="text-2xl sm:text-3xl font-extrabold text-[#030509]">"étudiant suis Je"</div>
      </div>
    </div>
  );
}

// Node 4 Slide 17: Token Embeddings swap with words, Positional Encoding stays the exact same
function PosEncSwapEmbSamePeSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-4">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Khi đổi chỗ <strong className="text-[#205089]">"étudiant"</strong> và <strong className="text-[#205089]">"Je"</strong>,
        giá trị <strong className="text-[#205089]">Token Embedding</strong> thay đổi theo từ, nhưng giá trị{' '}
        <strong className="text-[#205089]">Positional Encoding</strong> tại từng vị trí vẫn{' '}
        <strong className="text-[#205089]">giữ nguyên</strong>.
      </div>

      <PosEncSumNetworksSvg swapped />
    </div>
  );
}

// Node 4 Slide 18: Second word ("suis") did not move so its final Input Vector stays unchanged
function PosEncMiddleUnchangedSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-4">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Riêng từ thứ 2 (<strong className="text-[#205089]">"suis"</strong>) không di chuyển nên giá trị đầu ra cuối cùng{' '}
        <strong className="text-[#205089] font-mono">[1.94, 1.14, −0.99, 1.85]</strong> vẫn{' '}
        <strong className="text-[#205089]">giữ nguyên</strong>.
      </div>

      <PosEncSumNetworksSvg swapped highlightRow={1} />
    </div>
  );
}

// Node 4 Slide 19: Wrap-up — full input -> Embedding -> X -> Transformer flow
function PosEncFlowWrapupSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-8">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Vậy là ta đã hoàn tất toàn bộ luồng <strong className="text-[#205089]">Embedding</strong> — chuyển câu đầu vào thành
        ma trận <InlineMath formula="X \in \mathbb{R}^{n \times d}" /> sẵn sàng đưa vào{' '}
        <strong className="text-[#205089]">Transformer</strong>.
      </div>

      <EmbeddingPipelineAnchor uid={uid} active="all" showStepMeta showOutputMatrix />
    </div>
  );
}

// Node 5 Slide 1: Opening question — how does the model know "it" refers to "animal" and not "street"?
function SaItQuestionSlide() {
  return (
    <div className="my-4 w-full space-y-8">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Trong câu bên dưới, làm sao để mô hình biết từ <strong className="text-[#205089]">"it"</strong> đang chỉ{' '}
        <strong className="text-[#205089]">"animal"</strong> mà không phải <strong className="text-[#205089]">"street"</strong>?
      </div>

      <svg viewBox="0 0 760 156" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Câu The animal didn't cross the street because it was too tired với dấu hỏi từ it trỏ về animal và street">
        {/* Explicitly positioned sentence chunks so arcs & underline align pixel-perfectly */}
        <g fontSize="22" fontWeight="600" fill={DARK_INK} textAnchor="middle">
          <text x="64" y="108">"The</text>
          <text x="136" y="108" fontWeight="800">animal</text>
          <text x="272" y="108">didn't cross the</text>
          <text x="404" y="108" fontWeight="800">street</text>
          <text x="492" y="108">because</text>
          <text x="556" y="108" fill={DEEP_BLUE} fontWeight="800">it</text>
          <text x="652" y="108">was too tired."</text>
        </g>

        {/* Highlight underline directly under "it" (x=556) */}
        <line x1="544" y1="116" x2="568" y2="116" stroke={DEEP_BLUE} strokeWidth="3" strokeLinecap="round" />

        {/* Dashed arc 1: it (556) -> animal (136) (?) */}
        <path
          d="M 556 82 C 556 16, 136 16, 136 80"
          fill="none"
          stroke={DEEP_BLUE}
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <circle cx="346" cy="33" r="13" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="1.6" />
        <text x="346" y="38" textAnchor="middle" fontSize="14" fontWeight="800" fill={DEEP_BLUE}>?</text>

        {/* Dashed arc 2: it (556) -> street (404) (?) */}
        <path
          d="M 556 82 C 556 46, 404 46, 404 80"
          fill="none"
          stroke="#94A3B8"
          strokeWidth="1.8"
          strokeDasharray="5 4"
        />
        <circle cx="480" cy="56" r="12" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
        <text x="480" y="61" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={MUTED}>?</text>
      </svg>
    </div>
  );
}

// Node 3 opening: Attention intuition ("The animal was tired, so it rested.")
// Shared sentence coordinates for Node 5 Slides 2–5
const SA_SENTENCE_WORDS: ReadonlyArray<{ text: string; x: number; role?: 'animal' | 'street' | 'it' | 'tired' }> = [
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
function AttentionIntuitionSlide() {
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Đó là lý do chúng ta cần <strong className="text-[#205089]">Self-Attention</strong> — cơ chế tính độ tương đồng giữa{' '}
        <strong className="text-[#205089]">mỗi từ</strong> với <strong className="text-[#205089]">tất cả các từ trong câu</strong>{' '}
        (bao gồm cả chính nó).
      </div>

      <SaSentenceArcsSvg mode="fan-it" />
    </div>
  );
}

// Node 5 Slide 3: Similarities determine how the Transformer encodes each word ("tired.")
function SaEncodeEachSlide() {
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
function SaAssociationSlide() {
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
function SaSimilarityImpactSlide() {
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
function SaPolysemyMoleSlide({ uid }: { uid: string }) {
  const arr = `tr-it-ctx-${uid}`;
  const itVec = ['5.8', '9.9', '2.5', '3.7', '9.1', '…', '2.1'] as const;
  const cases: ReadonlyArray<{ last: string; cx: number; meaning: string; color: string; hi: 'animal' | 'street' }> = [
    { last: 'tired."', cx: 190, meaning: 'it → animal', color: '#BE185D', hi: 'animal' },
    { last: 'wide."', cx: 570, meaning: 'it → street', color: '#475569', hi: 'street' },
  ];

  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Một lý do khác là bước Token Embedding chỉ ánh xạ từng từ độc lập, chưa xét ngữ cảnh — nên từ{' '}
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

const SA_WORD_COLORS: ReadonlyArray<{ fill: string; stroke: string; text: string }> = [
  { fill: '#E9F4E4', stroke: '#7FB27A', text: '#3E6B43' }, // Je
  { fill: '#DCEAF7', stroke: '#6C9BCB', text: '#2F5F93' }, // suis
  { fill: '#F0ECF8', stroke: '#9C86C9', text: '#5E4B92' }, // étudiant
];
const SA_WEIGHT = { fill: '#FBEFD5', stroke: '#D9B26A', text: '#8A6420' } as const;
const SA_PROBLEM = '#C2410C';
const SA_ROLE = {
  q: { name: 'Query', color: '#B7791F', fill: '#FDF3E1' },
  k: { name: 'Key', color: '#B83280', fill: '#FBE9F2' },
  v: { name: 'Value', color: '#2C7A7B', fill: '#E6F4F4' },
} as const;
type SaRole = keyof typeof SA_ROLE;
const SA_WORDS = ['Je', 'suis', 'étudiant'] as const;
const SA_SUB = ['₁', '₂', '₃'] as const;
const SA_NUM = { fontVariantNumeric: 'tabular-nums' } as const;

// Node 4 output (Token Embedding + Positional Encoding) for "Je suis étudiant"
const SA_X: ReadonlyArray<readonly string[]> = [
  ['0.20', '0.90', '1.20', '0.60'],
  ['1.94', '1.14', '−0.99', '1.85'],
  ['0.71', '−1.32', '1.49', '1.01'],
];
// Illustrative learned projections (d = 4 → dₖ = 2), stored as the columns of W_Q, W_K, W_V
const SA_W: Record<SaRole, ReadonlyArray<readonly string[]>> = {
  q: [['0', '1', '1', '0'], ['0', '−1', '0', '1']],
  k: [['1', '0', '1', '0'], ['0', '−1', '−1', '0']],
  v: [['1', '0', '0', '0'], ['0', '0', '1', '0']],
};
const SA_QKV: Record<SaRole, ReadonlyArray<readonly string[]>> = {
  q: [['2.10', '−0.30'], ['0.15', '0.71'], ['0.17', '2.33']],
  k: [['1.40', '−2.10'], ['0.95', '−0.15'], ['2.20', '−0.17']],
  v: [['0.20', '1.20'], ['1.94', '−0.99'], ['0.71', '1.49']],
};
const SA_Z: ReadonlyArray<readonly string[]> = [['0.69', '1.16'], ['1.13', '0.45'], ['1.27', '0.34']];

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
function SaVec({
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

function SaLeadText({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
      {children}
    </div>
  );
}

function SaSlide({ lead, children }: { lead: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="my-4 w-full space-y-6">
      <SaLeadText>{lead}</SaLeadText>
      {children}
    </div>
  );
}

const B = ({ children }: { children: React.ReactNode }) => <strong className="text-[#205089]">{children}</strong>;

// ── figures ──

// Slides 9, 27, 35, 39: one capsule per word
function SaVecTable({ title, titleColor = DARK_INK, sym, rows, note }: { title: string; titleColor?: string; sym: string; rows: ReadonlyArray<readonly string[]>; note?: string }) {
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
type SaTone = { fill: string; stroke: string; text: string };
type SaRows = ReadonlyArray<readonly string[]>;

const SA_XX: SaRows = [
  ['2.65', '1.34', '1.35'],
  ['1.34', '9.47', '0.27'],
  ['1.35', '0.27', '5.49'],
];
const SA_QK: SaRows = [
  ['3.57', '2.04', '4.67'],
  ['−1.28', '0.04', '0.21'],
  ['−4.66', '−0.19', '−0.02'],
];
const SA_QK_SCALED: SaRows = [
  ['2.53', '1.45', '3.31'],
  ['−0.91', '0.03', '0.15'],
  ['−3.30', '−0.13', '−0.01'],
];
const SA_ATTN: SaRows = [
  ['0.28', '0.10', '0.62'],
  ['0.15', '0.40', '0.45'],
  ['0.02', '0.46', '0.52'],
];
const SA_WEIGHT_TONE: SaTone = SA_WEIGHT;
// W_V and V: one colour per column (the same colour follows a column from W_V into V)
const SA_VCOL: ReadonlyArray<SaTone> = [
  { fill: '#DDF3F1', stroke: '#5BB5AE', text: '#1F7A74' },
  { fill: '#FCE7EF', stroke: '#D98BAA', text: '#9D3562' },
];
const SA_V_TONE: SaTone = { fill: SA_ROLE.v.fill, stroke: SA_ROLE.v.color, text: SA_ROLE.v.color };
const saCols = (m: SaRows): SaRows => m[0].map((_, j) => m.map((r) => r[j]));
const saSub = (base: string, sub: string, color?: string) => (
  <>
    {base}
    <tspan fontSize="11" dy="4" fill={color}>{sub}</tspan>
    <tspan dy="-4">{'\u200b'}</tspan>
  </>
);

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
    prods: [
      ['0.04', '0.81', '1.44', '0.36'],
      ['0.39', '1.03', '−1.19', '1.11'],
      ['0.14', '−1.19', '1.79', '0.61'],
    ],
  },
  qk: {
    label: 'S = Q · Kᵀ',
    left: { title: 'Q', color: SA_ROLE.q.color, sym: 'q', rows: SA_QKV.q },
    top: { title: 'Kᵀ', color: SA_ROLE.k.color, cols: SA_QKV.k, heads: true },
    out: SA_QK,
    formula: 'S = Q · Kᵀ',
    prods: [
      ['2.94', '0.63'],
      ['1.995', '0.045'],
      ['4.62', '0.051'],
    ],
  },
  av: {
    label: 'Z = A · V',
    left: { title: 'A (% chú ý)', color: SA_WEIGHT.text, sym: 'a', rows: SA_ATTN },
    top: { title: 'V', color: SA_ROLE.v.color, cols: saCols(SA_QKV.v), tone: SA_V_TONE },
    out: SA_Z,
    formula: 'Z = A · V',
    prods: [
      ['0.06', '0.19', '0.44'],
      ['0.34', '−0.10', '0.92'],
    ],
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
  q: [
    ['0.00', '0.90', '1.20', '0.00'],
    ['0.00', '−0.90', '0.00', '0.60'],
  ],
  k: [
    ['0.20', '0.00', '1.20', '0.00'],
    ['0.00', '−0.90', '−1.20', '0.00'],
  ],
} as const;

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
  softmaxBars?: boolean; // softmax slide: row "Je" as score -> percent bars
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
    <svg viewBox={softmaxBars ? '-50 0 1400 620' : '-50 0 1220 620'} className="w-full max-w-5xl mx-auto h-auto" role="img" aria-label="Q = X · W_Q, K = X · W_K, rồi S = Q · Kᵀ">
      <defs>
        {[0, 1, 2].map((i) => (
          <marker key={`arrS${i}`} id={`${uid}-arrS${i}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
            <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill={SA_WORD_COLORS[i].text} />
          </marker>
        ))}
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
              <text x="680" y="64" textAnchor="middle" fontSize="13" fontWeight="800" fill={SA_ROLE.k.color}>xoay</text>
            </g>
          )}
          {inQK && SA_WORDS.map((w, j) => (
            <text key={`kh${j}`} x={sCx(j)} y={ktTop - 18} textAnchor="middle" fontSize="13" fontWeight="800" fill={SA_WORD_COLORS[j].text} opacity={dimTop ? 0.2 : op(litCols.includes(j))}>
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
            <text key={`qp${m}`} x="296" y={214 + m * 34} textAnchor="end" fontSize="14.5" fill={MUTED} style={SA_NUM}>
              {`${SA_X[qi][m]} × ${SA_W.q[qj][m]} = `}
              <tspan fontWeight="800" fill={ink(qi)}>{SA_FLOW_PRODS.q[qj][m]}</tspan>
            </text>
          ))}
          <line x1="126" y1="330" x2="296" y2="330" stroke="#CBD5E1" strokeWidth="1.4" />
          <text x="296" y="352" textAnchor="end" fontSize="14.5" fill={MUTED}>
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
          <text x="1166" y={rowY(0) - 14} textAnchor="middle" fontSize="15" fontWeight="800" fill={DARK_INK}>A</text>
          {[0, 1, 2].map((i) => (
            <g key={`sm${i}`}>
              <line x1="968" y1={rowY(i) + 21} x2="1024" y2={rowY(i) + 21} stroke={SA_WORD_COLORS[i].text} strokeWidth="2.2" markerEnd={`url(#${uid}-arrS${i})`} />
              <text x="996" y={rowY(i) + 11} textAnchor="middle" fontSize="12" fontWeight="800" fill={SA_WORD_COLORS[i].text}>softmax</text>
              <SaVec x={1030} y={rowY(i)} values={SA_ATTN[i]} word={i} pitch={88} />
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
      {sub && <text x={(x1 + x2) / 2} y={rowY(1) + 44} textAnchor="middle" fontSize="12" fill={MUTED}>{sub}</text>}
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
      {arrow(594, 812, 'Self-Attention', 'Q, K, V → A → Z')}
      <text x={zX + 66} y="40" textAnchor="middle" fontSize="16" fontWeight="800" fill={DARK_INK}>Z</text>
      <rect x={zX - 10} y={rowY(0) - 10} width="148" height="182" rx="16" fill="none" stroke={DEEP_BLUE} strokeWidth="2" strokeDasharray="7 5" />
      {SA_Z.map((r, i) => (
        <SaVec key={`z${i}`} x={zX} y={rowY(i)} values={r} word={i} pitch={62} />
      ))}
      <text x={xX + 120} y="298" textAnchor="middle" fontSize="14.5" fontWeight="800" fill={DARK_INK}>mỗi từ đứng một mình</text>
      <text x={xX + 120} y="320" textAnchor="middle" fontSize="13.5" fill={MUTED}>X của "Je" chỉ phụ thuộc chữ "Je"</text>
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
    <svg viewBox="0 0 780 270" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Ví dụ tìm kiếm video: Query, Key và Value">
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
function SaDotProductQuestionSlide() {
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
const MH_R: SaRows = [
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
const MH_PE_TONE: SaTone = { fill: '#EAF1FB', stroke: '#9DB8E0', text: DEEP_BLUE };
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
function MhConcatSvg({ uid, showWo, label, zHeads, zOut }: { uid: string; showWo: boolean; label?: string; zHeads?: ReadonlyArray<readonly string[]>; zOut?: readonly string[] }) {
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

// ───────────────── Node 1.5.7: Encoder and Decoder ─────────────────
const ED_ENC_BANDS = ['Token Embedding', 'Positional Encoding', 'Self-Attention', 'Residual Connection'] as const;
const ED_DEC_BANDS = ['Word Embedding', 'Positional Encoding', 'Các khối chú ý', 'Chọn từ kế tiếp'] as const;
const ED_BAND_Y = [126, 190, 254, 318] as const;
const ED_EOS_VEC = ['0.35', '−0.42', '0.81', '0.12'] as const;
const ED_OUT_VOCAB = ['a', 'am', 'I', 'student', '<EOS>'] as const;

function EdArchSvg({
  uid,
  dec = 'none',
  hi,
  panel,
  embedStep = 1,
  noLink = false,
}: {
  uid: string;
  dec?: 'none' | 'frame' | 'start' | 'run' | 'embed';
  hi?: 'enc' | 'dec';
  panel?: 'enc-goal';
  embedStep?: 1 | 2 | 3;
  noLink?: boolean;
}) {
  const arr = `${uid}-edA`;
  const gray = '#94A3B8';
  const encOp = dec === 'embed' ? 0.22 : hi === 'dec' ? 0.4 : 1;
  const decOp = hi === 'enc' ? 0.4 : 1;
  const orange = { fill: '#FDEBD3', stroke: '#F0A04B', text: '#B45309' };
  const band = (x: number, y: number, label: string, dashed = false, strong = false) => (
    <g key={`${x}${y}`}>
      <rect x={x} y={y} width="320" height="46" rx="14" fill={strong ? '#EAF1FB' : '#FFFFFF'} stroke={dashed ? '#CBD5E1' : strong ? DEEP_BLUE : '#D5DEEA'} strokeWidth={strong ? 2.2 : 1.8} strokeDasharray={dashed ? '6 5' : undefined} />
      <text x={x + 160} y={y + 29} textAnchor="middle" fontSize="15" fontWeight="700" fill={dashed ? MUTED : DARK_INK}>{label}</text>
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
      <g opacity={encOp}>
        {SA_WORDS.map((w, i) => (
          <g key={w}>
            <rect x={58 + i * 110} y="22" width="104" height="32" rx="12" fill={SA_WORD_COLORS[i].fill} />
            <text x={110 + i * 110} y="44" textAnchor="middle" fontSize="15" fontWeight="800" fill={SA_WORD_COLORS[i].text}>{w}</text>
          </g>
        ))}
        {down(220, 58, 68, 'ea')}
        <rect x="20" y="70" width="400" height="360" rx="24" fill="#FFFBEA" stroke="#F3C6D3" strokeWidth="2.6" />
        <text x="44" y="104" fontSize="22" fontWeight="800" fill={DARK_INK}>Encoder</text>
        {ED_ENC_BANDS.map((b, i) => band(60, ED_BAND_Y[i], b))}
        {[0, 1, 2].map((i) => down(220, ED_BAND_Y[i] + 48, ED_BAND_Y[i + 1] - 2, `eb${i}`))}
        {down(220, 432, 462, 'ec')}
        <text x="100" y="494" textAnchor="end" fontSize="13.5" fontWeight="800" fill={DARK_INK}>Encoded</text>
        <text x="100" y="512" textAnchor="end" fontSize="13.5" fontWeight="800" fill={DARK_INK}>values</text>
        {MH_R.map((row, i) => (
          <SaVec key={`er${i}`} x={112} y={470 + i * 52} values={row} word={i} pitch={52} />
        ))}
      </g>

      {/* ── what the Encoder is for ── */}
      {panel === 'enc-goal' && (
        <g>
          <text x="650" y="120" textAnchor="middle" fontSize="19" fontWeight="800" fill={DEEP_BLUE}>Mục tiêu: hiểu câu đầu vào</text>
          <text x="530" y="180" fontSize="14.5" fontWeight="800" fill={DARK_INK}>Vào: chỉ biết "Je"</text>
          <SaVec x={530} y={192} values={SA_X[0]} word={0} pitch={56} />
          <text x="530" y="270" fontSize="13" fill={MUTED}>nghĩa của từ + vị trí (X)</text>
          <line x1="646" y1="290" x2="646" y2="326" stroke={gray} strokeWidth="2.4" markerEnd={`url(#${arr})`} />
          <text x="530" y="366" fontSize="14.5" fontWeight="800" fill={DARK_INK}>Ra: biết cả câu</text>
          <SaVec x={530} y={378} values={MH_R[0]} word={0} pitch={56} strong />
          <text x="530" y="456" fontSize="13" fill={MUTED}>đã trộn thông tin của "suis", "étudiant"</text>
        </g>
      )}

      {/* ── Decoder frame ── */}
      {(dec === 'frame' || dec === 'start' || dec === 'run') && (
        <g opacity={decOp}>
          {(dec === 'run' || dec === 'start') && (
            <g>
              <rect x="620" y="22" width="120" height="32" rx="12" fill={orange.fill} stroke={orange.stroke} strokeWidth="1.6" />
              <text x="680" y="44" textAnchor="middle" fontSize="15" fontWeight="800" fill={orange.text}>{'<EOS>'}</text>
            </g>
          )}
          {(dec === 'run' || dec === 'start') && down(680, 58, 68, 'da')}
          <rect x="480" y="70" width="400" height="360" rx="24" fill="#EEF6FF" stroke="#BBD3F2" strokeWidth="2.6" />
          <text x="504" y="104" fontSize="22" fontWeight="800" fill={DARK_INK}>Decoder</text>
          {ED_DEC_BANDS.map((b, i) => band(520, ED_BAND_Y[i], b, i >= 2))}
          {[0, 1, 2].map((i) => down(680, ED_BAND_Y[i] + 48, ED_BAND_Y[i + 1] - 2, `db${i}`))}
          {dec === 'run' && (
            <g>
              {down(680, 432, 462, 'dc')}
              {['I', 'am', 'a', 'student', '<EOS>'].map((t, i) => (
                <g key={`${t}${i}`}>
                  <rect x={510 + i * 74} y="470" width="66" height="34" rx="12" fill={i === 4 ? orange.fill : '#FFFFFF'} stroke={i === 4 ? orange.stroke : '#CBD5E1'} strokeWidth="1.6" />
                  <text x={543 + i * 74} y="492" textAnchor="middle" fontSize="14" fontWeight="800" fill={i === 4 ? orange.text : DARK_INK}>{t}</text>
                </g>
              ))}
              <text x="680" y="530" textAnchor="middle" fontSize="13.5" fill={MUTED}>viết từng từ một, dựa vào output của Encoder</text>
            </g>
          )}
          {/* Encoder output goes into the Decoder */}
          {!noLink && <path d="M 332 546 H 452 V 277 H 476" fill="none" stroke="#64748B" strokeWidth="2.4" strokeLinejoin="round" markerEnd={`url(#${arr})`} />}
        </g>
      )}

      {/* ── Decoder Word Embedding zoom ── */}
      {dec === 'embed' && (
        <g>
          <text x="680" y="40" textAnchor="middle" fontSize="19" fontWeight="800" fill={DEEP_BLUE}>Decoder: Word Embedding</text>
          <text x="680" y="82" textAnchor="middle" fontSize="13.5" fill={MUTED}>từ vựng đầu ra (tiếng Anh)</text>
          {ED_OUT_VOCAB.map((t, i) => {
            const cx = 552 + i * 72;
            const isEos = i === 4;
            const on = embedStep >= 2 && isEos;
            return (
              <g key={t}>
                <line x1={cx} y1="184" x2="680" y2="236" stroke={on ? orange.stroke : '#D5DEEA'} strokeWidth={on ? 2.6 : 1.6} />
                <rect x={cx - 31} y="110" width="62" height="44" rx="12" fill={on ? orange.fill : '#FFFFFF'} stroke={on ? orange.stroke : '#CBD5E1'} strokeWidth={on ? 2.4 : 1.8} />
                {embedStep >= 3 && <text x={cx} y="139" textAnchor="middle" fontSize="18" fontWeight="800" fill={isEos ? orange.text : MUTED}>{isEos ? '1' : '0'}</text>}
                <text x={cx} y="176" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={on ? orange.text : DARK_INK}>{t}</text>
              </g>
            );
          })}
          <rect x="540" y="236" width="280" height="60" rx="16" fill="#FFFFFF" stroke="#F0A04B" strokeWidth="2.4" />
          <text x="680" y="272" textAnchor="middle" fontSize="16" fontWeight="800" fill="#B45309">Linear (Embedding)</text>
          {down(680, 298, 336, 'zl')}
          <SaVec x={564} y={344} values={embedStep >= 3 ? ED_EOS_VEC : ['?', '?', '?', '?']} word={0} pitch={56} tone={orange} />
          {embedStep >= 2 && (
            <text x="680" y="420" textAnchor="middle" fontSize="14.5" fontWeight="800" fill="#B45309">{embedStep >= 3 ? '4 số biểu diễn token <EOS>' : 'token bắt đầu giải mã: <EOS> (đôi khi <SOS>)'}</text>
          )}
        </g>
      )}
    </svg>
  );
}

// ── Node 1.5.7 (part 2): one reusable unit per word, then the Decoder's first unit ──
const ED_UNIT_BANDS_ENC = ['Token Embedding', 'Positional Encoding', 'Q, K, V', 'Self-Attention', 'Residual Connection'] as const;
const ED_UNIT_BANDS_DEC = ['Word Embedding', 'Positional Encoding', 'Self-Attention', 'Residual Connection'] as const;
const ED_DEC_ORDER = ['pe', 'sa', 'qkv', 'attn', 'res'] as const;
type EdDecStage = (typeof ED_DEC_ORDER)[number];

// Unit columns: `lit` highlights one step across every column, 'all' lights everything.
function EdColsSvg({ kind, cols, lit, note, tokens: tokensIn, pos, fresh }: { kind: 'enc' | 'dec'; cols: 1 | 3; lit?: number | 'all'; note?: string; tokens?: ReadonlyArray<string>; pos?: boolean; fresh?: number }) {
  const enc = kind === 'enc';
  const bands = enc ? ED_UNIT_BANDS_ENC : ED_UNIT_BANDS_DEC;
  const tokens = tokensIn ?? (enc ? ['Je', 'suis', 'étudiant'] : ['<EOS>', '?', '?']);
  const pitch = enc ? 78 : 96;
  const y0 = 116;
  const gray = '#94A3B8';
  const frameH = y0 + (bands.length - 1) * pitch + 46 + 24 - 70;
  const colX = (c: number) => 36 + c * 262;
  const orange = { fill: '#FDEBD3', stroke: '#F0A04B', text: '#B45309' };
  return (
    <svg viewBox="0 0 900 560" className="w-full max-w-5xl mx-auto h-auto" role="img" aria-label={enc ? 'Đơn vị xử lý một từ của Encoder, nhân bản cho mọi từ' : 'Đơn vị xử lý một từ của Decoder, nhân bản cho mọi từ dịch ra'}>
      <rect x="14" y="70" width={cols === 1 ? 290 : 800} height={frameH} rx="24" fill={enc ? '#FFFBEA' : '#EEF6FF'} stroke={enc ? '#F3C6D3' : '#BBD3F2'} strokeWidth="2.6" />
      <text x="36" y="102" fontSize="20" fontWeight="800" fill={DARK_INK}>{enc ? 'Encoder' : 'Decoder'}</text>
      {Array.from({ length: cols }).map((_, c) => {
        const x = colX(c);
        const ghost = !enc && c > 0 && tokens[c] === '?';
        const isFresh = fresh === c;
        const tokFill = enc ? SA_WORD_COLORS[c].fill : ghost ? '#FFFFFF' : isFresh ? '#EAF1FB' : orange.fill;
        const tokText = enc ? SA_WORD_COLORS[c].text : ghost ? MUTED : isFresh ? DEEP_BLUE : orange.text;
        return (
          <g key={c}>
            <rect x={x + 60} y="18" width="110" height="30" rx="11" fill={tokFill} stroke={ghost ? '#CBD5E1' : 'none'} strokeDasharray={ghost ? '5 4' : undefined} />
            <text x={x + 115} y="38" textAnchor="middle" fontSize="15" fontWeight="800" fill={tokText}>{tokens[c]}</text>
            {pos && <text x={x + 115} y="64" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={MUTED}>{`vị trí ${c + 1}`}</text>}
            {bands.map((b, i) => {
              const y = y0 + i * pitch;
              const on = lit === 'all' || lit === i;
              return (
                <g key={b}>
                  <rect x={x} y={y} width="230" height="46" rx="14" fill={on ? '#EAF1FB' : '#FFFFFF'} stroke={ghost ? '#CBD5E1' : on ? DEEP_BLUE : '#D5DEEA'} strokeWidth={on ? 2.4 : 1.8} strokeDasharray={ghost ? '6 5' : undefined} />
                  <text x={x + 115} y={y + 29} textAnchor="middle" fontSize="15" fontWeight="700" fill={ghost ? MUTED : DARK_INK}>{b}</text>
                  {i < bands.length - 1 && <path d={`M ${x + 115} ${y + 48} V ${y + pitch - 3}`} stroke={gray} strokeWidth="2" strokeDasharray={ghost ? '4 4' : undefined} fill="none" />}
                </g>
              );
            })}
          </g>
        );
      })}
      {cols === 3 && <text x="846" y={y0 + ((bands.length - 1) * pitch) / 2 + 30} textAnchor="middle" fontSize="20" fontWeight="800" fill={MUTED} fontStyle="italic">etc.</text>}
      {note && <text x="450" y="544" textAnchor="middle" fontSize="15" fontWeight="800" fill={DEEP_BLUE}>{note}</text>}
    </svg>
  );
}

// Decoder: the first unit, for the single token <EOS>, flowing top → bottom
function EdDecFlowSvg({ uid, stage }: { uid: string; stage: EdDecStage }) {
  const at = (s: EdDecStage) => ED_DEC_ORDER.indexOf(stage) >= ED_DEC_ORDER.indexOf(s);
  const arr = `${uid}-edDA`;
  const gray = '#94A3B8';
  const orange = { fill: '#FDEBD3', stroke: '#F0A04B', text: '#B45309' };
  const peTone = MH_PE_TONE;
  const xTone = SA_WORD_COLORS[0];
  const lab = (y: number, t: string, sub?: string) => (
    <g>
      <text x="190" y={y + 19} textAnchor="end" fontSize="13.5" fontWeight="800" fill={DARK_INK}>{t}</text>
      {sub && <text x="190" y={y + 35} textAnchor="end" fontSize="12" fill={MUTED}>{sub}</text>}
    </g>
  );
  const down = (y1: number, y2: number, x = 320) => <line x1={x} y1={y1} x2={x} y2={y2} stroke={gray} strokeWidth="2.2" markerEnd={`url(#${arr})`} />;
  const emb = ['0.35', '−0.42', '0.81', '0.12'];
  const pe = ['0.00', '1.00', '0.00', '1.00'];
  const xv = ['0.35', '0.58', '0.81', '1.12'];
  const zp = ['1.10', '0.00', '−0.70', '0.00'];
  const rv = ['1.45', '0.58', '0.11', '1.12'];
  const qkv: Array<{ k: SaRole; v: string[] }> = [
    { k: 'q', v: ['0.6', '−0.4'] },
    { k: 'k', v: ['−0.9', '1.3'] },
    { k: 'v', v: ['1.1', '−0.7'] },
  ];
  const roleTone = (k: SaRole) => ({ fill: SA_ROLE[k].fill, stroke: SA_ROLE[k].color, text: SA_ROLE[k].color });
  const showQKV = at('qkv');
  return (
    <svg viewBox="0 0 900 600" className="w-full max-w-5xl mx-auto h-auto" role="img" aria-label="Đơn vị đầu tiên của Decoder xử lý token EOS">
      <defs>
        <marker id={arr} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
          <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill={gray} />
        </marker>
      </defs>
      <rect x="265" y="10" width="110" height="30" rx="11" fill={orange.fill} />
      <text x="320" y="30" textAnchor="middle" fontSize="15" fontWeight="800" fill={orange.text}>{'<EOS>'}</text>
      {down(42, 68)}

      {lab(70, 'Word Embedding')}
      <SaVec x={204} y={70} values={emb} word={0} pitch={56} tone={orange} />
      {at('pe') && (
        <g>
          <text x="320" y="127" textAnchor="middle" fontSize="18" fontWeight="800" fill={MUTED}>+</text>
          {lab(134, 'Positional Encoding', 'vị trí đầu tiên')}
          <SaVec x={204} y={134} values={pe} word={0} pitch={56} tone={peTone} />
          {down(178, 196)}
          {lab(198, 'Word and Position', 'Encoded values (X)')}
          <SaVec x={204} y={198} values={xv} word={0} pitch={56} tone={xTone} />
        </g>
      )}

      {at('sa') && (
        <g>
          {down(242, 266)}
          <rect x="185" y="268" width="270" height="96" rx="18" fill="#F4FBF3" stroke="#7FB27A" strokeWidth="2.4" />
          <text x="320" y="288" textAnchor="middle" fontSize="14" fontWeight="800" fill="#3E6B43">Self-Attention</text>
          {showQKV &&
            qkv.map((r, i) => (
              <g key={r.k}>
                <text x={239 + i * 82} y="307" textAnchor="middle" fontSize="13" fontWeight="800" fill={SA_ROLE[r.k].color}>{SA_ROLE[r.k].name}</text>
                <SaVec x={201 + i * 82} y={314} values={r.v} word={0} pitch={34} size={13} tone={roleTone(r.k)} />
              </g>
            ))}
        </g>
      )}

      {at('attn') && (
        <g>
          {down(366, 384)}
          {lab(386, 'Self-Attention', 'values (Z)')}
          <SaVec x={260} y={386} values={qkv[2].v} word={0} pitch={56} tone={roleTone('v')} />
        </g>
      )}

      {at('res') && (
        <g>
          {down(430, 442)}
          {lab(444, 'Z′ = Z · W_O', '2 → 4 số')}
          <SaVec x={204} y={444} values={zp} word={0} pitch={56} tone={roleTone('v')} />
          {down(488, 498)}
          <circle cx="320" cy="508" r="11" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
          <text x="320" y="514" textAnchor="middle" fontSize="17" fontWeight="800" fill="#475569">+</text>
          <path d="M 442 219 H 492 V 508 H 336" fill="none" stroke="#64748B" strokeWidth="2.2" strokeLinejoin="round" markerEnd={`url(#${arr})`} />
          <text x="505" y="370" fontSize="13" fontWeight="800" fill="#475569">Residual</text>
          <text x="505" y="386" fontSize="13" fontWeight="800" fill="#475569">Connection</text>
          {down(520, 540)}
          {lab(542, 'Residual Connection', 'values (R)')}
          <SaVec x={204} y={542} values={rv} word={0} pitch={56} strong />
        </g>
      )}

      {/* ── side notes ── */}
      {stage === 'pe' && <text x="640" y="160" textAnchor="middle" fontSize="15" fontWeight="800" fill={DEEP_BLUE}>Cộng thêm vị trí của token</text>}
      {stage === 'sa' && (
        <g>
          <text x="660" y="300" textAnchor="middle" fontSize="15" fontWeight="800" fill={DEEP_BLUE}>Mới chỉ có {'<EOS>'}, vẫn thêm</text>
          <text x="660" y="322" textAnchor="middle" fontSize="15" fontWeight="800" fill={DEEP_BLUE}>Self-Attention để sau này theo dõi</text>
          <text x="660" y="344" textAnchor="middle" fontSize="15" fontWeight="800" fill={DEEP_BLUE}>các từ liên quan trong câu đích</text>
        </g>
      )}
      {stage === 'attn' && (
        <g>
          {[
            { y: 250, t: '① Query · Key ÷ √2', v: '0.6×(−0.9) + (−0.4)×1.3 = −1.06;  ÷ 1.41 = −0.75', hi: false },
            { y: 328, t: '② softmax trên các điểm số', v: 'chỉ có 1 điểm số: softmax([−0.75]) = [1.0]', hi: true },
            { y: 406, t: '③ nhân trọng số với Value', v: 'Z = 1.0 × [1.1, −0.7] = [1.1, −0.7]', hi: false },
          ].map((r, i) => (
            <g key={r.y}>
              <rect x="486" y={r.y} width="404" height="58" rx="14" fill={r.hi ? '#EAF1FB' : '#FFFFFF'} stroke={r.hi ? DEEP_BLUE : '#C0C8D6'} strokeWidth={r.hi ? 2.4 : 1.8} />
              <text x="506" y={r.y + 24} fontSize="14.5" fontWeight="800" fill={r.hi ? DEEP_BLUE : DARK_INK}>{r.t}</text>
              <text x="506" y={r.y + 45} fontSize="13.5" fill={MUTED}>{r.v}</text>
              {i < 2 && <line x1="688" y1={r.y + 60} x2="688" y2={r.y + 76} stroke={gray} strokeWidth="2.2" markerEnd={`url(#${arr})`} />}
            </g>
          ))}
        </g>
      )}
      {stage === 'res' && (
        <g>
          <text x="700" y="300" textAnchor="middle" fontSize="13.5" fill={MUTED}>R = X + Z′ (giống Encoder)</text>
        </g>
      )}
    </svg>
  );
}


// Decoder, word by word: input row (tokens fed so far) → Decoder → one output; the output is fed back
const ED_AR_TOKENS = ['<EOS>', 'I', 'am', 'a', 'student'] as const;
const ED_AR_OUT = ['I', 'am', 'a', 'student', '<EOS>'] as const;

function EdArSvg({ uid, step, summary = false }: { uid: string; step: 0 | 1 | 2 | 3 | 4; summary?: boolean }) {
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
      <text x="134" y="292" textAnchor="middle" fontSize="13" fontWeight="800" fill={DARK_INK}>encoded values</text>
      <line x1="248" y1="260" x2="342" y2="260" stroke="#64748B" strokeWidth="2.4" markerEnd={`url(#${arr})`} />

      {/* Inputs of the Decoder */}
      <text x={x0} y="22" fontSize="13" fontWeight="800" fill={DARK_INK}>Input của Decoder</text>
      {inputs.map((t, i) => chip(t, i, i === inputs.length - 1 && step > 0))}
      <line x1={midX} y1="68" x2={midX} y2="150" stroke={gray} strokeWidth="2.2" markerEnd={`url(#${arr})`} />

      {/* Decoder */}
      <rect x="346" y="152" width="440" height="216" rx="24" fill="#EEF6FF" stroke="#BBD3F2" strokeWidth="2.6" />
      <text x="372" y="190" fontSize="22" fontWeight="800" fill={DARK_INK}>Decoder</text>
      <text x="566" y="262" textAnchor="middle" fontSize="14" fill={MUTED}>Word Embedding, Positional Encoding,</text>
      <text x="566" y="284" textAnchor="middle" fontSize="14" fill={MUTED}>các khối chú ý, chọn từ kế tiếp</text>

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
      {(step < 4 || summary) && (
        <g>
          <rect x={x0 + inputs.length * (chipW + 8)} y="30" width={chipW} height="34" rx="12" fill="#FFFFFF" stroke="#B83280" strokeWidth="1.8" strokeDasharray="5 4" />
          <text x={x0 + inputs.length * (chipW + 8) + chipW / 2} y="53" textAnchor="middle" fontSize="15" fontWeight="800" fill="#B83280">{step < 4 ? out : '…'}</text>
          <path d={`M ${outX + 56} 428 H 890 V 47 H ${x0 + inputs.length * (chipW + 8) + chipW + 10}`} fill="none" stroke="#B83280" strokeWidth="2.4" strokeDasharray="7 5" strokeLinejoin="round" markerEnd={`url(#${arrOr})`} />
          <text x="898" y="240" fontSize="13" fontWeight="800" fill="#B83280">đưa lại</text>
          <text x="898" y="258" fontSize="13" fontWeight="800" fill="#B83280">làm input</text>
        </g>
      )}
      {summary && (
        <text x="480" y="332" textAnchor="middle" fontSize="19" fontWeight="800" fill="#B83280">Auto-regressive</text>
      )}
    </svg>
  );
}


// Same layer, two independent weight sets: the Encoder's W_Q, W_K, W_V versus the Decoder's own
const ED_DEC_W: Record<SaRole, ReadonlyArray<readonly string[]>> = {
  q: [['0', '0', '1', '1'], ['1', '−1', '0', '0']],
  k: [['0', '1', '0', '−1'], ['1', '0', '1', '0']],
  v: [['0', '1', '1', '0'], ['1', '0', '0', '−1']],
};

function EdWeightsDiffSvg() {
  const roles: SaRole[] = ['q', 'k', 'v'];
  const panel = (x: number, title: string, fill: string, stroke: string, w: Record<SaRole, ReadonlyArray<readonly string[]>>) => (
    <g>
      <rect x={x} y="14" width="400" height="372" rx="24" fill={fill} stroke={stroke} strokeWidth="2.6" />
      <text x={x + 200} y="52" textAnchor="middle" fontSize="21" fontWeight="800" fill={DARK_INK}>{title}</text>
      {roles.map((r, i) => {
        const y = 78 + i * 100;
        const c = SA_ROLE[r];
        return (
          <g key={r}>
            <text x={x + 62} y={y + 44} textAnchor="middle" fontSize="18" fontWeight="800" fill={c.color}>{saSub('W', r.toUpperCase(), c.color)}</text>
            <rect x={x + 112} y={y} width="260" height="84" rx="14" fill={c.fill} />
            {w[r].map((row, ri) =>
              row.map((v, ci) => (
                <text key={`${ri}${ci}`} x={x + 112 + 36 + ci * 62} y={y + 28 + ri * 34 + 6} textAnchor="middle" fontSize="17" fontWeight="700" fill={c.color} style={SA_NUM}>{v}</text>
              )),
            )}
          </g>
        );
      })}
    </g>
  );
  return (
    <svg viewBox="0 0 900 400" className="w-full max-w-5xl mx-auto h-auto" role="img" aria-label="Bộ trọng số W_Q, W_K, W_V của Encoder và của Decoder là hai bộ khác nhau">
      {panel(20, 'Encoder', '#FFFBEA', '#F3C6D3', SA_W)}
      <text x="450" y="212" textAnchor="middle" fontSize="40" fontWeight="800" fill="#B83280">≠</text>
      {panel(480, 'Decoder', '#EEF6FF', '#BBD3F2', ED_DEC_W)}
    </svg>
  );
}

// ── Node 1.5.7 (part 3): Encoder-Decoder attention, Multi-Head, MLP, Linear + Softmax ──
const ED_X_R = ['1.45', '0.58', '0.11', '1.12'] as const;
// Weights of the Encoder-Decoder Attention block (4 → 2); Q = R × W_Q, K = X × W_K, V = X × W_V (X = Encoder output MH_R)
const ED_X_WQ: SaRows = [['0', '−1'], ['−0.5', '1'], ['−1', '1'], ['−1', '0.5']];
const ED_X_WK: SaRows = [['0', '−0.5'], ['−0.5', '−1'], ['0', '−0.5'], ['0.5', '−0.5']];
const ED_X_WV: SaRows = [['0', '1'], ['0', '−0.5'], ['−0.5', '−0.5'], ['1', '0']];
const ED_X_Q = ['−1.52', '−0.20'] as const;
const ED_X_K: SaRows = [['−0.15', '−2.82'], ['0.36', '−3.33'], ['1.16', '−1.09']];
const ED_X_V: SaRows = [['−0.58', '−0.74'], ['2.12', '2.77'], ['0.09', '1.72']];
const ED_X_SCORE = ['0.56', '0.08', '−1.09'] as const;
const ED_X_W = ['0.55', '0.34', '0.11'] as const;
const ED_X_PROD: SaRows = [['−0.32', '−0.41'], ['0.72', '0.94'], ['0.01', '0.19']];
const ED_X_Z = ['0.41', '0.72'] as const;
const ED_X_ZP = ['0.41', '0.00', '0.72', '0.00'] as const;
const ED_X_R2 = ['1.86', '0.58', '0.83', '1.12'] as const;
// Multi-head version for <EOS> (illustrative fake weights): head 1 keeps the single-head result, two more heads add their own 2 numbers
const ED_MH_Z: ReadonlyArray<readonly string[]> = [ED_X_Z, ['−0.30', '0.50'], ['0.60', '−0.20']];
const ED_MH_ZP = ['0.52', '−0.18', '0.64', '0.27'] as const;
// Encoder-side MLP for "Je": R (after attention + residual) + M = the encoded values used everywhere above (MH_R[0]); hidden values are illustrative
const ED_ENC_R = ['0.78', '1.21', '0.93', '1.34'] as const;
const ED_ENC_MLP_H = ['1.5', '0.0', '0.9', '0.0', '1.1', '0.4', '0.0', '0.7'] as const;
const ED_ENC_MLP_M = ['0.11', '−0.31', '1.43', '−0.74'] as const;
const ED_MLP_H = ['1.2', '0.0', '0.7', '0.0', '0.9', '0.3', '0.0', '0.5'] as const;
const ED_MLP_M = ['0.30', '−0.20', '0.50', '0.10'] as const;
const ED_X_R3 = ['2.16', '0.38', '1.33', '1.22'] as const;
const ED_LOGITS = ['0.5', '0.3', '3.0', '0.4', '−1.0'] as const;
const ED_PROBS: ReadonlyArray<readonly string[]> = [
  ['0.07', '0.05', '0.81', '0.06', '0.01'],
  ['0.04', '0.86', '0.04', '0.03', '0.03'],
  ['0.83', '0.04', '0.03', '0.07', '0.03'],
  ['0.04', '0.03', '0.02', '0.88', '0.03'],
  ['0.02', '0.02', '0.02', '0.03', '0.91'],
];
const ED_ORANGE: SaTone = { fill: '#FDEBD3', stroke: '#F0A04B', text: '#B45309' };
const ED_NEUTRAL: SaTone = { fill: '#F1F5F9', stroke: '#94A3B8', text: '#334155' };
const ED_VIOLET: SaTone = { fill: '#F0E9FB', stroke: '#8B6BC6', text: '#5B3F99' };
const ED_BLUE: SaTone = { fill: '#EAF1FB', stroke: DEEP_BLUE, text: DEEP_BLUE };
const edRole = (k: SaRole): SaTone => ({ fill: SA_ROLE[k].fill, stroke: SA_ROLE[k].color, text: SA_ROLE[k].color });

function EdMarker({ id, color = '#94A3B8' }: { id: string; color?: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto" overflow="visible">
      <path d="M 0 0.5 L 10 5 L 0 9.5 z" fill={color} />
    </marker>
  );
}

function EdWordChip({ x, y, i, w = 90 }: { x: number; y: number; i: number; w?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="30" rx="11" fill={SA_WORD_COLORS[i].fill} />
      <text x={x + w / 2} y={y + 20} textAnchor="middle" fontSize="14.5" fontWeight="800" fill={SA_WORD_COLORS[i].text}>{SA_WORDS[i]}</text>
    </g>
  );
}

// Encoder-Decoder (cross) attention for the token <EOS>: the slide-30 figure stays on top, the detail is a zoom panel below
function EdCrossSvg({ uid, stage }: { uid: string; stage: 'need' | 'key' | 'value' | 'query' | 'weights' | 'out' | 'res' }) {
  const a = `${uid}-edXa`;
  const gray = '#94A3B8';
  const resStage = stage === 'res';
  const zoom = stage !== 'need' && !resStage;
  const col3 = zoom;
  const q3 = stage === 'key' || stage === 'value' || stage === 'query';
  const panelH: Record<string, number> = { key: 540, value: 540, query: 540, weights: 710, out: 990 };
  const lbl = (x: number, y: number, t: string, anchor: 'start' | 'middle' | 'end' = 'start', color: string = DARK_INK) => (
    <text x={x} y={y} textAnchor={anchor} fontSize="13.5" fontWeight="800" fill={color}>{t}</text>
  );
  const vArrow = (x: number, y1: number, y2: number) => <line x1={x} y1={y1} x2={x} y2={y2} stroke={gray} strokeWidth="2.2" markerEnd={`url(#${a})`} />;
  return (
    <svg viewBox={`0 0 1120 ${zoom ? panelH[stage] + 440 : resStage ? 640 : 390}`} className={`w-full mx-auto h-auto ${zoom || resStage ? 'max-w-none' : 'max-w-5xl'}`} role="img" aria-label="Encoder-Decoder Attention: kết hợp output của Encoder với vector của Decoder">
      <defs><EdMarker id={a} /></defs>
      <g transform="translate(80,0)">
      {/* ── anchor: the slide-30 figure ── */}
      <rect x="20" y="120" width="310" height="232" rx="22" fill="#FFFBEA" stroke="#F3C6D3" strokeWidth="2.6" />
      <text x="44" y="152" fontSize="20" fontWeight="800" fill={DARK_INK}>Encoder</text>
      <text x="44" y="176" fontSize="13" fill={MUTED}>output (encoded values)</text>
      {MH_R.map((row, i) => <SaVec key={i} x={44} y={190 + i * 52} values={row} word={i} pitch={56} />)}
      <rect x="470" y="14" width="440" height={resStage ? 600 : 360} rx="24" fill="#EEF6FF" stroke="#BBD3F2" strokeWidth="2.6" />
      <text x="494" y="46" fontSize="20" fontWeight="800" fill={DARK_INK}>Decoder</text>
      <rect x="520" y="62" width="340" height="38" rx="12" fill="#FFFFFF" stroke="#D5DEEA" strokeWidth="1.8" />
      <text x="690" y="86" textAnchor="middle" fontSize="14" fontWeight="700" fill={DARK_INK}>Word Embedding + Positional Encoding</text>
      <line x1="690" y1="102" x2="690" y2="122" stroke={gray} strokeWidth="2" markerEnd={`url(#${a})`} />
      <rect x="520" y="124" width="340" height="44" rx="12" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.8" />
      <text x="690" y="145" textAnchor="middle" fontSize="14.5" fontWeight="800" fill={DARK_INK}>Self-Attention</text>
      <text x="690" y="161" textAnchor="middle" fontSize="12" fill={MUTED}>attention thứ nhất (đã xong)</text>
      <line x1="690" y1="170" x2="690" y2="196" stroke={gray} strokeWidth="2" markerEnd={`url(#${a})`} />
      <text x="574" y="228" textAnchor="end" fontSize="14" fontWeight="800" fill={DARK_INK}>R</text>
      <SaVec x={584} y={198} values={ED_X_R} word={0} pitch={56} tone={ED_ORANGE} />
      <line x1="690" y1="242" x2="690" y2="272" stroke={gray} strokeWidth="2" markerEnd={`url(#${a})`} />
      <rect x="520" y="274" width="340" height="64" rx="14" fill="#F4FBF3" stroke="#7FB27A" strokeWidth="2.8" />
      <text x="690" y="302" textAnchor="middle" fontSize="16" fontWeight="800" fill="#3E6B43">Encoder-Decoder Attention</text>
      <text x="690" y="322" textAnchor="middle" fontSize="12.5" fill={MUTED}>attention thứ hai: kết hợp với Encoder</text>
      <path d="M 334 306 H 514" fill="none" stroke="#64748B" strokeWidth="2.6" markerEnd={`url(#${a})`} />
      {resStage && (
        <g>
          <line x1="690" y1="340" x2="690" y2="364" stroke={gray} strokeWidth="2.2" markerEnd={`url(#${a})`} />
          <text x="660" y="394" textAnchor="end" fontSize="14" fontWeight="800" fill="#5B3F99">Z</text>
          <SaVec x={630} y={368} values={ED_X_Z} word={0} pitch={56} tone={ED_VIOLET} />
          <line x1="690" y1="412" x2="690" y2="436" stroke={gray} strokeWidth="2.2" markerEnd={`url(#${a})`} />
          <text x="710" y="430" fontSize="13.5" fontWeight="800" fill="#5B3F99">× W_O (2 → 4 số)</text>
          <text x="590" y="466" textAnchor="end" fontSize="14" fontWeight="800" fill="#5B3F99">Z′</text>
          <SaVec x={594} y={440} values={ED_X_ZP} word={0} pitch={46} tone={ED_VIOLET} />
          <line x1="690" y1="484" x2="690" y2="498" stroke={gray} strokeWidth="2.2" />
          <circle cx="690" cy="512" r="12" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
          <text x="690" y="518" textAnchor="middle" fontSize="18" fontWeight="800" fill="#475569">+</text>
          <path d="M 822 219 H 872 V 512 H 706" fill="none" stroke="#64748B" strokeWidth="2.2" strokeLinejoin="round" markerEnd={`url(#${a})`} />
          <text x="864" y="352" textAnchor="end" fontSize="13" fontWeight="800" fill="#475569">Residual</text>
          <text x="864" y="368" textAnchor="end" fontSize="13" fontWeight="800" fill="#475569">Connection</text>
          <line x1="690" y1="526" x2="690" y2="546" stroke={gray} strokeWidth="2.2" markerEnd={`url(#${a})`} />
          <text x="590" y="574" textAnchor="end" fontSize="14" fontWeight="800" fill={DARK_INK}>R′</text>
          <SaVec x={594} y={548} values={ED_X_R2} word={0} pitch={46} strong />
        </g>
      )}
      {stage === 'need' && <text x="424" y="294" textAnchor="middle" fontSize="22" fontWeight="800" fill="#B83280">?</text>}

      {/* ── zoom panel ── */}
      {zoom && !col3 && (
        <g>
          <path d={`M 520 338 L 36 400 M 860 338 L 924 400`} stroke="#7FB27A" strokeWidth="1.6" strokeDasharray="5 4" fill="none" />
          <rect x="20" y="400" width="920" height={stage === 'weights' ? 336 : 290} rx="20" fill="#F4FBF3" stroke="#7FB27A" strokeWidth="2" strokeDasharray="7 5" />
          <text x="40" y="430" fontSize="15" fontWeight="800" fill="#3E6B43">Bên trong Encoder-Decoder Attention</text>
        </g>
      )}

      </g>
      {col3 && (() => {
        // Three vertical columns (Query | Key | Value); each reads top → bottom: input, × W, = result. One column is added per slide.
        const col = (cx: number, kind: 'q' | 'k' | 'v', title: string, src: string, xLabel: string, xRows: ReadonlyArray<readonly string[]>, wName: string, w: SaRows, res: SaRows) => {
          const x0 = cx - 150; // X (168 wide) × W (88 wide) centred in a 360-wide column
          const q = kind === 'q';
          const resName = kind.toUpperCase();
          const rh = 46;
          const midRes = 750 + ((res.length - 1) * rh + 42) / 2;
          return (
            <g transform="translate(0,22)">
              <text x={cx} y="452" textAnchor="middle" fontSize="17" fontWeight="800" fill={SA_ROLE[kind].color}>{title}</text>
              <text x={cx} y="472" textAnchor="middle" fontSize="13" fill={MUTED}>{src}</text>
              {lbl(x0 + 84, 502, xLabel, 'middle', q ? '#B45309' : DARK_INK)}
              {xRows.map((row, i) => <SaVec key={i} x={x0} y={512 + i * rh} values={row} word={q ? 0 : i} pitch={40} size={12} tone={q ? ED_ORANGE : undefined} />)}
              <text x={x0 + 190} y="596" textAnchor="middle" fontSize="20" fontWeight="800" fill={gray}>×</text>
              {lbl(x0 + 256, 502, `${wName} (4 × 2)`, 'middle', SA_ROLE[kind].color)}
              {w.map((row, j) => <SaVec key={j} x={x0 + 212} y={512 + j * rh} values={row} word={0} pitch={40} size={12} tone={ED_NEUTRAL} />)}
              {lbl(cx + 10, 736, `${resName} (${res.length} × 2)`, 'middle', SA_ROLE[kind].color)}
              <text x={cx - 50} y={midRes + 7} textAnchor="middle" fontSize="20" fontWeight="800" fill={gray}>=</text>
              {res.map((row, i) => <SaVec key={i} x={cx - 34} y={750 + i * rh} values={row} word={q ? 0 : i} pitch={40} size={12} tone={edRole(kind)} />)}
            </g>
          );
        };
        const sep = (x: number) => <line x1={x} y1="460" x2={x} y2="930" stroke="#7FB27A" strokeWidth="1.4" strokeDasharray="5 4" />;
        return (
          <g>
            <path d="M 600 338 L 36 400 M 940 338 L 1084 400" stroke="#7FB27A" strokeWidth="1.6" strokeDasharray="5 4" fill="none" />
            <rect x="20" y="400" width="1080" height={panelH[stage]} rx="20" fill="#F4FBF3" stroke="#7FB27A" strokeWidth="2" strokeDasharray="7 5" />
            <text x="40" y="430" fontSize="15" fontWeight="800" fill="#3E6B43">Bên trong Encoder-Decoder Attention</text>
            {q3 && <g>
            {col(200, 'q', 'Query', 'lấy từ Decoder', 'R (1 × 4)', [ED_X_R], 'W_Q', ED_X_WQ, [ED_X_Q])}
            {stage !== 'query' && (
              <g>
                {sep(380)}
                {col(560, 'k', 'Key', 'lấy từ Encoder', 'X (3 × 4)', MH_R, 'W_K', ED_X_WK, ED_X_K)}
              </g>
            )}
            {stage === 'value' && (
              <g>
                {sep(740)}
                {col(920, 'v', 'Value', 'lấy từ Encoder', 'X (3 × 4)', MH_R, 'W_V', ED_X_WV, ED_X_V)}
              </g>
            )}
            </g>}
            {(stage === 'weights' || stage === 'out') && (
              <g>
                {lbl(200, 462, 'Query (1 × 2)', 'middle', SA_ROLE.q.color)}
                {lbl(560, 462, 'Key (3 × 2)', 'middle', SA_ROLE.k.color)}
                {lbl(920, 462, 'Value (3 × 2)', 'middle', SA_ROLE.v.color)}
                <SaVec x={140} y={478} values={ED_X_Q} word={0} pitch={56} tone={edRole('q')} />
                {ED_X_K.map((row, i) => <SaVec key={i} x={500} y={478 + i * 48} values={row} word={i} pitch={56} tone={edRole('k')} />)}
                {ED_X_V.map((row, i) => <SaVec key={i} x={860} y={478 + i * 48} values={row} word={i} pitch={56} tone={edRole('v')} />)}
                {/* Query and Key meet in one operation first; only then do the scores come out */}
                {vArrow(200, 524, 548)}
                <text x="220" y="542" fontSize="12.5" fontWeight="700" fill={MUTED}>chuyển vị</text>
                <text x="140" y="600" textAnchor="end" fontSize="13" fontWeight="800" fill={SA_ROLE.q.color}>Qᵀ (2 × 1)</text>
                <SaVec x={167} y={552} values={ED_X_Q} word={0} dir="col" pitch={40} tone={edRole('q')} />
                <path d="M 200 646 V 662 H 478" fill="none" stroke={gray} strokeWidth="2.2" markerEnd={`url(#${a})`} />
                {vArrow(560, 620, 638)}
                <rect x="480" y="640" width="160" height="44" rx="12" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.8" />
                <text x="560" y="660" textAnchor="middle" fontSize="14" fontWeight="800" fill={DARK_INK}>Key × Qᵀ ÷ √2</text>
                <text x="560" y="676" textAnchor="middle" fontSize="11.5" fill={MUTED}>(3 × 2)·(2 × 1) = (3 × 1)</text>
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
                <text x="560" y="857" textAnchor="middle" fontSize="14.5" fontWeight="800" fill={DARK_INK}>Softmax</text>
                <text x="560" y="874" textAnchor="middle" fontSize="12" fill={MUTED}>tổng các trọng số = 1</text>
                {vArrow(560, 886, 912)}
                {SA_WORDS.map((_, i) => (
                  <g key={i}>
                    <EdWordChip x={400} y={918 + i * 46 + 4} i={i} w={84} />
                    <rect x="485" y={918 + i * 46} width="150" height="38" rx="12" fill="#EEF6FF" />
                    <rect x="485" y={918 + i * 46} width={150 * Number(ED_X_W[i])} height="38" rx="12" fill={DEEP_BLUE} opacity="0.28" />
                    <text x="560" y={918 + i * 46 + 25} textAnchor="middle" fontSize="16" fontWeight="800" fill={DEEP_BLUE} style={SA_NUM}>{ED_X_W[i]}</text>
                  </g>
                ))}
                <text x="660" y="942" fontSize="14" fontWeight="800" fill={DEEP_BLUE}>Je được chú ý nhiều nhất</text>
                </g>
              </g>
            )}
            {stage === 'out' && (
              <g>
                {/* continues below the attention weights: weights × Value → sum = Z */}
                {vArrow(560, 1100, 1128)}
                <text x="580" y="1120" fontSize="14" fontWeight="800" fill={DARK_INK}>Nhân trọng số với Value của từng từ</text>
                <path d="M 920 620 V 1207 H 626" fill="none" stroke={gray} strokeWidth="2.2" markerEnd={`url(#${a})`} />
                {SA_WORDS.map((_, i) => (
                  <g key={i}>
                    <EdWordChip x={400} y={1136 + i * 48 + 6} i={i} w={84} />
                    <SaVec x={500} y={1136 + i * 48} values={ED_X_PROD[i]} word={i} pitch={56} />
                  </g>
                ))}
                {vArrow(560, 1282, 1310)}
                <text x="580" y="1302" fontSize="14" fontWeight="800" fill={DARK_INK}>Cộng 3 hàng</text>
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

// Compact anchor for the rest of the Decoder: Encoder feeds one row of Decoder blocks, current block(s) highlighted
function EdStrip({ uid, active }: { uid: string; active: ReadonlyArray<number> }) {
  const a = `${uid}-edSt`;
  const boxes = ['Word Embedding + Positional Encoding', 'Self-Attention + Add', 'Encoder-Decoder Attention + Add', 'MLP + Add', 'Linear', 'Softmax'];
  const maxA = Math.max(...active);
  return (
    <svg viewBox="0 0 960 150" className="w-full max-w-5xl mx-auto h-auto" role="img" aria-label="Các khối của Decoder, khối đang xét được làm nổi bật">
      <defs><EdMarker id={a} /></defs>
      <rect x="326" y="4" width="146" height="40" rx="12" fill="#FFFBEA" stroke="#F3C6D3" strokeWidth="2.2" />
      <text x="399" y="29" textAnchor="middle" fontSize="15" fontWeight="800" fill={DARK_INK}>Encoder</text>
      <line x1="399" y1="46" x2="399" y2="86" stroke="#64748B" strokeWidth="2.2" markerEnd={`url(#${a})`} />
      {boxes.map((t, i) => {
        const x = 10 + i * 158;
        const on = active.includes(i);
        const done = i < Math.min(...active);
        const cross = i === 2;
        return (
          <g key={t}>
            <rect x={x} y="88" width="146" height="54" rx="13" fill={on ? '#EAF1FB' : done ? '#F1F5F9' : '#FFFFFF'} stroke={on ? DEEP_BLUE : cross ? '#7FB27A' : '#D5DEEA'} strokeWidth={on ? 3 : 1.8} opacity={on || done || i <= maxA ? 1 : 0.55} />
            <text x={x + 73} y={i === 0 || i === 2 ? 112 : 120} textAnchor="middle" fontSize="12.5" fontWeight={on ? '800' : '700'} fill={on ? DEEP_BLUE : DARK_INK}>
              {i === 0 ? <><tspan x={x + 73} dy="0">Word Embedding</tspan><tspan x={x + 73} dy="16">+ Positional Enc.</tspan></> : i === 2 ? <><tspan x={x + 73} dy="0">Encoder-Decoder</tspan><tspan x={x + 73} dy="16">Attention + Add</tspan></> : t}
            </text>
            {i < boxes.length - 1 && <line x1={x + 148} y1="115" x2={x + 156} y2="115" stroke="#94A3B8" strokeWidth="2" markerEnd={`url(#${a})`} />}
          </g>
        );
      })}
    </svg>
  );
}

// Multi-Head in both attention blocks of the Decoder
// MLP (Feed-Forward) block, then its residual
function EdMlpSvg({ uid, stage, enc = false }: { uid: string; stage: 'what' | 'res'; enc?: boolean }) {
  const vIn = enc ? ED_ENC_R : ED_X_R2;
  const vHid = enc ? ED_ENC_MLP_H : ED_MLP_H;
  const vM = enc ? ED_ENC_MLP_M : ED_MLP_M;
  const vOut = enc ? MH_R[0] : ED_X_R3;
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
    <svg viewBox="0 0 900 560" className="w-full max-w-5xl mx-auto h-auto" role="img" aria-label="Khối MLP hai lớp Linear rồi cộng Residual Connection">
      <defs><EdMarker id={a} /></defs>
      {lab(10, enc ? 'R' : "R′", enc ? '"Je" sau attention' : 'đầu vào của MLP')}
      <SaVec x={204} y={10} values={vIn} word={0} pitch={56} />
      {down(54, 76)}
      {box(78, 'Linear (4 → 8)')}
      {down(120, 144)}
      {lab(146, 'Ẩn', 'sau hàm kích hoạt')}
      <SaVec x={156} y={146} values={vHid} word={0} pitch={40} tone={ED_NEUTRAL} />
      {down(190, 212)}
      {box(214, 'Linear (8 → 4)')}
      {down(256, 280)}
      {lab(282, 'M', 'đầu ra của MLP')}
      <SaVec x={204} y={282} values={vM} word={0} pitch={56} tone={ED_BLUE} />
      {stage === 'what' && (
        <g>
          <text x="560" y="140" fontSize="15" fontWeight="800" fill={DEEP_BLUE}>MLP (Feed-Forward)</text>
          <text x="560" y="164" fontSize="14" fill={MUTED}>hai lớp Linear, hàm kích hoạt ở giữa,</text>
          <text x="560" y="184" fontSize="14" fill={MUTED}>xử lý từng vị trí riêng lẻ</text>
        </g>
      )}
      {stage === 'res' && (
        <g>
          {down(326, 352)}
          <circle cx="320" cy="364" r="11" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
          <text x="320" y="370" textAnchor="middle" fontSize="17" fontWeight="800" fill="#475569">+</text>
          <path d="M 442 31 H 520 V 364 H 336" fill="none" stroke="#64748B" strokeWidth="2.2" strokeLinejoin="round" markerEnd={`url(#${a})`} />
          <text x="532" y="200" fontSize="13" fontWeight="800" fill="#475569">Residual</text>
          <text x="532" y="216" fontSize="13" fontWeight="800" fill="#475569">Connection</text>
          {down(378, 404)}
          {lab(406, enc ? 'Encoded' : 'R″', enc ? 'output của Encoder' : 'đầu ra của khối')}
          <SaVec x={204} y={406} values={vOut} word={0} pitch={56} strong />
        </g>
      )}
    </svg>
  );
}

// Linear to the target vocabulary → Softmax → pick the first translated word
function EdOutSvg({ uid, stage }: { uid: string; stage: 'linear' | 'softmax' | 'pick' }) {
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
    <svg viewBox="0 0 900 590" className="w-full max-w-5xl mx-auto h-auto" role="img" aria-label="Linear ra 5 số, softmax thành xác suất, chọn từ có xác suất cao nhất">
      <defs><EdMarker id={a} /></defs>
      {lab(10, "R″", 'đầu ra của Decoder')}
      <SaVec x={204} y={10} values={ED_X_R3} word={0} pitch={56} />
      {down(54, 76)}
      {box(78, `Linear (4 → ${toks.length})`)}
      <text x="460" y="104" fontSize="13" fill={MUTED}>mỗi đầu ra ứng một từ trong từ vựng tiếng Anh</text>
      {down(120, 144)}
      {lab(146, 'Điểm số', 'logits')}
      <SaVec x={x0} y={146} values={ED_LOGITS} word={0} pitch={70} tone={ED_NEUTRAL} />
      {tokRow(208)}
      {stage !== 'linear' && (
        <g>
          {down(218, 244)}
          <rect x="200" y="246" width="240" height="40" rx="13" fill="#FFFFFF" stroke="#B83280" strokeWidth="2.2" />
          <text x="320" y="272" textAnchor="middle" fontSize="15" fontWeight="800" fill="#B83280">Softmax</text>
          {down(288, 312)}
          {lab(314, 'Xác suất', 'cộng lại bằng 1')}
          <SaVec x={x0} y={314} values={ED_PROBS[0]} word={0} pitch={70} tone={ED_BLUE} focus={stage === 'pick' ? [2] : undefined} />
          {tokRow(376)}
        </g>
      )}
      {stage === 'pick' && (
        <g>
          <line x1={cell(2)} y1="386" x2={cell(2)} y2="430" stroke={DEEP_BLUE} strokeWidth="2.6" markerEnd={`url(#${a})`} />
          <rect x={cell(2) - 56} y="432" width="112" height="44" rx="14" fill="#EAF1FB" stroke={DEEP_BLUE} strokeWidth="2.6" />
          <text x={cell(2)} y="461" textAnchor="middle" fontSize="19" fontWeight="800" fill={DEEP_BLUE}>"I"</text>
          <text x={cell(2) + 76} y="460" fontSize="14.5" fontWeight="800" fill={DEEP_BLUE}>xác suất cao nhất: từ dịch đầu tiên</text>
        </g>
      )}
    </svg>
  );
}

// Probability tables of all five steps: each step picks the highest-probability word
function EdStepsSvg() {
  const inputs = ['<EOS>', '<EOS> I', '<EOS> I am', '<EOS> I am a', '<EOS> I am a student'];
  const colX = (i: number) => 330 + i * 86;
  return (
    <svg viewBox="0 0 960 440" className="w-full max-w-5xl mx-auto h-auto" role="img" aria-label="Xác suất từng từ ở mỗi bước dịch, chọn từ có xác suất cao nhất">
      <text x="24" y="34" fontSize="13.5" fontWeight="800" fill={DARK_INK}>Input của Decoder</text>
      {ED_OUT_VOCAB.map((t, i) => (
        <text key={t} x={colX(i) + 38} y="34" textAnchor="middle" fontSize="14" fontWeight="800" fill={MUTED}>{t}</text>
      ))}
      <text x="856" y="34" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={DEEP_BLUE}>Chọn</text>
      {ED_PROBS.map((row, r) => {
        const y = 52 + r * 76;
        const best = row.indexOf(row.reduce((m, v) => (Number(v) > Number(m) ? v : m), '0'));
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
  const dec = ['Word Embedding', 'Positional Encoding', 'Multi-Head Self-Attention', 'Add (Residual)', 'Encoder-Decoder Attention', 'Add (Residual)', 'MLP', 'Add (Residual)', 'Linear', 'Softmax'];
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
      <text x="330" y={y0 + 12 + 5 * pitch + 58} fontSize="13" fontWeight="800" fill="#475569">encoded values</text>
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

type EdSlideId =
  | 'ed-enc-mlp-what'
  | 'ed-enc-mlp-res'
  | 'ed-encoder-intro'
  | 'ed-encoder-goal'
  | 'ed-decoder-intro'
  | 'ed-dec-link'
  | 'ed-dec-input'
  | 'ed-decoder-goal'
  | 'ed-ar-first'
  | 'ed-ar-second'
  | 'ed-ar-third'
  | 'ed-ar-fourth'
  | 'ed-ar-end'
  | 'ed-ar-summary'
  | 'ed-dec-embed'
  | 'ed-dec-onehot'
  | 'ed-unit-one'
  | 'ed-unit-copies'
  | 'ed-par-emb'
  | 'ed-par-pe'
  | 'ed-par-qkv'
  | 'ed-par-sa'
  | 'ed-par-res'
  | 'ed-par-gpu'
  | 'ed-dec-unit'
  | 'ed-dec-same-diff'
  | 'ed-dec-next-input'
  | 'ed-dec-pe'
  | 'ed-dec-sa'
  | 'ed-dec-qkv'
  | 'ed-dec-attn'
  | 'ed-dec-diff'
  | 'ed-dec-res'
  | 'ed-x-need'
  | 'ed-x-key'
  | 'ed-x-value'
  | 'ed-x-query'
  | 'ed-x-weights'
  | 'ed-x-out'
  | 'ed-x-res'
  | 'ed-x-multihead'
  | 'ed-mlp-what'
  | 'ed-mlp-res'
  | 'ed-out-linear'
  | 'ed-out-softmax'
  | 'ed-out-pick'
  | 'ed-out-next'
  | 'ed-summary';

function EdStepSlide({ id, uid }: { id: EdSlideId; uid: string }) {
  switch (id) {
    case 'ed-enc-mlp-what':
      return <SaSlide lead={<>Trước khi gọi tên Encoder, còn một khối cuối ta chưa vẽ: <B>MLP</B> (Feed-Forward). Mỗi từ, ví dụ "Je", sau attention và Residual Connection được đưa qua hai lớp Linear với hàm kích hoạt ở giữa, xử lý riêng từng vị trí.</>}><EdMlpSvg uid={uid} stage="what" enc /></SaSlide>;
    case 'ed-enc-mlp-res':
      return <SaSlide lead={<>Đầu ra của MLP lại được cộng <B>Residual Connection</B> với đầu vào của nó. Kết quả chính là <B>output của Encoder</B> (các encoded values) mà Decoder sẽ dùng.</>}><EdMlpSvg uid={uid} stage="res" enc /></SaSlide>;
    case 'ed-encoder-intro':
      return <SaSlide lead={<>Phần ta vừa học, từ Token Embedding đến MLP và Residual Connection, gọi chung là <B>Encoder</B>.</>}><EdArchSvg uid={uid} /></SaSlide>;
    case 'ed-encoder-goal':
      return <SaSlide lead={<>Mục tiêu của Encoder là <B>hiểu câu đầu vào</B>: biến mỗi từ thành một vector đã mang ngữ cảnh của cả câu.</>}><EdArchSvg uid={uid} panel="enc-goal" /></SaSlide>;
    case 'ed-decoder-intro':
      return <SaSlide lead={<>Phần thứ hai của Transformer là <B>Decoder</B>, có nhiệm vụ <B>dịch</B> ra câu đích.</>}><EdArchSvg uid={uid} dec="frame" hi="dec" noLink /></SaSlide>;
    case 'ed-dec-link':
      return <SaSlide lead={<>Để làm được điều này, Decoder <B>bắt buộc phải nhận thông tin từ Encoder</B>.</>}><EdArchSvg uid={uid} dec="frame" /></SaSlide>;
    case 'ed-dec-input':
      return <SaSlide lead={<>Ngoài ra, Decoder cần một <B>token đầu vào</B> để bắt đầu giải mã, thường là <B>{'<EOS>'}</B>, hoặc có thể thay thế bằng <B>{'<SOS>'}</B> (Start of Sentence).</>}><EdArchSvg uid={uid} dec="start" /></SaSlide>;
    case 'ed-decoder-goal':
      return <SaSlide lead={<>Từ token đầu vào và thông tin của Encoder, mục tiêu của Decoder là <B>viết ra câu đích</B> ("I am a student") từng từ một.</>}><EdArchSvg uid={uid} dec="run" /></SaSlide>;
    case 'ed-ar-first':
      return <SaSlide lead={<>Đầu tiên, Decoder nhận <B>{'<EOS>'}</B> cùng thông tin từ Encoder, và dịch ra từ đầu tiên: <B>"I"</B>.</>}><EdArSvg uid={uid} step={0} /></SaSlide>;
    case 'ed-ar-second':
      return <SaSlide lead={<>Để dịch từ tiếp theo, ta bắt buộc phải <B>đưa lại từ vừa dịch ra</B> ("I") vào input của Decoder, cùng với {'<EOS>'} trước đó, để nhận về từ kế tiếp: <B>"am"</B>.</>}><EdArSvg uid={uid} step={1} /></SaSlide>;
    case 'ed-ar-third':
      return <SaSlide lead={<>Lại đưa "am" vào input. Lần này Decoder nhìn lại toàn bộ {'<EOS>'}, "I", "am" và dịch ra <B>"a"</B>.</>}><EdArSvg uid={uid} step={2} /></SaSlide>;
    case 'ed-ar-fourth':
      return <SaSlide lead={<>Đưa "a" vào input, Decoder dịch ra từ <B>"student"</B>.</>}><EdArSvg uid={uid} step={3} /></SaSlide>;
    case 'ed-ar-end':
      return <SaSlide lead={<>Đưa "student" vào input, Decoder dịch ra <B>{'<EOS>'}</B>. Khi gặp {'<EOS>'}, quá trình dịch kết thúc.</>}><EdArSvg uid={uid} step={4} /></SaSlide>;
    case 'ed-ar-summary':
      return <SaSlide lead={<>Cách làm này gọi là <B>Auto-regressive</B>: mỗi từ vừa sinh ra được đưa lại làm input để <B>dự đoán từ kế tiếp</B> (next-token prediction).</>}><EdArSvg uid={uid} step={4} summary /></SaSlide>;
    case 'ed-dec-embed':
      return <SaSlide lead={<>Quay lại bước đầu tiên: token đầu vào của Decoder đi qua <B>Word Embedding</B>, nhưng lần này cho bộ từ vựng của <B>ngôn ngữ đích</B> (tiếng Anh).</>}><EdArchSvg uid={uid} dec="embed" embedStep={1} /></SaSlide>;
    case 'ed-dec-onehot':
      return <SaSlide lead={<>Nhập <B>1</B> cho {'<EOS>'} và <B>0</B> cho mọi từ còn lại, ta được 4 số biểu diễn token {'<EOS>'}.</>}><EdArchSvg uid={uid} dec="embed" embedStep={3} /></SaSlide>;
    case 'ed-unit-one':
      return <SaSlide lead={<>Một ý quan trọng ở phần trước: ta tạo <B>một đơn vị duy nhất</B> để xử lý một từ đầu vào.</>}><EdColsSvg kind="enc" cols={1} /></SaSlide>;
    case 'ed-unit-copies':
      return <SaSlide lead={<>Nếu có thêm từ, ta chỉ cần <B>tạo thêm bản sao</B> của cùng đơn vị đó.</>}><EdColsSvg kind="enc" cols={3} /></SaSlide>;
    case 'ed-par-emb':
      return <SaSlide lead={<>Nhờ vậy Transformer tính cho mọi từ <B>cùng một lúc</B>. Ví dụ, Token Embedding của các từ được tính song song trên nhiều bộ xử lý.</>}><EdColsSvg kind="enc" cols={3} lit={0} /></SaSlide>;
    case 'ed-par-pe':
      return <SaSlide lead={<>...rồi cộng <B>Positional Encoding</B> cho tất cả các từ cùng lúc...</>}><EdColsSvg kind="enc" cols={3} lit={1} /></SaSlide>;
    case 'ed-par-qkv':
      return <SaSlide lead={<>...rồi tính <B>Query, Key và Value</B> của tất cả các từ cùng lúc...</>}><EdColsSvg kind="enc" cols={3} lit={2} /></SaSlide>;
    case 'ed-par-sa':
      return <SaSlide lead={<>...khi xong, tính các giá trị <B>Self-Attention</B> cùng lúc...</>}><EdColsSvg kind="enc" cols={3} lit={3} /></SaSlide>;
    case 'ed-par-res':
      return <SaSlide lead={<>...và cuối cùng là các <B>Residual Connection</B> cùng lúc.</>}><EdColsSvg kind="enc" cols={3} lit={4} /></SaSlide>;
    case 'ed-par-gpu':
      return <SaSlide lead={<>Tính mọi thứ cùng lúc thay vì lần lượt từng từ nghĩa là ta xử lý nhiều từ khá nhanh trên chip có nhiều nhân tính toán như <B>GPU</B>, hoặc trên nhiều chip trên cloud.</>}><EdColsSvg kind="enc" cols={3} lit="all" /></SaSlide>;
    case 'ed-dec-unit':
      return <SaSlide lead={<>Tương tự, khi giải mã và dịch, ta cũng muốn <B>một đơn vị duy nhất</B> sao chép cho mỗi từ dịch ra, với cùng lý do: tính toán nhanh.</>}><EdColsSvg kind="dec" cols={3} /></SaSlide>;
    case 'ed-dec-same-diff':
      return <SaSlide lead={<>Giống như Encoder, các bản sao <B>dùng lại cùng một bộ trọng số</B> và mỗi bản sao nhận một token đầu vào khác nhau, ở một vị trí khác nhau. Điểm khác: ở Encoder cả câu gốc đã có sẵn, còn ở Decoder token đầu vào của bản sao sau <B>chưa biết</B>, phải chờ bản sao trước dịch ra. Vì vậy khi dịch, Decoder phải làm <B>lần lượt từng từ</B>, không thể tính song song như Encoder.</>}><EdColsSvg kind="dec" cols={3} pos note="Giống Encoder: cùng trọng số, khác token, khác vị trí · Khác: token sau chưa biết (?) nên làm lần lượt" /></SaSlide>;
    case 'ed-dec-next-input':
      return <SaSlide lead={<>Ví dụ, bản sao thứ hai phải <B>chờ</B> bản sao thứ nhất dịch ra "I", rồi mới nhận <B>"I"</B> làm token đầu vào của mình.</>}><EdColsSvg kind="dec" cols={3} pos fresh={1} tokens={['<EOS>', 'I', '?']} note={'Token đầu vào của lượt sau = từ vừa dịch ra ở lượt trước'} /></SaSlide>;
    case 'ed-dec-pe':
      return <SaSlide lead={<>Với {'<EOS>'}, ta cộng <B>Positional Encoding</B> của vị trí đầu tiên vào Word Embedding để ra vector X.</>}><EdDecFlowSvg uid={uid} stage="pe" /></SaSlide>;
    case 'ed-dec-sa':
      return <SaSlide lead={<>Dù mới xử lý {'<EOS>'}, ta vẫn thêm lớp <B>Self-Attention</B> để về sau theo dõi được các từ liên quan trong câu đích.</>}><EdDecFlowSvg uid={uid} stage="sa" /></SaSlide>;
    case 'ed-dec-qkv':
      return <SaSlide lead={<>Từ X của {'<EOS>'}, ta tính <B>Query, Key và Value</B> giống như trước.</>}><EdDecFlowSvg uid={uid} stage="qkv" /></SaSlide>;
    case 'ed-dec-attn':
      return <SaSlide lead={<>Attention luôn tính theo thứ tự: điểm số Query · Key, rồi qua <B>softmax</B> ra trọng số, rồi mới nhân với <B>Value</B>. Chỉ có một token nên softmax ra <B>1.0</B>, và Z chính là Value của {'<EOS>'}.</>}><EdDecFlowSvg uid={uid} stage="attn" /></SaSlide>;
    case 'ed-dec-diff':
      return <SaSlide lead={<><B>Lưu ý:</B> bộ trọng số tạo Query, Key, Value của Decoder <B>khác</B> bộ trọng số của Encoder.</>}><EdWeightsDiffSvg /></SaSlide>;
    case 'ed-dec-res':
      return <SaSlide lead={<>Cuối cùng cộng <B>Residual Connection</B>, giống như trước.</>}><EdDecFlowSvg uid={uid} stage="res" /></SaSlide>;
    case 'ed-x-need':
      return <SaSlide lead={<>Decoder đã qua attention thứ nhất (<B>Self-Attention</B>) và có vector R của {'<EOS>'}, nhưng vẫn chưa nhìn thấy câu gốc. Đây là lúc chúng ta cần thêm attention thứ hai, <B>Encoder-Decoder Attention</B>, để kết hợp nó với output của Encoder.</>}><EdCrossSvg uid={uid} stage="need" /></SaSlide>;
    case 'ed-x-key':
      return <SaSlide lead={<>Key thì lấy từ <B>Encoder</B>: output của Encoder (X) nhân với ma trận trọng số <B>W_K</B>, ta được một Key cho mỗi từ gốc.</>}><EdCrossSvg uid={uid} stage="key" /></SaSlide>;
    case 'ed-x-value':
      return <SaSlide lead={<><B>Value</B> cũng lấy từ output của <B>Encoder</B> (cùng X), nhưng nhân với một bộ trọng số khác là <B>W_V</B>.</>}><EdCrossSvg uid={uid} stage="value" /></SaSlide>;
    case 'ed-x-query':
      return <SaSlide lead={<>Đầu tiên là <B>Query</B>, lấy từ <B>Decoder</B>: vector R của {'<EOS>'} nhân với ma trận trọng số <B>W_Q</B>.</>}><EdCrossSvg uid={uid} stage="query" /></SaSlide>;
    case 'ed-x-weights':
      return <SaSlide lead={<>Query của {'<EOS>'} so với Key của từng từ gốc (tích vô hướng, chia √2) ra điểm số, rồi qua <B>softmax</B> thành trọng số (Value chờ ở bên phải để bước sau dùng): ta biết khi dịch từ này nên chú ý từ gốc nào. Ở đây là "Je" nhiều nhất.</>}><EdCrossSvg uid={uid} stage="weights" /></SaSlide>;
    case 'ed-x-out':
      return <SaSlide lead={<>Nhân trọng số với <B>Value</B> của từng từ gốc rồi cộng lại, ta được giá trị Encoder-Decoder Attention <B>Z</B> của {'<EOS>'}.</>}><EdCrossSvg uid={uid} stage="out" /></SaSlide>;
    case 'ed-x-res':
      return <SaSlide lead={<>Giống như trước, ta nhân <B>W_O</B> để đưa Z về 4 số rồi cộng <B>Residual Connection</B>.</>}><EdCrossSvg uid={uid} stage="res" /></SaSlide>;
    case 'ed-x-multihead':
      return <SaSlide lead={<>Giống Encoder, các khối attention của Decoder (cả Self-Attention lẫn Encoder-Decoder Attention) đều là <B>Multi-Head</B>: mỗi head cho 2 số, ghép lại thành 6 số rồi nhân W_O ra 4 số, cùng cỡ với R.</>}><EdStrip uid={uid} active={[1, 2]} /><MhConcatSvg uid={uid} showWo label={'Của token <EOS>'} zHeads={ED_MH_Z} zOut={ED_MH_ZP} /></SaSlide>;
    case 'ed-mlp-what':
      return <SaSlide lead={<>Tiếp theo là khối <B>MLP</B> (Feed-Forward), giống như ở Encoder: hai lớp Linear với hàm kích hoạt ở giữa, xử lý riêng từng vị trí, với bộ trọng số riêng của Decoder.</>}><EdStrip uid={uid} active={[3]} /><EdMlpSvg uid={uid} stage="what" /></SaSlide>;
    case 'ed-mlp-res':
      return <SaSlide lead={<>Đầu ra của MLP lại được cộng <B>Residual Connection</B> với đầu vào của nó.</>}><EdStrip uid={uid} active={[3]} /><EdMlpSvg uid={uid} stage="res" /></SaSlide>;
    case 'ed-out-linear':
      return <SaSlide lead={<>Vector cuối cùng của Decoder qua một lớp <B>Linear</B> có 5 đầu ra, mỗi đầu ra ứng với một từ trong bộ từ vựng tiếng Anh.</>}><EdStrip uid={uid} active={[4]} /><EdOutSvg uid={uid} stage="linear" /></SaSlide>;
    case 'ed-out-softmax':
      return <SaSlide lead={<>Qua <B>Softmax</B>, 5 điểm số này thành các xác suất cộng lại bằng 1.</>}><EdStrip uid={uid} active={[5]} /><EdOutSvg uid={uid} stage="softmax" /></SaSlide>;
    case 'ed-out-pick':
      return <SaSlide lead={<>Từ có xác suất cao nhất là từ dịch đầu tiên: <B>"I"</B>.</>}><EdStrip uid={uid} active={[5]} /><EdOutSvg uid={uid} stage="pick" /></SaSlide>;
    case 'ed-out-next':
      return <SaSlide lead={<>Với các từ sau, ta lặp lại: đưa từ vừa chọn vào input, Decoder chạy lại toàn bộ rồi chọn từ có xác suất cao nhất, cho đến khi chọn được <B>{'<EOS>'}</B>.</>}><EdStrip uid={uid} active={[0, 1, 2, 3, 4, 5]} /><EdStepsSvg /></SaSlide>;
    case 'ed-summary':
      return <SaSlide lead={<>Tóm lại: <B>Encoder</B> hiểu câu gốc; <B>Decoder</B> nhận các từ đã dịch cùng thông tin của Encoder, chọn từ kế tiếp và lặp lại cho đến <B>{'<EOS>'}</B>.</>}><EdFullSvg uid={uid} /></SaSlide>;
  }
}

type MhSlideId =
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

function MhStepSlide({ id, uid }: { id: MhSlideId; uid: string }) {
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

type SaSlideId =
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
  | 'sa-qk-focus-k'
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

function SaStepSlide({ id, uid }: { id: SaSlideId; uid: string }) {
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
        <SaSlide lead={<>Hàng "Je" đã đủ ba điểm — và điểm cao nhất lại là với <B>chính nó</B>.</>}>
          <SaGrid spec={SA_GRID.xx} filled={3} mark={[[0, 0]]} />
        </SaSlide>
      );
    case 'sa-matrix-full':
      return (
        <SaSlide lead={<>Làm như vậy cho mọi từ, ta được cả <B>ma trận điểm S</B>. Dừng lại một chút: ma trận này <strong style={{ color: SA_PROBLEM }}>có 2 vấn đề</strong>.</>}>
          <SaGrid spec={SA_GRID.xx} filled={9} formula />
        </SaSlide>
      );
    case 'sa-problem-diag':
      return (
        <SaSlide lead={<>Vấn đề 1: <B>đường chéo luôn lớn nhất</B>. Từ nào cũng giống chính nó nhất.</>}>
          <SaGrid spec={SA_GRID.xx} filled={9} mark={[[0, 0], [1, 1], [2, 2]]} note="đường chéo lớn nhất" formula />
        </SaSlide>
      );
    case 'sa-problem-sym':
      return (
        <SaSlide lead={<>Vấn đề 2: ma trận <B>đối xứng</B>. "Je" so với "suis" bằng đúng "suis" so với "Je".</>}>
          <SaGrid spec={SA_GRID.xx} filled={9} mark={[[0, 1], [1, 0]]} note="1.34 = 1.34" formula />
        </SaSlide>
      );
    case 'sa-self-skip':
      return (
        <SaSlide lead={<>Một từ <B>không cần tự chú ý vào chính nó</B> để có thêm thông tin — nó vốn đã mang thông tin của mình. Cái còn thiếu nằm ở <B>các từ khác</B>.</>}>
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
        <SaSlide lead={<>Để thực hiện điều đó, mỗi ma trận <B>X</B> ta nhân với một <B>lớp Linear</B> (một ma trận trọng số).</>}>
          <SaQKFlow uid={uid} stage="lin" formula="S = ?" />
        </SaSlide>
      );
    case 'sa-qk-focus-q':
      return (
        <SaSlide lead={<>Để ý rằng ta đang muốn biết <B>mỗi từ chú ý đến những từ nào</B>.</>}>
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
    case 'sa-qk-focus-k':
      return (
        <SaSlide lead={<>Còn ma trận <B>K</B> (xoay thành Kᵀ): mỗi cột là các <B>đặc trưng</B> của một từ.</>}>
          <SaQKFlow uid={uid} stage="qk" filled={9} values={SA_ATTN} focus="k" formula="" />
        </SaSlide>
      );
    case 'sa-qk-db':
      return (
        <SaSlide lead={<>Giống một <B>database</B>: mỗi mục có các đặc trưng để so với từ khóa, rồi trả về <B>mức độ khớp</B>.</>}>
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
        <SaSlide lead={<>Lớp Linear thứ nhất là ma trận trọng số <B>W<sub>Q</sub></B> (học được khi huấn luyện): <B>X · W<sub>Q</sub> = Q</B>.</>}>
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
        <SaSlide lead={<>Lớp Linear thứ hai là một ma trận <B>khác</B>, <B>W<sub>K</sub></B>. Cũng nhân như vậy: <B>X · W<sub>K</sub> = K</B>.</>}>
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
        <SaSlide lead={<>Làm tương tự cho "suis" và "étudiant" với <B>cùng W<sub>K</sub></B>: ta ra được <B>ma trận K</B>. Giờ hai phía không còn giống nhau.</>}>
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
        <SaSlide lead={<>Giờ "Je" giống <B>"étudiant"</B> nhất, không còn là chính nó — đường chéo hết bắt buộc lớn nhất.</>}>
          <SaQKFlow uid={uid} stage="qk" filled={3} mark={[[0, 2]]} />
        </SaSlide>
      );
    case 'sa-qk-matrix':
      return (
        <SaSlide lead={<>Làm cho mọi từ: ma trận mới <B>không còn đối xứng</B>. Cả hai điều ta cần đều đạt.</>}>
          <SaQKFlow uid={uid} stage="qk" filled={9} mark={[[0, 2], [2, 0]]} note="4.67 ≠ −4.66" />
        </SaSlide>
      );
    case 'sa-qk-scale':
      return (
        <SaSlide lead={<>Chia mọi điểm cho <B>√dₖ</B> (ở đây dₖ = 2) để các số không quá lớn.</>}>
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
        <SaSlide lead={<>Đến đây ta đã tìm ra <B>ma trận trọng số Attention</B>: mỗi hàng cho biết một từ chú ý vào các từ khác bao nhiêu phần trăm.</>}>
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
    case 'sa-value-idea':
      return (
        <SaSlide lead={<>Còn thiếu một thứ: <B>nội dung</B> mỗi từ đem góp vào — gọi là <B>Value</B>, giống nội dung của video.</>}>
          <SaSearchClean uid={uid} showValue />
        </SaSlide>
      );
    case 'sa-value-net':
      return (
        <SaSlide lead={<>Value cũng làm y hệt, với ma trận trọng số thứ ba: <B>W<sub>V</sub></B>.</>}>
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
        <SaSlide lead={<>Trộn Value theo % chú ý: <B>A</B> nhân <B>V</B> ra <B>Z</B>: mỗi hàng của A nhân với từng cột của V.</>}>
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
        <SaSlide lead={<>Số thứ hai: <B>z₁ = [0.69, 1.16]</B> — biểu diễn mới của "Je", đã mang ngữ cảnh cả câu.</>}>
          <SaVZFlow zFilled={2} pair={[0, 1]} sum />
        </SaSlide>
      );
    case 'sa-z-all':
      return (
        <SaSlide lead={<>Làm y hệt cho "suis" và "étudiant" — vẫn <B>cùng W<sub>Q</sub>, W<sub>K</sub>, W<sub>V</sub></B>. Z là đầu ra của Self-Attention.</>}>
          <SaVZFlow zFilled={6} />
        </SaSlide>
      );
    case 'sa-formula':
      return (
        <SaSlide lead={<>Cả quá trình gói trong <B>một công thức</B>:</>}>
          <div className="text-center text-lg sm:text-xl text-[#030509]">
            <InlineMath formula="Z = \text{softmax}\left(\frac{Q K^\top}{\sqrt{d_k}}\right) V" />
          </div>
          <SaShapes uid={uid} />
        </SaSlide>
      );
    case 'sa-compare':
      return (
        <SaSlide lead={<>Mỗi từ vẫn là một vector, nhưng <B>X</B> chỉ mô tả riêng từ đó, còn <B>Z</B> đã mang ngữ cảnh cả câu. Cùng một từ ở hai câu khác nhau có X giống hệt, nhưng Z khác nhau.</>}>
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
        <SaSlide lead={<>Tóm lại, mỗi từ có <B>ba vai trò</B>:</>}>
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

export function TransformerVisual({ slide, assetPath }: { slide: TransformerSlide; assetPath?: string }) {
  const uid = useId().replaceAll(':', '');
  switch (slide) {
    case 'intro-prose':
      return <IntroProseSlide assetPath={assetPath} />;
    case 'rnn-overview':
      return <RnnOverviewSlide uid={uid} />;
    case 'rnn-seq2seq':
      return <RnnSeq2SeqSlide uid={uid} />;
    case 'rnn-sharing-weights':
      return <RnnSharingWeightsSlide uid={uid} />;
    case 'rnn-feedback-loops':
      return <RnnFeedbackLoopsSlide uid={uid} />;
    case 'rnn-tradeoff':
      return <RnnTradeoffSlide />;
    case 'rnn-long-range':
      return <RnnLongRangeSlide uid={uid} />;
    case 'rnn-parallelization':
      return <RnnParallelizationSlide uid={uid} />;
    case 'rnn-to-transformer':
      return <RnnToTransformerBridgeSlide uid={uid} />;
    case 'machine-translation-intro':
      return <MachineTranslationIntroSlide uid={uid} />;
    case 'emb-text-to-numbers':
      return <EmbTextToNumbersSlide uid={uid} />;
    case 'emb-intro-word-embedding':
      return <EmbIntroWordEmbeddingSlide uid={uid} />;
    case 'emb-simple-nn-idea':
      return <EmbSimpleNnIdeaSlide />;
    case 'emb-vocabulary':
      return <EmbVocabularySlide uid={uid} />;
    case 'emb-token-concept':
      return <EmbTokenConceptSlide />;
    case 'emb-token-levels':
      return <EmbTokenLevelsSlide />;
    case 'emb-block-breakdown':
      return <EmbBlockBreakdownSlide uid={uid} />;
    case 'emb-token-id-step':
      return <EmbTokenIdStepSlide uid={uid} />;
    case 'emb-token-id-limit':
      return <EmbTokenIdLimitSlide uid={uid} />;
    case 'emb-token-vector-step':
      return <EmbTokenVectorStepSlide uid={uid} />;
    case 'emb-token-parallel':
      return <EmbTokenParallelSlide uid={uid} />;
    case 'emb-trained-jointly':
      return <EmbTrainedJointlySlide uid={uid} />;
    case 'emb-onehot-explain':
      return <EmbOneHotExplainSlide uid={uid} />;
    case 'emb-order-problem':
      return <EmbOrderProblemSlide uid={uid} />;
    case 'emb-positional-need':
      return <EmbPositionalNeedSlide uid={uid} />;
    case 'emb-node-wrapup':
      return <EmbNodeWrapupSlide uid={uid} />;
    case 'tok-emb-simple-nn':
      return <TokEmbSimpleNnSlide uid={uid} />;
    case 'tok-emb-learn-e-bridge':
      return <TokEmbLearnEBridgeSlide uid={uid} />;
    case 'tok-emb-map-rows':
      return <TokEmbMatrixToNnSlide uid={uid} focus="rows" />;
    case 'tok-emb-map-weights':
      return <TokEmbMatrixToNnSlide uid={uid} focus="weights" />;
    case 'tok-emb-map-cols':
      return <TokEmbMatrixToNnSlide uid={uid} focus="cols" />;
    case 'tok-emb-vocab-scale':
      return <TokEmbVocabScaleSlide uid={uid} />;
    case 'tok-emb-forward-pass':
      return <TokEmbForwardPassSlide uid={uid} />;
    case 'tok-emb-choose-dim':
      return <TokEmbChooseDimSlide uid={uid} />;
    case 'tok-emb-dim-scale':
      return <TokEmbDimScaleSlide uid={uid} />;
    case 'tok-emb-neuron-purpose':
      return <TokEmbNeuronPurposeSlide uid={uid} />;
    case 'tok-emb-init-activation':
      return <TokEmbInitActivationSlide uid={uid} />;
    case 'tok-emb-linear-output':
      return <TokEmbLinearOutputSlide uid={uid} />;
    case 'tok-emb-je-representation':
      return <TokEmbJeRepresentationSlide uid={uid} />;
    case 'tok-emb-etudiant-input':
      return <TokEmbEtudiantInputSlide uid={uid} />;
    case 'tok-emb-etudiant-linear':
      return <TokEmbEtudiantLinearSlide uid={uid} />;
    case 'tok-emb-etudiant-representation':
      return <TokEmbEtudiantRepresentationSlide uid={uid} />;
    case 'tok-emb-recap':
      return <TokEmbRecapSlide uid={uid} />;
    case 'tok-emb-reuse-all':
      return <TokEmbReuseAllSlide uid={uid} />;
    case 'tok-emb-any-length':
      return <TokEmbAnyLengthSlide uid={uid} />;
    case 'tok-emb-backprop-optimize':
      return <TokEmbBackpropOptimizeSlide uid={uid} />;
    case 'pos-enc-order-problem':
      return <PosEncOrderProblemSlide uid={uid} />;
    case 'pos-enc-intro':
      return <PosEncIntroSlide uid={uid} />;
    case 'pos-enc-add-slots':
      return <PosEncAddSlotsSlide uid={uid} />;
    case 'pos-enc-sin-cos':
      return <PosEncSinCosSlide uid={uid} />;
    case 'pos-enc-freq-intro':
      return <PosEncFreqIntroSlide uid={uid} />;
    case 'pos-enc-xaxis-intro':
      return <PosEncXAxisIntroSlide uid={uid} />;
    case 'pos-enc-green-example':
      return <PosEncGreenExampleSlide uid={uid} />;
    case 'pos-enc-orange-example':
      return <PosEncOrangeExampleSlide uid={uid} />;
    case 'pos-enc-fill-remaining':
      return <PosEncFillRemainingSlide uid={uid} />;
    case 'pos-enc-token0-slice':
      return <PosEncToken0SliceSlide uid={uid} />;
    case 'pos-enc-all-tokens-slice':
      return <PosEncAllTokensSliceSlide uid={uid} />;
    case 'pos-enc-repeat-note':
      return <PosEncRepeatNoteSlide uid={uid} />;
    case 'pos-enc-wider-waves':
      return <PosEncWiderWavesSlide uid={uid} />;
    case 'pos-enc-unique-sequence':
      return <PosEncUniqueSequenceSlide uid={uid} />;
    case 'pos-enc-final-sum':
      return <PosEncFinalSumSlide uid={uid} />;
    case 'pos-enc-swap-setup':
      return <PosEncSwapSetupSlide uid={uid} />;
    case 'pos-enc-swap-emb-same-pe':
      return <PosEncSwapEmbSamePeSlide uid={uid} />;
    case 'pos-enc-middle-unchanged':
      return <PosEncMiddleUnchangedSlide uid={uid} />;
    case 'pos-enc-flow-wrapup':
      return <PosEncFlowWrapupSlide uid={uid} />;
    case 'sa-it-question':
      return <SaItQuestionSlide />;
    case 'attention-intuition':
      return <AttentionIntuitionSlide />;
    case 'sa-encode-each':
      return <SaEncodeEachSlide />;
    case 'sa-association':
      return <SaAssociationSlide />;
    case 'sa-similarity-impact':
      return <SaSimilarityImpactSlide />;
    case 'sa-polysemy-mole':
      return <SaPolysemyMoleSlide uid={uid} />;
    case 'sa-dot-product-question':
      return <SaDotProductQuestionSlide />;
    case 'sa-input-nn':
    case 'sa-input-x':
    case 'sa-dot-setup':
    case 'sa-dot-sum':
    case 'sa-dot-suis':
    case 'sa-dot-etudiant':
    case 'sa-dot-scores':
    case 'sa-matrix-full':
    case 'sa-problem-diag':
    case 'sa-problem-sym':
    case 'sa-self-skip':
    case 'sa-problem-oneway':
    case 'sa-matrix-wish':
    case 'sa-linear-step':
    case 'sa-qk-idea':
    case 'sa-qk-roles':
    case 'sa-qk-focus-q':
    case 'sa-qk-focus-k':
    case 'sa-qk-db':
    case 'sa-qk-named-k':
    case 'sa-query-net':
    case 'sa-query-1':
    case 'sa-query-2':
    case 'sa-queries-all':
    case 'sa-key-net':
    case 'sa-key-1':
    case 'sa-key-2':
    case 'sa-keys-all':
    case 'sa-qk-setup':
    case 'sa-qk-je':
    case 'sa-qk-suis':
    case 'sa-qk-etudiant':
    case 'sa-qk-scores':
    case 'sa-qk-matrix':
    case 'sa-qk-scale':
    case 'sa-qk-softmax':
    case 'sa-attn-done':
    case 'sa-value-idea':
    case 'sa-value-net':
    case 'sa-values-all':
    case 'sa-av-setup':
    case 'sa-value-scale':
    case 'sa-value-sum':
    case 'sa-z-all':
    case 'sa-formula':
    case 'sa-qkv-recap':
    case 'sa-compare':
      return <SaStepSlide id={slide} uid={uid} />;
    case 'mh-recap-sentence':
    case 'mh-recap-emb':
    case 'mh-recap-pos':
    case 'mh-recap-x':
    case 'mh-recap-sa':
    case 'mh-recap-z':
    case 'mh-size-problem':
    case 'mh-wo-idea':
    case 'mh-wo-calc':
    case 'mh-wo-all':
    case 'mh-res-bypass':
    case 'mh-res-add':
    case 'mh-res-all':
    case 'mh-res-keep':
    case 'mh-res-grad':
    case 'mh-summary':
    case 'mh-heads-stack':
    case 'mh-heads-out':
    case 'mh-heads-idea':
    case 'mh-heads-init':
    case 'mh-heads-expect':
    case 'mh-heads-count':
    case 'mh-heads-concat':
    case 'mh-heads-wo':
    case 'mh-heads-summary':
      return <MhStepSlide id={slide} uid={uid} />;
    case 'ed-enc-mlp-what':
    case 'ed-enc-mlp-res':
    case 'ed-encoder-intro':
    case 'ed-encoder-goal':
    case 'ed-decoder-intro':
    case 'ed-dec-link':
    case 'ed-dec-input':
    case 'ed-decoder-goal':
    case 'ed-ar-first':
    case 'ed-ar-second':
    case 'ed-ar-third':
    case 'ed-ar-fourth':
    case 'ed-ar-end':
    case 'ed-ar-summary':
    case 'ed-dec-embed':
    case 'ed-dec-onehot':
    case 'ed-unit-one':
    case 'ed-unit-copies':
    case 'ed-par-emb':
    case 'ed-par-pe':
    case 'ed-par-qkv':
    case 'ed-par-sa':
    case 'ed-par-res':
    case 'ed-par-gpu':
    case 'ed-dec-unit':
    case 'ed-dec-same-diff':
    case 'ed-dec-next-input':
    case 'ed-dec-pe':
    case 'ed-dec-sa':
    case 'ed-dec-qkv':
    case 'ed-dec-attn':
    case 'ed-dec-diff':
    case 'ed-dec-res':
    case 'ed-x-need':
    case 'ed-x-key':
    case 'ed-x-value':
    case 'ed-x-query':
    case 'ed-x-weights':
    case 'ed-x-out':
    case 'ed-x-res':
    case 'ed-x-multihead':
    case 'ed-mlp-what':
    case 'ed-mlp-res':
    case 'ed-out-linear':
    case 'ed-out-softmax':
    case 'ed-out-pick':
    case 'ed-out-next':
    case 'ed-summary':
      return <EdStepSlide id={slide} uid={uid} />;
  }
}
