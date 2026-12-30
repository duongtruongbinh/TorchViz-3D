// Drawing kit for the Transformer lessons: a slide is one short lead plus one <Fig> built from these parts.
import { InlineMath } from '../../../learningMdxComponents';
import { B, DARK_INK, DEEP_BLUE, MUTED, SaSlide, SaVec } from './shared';

type Tone = { fill: string; stroke: string; text: string };

export const TONES = {
  plain: { fill: '#FFFFFF', stroke: '#CBD5E1', text: DARK_INK },
  gray: { fill: '#F1F5F9', stroke: '#94A3B8', text: '#334155' },
  blue: { fill: '#EAF1FB', stroke: DEEP_BLUE, text: DEEP_BLUE },
  sky: { fill: '#DCEAF7', stroke: '#6C9BCB', text: '#2F5F93' },
  green: { fill: '#E9F4E4', stroke: '#7FB27A', text: '#3E6B43' },
  violet: { fill: '#F0ECF8', stroke: '#9C86C9', text: '#5E4B92' },
  orange: { fill: '#FDEBD3', stroke: '#F0A04B', text: '#B45309' },
  amber: { fill: '#FBEFD5', stroke: '#D9B26A', text: '#8A6420' },
  pink: { fill: '#FCE7EF', stroke: '#D98BAA', text: '#9D3562' },
  teal: { fill: '#DDF3F1', stroke: '#5BB5AE', text: '#1F7A74' },
  red: { fill: '#FDECEC', stroke: '#DC6B6B', text: '#B42318' },
  enc: { fill: '#FFFBEA', stroke: '#F3C6D3', text: DARK_INK },
  dec: { fill: '#EEF6FF', stroke: '#BBD3F2', text: DARK_INK },
} satisfies Record<string, Tone>;
export type ToneName = keyof typeof TONES;

export type SlideFn = (uid: string) => React.ReactNode;

/** Lead text on top, figure below. The figure is a function when it needs `uid` for its arrow markers. */
export const slide = (lead: React.ReactNode, figure: React.ReactNode | SlideFn): SlideFn => (uid) => <SaSlide lead={lead}>{typeof figure === 'function' ? figure(uid) : figure}</SaSlide>;

