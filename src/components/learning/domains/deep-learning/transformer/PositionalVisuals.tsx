import { InlineMath } from '../../../learningMdxComponents';
import {
  EmbeddingPipelineAnchor,
  LinearActivationBox,
} from './EmbeddingVisuals';
import { FR_VOCAB, PE_TOY_BASE } from './transformerNumbers.ts';
import {
  DARK_INK,
  DEEP_BLUE,
  MUTED,
  SA_WORD_COLORS,
} from './shared';

// dims 2 and 3 of the 4-dimensional toy: pos / base^(2/4)
const TOY_WAVE = PE_TOY_BASE ** 0.5;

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
  const vocab = FR_VOCAB;
  const peColors = ['#16A34A', '#EA580C', '#2563EB', '#DC2626'] as const;

  const copies: ReadonlyArray<{
    token: string;
    activeIdx: number;
    vals: readonly [string, string, string, string];
  }> = [
    { token: 'Je', activeIdx: 1, vals: ['0.2', '−0.1', '1.2', '−0.4'] },
    { token: 'suis', activeIdx: 2, vals: ['1.1', '0.6', '−1.3', '0.9'] },
    { token: 'étudiant', activeIdx: 0, vals: ['−0.2', '−0.9', '0.9', '0.2'] },
  ];

  const cardW = showPosSlots ? 404 : 304;
  const viewW = showPosSlots ? 420 : 320;

  const renderHorizontalNet = (copy: (typeof copies)[number], posIdx: number, yOffset: number) => {
    const rowY = (i: number) => yOffset + 12 + i * 24;
    const tokenLit = highlightTokenIdx === undefined || highlightTokenIdx === posIdx;
    return (
      <g key={copy.token} opacity={tokenLit ? 1 : 0.25}>
        <rect x="44" y={yOffset - 2} width={cardW} height="104" rx="12" fill="#FFFFFF" stroke={highlightTokenIdx === posIdx ? DEEP_BLUE : '#E2E8F0'} strokeWidth={highlightTokenIdx === posIdx ? 2 : 1.3} />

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
                  fontSize="13"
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
                fontSize="12.5"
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
          const filledVal = fillDimValues?.[dimIdx]?.[posIdx];
          const tintBgs = ['#DDF5E5', '#FDE9D7', '#DFE9FD', '#FBE0E0'] as const;
          return (
            <g key={`${copy.token}-out-${j}`}>
              <LinearActivationBox cx={232} cy={cy} size={19} stroke={DEEP_BLUE} />
              <line x1="244" y1={cy} x2="278" y2={cy} stroke={DEEP_BLUE} strokeWidth="1.4" />
              <rect x="280" y={cy - 10} width="58" height="20" rx="9" fill="#E3EEFA" />
              <text x="309" y={cy + 4} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DEEP_BLUE} fontFamily="monospace">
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
                    stroke={filledVal ? 'none' : peColors[j]}
                    strokeWidth="1.8"
                  />
                  {filledVal && (
                    <text
                      x="408"
                      y={cy + 4}
                      textAnchor="middle"
                      fontSize="12.5"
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
      className={showPosSlots ? 'w-full max-w-lg mx-auto h-auto' : 'w-full max-w-lg mx-auto h-auto'}
      role="img"
      aria-label={showPosSlots ? 'Ba mạng Token Embedding 4 đầu vào 4 đầu ra cộng thêm ô Positional Encoding' : 'Ba mạng Token Embedding 4 đầu vào 4 đầu ra chạy theo flow ngang'}
    >
      <text x="130" y="16" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={MUTED}>One-Hot (4)</text>
      <text x="232" y="16" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DEEP_BLUE}>Linear</text>
      <text x="309" y="16" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DEEP_BLUE}>Token Emb</text>
      {showPosSlots && (
        <text x="408" y="16" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DEEP_BLUE}>Pos Enc</text>
      )}

      {copies.map((copy, idx) => renderHorizontalNet(copy, idx, 26 + idx * 114))}

      {showRepeatRow && (
        <g>
          <text x="246" y="384" textAnchor="middle" fontSize="22" fontWeight="800" fill={MUTED}>⋮</text>
          {(() => {
            const yOffset = 398;
            const rowY = (i: number) => yOffset + 12 + i * 24;
            const repVals: readonly [string, string, string, string] = ['0.91', '0.41', '0.04', '1.00'];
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
                      <text x="130" y={cy + 4} textAnchor="middle" fontSize="12.5" fontWeight={isActive ? '800' : '600'} fill={isActive ? DEEP_BLUE : MUTED} fontFamily="monospace">
                        {isActive ? '1' : '0'}
                      </text>
                    </g>
                  );
                })}
                {repEmb.map((val, j) => {
                  const cy = rowY(j) + 2;
                  const dimLit = j === 0;
                  const tintBgs = ['#DDF5E5', '#FDE9D7', '#DFE9FD', '#FBE0E0'] as const;
                  return (
                    <g key={`rep-out-${j}`}>
                      <LinearActivationBox cx={232} cy={cy} size={19} stroke={DEEP_BLUE} />
                      <line x1="244" y1={cy} x2="278" y2={cy} stroke={DEEP_BLUE} strokeWidth="1.4" />
                      <rect x="280" y={cy - 10} width="58" height="20" rx="9" fill="#E3EEFA" />
                      <text x="309" y={cy + 4} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DEEP_BLUE} fontFamily="monospace">
                        {val}
                      </text>
                      <g opacity={dimLit ? 1 : 0.25}>
                        <text x="358" y={cy + 5} textAnchor="middle" fontSize="14.5" fontWeight="800" fill={DARK_INK}>+</text>
                        <rect x="379" y={cy - 10} width="58" height="20" rx="9" fill={tintBgs[j]} />
                        <text x="408" y={cy + 4} textAnchor="middle" fontSize="12.5" fontWeight="800" fill={peColors[j]} fontFamily="monospace">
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

/** Networks on the left, waves on the right. The two drawings share one height, 364. */
const SideBySide = ({ children }: { children: React.ReactNode }) => (
  <div className="mx-auto grid w-full max-w-6xl items-center gap-4 lg:grid-cols-[420fr_440fr]">{children}</div>
);

// Node 4 Slide 2: 3 duplicated 4-in -> 4-out horizontal Token Embedding networks (NO + PE slots yet)
export function PosEncIntroSlide({ uid }: { uid: string }) {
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
export function PosEncAddSlotsSlide({ uid }: { uid: string }) {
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
    { dim: 3, label: 'dim 3 · cos', color: '#DC2626', tint: '#FEF2F2', yMid: 52, fn: (p) => Math.cos(p / TOY_WAVE) },
    { dim: 2, label: 'dim 2 · sin', color: '#2563EB', tint: '#EFF6FF', yMid: 126, fn: (p) => Math.sin(p / TOY_WAVE) },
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

  const x0 = 42;
  const xMax = 340;
  const posMax = showRepeatLine ? 22 : 4;
  const amp = 24;
  const toX = (p: number) => x0 + (p / posMax) * (xMax - x0);
  const toY = (yMid: number, v: number) => yMid - v * amp;

  const sampleTokens: ReadonlyArray<{ pos: number; word?: string }> = [
    { pos: 0, word: 'Je' },
    { pos: 1, word: 'suis' },
    { pos: 2, word: 'étudiant' },
    { pos: 3 },
  ];

  const repeatY = toY(tracks[3].yMid, Math.sin(2));
  const repeatX1 = toX(2);
  const repeatX2 = toX(20);

  return (
    <svg viewBox="0 0 440 364" className="w-full max-w-lg mx-auto h-auto" role="img" aria-label="Bốn dải sóng sin và cos xếp dọc tương ứng 4 chiều embedding lấy mẫu theo vị trí token">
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
              <text x={toX(t.pos)} y="330" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={xLit ? DEEP_BLUE : DARK_INK}>
                pos {t.pos}
                {t.word && <tspan x={toX(t.pos)} dy="16">{t.word}</tspan>}
              </text>
            </g>
          );
        })}

      {showRepeatLine && (
        <g>
          <text x={repeatX1} y="330" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#16A34A">pos 2</text>
          <text x={repeatX2} y="330" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#16A34A">pos 20</text>
          <text x={xMax + 2} y="330" fontSize="12.5" fontWeight="600" fill={MUTED}>…</text>
        </g>
      )}

      {highlightAxis === 'y' && (
        <text x="6" y="13" fontSize="12.5" fontWeight="800" fill={DEEP_BLUE}>
          y-axis (giá trị PE)
        </text>
      )}
      {highlightAxis === 'x' && (
        <text x="434" y="361" textAnchor="end" fontSize="12.5" fontWeight="800" fill={DEEP_BLUE}>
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

            {/* The value labels of the anchor sit where the ticks would be */}
            {!(showSampleValues && (highlightPos !== undefined || highlightDim === w.dim)) && (
              <g>
                <text x={x0 - (isPosLit(0) ? 23 : 8)} y={w.yMid - amp + 4} textAnchor="end" fontSize="11" fontWeight={highlightAxis === 'y' ? '800' : '600'} fill={highlightAxis === 'y' ? DEEP_BLUE : MUTED} fontFamily="monospace">+1</text>
                <text x={x0 - (isPosLit(0) ? 23 : 8)} y={w.yMid + amp + 4} textAnchor="end" fontSize="11" fontWeight={highlightAxis === 'y' ? '800' : '600'} fill={highlightAxis === 'y' ? DEEP_BLUE : MUTED} fontFamily="monospace">−1</text>
              </g>
            )}

            {/* Track label on right */}
            <text x={xMax + 14} y={w.yMid + 4} fontSize="12.5" fontWeight="700" fill={w.color} fontFamily="monospace">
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
                const showLabel = showSampleValues && (dotSliceLit || (highlightDim !== undefined && lit && !Array.isArray(highlightDim) && t.pos <= 2));
                return (
                  <g key={`${w.label}-${t.pos}`} opacity={highlightPos !== undefined ? (dotSliceLit ? 1 : 0.3) : 1}>
                    <circle cx={px} cy={py} r={dotSliceLit || (highlightDim !== undefined && lit) ? 4.8 : 3.6} fill={dotSliceLit ? w.color : '#FFFFFF'} stroke={dotSliceLit ? '#FFFFFF' : w.color} strokeWidth="2.1" />
                    {showLabel && (
                      <g>
                        <rect x={px - 22} y={py - 25} width="44" height="18" rx="4.5" fill={w.tint} stroke={w.color} strokeWidth="1.2" />
                        <text x={px} y={py - 11.5} textAnchor="middle" fontSize="12" fontWeight="800" fill={w.color} fontFamily="monospace">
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
                <rect x={(repeatX1 + repeatX2) / 2 - 58} y={repeatY - 22} width="116" height="18" rx="5" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.3" />
                <text x={(repeatX1 + repeatX2) / 2} y={repeatY - 9.5} textAnchor="middle" fontSize="12" fontWeight="800" fill="#16A34A" fontFamily="monospace">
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
/** Only the four waves with their values, repeated in the Code Lab next to the same numbers printed by PyTorch. */
export const PosEncWavesAnchor = () => <PosEncWavesSvg highlightPos={[0, 1, 2]} showSampleValues />;

export function PosEncSinCosSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Giá trị vị trí lấy từ các hàm <strong className="text-[#205089]">Sin</strong> và{' '}
        <strong className="text-[#205089]">Cos</strong>, mỗi cặp chiều một tần số. Ví dụ 4 chiều này dùng cơ số 10 cho dễ
        nhìn; <strong className="text-[#205089]">bài báo gốc dùng 10000</strong>.
      </div>

      <SideBySide>
        <PosEncNetworksSvg showPosSlots />
        <PosEncWavesSvg />
      </SideBySide>
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm sm:text-base text-[#030509]">
        <InlineMath formula="PE_{(pos, 2i)} = \sin\!\left(\frac{pos}{10^{2i/d}}\right)" />
        <InlineMath formula="PE_{(pos, 2i+1)} = \cos\!\left(\frac{pos}{10^{2i/d}}\right)" />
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
export function PosEncFreqIntroSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Mỗi tần số cho ta một giá trị vị trí trên <strong className="text-[#205089]">trục y</strong> (<code>y-axis</code>, từ{' '}
        <InlineMath formula="-1" /> đến <InlineMath formula="+1" />) tương ứng với từng chiều của vector.
      </div>

      <SideBySide>
        <PosEncNetworksSvg showPosSlots />
        <PosEncWavesSvg highlightAxis="y" />
      </SideBySide>
    </div>
  );
}

// Node 4 Slide 6: x-axis gives the token position in the sentence
export function PosEncXAxisIntroSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Trong khi đó, <strong className="text-[#205089]">trục x</strong> (<code>x-axis</code>) cho biết{' '}
        <strong className="text-[#205089]">vị trí của từng từ</strong> trong câu (<InlineMath formula="pos = 0, 1, 2" />).
      </div>

      <SideBySide>
        <PosEncNetworksSvg showPosSlots />
        <PosEncWavesSvg highlightAxis="x" />
      </SideBySide>
    </div>
  );
}

// Node 4 Slide 7: Example with the green wave (dim 0 · sin) -> 0.00, 0.84, 0.91
export function PosEncGreenExampleSlide({ uid }: { uid: string }) {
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

      <SideBySide>
        <PosEncNetworksSvg showPosSlots highlightDim={0} fillDimValues={{ 0: PE_FILLED_ALL[0] }} />
        <PosEncWavesSvg highlightDim={0} showSampleValues />
      </SideBySide>
    </div>
  );
}

// Node 4 Slide 8: Same for orange wave (dim 1 · cos) -> 1.00, 0.54, −0.42
export function PosEncOrangeExampleSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Tương tự với đường sóng <strong className="text-[#EA580C]">màu cam</strong> (<code>dim 1 · cos</code>), ta thu được{' '}
        <strong className="text-[#EA580C] font-mono">1.00</strong>,{' '}
        <strong className="text-[#EA580C] font-mono">0.54</strong>,{' '}
        <strong className="text-[#EA580C] font-mono">−0.42</strong>.
      </div>

      <SideBySide>
        <PosEncNetworksSvg
          showPosSlots
          highlightDim={1}
          fillDimValues={{ 0: PE_FILLED_ALL[0], 1: PE_FILLED_ALL[1] }}
        />
        <PosEncWavesSvg highlightDim={1} showSampleValues />
      </SideBySide>
    </div>
  );
}

// Node 4 Slide 9: Fill the remaining 2 waves (blue dim 2 · sin, red dim 3 · cos)
export function PosEncFillRemainingSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Lặp lại tương tự cho 2 đường sóng còn lại (<strong className="text-[#2563EB]">xanh dương</strong> và{' '}
        <strong className="text-[#DC2626]">đỏ</strong>) để điền đầy đủ toàn bộ bảng vị trí.
      </div>

      <SideBySide>
        <PosEncNetworksSvg showPosSlots highlightDim={[2, 3]} fillDimValues={PE_FILLED_ALL} />
        <PosEncWavesSvg highlightDim={[2, 3]} />
      </SideBySide>
    </div>
  );
}

// Node 4 Slide 10: Alternative vertical slice view — all 4 PE values of the FIRST token ("Je")
export function PosEncToken0SliceSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Ở một góc nhìn khác, toàn bộ giá trị vị trí của <strong className="text-[#205089]">token đầu tiên ("Je")</strong> chính
        là <strong className="text-[#205089]">4 tọa độ y</strong> tại <InlineMath formula="pos = 0" />.
      </div>

      <SideBySide>
        <PosEncNetworksSvg showPosSlots highlightTokenIdx={0} fillDimValues={PE_FILLED_ALL} />
        <PosEncWavesSvg highlightPos={0} />
      </SideBySide>
    </div>
  );
}

