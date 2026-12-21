import type { ReactNode } from 'react';
import { useId, useState } from 'react';
import { BlockMath, InlineMath, LessonImage } from '../../learningMdxComponents';
import { SvgArrowMarker as SharedSvgArrowMarker } from '../../primitives/diagramPrimitives';

const DEEP_BLUE = '#205089';
const DARK_INK = '#030509';
const LEAF_GREEN = '#2E8A5A';
const ACCENT_RED = '#DC2626';
const ENTROPY_RED = '#B91C1C';
const DEFAULT_GINI_PORTRAIT_ASSET = 'fundamentals/dt_corrado_gini.png';

export type DtTheory2Slide =
  | 'supervised-vs-unsupervised'
  | 'regression-vs-classification'
  | 'learning-by-examples'
  | 'missing-data'
  | 'gini-origin'
  | 'entropy-origin'
  | 'gini-vs-entropy-curves';

export function SvgArrowMarker({ id, color = DEEP_BLUE, size = 6 }: { id: string; color?: string; size?: number }) {
  return (
    <SharedSvgArrowMarker
      id={id}
      color={color}
      viewBox="0 0 10 10"
      refX="8"
      refY="5"
      markerWidth={size}
      markerHeight={size}
      orient="auto-start-reverse"
    />
  );
}

export function SvgLeafCountBox({
  cx,
  y,
  w = 144,
  h = 76,
  title,
  yes,
  no,
  fill = LEAF_GREEN,
  rx = h >= 72 ? 10 : 8,
  ring,
  opacity,
}: {
  cx: number;
  y: number;
  w?: number;
  h?: number;
  title: string;
  yes: number | string;
  no: number | string;
  fill?: string;
  rx?: number;
  ring?: string;
  opacity?: number;
}) {
  const left = cx - w / 2;
  const pad = w >= 100 ? 8 : 6;
  const dY = Math.round(y + h * 0.37);
  const tY = Math.round(y + h * 0.27);
  const lY = Math.round(y + h * 0.61);
  const nY = Math.round(y + h * 0.86);
  const col = w * 0.25;
  const tSz = h >= 80 ? 14 : h >= 74 ? 13.5 : h >= 70 ? 13 : h >= 62 ? 12 : 11;
  const lSz = h >= 80 ? 13.5 : h >= 74 ? 13 : h >= 70 ? 12.5 : 10.5;
  const nSz = h >= 80 ? 16 : h >= 74 ? 15.5 : h >= 70 ? 15 : h >= 62 ? 13.5 : 12.5;

  return (
    <g opacity={opacity}>
      <rect x={left} y={y} width={w} height={h} rx={rx} fill={fill} />
      <text x={cx} y={tY} textAnchor="middle" fontSize={tSz} fontWeight="700" fill="#FFFFFF">{title}</text>
      <line x1={left + pad} y1={dY} x2={left + w - pad} y2={dY} stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
      <line x1={cx} y1={dY} x2={cx} y2={y + h - 6} stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
      <text x={cx - col} y={lY} textAnchor="middle" fontSize={lSz} fontWeight="600" fill="#FFFFFF">Yes</text>
      <text x={cx - col} y={nY} textAnchor="middle" fontSize={nSz} fontWeight="700" fill="#FFFFFF">{yes}</text>
      <text x={cx + col} y={lY} textAnchor="middle" fontSize={lSz} fontWeight="600" fill="#FFFFFF">No</text>
      <text x={cx + col} y={nY} textAnchor="middle" fontSize={nSz} fontWeight="700" fill="#FFFFFF">{no}</text>
      {ring && <rect x={left - 4} y={y - 4} width={w + 8} height={h + 8} rx={rx + 3} fill="none" stroke={ring} strokeWidth="3" />}
    </g>
  );
}

// ============================================================
// Slide 1: Supervised vs Unsupervised Learning
// ============================================================
type MiniTableRow = readonly [string, string, string, string];

const SL_ROWS: readonly MiniTableRow[] = [
  ['Nắng', 'Cao', 'No', ACCENT_RED],
  ['Mây', 'Cao', 'Yes', LEAF_GREEN],
  ['Mưa', 'Thấp', 'Yes', LEAF_GREEN],
  ['Nắng', 'Thấp', 'Yes', LEAF_GREEN],
  ['Mưa', 'Cao', 'No', ACCENT_RED],
];
const US_ROWS: readonly MiniTableRow[] = [
  ['2.1', '3.4', '?', '#94A3B8'],
  ['2.4', '3.0', '?', '#94A3B8'],
  ['7.8', '6.9', '?', '#94A3B8'],
  ['8.1', '7.2', '?', '#94A3B8'],
  ['2.0', '2.8', '?', '#94A3B8'],
];

function SvgMiniTable({ y, headerFill, yHeaderFill, yFontSize, rows }: { y: number; headerFill: string; yHeaderFill: string; yFontSize: number; rows: readonly MiniTableRow[] }) {
  return (
    <g>
      <rect x="308" y={y} width="166" height="162" rx="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
      <rect x="308" y={y} width="166" height="28" rx="9" fill={headerFill} />
      <text x="342" y={y + 18} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#FFFFFF">x₁</text>
      <text x="390" y={y + 18} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#FFFFFF">x₂</text>
      <text x="444" y={y + 18} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={yHeaderFill}>y</text>
      {rows.map(([a, b, label, col], idx) => (
        <g key={`${a}-${b}-${idx}`}>
          <line x1="308" y1={y + 28 + idx * 26.5} x2="474" y2={y + 28 + idx * 26.5} stroke="#E2E8F0" strokeWidth="1" />
          <text x="342" y={y + 46 + idx * 26.5} textAnchor="middle" fontSize="12" fill={DARK_INK}>{a}</text>
          <text x="390" y={y + 46 + idx * 26.5} textAnchor="middle" fontSize="12" fill={DARK_INK}>{b}</text>
          <text x="444" y={y + 46 + idx * 26.5} textAnchor="middle" fontSize={yFontSize} fontWeight="700" fill={col}>{label}</text>
        </g>
      ))}
    </g>
  );
}

