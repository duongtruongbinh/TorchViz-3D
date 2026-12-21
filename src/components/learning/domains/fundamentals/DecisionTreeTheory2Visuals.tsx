import type { ReactNode } from 'react';
import { useId, useState } from 'react';
import { BlockMath, InlineMath, LessonImage } from '../../learningMdxComponents';
import { ACCENT_RED, DARK_INK, DEEP_BLUE, LEAF_GREEN, SvgArrowMarker, SvgLeafCountBox } from './decisionTreePrimitives';

const ENTROPY_RED = '#B91C1C';
const DEFAULT_GINI_PORTRAIT_ASSET = 'fundamentals/dt_corrado_gini.png';

export type DtTheory2Slide =
  | 'supervised-vs-unsupervised'
  | 'regression-vs-classification'
  | 'learning-by-examples'
  | 'missing-data'
  | 'gini-origin'
  | 'entropy-origin'
  | 'gini-vs-entropy-curves'
  | 'boolean-expressiveness'
  | 'xor-step-1'
  | 'xor-step-2'
  | 'xor-step-3'
  | 'xor-step-4'
  | 'dt-inductive-bias'
  | 'pros-and-cons'
  | 'other-inductive-biases'
  | 'eval-train-vs-test'
  | 'overfitting-deep-tree'
  | 'overfit-test-eval'
  | 'pruning-control'
  | 'validation-selection-bias'
  | 'mdl-intro'
  | 'mdl-step-model'
  | 'mdl-step-data'
  | 'mdl-compare'
  | 'geometry-and-traps'
  | 'noise-features-vs-knn';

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
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        <strong className="text-[#205089]">Learning by Examples</strong> nghĩa là thuật toán tự học luật từ các ví dụ mẫu{' '}
        <code>(x, y)</code> thay vì con người viết tay <code>if-else</code>.
      </div>
      <svg viewBox="0 0 640 220" className="w-full max-w-2xl mx-auto h-auto" role="img" aria-label="Học Decision Tree trực tiếp từ bảng tập ví dụ">
        <defs>
          <SvgArrowMarker id={`dt-lbe-only-${uid}`} color={DEEP_BLUE} />
        </defs>
        <rect x="20" y="10" width="220" height="200" rx="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
        <rect x="20" y="10" width="220" height="32" rx="9" fill={DEEP_BLUE} />
        <text x="130" y="31" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Tập ví dụ (x, y)</text>
        {LBE_EXAMPLES.map(([x, y], i) => (
          <g key={i}>
            <line x1="20" y1={42 + i * 33} x2="240" y2={42 + i * 33} stroke="#E2E8F0" strokeWidth="1.1" />
            <text x="104" y={64 + i * 33} textAnchor="middle" fontSize="12.5" fill={DARK_INK}>{x}</text>
            <text x="204" y={64 + i * 33} textAnchor="middle" fontSize="13" fontWeight="700" fill={DEEP_BLUE}>{y}</text>
          </g>
        ))}

        <line x1="262" y1="110" x2="348" y2="110" stroke={DEEP_BLUE} strokeWidth="2.6" markerEnd={`url(#dt-lbe-only-${uid})`} />

        <line x1="490" y1="84" x2="424" y2="144" stroke={DARK_INK} strokeWidth="2.2" />
        <line x1="490" y1="84" x2="556" y2="144" stroke={DARK_INK} strokeWidth="2.2" />
        <rect x="434" y="48" width="112" height="36" rx="8" fill={DEEP_BLUE} />
        <text x="490" y="71" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">Root</text>
        <rect x="382" y="144" width="84" height="36" rx="8" fill="#ECFDF5" stroke={LEAF_GREEN} strokeWidth="2" />
        <text x="424" y="167" textAnchor="middle" fontSize="14" fontWeight="700" fill={LEAF_GREEN}>Yes</text>
        <rect x="514" y="144" width="84" height="36" rx="8" fill="#FEF2F2" stroke={ACCENT_RED} strokeWidth="2" />
        <text x="556" y="167" textAnchor="middle" fontSize="14" fontWeight="700" fill={ACCENT_RED}>No</text>
      </svg>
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
  ['0.5', 0.5],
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
    <div className="my-4 w-full space-y-6">
      <div className="max-w-3xl mx-auto space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label htmlFor={`${uid}-purity-slider`} className="text-sm font-semibold text-[#030509] tabular-nums">
            Tỷ lệ lớp <span className="text-[#205089]">p(+) = {pPos.toFixed(2)}</span>{' '}
            <span className="text-[#64748B] font-normal">· p(-) = {(1 - pPos).toFixed(2)}</span>
          </label>
          <div className="flex items-center gap-1">
            {PURITY_PRESETS.map(([label, val]) => (
              <button
                key={val}
                type="button"
                onClick={() => setPPos(val)}
                className={`px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  Math.abs(pPos - val) < 0.005
                    ? 'bg-[#205089] text-[#FFFFFF]'
                    : 'text-[#64748B] hover:bg-[#EFF6FF] hover:text-[#205089]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <input
            id={`${uid}-purity-slider`}
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={pPos}
            onChange={(e) => setPPos(parseFloat(e.target.value))}
            className="flex-1 accent-[#205089] cursor-pointer"
          />
          <div className="flex items-center gap-1.5 shrink-0" title="Mô phỏng 10 mẫu trong node">
            {Array.from({ length: 10 }, (_, idx) => {
              const isPos = idx < posCount;
              return (
                <span
                  key={idx}
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold ${
                    isPos ? 'bg-[#DBEAFE] text-[#205089]' : 'bg-[#FEE2E2] text-[#B91C1C]'
                  }`}
                >
                  {isPos ? '+' : '−'}
                </span>
              );
            })}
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

// ============================================================
// Slide 8: Boolean Expressiveness (AND, OR, XOR) & XOR Trap
// ============================================================
const XOR_TABLE = [
  ['T', 'T', 'False', false],
  ['T', 'F', 'True', true],
  ['F', 'T', 'True', true],
  ['F', 'F', 'False', false],
] as const;

// ============================================================
// Slide 8: Boolean Expressiveness (XOR: Linear vs Decision Tree)
// ============================================================
function BooleanExpressivenessSlide({ uid }: { uid: string }) {
  const leftClip = `dt-xor-l-${uid}`;
  const rightClip = `dt-xor-r-${uid}`;
  return (
    <div className="my-4 w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-end max-w-4xl mx-auto">
        <div>
          <svg viewBox="0 0 240 160" className="w-full max-w-[300px] mx-auto h-auto" role="img" aria-label="Đường thẳng tuyến tính chia 2 vùng trên 4 điểm XOR">
            <defs>
              <clipPath id={leftClip}>
                <rect x="12" y="12" width="216" height="136" rx="10" />
              </clipPath>
            </defs>
            <g clipPath={`url(#${leftClip})`}>
              <rect x="12" y="12" width="216" height="136" fill="#FEF2F2" />
              <polygon points="12,12 156,12 12,116" fill="#ECFDF5" />
              <line x1="12" y1="116" x2="156" y2="12" stroke={ACCENT_RED} strokeWidth="2.4" strokeDasharray="6 4" />
            </g>
            <rect x="12" y="12" width="216" height="136" rx="10" fill="none" stroke="#CBD5E1" strokeWidth="1.4" />
            <circle cx="66" cy="46" r="16" fill="#DCFCE7" stroke={LEAF_GREEN} strokeWidth="2.2" />
            <text x="66" y="51" textAnchor="middle" fontSize="13" fontWeight="700" fill={LEAF_GREEN}>T</text>
            <circle cx="174" cy="46" r="16" fill="#FEE2E2" stroke={ACCENT_RED} strokeWidth="2.2" />
            <text x="174" y="51" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACCENT_RED}>F</text>
            <circle cx="66" cy="114" r="16" fill="#FEE2E2" stroke={ACCENT_RED} strokeWidth="2.2" />
            <text x="66" y="119" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACCENT_RED}>F</text>
            <circle cx="174" cy="114" r="16" fill="#DCFCE7" stroke={LEAF_GREEN} strokeWidth="2.2" />
            <text x="174" y="119" textAnchor="middle" fontSize="13" fontWeight="700" fill={LEAF_GREEN}>T</text>
          </svg>
        </div>

        <div className="space-y-5">
          <div className="text-center font-normal text-[#030509] leading-relaxed" style={{ fontSize: '19px' }}>
            <strong className="text-[#205089]">Decision Tree</strong> biểu diễn được{' '}
            <strong className="text-[#205089]">MỌI</strong> hàm logic rời rạc, kể cả{' '}
            <strong className="text-[#205089]">XOR</strong> mà một đường thẳng tuyến tính không tách được.
          </div>
          <svg viewBox="0 0 240 160" className="w-full max-w-[300px] mx-auto h-auto" role="img" aria-label="Decision Tree chia 4 vùng thuần nhất trên 4 điểm XOR">
            <defs>
              <clipPath id={rightClip}>
                <rect x="12" y="12" width="216" height="136" rx="10" />
              </clipPath>
            </defs>
            <g clipPath={`url(#${rightClip})`}>
              <rect x="12" y="12" width="108" height="68" fill="#ECFDF5" />
              <rect x="120" y="12" width="108" height="68" fill="#FEF2F2" />
              <rect x="12" y="80" width="108" height="68" fill="#FEF2F2" />
              <rect x="120" y="80" width="108" height="68" fill="#ECFDF5" />
              <line x1="120" y1="12" x2="120" y2="148" stroke={DEEP_BLUE} strokeWidth="2.4" strokeDasharray="5 3" />
              <line x1="12" y1="80" x2="228" y2="80" stroke={DEEP_BLUE} strokeWidth="2.4" strokeDasharray="5 3" />
            </g>
            <rect x="12" y="12" width="216" height="136" rx="10" fill="none" stroke="#CBD5E1" strokeWidth="1.4" />
            <circle cx="66" cy="46" r="16" fill="#DCFCE7" stroke={LEAF_GREEN} strokeWidth="2.2" />
            <text x="66" y="51" textAnchor="middle" fontSize="13" fontWeight="700" fill={LEAF_GREEN}>T</text>
            <circle cx="174" cy="46" r="16" fill="#FEE2E2" stroke={ACCENT_RED} strokeWidth="2.2" />
            <text x="174" y="51" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACCENT_RED}>F</text>
            <circle cx="66" cy="114" r="16" fill="#FEE2E2" stroke={ACCENT_RED} strokeWidth="2.2" />
            <text x="66" y="119" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACCENT_RED}>F</text>
            <circle cx="174" cy="114" r="16" fill="#DCFCE7" stroke={LEAF_GREEN} strokeWidth="2.2" />
            <text x="174" y="119" textAnchor="middle" fontSize="13" fontWeight="700" fill={LEAF_GREEN}>T</text>
          </svg>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Slides 9–11: XOR 3-Step Progression (H = 1 -> IG = 0 -> Depth 2)