// Node 4 Slide 11: Same vertical slice view for the remaining tokens ("suis", "étudiant")
export function PosEncAllTokensSliceSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Và tương tự cho các token còn lại: cứ gióng thẳng tại <InlineMath formula="pos = 1, 2" /> là thu được ngay vector vị trí
        của <strong className="text-[#205089]">"suis"</strong> và <strong className="text-[#205089]">"étudiant"</strong>.
      </div>

      <SideBySide>
        <PosEncNetworksSvg showPosSlots fillDimValues={PE_FILLED_ALL} />
        <PosEncWavesSvg highlightPos={[1, 2]} />
      </SideBySide>
    </div>
  );
}

// Node 4 Slide 12: Note on Sine/Cosine repetition (two words can have close/same y-value on one wave)
export function PosEncRepeatNoteSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Sin và Cos <strong className="text-[#205089]">tuần hoàn</strong>, nên hai vị trí cách xa nhau có thể gần trùng giá trị
        trên một chiều, như <strong className="text-[#16A34A]">vị trí 2 và 20</strong> cùng xấp xỉ 0.91.
      </div>

      <SideBySide>
        <PosEncNetworksSvg showPosSlots highlightDim={0} fillDimValues={PE_FILLED_ALL} showRepeatRow />
        <PosEncWavesSvg highlightDim={0} showRepeatLine />
      </SideBySide>
    </div>
  );
}