export function Fig({ w = 900, h, label, max = 'max-w-5xl', children }: { w?: number; h: number; label: string; max?: string; children: React.ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={`mx-auto h-auto w-full ${max}`} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

/** Weight of a label that is not the point of the figure. A course can make these lighter by setting `--fig-label`. */
const quiet = (fallback: number): string => `var(--fig-label, ${fallback})`;

export function T({ x, y, children, size = 15, weight = quiet(700), color = DARK_INK, anchor = 'middle', op, italic }: {
  x: number; y: number; children: React.ReactNode; size?: number; weight?: number | string; color?: string; anchor?: 'start' | 'middle' | 'end'; op?: number; italic?: boolean;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fill={color} opacity={op} fontStyle={italic ? 'italic' : undefined} style={{ fontWeight: weight, fontVariantNumeric: 'tabular-nums' }}>
      {children}
    </text>
  );
}

/** Polyline with an arrowhead at its last point (drawn directly, so no marker ids are needed). */
export function Arrow({ pts, color = '#94A3B8', width = 2.2, dash, head = true, op }: { pts: ReadonlyArray<readonly [number, number]>; color?: string; width?: number; dash?: string; head?: boolean; op?: number }) {
  const [x2, y2] = pts[pts.length - 1];
  const [x1, y1] = pts[pts.length - 2];
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const s = 5 + width * 2;
  const bx = x2 - ux * s;
  const by = y2 - uy * s;
  const hw = s * 0.46;
  const line = [...pts.slice(0, -1), head ? [bx, by] : [x2, y2]].map(([x, y], i) => `${i ? 'L' : 'M'} ${x} ${y}`).join(' ');
  return (
    <g opacity={op}>
      <path d={line} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinejoin="round" />
      {head && <path d={`M ${x2} ${y2} L ${bx - uy * hw} ${by + ux * hw} L ${bx + uy * hw} ${by - ux * hw} z`} fill={color} />}
    </g>
  );
}

export const Down = ({ x, y1, y2, color, width, dash }: { x: number; y1: number; y2: number; color?: string; width?: number; dash?: string }) => (
  <Arrow pts={[[x, y1], [x, y2]]} color={color} width={width} dash={dash} />
);

/** Rounded box with a centred label and an optional second line. */
export function Box({ x, y, w, h = 44, t, sub, tone = 'plain', size = 15, dash, strong, op, rx = 13 }: {
  x: number; y: number; w: number; h?: number; t?: React.ReactNode; sub?: React.ReactNode; tone?: ToneName; size?: number; dash?: boolean; strong?: boolean; op?: number; rx?: number;
}) {
  const c = TONES[tone];
  return (
    <g opacity={op}>
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={c.fill} stroke={c.stroke} strokeWidth={strong ? 2.8 : 1.8} strokeDasharray={dash ? '6 5' : undefined} />
      {t !== undefined && <T x={x + w / 2} y={y + h / 2 + (sub ? -3 : size * 0.36)} size={size} weight={tone === 'plain' || tone === 'gray' ? quiet(800) : 800} color={c.text}>{t}</T>}
      {sub && <T x={x + w / 2} y={y + h / 2 + size} size={size - 1.5} weight={500} color={tone === 'plain' ? MUTED : c.text}>{sub}</T>}
    </g>
  );
}

/** A titled frame (Encoder, Decoder, a panel). */
export function Frame({ x, y, w, h, t, tone = 'plain', size = 18, dash }: { x: number; y: number; w: number; h: number; t?: React.ReactNode; tone?: ToneName; size?: number; dash?: boolean }) {
  const c = TONES[tone];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="20" fill={c.fill} stroke={c.stroke} strokeWidth="2.2" strokeDasharray={dash ? '7 5' : undefined} />
      {t && <T x={x + 20} y={y + size + 12} size={size} weight={800} anchor="start" color={c.text}>{t}</T>}
    </g>
  );
}

/** A row of token chips. */
export function Tokens({ x, y, items, w = 84, gap = 10, h = 34, tone = 'plain', tones, size = 15, op }: {
  x: number; y: number; items: ReadonlyArray<string>; w?: number; gap?: number; h?: number; tone?: ToneName; tones?: ReadonlyArray<ToneName | undefined>; size?: number; op?: (i: number) => number;
}) {
  return (
    <g>
      {items.map((t, i) => <Box key={i} x={x + i * (w + gap)} y={y} w={w} h={h} rx={12} t={t} size={size} tone={tones?.[i] ?? (t === '<EOS>' ? 'orange' : tone)} dash={t === '?'} op={op?.(i)} />)}
    </g>
  );
}

export function Vec({ x, y, v, tone = 'gray', pitch = 56, strong, focus, dir }: { x: number; y: number; v: ReadonlyArray<string>; tone?: ToneName; pitch?: number; strong?: boolean; focus?: readonly number[]; dir?: 'row' | 'col' }) {
  return <SaVec x={x} y={y} values={v} word={0} tone={TONES[tone]} pitch={pitch} strong={strong} focus={focus} dir={dir} />;
}

/** Plus node of a residual connection. */
export const Plus = ({ x, y }: { x: number; y: number }) => (
  <g>
    <circle cx={x} cy={y} r="12" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.8" />
    <path d={`M ${x - 5.5} ${y} H ${x + 5.5} M ${x} ${y - 5.5} V ${y + 5.5}`} stroke="#64748B" strokeWidth="2" />
  </g>
);

/** Horizontal bars, one per item. `val` is a share of `full`. */
export function Bars({ x, y, items, w = 240, h = 30, gap = 10, labelW = 90, full = 1, best, op, tone = 'blue', bestTone, fmt = (v) => v.toFixed(2) }: {
  x: number; y: number; items: ReadonlyArray<readonly [string, number]>; w?: number; h?: number; gap?: number; labelW?: number; full?: number; best?: number | readonly number[]; op?: (i: number) => number; tone?: ToneName; bestTone?: ToneName; fmt?: (v: number) => string;
}) {
  const hot = (i: number) => (Array.isArray(best) ? best.includes(i) : best === i);
  return (
    <g>
      {items.map(([t, v], i) => {
        const yy = y + i * (h + gap);
        const c = TONES[hot(i) ? (bestTone ?? tone) : tone];
        const bw = Math.max(3, (w * v) / full);
        return (
          <g key={t} opacity={op?.(i)}>
            <T x={x + labelW - 10} y={yy + h / 2 + 5} anchor="end" weight={hot(i) ? 800 : 600} color={hot(i) ? c.text : DARK_INK}>{t}</T>
            <rect x={x + labelW} y={yy} width={bw} height={h} rx="8" fill={c.stroke} opacity={best === undefined || hot(i) ? 0.75 : 0.28} />
            <T x={x + labelW + bw + 8} y={yy + h / 2 + 5} anchor="start" weight={hot(i) ? 800 : 600} color={hot(i) ? c.text : MUTED}>{fmt(v)}</T>
          </g>
        );
      })}
    </g>
  );
}

/** Share of 1 as a percentage, the `fmt` of `Bars` when the values are probabilities. */
export const percent = (v: number, digits = 0): string => `${(v * 100).toFixed(digits)}%`;

export type Cell = { t?: React.ReactNode; fill?: string; color?: string; ring?: string; op?: number };

/** Square matrix view (attention maps, masks, feature tables). */
export function Grid({ x, y, rows, cols, cw = 62, ch = 40, gap = 5, cell, rowLabels, colLabels, size = 15 }: {
  x: number; y: number; rows: number; cols: number; cw?: number; ch?: number; gap?: number; cell: (i: number, j: number) => Cell; rowLabels?: ReadonlyArray<string>; colLabels?: ReadonlyArray<string>; size?: number;
}) {
  return (
    <g>
      {colLabels?.map((t, j) => <T key={`c${j}`} x={x + j * (cw + gap) + cw / 2} y={y - 10} size={14}>{t}</T>)}
      {rowLabels?.map((t, i) => <T key={`r${i}`} x={x - 10} y={y + i * (ch + gap) + ch / 2 + 5} size={14} anchor="end">{t}</T>)}
      {Array.from({ length: rows }).map((_, i) => Array.from({ length: cols }).map((__, j) => {
        const c = cell(i, j);
        return (
          <g key={`${i}-${j}`} opacity={c.op}>
            <rect x={x + j * (cw + gap)} y={y + i * (ch + gap)} width={cw} height={ch} rx="9" fill={c.fill ?? '#F1F5F9'} stroke={c.ring} strokeWidth={c.ring ? 2.4 : 0} />
            {c.t !== undefined && <T x={x + j * (cw + gap) + cw / 2} y={y + i * (ch + gap) + ch / 2 + size * 0.36} size={size} weight={c.ring ? 700 : undefined} color={c.color ?? DARK_INK}>{c.t}</T>}
          </g>
        );
      }))}
    </g>
  );
}

/** Blue whose strength follows an attention weight. */
export const heat = (v: number): string => `rgba(32, 80, 137, ${(0.06 + 0.62 * v).toFixed(2)})`;

/** Curve on labelled axes; `f` maps [x0, x1] to [0, 1]. */
export function Plot({ x, y, w, h, xs, ys, curves, xLabel, yLabel }: {
  x: number; y: number; w: number; h: number; xs: readonly [number, number]; ys: readonly [number, number]; xLabel?: string; yLabel?: string;
  curves: ReadonlyArray<{ f: (v: number) => number; color?: string; dash?: string; width?: number; from?: number; to?: number }>;
}) {
  const px = (v: number) => x + ((v - xs[0]) / (xs[1] - xs[0])) * w;
  const py = (v: number) => y + h - ((v - ys[0]) / (ys[1] - ys[0])) * h;
  return (
    <g>
      <path d={`M ${x} ${y} V ${y + h} H ${x + w}`} fill="none" stroke="#94A3B8" strokeWidth="1.8" />
      {curves.map((c, k) => {
        const a = c.from ?? xs[0];
        const b = c.to ?? xs[1];
        const d = Array.from({ length: 81 }, (_, i) => {
          const v = a + ((b - a) * i) / 80;
          return `${i ? 'L' : 'M'} ${px(v).toFixed(1)} ${py(Math.min(ys[1], Math.max(ys[0], c.f(v)))).toFixed(1)}`;
        }).join(' ');
        return <path key={k} d={d} fill="none" stroke={c.color ?? DEEP_BLUE} strokeWidth={c.width ?? 3} strokeDasharray={c.dash} strokeLinejoin="round" />;
      })}
      {xLabel && <T x={x + w} y={y + h + 26} anchor="end" size={14} weight={600} color={MUTED}>{xLabel}</T>}
      {yLabel && <T x={x} y={y - 12} anchor="start" size={14} weight={600} color={MUTED}>{yLabel}</T>}
    </g>
  );
}

/** Vertical chain of boxes with arrows, the standard way to draw a block. */
export function Chain({ x, y, w, h = 40, gap = 24, items, size = 15 }: {
  x: number; y: number; w: number; h?: number; gap?: number; items: ReadonlyArray<readonly [React.ReactNode, ToneName?, React.ReactNode?]>; size?: number;
}) {
  return (
    <g>
      {items.map(([t, tone, sub], i) => (
        <g key={i}>
          <Box x={x} y={y + i * (h + gap)} w={w} h={h} t={t} sub={sub} tone={tone} size={size} />
          {i < items.length - 1 && <Down x={x + w / 2} y1={y + i * (h + gap) + h + 3} y2={y + (i + 1) * (h + gap) - 3} width={2} />}
        </g>
      ))}
    </g>
  );
}

export const chainH = (n: number, h = 40, gap = 24): number => n * h + (n - 1) * gap;

/** Two short statements next to each other, when a comparison is the content of the slide. */
export function Compare({ cols }: { cols: ReadonlyArray<{ t: string; tone: ToneName; rows: ReadonlyArray<readonly [string, string]> }> }) {
  return (
    <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
      {cols.map((c) => (
        <div key={c.t} className="rounded-2xl px-5 py-4" style={{ background: TONES[c.tone].fill }}>
          <div className="mb-2 font-extrabold" style={{ fontSize: '18px', color: TONES[c.tone].text }}>{c.t}</div>
          {c.rows.map(([k, v]) => (
            <div key={k} className="mb-2" style={{ fontSize: '15.5px' }}>
              <div className="font-bold text-[#64748B]" style={{ fontSize: '14px' }}>{k}</div>
              <div className="text-[#030509]">{v}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Formula({ tex }: { tex: string }) {
  return <div className="text-center text-lg text-[#030509] sm:text-xl"><InlineMath formula={tex} /></div>;
}

/** Last slide of a research node: the papers behind it. */
export function Sources({ items }: { items: ReadonlyArray<readonly [string, string]> }) {
  return (
    <div className="mx-auto grid max-w-4xl gap-x-8 gap-y-3 md:grid-cols-2">
      {items.map(([who, what]) => (
        <div key={who + what} className="border-b border-[#E2E8F0] pb-2">
          <div className="font-semibold text-[#172A43]" style={{ fontSize: '15.5px' }}>{who}</div>
          <div className="text-[#475569]" style={{ fontSize: '14.5px' }}>{what}</div>
        </div>
      ))}
    </div>
  );
}

export { B, DARK_INK, DEEP_BLUE, MUTED };

/** Small table for real model sizes and for "which paper did what". Head and first column stay quiet, so the lit cell stands out. `hl` lights one column. */
export function Table({ head, rows, hl, size = 15 }: { head: ReadonlyArray<React.ReactNode>; rows: ReadonlyArray<ReadonlyArray<React.ReactNode>>; hl?: number; size?: number }) {
  return (
    <div className="mx-auto max-w-4xl overflow-x-auto">
      <table data-component="slide-table" className="w-full border-collapse" style={{ fontSize: `${size}px` }}>
        <thead>
          <tr>
            {head.map((t, j) => <th key={j} className={`border-b border-[#94A3B8] px-3 py-2.5 text-left font-medium text-[#64748B] ${typeof t === 'string' && t.length < 12 ? 'whitespace-nowrap' : ''}`}>{t}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((t, j) => <td key={j} className="border-b border-[#E2E8F0] px-3 py-2.5" style={{ color: DARK_INK, background: hl === j ? TONES.blue.fill : undefined }}>{t}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