function SupervisedVsUnsupervisedSlide({ uid }: { uid: string }) {
  return (
    <div className="my-2 w-full">
      <svg viewBox="0 0 1080 388" className="w-full h-auto" role="img" aria-label="So sánh Supervised Learning và Unsupervised Learning thẳng hàng">
        <defs>
          <SvgArrowMarker id={`dt-sv-arr-${uid}`} color={DEEP_BLUE} />
          <SvgArrowMarker id={`dt-us-arr-${uid}`} color="#64748B" />
        </defs>
        <text x="10" y="58" fontSize="15.5" fill={DARK_INK}>Decision Tree là thuật toán</text>
        <text x="10" y="83" fontSize="18" fontWeight="700" fill={DEEP_BLUE}>Supervised Learning,</text>
        <text x="10" y="108" fontSize="15" fill={DARK_INK}>đo độ thuần khiết từ <tspan fontWeight="700" fill={DEEP_BLUE}>nhãn y</tspan></text>
        <text x="10" y="131" fontSize="15" fill={DARK_INK}>để học cách tách các lớp.</text>
        <line x1="252" y1="94" x2="298" y2="94" stroke={DEEP_BLUE} strokeWidth="2.2" markerEnd={`url(#dt-sv-arr-${uid})`} />
        <SvgMiniTable y={12} headerFill={DEEP_BLUE} yHeaderFill="#FFFFFF" yFontSize={12.5} rows={SL_ROWS} />

        <rect x="490" y="12" width="290" height="162" rx="9" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.4" />
        <line x1="635" y1="22" x2="635" y2="164" stroke={DEEP_BLUE} strokeWidth="2.2" strokeDasharray="6 4" />
        <text x="562" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill={LEAF_GREEN}>Yes</text>
        <text x="708" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACCENT_RED}>No</text>
        {[[530, 64], [578, 82], [544, 114], [594, 134], [534, 148]].map(([cx, cy], i) => (
          <circle key={`sy-${i}`} cx={cx} cy={cy} r="6.5" fill={LEAF_GREEN} />
        ))}
        {[[672, 64], [730, 80], [688, 112], [744, 134], [678, 150]].map(([cx, cy], i) => (
          <rect key={`sn-${i}`} x={cx - 6} y={cy - 6} width="12" height="12" rx="2.5" fill={ACCENT_RED} />
        ))}

        <line x1="10" y1="194" x2="1070" y2="194" stroke="#E2E8F0" strokeWidth="1.4" />
        <SvgMiniTable y={214} headerFill="#64748B" yHeaderFill="#E2E8F0" yFontSize={13} rows={US_ROWS} />

        <rect x="490" y="214" width="290" height="162" rx="9" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.4" />
        <circle cx="572" cy="320" r="38" fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="5 4" />
        <circle cx="698" cy="268" r="38" fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="5 4" />
        <text x="572" y="272" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#64748B">Cụm 1</text>
        <text x="698" y="322" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#64748B">Cụm 2</text>
        {[[554, 312], [574, 328], [586, 308], [560, 336], [682, 260], [704, 252], [714, 276], [692, 284]].map(([cx, cy], i) => (
          <circle key={`up-${i}`} cx={cx} cy={cy} r="6" fill="#64748B" />
        ))}

        <line x1="836" y1="296" x2="790" y2="296" stroke="#64748B" strokeWidth="2.2" markerEnd={`url(#dt-us-arr-${uid})`} />
        <text x="846" y="260" fontSize="17.5" fontWeight="700" fill="#475569">Unsupervised Learning</text>
        <text x="846" y="283" fontSize="14" fill="#64748B">(Không có nhãn y)</text>
        <text x="846" y="310" fontSize="15" fontWeight="700" fill={DARK_INK}>K-Means · PCA —</text>
        <text x="846" y="333" fontSize="15" fill="#475569">tự gom nhóm theo độ tương đồng.</text>
      </svg>
    </div>
  );
}

// ============================================================
// Slide 2: Regression vs Classification
// ============================================================
function RegressionVsClassificationSlide({ uid }: { uid: string }) {
  return (
    <div className="my-2 w-full space-y-5">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-4xl mx-auto" style={{ fontSize: '18px' }}>
        <strong className="text-[#205089]">Decision Tree</strong> chủ yếu dùng cho Classification, nhưng các biến thể của nó
        <br />(<strong className="text-[#205089]">XGBoost</strong>, <strong className="text-[#205089]">LightGBM</strong>,...) lại là{' '}
        <strong className="text-[#205089]">SOTA</strong> trên cả hai dạng bài toán tabular data.
      </div>
      <svg viewBox="0 0 920 264" className="w-full h-auto" role="img" aria-label="So sánh Regression và Classification">
        <defs><SvgArrowMarker id={`dt-t2-cls-${uid}`} color={DARK_INK} /></defs>
        <text x="225" y="14" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">Regression</text>
        <text x="225" y="27" textAnchor="middle" fontSize="8" fill="#64748B">Dự đoán giá trị số liên tục (y ∈ ℝ)</text>
        <rect x="16" y="38" width="418" height="216" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
        <line x1="62" y1="220" x2="408" y2="220" stroke="#94A3B8" strokeWidth="1.8" />
        <line x1="62" y1="58" x2="62" y2="220" stroke="#94A3B8" strokeWidth="1.8" />
        <text x="404" y="240" textAnchor="end" fontSize="11" fill="#64748B">Diện tích (x)</text>
        <text x="72" y="72" fontSize="11" fill="#64748B">Giá nhà (y)</text>
        <line x1="80" y1="204" x2="390" y2="82" stroke={DEEP_BLUE} strokeWidth="3.2" />
        {[[102, 198], [138, 178], [174, 170], [210, 152], [246, 142], [286, 116], [322, 110], [364, 88]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="6.5" fill="#475569" />
        ))}
        <line x1="460" y1="8" x2="460" y2="254" stroke="#E2E8F0" strokeWidth="1.5" />

        <text x="695" y="14" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={DEEP_BLUE}>Classification</text>
        <text x="695" y="27" textAnchor="middle" fontSize="8" fill="#64748B">Dự đoán nhãn lớp rời rạc (Yes / No)</text>
        <rect x="486" y="38" width="418" height="216" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
        <line x1="674" y1="104" x2="596" y2="174" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-t2-cls-${uid})`} />
        <line x1="716" y1="104" x2="794" y2="174" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-t2-cls-${uid})`} />
        <rect x="622" y="60" width="146" height="44" rx="8" fill={DEEP_BLUE} />
        <text x="695" y="88" textAnchor="middle" fontSize="16" fontWeight="700" fill="#FFFFFF">Weather?</text>
        <rect x="584" y="124" width="76" height="24" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="622" y="141" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={DARK_INK}>Overcast</text>
        <rect x="730" y="124" width="64" height="24" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="762" y="141" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={DARK_INK}>Sunny</text>
        <rect x="536" y="182" width="120" height="50" rx="8" fill="#FFFFFF" stroke={LEAF_GREEN} strokeWidth="2.4" />
        <text x="596" y="213" textAnchor="middle" fontSize="16" fontWeight="700" fill={LEAF_GREEN}>Yes</text>
        <rect x="734" y="182" width="120" height="50" rx="8" fill="#FFFFFF" stroke={ACCENT_RED} strokeWidth="2.4" />
        <text x="794" y="213" textAnchor="middle" fontSize="16" fontWeight="700" fill={ACCENT_RED}>No</text>
      </svg>
    </div>
  );
}