// Node 4 Slide 13: Waves get wider (lower frequency) for higher embedding dimensions
export function PosEncWiderWavesSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Tuy nhiên, khi chỉ số chiều embedding tăng lên, các đường sóng sẽ{' '}
        <strong className="text-[#205089]">giãn rộng hơn</strong> (chu kỳ dài hơn, ít lặp lại hơn).
      </div>

      <SideBySide>
        <PosEncNetworksSvg showPosSlots highlightDim={[2, 3]} fillDimValues={PE_FILLED_ALL} />
        <PosEncWavesSvg highlightDim={[2, 3]} />
      </SideBySide>
    </div>
  );
}

// Node 4 Slide 14: Wrap-up — every input word ends up with a unique sequence of position values
export function PosEncUniqueSequenceSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-5">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Nhờ đó, dù đôi khi trùng giá trị ở một chiều riêng lẻ, <strong className="text-[#205089]">mỗi từ đầu vào</strong> vẫn
        có một <strong className="text-[#205089]">chuỗi giá trị vị trí duy nhất</strong>.
      </div>

      <SideBySide>
        <PosEncNetworksSvg showPosSlots fillDimValues={PE_FILLED_ALL} />
        <PosEncWavesSvg highlightPos={[1, 2]} />
      </SideBySide>
    </div>
  );
}