// ============================================================
function XorTruthTableCompact() {
  return (
    <table className="w-full max-w-[240px] mx-auto text-center text-sm border border-[#CBD5E1] rounded-lg overflow-hidden">
      <thead>
        <tr className="bg-[#205089] text-[#FFFFFF]">
          <th className="py-2">X₁</th>
          <th className="py-2">X₂</th>
          <th className="py-2">XOR</th>
        </tr>
      </thead>
      <tbody className="bg-[#FFFFFF]">
        {XOR_TABLE.map(([x1, x2, out, isTrue], idx) => (
          <tr key={idx} className="border-t border-[#E2E8F0]">
            <td className="py-2 font-medium text-[#030509]">{x1}</td>
            <td className="py-2 font-medium text-[#030509]">{x2}</td>
            <td className={`py-2 font-bold ${isTrue ? 'text-[#15803D]' : 'text-[#DC2626]'}`}>{out}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function XorStep1Slide() {
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Bảng chân trị <strong className="text-[#205089]">XOR</strong> gồm bốn dòng cân bằng hai True và hai False, nên độ hỗn loạn ban đầu bằng{' '}
        <strong className="text-[#205089]">1</strong>.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-3xl mx-auto">
        <XorTruthTableCompact />
        <div className="text-center text-3xl sm:text-4xl font-bold text-[#030509] tabular-nums">
          Entropy = 1.0
        </div>
      </div>
    </div>
  );
}

function XorStep2Slide({ uid }: { uid: string }) {
  const arrBlue = `dt-xor-b-${uid}`;
  const arrSlate = `dt-xor-s-${uid}`;
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Tách theo <strong className="text-[#205089]">X₁</strong>,{' '}
        <strong className="text-[#205089]">Information Gain bằng 0</strong>.
      </div>

      <svg viewBox="0 0 760 250" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Bảng chân trị XOR nối mũi tên sang cây 1 tầng tách theo X1 với IG bằng 0">
        <defs>
          <SvgArrowMarker id={arrBlue} color={DEEP_BLUE} />
          <SvgArrowMarker id={arrSlate} color="#475569" />
        </defs>

        {/* Left: XOR Truth Table */}
        <rect x="18" y="28" width="210" height="178" rx="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
        <rect x="18" y="28" width="210" height="34" rx="9" fill={DEEP_BLUE} />
        <text x="53" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">X₁</text>
        <text x="113" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF" opacity="0.35">X₂</text>
        <text x="183" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">XOR</text>
        {XOR_TABLE.map(([x1, x2, out, isTrue], idx) => (
          <g key={idx}>
            <line x1="18" y1={62 + idx * 36} x2="228" y2={62 + idx * 36} stroke="#E2E8F0" strokeWidth="1" />
            <text x="53" y={85 + idx * 36} textAnchor="middle" fontSize="13" fontWeight="500" fill={DARK_INK}>{x1}</text>
            <text x="113" y={85 + idx * 36} textAnchor="middle" fontSize="13" fontWeight="500" fill={DARK_INK} opacity="0.28">{x2}</text>
            <text x="183" y={85 + idx * 36} textAnchor="middle" fontSize="13" fontWeight="700" fill={isTrue ? LEAF_GREEN : ACCENT_RED}>{out}</text>
          </g>
        ))}

        {/* Highlight loops around X1 = T (rows 0-1) and X1 = F (rows 2-3) */}
        <rect x="22" y="65" width="202" height="66" rx="10" fill="none" stroke={DEEP_BLUE} strokeWidth="2.2" />
        <rect x="22" y="137" width="202" height="66" rx="10" fill="none" stroke="#475569" strokeWidth="2.2" />

        {/* Arrows from loops to corresponding leaves */}
        <path d="M 226 98 Q 294 98 358 126" fill="none" stroke={DEEP_BLUE} strokeWidth="2.2" markerEnd={`url(#${arrBlue})`} />
        <path d="M 226 178 C 360 206, 610 206, 654 164" fill="none" stroke="#475569" strokeWidth="2.2" markerEnd={`url(#${arrSlate})`} />

        {/* Right: 1-level Tree */}
        <line x1="550" y1="48" x2="442" y2="102" stroke={DARK_INK} strokeWidth="2.2" />
        <line x1="550" y1="48" x2="658" y2="102" stroke={DARK_INK} strokeWidth="2.2" />

        <rect x="492" y="14" width="116" height="34" rx="8" fill={DEEP_BLUE} />
        <text x="550" y="36" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">X₁</text>

        <text x="478" y="78" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={DARK_INK}>T</text>
        <text x="622" y="78" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={DARK_INK}>F</text>

        <rect x="366" y="102" width="152" height="54" rx="8" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="2" />
        <text x="442" y="125" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={DARK_INK}>1T, 1F</text>
        <text x="442" y="145" textAnchor="middle" fontSize="12" fill={ACCENT_RED}>Entropy = 1.0</text>

        <rect x="582" y="102" width="152" height="54" rx="8" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
        <text x="658" y="125" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={DARK_INK}>1T, 1F</text>
        <text x="658" y="145" textAnchor="middle" fontSize="12" fill={ACCENT_RED}>Entropy = 1.0</text>

        <text x="550" y="238" textAnchor="middle" fontSize="15" fontWeight="700" fill={ACCENT_RED}>IG(X₁) = 1 − 1 = 0</text>
      </svg>
    </div>
  );
}

function XorStep3Slide() {
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Tách tiếp theo <strong className="text-[#205089]">X₂</strong> ở tầng hai, cả bốn nút lá đều thuần khiết hoàn toàn.
      </div>

      <svg viewBox="0 0 760 250" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Bảng chân trị XOR và cây độ sâu 2 với bốn nút lá thuần khiết Entropy bằng 0">
        {/* Left table: dim X1 column, keep X2 & XOR focused */}
        <rect x="18" y="28" width="210" height="178" rx="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
        <rect x="18" y="28" width="210" height="34" rx="9" fill={DEEP_BLUE} />
        <text x="53" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF" opacity="0.35">X₁</text>
        <text x="113" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">X₂</text>
        <text x="183" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">XOR</text>
        {XOR_TABLE.map(([x1, x2, out, isTrue], idx) => (
          <g key={idx}>
            <line x1="18" y1={62 + idx * 36} x2="228" y2={62 + idx * 36} stroke="#E2E8F0" strokeWidth="1" />
            <text x="53" y={85 + idx * 36} textAnchor="middle" fontSize="13" fontWeight="500" fill={DARK_INK} opacity="0.28">{x1}</text>
            <text x="113" y={85 + idx * 36} textAnchor="middle" fontSize="13" fontWeight="500" fill={DARK_INK}>{x2}</text>
            <text x="183" y={85 + idx * 36} textAnchor="middle" fontSize="13" fontWeight="700" fill={isTrue ? LEAF_GREEN : ACCENT_RED}>{out}</text>
          </g>
        ))}

        {/* Dimmed context: Level 1 (X1) */}
        <g opacity="0.28">
          <line x1="530" y1="46" x2="424" y2="96" stroke={DARK_INK} strokeWidth="2.2" />
          <line x1="530" y1="46" x2="636" y2="96" stroke={DARK_INK} strokeWidth="2.2" />
          <rect x="476" y="14" width="108" height="32" rx="8" fill={DEEP_BLUE} />
          <text x="530" y="35" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">X₁</text>
          <text x="462" y="74" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={DARK_INK}>T</text>
          <text x="598" y="74" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={DARK_INK}>F</text>
        </g>

        {/* Focused: Level 2 (X2) -> 4 pure leaves */}
        <line x1="424" y1="130" x2="366" y2="174" stroke={DARK_INK} strokeWidth="2" />
        <line x1="424" y1="130" x2="482" y2="174" stroke={DARK_INK} strokeWidth="2" />
        <line x1="636" y1="130" x2="578" y2="174" stroke={DARK_INK} strokeWidth="2" />
        <line x1="636" y1="130" x2="694" y2="174" stroke={DARK_INK} strokeWidth="2" />

        <rect x="376" y="96" width="96" height="34" rx="8" fill={DEEP_BLUE} />
        <text x="424" y="118" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">X₂</text>

        <rect x="588" y="96" width="96" height="34" rx="8" fill={DEEP_BLUE} />
        <text x="636" y="118" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">X₂</text>

        <text x="380" y="158" textAnchor="middle" fontSize="11.5" fill="#475569">T</text>
        <text x="468" y="158" textAnchor="middle" fontSize="11.5" fill="#475569">F</text>
        <text x="592" y="158" textAnchor="middle" fontSize="11.5" fill="#475569">T</text>
        <text x="680" y="158" textAnchor="middle" fontSize="11.5" fill="#475569">F</text>

        <rect x="330" y="174" width="72" height="34" rx="7" fill="#FEF2F2" stroke={ACCENT_RED} strokeWidth="2" />
        <text x="366" y="196" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACCENT_RED}>False</text>

        <rect x="446" y="174" width="72" height="34" rx="7" fill="#ECFDF5" stroke={LEAF_GREEN} strokeWidth="2" />
        <text x="482" y="196" textAnchor="middle" fontSize="13" fontWeight="700" fill={LEAF_GREEN}>True</text>

        <rect x="542" y="174" width="72" height="34" rx="7" fill="#ECFDF5" stroke={LEAF_GREEN} strokeWidth="2" />
        <text x="578" y="196" textAnchor="middle" fontSize="13" fontWeight="700" fill={LEAF_GREEN}>True</text>

        <rect x="658" y="174" width="72" height="34" rx="7" fill="#FEF2F2" stroke={ACCENT_RED} strokeWidth="2" />
        <text x="694" y="196" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACCENT_RED}>False</text>

        <text x="530" y="238" textAnchor="middle" fontSize="15" fontWeight="700" fill={LEAF_GREEN}>Entropy = 0</text>
      </svg>
    </div>
  );
}