// ============================================================
// Slide 3: Learning by Examples & Inductive Bias
// ============================================================
function InductiveBiasRow({ ariaLabel, svg, children }: { ariaLabel: string; svg: ReactNode; children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
      <div className="flex justify-center">
        <svg viewBox="0 0 180 100" className="w-full max-w-[345px] h-auto" role="img" aria-label={ariaLabel}>
          <rect x="2" y="2" width="176" height="96" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.3" />
          {svg}
        </svg>
      </div>
      <div className="text-sm sm:text-[15px] text-[#030509] leading-relaxed">{children}</div>
    </div>
  );
}

const LBE_EXAMPLES = [
  ['(Sunny, High)', 'No'],
  ['(Overcast, High)', 'Yes'],
  ['(Rain, Weak)', 'Yes'],
  ['(Sunny, Normal)', 'Yes'],
  ['(Rain, Strong)', 'No'],
] as const;

function LearningByExamplesSlide({ uid }: { uid: string }) {
  return (
    <div className="my-2 w-full space-y-4">
      <div className="max-w-md text-left text-sm sm:text-[15px] text-[#030509] leading-relaxed">
        <strong className="text-[#205089]">Learning by Examples</strong> nghĩa là thuật toán học trực tiếp từ các ví dụ mẫu thay vì con người phải tự viết tay hàng loạt luật <code>if-else</code> cứng nhắc.
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[0.4fr_minmax(0,880px)_minmax(210px,1fr)] items-end gap-5">
        <div className="hidden lg:block" />
        <svg viewBox="0 0 920 272" className="w-full h-auto" role="img" aria-label="Minh họa Learning by Examples và Inductive Bias chọn cây ngắn gọn">
          <defs>
            <SvgArrowMarker id={`dt-lbe-main-${uid}`} color={DEEP_BLUE} />
            <SvgArrowMarker id={`dt-lbe-muted-${uid}`} color="#94A3B8" />
          </defs>
          <rect x="16" y="34" width="204" height="202" rx="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
          <rect x="16" y="34" width="204" height="32" rx="9" fill={DEEP_BLUE} />
          <text x="118" y="55" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Tập ví dụ (x, y)</text>
          {LBE_EXAMPLES.map(([x, y], i) => (
            <g key={i}>
              <line x1="16" y1={66 + i * 33} x2="220" y2={66 + i * 33} stroke="#E2E8F0" strokeWidth="1.1" />
              <text x="96" y={88 + i * 33} textAnchor="middle" fontSize="12.5" fill={DARK_INK}>{x}</text>
              <text x="188" y={88 + i * 33} textAnchor="middle" fontSize="13" fontWeight="700" fill={DEEP_BLUE}>{y}</text>
            </g>
          ))}
          <path d="M 230 120 Q 278 80 326 74" fill="none" stroke={DEEP_BLUE} strokeWidth="2.4" markerEnd={`url(#dt-lbe-main-${uid})`} />
          <path d="M 230 150 Q 278 196 326 206" fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="5 4" markerEnd={`url(#dt-lbe-muted-${uid})`} />

          <rect x="338" y="10" width="566" height="122" rx="10" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="2.2" />
          <line x1="426" y1="56" x2="388" y2="92" stroke={DARK_INK} strokeWidth="2" />
          <line x1="426" y1="56" x2="464" y2="92" stroke={DARK_INK} strokeWidth="2" />
          <rect x="394" y="28" width="64" height="28" rx="6" fill={DEEP_BLUE} />
          <text x="426" y="47" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#FFFFFF">Root</text>
          <rect x="362" y="92" width="52" height="26" rx="6" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="1.6" />
          <text x="388" y="109" textAnchor="middle" fontSize="12" fontWeight="700" fill={DEEP_BLUE}>Yes</text>
          <rect x="438" y="92" width="52" height="26" rx="6" fill="#FFFFFF" stroke="#475569" strokeWidth="1.6" />
          <text x="464" y="109" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">No</text>
          <text x="518" y="56" fontSize="15.5" fontWeight="700" fill={DEEP_BLUE}>Cây ngắn gọn ✓ (Inductive Bias chọn)</text>
          <text x="518" y="88" fontSize="13.5" fill="#475569">Đưa đặc trưng IG cao / Gini thấp lên gần gốc.</text>

          <g opacity="0.55">
            <rect x="338" y="148" width="566" height="114" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
            {[[426, 180, 394, 204], [426, 180, 458, 204], [394, 218, 374, 242], [394, 218, 414, 242], [458, 218, 440, 242], [458, 218, 478, 242]].map(([x1, y1, x2, y2], i) => (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#64748B" strokeWidth="1.6" />
            ))}
            <rect x="402" y="162" width="48" height="18" rx="4" fill="#64748B" />
            <rect x="376" y="202" width="36" height="16" rx="4" fill="#64748B" />
            <rect x="440" y="202" width="36" height="16" rx="4" fill="#64748B" />
            {[364, 404, 430, 468].map((lx) => <rect key={lx} x={lx} y="240" width="22" height="16" rx="3" fill="#94A3B8" />)}
            <text x="518" y="190" fontSize="15.5" fontWeight="700" fill="#475569">Cây sâu rườm rà ✗ (Dễ Overfit)</text>
            <text x="518" y="220" fontSize="13.5" fill="#475569">Cũng khớp 100% tập ví dụ nhưng chia vụn từng mẫu lẻ.</text>
          </g>
        </svg>
        <div className="lg:self-start lg:mt-[118px] text-sm sm:text-[15px] text-[#030509] leading-relaxed">
          <strong className="text-[#205089]">Inductive Bias</strong> giúp chọn một cây duy nhất giữa nhiều cây cùng khớp tập train. Theo <strong>Occam&apos;s Razor</strong>, Decision Tree ưu tiên cây ngắn gọn để tổng quát hóa tốt hơn.
        </div>
      </div>

      <div className="pt-3 border-t border-[#E2E8F0] space-y-4">
        <div className="text-sm font-semibold text-[#205089]">Một số Inductive Bias khác sẽ gặp ở các bài sau</div>
        <div className="space-y-4 w-full">
          <InductiveBiasRow
            ariaLabel="Dữ liệu tuyến tính"
            svg={
              <>
                <line x1="22" y1="82" x2="158" y2="82" stroke="#94A3B8" strokeWidth="1.4" />
                <line x1="22" y1="16" x2="22" y2="82" stroke="#94A3B8" strokeWidth="1.4" />
                <line x1="34" y1="72" x2="148" y2="24" stroke={DEEP_BLUE} strokeWidth="2.4" />
                {[[42, 69], [66, 57], [90, 49], [116, 37], [140, 27]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="4.2" fill="#475569" />)}
              </>
            }
          >
            Quan sát thấy dữ liệu biến thiên theo đường thẳng → chọn <strong className="text-[#205089]">Linear Regression</strong>.
          </InductiveBiasRow>

          <InductiveBiasRow
            ariaLabel="Dữ liệu tụ cụm theo lân cận"
            svg={
              <>
                <circle cx="58" cy="56" r="28" fill="none" stroke={DEEP_BLUE} strokeWidth="1.5" strokeDasharray="4 3" />
                {[[46, 52], [62, 42], [70, 62], [48, 68]].map(([cx, cy], i) => <circle key={`a-${i}`} cx={cx} cy={cy} r="4.2" fill={DEEP_BLUE} />)}
                {[[124, 28], [140, 42], [120, 48]].map(([cx, cy], i) => <rect key={`b-${i}`} x={cx - 4} y={cy - 4} width="8" height="8" rx="1.5" fill="#64748B" />)}
              </>
            }
          >
            Quan sát thấy các điểm gần nhau thường cùng nhãn → chọn <strong className="text-[#205089]">k-NN</strong>.
          </InductiveBiasRow>

          <InductiveBiasRow
            ariaLabel="Dữ liệu ảnh có cấu trúc cục bộ"
            svg={
              <>
                {[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => (
                  <rect key={`${r}-${c}`} x={34 + c * 29} y={14 + r * 18} width="25" height="15" rx="2" fill={(r === 1 || r === 2) && (c === 1 || c === 2) ? '#DBEAFE' : '#F8FAFC'} stroke="#CBD5E1" strokeWidth="1" />
                )))}
                <rect x="61" y="30" width="58" height="37" rx="3.5" fill="none" stroke={DEEP_BLUE} strokeWidth="2.2" />
              </>
            }
          >
            Quan sát thấy đặc trưng ảnh mang tính cục bộ, tịnh tiến → chọn <strong className="text-[#205089]">CNN</strong>.
          </InductiveBiasRow>

          <InductiveBiasRow
            ariaLabel="SGD ưu tiên hội tụ vào cực tiểu phẳng thay vì cực tiểu nhọn"
            svg={
              <>
                <path d="M 18 24 Q 36 26 44 76 Q 52 26 70 28 Q 84 30 96 68 Q 124 84 152 68 Q 160 40 166 24" fill="none" stroke={DEEP_BLUE} strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="44" cy="76" r="3.5" fill="#94A3B8" />
                <text x="44" y="90" textAnchor="middle" fontSize="8.5" fill="#64748B">Nhọn ✗</text>
                <circle cx="124" cy="76" r="4" fill={DEEP_BLUE} />
                <text x="124" y="90" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={DEEP_BLUE}>Phẳng ✓</text>
              </>
            }
          >
            Khi có nhiều nghiệm cùng đạt loss huấn luyện ≈ 0, <strong className="text-[#205089]">SGD</strong> ưu tiên hội tụ vào <strong>cực tiểu phẳng (flat minima)</strong> giúp tổng quát hóa tốt hơn.
          </InductiveBiasRow>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Slides 4 & 5: Gini Origin & Entropy Origin
// ============================================================
function FormulaOriginLayout({
  markerId,
  branchAriaLabel,
  leftColumn,
  formulaTitle,
  formula,
  leftBranch,
  rightBranch,
}: {
  markerId: string;
  branchAriaLabel: string;
  leftColumn: ReactNode;
  formulaTitle: string;
  formula: string;
  leftBranch: ReactNode;
  rightBranch: ReactNode;
}) {
  return (
    <div className="my-4 w-full grid grid-cols-1 lg:grid-cols-[310px_1fr] items-start gap-8">
      <div className="space-y-4">{leftColumn}</div>
      <div className="flex flex-col items-center">
        <div className="w-full max-w-md rounded-xl border-2 border-[#205089] bg-[#FFFFFF] px-6 py-4 text-center space-y-1">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#205089]">{formulaTitle}</div>
          <div className="text-xl sm:text-2xl text-[#030509]"><BlockMath formula={formula} /></div>
        </div>
        <svg viewBox="0 0 560 56" className="w-full max-w-xl h-auto" role="img" aria-label={branchAriaLabel}>
          <defs><SvgArrowMarker id={markerId} color={DEEP_BLUE} /></defs>
          <line x1="250" y1="4" x2="135" y2="50" stroke={DEEP_BLUE} strokeWidth="2.2" markerEnd={`url(#${markerId})`} />
          <line x1="310" y1="4" x2="425" y2="50" stroke={DEEP_BLUE} strokeWidth="2.2" markerEnd={`url(#${markerId})`} />
        </svg>
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#030509] leading-relaxed">
          <div className="rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] p-4 space-y-2.5 text-center">{leftBranch}</div>
          <div className="rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] p-4 space-y-2.5 text-center">{rightBranch}</div>
        </div>
      </div>
    </div>
  );
}

function GiniOriginSlide({ uid, assetPath }: { uid: string; assetPath?: string }) {
  return (
    <FormulaOriginLayout
      markerId={`dt-gini-b-${uid}`}
      branchAriaLabel="Hai nhánh giải thích công thức Gini"
      formulaTitle="Gini Impurity"
      formula="\text{Gini}(S) = 1 - \sum_{c=1}^{C} p_c^2"
      leftColumn={
        <>
          <div className="text-left text-sm text-[#030509] leading-relaxed">
            Do nhà thống kê học Ý <strong className="text-[#205089]">Corrado Gini</strong> (<strong>1912</strong>)
            <br />công bố trong <strong>Variability and Mutability</strong>
            <br />(tiếng Ý: <em>Variabilità e mutabilità</em>).
          </div>
          <LessonImage
            assetPath={assetPath ?? DEFAULT_GINI_PORTRAIT_ASSET}
            alt="Chân dung nhà thống kê học Corrado Gini"
            caption="Corrado Gini (1884–1965)"
            aspectRatio="236 / 326"
            maxWidth="144px"
            className="inline-flex w-36 flex-col items-center gap-1.5"
            frameClassName="w-full overflow-hidden rounded-lg border border-[#CBD5E1]"
            captionClassName="text-center text-xs text-[#475569]"
          />
        </>
      }
      leftBranch={
        <>
          <div className="font-bold text-[#205089]">Motivation</div>
          <div className="space-y-1 text-sm text-[#030509]">
            <div>Lấy ngẫu nhiên 1 mẫu thuộc lớp <InlineMath formula="c" /> (xác suất <InlineMath formula="p_c" />)</div>
            <div>Gán nhãn ngẫu nhiên đúng → <InlineMath formula="p_c" /></div>
            <div>Gán nhãn ngẫu nhiên sai → <InlineMath formula="1 - p_c" /></div>
          </div>
          <BlockMath formula="\sum_{c=1}^{C} p_c(1 - p_c) = \sum_{c=1}^{C} p_c - \sum_{c=1}^{C} p_c^2 = 1 - \sum_{c=1}^{C} p_c^2" />
          <div className="text-xs text-[#475569] pt-1">
            Nút càng <strong className="text-[#205089]">hỗn loạn</strong> thì xác suất đoán nhầm càng cao (bằng <code>0</code> khi thuần nhất).
          </div>
        </>
      }
      rightBranch={
        <>
          <div className="font-bold text-[#205089]">Vì sao phải bình phương <InlineMath formula="p_c" />?</div>
          <p>
            Vì tổng xác suất mọi lớp luôn bằng 1 (<InlineMath formula="\sum_{c=1}^{C} p_c = 1" />), nên nếu không bình phương thì biểu thức luôn triệt tiêu về 0:
          </p>
          <BlockMath formula="1 - \sum_{c=1}^{C} p_c = 1 - 1 = 0" />
        </>
      }
    />
  );
}

function EntropyOriginSlide({ uid }: { uid: string }) {
  return (
    <FormulaOriginLayout
      markerId={`dt-ent-b-${uid}`}
      branchAriaLabel="Hai nhánh giải thích công thức Entropy"
      formulaTitle="Entropy"
      formula="H(S) = -\sum_{c=1}^{C} p_c \log_2(p_c)"
      leftColumn={
        <>
          <div className="text-left text-sm text-[#030509] leading-relaxed">
            Do <strong className="text-[#205089]">Claude Shannon</strong> (<strong>1948</strong>) đề xuất
            <br />trong <strong>Lý thuyết thông tin (Viễn thông)</strong>
            <br />để đo lượng tin trung bình (<code>bit</code>).
          </div>
          <svg viewBox="0 0 260 118" className="w-48 h-auto" role="img" aria-label="Truyền tin nhị phân 0 và 1 trong viễn thông">
            <rect x="4" y="4" width="252" height="110" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
            <text x="130" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DEEP_BLUE}>Kênh truyền tin (Viễn thông)</text>
            <rect x="20" y="44" width="220" height="32" rx="6" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
            <text x="130" y="65" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="monospace" fill={DARK_INK}>0 1 1 0 1 0 0 1 ...</text>
            <text x="130" y="98" textAnchor="middle" fontSize="11" fill="#475569">Đơn vị đo: bit (nhị phân 0 / 1)</text>
          </svg>
        </>
      }
      leftBranch={
        <>
          <div className="font-bold text-[#205089]">Motivation</div>
          <div className="space-y-1 text-sm text-[#030509]">
            <div>Vì <InlineMath formula="0 < p_c \le 1 \implies \log_2(p_c) \le 0" /> (âm),</div>
            <div>nên thêm dấu <strong>trừ (−)</strong> để lượng tin <InlineMath formula="-\log_2(p_c) \ge 0" /> (dương) thể hiện mức độ hỗn loạn:</div>
          </div>
          <BlockMath formula="\sum_{c=1}^{C} p_c \bigl(-\log_2(p_c)\bigr) = -\sum_{c=1}^{C} p_c \log_2(p_c)" />
          <div className="text-xs text-[#475569] pt-1">
            Nút càng <strong className="text-[#205089]">hỗn loạn</strong> thì càng cần nhiều bit để mã hóa (bằng <code>0</code> khi thuần nhất).
          </div>
        </>
      }
      rightBranch={
        <>
          <div className="font-bold text-[#205089]">Tại sao lại dùng <InlineMath formula="\log_2" />?</div>
          <div className="space-y-1 text-sm text-[#030509]">
            <div>Do thói quen từ <strong>viễn thông</strong> dùng đơn vị <strong>bit</strong> (cơ số 2).</div>
            <div>Thực tế dùng <InlineMath formula="\log_b" /> cơ số nào cũng được (<InlineMath formula="e, 10, 2" />):</div>
          </div>
          <BlockMath formula="\log_b(p) = \frac{\log_2(p)}{\log_2(b)}" />
          <div className="text-xs text-[#475569] pt-1">Chỉ khác hằng số tỷ lệ, không đổi thứ tự chọn nhánh của cây.</div>
        </>
      }
    />
  );
}