// Shared 3-network horizontal Token Emb + Pos Enc = Input Vector SVG for Node 4 Slides 15–18
/** Column positions of the sum figure, full width and squeezed for two copies side by side. */
const SUM_WIDE = { view: '36 0 540 364', card: 44, cardW: 516, word: 110, cell: 118, wires: [142, 218], linear: 232, link: [244, 278], emb: 280, plus: 358, pos: 379, pillW: 58, eq: 458, sum: 478, sumW: 68, sumMid: 512, head: 11.5, num: 11 };
const SUM_COMPACT: typeof SUM_WIDE = { view: '36 0 404 364', card: 40, cardW: 396, word: 100, cell: 104, wires: [128, 172], linear: 184, link: [195, 218], emb: 219, plus: 282, pos: 291, pillW: 54, eq: 354, sum: 363, sumW: 64, sumMid: 395, head: 12.5, num: 12.5 };

export function PosEncSumNetworksSvg({
  swapped = false,
  showSum = true,
  highlightRow,
  wordColors = false,
  plainPos = false,
  fadeInputs = false,
  compact = false,
  dimRow,
}: {
  swapped?: boolean;
  showSum?: boolean;
  highlightRow?: 0 | 1 | 2;
  wordColors?: boolean;
  plainPos?: boolean; // one calm colour for all Pos Enc blocks (the Self-Attention slides)
  fadeInputs?: boolean; // fade everything left of '=' so only the Input Vector stands out
  compact?: boolean; // narrow copy for two columns, with the vector of "étudiant" in its own colour
  dimRow?: 0 | 1 | 2;
}) {
  const vocab = FR_VOCAB;
  const g = compact ? SUM_COMPACT : SUM_WIDE;
  const peColors = plainPos ? ([DEEP_BLUE, DEEP_BLUE, DEEP_BLUE, DEEP_BLUE] as const) : (['#16A34A', '#EA580C', '#2563EB', '#DC2626'] as const);
  const tintBgs = plainPos ? (['#EFF6FF', '#EFF6FF', '#EFF6FF', '#EFF6FF'] as const) : (['#DDF5E5', '#FDE9D7', '#DFE9FD', '#FBE0E0'] as const);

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
        { token: 'étudiant', activeIdx: 0, emb: ['−0.2', '−0.9', '0.9', '0.2'], sum: ['−0.20', '0.10', '0.90', '1.20'] },
        { token: 'suis', activeIdx: 2, emb: ['1.1', '0.6', '−1.3', '0.9'], sum: ['1.94', '1.14', '−0.99', '1.85'] },
        { token: 'Je', activeIdx: 1, emb: ['0.2', '−0.1', '1.2', '−0.4'], sum: ['1.11', '−0.52', '1.79', '0.41'] },
      ]
    : [
        { token: 'Je', activeIdx: 1, emb: ['0.2', '−0.1', '1.2', '−0.4'], sum: ['0.20', '0.90', '1.20', '0.60'] },
        { token: 'suis', activeIdx: 2, emb: ['1.1', '0.6', '−1.3', '0.9'], sum: ['1.94', '1.14', '−0.99', '1.85'] },
        { token: 'étudiant', activeIdx: 0, emb: ['−0.2', '−0.9', '0.9', '0.2'], sum: ['0.71', '−1.32', '1.49', '1.01'] },
      ];

  return (
    <svg viewBox={g.view} className="w-full max-w-3xl mx-auto h-auto" role="img" aria-label="Ba mạng ngang cộng Token Embedding và Positional Encoding thành Input Vector cuối cùng">
      <text x={g.cell + 12} y="16" textAnchor="middle" fontSize={g.head} fontWeight="700" fill={MUTED}>One-Hot (4)</text>
      <text x={g.linear} y="16" textAnchor="middle" fontSize={g.head} fontWeight="700" fill={DEEP_BLUE}>Linear</text>
      <text x={g.emb + g.pillW / 2} y="16" textAnchor="middle" fontSize={g.head} fontWeight="700" fill={DEEP_BLUE}>Token Emb</text>
      <text x={g.pos + g.pillW / 2} y="16" textAnchor="middle" fontSize={g.head} fontWeight="700" fill={DEEP_BLUE}>Pos Enc</text>
      {showSum && (
        <text x={g.sumMid} y="16" textAnchor="middle" fontSize={g.head} fontWeight="800" fill={DEEP_BLUE}>Input Vector</text>
      )}

      {rows.map((copy, posIdx) => {
        const yOffset = 26 + posIdx * 114;
        const rowY = (i: number) => yOffset + 12 + i * 24;
        const isLit = dimRow !== posIdx && (highlightRow === undefined || highlightRow === posIdx);
        const moved = compact && copy.token === 'étudiant';
        // words already processed on earlier pages keep their Input Vector colour
        const keepSum = wordColors && highlightRow !== undefined && posIdx < highlightRow;
        const peVals = peByPos[posIdx];
        return (
          <g key={`${copy.token}-${posIdx}`}>
          <g opacity={(isLit ? 1 : 0.25) * (fadeInputs ? 0.35 : 1)}>
            <rect
              x={g.card}
              y={yOffset - 2}
              width={showSum ? g.cardW : 404}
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
                    x1={g.wires[0]}
                    y1={rowY(i) + 2}
                    x2={g.wires[1]}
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
                  <text x={g.word} y={cy + 4} textAnchor="end" fontSize="12" fontWeight={isActive ? '800' : '600'} fill={isActive ? (moved ? '#5B3FA0' : DEEP_BLUE) : DARK_INK}>
                    {lbl}
                  </text>
                  <rect x={g.cell} y={cy - 9} width="24" height="18" rx="4.5" fill="#FFFFFF" stroke={isActive ? DEEP_BLUE : '#94A3B8'} strokeWidth={isActive ? 1.8 : 1.2} />
                  <text x={g.cell + 12} y={cy + 4} textAnchor="middle" fontSize="11" fontWeight={isActive ? '800' : '600'} fill={isActive ? DEEP_BLUE : MUTED} fontFamily="monospace">
                    {isActive ? '1' : '0'}
                  </text>
                </g>
              );
            })}

            {copy.emb.map((val, j) => {
              const cy = rowY(j) + 2;
              return (
                <g key={`${copy.token}-sum-out-${j}`}>
                  <LinearActivationBox cx={g.linear} cy={cy} size={19} stroke={DEEP_BLUE} />
                  <line x1={g.link[0]} y1={cy} x2={g.link[1]} y2={cy} stroke={DEEP_BLUE} strokeWidth="1.4" />
                  <rect x={g.emb} y={cy - 10} width={g.pillW} height="20" rx="9" fill={moved ? '#E9E1F8' : '#E3EEFA'} />
                  <text x={g.emb + g.pillW / 2} y={cy + 4} textAnchor="middle" fontSize={g.num} fontWeight="700" fill={moved ? '#5B3FA0' : DEEP_BLUE} fontFamily="monospace">
                    {val}
                  </text>
                  <text x={g.plus} y={cy + 5} textAnchor="middle" fontSize="14.5" fontWeight="800" fill={DARK_INK}>
                    +
                  </text>
                  <rect x={g.pos} y={cy - 10} width={g.pillW} height="20" rx="9" fill={tintBgs[j]} />
                  <text x={g.pos + g.pillW / 2} y={cy + 4} textAnchor="middle" fontSize={g.num} fontWeight="800" fill={peColors[j]} fontFamily="monospace">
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
                    <text x={g.eq} y={cy + 5} textAnchor="middle" fontSize="14.5" fontWeight="800" fill={DEEP_BLUE}>
                      =
                    </text>
                    <rect x={g.sum} y={cy - 10} width={g.sumW} height="20" rx="9" fill={wordColors ? SA_WORD_COLORS[posIdx].fill : '#D3E3F5'} />
                    <text x={g.sumMid} y={cy + 4} textAnchor="middle" fontSize={g.num} fontWeight="800" fill={wordColors ? SA_WORD_COLORS[posIdx].text : DEEP_BLUE} fontFamily="monospace">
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
export function PosEncFinalSumSlide({ uid }: { uid: string }) {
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
export function PosEncSwapSetupSlide({ uid }: { uid: string }) {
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

/** The original sentence on the left, the swapped one on the right. */
const BeforeAfter = (rows: { dimRow?: 0 | 1 | 2; highlightRow?: 0 | 1 | 2 }) => (
  <div className="mx-auto grid w-full max-w-6xl gap-5 lg:grid-cols-2">
    {[false, true].map((swapped) => (
      <div key={String(swapped)}>
        <div className="mb-3 text-center text-[17px] font-bold text-[#030509]">{swapped ? '"étudiant suis Je"' : '"Je suis étudiant"'}</div>
        <PosEncSumNetworksSvg swapped={swapped} compact {...rows} />
      </div>
    ))}
  </div>
);

// Node 4 Slide 17: Token Embeddings swap with words, Positional Encoding stays the exact same
export function PosEncSwapEmbSamePeSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-4">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Khi đổi chỗ <strong className="text-[#205089]">"étudiant"</strong> và <strong className="text-[#205089]">"Je"</strong>,
        giá trị <strong className="text-[#205089]">Token Embedding</strong> thay đổi theo từ, nhưng giá trị{' '}
        <strong className="text-[#205089]">Positional Encoding</strong> tại từng vị trí vẫn{' '}
        <strong className="text-[#205089]">giữ nguyên</strong>.
      </div>

      <BeforeAfter dimRow={1} />
    </div>
  );
}

// Node 4 Slide 18: Second word ("suis") did not move so its final Input Vector stays unchanged
export function PosEncMiddleUnchangedSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-4">
      <EmbeddingPipelineAnchor uid={uid} active="pos-enc" />

      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Riêng từ thứ 2 (<strong className="text-[#205089]">"suis"</strong>) không di chuyển nên giá trị đầu ra cuối cùng{' '}
        <strong className="text-[#205089] font-mono">[1.94, 1.14, −0.99, 1.85]</strong> vẫn{' '}
        <strong className="text-[#205089]">giữ nguyên</strong>.
      </div>

      <BeforeAfter highlightRow={1} />
    </div>
  );
}

// Node 4 Slide 19: Wrap-up — full input -> Embedding -> X -> Transformer flow
export function PosEncFlowWrapupSlide({ uid }: { uid: string }) {
  return (
    <div className="my-4 w-full space-y-8">
      <div className="text-center font-normal text-[#030509] leading-relaxed max-w-3xl mx-auto" style={{ fontSize: '19px' }}>
        Vậy là ta đã hoàn tất toàn bộ luồng <strong className="text-[#205089]">Embedding</strong>. Câu đầu vào giờ là
        ma trận <InlineMath formula="X \in \mathbb{R}^{n \times d}" />, sẵn sàng đưa vào{' '}
        <strong className="text-[#205089]">Transformer</strong>.
      </div>

      <EmbeddingPipelineAnchor uid={uid} active="all" showStepMeta showOutputMatrix />
    </div>
  );
}