function XorFocusedTreeSvg({ focus }: { focus: 'level1' | 'level2' }) {
  const l1Opacity = focus === 'level1' ? 1 : 0.25;
  const l2Opacity = focus === 'level2' ? 1 : 0.25;
  return (
    <svg
      viewBox="0 0 430 232"
      className="w-full max-w-[360px] mx-auto h-auto"
      role="img"
      aria-label={focus === 'level1' ? 'Cây XOR nhấn mạnh tầng 1 với IG bằng 0' : 'Cây XOR nhấn mạnh tầng 2 với Entropy bằng 0'}
    >
      {/* Level 1 */}
      <g opacity={l1Opacity}>
        <line x1="215" y1="42" x2="112" y2="92" stroke={DARK_INK} strokeWidth="2.2" />
        <line x1="215" y1="42" x2="318" y2="92" stroke={DARK_INK} strokeWidth="2.2" />
        <rect x="161" y="10" width="108" height="32" rx="8" fill={DEEP_BLUE} />
        <text x="215" y="31" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">X₁</text>
        <text x="148" y="70" textAnchor="middle" fontSize="12" fontWeight="600" fill={DARK_INK}>T</text>
        <text x="282" y="70" textAnchor="middle" fontSize="12" fontWeight="600" fill={DARK_INK}>F</text>
        {focus === 'level1' && (
          <text x="292" y="31" textAnchor="start" fontSize="13" fontWeight="700" fill={ACCENT_RED}>IG = 0</text>
        )}
      </g>

      {/* Level 2 */}
      <g opacity={l2Opacity}>
        <line x1="112" y1="126" x2="54" y2="170" stroke={DARK_INK} strokeWidth="2" />
        <line x1="112" y1="126" x2="170" y2="170" stroke={DARK_INK} strokeWidth="2" />
        <line x1="318" y1="126" x2="260" y2="170" stroke={DARK_INK} strokeWidth="2" />
        <line x1="318" y1="126" x2="376" y2="170" stroke={DARK_INK} strokeWidth="2" />

        <rect x="64" y="92" width="96" height="34" rx="8" fill={DEEP_BLUE} />
        <text x="112" y="114" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">X₂</text>

        <rect x="270" y="92" width="96" height="34" rx="8" fill={DEEP_BLUE} />
        <text x="318" y="114" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">X₂</text>

        <text x="68" y="154" textAnchor="middle" fontSize="11.5" fill="#475569">T</text>
        <text x="156" y="154" textAnchor="middle" fontSize="11.5" fill="#475569">F</text>
        <text x="274" y="154" textAnchor="middle" fontSize="11.5" fill="#475569">T</text>
        <text x="362" y="154" textAnchor="middle" fontSize="11.5" fill="#475569">F</text>

        <rect x="18" y="170" width="72" height="34" rx="7" fill="#FEF2F2" stroke={ACCENT_RED} strokeWidth="2" />
        <text x="54" y="192" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACCENT_RED}>False</text>

        <rect x="134" y="170" width="72" height="34" rx="7" fill="#ECFDF5" stroke={LEAF_GREEN} strokeWidth="2" />
        <text x="170" y="192" textAnchor="middle" fontSize="13" fontWeight="700" fill={LEAF_GREEN}>True</text>

        <rect x="224" y="170" width="72" height="34" rx="7" fill="#ECFDF5" stroke={LEAF_GREEN} strokeWidth="2" />
        <text x="260" y="192" textAnchor="middle" fontSize="13" fontWeight="700" fill={LEAF_GREEN}>True</text>

        <rect x="340" y="170" width="72" height="34" rx="7" fill="#FEF2F2" stroke={ACCENT_RED} strokeWidth="2" />
        <text x="376" y="192" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACCENT_RED}>False</text>

        {focus === 'level2' && (
          <text x="215" y="226" textAnchor="middle" fontSize="14" fontWeight="700" fill={LEAF_GREEN}>Entropy = 0</text>
        )}
      </g>
    </svg>
  );
}

function XorStep4Slide() {
  return (
    <div className="my-4 w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 items-center max-w-4xl mx-auto">
        {/* A: Tree highlight level 1 */}
        <div>
          <XorFocusedTreeSvg focus="level1" />
        </div>

        {/* B: Greedy trap statement */}
        <div className="text-left font-normal text-[#030509] leading-relaxed" style={{ fontSize: '19px' }}>
          Đây gọi là <strong className="text-[#205089]">bẫy tham lam (greedy)</strong> của ID3 vì thuật toán chỉ nhìn một bước và không duyệt hết mọi cây.
        </div>

        {/* C: IG = 0 looks useless, yet level 2 is pure */}
        <div className="text-left font-normal text-[#030509] leading-relaxed" style={{ fontSize: '19px' }}>
          Thấy <strong className="text-[#205089]">IG = 0</strong> ở tầng đầu dễ tưởng vô dụng, nhưng tách tiếp tầng hai vẫn thuần khiết hoàn toàn.
        </div>

        {/* D: Tree highlight level 2 */}
        <div>
          <XorFocusedTreeSvg focus="level2" />
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Slide 13: Inductive Bias of Decision Tree (Occam's Razor)
// ============================================================
function DtInductiveBiasSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Chiến lược tìm kiếm tham lam ưu tiên <strong className="text-[#205089]">cây ngắn gọn</strong> theo{' '}
        <strong className="text-[#205089]">Occam&apos;s Razor</strong> chính là{' '}
        <strong className="text-[#205089]">Inductive Bias</strong> của ID3.
      </div>

      <svg viewBox="0 0 920 272" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Inductive Bias của Decision Tree chọn cây ngắn gọn thay vì cây sâu rườm rà">
        <defs>
          <SvgArrowMarker id={`dt-ib-main-${uid}`} color={DEEP_BLUE} />
          <SvgArrowMarker id={`dt-ib-muted-${uid}`} color="#94A3B8" />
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
        <path d="M 230 120 Q 278 80 326 74" fill="none" stroke={DEEP_BLUE} strokeWidth="2.4" markerEnd={`url(#dt-ib-main-${uid})`} />
        <path d="M 230 150 Q 278 196 326 206" fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="5 4" markerEnd={`url(#dt-ib-muted-${uid})`} />

        <rect x="338" y="10" width="566" height="122" rx="10" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="2.2" />
        <line x1="426" y1="56" x2="388" y2="92" stroke={DARK_INK} strokeWidth="2" />
        <line x1="426" y1="56" x2="464" y2="92" stroke={DARK_INK} strokeWidth="2" />
        <rect x="394" y="28" width="64" height="28" rx="6" fill={DEEP_BLUE} />
        <text x="426" y="47" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#FFFFFF">Root</text>
        <rect x="362" y="92" width="52" height="26" rx="6" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="1.6" />
        <text x="388" y="109" textAnchor="middle" fontSize="12" fontWeight="700" fill={DEEP_BLUE}>Yes</text>
        <rect x="438" y="92" width="52" height="26" rx="6" fill="#FFFFFF" stroke="#475569" strokeWidth="1.6" />
        <text x="464" y="109" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">No</text>
        <text x="518" y="64" fontSize="16" fontWeight="700" fill={DEEP_BLUE}>Cây ngắn gọn</text>
        <text x="518" y="92" fontSize="13.5" fill="#475569">Ưu tiên đặc trưng IG cao gần gốc</text>

        <g opacity="0.32">
          <rect x="338" y="148" width="566" height="114" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
          {[[426, 180, 394, 204], [426, 180, 458, 204], [394, 218, 374, 242], [394, 218, 414, 242], [458, 218, 440, 242], [458, 218, 478, 242]].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#64748B" strokeWidth="1.6" />
          ))}
          <rect x="402" y="162" width="48" height="18" rx="4" fill="#64748B" />
          <rect x="376" y="202" width="36" height="16" rx="4" fill="#64748B" />
          <rect x="440" y="202" width="36" height="16" rx="4" fill="#64748B" />
          {[364, 404, 430, 468].map((lx) => <rect key={lx} x={lx} y="240" width="22" height="16" rx="3" fill="#94A3B8" />)}
          <text x="518" y="196" fontSize="16" fontWeight="700" fill="#475569">Cây sâu rườm rà</text>
          <text x="518" y="224" fontSize="13.5" fill="#475569">Chia vụn từng mẫu lẻ</text>
        </g>
      </svg>
    </div>
  );
}

