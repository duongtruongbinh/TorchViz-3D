import { InlineMath } from '../../../learningMdxComponents';
import {
  ArrowMarker,
  BORDER,
  DARK_INK,
  DEEP_BLUE,
  MUTED,
} from './shared';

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

// Node 2 Slide 2: Two-column intro to Word Embedding (text left, diagram with Embedding block right)
export function EmbIntroWordEmbeddingSlide({ uid }: { uid: string }) {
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
export function EmbSimpleNnIdeaSlide() {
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
export function EmbBlockBreakdownSlide({ uid }: { uid: string }) {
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
export function EmbTokenIdStepSlide({ uid }: { uid: string }) {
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
export function EmbTokenIdLimitSlide({ uid }: { uid: string }) {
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

export function EmbTokenVectorStepSlide({ uid }: { uid: string }) {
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
export function EmbTokenParallelSlide({ uid }: { uid: string }) {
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
export function EmbTrainedJointlySlide({ uid }: { uid: string }) {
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
export function EmbOneHotExplainSlide({ uid }: { uid: string }) {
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
export function EmbOrderProblemSlide({ uid }: { uid: string }) {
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
export function EmbPositionalNeedSlide({ uid }: { uid: string }) {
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
export function EmbNodeWrapupSlide({ uid }: { uid: string }) {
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
export function TokEmbLearnEBridgeSlide({ uid }: { uid: string }) {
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
export function TokEmbMatrixToNnSlide({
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
export function TokEmbSimpleNnSlide({ uid }: { uid: string }) {
  return <TokEmbMatrixToNnSlide uid={uid} focus="rows" />;
}

// Node 3 Slide 2: Real-world Vocabulary scale — text left, Slide 1 diagram with vertical ellipsis & [ bracket right
export function TokEmbVocabScaleSlide({ uid }: { uid: string }) {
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
export function TokEmbForwardPassSlide({ uid }: { uid: string }) {
  return <TokEmbMatrixToNnSlide uid={uid} focus="activate" />;
}

// Node 3 Slide 4: Choosing the number of output neurons (d = 2 for simplicity)
export function TokEmbChooseDimSlide({ uid }: { uid: string }) {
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
export function TokEmbDimScaleSlide({ uid }: { uid: string }) {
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
export function TokEmbNeuronPurposeSlide({ uid }: { uid: string }) {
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
export function TokEmbInitActivationSlide({ uid }: { uid: string }) {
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
export function TokEmbLinearOutputSlide({ uid }: { uid: string }) {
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
export function TokEmbJeRepresentationSlide({ uid }: { uid: string }) {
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
export function TokEmbEtudiantInputSlide({ uid }: { uid: string }) {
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
export function TokEmbEtudiantLinearSlide({ uid }: { uid: string }) {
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
export function TokEmbRecapSlide({ uid }: { uid: string }) {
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
export function TokEmbReuseAllSlide({ uid }: { uid: string }) {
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

export function TokEmbEtudiantRepresentationSlide({ uid }: { uid: string }) {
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
export function TokEmbAnyLengthSlide({ uid }: { uid: string }) {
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
export function TokEmbBackpropOptimizeSlide({ uid }: { uid: string }) {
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
