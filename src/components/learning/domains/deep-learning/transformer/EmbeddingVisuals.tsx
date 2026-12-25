import { ENC_E, showRows } from './transformerNumbers.ts';
import {
  ArrowMarker,
  BORDER,
  DARK_INK,
  DEEP_BLUE,
  MUTED,
} from './shared';

const E = showRows(ENC_E, 1);
const E_TEXT = E.map((r) => `[${r[0]}, ${r[1]}, …]`);

const FR_ROWS: ReadonlyArray<[string, string]> = [
  ['Je', E_TEXT[1]],
  ['suis', E_TEXT[2]],
  ['étudiant', E_TEXT[0]],
];

function EmbTextToNumbersSvg({ uid }: { uid: string }) {
  const arrId = `tr-emb1-n-${uid}`;
  return (
    <svg viewBox="0 0 560 160" className="w-full max-w-2xl mx-auto h-auto" role="img" aria-label="Câu tiếng Pháp Je suis étudiant được đổi thành ba vector số">
      <defs>
        <ArrowMarker id={arrId} color={DEEP_BLUE} />
      </defs>
      <rect x="20" y="55" width="190" height="50" rx="10" fill="#FFFFFF" stroke={BORDER} strokeWidth="1.8" />
      <text x="115" y="85" textAnchor="middle" fontSize="15" fontWeight="600" fill={DARK_INK}>"Je suis étudiant"</text>
      <line x1="216" y1="80" x2="308" y2="80" stroke={DEEP_BLUE} strokeWidth="2.2" markerEnd={`url(#${arrId})`} />
      <rect x="318" y="17" width="222" height="126" rx="10" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="1.8" />
      {FR_ROWS.map(([tok, vec], i) => (
        <g key={tok}>
          <text x="334" y={48 + i * 36} fontSize="13" fontWeight="700" fill={DEEP_BLUE}>{tok}</text>
          <text x="404" y={48 + i * 36} fontSize="12.5" fontWeight="500" fill={DARK_INK} fontFamily="monospace">{vec}</text>
        </g>
      ))}
    </svg>
  );
}

export function EmbTextToNumbersSlide({ uid }: { uid: string }) {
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

// Node 2 Slide 4: Pre-defined Vocabulary (alphabetical vertical list + <EOS>)
export function EmbVocabularySlide({ uid }: { uid: string }) {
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
export function EmbTokenConceptSlide() {
  const vocabItems: ReadonlyArray<{ token: string; special?: boolean }> = [
    { token: 'étudiant' },
    { token: 'Je' },
    { token: 'suis' },
    { token: '<EOS>', special: true },
  ];

  return (
    <div className="my-4 w-full space-y-6">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Mỗi phần tử trong <strong className="text-[#205089]">Vocabulary</strong> (một từ, một phần của từ hay ký hiệu đặc biệt như <strong className="text-[#205089]">&lt;EOS&gt;</strong> ) đều được gọi chung là{' '}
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
export function EmbTokenLevelsSlide() {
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

// Pipeline on top of the Positional Encoding lesson. The dashed frame is the Embedding block
export function EmbeddingPipelineAnchor({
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
    { id: 'token-id', num: '1', label: 'Token ID', desc1: 'Tra cứu chỉ số', desc2: 'trong Vocabulary', x: 182, w: 92 },
    { id: 'token-emb', num: '2', label: 'Token Embedding', desc1: 'Ánh xạ ID thành', desc2: 'dense vector ℝᵈ', x: 296, w: 140 },
    { id: 'pos-enc', num: '3', label: '+ Positional Encoding', desc1: 'Cộng thêm thông tin', desc2: 'thứ tự vị trí', x: 470, w: 170 },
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
        width="274"
        height={showOutputMatrix ? 100 : 60}
        rx="12"
        fill="#FFFFFF"
        stroke={DEEP_BLUE}
        strokeWidth="1.6"
        strokeDasharray="5 4"
      />

      {/* Internal arrows */}
      <line
        x1="276"
        y1="38"
        x2="292"
        y2="38"
        stroke={active === 'all' || active === 'token-emb' ? DEEP_BLUE : '#CBD5E1'}
        strokeWidth="1.8"
        markerEnd={`url(#${active === 'all' || active === 'token-emb' ? arrBlue : arrGray})`}
      />
      <line
        x1="448"
        y1="38"
        x2="466"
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

// Shared mini Linear activation graph box (45-degree y = x line on coordinate axes)
export function LinearActivationBox({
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