// ============================================================
// Slide 6: Interactive Gini vs Entropy Curves
// ============================================================
const PLOT = { x0: 64, x1: 396, w: 332, y0: 42, y1: 270, h: 228 } as const;
const GINI_X_TICKS = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0];
const GINI_Y_TICKS = [0, 0.1, 0.2, 0.3, 0.4, 0.5];
const ENTROPY_TICKS = [0, 0.2, 0.4, 0.6, 0.8, 1.0];
const PURITY_PRESETS = [
  ['0.0', 0],
  ['0.2', 0.2],
  ['0.5 (Tối đa)', 0.5],
  ['0.8', 0.8],
  ['1.0', 1],
] as const;
const SIGN_OFFSETS = [[-9, -9], [2, -11], [11, -4], [-11, 2], [0, 1], [10, 5], [-7, 11], [4, 12]] as const;
const ENTROPY_SAMPLES: readonly [number, number, number, string][] = [
  [0, 106, 224, '--------'],
  [0.2, 162, 136, '+------+'],
  [0.5, 230, 82, '+---+++-'],
  [0.75, 286, 122, '+++-+++-'],
  [0.9, 322, 182, '++-+++++'],
  [1.0, 354, 224, '++++++++'],
];

const binaryEntropyP = (p: number) => (p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p));
const binaryGiniP = (p: number) => 2 * p * (1 - p);
const buildCurvePath = (steps: number, fn: (p: number) => number, yMax: number) =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const p = i / steps;
    return `${i === 0 ? 'M' : 'L'}${(PLOT.x0 + p * PLOT.w).toFixed(1)} ${(PLOT.y1 - (fn(p) / yMax) * PLOT.h).toFixed(1)}`;
  }).join(' ');