// ============================================================
// Slide 14: Pros and Cons of Decision Tree
// ============================================================
const DT_PROS = [
  'Dễ đọc, dễ diễn giải',
  'Biểu diễn mọi hàm rời rạc',
  'Xử lý Missing Data và cột nhiễu',
] as const;

const DT_CONS = [
  'Dễ Overfitting khi cây sâu',
  'Tham lam, không đảm bảo tối ưu',
  'Bẫy High-Cardinality (Order ID)',
] as const;

function ProsAndConsSlide() {
  return (
    <div className="my-4 w-full space-y-8">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        <strong className="text-[#205089]">Decision Tree</strong> dễ diễn giải và xử lý linh hoạt nhiều kiểu dữ liệu, nhưng dễ{' '}
        <strong className="text-[#205089]">Overfitting</strong> và tìm kiếm tham lam không đảm bảo tối ưu.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto md:divide-x md:divide-[#E2E8F0]">
        <div className="py-2 md:pr-10 space-y-3.5">
          {DT_PROS.map((item) => (
            <div key={item} className="flex items-center gap-3 text-[15.5px] text-[#030509]">
              <svg viewBox="0 0 20 20" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
                <path d="M4.5 10.5L8.2 14.2L15.8 6.2" stroke="#15803D" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="py-2 pt-6 md:pt-2 md:pl-10 space-y-3.5">
          {DT_CONS.map((item) => (
            <div key={item} className="flex items-center gap-3 text-[15.5px] text-[#030509]">
              <svg viewBox="0 0 20 20" className="w-5 h-5 shrink-0" fill="none" aria-hidden="true">
                <path d="M5.5 5.5L14.5 14.5M14.5 5.5L5.5 14.5" stroke="#B91C1C" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Slide 15: Other Inductive Biases
// ============================================================
function OtherInductiveBiasesSlide() {
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Mỗi họ mô hình mang một <strong className="text-[#205089]">Inductive Bias</strong> khác nhau phù hợp với từng cấu trúc dữ liệu.
      </div>
      <div className="space-y-4 max-w-3xl mx-auto w-full">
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
          Dữ liệu biến thiên theo đường thẳng → <strong className="text-[#205089]">Linear Regression</strong>.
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
          Các điểm gần nhau thường cùng nhãn → <strong className="text-[#205089]">k-NN</strong>.
        </InductiveBiasRow>

        <InductiveBiasRow
          ariaLabel="Dữ liệu ảnh có cấu trúc cục bộ"
          svg={
            <>
              {[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => (
                <rect key={`${r}-${c}`} x={34 + c * 29} y={14 + r * 18} width="25" height="15" rx="2" fill={(r === 1 || r === 2) && (c === 1 || c === 2) ? '#DBEAFE' : '#FFFFFF'} stroke="#CBD5E1" strokeWidth="1" />
              )))}
              <rect x="61" y="30" width="58" height="37" rx="3.5" fill="none" stroke={DEEP_BLUE} strokeWidth="2.2" />
            </>
          }
        >
          Đặc trưng ảnh mang tính cục bộ và tịnh tiến → <strong className="text-[#205089]">CNN</strong>.
        </InductiveBiasRow>

        <InductiveBiasRow
          ariaLabel="SGD ưu tiên hội tụ vào cực tiểu phẳng"
          svg={
            <>
              <path d="M 18 24 Q 36 26 44 76 Q 52 26 70 28 Q 84 30 96 68 Q 124 84 152 68 Q 160 40 166 24" fill="none" stroke={DEEP_BLUE} strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="44" cy="76" r="3.5" fill="#94A3B8" />
              <text x="44" y="90" textAnchor="middle" fontSize="8.5" fill="#64748B">Nhọn</text>
              <circle cx="124" cy="76" r="4" fill={DEEP_BLUE} />
              <text x="124" y="90" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={DEEP_BLUE}>Phẳng</text>
            </>
          }
        >
          <strong className="text-[#205089]">SGD</strong> ưu tiên hội tụ vào <strong>cực tiểu phẳng (flat minima)</strong>.
        </InductiveBiasRow>
      </div>
    </div>
  );
}

// ============================================================
// Slide 15: Evaluating Decision Trees (Train Error vs Test Error)
// ============================================================
function EvalTrainVsTestSlide({ uid }: { uid: string }) {
  const arrMuted = `dt-ev-m-${uid}`;
  const arrBlue = `dt-ev-b-${uid}`;
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Với Classification Tree, ta đánh giá bằng <strong className="text-[#205089]">Accuracy</strong> và{' '}
        <strong className="text-[#205089]">Error = 1 − Accuracy</strong> trên{' '}
        <strong className="text-[#205089]">Test Set</strong> chưa từng thấy.
      </div>

      <svg viewBox="0 0 680 180" className="w-full max-w-3xl mx-auto h-auto" role="img" aria-label="Tách dữ liệu thành Train Set để đo Training Error và Test Set để đo Test Error">
        <defs>
          <SvgArrowMarker id={arrMuted} color="#64748B" />
          <SvgArrowMarker id={arrBlue} color={DEEP_BLUE} />
        </defs>

        {/* Dataset source */}
        <rect x="16" y="66" width="128" height="48" rx="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.8" />
        <text x="80" y="95" textAnchor="middle" fontSize="14" fontWeight="700" fill={DARK_INK}>Dữ liệu</text>

        {/* Top branch: Train Set -> Training Error (muted) */}
        <g opacity="0.45">
          <path d="M 146 82 Q 190 42 238 42" fill="none" stroke="#64748B" strokeWidth="2" markerEnd={`url(#${arrMuted})`} />
          <rect x="246" y="18" width="150" height="48" rx="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
          <text x="321" y="47" textAnchor="middle" fontSize="14" fontWeight="600" fill="#475569">Train Set</text>
          <line x1="398" y1="42" x2="474" y2="42" stroke="#64748B" strokeWidth="2" markerEnd={`url(#${arrMuted})`} />
          <rect x="482" y="18" width="182" height="48" rx="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />
          <text x="573" y="47" textAnchor="middle" fontSize="14" fontWeight="600" fill="#475569">Training Error</text>
        </g>

        {/* Bottom branch: Test Set -> Test Error (focused) */}
        <path d="M 146 98 Q 190 138 238 138" fill="none" stroke={DEEP_BLUE} strokeWidth="2.4" markerEnd={`url(#${arrBlue})`} />
        <rect x="246" y="114" width="150" height="48" rx="9" fill={DEEP_BLUE} />
        <text x="321" y="143" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">Test Set</text>
        <line x1="398" y1="138" x2="474" y2="138" stroke={DEEP_BLUE} strokeWidth="2.4" markerEnd={`url(#${arrBlue})`} />
        <rect x="482" y="114" width="182" height="48" rx="9" fill="#EFF6FF" stroke={DEEP_BLUE} strokeWidth="2.2" />
        <text x="573" y="143" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={DEEP_BLUE}>Test Error</text>
      </svg>

      <div className="text-center text-lg sm:text-xl text-[#030509]">
        <BlockMath formula="\text{Error} = 1 - \text{Accuracy}" />
      </div>
    </div>
  );
}

// ============================================================
// Slide 16: Overfitting in Deep Trees (Many Fragmented Leaves)
// ============================================================
function OverfittingDeepTreeSlide() {
  const l3Nodes = [80, 225, 370, 515, 660];
  const l4Leaves = [44, 116, 189, 261, 334, 406, 479, 551, 624, 696];
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Khi cây mọc quá sâu với quá nhiều nút lá để khớp từng mẫu nhiễu, mô hình bị{' '}
        <strong className="text-[#205089]">Overfitting</strong> dù lỗi huấn luyện bằng 0.
      </div>

      <svg viewBox="0 0 740 264" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Cây Decision Tree sâu 4 tầng với nhiều nút lá vụn minh họa Overfitting">
        {/* Level 0 -> Level 1 */}
        <line x1="370" y1="34" x2="195" y2="78" stroke={DEEP_BLUE} strokeWidth="2.2" />
        <line x1="370" y1="34" x2="545" y2="78" stroke={DEEP_BLUE} strokeWidth="2.2" />

        {/* Level 1 -> Level 2 */}
        <line x1="195" y1="102" x2="80" y2="142" stroke={ACCENT_RED} strokeWidth="1.8" />
        <line x1="195" y1="102" x2="225" y2="142" stroke={ACCENT_RED} strokeWidth="1.8" />
        <line x1="195" y1="102" x2="370" y2="142" stroke={ACCENT_RED} strokeWidth="1.8" />
        <line x1="545" y1="102" x2="515" y2="142" stroke={ACCENT_RED} strokeWidth="1.8" />
        <line x1="545" y1="102" x2="660" y2="142" stroke={ACCENT_RED} strokeWidth="1.8" />

        {/* Level 2 -> Level 3 (10 fragmented leaves) */}
        {l3Nodes.map((px, i) => (
          <g key={px}>
            <line x1={px} y1="164" x2={l4Leaves[i * 2]} y2="204" stroke={ACCENT_RED} strokeWidth="1.6" />
            <line x1={px} y1="164" x2={l4Leaves[i * 2 + 1]} y2="204" stroke={ACCENT_RED} strokeWidth="1.6" />
          </g>
        ))}

        {/* Level 0 Root */}
        <rect x="328" y="10" width="84" height="26" rx="7" fill={DEEP_BLUE} />
        <text x="370" y="27" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">Root</text>

        {/* Level 1 */}
        <rect x="157" y="78" width="76" height="24" rx="6" fill={DEEP_BLUE} />
        <rect x="507" y="78" width="76" height="24" rx="6" fill={DEEP_BLUE} />

        {/* Level 2 */}
        {l3Nodes.map((x) => (
          <rect key={x} x={x - 32} y="142" width="64" height="22" rx="5" fill="#FFFFFF" stroke={ACCENT_RED} strokeWidth="1.8" />
        ))}

        {/* Level 3: 10 compact Yes|No leaf count boxes */}
        {l4Leaves.map((x, idx) => {
          const isNo = idx % 3 === 0;
          return (
            <g key={x}>
              <rect x={x - 31} y="204" width="62" height="44" rx="7" fill="#FFFFFF" stroke={ACCENT_RED} strokeWidth="1.8" />
              <line x1={x} y1="210" x2={x} y2="242" stroke="#CBD5E1" strokeWidth="1" />
              <text x={x - 15.5} y="220" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#475569">Yes</text>
              <text x={x + 15.5} y="220" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#475569">No</text>
              <text x={x - 15.5} y="238" textAnchor="middle" fontSize="12" fontWeight="700" fill={ACCENT_RED}>{isNo ? 0 : 1}</text>
              <text x={x + 15.5} y="238" textAnchor="middle" fontSize="12" fontWeight="700" fill={ACCENT_RED}>{isNo ? 1 : 0}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ============================================================
// Slide 17: Test Set -> Deep Tree -> Confusion Matrix (Overfit)
// ============================================================
const TEST_SAMPLE_ROWS = [
  ['#1', 'Yes'],
  ['#2', 'No'],
  ['#3', 'Yes'],
  ['#4', 'No'],
] as const;

function OverfitTestEvalSlide({ uid }: { uid: string }) {
  const arrId = `dt-ov-t-${uid}`;
  const miniLeaves = [282, 306, 330, 354, 380, 404, 428, 452];
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Khi đưa <strong className="text-[#205089]">Test Set</strong> đi qua cây quá sâu, nhiều mẫu mới bị dự đoán sai trên{' '}
        <strong className="text-[#205089]">Confusion Matrix</strong> làm{' '}
        <strong className="text-[#205089]">Test Error</strong> tăng vọt.
      </div>

      <svg viewBox="0 0 820 240" className="w-full max-w-4xl mx-auto h-auto" role="img" aria-label="Bảng Test Set đi qua cây sâu tạo ra Confusion Matrix có Test Error 50 phần trăm trong khi bảng Train Set bị làm mờ">
        <defs>
          <SvgArrowMarker id={arrId} color={DEEP_BLUE} />
        </defs>

        {/* Top-left: Dimmed Train Set table */}
        <g opacity="0.25">
          <rect x="14" y="10" width="176" height="66" rx="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
          <rect x="14" y="10" width="176" height="24" rx="8" fill="#64748B" />
          <text x="102" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">Train Set</text>
          <text x="102" y="57" textAnchor="middle" fontSize="12" fontWeight="600" fill="#475569">Train Error = 0%</text>
        </g>

        {/* Bottom-left: Focused Test Set table */}
        <rect x="14" y="96" width="176" height="126" rx="8" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="2" />
        <rect x="14" y="96" width="176" height="28" rx="8" fill={DEEP_BLUE} />
        <text x="102" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">Test Set</text>
        {TEST_SAMPLE_ROWS.map(([id, y], idx) => (
          <g key={id}>
            <line x1="14" y1={124 + idx * 24.5} x2="190" y2={124 + idx * 24.5} stroke="#E2E8F0" strokeWidth="1" />
            <text x="64" y={140 + idx * 24.5} textAnchor="middle" fontSize="11.5" fill={DARK_INK}>{id}</text>
            <text x="140" y={140 + idx * 24.5} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={y === 'Yes' ? LEAF_GREEN : ACCENT_RED}>{y}</text>
          </g>
        ))}

        {/* Arrow 1: Test Set -> Deep Tree */}
        <path d="M 192 158 Q 226 158 256 122" fill="none" stroke={DEEP_BLUE} strokeWidth="2.4" markerEnd={`url(#${arrId})`} />

        {/* Center: Deep Overfit Tree */}
        <line x1="367" y1="44" x2="318" y2="82" stroke={DEEP_BLUE} strokeWidth="2" />
        <line x1="367" y1="44" x2="416" y2="82" stroke={DEEP_BLUE} strokeWidth="2" />
        {[294, 342].map((x) => (
          <line key={x} x1="318" y1="100" x2={x} y2="134" stroke={ACCENT_RED} strokeWidth="1.6" />
        ))}
        {[392, 440].map((x) => (
          <line key={x} x1="416" y1="100" x2={x} y2="134" stroke={ACCENT_RED} strokeWidth="1.6" />
        ))}
        {[294, 342, 392, 440].map((px, i) => (
          <g key={px}>
            <line x1={px} y1="150" x2={miniLeaves[i * 2]} y2="184" stroke={ACCENT_RED} strokeWidth="1.4" />
            <line x1={px} y1="150" x2={miniLeaves[i * 2 + 1]} y2="184" stroke={ACCENT_RED} strokeWidth="1.4" />
          </g>
        ))}
        <rect x="333" y="22" width="68" height="22" rx="6" fill={DEEP_BLUE} />
        <text x="367" y="37" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">Root</text>
        <rect x="292" y="82" width="52" height="18" rx="5" fill={DEEP_BLUE} />
        <rect x="390" y="82" width="52" height="18" rx="5" fill={DEEP_BLUE} />
        {[294, 342, 392, 440].map((x) => (
          <rect key={x} x={x - 18} y="134" width="36" height="16" rx="4" fill="#FFFFFF" stroke={ACCENT_RED} strokeWidth="1.5" />
        ))}
        {miniLeaves.map((x) => (
          <rect key={x} x={x - 9} y="184" width="18" height="18" rx="3" fill="#FFFFFF" stroke={ACCENT_RED} strokeWidth="1.4" />
        ))}

        {/* Arrow 2: Deep Tree -> Confusion Matrix */}
        <line x1="472" y1="116" x2="536" y2="116" stroke={DEEP_BLUE} strokeWidth="2.4" markerEnd={`url(#${arrId})`} />

        {/* Right: 2x2 Confusion Matrix */}
        <text x="702" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="#475569">Predicted</text>
        <text x="657" y="44" textAnchor="middle" fontSize="12" fontWeight="600" fill={DARK_INK}>Yes</text>
        <text x="747" y="44" textAnchor="middle" fontSize="12" fontWeight="600" fill={DARK_INK}>No</text>

        <text x="562" y="114" textAnchor="middle" transform="rotate(-90 562 114)" fontSize="12" fontWeight="700" fill="#475569">Actual</text>
        <text x="596" y="88" textAnchor="middle" fontSize="12" fontWeight="600" fill={DARK_INK}>Yes</text>
        <text x="596" y="148" textAnchor="middle" fontSize="12" fontWeight="600" fill={DARK_INK}>No</text>

        {/* Cells */}
        <rect x="612" y="54" width="90" height="60" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
        <text x="657" y="90" textAnchor="middle" fontSize="18" fontWeight="700" fill={LEAF_GREEN}>1</text>

        <rect x="702" y="54" width="90" height="60" fill="#FEF2F2" stroke="#CBD5E1" strokeWidth="1.4" />
        <text x="747" y="90" textAnchor="middle" fontSize="18" fontWeight="700" fill={ACCENT_RED}>1</text>

        <rect x="612" y="114" width="90" height="60" fill="#FEF2F2" stroke="#CBD5E1" strokeWidth="1.4" />
        <text x="657" y="150" textAnchor="middle" fontSize="18" fontWeight="700" fill={ACCENT_RED}>1</text>

        <rect x="702" y="114" width="90" height="60" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
        <text x="747" y="150" textAnchor="middle" fontSize="18" fontWeight="700" fill={LEAF_GREEN}>1</text>

        <text x="702" y="214" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={ACCENT_RED}>Test Error = 2/4 = 50%</text>
      </svg>
    </div>
  );
}

// ============================================================
// Slide 18: Pruning & Overfitting Controls
// ============================================================
const OVERFIT_CONTROLS = [
  'Giới hạn độ sâu (max_depth)',
  'Cố định số nút lá',
  'Cắt tỉa nhánh (Pruning)',
] as const;

function PruningControlSlide() {
  const miniLeaves = [48, 86, 126, 164, 212, 250, 290, 328];
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Để hạn chế <strong className="text-[#205089]">Overfitting</strong>, ta giới hạn độ sâu, cố định số nút lá hoặc{' '}
        <strong className="text-[#205089]">cắt tỉa (Pruning)</strong> các nhánh mọc thừa.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.25fr_1fr] gap-10 items-center max-w-4xl mx-auto">
        <svg viewBox="0 0 380 218" className="w-full max-w-[390px] mx-auto h-auto" role="img" aria-label="Minh họa cắt tỉa Pruning loại bỏ các nhánh sâu phía dưới">
          {/* Kept upper tree (focused) */}
          <line x1="188" y1="38" x2="106" y2="86" stroke={DEEP_BLUE} strokeWidth="2.4" />
          <line x1="188" y1="38" x2="270" y2="86" stroke={DEEP_BLUE} strokeWidth="2.4" />
          <rect x="148" y="12" width="80" height="28" rx="7" fill={DEEP_BLUE} />
          <text x="188" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">Root</text>
          <rect x="68" y="86" width="76" height="28" rx="7" fill={DEEP_BLUE} />
          <rect x="232" y="86" width="76" height="28" rx="7" fill={DEEP_BLUE} />

          {/* Pruning cut line */}
          <line x1="16" y1="128" x2="364" y2="128" stroke={ACCENT_RED} strokeWidth="2.4" strokeDasharray="7 5" />
          <text x="360" y="122" textAnchor="end" fontSize="11.5" fontWeight="700" fill={ACCENT_RED}>Pruning</text>

          {/* Pruned lower branches (dimmed) */}
          <g opacity="0.22">
            {[67, 145].map((x) => (
              <line key={x} x1="106" y1="114" x2={x} y2="152" stroke="#64748B" strokeWidth="1.8" />
            ))}
            {[231, 309].map((x) => (
              <line key={x} x1="270" y1="114" x2={x} y2="152" stroke="#64748B" strokeWidth="1.8" />
            ))}
            {[67, 145, 231, 309].map((px, i) => (
              <g key={px}>
                <line x1={px} y1="168" x2={miniLeaves[i * 2]} y2="194" stroke="#64748B" strokeWidth="1.4" />
                <line x1={px} y1="168" x2={miniLeaves[i * 2 + 1]} y2="194" stroke="#64748B" strokeWidth="1.4" />
                <rect x={px - 20} y="152" width="40" height="16" rx="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.4" />
              </g>
            ))}
            {miniLeaves.map((x) => (
              <rect key={x} x={x - 10} y="194" width="20" height="16" rx="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.4" />
            ))}
          </g>
        </svg>

        <div className="space-y-4">
          {OVERFIT_CONTROLS.map((item) => (
            <div key={item} className="text-[16.5px] font-medium text-[#030509] pl-3.5 border-l-2 border-[#205089]">
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Slide 19: Validation Selection Bias
// ============================================================
function ValidationSelectionBiasSlide({ uid }: { uid: string }) {
  const arrBlue = `dt-vsb-b-${uid}`;
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Chọn siêu tham số tốt nhất trên <strong className="text-[#205089]">Validation Set</strong> khiến điểm số đó bị{' '}
        <strong className="text-[#205089]">lạc quan quá mức (Selection Bias)</strong>, nên vẫn cần{' '}
        <strong className="text-[#205089]">Test Set</strong> riêng để đánh giá cuối cùng.
      </div>

      <svg viewBox="0 0 700 200" className="w-full max-w-3xl mx-auto h-auto" role="img" aria-label="Validation Selection Bias khi chọn max_depth trên Validation Set so với Test Set">
        <defs>
          <SvgArrowMarker id={arrBlue} color={DEEP_BLUE} />
        </defs>

        {/* Left: 3 max_depth candidates on Validation Set */}
        <g opacity="0.32">
          <rect x="20" y="18" width="236" height="44" rx="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.6" />
          <text x="138" y="45" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#475569">depth = 3 · Val Error = 0.21</text>
        </g>

        <rect x="20" y="78" width="236" height="44" rx="8" fill="#FFFFFF" stroke={ACCENT_RED} strokeWidth="2.2" />
        <text x="138" y="105" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={ACCENT_RED}>depth = 5 · Val Error = 0.14</text>

        <g opacity="0.32">
          <rect x="20" y="138" width="236" height="44" rx="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.6" />
          <text x="138" y="165" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#475569">depth = 12 · Val Error = 0.19</text>
        </g>

        {/* Arrow from selected depth=5 -> Test Set */}
        <line x1="258" y1="100" x2="326" y2="100" stroke={DEEP_BLUE} strokeWidth="2.2" markerEnd={`url(#${arrBlue})`} />

        {/* Middle: Test Set */}
        <rect x="334" y="76" width="122" height="48" rx="9" fill={DEEP_BLUE} />
        <text x="395" y="105" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Test Set</text>

        {/* Arrow -> Test Error */}
        <line x1="458" y1="100" x2="510" y2="100" stroke={DEEP_BLUE} strokeWidth="2.2" markerEnd={`url(#${arrBlue})`} />

        {/* Right: Test Error */}
        <rect x="518" y="76" width="164" height="48" rx="9" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="2.2" />
        <text x="600" y="105" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={DEEP_BLUE}>Test Error = 0.19</text>
      </svg>
    </div>
  );
}

// ============================================================
// Slide 20: Minimum Description Length (MDL) Worked Example
// ============================================================
function CompactYesNoLeaf({
  cx,
  y,
  yes,
  no,
  stroke = DEEP_BLUE,
  yesColor = DARK_INK,
  noColor = DARK_INK,
}: {
  cx: number;
  y: number;
  yes: number;
  no: number;
  stroke?: string;
  yesColor?: string;
  noColor?: string;
}) {
  return (
    <g>
      <rect x={cx - 31} y={y} width="62" height="40" rx="7" fill="#FFFFFF" stroke={stroke} strokeWidth="1.8" />
      <line x1={cx} y1={y + 6} x2={cx} y2={y + 34} stroke="#CBD5E1" strokeWidth="1" />
      <text x={cx - 15.5} y={y + 15} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#475569">Yes</text>
      <text x={cx + 15.5} y={y + 15} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#475569">No</text>
      <text x={cx - 15.5} y={y + 32} textAnchor="middle" fontSize="12" fontWeight="700" fill={yesColor}>{yes}</text>
      <text x={cx + 15.5} y={y + 32} textAnchor="middle" fontSize="12" fontWeight="700" fill={noColor}>{no}</text>
    </g>
  );
}

function MdlCompactTreeSvg({ highlight }: { highlight: 'nodes' | 'mistake' | 'full' }) {
  const ctxOpacity = highlight === 'mistake' ? 0.25 : 1;
  return (
    <svg viewBox="0 0 320 210" className="w-full max-w-[300px] mx-auto h-auto" role="img" aria-label="Cây gọn 3 nút với 1 mẫu sai ở lá phải">
      <g opacity={ctxOpacity}>
        <line x1="160" y1="54" x2="94" y2="128" stroke={DEEP_BLUE} strokeWidth="2.2" />
        <line x1="160" y1="54" x2="226" y2="128" stroke={DEEP_BLUE} strokeWidth="2.2" />
        <rect x="122" y="24" width="76" height="30" rx="7" fill={DEEP_BLUE} />
        <text x="160" y="44" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#FFFFFF">Root</text>
        <CompactYesNoLeaf cx={94} y={128} yes={3} no={0} stroke={DEEP_BLUE} yesColor={LEAF_GREEN} noColor="#64748B" />
      </g>

      <CompactYesNoLeaf
        cx={226}
        y={128}
        yes={1}
        no={4}
        stroke={highlight === 'mistake' ? ACCENT_RED : DEEP_BLUE}
        yesColor={ACCENT_RED}
        noColor={DARK_INK}
      />

      {highlight === 'nodes' && (
        <>
          {[[160, 12, '1'], [94, 184, '2'], [226, 184, '3']].map(([cx, cy, num]) => (
            <g key={String(num)}>
              <circle cx={Number(cx)} cy={Number(cy)} r="10" fill={DEEP_BLUE} />
              <text x={Number(cx)} y={Number(cy) + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">{num}</text>
            </g>
          ))}
        </>
      )}

      {highlight === 'mistake' && (
        <circle cx="210.5" cy="156" r="12" fill="none" stroke={ACCENT_RED} strokeWidth="2.4" />
      )}
    </svg>
  );
}

function MdlDeepTreeSvg() {
  return (
    <svg viewBox="0 0 320 250" className="w-full max-w-[300px] mx-auto h-auto" role="img" aria-label="Cây sâu 9 nút với 0 mẫu sai">
      <line x1="146" y1="32" x2="48" y2="58" stroke="#64748B" strokeWidth="1.8" />
      <line x1="146" y1="32" x2="220" y2="58" stroke="#64748B" strokeWidth="1.8" />
      <line x1="220" y1="80" x2="160" y2="108" stroke="#64748B" strokeWidth="1.8" />
      <line x1="220" y1="80" x2="276" y2="108" stroke="#64748B" strokeWidth="1.8" />
      <line x1="160" y1="130" x2="88" y2="156" stroke="#64748B" strokeWidth="1.6" />
      <line x1="160" y1="130" x2="214" y2="156" stroke="#64748B" strokeWidth="1.6" />
      <line x1="214" y1="178" x2="168" y2="202" stroke="#64748B" strokeWidth="1.6" />
      <line x1="214" y1="178" x2="256" y2="202" stroke="#64748B" strokeWidth="1.6" />

      <rect x="114" y="8" width="64" height="24" rx="6" fill="#64748B" />
      <text x="146" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">Root</text>
      <rect x="194" y="58" width="52" height="22" rx="5" fill="#64748B" />
      <rect x="134" y="108" width="52" height="22" rx="5" fill="#64748B" />
      <rect x="188" y="156" width="52" height="22" rx="5" fill="#64748B" />

      <CompactYesNoLeaf cx={48} y={58} yes={3} no={0} stroke="#64748B" yesColor="#475569" noColor="#94A3B8" />
      <CompactYesNoLeaf cx={276} y={108} yes={0} no={2} stroke="#64748B" yesColor="#94A3B8" noColor="#475569" />
      <CompactYesNoLeaf cx={88} y={156} yes={0} no={1} stroke="#64748B" yesColor="#94A3B8" noColor="#475569" />
      <CompactYesNoLeaf cx={168} y={202} yes={1} no={0} stroke="#64748B" yesColor="#475569" noColor="#94A3B8" />
      <CompactYesNoLeaf cx={256} y={202} yes={0} no={1} stroke="#64748B" yesColor="#94A3B8" noColor="#475569" />
    </svg>
  );
}

// Slide 19: MDL Formula
function MdlIntroSlide({ uid }: { uid: string }) {
  const blueArrId = `dt-mdl-b-${uid}`;
  const redArrId = `dt-mdl-r-${uid}`;
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Một cách cân bằng độ gọn và sai số của cây là <strong className="text-[#205089]">MDL</strong>, ưu tiên cây có tổng độ dài mô tả nhỏ nhất.
      </div>

      <div className="flex flex-col items-center max-w-2xl mx-auto pt-2">
        <div className="text-xl sm:text-2xl text-[#030509]">
          <BlockMath formula="\text{MDL} = L(\text{Model}) + L(\text{Data} \mid \text{Model})" />
        </div>
        <svg viewBox="0 0 560 80" className="w-full max-w-xl h-auto" role="img" aria-label="Phạt cây nhiều nút và phạt mỗi lỗi sai">
          <defs>
            <SvgArrowMarker id={blueArrId} color={DEEP_BLUE} />
            <SvgArrowMarker id={redArrId} color={ACCENT_RED} />
          </defs>
          <line x1="242" y1="2" x2="155" y2="48" stroke={DEEP_BLUE} strokeWidth="2" markerEnd={`url(#${blueArrId})`} />
          <line x1="375" y1="2" x2="420" y2="48" stroke={ACCENT_RED} strokeWidth="2" markerEnd={`url(#${redArrId})`} />
          <text x="155" y="70" textAnchor="middle" fontSize="15" fontWeight="700" fill={DEEP_BLUE}>Phạt cây nhiều nút</text>
          <text x="420" y="70" textAnchor="middle" fontSize="15" fontWeight="700" fill={ACCENT_RED}>Phạt mỗi lỗi sai</text>
        </svg>
      </div>
    </div>
  );
}

// Slide 20: Compute L(Model) for Compact Tree
function MdlStepModelSlide() {
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Cây gọn có <strong className="text-[#205089]">3 nút</strong>, ta dùng số bit để mô tả mức độ phạt — ví dụ{' '}
        <strong className="text-[#205089]">2 bit</strong> cho mỗi nút.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-3xl mx-auto">
        <MdlCompactTreeSvg highlight="nodes" />
        <div className="text-center md:text-left space-y-2 tabular-nums">
          <div className="text-lg text-[#475569]">L(Model) = 3 × 2</div>
          <div className="text-3xl font-bold text-[#205089]">= 6 bit</div>
        </div>
      </div>
    </div>
  );
}

// Slide 21: Compute L(Data | Model) for Compact Tree
function MdlStepDataSlide() {
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Lá bên phải đoán nhầm <strong className="text-[#205089]">1 mẫu Yes</strong>; ví dụ phạt{' '}
        <strong className="text-[#205089]">3 bit</strong> cho mỗi lỗi sai.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-3xl mx-auto">
        <MdlCompactTreeSvg highlight="mistake" />
        <div className="text-center md:text-left space-y-2 tabular-nums">
          <div className="text-base text-[#64748B]">L(Model) = 3 × 2 = 6 bit</div>
          <div className="text-lg text-[#DC2626] font-semibold">L(Data | Model) = 1 × 3 = 3 bit</div>
          <div className="text-3xl font-bold text-[#205089]">MDL = 6 + 3 = 9 bit</div>
        </div>
      </div>
    </div>
  );
}

// Slide 22: Compare MDL (Compact 9 bit vs Deep 18 bit)
function MdlCompareSlide() {
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Cây sâu không sai mẫu nào nhưng tốn tới <strong className="text-[#205089]">9 nút</strong>, nên{' '}
        <strong className="text-[#205089]">MDL = 18 bit</strong> gấp đôi cây gọn.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto md:divide-x md:divide-[#E2E8F0] items-end">
        <div className="space-y-3 text-center md:pr-6">
          <MdlCompactTreeSvg highlight="full" />
          <div className="space-y-1 tabular-nums">
            <div className="text-sm text-[#475569]">3 × 2 + 1 × 3</div>
            <div className="text-xl font-bold text-[#205089]">MDL = 9 bit</div>
          </div>
        </div>

        <div className="space-y-3 text-center md:pl-6 opacity-45">
          <MdlDeepTreeSvg />
          <div className="space-y-1 tabular-nums">
            <div className="text-sm text-[#475569]">9 × 2 + 0 × 3</div>
            <div className="text-xl font-bold text-[#475569]">MDL = 18 bit</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Slide 23: Order ID Trap
// ============================================================
function GeometryAndTrapsSlide({ uid }: { uid: string }) {
  const arrId = `dt-oid-${uid}`;
  const rows: Array<[string, 'Yes' | 'No']> = [
    ['#101', 'Yes'],
    ['#102', 'No'],
    ['#103', 'Yes'],
    ['#104', 'No'],
  ];

  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Cột định danh như <strong className="text-[#205089]">Order ID</strong> có giá trị riêng cho từng dòng, khiến cây tách mỗi mẫu vào một lá và đạt{' '}
        <strong className="text-[#205089]">Information Gain tối đa</strong> dù vô nghĩa trên dữ liệu mới.
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-6 max-w-4xl mx-auto">
        <div className="border border-[#CBD5E1] rounded-lg overflow-hidden bg-white text-sm shrink-0">
          <table className="border-collapse tabular-nums">
            <thead>
              <tr className="border-b border-[#CBD5E1] bg-white">
                <th className="px-4 py-2 font-bold text-[#DC2626] border-r border-[#E2E8F0]">Order ID</th>
                <th className="px-4 py-2 font-semibold text-[#030509]">Nhãn</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([id, label], idx) => (
                <tr key={id} className={idx < rows.length - 1 ? 'border-b border-[#E2E8F0]' : ''}>
                  <td className="px-4 py-1.5 text-center font-semibold text-[#DC2626] border-r border-[#E2E8F0]">{id}</td>
                  <td className="px-4 py-1.5 text-center font-semibold text-[#030509]">{label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <svg viewBox="0 0 44 24" className="w-10 h-6 shrink-0 rotate-90 md:rotate-0" aria-hidden="true">
          <defs>
            <SvgArrowMarker id={arrId} color={ACCENT_RED} />
          </defs>
          <line x1="2" y1="12" x2="36" y2="12" stroke={ACCENT_RED} strokeWidth="2.2" markerEnd={`url(#${arrId})`} />
        </svg>

        <svg viewBox="0 0 380 200" className="w-full max-w-[380px] h-auto" role="img" aria-label="Cột Order ID tách thành 4 lá Yes No thuần 1 mẫu">
          {[46, 142, 238, 334].map((x) => (
            <line key={x} x1="190" y1="42" x2={x} y2="112" stroke={ACCENT_RED} strokeWidth="1.8" />
          ))}
          <rect x="132" y="10" width="116" height="32" rx="7" fill={ACCENT_RED} />
          <text x="190" y="31" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">Order ID</text>

          {(
            [
              ['#101', 46, 1, 0],
              ['#102', 142, 0, 1],
              ['#103', 238, 1, 0],
              ['#104', 334, 0, 1],
            ] as const
          ).map(([id, cx, yes, no]) => (
            <g key={id}>
              <rect x={cx - 18} y="76" width="36" height="18" rx="4" fill="#FFFFFF" />
              <text x={cx} y="89" textAnchor="middle" fontSize="11" fontWeight="600" fill={ACCENT_RED}>{id}</text>
              <CompactYesNoLeaf
                cx={cx}
                y={112}
                yes={yes}
                no={no}
                stroke={ACCENT_RED}
                yesColor={yes ? DARK_INK : '#94A3B8'}
                noColor={no ? DARK_INK : '#94A3B8'}
              />
            </g>
          ))}

          <text x="190" y="182" textAnchor="middle" fontSize="13" fontWeight="700" fill={ACCENT_RED}>Entropy = 0 · IG tối đa</text>
        </svg>
      </div>
    </div>
  );
}

// ============================================================
// Slide 25: Noise Features — Decision Tree vs k-NN
// ============================================================
function NoiseFeaturesVsKnnSlide({ uid }: { uid: string }) {
  const arrBlue = `dt-nvk-b-${uid}`;
  const arrRed = `dt-nvk-r-${uid}`;
  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Khi thêm nhiều cột nhiễu ngẫu nhiên, <strong className="text-[#205089]">Decision Tree</strong> tự bỏ qua chúng nhờ{' '}
        <strong className="text-[#205089]">Information Gain</strong>, còn <strong className="text-[#205089]">k-NN</strong> bị nhiễu làm sai lệch khoảng cách.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start max-w-4xl mx-auto md:divide-x md:divide-[#E2E8F0]">
        {/* Left: Decision Tree ignores 50 noise features */}
        <div className="space-y-2 text-center md:pr-6">
          <div className="text-base font-bold text-[#205089]">Decision Tree</div>
          <svg viewBox="0 0 320 200" className="w-full max-w-[310px] mx-auto h-auto" role="img" aria-label="Decision Tree chỉ chọn x1 và bỏ qua 50 cột nhiễu">
            <defs>
              <SvgArrowMarker id={arrBlue} color={DEEP_BLUE} />
            </defs>
            {/* Feature pills */}
            <rect x="34" y="14" width="44" height="28" rx="6" fill={DEEP_BLUE} />
            <text x="56" y="33" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#FFFFFF">x₁</text>
            <g opacity="0.25">
              {[['n₁', 92], ['n₂', 142], ['…', 192], ['n₅₀', 242]].map(([lbl, x]) => (
                <g key={String(lbl)}>
                  <rect x={Number(x)} y="14" width="42" height="28" rx="6" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
                  <text x={Number(x) + 21} y="33" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#475569">{lbl}</text>
                </g>
              ))}
            </g>

            {/* Arrow from x1 directly to Root */}
            <path d="M 56 44 Q 56 80 124 88" fill="none" stroke={DEEP_BLUE} strokeWidth="2.2" markerEnd={`url(#${arrBlue})`} />

            {/* Clean 1-level tree */}
            <line x1="160" y1="104" x2="104" y2="148" stroke={DEEP_BLUE} strokeWidth="2" />
            <line x1="160" y1="104" x2="216" y2="148" stroke={DEEP_BLUE} strokeWidth="2" />
            <rect x="130" y="74" width="60" height="30" rx="7" fill={DEEP_BLUE} />
            <text x="160" y="94" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">x₁</text>
            <CompactYesNoLeaf cx={104} y={148} yes={4} no={0} stroke={DEEP_BLUE} yesColor={LEAF_GREEN} noColor="#94A3B8" />
            <CompactYesNoLeaf cx={216} y={148} yes={0} no={4} stroke={DEEP_BLUE} yesColor="#94A3B8" noColor={DARK_INK} />
          </svg>
        </div>

        {/* Right: k-NN distance overwhelmed by 50 noise features */}
        <div className="space-y-2 text-center md:pl-6">
          <div className="text-base font-bold text-[#DC2626]">k-NN</div>
          <svg viewBox="0 0 320 200" className="w-full max-w-[310px] mx-auto h-auto" role="img" aria-label="Khoảng cách Euclidean của k-NN bị 50 cột nhiễu lấn át">
            <defs>
              <SvgArrowMarker id={arrRed} color={ACCENT_RED} />
            </defs>
            {/* All features enter distance equally */}
            <rect x="34" y="14" width="44" height="28" rx="6" fill={DEEP_BLUE} />
            <text x="56" y="33" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#FFFFFF">x₁</text>
            {[['n₁', 92], ['n₂', 142], ['…', 192], ['n₅₀', 242]].map(([lbl, x]) => (
              <g key={String(lbl)}>
                <rect x={Number(x)} y="14" width="42" height="28" rx="6" fill="#FFFFFF" stroke={ACCENT_RED} strokeWidth="1.6" />
                <text x={Number(x) + 21} y="33" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={ACCENT_RED}>{lbl}</text>
              </g>
            ))}

            {/* Bracket / arrows converging into distance */}
            {[56, 113, 163, 213, 263].map((x) => (
              <line key={x} x1={x} y1="44" x2="160" y2="86" stroke={x === 56 ? DEEP_BLUE : ACCENT_RED} strokeWidth={x === 56 ? 1.8 : 1.5} opacity={x === 56 ? 0.8 : 0.75} />
            ))}
            <line x1="160" y1="86" x2="160" y2="108" stroke={ACCENT_RED} strokeWidth="2.2" markerEnd={`url(#${arrRed})`} />

            {/* Distance box */}
            <rect x="52" y="116" width="216" height="44" rx="8" fill="#FFFFFF" stroke={ACCENT_RED} strokeWidth="2" />
            <text x="160" y="143" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={ACCENT_RED}>d(x, x′) = (Δx₁)² + Σ(Δnᵢ)²</text>
            <text x="160" y="182" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={ACCENT_RED}>50 chiều nhiễu lấn át khoảng cách</text>
          </svg>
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
    case 'boolean-expressiveness': return <BooleanExpressivenessSlide uid={uid} />;
    case 'xor-step-1': return <XorStep1Slide />;
    case 'xor-step-2': return <XorStep2Slide uid={uid} />;
    case 'xor-step-3': return <XorStep3Slide />;
    case 'xor-step-4': return <XorStep4Slide />;
    case 'dt-inductive-bias': return <DtInductiveBiasSlide uid={uid} />;
    case 'pros-and-cons': return <ProsAndConsSlide />;
    case 'other-inductive-biases': return <OtherInductiveBiasesSlide />;
    case 'eval-train-vs-test': return <EvalTrainVsTestSlide uid={uid} />;
    case 'overfitting-deep-tree': return <OverfittingDeepTreeSlide />;
    case 'overfit-test-eval': return <OverfitTestEvalSlide uid={uid} />;
    case 'pruning-control': return <PruningControlSlide />;
    case 'validation-selection-bias': return <ValidationSelectionBiasSlide uid={uid} />;
    case 'mdl-intro': return <MdlIntroSlide uid={uid} />;
    case 'mdl-step-model': return <MdlStepModelSlide />;
    case 'mdl-step-data': return <MdlStepDataSlide />;
    case 'mdl-compare': return <MdlCompareSlide />;
    case 'geometry-and-traps': return <GeometryAndTrapsSlide uid={uid} />;
    case 'noise-features-vs-knn': return <NoiseFeaturesVsKnnSlide uid={uid} />;
  }
}
