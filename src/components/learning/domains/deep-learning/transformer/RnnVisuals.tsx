import { LessonImage } from '../../../learningMdxComponents';
import {
  ArrowMarker,
  BORDER,
  DARK_INK,
  DEEP_BLUE,
  MUTED,
} from './shared';

const DEFAULT_PAPER_COVER_ASSET = 'deep-learning/attention_is_all_you_need_paper.png';

// Slide 1: Prose intro (1/3 left) + Attention Is All You Need (2017) cover (2/3 right)
export function IntroProseSlide({ assetPath }: { assetPath?: string }) {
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

export function RnnOverviewSlide({ uid }: { uid: string }) {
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

export function RnnSeq2SeqSlide({ uid }: { uid: string }) {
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

export function RnnSharingWeightsSlide({ uid }: { uid: string }) {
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

export function RnnFeedbackLoopsSlide({ uid }: { uid: string }) {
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
export function RnnTradeoffSlide() {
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
export function RnnLongRangeSlide({ uid }: { uid: string }) {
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
export function RnnParallelizationSlide({ uid }: { uid: string }) {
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
export function RnnToTransformerBridgeSlide({ uid }: { uid: string }) {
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
export function MachineTranslationIntroSlide({ uid }: { uid: string }) {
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