const GINI_CURVE_PATH = buildCurvePath(100, binaryGiniP, 0.5);
const ENTROPY_CURVE_PATH = buildCurvePath(120, binaryEntropyP, 1.0);

function ImpurityCurveChart({
  title,
  ariaLabel,
  curvePath,
  curveColor,
  gridStroke,
  xTicks,
  yTicks,
  yMax,
  activeX,
  activeY,
  xAxisLabel,
  yAxisLabel,
  overlay,
}: {
  title: string;
  ariaLabel: string;
  curvePath: string;
  curveColor: string;
  gridStroke: string;
  xTicks: readonly number[];
  yTicks: readonly number[];
  yMax: number;
  activeX: number;
  activeY: number;
  xAxisLabel: string;
  yAxisLabel: string;
  overlay?: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] p-4">
      <svg viewBox="0 0 420 326" className="w-full h-auto" role="img" aria-label={ariaLabel}>
        <text x={230} y={24} textAnchor="middle" className="fill-[#030509] text-[15px] font-bold">{title}</text>
        {yTicks.map((val) => {
          const y = PLOT.y1 - (val / yMax) * PLOT.h;
          return (
            <g key={`y-${val}`}>
              <line x1={PLOT.x0} y1={y} x2={PLOT.x1} y2={y} stroke={gridStroke} strokeDasharray="3 3" strokeWidth="1" />
              <line x1={PLOT.x0 - 4} y1={y} x2={PLOT.x0} y2={y} stroke="#334155" strokeWidth="1.2" />
              <text x={PLOT.x0 - 8} y={y + 4} textAnchor="end" className="fill-[#475569] text-[11px]">{val.toFixed(1)}</text>
            </g>
          );
        })}
        {xTicks.map((val) => {
          const x = PLOT.x0 + val * PLOT.w;
          return (
            <g key={`x-${val}`}>
              <line x1={x} y1={PLOT.y0} x2={x} y2={PLOT.y1} stroke={gridStroke} strokeDasharray="3 3" strokeWidth="1" />
              <line x1={x} y1={PLOT.y1} x2={x} y2={PLOT.y1 + 4} stroke="#334155" strokeWidth="1.2" />
              <text x={x} y={PLOT.y1 + 17} textAnchor="middle" className="fill-[#475569] text-[11px]">{val.toFixed(1)}</text>
            </g>
          );
        })}
        <rect x={PLOT.x0} y={PLOT.y0} width={PLOT.w} height={PLOT.h} fill="none" stroke="#334155" strokeWidth="1.4" />
        <path d={curvePath} fill="none" stroke={curveColor} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        {overlay}
        <line x1={PLOT.x0} y1={activeY} x2={activeX} y2={activeY} stroke={curveColor} strokeDasharray="4 3" strokeWidth="1.4" opacity="0.7" />
        <line x1={activeX} y1={activeY} x2={activeX} y2={PLOT.y1} stroke={curveColor} strokeDasharray="4 3" strokeWidth="1.4" opacity="0.7" />
        <circle cx={activeX} cy={activeY} r="6" fill={curveColor} stroke="#FFFFFF" strokeWidth="2" />
        <text x={230} y={312} textAnchor="middle" className="fill-[#030509] text-[13px] font-medium">{xAxisLabel}</text>
        <text x={18} y={156} textAnchor="middle" transform="rotate(-90 18 156)" className="fill-[#030509] text-[13px] font-medium">{yAxisLabel}</text>
      </svg>
    </div>
  );
}

function GiniVsEntropyCurvesSlide({ uid }: { uid: string }) {
  const [pPos, setPPos] = useState(0.25);
  const giniVal = binaryGiniP(pPos);
  const entropyVal = binaryEntropyP(pPos);
  const activeX = PLOT.x0 + pPos * PLOT.w;
  const activeGiniY = PLOT.y1 - (giniVal / 0.5) * PLOT.h;
  const activeEntropyY = PLOT.y1 - entropyVal * PLOT.h;
  const posCount = Math.round(pPos * 10);

  return (
    <div className="my-4 w-full space-y-5">
      <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor={`${uid}-purity-slider`} className="text-sm font-semibold text-[#030509]">
              Điều chỉnh tỷ lệ lớp <span className="text-[#205089]">p(+) = {pPos.toFixed(2)}</span>{' '}
              <span className="text-[#475569] font-normal">(p(-) = {(1 - pPos).toFixed(2)})</span>
            </label>
            <div className="flex flex-wrap items-center gap-1.5">
              {PURITY_PRESETS.map(([label, val]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setPPos(val)}
                  className={`px-2 py-0.5 rounded-md text-xs font-medium border transition-colors ${
                    Math.abs(pPos - val) < 0.005
                      ? 'bg-[#205089] text-[#FFFFFF] border-[#205089]'
                      : 'bg-[#FFFFFF] text-[#475569] border-[#CBD5E1] hover:border-[#205089]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <input
            id={`${uid}-purity-slider`}
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={pPos}
            onChange={(e) => setPPos(parseFloat(e.target.value))}
            className="w-full accent-[#205089] cursor-pointer"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="flex items-center gap-1 rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] px-2.5 py-1.5" title="Mô phỏng 10 mẫu trong node">
            {Array.from({ length: 10 }, (_, idx) => {
              const isPos = idx < posCount;
              return (
                <span
                  key={idx}
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold border ${
                    isPos ? 'bg-[#EFF6FF] text-[#205089] border-[#93C5FD]' : 'bg-[#FEF2F2] text-[#B91C1C] border-[#FCA5A5]'
                  }`}
                >
                  {isPos ? '+' : '-'}
                </span>
              );
            })}
          </div>
          <div className="flex items-center gap-2">
            {([['Gini', giniVal, 'text-[#205089]'], ['Entropy', entropyVal, 'text-[#B91C1C]']] as const).map(([label, value, color]) => (
              <div key={label} className="rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] px-3 py-1.5 text-center">
                <div className="text-[11px] text-[#475569]">{label}</div>
                <div className={`text-sm font-bold tabular-nums ${color}`}>{value.toFixed(3)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <ImpurityCurveChart
          title={`Gini Impurity = ${giniVal.toFixed(3)}`}
          ariaLabel="Đồ thị giá trị Gini Impurity theo tỷ lệ lớp p"
          curvePath={GINI_CURVE_PATH}
          curveColor={DEEP_BLUE}
          gridStroke="#E2E8F0"
          xTicks={GINI_X_TICKS}
          yTicks={GINI_Y_TICKS}
          yMax={0.5}
          activeX={activeX}
          activeY={activeGiniY}
          xAxisLabel="Fraction of Class k (pₖ)"
          yAxisLabel="Gini Impurity"
        />
        <ImpurityCurveChart
          title={`Entropy = ${entropyVal.toFixed(3)}`}
          ariaLabel="Đồ thị giá trị Entropy theo tỷ lệ p(+)"
          curvePath={ENTROPY_CURVE_PATH}
          curveColor={ENTROPY_RED}
          gridStroke="#CBD5E1"
          xTicks={ENTROPY_TICKS}
          yTicks={ENTROPY_TICKS}
          yMax={1.0}
          activeX={activeX}
          activeY={activeEntropyY}
          xAxisLabel="p(+)"
          yAxisLabel="Entropy"
          overlay={ENTROPY_SAMPLES.map(([p, bx, by, signs]) => (
            <g key={`sample-${p}`}>
              <circle cx={PLOT.x0 + p * PLOT.w} cy={PLOT.y1 - binaryEntropyP(p) * PLOT.h} r="4" fill={DARK_INK} />
              <circle cx={bx} cy={by} r="21" fill="#FFFFFF" stroke="#334155" strokeWidth="1.3" />
              {[...signs].map((sign, idx) => (
                <text key={idx} x={bx + SIGN_OFFSETS[idx][0]} y={by + SIGN_OFFSETS[idx][1] + 4} textAnchor="middle" className={`text-[13px] font-bold ${sign === '+' ? 'fill-[#205089]' : 'fill-[#B91C1C]'}`}>
                  {sign}
                </text>
              ))}
            </g>
          ))}
        />
      </div>
    </div>
  );
}

// ============================================================
// Slide 7: Missing Data Handling
// ============================================================
const MISSING_ROWS: readonly [string, string, string, 'Yes' | 'No', boolean, boolean][] = [
  ['#1', 'Overcast', 'NaN', 'Yes', true, false],
  ['#2', 'Overcast', 'High', 'Yes', false, false],
  ['#3', 'Sunny', 'NaN', 'Yes', true, true],
  ['#4', 'Sunny', 'High', 'No', false, false],
  ['#5', 'Sunny', 'Normal', 'Yes', false, false],
];

function MissingDataSlide({ uid }: { uid: string }) {
  return (
    <div className="my-3 w-full space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
        <div className="max-w-md mx-auto text-center text-sm sm:text-[15px] text-[#030509] leading-relaxed">
          Với mô hình đại số (Linear, SVM, Neural Net),
          <br />chỉ cần thiếu một cột (<code>NaN</code>) là phép tính ra <code>NaN</code>,
          <br />nên <strong className="text-[#205089]">bắt buộc phải Impute trước</strong>.
        </div>
        <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-4 text-center space-y-1">
          <div className="text-sm font-bold text-[#475569]">Linear / SVM / Neural Net</div>
          <BlockMath formula="z = w_1 x_1 + w_2 \cdot \color{#DC2626}{\text{NaN}} + w_3 x_3 + b \implies \text{Output} = \color{#DC2626}{\text{NaN}}" />
          <div className="text-xs text-[#64748B]">Nhân toàn bộ vector đặc trưng cùng lúc</div>
        </div>
      </div>

      <hr className="border-[#E2E8F0]" />

      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
        <div className="flex flex-col items-center gap-3">
          <svg viewBox="0 0 460 412" className="w-full max-w-[460px] h-auto" role="img" aria-label="Bảng dữ liệu có NaN phía trên và cây Decision Tree đếm mẫu tương ứng phía dưới">
            <defs>
              <SvgArrowMarker id={`dt-md-b-${uid}`} color={DEEP_BLUE} />
              <SvgArrowMarker id={`dt-md-d-${uid}`} color="#475569" size={5.5} />
            </defs>
            <rect x="44" y="6" width="372" height="162" rx="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.3" />
            <rect x="44" y="6" width="372" height="27" rx="9" fill={DEEP_BLUE} />
            {[['Sample', 86], ['Weather', 176], ['Humidity', 276], ['Play', 366]].map(([h, x]) => (
              <text key={String(h)} x={x} y="23" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">{h}</text>
            ))}
            {MISSING_ROWS.map(([id, w, h, y, hasNaN, skipped], i) => (
              <g key={id} opacity={skipped ? 0.55 : 1}>
                <line x1="44" y1={33 + i * 27} x2="416" y2={33 + i * 27} stroke="#E2E8F0" strokeWidth="1" />
                <text x="86" y={51 + i * 27} textAnchor="middle" fontSize="11.5" fill={DARK_INK}>{id}</text>
                <text x="176" y={51 + i * 27} textAnchor="middle" fontSize="11.5" fill={DARK_INK}>{w}</text>
                <text x="276" y={51 + i * 27} textAnchor="middle" fontSize="11.5" fontWeight={hasNaN ? '700' : '400'} fill={hasNaN ? ACCENT_RED : DARK_INK}>{h}</text>
                <text x="366" y={51 + i * 27} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={y === 'Yes' ? LEAF_GREEN : ACCENT_RED}>{y}</text>
                {skipped && (
                  <>
                    <line x1="56" y1={47 + i * 27} x2="394" y2={47 + i * 27} stroke={ACCENT_RED} strokeWidth="1.3" />
                    <text x="424" y={51 + i * 27} fontSize="10" fontWeight="700" fill={ACCENT_RED}>Skip</text>
                  </>
                )}
              </g>
            ))}

            <line x1="206" y1="222" x2="108" y2="278" stroke={DEEP_BLUE} strokeWidth="2.4" markerEnd={`url(#dt-md-b-${uid})`} />
            <line x1="254" y1="222" x2="334" y2="278" stroke="#475569" strokeWidth="2" markerEnd={`url(#dt-md-d-${uid})`} />
            <rect x="166" y="188" width="128" height="34" rx="7" fill={DEEP_BLUE} />
            <text x="230" y="210" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Weather?</text>
            <rect x="118" y="236" width="66" height="20" rx="4" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="1.2" />
            <text x="151" y="250" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={DEEP_BLUE}>Overcast</text>
            <rect x="272" y="236" width="54" height="20" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.1" />
            <text x="299" y="250" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={DARK_INK}>Sunny</text>
            <SvgLeafCountBox cx={108} y={284} w={120} h={64} title="Play?" yes={2} no={0} />

            <line x1="316" y1="316" x2="256" y2="346" stroke="#475569" strokeWidth="1.8" markerEnd={`url(#dt-md-d-${uid})`} />
            <line x1="352" y1="316" x2="404" y2="346" stroke="#475569" strokeWidth="1.8" markerEnd={`url(#dt-md-d-${uid})`} />
            <rect x="274" y="284" width="120" height="32" rx="7" fill={DEEP_BLUE} />
            <text x="334" y="304" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#FFFFFF">Humidity?</text>
            <rect x="256" y="322" width="42" height="16" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
            <text x="277" y="334" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={DARK_INK}>High</text>
            <rect x="364" y="322" width="48" height="16" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
            <text x="388" y="334" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={DARK_INK}>Normal</text>
            <SvgLeafCountBox cx={252} y={350} w={104} h={56} title="Play?" yes={0} no={1} />
            <SvgLeafCountBox cx={400} y={350} w={104} h={56} title="Play?" yes={1} no={0} />
          </svg>
        </div>

        <div className="max-w-lg mx-auto text-center space-y-4 text-sm sm:text-[15px] text-[#030509] leading-relaxed">
          <div>
            <strong className="text-[#205089]">1. Không cần đi qua toàn bộ cây:</strong> chỉ cần vài feature quan trọng
            <br />là đủ chốt nhãn (như <code>#1</code> qua <code>Overcast</code> dù thiếu <code>Humidity</code>).
          </div>
          <div>
            <strong className="text-[#205089]">2. Nếu feature bị thiếu:</strong> <strong>skip không đếm</strong> record đó (như <code>#3</code>),
            <br />hoặc về sau dùng <strong>Surrogate Split</strong> / <strong>Default Direction</strong>.
          </div>
        </div>
      </div>
    </div>
  );
}

export function DtTheory2Visual({ slide, assetPath }: { slide: DtTheory2Slide; assetPath?: string }) {
  const uid = useId().replaceAll(':', '');
  switch (slide) {
    case 'supervised-vs-unsupervised': return <SupervisedVsUnsupervisedSlide uid={uid} />;
    case 'regression-vs-classification': return <RegressionVsClassificationSlide uid={uid} />;
    case 'learning-by-examples': return <LearningByExamplesSlide uid={uid} />;
    case 'gini-origin': return <GiniOriginSlide uid={uid} assetPath={assetPath} />;
    case 'entropy-origin': return <EntropyOriginSlide uid={uid} />;
    case 'gini-vs-entropy-curves': return <GiniVsEntropyCurvesSlide uid={uid} />;
    case 'missing-data': return <MissingDataSlide uid={uid} />;
  }
}
