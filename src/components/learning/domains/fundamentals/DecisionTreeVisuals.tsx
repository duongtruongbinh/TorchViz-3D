import type { ReactNode } from 'react';
import { useEffect, useId, useState } from 'react';
import { BlockMath, InlineMath } from '../../learningMdxComponents';
import { cx, getLearningLabTheme } from '../../theme';
import { SvgArrowMarker, SvgLeafCountBox } from './DecisionTreeTheory2Visuals';

export { DtTheory2Visual } from './DecisionTreeTheory2Visuals';

const theme = getLearningLabTheme('light');
const DEEP_BLUE = '#205089';
const ACTION_BLUE = '#517FCB';
const NAVY_INK = '#172A43';
const DARK_INK = '#030509';
const LEAF_GREEN = '#2E8A5A';
const ACCENT_RED = '#DC2626';

type DatasetId = 'badminton' | 'driver';

type DTRow = {
  id: number;
  features: Record<string, string>;
  target: 'Yes' | 'No';
};

type DTDataset = {
  id: DatasetId;
  shortLabel: string;
  problemStatement: string;
  idCol: string;
  features: readonly string[];
  targetCol: string;
  rows: readonly DTRow[];
  defaultTestSample: Record<string, string>;
  featureOptions: Record<string, readonly string[]>;
  predictTrace: (vals: Record<string, string>) => { path: string; result: 'Yes' | 'No' };
};

function makeRows(features: readonly string[], tuples: readonly (readonly string[])[]): DTRow[] {
  return tuples.map((tuple, idx) => ({
    id: idx + 1,
    features: Object.fromEntries(features.map((f, fi) => [f, tuple[fi]])),
    target: tuple[features.length] as 'Yes' | 'No',
  }));
}

const BADMINTON_FEATURES = ['Weather', 'Temperature', 'Humidity', 'Wind'] as const;
const DRIVER_FEATURES = ['Weather', 'Distance', 'Time'] as const;

const DT_DATASETS: Record<DatasetId, DTDataset> = {
  badminton: {
    id: 'badminton',
    shortLabel: 'Play Badminton',
    problemStatement:
      'Từ dữ liệu thời tiết ghi nhận trong 14 ngày, dự đoán có chơi cầu lông (Play) cho một ngày mới hay không, ví dụ (Sunny, Cool, High, Strong).',
    idCol: 'Day',
    features: BADMINTON_FEATURES,
    targetCol: 'Play',
    rows: makeRows(BADMINTON_FEATURES, [
      ['Sunny', 'Hot', 'High', 'Weak', 'No'],
      ['Sunny', 'Hot', 'High', 'Strong', 'No'],
      ['Overcast', 'Hot', 'High', 'Weak', 'Yes'],
      ['Rain', 'Mild', 'High', 'Weak', 'Yes'],
      ['Rain', 'Cool', 'Normal', 'Weak', 'Yes'],
      ['Rain', 'Cool', 'Normal', 'Strong', 'No'],
      ['Overcast', 'Cool', 'Normal', 'Strong', 'Yes'],
      ['Sunny', 'Mild', 'High', 'Weak', 'No'],
      ['Sunny', 'Cool', 'Normal', 'Weak', 'Yes'],
      ['Rain', 'Mild', 'Normal', 'Weak', 'Yes'],
      ['Sunny', 'Mild', 'Normal', 'Strong', 'Yes'],
      ['Overcast', 'Mild', 'High', 'Strong', 'Yes'],
      ['Overcast', 'Hot', 'Normal', 'Weak', 'Yes'],
      ['Rain', 'Mild', 'High', 'Strong', 'No'],
    ]),
    defaultTestSample: { Weather: 'Sunny', Humidity: 'High', Wind: 'Strong' },
    featureOptions: {
      Weather: ['Sunny', 'Overcast', 'Rain'],
      Humidity: ['High', 'Normal'],
      Wind: ['Strong', 'Weak'],
    },
    predictTrace: (vals) => {
      if (vals.Weather === 'Overcast') {
        return { path: 'Weather = Overcast -> Leaf (H = 0)', result: 'Yes' };
      }
      if (vals.Weather === 'Sunny') {
        return {
          path: `Weather = Sunny -> Humidity = ${vals.Humidity} -> Leaf`,
          result: vals.Humidity === 'High' ? 'No' : 'Yes',
        };
      }
      return {
        path: `Weather = Rain -> Wind = ${vals.Wind} -> Leaf`,
        result: vals.Wind === 'Strong' ? 'No' : 'Yes',
      };
    },
  },
  driver: {
    id: 'driver',
    shortLabel: 'Driver Accept',
    problemStatement:
      'Một nền tảng giao đồ ăn tại Hà Nội cần dự đoán tài xế có nhận đơn (Accept) trong vòng 1 phút hay không dựa trên thời tiết, khoảng cách tới quán và khung giờ, ví dụ (Sunny, Far, Peak).',
    idCol: '#',
    features: DRIVER_FEATURES,
    targetCol: 'Accept',
    rows: makeRows(DRIVER_FEATURES, [
      ['Sunny', 'Near', 'Peak', 'No'],
      ['Sunny', 'Near', 'Off-peak', 'Yes'],
      ['Sunny', 'Far', 'Off-peak', 'Yes'],
      ['Cloudy', 'Near', 'Peak', 'Yes'],
      ['Cloudy', 'Near', 'Off-peak', 'Yes'],
      ['Cloudy', 'Far', 'Off-peak', 'No'],
      ['Rainy', 'Near', 'Peak', 'No'],
      ['Rainy', 'Near', 'Off-peak', 'No'],
      ['Rainy', 'Far', 'Peak', 'No'],
      ['Rainy', 'Far', 'Off-peak', 'No'],
    ]),
    defaultTestSample: { Weather: 'Sunny', Distance: 'Far', Time: 'Peak' },
    featureOptions: {
      Weather: ['Sunny', 'Cloudy', 'Rainy'],
      Distance: ['Near', 'Far'],
      Time: ['Peak', 'Off-peak'],
    },
    predictTrace: (vals) => {
      if (vals.Weather === 'Rainy') {
        return { path: 'Weather = Rainy -> Leaf (H = 0)', result: 'No' };
      }
      if (vals.Weather === 'Sunny') {
        return {
          path: `Weather = Sunny -> Time = ${vals.Time} -> Leaf`,
          result: vals.Time === 'Off-peak' ? 'Yes' : 'No',
        };
      }
      return {
        path: `Weather = Cloudy -> Distance = ${vals.Distance} -> Leaf`,
        result: vals.Distance === 'Near' ? 'Yes' : 'No',
      };
    },
  },
};

function binaryEntropy(pos: number, neg: number): number {
  const total = pos + neg;
  if (total === 0 || pos === 0 || neg === 0) return 0;
  const p = pos / total;
  const q = neg / total;
  return -(p * Math.log2(p) + q * Math.log2(q));
}

function binaryGini(pos: number, neg: number): number {
  const total = pos + neg;
  if (total === 0) return 0;
  return 1 - (pos / total) ** 2 - (neg / total) ** 2;
}

function computeFeatureStats(dataset: DTDataset, feature: string) {
  const order: string[] = [];
  const counts: Record<string, { yes: number; no: number }> = {};
  for (const row of dataset.rows) {
    const val = row.features[feature];
    if (!counts[val]) {
      counts[val] = { yes: 0, no: 0 };
      order.push(val);
    }
    if (row.target === 'Yes') counts[val].yes += 1;
    else counts[val].no += 1;
  }
  const nTotal = dataset.rows.length;
  const groups = order.map((value) => {
    const { yes, no } = counts[value];
    const total = yes + no;
    const h = binaryEntropy(yes, no);
    const gini = binaryGini(yes, no);
    return { value, yes, no, total, h, gini, weightedH: (total / nTotal) * h };
  });
  const condH = groups.reduce((acc, g) => acc + g.weightedH, 0);
  const totalGini = groups.reduce((acc, g) => acc + (g.total / nTotal) * g.gini, 0);
  return { groups, condH, totalGini };
}

// ============================================================
// Shared SVG primitives for Decision Tree walkthroughs
// ============================================================
function SvgNodeBox({
  x,
  y,
  w,
  h,
  lines,
  fill = DEEP_BLUE,
  rx = 10,
  fontSize = 15,
  fontWeight = '700',
  yOffset = 5,
  opacity,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  lines: string | readonly [string, string];
  fill?: string;
  rx?: number;
  fontSize?: number;
  fontWeight?: string;
  yOffset?: number;
  opacity?: number;
}) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} />
      {typeof lines === 'string' ? (
        <text x={cx} y={cy + yOffset} textAnchor="middle" fontSize={fontSize} fontWeight={fontWeight} fill="#FFFFFF">
          {lines}
        </text>
      ) : (
        <>
          <text x={cx} y={cy - 5} textAnchor="middle" fontSize={fontSize} fontWeight={fontWeight} fill="#FFFFFF">
            {lines[0]}
          </text>
          <text x={cx} y={cy + 15} textAnchor="middle" fontSize={fontSize} fontWeight={fontWeight} fill="#FFFFFF">
            {lines[1]}
          </text>
        </>
      )}
    </g>
  );
}

function SvgArrowPath({
  d,
  markerId,
  stroke = DARK_INK,
  strokeWidth = 2.4,
}: {
  d: string;
  markerId: string;
  stroke?: string;
  strokeWidth?: number;
}) {
  return (
    <path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      markerEnd={`url(#${markerId})`}
    />
  );
}

function SvgBranchEdge({
  x1,
  y1,
  x2,
  y2,
  markerId,
  label,
  lx,
  ly,
  labelSize = 13.5,
  strokeWidth = 2.4,
  opacity,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  markerId: string;
  label?: string;
  lx?: number;
  ly?: number;
  labelSize?: number;
  strokeWidth?: number;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={DARK_INK} strokeWidth={strokeWidth} markerEnd={`url(#${markerId})`} />
      {label && lx !== undefined && ly !== undefined && (
        <text x={lx} y={ly} textAnchor="middle" fontSize={labelSize} fontWeight="600" fill={NAVY_INK}>
          {label}
        </text>
      )}
    </g>
  );
}

const ICE_CREAM_ROWS = [
  ['Yes', 'Yes', '7', 'No'],
  ['Yes', 'No', '12', 'No'],
  ['No', 'Yes', '18', 'Yes'],
  ['No', 'Yes', '35', 'Yes'],
  ['Yes', 'Yes', '38', 'Yes'],
  ['Yes', 'No', '50', 'No'],
  ['No', 'No', '83', 'No'],
] as const;

const ICE_CREAM_COLS = [
  { lines: ['Thích', 'Bắp rang'], isTarget: false },
  { lines: ['Thích', 'Soda'], isTarget: false },
  { lines: ['Tuổi'], isTarget: false },
  { lines: ['Thích', 'Kem'], isTarget: true },
] as const;

const TABLE_COL_X = [16, 86, 156, 226] as const;
const TABLE_COL_W = 70;
const TABLE_HEADER_H = 54;

function IceCreamHeader({
  headerY,
  opacityAt,
}: {
  headerY: number;
  opacityAt?: (ci: number, isTarget: boolean) => number;
}) {
  return (
    <>
      {ICE_CREAM_COLS.map((col, ci) => (
        <g key={ci} opacity={opacityAt ? opacityAt(ci, col.isTarget) : undefined}>
          <rect x={TABLE_COL_X[ci]} y={headerY} width={TABLE_COL_W} height={TABLE_HEADER_H} fill={col.isTarget ? LEAF_GREEN : DEEP_BLUE} />
          {col.lines.length === 1 ? (
            <text x={TABLE_COL_X[ci] + TABLE_COL_W / 2} y={headerY + 32} textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">
              {col.lines[0]}
            </text>
          ) : (
            <>
              <text x={TABLE_COL_X[ci] + TABLE_COL_W / 2} y={headerY + 23} textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">
                {col.lines[0]}
              </text>
              <text x={TABLE_COL_X[ci] + TABLE_COL_W / 2} y={headerY + 41} textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">
                {col.lines[1]}
              </text>
            </>
          )}
        </g>
      ))}
    </>
  );
}

function IceCreamTableSvg({
  headerY = 62,
  rowH = 42,
  headerOpacityAt,
  cellOpacityAt,
  highlightRowAt,
  targetGreen = false,
}: {
  headerY?: number;
  rowH?: number;
  headerOpacityAt?: (ci: number, isTarget: boolean) => number;
  cellOpacityAt?: (row: readonly string[], ci: number, isTarget: boolean) => number;
  highlightRowAt?: (row: readonly string[]) => boolean;
  targetGreen?: boolean;
}) {
  const tableW = TABLE_COL_W * 4;
  const tableH = TABLE_HEADER_H + ICE_CREAM_ROWS.length * rowH;
  return (
    <>
      <rect x={TABLE_COL_X[0]} y={headerY} width={tableW} height={tableH} rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
      <IceCreamHeader headerY={headerY} opacityAt={headerOpacityAt} />
      {ICE_CREAM_ROWS.map((row, ri) => {
        const ry = headerY + TABLE_HEADER_H + ri * rowH;
        const showRed = highlightRowAt ? highlightRowAt(row) : false;
        return (
          <g key={ri}>
            <rect x={TABLE_COL_X[0]} y={ry} width={tableW} height={rowH} fill={ri % 2 === 0 ? '#F8FAFC' : '#FFFFFF'} />
            <line x1={TABLE_COL_X[0]} y1={ry} x2={TABLE_COL_X[0] + tableW} y2={ry} stroke="#E2E8F0" strokeWidth="1" />
            {row.map((val, ci) => (
              <text
                key={ci}
                x={TABLE_COL_X[ci] + TABLE_COL_W / 2}
                y={ry + 26}
                textAnchor="middle"
                fontSize="13.5"
                fontWeight={ci === 3 ? '700' : '500'}
                fill={targetGreen && ci === 3 ? LEAF_GREEN : DARK_INK}
                opacity={cellOpacityAt ? cellOpacityAt(row, ci, ci === 3) : undefined}
              >
                {val}
              </text>
            ))}
            {showRed && (
              <rect x={TABLE_COL_X[0]} y={ry} width={tableW} height={rowH} fill="none" stroke={ACCENT_RED} strokeWidth="2.5" />
            )}
          </g>
        );
      })}
    </>
  );
}

// ============================================================
// 1. Parametric vs Non-parametric Diagram (Slide 1)
// ============================================================
const LINEAR_DEMO_POINTS = [
  [98, 290],
  [130, 264],
  [158, 272],
  [182, 244],
  [232, 222],
  [326, 206],
  [348, 186],
  [366, 198],
] as const;

export function DtParametricVsNonParametric() {
  return (
    <div className="my-6 w-full flex items-center justify-center">
      <svg
        viewBox="0 0 920 358"
        className="w-full max-w-4xl h-auto"
        role="img"
        aria-label="So sánh mô hình tham số Linear Regression với số tham số cố định w, b và mô hình phi tham số Decision Tree mở rộng nút lá theo dữ liệu"
      >
        <text x="225" y="32" textAnchor="middle" fontSize="19" fill={DARK_INK}>
          <tspan fontWeight="700" fill={DEEP_BLUE}>Mô hình tham số</tspan> (Linear Regression)
        </text>
        <text x="225" y="60" textAnchor="middle" fontSize="19" fill={DARK_INK}>
          lưu số tham số cố định <tspan fontWeight="700" fill={DEEP_BLUE}>w, b</tspan>...
        </text>
        <text x="225" y="96" textAnchor="middle" fontSize="19" fill={DARK_INK}>
          ...không đổi khi tăng số mẫu <tspan fontWeight="700">N</tspan>.
        </text>

        <line x1="68" y1="140" x2="68" y2="322" stroke="#94A3B8" strokeWidth="1.8" />
        <line x1="68" y1="322" x2="394" y2="322" stroke="#94A3B8" strokeWidth="1.8" />
        <text x="404" y="326" fontSize="15" fill={NAVY_INK} fontStyle="italic">x</text>
        <text x="52" y="148" fontSize="15" fill={NAVY_INK} fontStyle="italic">y</text>
        <text x="92" y="158" fontSize="16" fontWeight="700" fill={DEEP_BLUE}>f(x) = wx + b</text>

        {LINEAR_DEMO_POINTS.map(([px, py]) => (
          <circle key={`${px}-${py}`} cx={px} cy={py} r="5" fill="#64748B" />
        ))}
        <line x1="68" y1="294" x2="378" y2="182" stroke={DEEP_BLUE} strokeWidth="3" />
        <circle cx="68" cy="294" r="5.2" fill={ACTION_BLUE} />
        <text x="50" y="299" fontSize="15" fontWeight="700" fill={ACTION_BLUE}>b</text>

        <line x1="196" y1="248" x2="294" y2="248" stroke={ACTION_BLUE} strokeWidth="1.8" strokeDasharray="4 3" />
        <line x1="294" y1="248" x2="294" y2="212" stroke={ACTION_BLUE} strokeWidth="1.8" strokeDasharray="4 3" />
        <text x="245" y="266" textAnchor="middle" fontSize="14" fill={NAVY_INK}>1</text>
        <text x="307" y="235" fontSize="15" fontWeight="700" fill={ACTION_BLUE}>w</text>

        <line x1="460" y1="14" x2="460" y2="344" stroke="#E2E8F0" strokeWidth="1.5" />

        <text x="695" y="32" textAnchor="middle" fontSize="19" fill={DARK_INK}>
          <tspan fontWeight="700" fill={DEEP_BLUE}>Decision Tree</tspan> là mô hình <tspan fontWeight="700" fill={DEEP_BLUE}>phi tham số</tspan>,
        </text>
        <text x="695" y="60" textAnchor="middle" fontSize="19" fill={DARK_INK}>
          không giả định dạng hàm cố định...
        </text>
        <text x="695" y="96" textAnchor="middle" fontSize="19" fill={DARK_INK}>
          ...số nút và lá <tspan fontWeight="700" fill={DEEP_BLUE}>mở rộng theo dữ liệu</tspan>.
        </text>

        <line x1="695" y1="178" x2="598" y2="226" stroke="#94A3B8" strokeWidth="2" />
        <line x1="695" y1="178" x2="792" y2="226" stroke="#94A3B8" strokeWidth="2" />
        <text x="628" y="200" textAnchor="middle" fontSize="13.5" fill="#475569">Yes</text>
        <text x="762" y="200" textAnchor="middle" fontSize="13.5" fill="#475569">No</text>

        <line x1="598" y1="260" x2="546" y2="302" stroke="#94A3B8" strokeWidth="1.8" />
        <line x1="598" y1="260" x2="650" y2="302" stroke="#94A3B8" strokeWidth="1.8" />
        <line x1="792" y1="260" x2="740" y2="302" stroke="#94A3B8" strokeWidth="1.8" />
        <line x1="792" y1="260" x2="844" y2="302" stroke={DEEP_BLUE} strokeWidth="1.8" strokeDasharray="4 3" />
        {([['Yes', 554], ['No', 640], ['Yes', 748], ['No', 834]] as const).map(([lbl, x]) => (
          <text key={`${lbl}-${x}`} x={x} y="284" textAnchor="middle" fontSize="12" fill="#64748B">{lbl}</text>
        ))}

        <rect x="641" y="144" width="108" height="34" rx="9" fill={DEEP_BLUE} />
        <rect x="544" y="226" width="108" height="34" rx="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />
        <rect x="738" y="226" width="108" height="34" rx="9" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.5" />

        <rect x="516" y="302" width="60" height="30" rx="15" fill={ACTION_BLUE} />
        <rect x="620" y="302" width="60" height="30" rx="15" fill="#CAD6E5" />
        <rect x="710" y="302" width="60" height="30" rx="15" fill={ACTION_BLUE} />
        <rect x="814" y="302" width="60" height="30" rx="15" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="1.5" strokeDasharray="3 2" />
        <text x="844" y="322" textAnchor="middle" fontSize="15" fontWeight="700" fill={DEEP_BLUE}>...</text>
      </svg>
    </div>
  );
}

// ============================================================
// 2. Staged Decision Tree Walkthrough (74 stages)
// ============================================================
type DtSimpleStage =
  | 'intro'
  | 'annotated'
  | 'classification'
  | 'regression'
  | 'complex-mixed'
  | 'complex-thresholds'
  | 'complex-leaves'
  | 'term-root'
  | 'term-internal'
  | 'term-leaf'
  | 'tabular-to-tree'
  | 'example-goal'
  | 'example-root-choice'
  | 'example-eval-popcorn'
  | 'example-popcorn-yes'
  | 'example-popcorn-no'
  | 'example-eval-soda'
  | 'example-soda-yes'
  | 'example-soda-no'
  | 'example-compare-popcorn-soda'
  | 'example-impure-leaves'
  | 'example-pure-leaf'
  | 'example-impure-vs-pure'
  | 'example-intuition-soda-better'
  | 'example-impurity-metrics'
  | 'example-impurity-intuition'
  | 'example-gini-popcorn-leaves'
  | 'example-gini-formula'
  | 'example-gini-left-yes'
  | 'example-gini-left-no'
  | 'example-gini-right-leaf'
  | 'example-gini-total-intro'
  | 'example-gini-total-left-weight'
  | 'example-gini-total-left-num'
  | 'example-gini-total-left-den'
  | 'example-gini-total-left-mul'
  | 'example-gini-total-popcorn-final'
  | 'example-gini-popcorn-summary'
  | 'example-gini-soda-summary'
  | 'example-gini-soda-better-need-age'
  | 'example-age-numeric-intro'
  | 'example-age-sort'
  | 'example-age-midpoints'
  | 'example-age-all-gini'
  | 'example-age-95-root'
  | 'example-age-95-left-leaf'
  | 'example-age-95-right-leaf'
  | 'example-age-95-left-gini'
  | 'example-age-95-left-gini-why'
  | 'example-age-95-right-and-total'
  | 'example-age-remaining-thresholds'
  | 'example-age-tie-15-44'
  | 'example-final-root-soda'
  | 'example-soda-right-pure'
  | 'example-soda-left-split-options'
  | 'example-soda-left-popcorn-counts'
  | 'example-soda-left-popcorn-gini'
  | 'example-soda-left-age-midpoints'
  | 'example-soda-left-age-3-thresholds'
  | 'example-soda-left-choose-age-125'
  | 'example-soda-final-pure-tree'
  | 'example-leaf-majority-intro'
  | 'example-leaf-output-no'
  | 'example-leaf-output-yes'
  | 'example-predict-new-sample-intro'
  | 'example-predict-new-sample-soda'
  | 'example-predict-new-sample-age'
  | 'example-dt-wrapup'
  | 'example-entropy-same-dataset'
  | 'example-entropy-popcorn-left'
  | 'example-entropy-popcorn-right'
  | 'example-ig-popcorn-total'
  | 'example-ig-soda-total'
  | 'example-ig-same-winner-soda';

type MiniTreeOpts = {
  rootOpacity?: number;
  leftOpacity?: number;
  rightOpacity?: number;
  leftSubLabel?: string;
  rightSubLabel?: string;
  leftSubOpacity?: number;
  rightSubOpacity?: number;
};

const GINI_STAGES = new Set<DtSimpleStage>([
  'example-gini-popcorn-leaves',
  'example-gini-formula',
  'example-gini-left-yes',
  'example-gini-left-no',
  'example-gini-right-leaf',
  'example-gini-total-intro',
  'example-gini-total-left-weight',
  'example-gini-total-left-num',
  'example-gini-total-left-den',
  'example-gini-total-left-mul',
  'example-gini-total-popcorn-final',
  'example-gini-popcorn-summary',
  'example-entropy-popcorn-left',
  'example-entropy-popcorn-right',
  'example-ig-popcorn-total',
  'example-ig-soda-total',
]);

const COMPARE_STAGES = new Set<DtSimpleStage>([
  ...GINI_STAGES,
  'example-compare-popcorn-soda',
  'example-impure-leaves',
  'example-pure-leaf',
  'example-impure-vs-pure',
  'example-intuition-soda-better',
  'example-gini-soda-summary',
  'example-gini-soda-better-need-age',
]);

const GINI_MINI_TREE_OPTS: Partial<Record<DtSimpleStage, MiniTreeOpts>> = {
  'example-gini-right-leaf': { leftOpacity: 0.25 },
  'example-entropy-popcorn-right': { leftOpacity: 0.25 },
  'example-ig-popcorn-total': { leftSubLabel: 'H = 0.811', rightSubLabel: 'H = 0.918' },
  'example-ig-soda-total': { leftSubLabel: 'H = 0.811', rightSubLabel: 'H = 0' },
  'example-gini-total-intro': { leftSubLabel: 'Gini = 0.375', rightSubLabel: 'Gini = 0.444' },
  'example-gini-total-left-weight': {
    rightOpacity: 0.25,
    leftSubLabel: 'Gini Impurity = 0.375',
    rightSubLabel: '0.444',
    leftSubOpacity: 0.55,
    rightSubOpacity: 0.4,
  },
  'example-gini-total-left-num': {
    rightOpacity: 0.25,
    leftSubLabel: 'Gini Impurity = 0.375',
    rightSubLabel: '0.444',
    leftSubOpacity: 0.55,
    rightSubOpacity: 0.4,
  },
  'example-gini-total-left-den': {
    leftSubLabel: 'Gini Impurity = 0.375',
    rightSubLabel: '0.444',
    leftSubOpacity: 0.55,
    rightSubOpacity: 0.55,
  },
  'example-gini-total-left-mul': {
    leftSubLabel: 'Gini Impurity = 0.375',
    rightSubLabel: '0.444',
    leftSubOpacity: 1,
    rightSubOpacity: 0.4,
  },
  'example-gini-total-popcorn-final': {
    leftSubLabel: 'Gini Impurity = 0.375',
    rightSubLabel: '0.444',
    leftSubOpacity: 0.55,
    rightSubOpacity: 1,
  },
};

const EXAMPLE_TABLE_STAGES = new Set<DtSimpleStage>([
  'example-goal',
  'example-root-choice',
  'example-eval-popcorn',
  'example-popcorn-yes',
  'example-popcorn-no',
  'example-eval-soda',
  'example-soda-yes',
  'example-soda-no',
  'example-age-numeric-intro',
  'example-age-sort',
]);

const AGE_STAGES = new Set<DtSimpleStage>([
  'example-age-midpoints',
  'example-age-all-gini',
  'example-age-95-root',
  'example-age-95-left-leaf',
  'example-age-95-right-leaf',
  'example-age-95-left-gini',
  'example-age-95-left-gini-why',
  'example-age-95-right-and-total',
  'example-age-remaining-thresholds',
  'example-age-tie-15-44',
]);

const SODA_SUBTREE_STAGES = new Set<DtSimpleStage>([
  'example-soda-right-pure',
  'example-soda-left-split-options',
  'example-soda-left-popcorn-counts',
  'example-soda-left-age-midpoints',
  'example-soda-left-choose-age-125',
  'example-soda-final-pure-tree',
]);

const TERM_EDGES: readonly [number, number, number, number, 'root-internal' | 'internal' | 'leaf'][] = [
  [435, 68, 255, 114, 'root-internal'],
  [485, 68, 665, 114, 'root-internal'],
  [215, 166, 138, 214, 'internal'],
  [248, 166, 326, 214, 'leaf'],
  [672, 166, 594, 214, 'leaf'],
  [705, 166, 782, 214, 'internal'],
  [108, 266, 88, 318, 'leaf'],
  [138, 266, 244, 318, 'leaf'],
  [782, 266, 676, 318, 'leaf'],
  [812, 266, 832, 318, 'leaf'],
];

const TERM_BOXES: readonly [number, number, number, number, 'root' | 'internal' | 'leaf'][] = [
  [380, 18, 160, 48, 'root'],
  [152, 116, 160, 48, 'internal'],
  [608, 116, 160, 48, 'internal'],
  [44, 216, 156, 48, 'internal'],
  [266, 216, 146, 48, 'leaf'],
  [508, 216, 146, 48, 'leaf'],
  [720, 216, 156, 48, 'internal'],
  [18, 320, 152, 48, 'leaf'],
  [194, 320, 156, 48, 'leaf'],
  [574, 320, 152, 48, 'leaf'],
  [754, 320, 148, 48, 'leaf'],
];

const COMPLEX_EDGES: readonly [number, number, number, number, 'True' | 'False', number, number, 'mixed' | 'mixed-thr' | 'leaves' | 'none'][] = [
  [435, 70, 245, 120, 'True', 325, 90, 'mixed'],
  [485, 70, 675, 120, 'False', 595, 90, 'mixed'],
  [210, 174, 130, 228, 'True', 155, 198, 'mixed-thr'],
  [250, 174, 330, 228, 'False', 306, 198, 'leaves'],
  [670, 174, 590, 228, 'True', 614, 198, 'leaves'],
  [710, 174, 790, 228, 'False', 766, 198, 'mixed'],
  [105, 282, 85, 338, 'True', 72, 312, 'none'],
  [135, 282, 240, 338, 'False', 202, 312, 'none'],
  [785, 282, 670, 338, 'True', 710, 312, 'none'],
  [815, 282, 830, 338, 'False', 845, 312, 'none'],
];

const COMPLEX_BOXES: readonly [number, number, number, number, string, readonly string[], 'mixed' | 'mixed-thr' | 'leaves' | 'none'][] = [
  [365, 18, 190, 52, DEEP_BLUE, ['Tuổi ≥ 40?'], 'mixed'],
  [142, 122, 176, 52, DEEP_BLUE, ['Tập thể dục', '< 20 phút?'], 'mixed-thr'],
  [602, 122, 176, 52, DEEP_BLUE, ['Tập thể dục', '> 30 phút?'], 'mixed-thr'],
  [38, 230, 164, 52, DEEP_BLUE, ['Tập thể dục', '< 10 phút?'], 'mixed-thr'],
  [265, 230, 150, 52, LEAF_GREEN, ['Không cần lo!'], 'leaves'],
  [505, 230, 150, 52, LEAF_GREEN, ['Không cần lo!'], 'leaves'],
  [712, 230, 176, 52, ACTION_BLUE, ['Hay ăn', 'bánh ngọt?'], 'mixed'],
  [14, 340, 160, 50, LEAF_GREEN, ['Nên đi tập gym'], 'none'],
  [190, 340, 168, 50, LEAF_GREEN, ['Tập thêm chút nữa'], 'none'],
  [570, 340, 156, 50, LEAF_GREEN, ['Cần tập thêm'], 'none'],
  [752, 340, 148, 50, LEAF_GREEN, ['Rất tốt!'], 'none'],
];

function TreeKindColumn({
  dx,
  active,
  markerId,
  rootLines,
  leftLeaf,
  rightLeaf,
  leafLine2Bold,
  captionLine1,
  captionLine2,
  captionKind,
}: {
  dx: number;
  active: boolean;
  markerId: string;
  rootLines: readonly [string, string];
  leftLeaf: readonly [string, string];
  rightLeaf: readonly [string, string];
  leafLine2Bold?: boolean;
  captionLine1: ReactNode;
  captionLine2: string;
  captionKind: string;
}) {
  return (
    <g transform={`translate(${dx}, 0)`} opacity={active ? 1 : 0.22}>
      <line x1="218" y1="112" x2="138" y2="196" stroke={DARK_INK} strokeWidth="2.8" markerEnd={`url(#${markerId})`} />
      <line x1="232" y1="112" x2="312" y2="196" stroke={DARK_INK} strokeWidth="2.8" markerEnd={`url(#${markerId})`} />
      <text x="154" y="160" textAnchor="end" fontSize="16" fontWeight="600" fill={DARK_INK}>True</text>
      <text x="296" y="160" textAnchor="start" fontSize="16" fontWeight="600" fill={DARK_INK}>False</text>

      <rect x="85" y="24" width="280" height="88" rx="12" fill={DEEP_BLUE} />
      <text x="225" y="61" textAnchor="middle" fontSize="16.5" fontWeight="600" fill="#FFFFFF">{rootLines[0]}</text>
      <text x="225" y="86" textAnchor="middle" fontSize="16.5" fontWeight="600" fill="#FFFFFF">{rootLines[1]}</text>

      {([[26, 121, leftLeaf], [234, 329, rightLeaf]] as const).map(([x, cx, lines]) => (
        <g key={x}>
          <rect x={x} y="206" width="190" height="78" rx="12" fill={ACTION_BLUE} />
          <text x={cx} y="240" textAnchor="middle" fontSize="15.5" fontWeight="600" fill="#FFFFFF">{lines[0]}</text>
          <text x={cx} y="263" textAnchor="middle" fontSize="15.5" fontWeight={leafLine2Bold ? '700' : '600'} fill="#FFFFFF">
            {lines[1]}
          </text>
          {active && <ellipse cx={cx} cy="245" rx="106" ry="50" fill="none" stroke={ACCENT_RED} strokeWidth="3.8" />}
        </g>
      ))}

      <text x="225" y="330" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>{captionLine1}</text>
      <text x="225" y="354" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>{captionLine2}</text>
      <text x="225" y="392" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
        ...đó là <tspan fontWeight="700" fill={DEEP_BLUE}>{captionKind}</tspan>.
      </text>
    </g>
  );
}

export function DtSimpleStructure({ stage = 'intro' }: { stage?: DtSimpleStage }) {
  const uid = useId().replaceAll(':', '');

  if (stage === 'example-impurity-metrics') {
    return (
      <div className="my-10 flex min-h-[240px] flex-col items-center justify-center gap-4 text-center">
        <p className="text-base text-[#172A43]">Để đo độ thuần khiết và chọn cây tốt hơn, ta có ba thước đo phổ biến:</p>
        <ol className="grid gap-2.5 text-left text-lg font-bold text-[#205089]">
          {['Entropy', 'Gini Impurity', 'Information Gain'].map((name, idx) => (
            <li key={name} className="flex items-center gap-2.5">
              <span className="text-[#172A43]">{idx + 1}.</span>
              <span>{name}</span>
            </li>
          ))}
        </ol>
        <p className="max-w-xl text-sm text-[#475569] leading-relaxed">
          Thực ra Entropy và Gini không khác nhau là mấy, dùng cái nào cũng được — Entropy phổ biến về mặt lý thuyết, còn các thư viện thực tế như <code className="font-semibold text-[#172A43]">scikit-learn</code> thường mặc định dùng Gini, nên chúng ta sẽ học cả hai.
        </p>
      </div>
    );
  }

  if (stage === 'example-entropy-same-dataset') {
    return (
      <div className="my-6 flex flex-col items-center justify-center gap-4 text-center">
        <p className="max-w-2xl text-base text-[#172A43] leading-relaxed">
          Bên cạnh <strong className="text-[#205089]">Gini Impurity</strong>, ta cũng có thể dùng <strong className="text-[#205089]">Entropy</strong> và <strong className="text-[#205089]">Information Gain (IG)</strong> trên chính bảng 7 dòng <strong className="text-[#2E8A5A]">Thích Kem</strong> (<code>3 Yes</code>, <code>4 No</code>) vừa rồi:
        </p>
        <div className="grid w-full max-w-2xl grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          <div className="rounded-xl border border-[#B8C8DA] bg-[#EFF3F8] px-4 py-3">
            <p className="text-xs font-bold uppercase tracking-wide text-[#205089]">Gini Impurity</p>
            <p className="mt-1 text-sm text-[#172A43]">Đo xác suất phân loại sai nếu gán nhãn ngẫu nhiên theo phân bố lớp.</p>
          </div>
          <div className="rounded-xl border border-[#2E8A5A] bg-[#ECFDF5] px-4 py-3">
            <p className="text-xs font-bold uppercase tracking-wide text-[#2E8A5A]">Entropy H(S)</p>
            <p className="mt-1 text-sm text-[#14532D]">Đo mức độ hỗn loạn / bất định trung bình của tập dữ liệu (đơn vị <code>bit</code>).</p>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'example-ig-same-winner-soda') {
    const rows = [
      { feat: 'Thích Soda?', gini: '0.214 (thấp nhất)', ig: '0.522 bit (cao nhất)', best: true },
      { feat: 'Tuổi < 15?', gini: '0.343', ig: '0.292 bit', best: false },
      { feat: 'Thích Bắp rang?', gini: '0.405', ig: '0.128 bit', best: false },
    ];
    return (
      <div className="my-6 flex flex-col items-center justify-center gap-4 text-center">
        <p className="max-w-2xl text-base text-[#172A43]">So sánh cả hai tiêu chí trên 3 ứng viên Root Node:</p>
        <div className="w-full max-w-2xl overflow-hidden rounded-xl border border-[#CBD5E1] bg-white text-left">
          <table className="w-full text-sm">
            <thead className="bg-[#EFF3F8] text-[#205089]">
              <tr>
                <th className="px-4 py-2.5 font-bold">Đặc trưng</th>
                <th className="px-4 py-2.5 font-bold">Gini Impurity (nhỏ nhất thắng)</th>
                <th className="px-4 py-2.5 font-bold">Information Gain (lớn nhất thắng)</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr
                  key={r.feat}
                  className={`border-t border-[#E2E8F0] ${r.best ? 'bg-[#ECFDF5] font-semibold text-[#14532D]' : 'text-[#172A43]'}`}
                >
                  <td className="px-4 py-2.5">{r.feat}</td>
                  <td className="px-4 py-2.5 font-mono">{r.gini}</td>
                  <td className="px-4 py-2.5 font-mono">{r.ig}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-xl text-sm text-[#475569] leading-relaxed">
          Cả Gini và Entropy/IG đều cho <strong className="text-[#205089]">cùng một kết quả</strong>: chọn <strong className="text-[#2E8A5A]">Thích Soda?</strong> làm Root Node. Ở các trang sau, ta đi chi tiết vào thuật toán <strong className="text-[#172A43]">ID3</strong> dùng Entropy và IG.
        </p>
      </div>
    );
  }

  if (stage === 'example-dt-wrapup') {
    const steps = [
      '1. Đo độ hỗn loạn (Gini / Entropy)',
      '2. Chọn đặc trưng chia thuần khiết nhất',
      '3. Dừng khi Pure & lấy Majority',
    ];
    return (
      <div className="my-10 flex min-h-[240px] flex-col items-center justify-center gap-5 text-center">
        <p className="max-w-xl text-base text-[#172A43] leading-relaxed">
          Toàn bộ trực giác xây dựng và suy luận của <strong className="text-[#205089]">Decision Tree</strong> chỉ gói gọn trong đúng 3 bước lặp:
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {steps.map((step) => (
            <span key={step} className="rounded-xl border border-[#B8C8DA] bg-[#EFF3F8] px-3.5 py-2 text-sm font-semibold text-[#205089]">
              {step}
            </span>
          ))}
        </div>
        <p className="max-w-xl text-sm text-[#475569] leading-relaxed">
          Ở các trang tiếp theo, chúng ta sẽ hệ thống hóa lại bằng thuật toán <strong className="text-[#172A43]">ID3</strong> với công thức <strong className="text-[#172A43]">Entropy</strong> và <strong className="text-[#172A43]">Information Gain</strong> trên các bộ dữ liệu chuẩn.
        </p>
      </div>
    );
  }

  if (
    stage === 'example-predict-new-sample-intro' ||
    stage === 'example-predict-new-sample-soda' ||
    stage === 'example-predict-new-sample-age'
  ) {
    const isIntro = stage === 'example-predict-new-sample-intro';
    const isSodaStep = stage === 'example-predict-new-sample-soda';
    const isAgeStep = stage === 'example-predict-new-sample-age';
    const darkId = `dt-pred-dark-${uid}`;
    const redId = `dt-pred-red-${uid}`;
    const headerY = 64;
    const rowH = 44;

    return (
      <div className="my-6 w-full flex items-center justify-center">
        <svg viewBox="0 0 920 355" className="w-full max-w-4xl h-auto" role="img" aria-label="Phân loại một mẫu dữ liệu mới bằng cách đi từ trên xuống dưới theo Decision Tree">
          <defs>
            <SvgArrowMarker id={darkId} color={DARK_INK} />
            <SvgArrowMarker id={redId} color={ACCENT_RED} />
          </defs>

          <rect x={TABLE_COL_X[0]} y={headerY} width={TABLE_COL_W * 4} height={TABLE_HEADER_H + rowH} rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <IceCreamHeader headerY={headerY} />
          <rect x={TABLE_COL_X[0]} y={headerY + TABLE_HEADER_H} width={TABLE_COL_W * 4} height={rowH} fill="#F8FAFC" />
          <line x1={TABLE_COL_X[0]} y1={headerY + TABLE_HEADER_H} x2={TABLE_COL_X[0] + TABLE_COL_W * 4} y2={headerY + TABLE_HEADER_H} stroke="#E2E8F0" strokeWidth="1" />
          {['Yes', 'Yes', '15', '???'].map((val, ci) => (
            <text key={ci} x={TABLE_COL_X[ci] + TABLE_COL_W / 2} y={headerY + TABLE_HEADER_H + 27} textAnchor="middle" fontSize="14.5" fontWeight="700" fill={ci === 3 ? LEAF_GREEN : DARK_INK}>
              {val}
            </text>
          ))}

          <SvgArrowPath d="M 304 140 C 440 180, 560 0, 696 36" markerId={redId} stroke={ACCENT_RED} strokeWidth={2.5} />

          <SvgBranchEdge x1={686} y1={86} x2={604} y2={124} markerId={darkId} label="True" lx={626} ly={104} />
          <g opacity={isIntro ? 1 : 0.25}>
            <SvgBranchEdge x1={714} y1={86} x2={796} y2={124} markerId={darkId} label="False" lx={774} ly={104} />
            <SvgNodeBox x={736} y={128} w={144} h={56} lines={['Không thích', 'Kem']} fill={LEAF_GREEN} fontSize={14.5} />
          </g>
          <SvgNodeBox x={624} y={44} w={152} h={42} lines="Thích Soda?" fontSize={15.5} />

          <g opacity={isIntro ? 1 : 0.25}>
            <SvgBranchEdge x1={570} y1={170} x2={504} y2={226} markerId={darkId} label="True" lx={518} ly={198} labelSize={13} />
            <SvgNodeBox x={418} y={230} w={144} h={56} lines={['Không thích', 'Kem']} fill={LEAF_GREEN} fontSize={14.5} />
          </g>
          <g opacity={isIntro || isAgeStep ? 1 : 0.25}>
            <SvgBranchEdge x1={598} y1={170} x2={664} y2={226} markerId={darkId} label="False" lx={650} ly={198} labelSize={13} />
            <SvgNodeBox x={606} y={230} w={128} h={46} lines="Thích Kem" fill={LEAF_GREEN} fontSize={15} />
          </g>
          <SvgNodeBox x={512} y={128} w={144} h={42} lines="Tuổi < 12.5" fill={ACTION_BLUE} fontSize={14.5} />

          {isIntro && (
            <>
              <text x="175" y="246" textAnchor="middle" fontSize="17" fill={DARK_INK}>Khi có một <tspan fontWeight="700" fill={DEEP_BLUE}>mẫu mới</tspan> cần phân loại,</text>
              <text x="175" y="274" textAnchor="middle" fontSize="17" fill={DARK_INK}>ta chỉ cần cho dữ liệu đi từ trên xuống dưới</text>
              <text x="175" y="302" textAnchor="middle" fontSize="17" fill={DARK_INK}>theo <tspan fontWeight="700" fill={DEEP_BLUE}>Decision Tree</tspan>.</text>
            </>
          )}
          {isSodaStep && (
            <>
              <SvgArrowPath d="M 195 236 L 126 168" markerId={darkId} />
              <SvgArrowPath d="M 195 236 L 502 154" markerId={darkId} />
              <text x="195" y="264" textAnchor="middle" fontSize="17" fill={DARK_INK}>Vì người này <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Soda (Yes)</tspan>,</text>
              <text x="195" y="292" textAnchor="middle" fontSize="17" fill={DARK_INK}>ta đi theo nhánh <tspan fontWeight="700">True</tspan> bên trái...</text>
            </>
          )}
          {isAgeStep && (
            <>
              <SvgArrowPath d="M 195 228 L 192 168" markerId={darkId} />
              <SvgArrowPath d="M 245 302 Q 445 348 650 284" markerId={darkId} />
              <text x="195" y="256" textAnchor="middle" fontSize="17" fill={DARK_INK}>...và vì <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi = 15</tspan> (<tspan fontWeight="700">Tuổi &lt; 12.5</tspan> là <tspan fontWeight="700">False</tspan>),</text>
              <text x="195" y="284" textAnchor="middle" fontSize="17" fill={DARK_INK}>ta đi sang phải và dự đoán là <tspan fontWeight="700" fill={LEAF_GREEN}>Thích Kem</tspan>.</text>
            </>
          )}
        </svg>
      </div>
    );
  }

  if (
    stage === 'example-leaf-majority-intro' ||
    stage === 'example-leaf-output-no' ||
    stage === 'example-leaf-output-yes'
  ) {
    const isMajorityIntro = stage === 'example-leaf-majority-intro';
    const isOutNo = stage === 'example-leaf-output-no';
    const isOutYes = stage === 'example-leaf-output-yes';
    const darkId = `dt-out-dark-${uid}`;
    const noLeafOp = isOutYes ? 0.25 : 1;
    const yesLeafOp = isOutYes ? 1 : 0.25;

    return (
      <div className="my-6 w-full flex items-center justify-center">
        <svg viewBox="0 0 760 365" className="w-full max-w-3xl h-auto" role="img" aria-label="Chuyển đổi kết quả đếm tại các nút lá thành quyết định đầu ra cuối cùng">
          <defs><SvgArrowMarker id={darkId} color={DARK_INK} /></defs>

          <SvgBranchEdge x1={426} y1={54} x2={344} y2={92} markerId={darkId} label="True" lx={366} ly={72} />
          <SvgBranchEdge x1={454} y1={54} x2={536} y2={92} markerId={darkId} label="False" lx={514} ly={72} opacity={noLeafOp} />
          <SvgNodeBox x={364} y={12} w={152} h={42} lines="Thích Soda?" fontSize={15.5} />

          <SvgBranchEdge x1={310} y1={136} x2={244} y2={194} markerId={darkId} label="True" lx={258} ly={166} labelSize={13} opacity={noLeafOp} />
          <SvgBranchEdge x1={338} y1={136} x2={404} y2={194} markerId={darkId} label="False" lx={390} ly={166} labelSize={13} opacity={yesLeafOp} />
          <SvgNodeBox x={252} y={94} w={144} h={42} lines="Tuổi < 12.5" fill={ACTION_BLUE} fontSize={14.5} />

          {isMajorityIntro ? (
            <>
              <SvgLeafCountBox cx={546} y={94} w={140} h={72} title="Thích Kem?" yes="0" no="3" opacity={noLeafOp} />
              <SvgLeafCountBox cx={230} y={198} w={136} h={72} title="Thích Kem?" yes="0" no="1" opacity={noLeafOp} />
              <SvgLeafCountBox cx={410} y={198} w={136} h={72} title="Thích Kem?" yes="3" no="0" opacity={yesLeafOp} />
            </>
          ) : (
            <>
              <SvgNodeBox x={476} y={94} w={144} h={56} lines={['Không thích', 'Kem']} fill={LEAF_GREEN} fontSize={14.5} opacity={noLeafOp} />
              <SvgNodeBox x={158} y={198} w={144} h={56} lines={['Không thích', 'Kem']} fill={LEAF_GREEN} fontSize={14.5} opacity={noLeafOp} />
              {isOutNo ? (
                <SvgLeafCountBox cx={410} y={198} w={136} h={72} title="Thích Kem?" yes="3" no="0" opacity={yesLeafOp} />
              ) : (
                <SvgNodeBox x={346} y={198} w={128} h={46} lines="Thích Kem" fill={LEAF_GREEN} fontSize={15} opacity={yesLeafOp} />
              )}
            </>
          )}

          {isMajorityIntro && (
            <>
              <SvgArrowPath d="M 380 296 Q 310 278 246 278" markerId={darkId} />
              <SvgArrowPath d="M 380 296 Q 485 268 544 176" markerId={darkId} />
              <text x="380" y="324" textAnchor="middle" fontSize="17" fill={DARK_INK}>
                Mục tiêu cuối cùng là đưa ra <tspan fontWeight="700" fill={DEEP_BLUE}>quyết định đầu ra</tspan> chứ không phải số đếm —
              </text>
              <text x="380" y="350" textAnchor="middle" fontSize="17" fill={DARK_INK}>
                vì đa số ở hai Nút lá này đều <tspan fontWeight="700">Không thích Kem</tspan>...
              </text>
            </>
          )}
          {isOutNo && (
            <>
              <SvgArrowPath d="M 380 296 Q 310 278 246 264" markerId={darkId} />
              <SvgArrowPath d="M 380 296 Q 485 268 544 160" markerId={darkId} />
              <text x="380" y="326" textAnchor="middle" fontSize="17.5" fill={DARK_INK}>
                ...nên giá trị đầu ra của hai Nút lá này là <tspan fontWeight="700" fill={LEAF_GREEN}>Không thích Kem</tspan>.
              </text>
            </>
          )}
          {isOutYes && (
            <>
              <SvgArrowPath d="M 380 302 L 404 252" markerId={darkId} />
              <text x="380" y="330" textAnchor="middle" fontSize="17.5" fill={DARK_INK}>
                ...còn Nút lá còn lại (<tspan fontWeight="700">3 Yes, 0 No</tspan>) có giá trị đầu ra là <tspan fontWeight="700" fill={LEAF_GREEN}>Thích Kem</tspan>.
              </text>
            </>
          )}
        </svg>
      </div>
    );
  }

  if (stage === 'example-soda-left-age-3-thresholds') {
    const thresholds = [
      { label: 'Tuổi < 12.5', left: '0 Yes, 1 No', right: '3 Yes, 0 No', gini: '0', best: true },
      { label: 'Tuổi < 26.5', left: '1 Yes, 1 No', right: '2 Yes, 0 No', gini: '0.25', best: false },
      { label: 'Tuổi < 36.5', left: '2 Yes, 1 No', right: '1 Yes, 0 No', gini: '0.333', best: false },
    ];
    return (
      <div className="my-8 flex flex-col items-center justify-center gap-5 text-center">
        <p className="text-base text-[#172A43] leading-relaxed">
          Tính <strong className="text-[#205089]">Total Gini Impurity</strong> cho 3 ngưỡng của cột <strong className="text-[#205089]">Tuổi</strong> (trên 4 người Thích Soda):
        </p>
        <div className="grid w-full max-w-2xl gap-3 text-left">
          {thresholds.map((t) => (
            <div
              key={t.label}
              className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border px-4 py-3 ${
                t.best ? 'border-[#2E8A5A] bg-[#ECFDF5] text-[#14532D]' : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#172A43]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`rounded-lg px-3 py-1 text-sm font-bold text-white ${t.best ? 'bg-[#205089]' : 'bg-[#64748B]'}`}>{t.label}</span>
                <span className="text-xs text-[#475569]">True ({t.left}) · False ({t.right})</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold">Total Gini = <span className={t.best ? 'text-[#2E8A5A]' : ''}>{t.gini}</span></span>
                {t.best && <span className="rounded-full bg-[#2E8A5A] px-2.5 py-0.5 text-xs font-semibold text-white">Thấp nhất</span>}
              </div>
            </div>
          ))}
        </div>
        <p className="max-w-xl text-sm text-[#475569] leading-relaxed">
          Ngưỡng <strong className="text-[#205089]">Tuổi &lt; 12.5</strong> có Total Gini Impurity thấp nhất (<strong className="text-[#2E8A5A]">0</strong>), nên đây là ứng viên đại diện cho cột Tuổi.
        </p>
      </div>
    );
  }

  if (stage === 'example-soda-left-popcorn-gini') {
    const darkId = `dt-spg-dark-${uid}`;
    return (
      <div className="my-5 w-full flex items-center justify-center">
        <svg viewBox="0 0 820 310" className="w-full max-w-3xl h-auto" role="img" aria-label="Tính Gini Impurity cho hai nút lá và Total Gini của Thích Bắp rang trong nhánh Thích Soda = True">
          <defs><SvgArrowMarker id={darkId} color={DARK_INK} /></defs>
          <g opacity="0.35">
            <SvgBranchEdge x1={466} y1={54} x2={394} y2={86} markerId={darkId} label="True" lx={412} ly={70} />
            <SvgBranchEdge x1={494} y1={54} x2={566} y2={86} markerId={darkId} label="False" lx={548} ly={70} />
            <SvgNodeBox x={404} y={12} w={152} h={42} lines="Thích Soda?" fontSize={15.5} />
            <rect x="512" y="90" width="144" height="72" rx="10" fill={LEAF_GREEN} />
            <text x="584" y="110" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
            <text x="548" y="148" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">0 Yes</text>
            <text x="620" y="148" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">3 No</text>
          </g>

          <SvgBranchEdge x1={354} y1={130} x2={294} y2={180} markerId={darkId} label="True" lx={306} ly={154} labelSize={13} />
          <SvgBranchEdge x1={382} y1={130} x2={442} y2={180} markerId={darkId} label="False" lx={432} ly={154} labelSize={13} />
          <SvgNodeBox x={292} y={90} w={152} h={40} rx={9} lines="Thích Bắp rang?" fontSize={14.5} />

          <SvgLeafCountBox cx={284} y={184} w={136} h={72} title="Thích Kem?" yes={1} no={1} />
          <text x="284" y="280" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={DARK_INK}>Gini = 0.5</text>

          <SvgLeafCountBox cx={456} y={184} w={136} h={72} title="Thích Kem?" yes={2} no={0} />
          <text x="456" y="280" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={LEAF_GREEN}>Gini = 0</text>
        </svg>
      </div>
    );
  }

  if (SODA_SUBTREE_STAGES.has(stage)) {
    const isRightPure = stage === 'example-soda-right-pure';
    const isPopcornUnderSoda = stage === 'example-soda-left-popcorn-counts';
    const isAgeMidpointsUnderSoda = stage === 'example-soda-left-age-midpoints';
    const isChooseAge125 = stage === 'example-soda-left-choose-age-125';
    const isFinalPureTree = stage === 'example-soda-final-pure-tree';
    const darkId = `dt-s2-dark-${uid}`;
    const redId = `dt-s2-red-${uid}`;
    const headerY = 62;
    const rowH = 42;

    const sodaParentHeader = (
      <>
        <SvgBranchEdge x1={656} y1={54} x2={584} y2={86} markerId={darkId} label="True" lx={602} ly={70} />
        <SvgBranchEdge x1={684} y1={54} x2={756} y2={86} markerId={darkId} label="False" lx={738} ly={70} opacity={0.25} />
        <SvgNodeBox x={594} y={12} w={152} h={42} lines="Thích Soda?" fontSize={15.5} />
        <SvgLeafCountBox cx={560} y={90} h={72} fill={ACTION_BLUE} title="Thích Kem?" yes={3} no={1} />
        <SvgLeafCountBox cx={774} y={90} h={72} title="Thích Kem?" yes={0} no={3} opacity={0.25} />
      </>
    );

    return (
      <div className="my-6 w-full flex items-center justify-center">
        <svg
          viewBox="0 0 920 432"
          className="w-full max-w-4xl h-auto"
          role="img"
          aria-label={
            isRightPure
              ? 'Cây Thích Soda với nhánh phải thuần khiết ứng với các dòng Thích Soda = No'
              : 'Nhánh trái Thích Soda chưa thuần khiết ứng với các dòng Thích Soda = Yes'
          }
        >
          <defs>
            <SvgArrowMarker id={darkId} color={DARK_INK} />
            <SvgArrowMarker id={redId} color={ACCENT_RED} />
          </defs>

          <IceCreamTableSvg
            headerY={headerY}
            rowH={rowH}
            cellOpacityAt={(row) => ((isRightPure ? row[1] === 'No' : row[1] === 'Yes') ? 1 : 0.25)}
            highlightRowAt={(row) => !isAgeMidpointsUnderSoda && (isRightPure ? row[1] === 'No' : row[1] === 'Yes')}
          />

          {isAgeMidpointsUnderSoda && (
            <>
              <rect x={TABLE_COL_X[2]} y={headerY + TABLE_HEADER_H} width={TABLE_COL_W} height={rowH} fill="none" stroke={ACCENT_RED} strokeWidth="2.5" />
              <rect x={TABLE_COL_X[2]} y={headerY + TABLE_HEADER_H + 2 * rowH} width={TABLE_COL_W} height={3 * rowH} fill="none" stroke={ACCENT_RED} strokeWidth="2.5" />
              {([['12.5', 1.5], ['26.5', 3], ['36.5', 4]] as const).map(([label, rowIdx]) => {
                const y = headerY + TABLE_HEADER_H + rowIdx * rowH - 13;
                return (
                  <g key={label}>
                    <rect x={120} y={y} width={48} height={26} rx="4" fill="#FFFFFF" stroke={DARK_INK} strokeWidth="1.8" />
                    <text x={144} y={y + 18} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={DARK_INK}>{label}</text>
                  </g>
                );
              })}
            </>
          )}

          {isRightPure ? (
            <>
              <g opacity="0.3">
                <SvgBranchEdge x1={626} y1={84} x2={554} y2={122} markerId={darkId} label="True" lx={572} ly={102} />
                <SvgLeafCountBox cx={530} y={126} title="Thích Kem?" yes={3} no={1} />
              </g>
              <SvgBranchEdge x1={654} y1={84} x2={726} y2={122} markerId={darkId} label="False" lx={708} ly={102} />
              <SvgNodeBox x={564} y={42} w={152} h={42} lines="Thích Soda?" fontSize={15.5} />
              <SvgLeafCountBox cx={744} y={126} title="Thích Kem?" yes={0} no={3} />
              <text x="636" y="264" textAnchor="middle" fontSize="18" fill={DARK_INK}>Giờ ta viết lại cây <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Soda?</tspan>.</text>
              <text x="636" y="294" textAnchor="middle" fontSize="18" fill={DARK_INK}>Nút lá bên phải (<tspan fontWeight="700" fill={LEAF_GREEN}>0 Yes, 3 No</tspan>) đã</text>
              <text x="636" y="324" textAnchor="middle" fontSize="18" fill={DARK_INK}><tspan fontWeight="700" fill={LEAF_GREEN}>thuần khiết (Pure)</tspan>, nên ta không cần</text>
              <text x="636" y="354" textAnchor="middle" fontSize="18" fill={DARK_INK}>chia thêm gì ở nhánh đó nữa.</text>
            </>
          ) : isPopcornUnderSoda ? (
            <>
              {sodaParentHeader}
              <SvgArrowPath d="M 488 142 Q 456 164 456 196" markerId={redId} stroke={ACCENT_RED} />
              <SvgBranchEdge x1={444} y1={242} x2={394} y2={292} markerId={darkId} label="True" lx={404} ly={266} labelSize={12.5} />
              <SvgBranchEdge x1={472} y1={242} x2={522} y2={292} markerId={darkId} label="False" lx={514} ly={266} labelSize={12.5} />
              <SvgNodeBox x={382} y={202} w={152} h={40} rx={9} lines="Thích Bắp rang?" fontSize={14.5} />
              <SvgLeafCountBox cx={384} y={296} w={136} h={72} title="Thích Kem?" yes={1} no={1} />
              <SvgLeafCountBox cx={536} y={296} w={136} h={72} title="Thích Kem?" yes={2} no={0} />
              <SvgNodeBox x={614} y={202} w={144} h={40} rx={9} lines="Tuổi < ???" fill={ACTION_BLUE} fontSize={14.5} opacity={0.25} />
              <text x="760" y="310" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>Đếm 4 người <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Soda</tspan> theo</text>
              <text x="760" y="336" textAnchor="middle" fontSize="16.5" fill={DARK_INK}><tspan fontWeight="700" fill={DEEP_BLUE}>Thích Bắp rang</tspan>: <tspan fontWeight="700">1 Yes, 1 No</tspan></text>
              <text x="760" y="362" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>và <tspan fontWeight="700" fill={LEAF_GREEN}>2 Yes, 0 No</tspan>.</text>
            </>
          ) : isAgeMidpointsUnderSoda ? (
            <>
              {sodaParentHeader}
              <g opacity="0.3">
                <SvgNodeBox x={382} y={202} w={152} h={40} rx={9} lines="Thích Bắp rang?" fontSize={14.5} />
                <text x="458" y="264" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={DARK_INK}>Gini = 0.25</text>
              </g>
              <SvgArrowPath d="M 632 142 Q 666 164 676 196" markerId={redId} stroke={ACCENT_RED} />
              <SvgNodeBox x={614} y={202} w={144} h={40} rx={9} lines="Tuổi < ???" fill={ACTION_BLUE} fontSize={14.5} />
              <SvgBranchEdge x1={676} y1={242} x2={638} y2={276} markerId={darkId} strokeWidth={2} opacity={0.3} />
              <SvgBranchEdge x1={696} y1={242} x2={734} y2={276} markerId={darkId} strokeWidth={2} opacity={0.3} />
              <text x="610" y="330" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>Đối với cột <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi</tspan>, lần này ta chỉ tính</text>
              <text x="610" y="356" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>trung bình cho 4 người <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Soda</tspan> (<tspan fontWeight="700">12.5, 26.5, 36.5</tspan>).</text>
              <SvgArrowPath d="M 430 356 Q 310 420 198 334" markerId={darkId} />
            </>
          ) : isChooseAge125 ? (
            <>
              {sodaParentHeader}
              <SvgArrowPath d="M 480 142 Q 452 164 454 196" markerId={redId} stroke={ACCENT_RED} />
              <SvgArrowPath d="M 640 142 Q 668 164 666 196" markerId={redId} stroke={ACCENT_RED} />
              <SvgNodeBox x={378} y={202} w={152} h={40} rx={9} lines="Thích Bắp rang?" fontSize={14.5} />
              <text x="454" y="264" textAnchor="middle" fontSize="15" fontWeight="700" fill={DARK_INK}>Gini = 0.25</text>
              <text x="564" y="227" textAnchor="middle" fontSize="16" fontWeight="600" fill={NAVY_INK}>hay</text>
              <SvgNodeBox x={598} y={202} w={144} h={40} rx={9} lines="Tuổi < 12.5" fill={ACTION_BLUE} fontSize={14.5} />
              <text x="670" y="264" textAnchor="middle" fontSize="15" fontWeight="700" fill={LEAF_GREEN}>Gini = 0</text>
              <SvgArrowPath d="M 550 322 L 480 272" markerId={darkId} />
              <SvgArrowPath d="M 550 322 L 656 272" markerId={darkId} />
              <text x="570" y="348" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>Vì <tspan fontWeight="700" fill={LEAF_GREEN}>0</tspan> nhỏ hơn <tspan fontWeight="700">0.25</tspan>, ta dùng <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi &lt; 12.5</tspan></text>
              <text x="570" y="374" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>để chia nhánh này thành các <tspan fontWeight="700" fill={LEAF_GREEN}>Nút lá</tspan>.</text>
            </>
          ) : isFinalPureTree ? (
            <>
              <SvgBranchEdge x1={656} y1={54} x2={574} y2={92} markerId={darkId} label="True" lx={596} ly={72} />
              <SvgBranchEdge x1={684} y1={54} x2={766} y2={92} markerId={darkId} label="False" lx={744} ly={72} />
              <SvgNodeBox x={594} y={12} w={152} h={42} lines="Thích Soda?" fontSize={15.5} />
              <SvgBranchEdge x1={540} y1={136} x2={474} y2={196} markerId={darkId} label="True" lx={488} ly={166} labelSize={13} />
              <SvgBranchEdge x1={568} y1={136} x2={634} y2={196} markerId={darkId} label="False" lx={620} ly={166} labelSize={13} />
              <SvgNodeBox x={482} y={94} w={144} h={42} lines="Tuổi < 12.5" fill={ACTION_BLUE} fontSize={14.5} />
              <SvgLeafCountBox cx={776} y={94} w={140} h={72} title="Thích Kem?" yes={0} no={3} />
              <SvgLeafCountBox cx={460} y={200} w={136} h={72} title="Thích Kem?" yes={0} no={1} />
              <SvgLeafCountBox cx={640} y={200} w={136} h={72} title="Thích Kem?" yes={3} no={0} />
              <text x="605" y="336" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>Đến đây, tất cả các <tspan fontWeight="700" fill={LEAF_GREEN}>Nút lá</tspan> (<tspan fontWeight="700">0|1, 3|0, 0|3</tspan>) đều đã</text>
              <text x="605" y="364" textAnchor="middle" fontSize="16.5" fill={DARK_INK}><tspan fontWeight="700" fill={LEAF_GREEN}>thuần khiết (Pure)</tspan>, nên ta dừng lại và không chia tiếp nữa.</text>
            </>
          ) : (
            <>
              <SvgBranchEdge x1={626} y1={58} x2={554} y2={90} markerId={darkId} label="True" lx={572} ly={74} />
              <SvgBranchEdge x1={654} y1={58} x2={726} y2={90} markerId={darkId} label="False" lx={708} ly={74} opacity={0.25} />
              <SvgNodeBox x={564} y={16} w={152} h={42} lines="Thích Soda?" fontSize={15.5} />
              <SvgLeafCountBox cx={530} y={94} fill={ACTION_BLUE} title="Thích Kem?" yes={3} no={1} />
              <SvgLeafCountBox cx={744} y={94} title="Thích Kem?" yes={0} no={3} opacity={0.25} />
              <SvgArrowPath d="M 450 144 Q 422 168 424 202" markerId={redId} stroke={ACCENT_RED} />
              <text x="402" y="160" textAnchor="middle" fontSize="16" fontWeight="700" fill={DARK_INK}>???</text>
              <SvgArrowPath d="M 610 144 Q 638 168 636 202" markerId={redId} stroke={ACCENT_RED} />
              <text x="658" y="160" textAnchor="middle" fontSize="16" fontWeight="700" fill={DARK_INK}>???</text>
              <SvgNodeBox x={348} y={210} w={152} h={40} rx={9} lines="Thích Bắp rang?" fontSize={14.5} />
              <SvgBranchEdge x1={414} y1={250} x2={376} y2={284} markerId={darkId} strokeWidth={2} opacity={0.3} />
              <SvgBranchEdge x1={434} y1={250} x2={472} y2={284} markerId={darkId} strokeWidth={2} opacity={0.3} />
              <text x="530" y="236" textAnchor="middle" fontSize="17" fontWeight="600" fill={NAVY_INK}>hay</text>
              <SvgNodeBox x={564} y={210} w={144} h={40} rx={9} lines="Tuổi < ???" fill={ACTION_BLUE} fontSize={14.5} />
              <SvgBranchEdge x1={626} y1={250} x2={588} y2={284} markerId={darkId} strokeWidth={2} opacity={0.3} />
              <SvgBranchEdge x1={646} y1={250} x2={684} y2={284} markerId={darkId} strokeWidth={2} opacity={0.3} />
              <text x="615" y="346" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>Nhánh trái (<tspan fontWeight="700">3 Yes, 1 No</tspan>) chưa thuần khiết (<tspan fontWeight="700" fill={ACCENT_RED}>Impure</tspan>),</text>
              <text x="615" y="374" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>ta thử chia tiếp theo <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Bắp rang</tspan> hay <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi</tspan>.</text>
            </>
          )}
        </svg>
      </div>
    );
  }

  if (stage === 'example-final-root-soda') {
    const candidates = [
      { name: 'Thích Bắp rang?', gini: '0.405', best: false },
      { name: 'Thích Soda?', gini: '0.214', best: true },
      { name: 'Tuổi < 15?', gini: '0.343', best: false },
    ];
    return (
      <div className="my-8 flex flex-col items-center justify-center gap-6 text-center">
        <p className="text-base text-[#172A43] leading-relaxed">
          Nhắc lại <strong className="text-[#205089]">Gini Impurity</strong> của cả 3 ứng viên cho <strong className="text-[#205089]">Root Node</strong>:
        </p>
        <div className="grid w-full max-w-2xl grid-cols-1 sm:grid-cols-3 gap-3">
          {candidates.map((c) => (
            <div
              key={c.name}
              className={`flex flex-col items-center justify-center gap-2 rounded-xl border px-4 py-4 ${
                c.best ? 'border-[#2E8A5A] bg-[#ECFDF5] shadow-sm' : 'border-[#CBD5E1] bg-[#F8FAFC]'
              }`}
            >
              <span className={`rounded-lg px-3 py-1.5 text-sm font-bold text-white ${c.best ? 'bg-[#205089]' : 'bg-[#64748B]'}`}>{c.name}</span>
              <span className="text-sm font-semibold text-[#172A43]">Gini = <strong className={c.best ? 'text-[#2E8A5A] text-base' : ''}>{c.gini}</strong></span>
              {c.best && <span className="rounded-full bg-[#2E8A5A] px-2.5 py-0.5 text-xs font-semibold text-white">Thấp nhất → Root Node</span>}
            </div>
          ))}
        </div>
        <p className="max-w-xl text-sm text-[#475569] leading-relaxed">
          Vì <strong className="text-[#205089]">Thích Soda</strong> có Gini Impurity thấp nhất (<strong className="text-[#2E8A5A]">0.214</strong>), ta chọn <strong className="text-[#205089]">Thích Soda</strong> làm <strong className="text-[#172A43]">Root Node</strong> cuối cùng cho cả bảng dữ liệu.
        </p>
      </div>
    );
  }

  if (stage === 'example-impurity-intuition') {
    const cases = [
      { bits: '00000  /  11111', badge: 'Thuần khiết', accent: 'border-[#2E8A5A] bg-[#ECFDF5] text-[#14532D]', pill: 'bg-[#2E8A5A] text-white' },
      { bits: '01000', badge: 'Ít hỗn loạn', accent: 'border-[#B8C8DA] bg-[#EFF3F8] text-[#172A43]', pill: 'bg-[#205089] text-white' },
      { bits: '010101', badge: 'Hỗn loạn cao', accent: 'border-[#FCA5A5] bg-[#FEF2F2] text-[#7F1D1D]', pill: 'bg-[#DC2626] text-white' },
    ];
    return (
      <div className="my-8 flex flex-col items-center justify-center gap-5 text-center">
        <p className="text-base text-[#172A43] leading-relaxed">
          Có thể hiểu đơn giản <strong className="text-[#205089]">Entropy</strong> hay <strong className="text-[#205089]">Gini</strong> là thước đo <strong className="text-[#205089]">độ hỗn loạn</strong> của dữ liệu:
        </p>
        <div className="grid w-full max-w-md gap-3">
          {cases.map((item) => (
            <div key={item.bits} className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 ${item.accent}`}>
              <code className="rounded-md bg-white/90 px-2.5 py-1 font-mono text-base font-bold tracking-wider text-[#172A43] border border-[#CBD5E1]">{item.bits}</code>
              <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${item.pill}`}>{item.badge}</span>
            </div>
          ))}
        </div>
        <p className="max-w-xl text-sm text-[#475569] leading-relaxed">
          Như vậy, <strong className="text-[#172A43]">Entropy</strong> hay <strong className="text-[#172A43]">Gini càng cao thì càng hỗn loạn</strong> — ví dụ chuỗi <code className="font-semibold text-[#172A43]">01000</code> sẽ có Entropy và Gini thấp hơn <code className="font-semibold text-[#172A43]">010101</code>.
        </p>
      </div>
    );
  }

  if (COMPARE_STAGES.has(stage)) {
    const darkId = `dt-cmp2-dark-${uid}`;
    const redId = `dt-cmp2-red-${uid}`;
    const greenId = `dt-cmp2-green-${uid}`;

    const renderMiniTree = (
      offsetY: number,
      rootLabel: string,
      leftCounts: readonly [string, string],
      rightCounts: readonly [string, string],
      opts?: MiniTreeOpts,
    ) => {
      const leftOp = opts?.leftOpacity ?? 1;
      const rightOp = opts?.rightOpacity ?? 1;
      return (
        <g transform={`translate(0, ${offsetY})`}>
          <SvgBranchEdge x1={696} y1={48} x2={624} y2={92} markerId={darkId} label="True" lx={644} ly={68} labelSize={13} strokeWidth={2.3} opacity={leftOp} />
          <SvgBranchEdge x1={724} y1={48} x2={796} y2={92} markerId={darkId} label="False" lx={776} ly={68} labelSize={13} strokeWidth={2.3} opacity={rightOp} />
          <SvgNodeBox x={634} y={6} w={152} h={42} lines={rootLabel} fontSize={15} opacity={opts?.rootOpacity ?? 1} />
          <SvgLeafCountBox cx={608} y={96} title="Thích Kem?" yes={leftCounts[0]} no={leftCounts[1]} opacity={leftOp} />
          <SvgLeafCountBox cx={812} y={96} title="Thích Kem?" yes={rightCounts[0]} no={rightCounts[1]} opacity={rightOp} />
          {opts?.leftSubLabel && (
            <text x="608" y="196" textAnchor="middle" fontSize="14" fontWeight="600" fill="#64748B" opacity={opts.leftSubOpacity ?? leftOp}>
              {opts.leftSubLabel}
            </text>
          )}
          {opts?.rightSubLabel && (
            <text x="812" y="196" textAnchor="middle" fontSize="14" fontWeight="600" fill="#64748B" opacity={opts.rightSubOpacity ?? rightOp}>
              {opts.rightSubLabel}
            </text>
          )}
        </g>
      );
    };

    if (GINI_STAGES.has(stage)) {
      const isIgSodaTotal = stage === 'example-ig-soda-total';
      const miniOpts =
        stage === 'example-gini-popcorn-leaves' || stage === 'example-gini-popcorn-summary'
          ? undefined
          : (GINI_MINI_TREE_OPTS[stage] ?? { rightOpacity: 0.25 });

      const giniCopy: Partial<Record<DtSimpleStage, ReactNode>> = {
        'example-gini-popcorn-leaves': (
          <>
            <text x="215" y="138" textAnchor="middle" fontSize="18" fill={DARK_INK}>Để tính <tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan> cho <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Bắp rang</tspan>,</text>
            <text x="215" y="166" textAnchor="middle" fontSize="18" fill={DARK_INK}>ta bắt đầu tính <tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan></text>
            <text x="215" y="194" textAnchor="middle" fontSize="18" fill={DARK_INK}>cho từng <tspan fontWeight="700" fill={LEAF_GREEN}>Nút lá (Leaf)</tspan> riêng lẻ.</text>
            <SvgArrowPath d="M 382 170 L 526 154" markerId={redId} stroke={ACCENT_RED} strokeWidth={2.6} />
            <SvgArrowPath d="M 382 178 Q 600 232 792 200" markerId={redId} stroke={ACCENT_RED} strokeWidth={2.6} />
          </>
        ),
        'example-gini-formula': (
          <>
            <text x="225" y="138" textAnchor="middle" fontSize="18" fill={DARK_INK}>Chỉ số <tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan> cho</text>
            <text x="225" y="166" textAnchor="middle" fontSize="18" fill={DARK_INK}><tspan fontWeight="700" fill={LEAF_GREEN}>Nút lá bên trái</tspan> được tính bằng:</text>
            <SvgArrowPath d="M 366 154 Q 450 166 524 154" markerId={redId} stroke={ACCENT_RED} strokeWidth={2.6} />
          </>
        ),
        'example-gini-left-yes': (
          <>
            <text x="225" y="124" textAnchor="middle" fontSize="18" fill={DARK_INK}>Xác suất <tspan fontWeight="700" fill={LEAF_GREEN}>Yes</tspan> bằng số mẫu <tspan fontWeight="700">Yes (1)</tspan></text>
            <text x="225" y="152" textAnchor="middle" fontSize="18" fill={DARK_INK}>chia cho tổng số mẫu trong nút lá là <tspan fontWeight="700" fill={DEEP_BLUE}>4 (1 + 3)</tspan>:</text>
          </>
        ),
        'example-gini-left-no': (
          <>
            <text x="225" y="124" textAnchor="middle" fontSize="18" fill={DARK_INK}>Cuối cùng, ta trừ đi bình phương xác suất</text>
            <text x="225" y="152" textAnchor="middle" fontSize="18" fill={DARK_INK}>mẫu <tspan fontWeight="700" fill={DEEP_BLUE}>No (3 / 4)</tspan> trong nút lá này:</text>
          </>
        ),
        'example-gini-right-leaf': (
          <>
            <text x="225" y="124" textAnchor="middle" fontSize="18" fill={DARK_INK}>Tính tương tự cho <tspan fontWeight="700" fill={LEAF_GREEN}>Nút lá bên phải</tspan></text>
            <text x="225" y="152" textAnchor="middle" fontSize="18" fill={DARK_INK}>(những người <tspan fontWeight="700" fill={DEEP_BLUE}>không thích Bắp rang</tspan>):</text>
          </>
        ),
        'example-gini-total-intro': (
          <>
            <text x="225" y="114" textAnchor="middle" fontSize="18" fill={DARK_INK}>Để tính <tspan fontWeight="700" fill={DEEP_BLUE}>Total Gini Impurity</tspan> cho</text>
            <text x="225" y="142" textAnchor="middle" fontSize="18" fill={DARK_INK}><tspan fontWeight="700" fill={DEEP_BLUE}>Thích Bắp rang</tspan>, ta tổng hợp Gini Impurity</text>
            <text x="225" y="170" textAnchor="middle" fontSize="18" fill={DARK_INK}>của cả hai <tspan fontWeight="700" fill={LEAF_GREEN}>Nút lá</tspan> theo số mẫu mỗi nhánh:</text>
          </>
        ),
        'example-gini-total-left-weight': (
          <>
            <text x="215" y="102" textAnchor="middle" fontSize="18" fill={DARK_INK}>Ta bắt đầu bằng cách tính</text>
            <text x="215" y="130" textAnchor="middle" fontSize="18" fill={DARK_INK}><tspan fontWeight="700" fill={DEEP_BLUE}>trọng số (weight)</tspan> cho</text>
            <text x="215" y="158" textAnchor="middle" fontSize="18" fill={DARK_INK}><tspan fontWeight="700" fill={LEAF_GREEN}>Nút lá bên trái</tspan>.</text>
            <SvgArrowPath d="M 285 162 C 335 215, 425 148, 524 148" markerId={darkId} strokeWidth={2.6} />
          </>
        ),
        'example-gini-total-left-num': (
          <>
            <text x="215" y="102" textAnchor="middle" fontSize="18" fill={DARK_INK}>Trọng số của <tspan fontWeight="700" fill={LEAF_GREEN}>Nút lá bên trái</tspan> có tử số</text>
            <text x="215" y="130" textAnchor="middle" fontSize="18" fill={DARK_INK}>là tổng số người trong nút lá đó, <tspan fontWeight="700" fill={DEEP_BLUE}>4</tspan>...</text>
          </>
        ),
        'example-gini-total-left-den': (
          <>
            <text x="215" y="102" textAnchor="middle" fontSize="18" fill={DARK_INK}>...chia cho tổng số người trong cả hai</text>
            <text x="215" y="130" textAnchor="middle" fontSize="18" fill={DARK_INK}><tspan fontWeight="700" fill={LEAF_GREEN}>Nút lá</tspan>, <tspan fontWeight="700" fill={DEEP_BLUE}>7 (4 + 3)</tspan>.</text>
          </>
        ),
        'example-gini-total-left-mul': (
          <>
            <text x="215" y="102" textAnchor="middle" fontSize="18" fill={DARK_INK}>Sau đó ta nhân trọng số đó với</text>
            <text x="215" y="130" textAnchor="middle" fontSize="18" fill={DARK_INK}><tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan> tương ứng của nó, <tspan fontWeight="700" fill={DEEP_BLUE}>0.375</tspan>.</text>
          </>
        ),
        'example-gini-total-popcorn-final': (
          <>
            <text x="225" y="102" textAnchor="middle" fontSize="18" fill={DARK_INK}>Tính tương tự cho <tspan fontWeight="700" fill={LEAF_GREEN}>Nút lá bên phải</tspan> (<tspan fontWeight="700" fill={DEEP_BLUE}>3 / 7 × 0.444</tspan>)</text>
            <text x="225" y="130" textAnchor="middle" fontSize="18" fill={DARK_INK}>rồi cộng hai nhánh lại để được <tspan fontWeight="700" fill={DEEP_BLUE}>Total Gini Impurity</tspan>:</text>
          </>
        ),
        'example-gini-popcorn-summary': (
          <>
            <text x="215" y="132" textAnchor="middle" fontSize="18" fill={DARK_INK}>Vậy <tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan> của</text>
            <text x="215" y="160" textAnchor="middle" fontSize="18" fill={DARK_INK}><tspan fontWeight="700" fill={DEEP_BLUE}>Thích Bắp rang</tspan> là <tspan fontWeight="700">0.405</tspan>.</text>
            <SvgArrowPath d="M 325 148 L 520 144" markerId={darkId} />
          </>
        ),
        'example-entropy-popcorn-left': (
          <>
            <text x="225" y="124" textAnchor="middle" fontSize="18" fill={DARK_INK}>Tương tự Gini, ta tính <tspan fontWeight="700" fill={DEEP_BLUE}>Entropy</tspan> cho</text>
            <text x="225" y="152" textAnchor="middle" fontSize="18" fill={DARK_INK}><tspan fontWeight="700" fill={LEAF_GREEN}>Nút lá bên trái</tspan> (<tspan fontWeight="700">1 Yes, 3 No</tspan>):</text>
          </>
        ),
        'example-entropy-popcorn-right': (
          <>
            <text x="225" y="124" textAnchor="middle" fontSize="18" fill={DARK_INK}>Tính tương tự <tspan fontWeight="700" fill={DEEP_BLUE}>Entropy</tspan> cho</text>
            <text x="225" y="152" textAnchor="middle" fontSize="18" fill={DARK_INK}><tspan fontWeight="700" fill={LEAF_GREEN}>Nút lá bên phải</tspan> (<tspan fontWeight="700">2 Yes, 1 No</tspan>):</text>
          </>
        ),
        'example-ig-popcorn-total': (
          <>
            <text x="225" y="114" textAnchor="middle" fontSize="18" fill={DARK_INK}>Tính <tspan fontWeight="700" fill={DEEP_BLUE}>Conditional Entropy</tspan> và</text>
            <text x="225" y="142" textAnchor="middle" fontSize="18" fill={DARK_INK}><tspan fontWeight="700" fill={DEEP_BLUE}>Information Gain</tspan> cho <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Bắp rang</tspan>:</text>
            <text x="225" y="170" textAnchor="middle" fontSize="16" fill={NAVY_INK}>(với H(S) gốc = 0.985 bit)</text>
          </>
        ),
        'example-ig-soda-total': (
          <>
            <text x="225" y="114" textAnchor="middle" fontSize="18" fill={DARK_INK}>Tính tương tự <tspan fontWeight="700" fill={DEEP_BLUE}>Information Gain</tspan></text>
            <text x="225" y="142" textAnchor="middle" fontSize="18" fill={DARK_INK}>cho cây <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Soda</tspan>:</text>
            <text x="225" y="170" textAnchor="middle" fontSize="16" fill={LEAF_GREEN} fontWeight="700">Nhánh phải thuần khiết nên H = 0!</text>
          </>
        ),
      };

      return (
        <div className="my-5 w-full flex items-center justify-center">
          <svg viewBox="0 0 920 265" className="w-full max-w-4xl h-auto" role="img" aria-label="Tính Gini Impurity cho cây Thích Bắp rang bắt đầu từ từng nút lá">
            <defs>
              <SvgArrowMarker id={darkId} color={DARK_INK} />
              <SvgArrowMarker id={redId} color={ACCENT_RED} />
            </defs>
            {giniCopy[stage]}
            {renderMiniTree(
              14,
              isIgSodaTotal ? 'Thích Soda?' : 'Thích Bắp rang?',
              isIgSodaTotal ? ['3', '1'] : ['1', '3'],
              isIgSodaTotal ? ['0', '3'] : ['2', '1'],
              miniOpts,
            )}
          </svg>
        </div>
      );
    }

    const isImpure = stage === 'example-impure-leaves';
    const isPure = stage === 'example-pure-leaf';
    const isIntuition = stage === 'example-intuition-soda-better';
    const isGiniSodaSummary = stage === 'example-gini-soda-summary';
    const isGiniSodaBetterNeedAge = stage === 'example-gini-soda-better-need-age';

    const compareAria: Partial<Record<DtSimpleStage, string>> = {
      'example-compare-popcorn-soda': 'So sánh hai cây 2 nút lá: Thích Bắp rang và Thích Soda',
      'example-impure-leaves': 'Ba nút lá chứa lẫn người Thích Kem và Không thích Kem',
      'example-pure-leaf': 'Một nút lá thuần nhất chỉ chứa người Không thích Kem',
      'example-intuition-soda-better': 'Trực giác cho thấy cây Thích Soda chia tốt hơn nhờ tạo được một nút lá thuần khiết',
    };

    return (
      <div className="my-6 w-full flex items-center justify-center">
        <svg viewBox="0 0 920 455" className="w-full max-w-4xl h-auto" role="img" aria-label={compareAria[stage] ?? 'Thuật ngữ Impure (không thuần khiết) và Pure (thuần khiết) cho nút lá'}>
          <defs>
            <SvgArrowMarker id={darkId} color={DARK_INK} />
            <SvgArrowMarker id={redId} color={ACCENT_RED} />
            <SvgArrowMarker id={greenId} color={LEAF_GREEN} />
          </defs>

          {stage === 'example-compare-popcorn-soda' && (
            <>
              <text x="210" y="164" textAnchor="middle" fontSize="18" fill={DARK_INK}>Nhìn vào hai cây nhỏ này,</text>
              <text x="210" y="192" textAnchor="middle" fontSize="18" fill={DARK_INK}>không cây nào phân loại hoàn hảo</text>
              <text x="210" y="220" textAnchor="middle" fontSize="18" fill={DARK_INK}>100% ai <tspan fontWeight="700" fill={LEAF_GREEN}>Thích Kem</tspan> và ai</text>
              <text x="210" y="248" textAnchor="middle" fontSize="18" fontWeight="700" fill={DEEP_BLUE}>Không thích Kem.</text>
              <SvgArrowPath d="M 382 192 Q 465 180 520 124" markerId={redId} stroke={ACCENT_RED} strokeWidth={2.8} />
              <SvgArrowPath d="M 382 192 Q 465 215 520 326" markerId={redId} stroke={ACCENT_RED} strokeWidth={2.8} />
            </>
          )}
          {isImpure && (
            <>
              <text x="200" y="162" textAnchor="middle" fontSize="18" fill={DARK_INK}>Cụ thể, ba <tspan fontWeight="700" fill={DEEP_BLUE}>Nút lá (Leaves)</tspan> này</text>
              <text x="200" y="190" textAnchor="middle" fontSize="18" fill={DARK_INK}>đều chứa lẫn cả người</text>
              <text x="200" y="218" textAnchor="middle" fontSize="18" fill={DARK_INK}><tspan fontWeight="700" fill={LEAF_GREEN}>Thích Kem</tspan> và <tspan fontWeight="700" fill={DEEP_BLUE}>Không thích Kem</tspan>.</text>
              <SvgArrowPath d="M 358 205 Q 468 205 566 190" markerId={redId} stroke={ACCENT_RED} strokeWidth={2.6} />
              <SvgArrowPath d="M 358 205 Q 600 226 766 190" markerId={redId} stroke={ACCENT_RED} strokeWidth={2.6} />
              <SvgArrowPath d="M 358 205 Q 465 256 546 318" markerId={redId} stroke={ACCENT_RED} strokeWidth={2.6} />
            </>
          )}
          {isPure && (
            <>
              <text x="210" y="176" textAnchor="middle" fontSize="18" fill={DARK_INK}>Ngược lại, <tspan fontWeight="700" fill={LEAF_GREEN}>Nút lá (Leaf)</tspan> này</text>
              <text x="210" y="204" textAnchor="middle" fontSize="18" fill={DARK_INK}>chỉ toàn những người</text>
              <text x="210" y="232" textAnchor="middle" fontSize="18" fontWeight="700" fill={DEEP_BLUE}>Không thích Kem (0 Yes, 3 No).</text>
              <SvgArrowPath d="M 210 250 C 280 445, 620 455, 808 416" markerId={redId} stroke={ACCENT_RED} strokeWidth={2.8} />
            </>
          )}
          {stage === 'example-impure-vs-pure' && (
            <>
              <text x="200" y="136" textAnchor="middle" fontSize="18" fill={DARK_INK}>Nút lá còn lẫn nhiều nhãn gọi là</text>
              <text x="200" y="164" textAnchor="middle" fontSize="18" fontWeight="700" fill={ACCENT_RED}>Không thuần khiết (Impure).</text>
              <text x="200" y="246" textAnchor="middle" fontSize="18" fill={DARK_INK}>Nút lá chỉ chứa 1 nhãn duy nhất gọi là</text>
              <text x="200" y="274" textAnchor="middle" fontSize="18" fontWeight="700" fill={LEAF_GREEN}>Thuần khiết (Pure).</text>
              <SvgArrowPath d="M 356 154 Q 445 154 528 148" markerId={redId} stroke={ACCENT_RED} />
              <SvgArrowPath d="M 356 154 Q 565 215 765 190" markerId={redId} stroke={ACCENT_RED} />
              <SvgArrowPath d="M 356 154 Q 465 242 548 320" markerId={redId} stroke={ACCENT_RED} />
              <SvgArrowPath d="M 200 290 C 260 448, 620 455, 810 416" markerId={greenId} stroke={LEAF_GREEN} strokeWidth={2.8} />
            </>
          )}
          {isIntuition && (
            <>
              <text x="205" y="138" textAnchor="middle" fontSize="18" fill={DARK_INK}>Tuy nhiên, ta ngờ ngợ rằng cây</text>
              <text x="205" y="166" textAnchor="middle" fontSize="18" fill={DARK_INK}><tspan fontWeight="700" fill={DEEP_BLUE}>Thích Soda</tspan> chia tốt hơn vì tạo được</text>
              <text x="205" y="194" textAnchor="middle" fontSize="18" fill={DARK_INK}>một nhánh <tspan fontWeight="700" fill={LEAF_GREEN}>Thuần khiết (Pure)</tspan>.</text>
              <text x="205" y="236" textAnchor="middle" fontSize="17" fill={NAVY_INK}>Nhưng làm sao đo chính xác cây nào tốt hơn</text>
              <text x="205" y="262" textAnchor="middle" fontSize="17" fill={NAVY_INK}>thay vì chỉ nhìn bằng mắt?</text>
              <SvgArrowPath d="M 205 282 C 260 448, 620 455, 810 416" markerId={greenId} stroke={LEAF_GREEN} strokeWidth={2.8} />
            </>
          )}
          {isGiniSodaSummary && (
            <>
              <text x="225" y="104" textAnchor="middle" fontSize="17.5" fill={DARK_INK} opacity="0.35">Gini Impurity của Thích Bắp rang = 0.405</text>
              <text x="215" y="302" textAnchor="middle" fontSize="18" fill={DARK_INK}>Tính tương tự, <tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan></text>
              <text x="215" y="330" textAnchor="middle" fontSize="18" fill={DARK_INK}>của <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Soda</tspan> là <tspan fontWeight="700">0.214</tspan>.</text>
              <SvgArrowPath d="M 332 314 L 620 272" markerId={darkId} />
            </>
          )}
          {isGiniSodaBetterNeedAge && (
            <>
              <text x="220" y="96" textAnchor="middle" fontSize="18" fill={DARK_INK}>Dựa trên hai con số này (<tspan fontWeight="700" fill={LEAF_GREEN}>0.214</tspan> &lt; <tspan fontWeight="700">0.405</tspan>),</text>
              <text x="220" y="124" textAnchor="middle" fontSize="18" fill={DARK_INK}>dùng <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Soda</tspan> làm <tspan fontWeight="700">Root Node</tspan></text>
              <text x="220" y="152" textAnchor="middle" fontSize="18" fill={DARK_INK}>sẽ tốt hơn dùng <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Bắp rang</tspan>.</text>
              <text x="220" y="274" textAnchor="middle" fontSize="17.5" fill={NAVY_INK}>Tuy nhiên, ta vẫn cần tính <tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan></text>
              <text x="220" y="302" textAnchor="middle" fontSize="17.5" fill={NAVY_INK}>cho cả cột thứ 3 là <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi</tspan>.</text>
              <text x="710" y="208" textAnchor="middle" fontSize="14.5" fontWeight="600" fill="#64748B" opacity="0.5">Gini = 0.405</text>
              <text x="710" y="428" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={LEAF_GREEN}>Gini = 0.214</text>
              <SvgArrowPath d="M 355 138 Q 470 210 618 262" markerId={greenId} stroke={LEAF_GREEN} strokeWidth={2.5} />
            </>
          )}

          {renderMiniTree(
            12,
            'Thích Bắp rang?',
            ['1', '3'],
            ['2', '1'],
            isPure
              ? { rootOpacity: 0.22, leftOpacity: 0.22, rightOpacity: 0.22 }
              : isIntuition || isGiniSodaSummary || isGiniSodaBetterNeedAge
                ? { rootOpacity: 0.3, leftOpacity: 0.3, rightOpacity: 0.3 }
                : undefined,
          )}
          {renderMiniTree(
            232,
            'Thích Soda?',
            ['3', '1'],
            ['0', '3'],
            isImpure ? { rightOpacity: 0.22 } : isPure || isIntuition ? { leftOpacity: 0.35 } : undefined,
          )}
        </svg>
      </div>
    );
  }

  if (EXAMPLE_TABLE_STAGES.has(stage)) {
    const isGoal = stage === 'example-goal';
    const isEvalPopcorn = stage === 'example-eval-popcorn';
    const isPopcornYes = stage === 'example-popcorn-yes';
    const isPopcornNo = stage === 'example-popcorn-no';
    const isPopcornCount = isPopcornYes || isPopcornNo;
    const isEvalSoda = stage === 'example-eval-soda';
    const isSodaYes = stage === 'example-soda-yes';
    const isSodaNo = stage === 'example-soda-no';
    const isSodaCount = isSodaYes || isSodaNo;
    const isAgeNumericIntro = stage === 'example-age-numeric-intro';
    const isAgeSort = stage === 'example-age-sort';
    const isAgeColOnly = isAgeNumericIntro || isAgeSort;
    const highlightPopcornTarget = isEvalPopcorn || isPopcornCount;
    const highlightSodaTarget = isEvalSoda || isSodaCount;
    const darkId = `dt-ex-dark-${uid}`;
    const redId = `dt-ex-red-${uid}`;
    const headerY = 62;
    const tableH = TABLE_HEADER_H + ICE_CREAM_ROWS.length * 42;

    const isColActive = (ci: number, isTarget: boolean) =>
      isGoal
        ? isTarget
        : isAgeColOnly
          ? ci === 2
          : highlightPopcornTarget
            ? ci === 0 || isTarget
            : highlightSodaTarget
              ? ci === 1 || isTarget
              : !isTarget;

    const ariaMap: Partial<Record<DtSimpleStage, string>> = {
      'example-goal': 'Ví dụ bảng dữ liệu 7 dòng với mục tiêu dự đoán cột Thích Kem bằng Decision Tree',
      'example-eval-popcorn': 'Kiểm tra mức độ dự đoán của đặc trưng đầu tiên Thích Bắp rang đối với cột Thích Kem',
      'example-popcorn-yes': 'Đếm số người Thích Bắp rang (Yes) có thích kem hay không: 1 Yes, 3 No',
      'example-popcorn-no': 'Đếm số người Không thích Bắp rang (No) có thích kem hay không: 2 Yes, 1 No',
      'example-eval-soda': 'Kiểm tra mức độ dự đoán của đặc trưng thứ hai Thích Soda đối với cột Thích Kem',
      'example-soda-yes': 'Đếm số người Thích Soda (Yes) có thích kem hay không: 3 Yes, 1 No',
      'example-soda-no': 'Đếm số người Không thích Soda (No) có thích kem hay không: 0 Yes, 3 No',
    };

    const countAnnotation: Partial<Record<DtSimpleStage, { line1: string; yes: string; no: string; suffix: string }>> = {
      'example-popcorn-yes': { line1: 'Đếm 4 người ', yes: '1 Yes', no: '3 No', suffix: ' ở nhánh trái.' },
      'example-popcorn-no': { line1: 'Đếm 3 người ', yes: '2 Yes', no: '1 No', suffix: ' ở nhánh phải.' },
      'example-soda-yes': { line1: 'Đếm 4 người ', yes: '3 Yes', no: '1 No', suffix: ' ở nhánh trái.' },
      'example-soda-no': { line1: 'Đếm 3 người ', yes: '0 Yes', no: '3 No', suffix: ' (thuần nhất!).' },
    };
    const countSubject: Partial<Record<DtSimpleStage, string>> = {
      'example-popcorn-yes': 'Thích Bắp rang',
      'example-popcorn-no': 'Không thích Bắp rang',
      'example-soda-yes': 'Thích Soda',
      'example-soda-no': 'Không thích Soda',
    };
    const countInfo = countAnnotation[stage];

    return (
      <div className="my-6 w-full flex items-center justify-center">
        <svg viewBox="0 0 920 432" className="w-full max-w-4xl h-auto" role="img" aria-label={ariaMap[stage] ?? 'Xây dựng Decision Tree từ đầu: chọn đặc trưng nào trong Thích Bắp rang, Thích Soda hoặc Tuổi làm Root Node'}>
          <defs>
            <SvgArrowMarker id={darkId} color={DARK_INK} />
            <SvgArrowMarker id={redId} color={ACCENT_RED} />
          </defs>

          <IceCreamTableSvg
            headerY={headerY}
            headerOpacityAt={(ci, isTarget) => (isColActive(ci, isTarget) ? 1 : 0.25)}
            cellOpacityAt={(row, ci, isTarget) => {
              const rowMatches = isPopcornYes
                ? row[0] === 'Yes'
                : isPopcornNo
                  ? row[0] === 'No'
                  : isSodaYes
                    ? row[1] === 'Yes'
                    : isSodaNo
                      ? row[1] === 'No'
                      : true;
              return isColActive(ci, isTarget) && rowMatches ? 1 : 0.25;
            }}
          />

          {isGoal ? (
            <rect x={TABLE_COL_X[3]} y={headerY} width={TABLE_COL_W} height={tableH} fill="none" stroke={ACCENT_RED} strokeWidth="3" />
          ) : isAgeColOnly ? (
            <rect x={TABLE_COL_X[2]} y={headerY} width={TABLE_COL_W} height={tableH} fill="none" stroke={ACCENT_RED} strokeWidth="3" />
          ) : highlightPopcornTarget ? (
            <>
              <rect x={TABLE_COL_X[0]} y={headerY} width={TABLE_COL_W} height={tableH} fill="none" stroke={ACCENT_RED} strokeWidth="3" />
              <rect x={TABLE_COL_X[3]} y={headerY} width={TABLE_COL_W} height={tableH} fill="none" stroke={ACCENT_RED} strokeWidth="3" />
            </>
          ) : highlightSodaTarget ? (
            <>
              <rect x={TABLE_COL_X[1]} y={headerY} width={TABLE_COL_W} height={tableH} fill="none" stroke={ACCENT_RED} strokeWidth="3" />
              <rect x={TABLE_COL_X[3]} y={headerY} width={TABLE_COL_W} height={tableH} fill="none" stroke={ACCENT_RED} strokeWidth="3" />
            </>
          ) : (
            <rect x={TABLE_COL_X[0]} y={headerY} width={TABLE_COL_W * 3} height={tableH} fill="none" stroke={ACCENT_RED} strokeWidth="3" />
          )}

          {isGoal ? (
            <>
              <text x="455" y="90" textAnchor="middle" fontSize="18" fill={DARK_INK}>Mục tiêu là dự đoán xem</text>
              <text x="455" y="116" textAnchor="middle" fontSize="18" fill={DARK_INK}>một người có <tspan fontWeight="700" fill={LEAF_GREEN}>Thích Kem</tspan></text>
              <text x="455" y="142" textAnchor="middle" fontSize="18" fill={DARK_INK}>hay không.</text>
              <SvgArrowPath d="M 380 160 Q 340 183 308 183" markerId={darkId} />
              <SvgArrowPath d="M 465 160 Q 525 200 582 210" markerId={darkId} />
            </>
          ) : isEvalPopcorn || isEvalSoda ? (
            <>
              <text x="456" y="128" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                {isEvalPopcorn ? 'Để quyết định, ta kiểm tra xem' : 'Tiếp theo, ta kiểm tra xem'}
              </text>
              <text x="456" y="156" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                {isEvalPopcorn ? 'cột đầu tiên ' : 'cột thứ hai '}
                <tspan fontWeight="700" fill={DEEP_BLUE}>{isEvalPopcorn ? 'Thích Bắp rang' : 'Thích Soda'}</tspan>
              </text>
              <text x="456" y="184" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                dự đoán <tspan fontWeight="700" fill={LEAF_GREEN}>Thích Kem</tspan> tốt đến đâu.
              </text>
              <SvgArrowPath d={isEvalPopcorn ? 'M 442 104 Q 265 -18 56 50' : 'M 442 104 Q 290 -8 122 50'} markerId={darkId} strokeWidth={2.6} />
              <SvgArrowPath d="M 442 104 Q 372 64 304 76" markerId={darkId} strokeWidth={2.6} />
            </>
          ) : countInfo ? (
            <>
              <text x="456" y="168" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                {countInfo.line1}<tspan fontWeight="700" fill={DEEP_BLUE}>{countSubject[stage]}</tspan>:
              </text>
              <text x="456" y="198" textAnchor="middle" fontSize="17.5" fill={NAVY_INK}>
                có <tspan fontWeight="700" fill={LEAF_GREEN}>{countInfo.yes}</tspan> và <tspan fontWeight="700" fill={LEAF_GREEN}>{countInfo.no}</tspan>{countInfo.suffix}
              </text>
              <SvgArrowPath d="M 304 92 Q 490 42 668 106" markerId={darkId} />
            </>
          ) : isAgeNumericIntro ? (
            <>
              <text x="468" y="88" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>Tuy nhiên, vì cột <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi</tspan> chứa</text>
              <text x="468" y="114" textAnchor="middle" fontSize="16.5" fill={DARK_INK}><tspan fontWeight="700">dữ liệu số (numeric)</tspan> chứ không chỉ</text>
              <text x="468" y="140" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>là <tspan fontWeight="700">Yes/No</tspan>, nên cách tính <tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan></text>
              <text x="468" y="166" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>sẽ phức tạp hơn một chút.</text>
              <SvgArrowPath d="M 380 178 Q 312 204 232 162" markerId={redId} stroke={ACCENT_RED} strokeWidth={2.6} />
            </>
          ) : isAgeSort ? (
            <>
              <text x="468" y="92" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>Bước đầu tiên là <tspan fontWeight="700">sắp xếp</tspan></text>
              <text x="468" y="118" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>các dòng theo cột <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi</tspan>, từ</text>
              <text x="468" y="144" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>giá trị nhỏ nhất đến lớn nhất.</text>
              <SvgArrowPath d="M 342 122 L 234 134" markerId={darkId} strokeWidth={2.5} />
              <SvgArrowPath d="M 342 122 L 234 384" markerId={darkId} strokeWidth={2.5} />
            </>
          ) : (
            <>
              <text x="442" y="96" textAnchor="middle" fontSize="18" fill={DARK_INK}>Ta nên chọn đặc trưng</text>
              <text x="442" y="122" textAnchor="middle" fontSize="18" fontWeight="700" fill={DEEP_BLUE}>Thích Bắp rang, Thích Soda</text>
              <text x="442" y="148" textAnchor="middle" fontSize="18" fill={DARK_INK}>hay <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi</tspan> làm Root Node?</text>
              <SvgArrowPath d="M 584 114 Q 632 70 674 78" markerId={redId} stroke={ACCENT_RED} strokeWidth={2.8} />
            </>
          )}

          {isGoal ? (
            <g>
              <SvgBranchEdge x1={742} y1={88} x2={672} y2={146} markerId={darkId} label="True" lx={692} ly={114} />
              <SvgBranchEdge x1={768} y1={88} x2={836} y2={146} markerId={darkId} label="False" lx={818} ly={114} />
              <SvgBranchEdge x1={654} y1={198} x2={604} y2={256} markerId={darkId} label="True" lx={612} ly={226} />
              <SvgBranchEdge x1={680} y1={198} x2={736} y2={256} markerId={darkId} label="False" lx={724} ly={226} />
              <SvgNodeBox x={692} y={38} w={126} h={48} rx={11} lines="Thích Soda?" />
              <SvgNodeBox x={598} y={148} w={136} h={48} rx={11} lines="Tuổi < 12.5?" fill={ACTION_BLUE} />
              <SvgNodeBox x={782} y={148} w={126} h={54} rx={11} lines={['Không thích', 'Kem']} fill={LEAF_GREEN} fontSize={14} />
              <SvgNodeBox x={528} y={260} w={132} h={54} rx={11} lines={['Không thích', 'Kem']} fill={LEAF_GREEN} fontSize={14} />
              <SvgNodeBox x={684} y={260} w={128} h={48} rx={11} lines="Thích Kem" fill={LEAF_GREEN} fontSize={14.5} />
            </g>
          ) : isEvalPopcorn || isEvalSoda || isPopcornCount || isSodaCount ? (
            <g>
              <SvgBranchEdge x1={742} y1={138} x2={664} y2={210} markerId={darkId} label="True" lx={686} ly={172} labelSize={14} strokeWidth={2.5} />
              <SvgBranchEdge x1={768} y1={138} x2={846} y2={210} markerId={darkId} label="False" lx={824} ly={172} labelSize={14} strokeWidth={2.5} />
              <SvgNodeBox x={678} y={88} w={154} h={50} rx={11} lines={isEvalSoda || isSodaCount ? 'Thích Soda?' : 'Thích Bắp rang?'} fontSize={15.5} />
              {isEvalPopcorn || isEvalSoda ? (
                <>
                  <rect x="590" y="214" width="142" height="72" rx="11" fill={LEAF_GREEN} opacity="0.3" />
                  <rect x="778" y="214" width="142" height="72" rx="11" fill={LEAF_GREEN} opacity="0.3" />
                </>
              ) : (
                <>
                  <SvgLeafCountBox cx={661} y={214} w={142} h={84} rx={11} title="Thích Kem?" yes={isSodaCount ? '3' : '1'} no={isSodaCount ? '1' : '3'} opacity={isPopcornYes || isSodaYes ? 1 : 0.72} />
                  {isPopcornNo || isSodaNo ? (
                    <SvgLeafCountBox cx={845} y={214} w={142} h={84} rx={11} title="Thích Kem?" yes={isSodaCount ? '0' : '2'} no={isSodaCount ? '3' : '1'} />
                  ) : (
                    <rect x="774" y="214" width="142" height="84" rx="11" fill={LEAF_GREEN} opacity="0.3" />
                  )}
                </>
              )}
            </g>
          ) : (
            <g>
              <SvgBranchEdge x1={742} y1={88} x2={672} y2={146} markerId={darkId} strokeWidth={2.2} opacity={0.35} />
              <SvgBranchEdge x1={768} y1={88} x2={836} y2={146} markerId={darkId} strokeWidth={2.2} opacity={0.35} />
              <SvgBranchEdge x1={654} y1={198} x2={604} y2={256} markerId={darkId} strokeWidth={2.2} opacity={0.35} />
              <SvgBranchEdge x1={680} y1={198} x2={736} y2={256} markerId={darkId} strokeWidth={2.2} opacity={0.35} />
              <SvgNodeBox x={685} y={38} w={140} h={48} rx={11} lines="???" fontSize={18} yOffset={6} />
              <rect x="606" y="148" width="120" height="48" rx="11" fill={ACTION_BLUE} opacity="0.28" />
              <rect x="784" y="148" width="120" height="48" rx="11" fill={LEAF_GREEN} opacity="0.28" />
              <rect x="536" y="260" width="120" height="48" rx="11" fill={LEAF_GREEN} opacity="0.28" />
              <rect x="688" y="260" width="120" height="48" rx="11" fill={LEAF_GREEN} opacity="0.28" />
            </g>
          )}
        </svg>
      </div>
    );
  }

  if (AGE_STAGES.has(stage)) {
    const isMidpoints = stage === 'example-age-midpoints';
    const isAllGini = stage === 'example-age-all-gini';
    const isRoot95 = stage === 'example-age-95-root';
    const isLeft95 = stage === 'example-age-95-left-leaf';
    const isRight95 = stage === 'example-age-95-right-leaf';
    const isLeftGini = stage === 'example-age-95-left-gini';
    const isLeftGiniWhy = stage === 'example-age-95-left-gini-why';
    const isRightAndTotal95 = stage === 'example-age-95-right-and-total';
    const isRemainingAgeThresholds = stage === 'example-age-remaining-thresholds';
    const isAgeTie1544 = stage === 'example-age-tie-15-44';
    const darkId = `dt-age-dark-${uid}`;
    const redId = `dt-age-red-${uid}`;

    const midpoints = ['9.5', '15', '26.5', '36.5', '44', '66.5'];
    const allGinis = ['0.429', '0.343', '0.476', '0.476', '0.343', '0.429'];
    const colX0 = 92;
    const colW = 80;
    const headerY = 42;
    const headerH = 52;
    const rowH = 42;
    const tableH = headerH + ICE_CREAM_ROWS.length * rowH;

    const tableOpacity = isLeftGini || isLeftGiniWhy || isRightAndTotal95 ? 0.3 : 1;
    const targetColOpacity = isAllGini || isRemainingAgeThresholds ? 0.25 : 1;
    const activeMidIdx = isAllGini ? 5 : isMidpoints || isRoot95 || isLeft95 || isRight95 ? 0 : -1;
    const redRowRange: [number, number] | null = isMidpoints || isLeft95 ? [0, 1] : isRight95 ? [1, 7] : null;

    const renderAgeTree = (opts: {
      showLeft?: boolean;
      showRight?: boolean;
      leftOpacity?: number;
      rightOpacity?: number;
      leftGiniLabel?: string;
      rightGiniLabel?: string;
    }) => (
      <g>
        {opts.showLeft && (
          <g opacity={opts.leftOpacity ?? 1}>
            <SvgBranchEdge x1={696} y1={72} x2={624} y2={122} markerId={darkId} label="True" lx={644} ly={96} />
            <SvgLeafCountBox cx={608} y={126} title="Thích Kem?" yes={0} no={1} />
            {opts.leftGiniLabel && <text x="608" y="226" textAnchor="middle" fontSize="16.5" fontWeight="700" fill={DARK_INK}>{opts.leftGiniLabel}</text>}
          </g>
        )}
        {opts.showRight && (
          <g opacity={opts.rightOpacity ?? 1}>
            <SvgBranchEdge x1={724} y1={72} x2={796} y2={122} markerId={darkId} label="False" lx={776} ly={96} />
            <SvgLeafCountBox cx={812} y={126} title="Thích Kem?" yes={3} no={3} />
            {opts.rightGiniLabel && <text x="812" y="226" textAnchor="middle" fontSize="16.5" fontWeight="700" fill={DARK_INK}>{opts.rightGiniLabel}</text>}
          </g>
        )}
        <SvgNodeBox x={638} y={28} w={144} h={44} lines="Tuổi < 9.5" fontSize={15.5} />
      </g>
    );

    const renderAllGiniLines = (x2: number, textX: number, fontSize: number, isActiveFn: (gi: number) => boolean, inactiveOp: number, greenBest: boolean) =>
      allGinis.map((g, gi) => {
        const gy = headerY + headerH + (gi + 1) * rowH;
        const isAct = isActiveFn(gi);
        return (
          <g key={gi} opacity={isAct ? 1 : inactiveOp}>
            <line x1={86} y1={gy} x2={x2} y2={gy} stroke={greenBest && isAct ? LEAF_GREEN : ACCENT_RED} strokeWidth="2.4" markerEnd={`url(#${redId})`} />
            <text x={textX} y={gy + 6} fontSize={fontSize} fontWeight={isAct ? '700' : '500'} fill={greenBest && isAct ? LEAF_GREEN : DARK_INK}>
              Gini Impurity = {g}
            </text>
          </g>
        );
      });

    return (
      <div className="my-6 w-full flex items-center justify-center">
        <svg viewBox="0 0 920 420" className="w-full max-w-4xl h-auto" role="img" aria-label="Tính Gini Impurity cho đặc trưng số Tuổi theo các ngưỡng trung bình">
          <defs>
            <SvgArrowMarker id={darkId} color={DARK_INK} />
            <SvgArrowMarker id={redId} color={ACCENT_RED} />
          </defs>

          <g opacity={tableOpacity}>
            <rect x={colX0} y={headerY} width={colW * 2} height={tableH} rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <rect x={colX0} y={headerY} width={colW} height={headerH} fill={DEEP_BLUE} />
            <text x={colX0 + colW / 2} y={headerY + 31} textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Tuổi</text>
            <g opacity={targetColOpacity}>
              <rect x={colX0 + colW} y={headerY} width={colW} height={headerH} fill={LEAF_GREEN} />
              <text x={colX0 + colW * 1.5} y={headerY + 23} textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Thích</text>
              <text x={colX0 + colW * 1.5} y={headerY + 41} textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Kem</text>
            </g>

            {ICE_CREAM_ROWS.map((row, ri) => {
              const ry = headerY + headerH + ri * rowH;
              return (
                <g key={ri}>
                  <rect x={colX0} y={ry} width={colW * 2} height={rowH} fill={ri % 2 === 0 ? '#F8FAFC' : '#FFFFFF'} />
                  <line x1={colX0} y1={ry} x2={colX0 + colW * 2} y2={ry} stroke="#E2E8F0" strokeWidth="1" />
                  <text x={colX0 + colW / 2} y={ry + 26} textAnchor="middle" fontSize="14" fontWeight="600" fill={DARK_INK}>{row[2]}</text>
                  <text x={colX0 + colW * 1.5} y={ry + 26} textAnchor="middle" fontSize="14" fontWeight="600" fill={DARK_INK} opacity={targetColOpacity}>{row[3]}</text>
                </g>
              );
            })}

            {redRowRange && (
              <rect x={colX0} y={headerY + headerH + redRowRange[0] * rowH} width={colW * 2} height={(redRowRange[1] - redRowRange[0]) * rowH} fill="none" stroke={ACCENT_RED} strokeWidth="3" />
            )}

            {midpoints.map((mp, mi) => {
              const by = headerY + headerH + (mi + 1) * rowH - 15;
              const isAct = isAgeTie1544 ? mi === 1 || mi === 4 : mi === activeMidIdx;
              return (
                <g key={mp} opacity={isAct ? 1 : 0.35}>
                  <rect x={30} y={by} width={54} height={30} rx="4" fill="#FFFFFF" stroke={isAct ? DARK_INK : '#94A3B8'} strokeWidth={isAct ? 2 : 1.2} />
                  <text x={57} y={by + 20} textAnchor="middle" fontSize="14.5" fontWeight={isAct ? '700' : '600'} fill={DARK_INK}>{mp}</text>
                </g>
              );
            })}
          </g>

          {isMidpoints && (
            <>
              <text x="530" y="138" textAnchor="middle" fontSize="18.5" fill={DARK_INK}>Tiếp theo, ta tính <tspan fontWeight="700" fill={DEEP_BLUE}>giá trị trung bình (midpoint)</tspan></text>
              <text x="530" y="168" textAnchor="middle" fontSize="18.5" fill={DARK_INK}>giữa hai độ tuổi liền kề nhau:</text>
              <text x="530" y="210" textAnchor="middle" fontSize="17" fontWeight="600" fill={NAVY_INK}>(7 + 12) / 2 = 9.5,  (12 + 18) / 2 = 15, ...</text>
            </>
          )}
          {isAllGini && (
            <>
              <text x="590" y="54" textAnchor="middle" fontSize="18.5" fill={DARK_INK}>Cuối cùng, ta tính <tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan></text>
              <text x="590" y="82" textAnchor="middle" fontSize="18.5" fill={DARK_INK}>cho từng ngưỡng trung bình.</text>
              {renderAllGiniLines(420, 436, 18, (gi) => gi === 5, 0.35, false)}
            </>
          )}
          {isRoot95 && (
            <>
              <text x="415" y="206" textAnchor="middle" fontSize="18.5" fill={DARK_INK}>...ta thử đặt <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi &lt; 9.5</tspan></text>
              <text x="415" y="236" textAnchor="middle" fontSize="18.5" fill={DARK_INK}>làm <tspan fontWeight="700">Root Node</tspan>...</text>
              <SvgArrowPath d="M 86 136 C 280 155, 430 48, 626 50" markerId={redId} stroke={ACCENT_RED} strokeWidth={2.6} />
              {renderAgeTree({})}
            </>
          )}
          {isLeft95 && (
            <>
              <text x="415" y="242" textAnchor="middle" fontSize="18.5" fill={DARK_INK}>...ta điền <tspan fontWeight="700" fill={LEAF_GREEN}>0</tspan> vào <tspan fontWeight="700">Yes</tspan></text>
              <text x="415" y="272" textAnchor="middle" fontSize="18.5" fill={DARK_INK}>và <tspan fontWeight="700" fill={LEAF_GREEN}>1</tspan> vào <tspan fontWeight="700">No</tspan>.</text>
              {renderAgeTree({ showLeft: true })}
            </>
          )}
          {isRight95 && (
            <>
              <text x="410" y="246" textAnchor="middle" fontSize="18" fill={DARK_INK}>Tiếp theo, tất cả người có</text>
              <text x="410" y="274" textAnchor="middle" fontSize="18" fill={DARK_INK}><tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi &ge; 9.5</tspan> đi sang <tspan fontWeight="700" fill={LEAF_GREEN}>Nút lá bên phải</tspan>.</text>
              <SvgArrowPath d="M 262 152 C 390 120, 480 44, 626 48" markerId={darkId} />
              <SvgArrowPath d="M 262 346 C 460 430, 740 360, 816 212" markerId={darkId} />
              {renderAgeTree({ showLeft: true, showRight: true, leftOpacity: 0.28 })}
            </>
          )}
          {isLeftGini && (
            <>
              <text x="580" y="340" textAnchor="middle" fontSize="18.5" fill={DARK_INK}>Giờ ta tính <tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan> cho <tspan fontWeight="700" fill={LEAF_GREEN}>Nút lá bên trái</tspan>:</text>
              {renderAgeTree({ showLeft: true, showRight: true, rightOpacity: 0.25 })}
            </>
          )}
          {isLeftGiniWhy && (
            <>
              <text x="640" y="310" textAnchor="middle" fontSize="18" fill={DARK_INK}>Điều này hoàn toàn hợp lý vì mọi người</text>
              <text x="640" y="338" textAnchor="middle" fontSize="18" fill={DARK_INK}>trong <tspan fontWeight="700" fill={LEAF_GREEN}>Nút lá này</tspan> đều <tspan fontWeight="700">Không thích Kem</tspan>.</text>
              <text x="640" y="366" textAnchor="middle" fontSize="18" fill={NAVY_INK}>Khi đó độ hỗn loạn ở mức thấp nhất.</text>
              <SvgArrowPath d="M 636 286 L 614 236" markerId={darkId} />
              {renderAgeTree({ showLeft: true, showRight: true, rightOpacity: 0.25, leftGiniLabel: 'Gini Impurity = 0' })}
            </>
          )}
          {isRightAndTotal95 && (
            <>
              <text x="640" y="312" textAnchor="middle" fontSize="18" fill={DARK_INK}>Tính tương tự cho <tspan fontWeight="700" fill={LEAF_GREEN}>Nút lá bên phải</tspan> (<tspan fontWeight="700">0.5</tspan>)</text>
              <text x="640" y="340" textAnchor="middle" fontSize="18" fill={DARK_INK}>rồi tính <tspan fontWeight="700" fill={DEEP_BLUE}>Total Gini Impurity</tspan> cho <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi &lt; 9.5</tspan>:</text>
              {renderAgeTree({ showLeft: true, showRight: true, leftOpacity: 0.35, leftGiniLabel: 'Gini = 0', rightGiniLabel: 'Gini = 0.5' })}
            </>
          )}
          {isRemainingAgeThresholds && (
            <>
              <text x="590" y="54" textAnchor="middle" fontSize="18" fill={DARK_INK}>Lần lượt tính cho các ngưỡng còn lại,</text>
              <text x="590" y="82" textAnchor="middle" fontSize="18" fill={DARK_INK}>nhỏ nhất là <tspan fontWeight="700" fill={LEAF_GREEN}>0.343</tspan> (tại <tspan fontWeight="700" fill={DEEP_BLUE}>15</tspan> và <tspan fontWeight="700" fill={DEEP_BLUE}>44</tspan>).</text>
              {renderAllGiniLines(420, 436, 18, (gi) => gi === 1 || gi === 4, 0.45, true)}
            </>
          )}
          {isAgeTie1544 && (
            <>
              {renderAllGiniLines(392, 404, 17.5, (gi) => gi === 1 || gi === 4, 0.35, false)}
              <SvgArrowPath d="M 670 242 L 606 184" markerId={darkId} />
              <SvgArrowPath d="M 670 242 L 606 300" markerId={darkId} />
              <text x="790" y="210" textAnchor="middle" fontSize="17" fill={DARK_INK}>Hai ngưỡng <tspan fontWeight="700" fill={DEEP_BLUE}>15</tspan> và <tspan fontWeight="700" fill={DEEP_BLUE}>44</tspan></text>
              <text x="790" y="236" textAnchor="middle" fontSize="17" fill={DARK_INK}>cùng thấp nhất (<tspan fontWeight="700">0.343</tspan>) —</text>
              <text x="790" y="262" textAnchor="middle" fontSize="17" fill={DARK_INK}>chọn <tspan fontWeight="700" fill={LEAF_GREEN}>1 trong 2</tspan> đều được</text>
              <text x="790" y="288" textAnchor="middle" fontSize="17" fill={NAVY_INK}>(ví dụ <tspan fontWeight="700">Tuổi &lt; 15</tspan>).</text>
            </>
          )}
        </svg>
      </div>
    );
  }

  if (stage === 'term-root' || stage === 'term-internal' || stage === 'term-leaf') {
    const kind = stage === 'term-root' ? 'root' : stage === 'term-internal' ? 'internal' : 'leaf';
    const darkId = `dt-term-dark-${uid}`;
    const redId = `dt-term-red-${uid}`;
    const termCopy = {
      root: {
        aria: 'Root Node (The Root): nút trên cùng của cây — chỉ có mũi tên đi ra, không có mũi tên đi vào.',
        left1: 'Nút trên cùng gọi là',
        left2: 'Root Node (The Root).',
        leftColor: DEEP_BLUE,
        right1: 'Chỉ có mũi tên đi ra,',
        right2: 'không có mũi tên đi vào.',
      },
      internal: {
        aria: 'Internal Nodes (Branches): các nút nằm giữa — vừa có mũi tên đi vào, vừa có mũi tên đi ra.',
        left1: 'Các nút ở giữa gọi là',
        left2: 'Internal Nodes (Branches).',
        leftColor: DEEP_BLUE,
        right1: 'Vừa có mũi tên đi vào,',
        right2: 'vừa có mũi tên đi ra.',
      },
      leaf: {
        aria: 'Leaf Nodes (Leaves): các nút cuối cùng — chỉ có mũi tên đi vào, không có mũi tên đi ra.',
        left1: 'Các nút cuối cùng gọi là',
        left2: 'Leaf Nodes (Leaves).',
        leftColor: LEAF_GREEN,
        right1: 'Chỉ có mũi tên đi vào,',
        right2: 'không có mũi tên đi ra.',
      },
    }[kind];

    return (
      <div className="my-6 w-full flex items-center justify-center">
        <svg viewBox="0 0 920 425" className="w-full max-w-4xl h-auto" role="img" aria-label={termCopy.aria}>
          <defs>
            <SvgArrowMarker id={darkId} color={DARK_INK} />
            <SvgArrowMarker id={redId} color={ACCENT_RED} />
          </defs>

          {TERM_EDGES.map(([x1, y1, x2, y2, mode], i) => {
            const hl = mode === 'root-internal' ? kind !== 'leaf' : mode === kind;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={hl ? ACCENT_RED : DARK_INK}
                strokeWidth={hl ? 3.2 : 2}
                opacity={hl ? 1 : 0.25}
                markerEnd={`url(#${hl ? redId : darkId})`}
              />
            );
          })}

          {TERM_BOXES.map(([x, y, w, h, role], i) => {
            const active = role === kind;
            return (
              <g key={i} opacity={active ? 1 : 0.24}>
                <rect x={x} y={y} width={w} height={h} rx="11" fill={role === 'leaf' ? LEAF_GREEN : DEEP_BLUE} />
                {active && <ellipse cx={x + w / 2} cy={y + h / 2} rx={w / 2 + 9} ry={h / 2 + 8} fill="none" stroke={ACCENT_RED} strokeWidth="3" />}
              </g>
            );
          })}

          <text x="185" y="38" textAnchor="middle" fontSize="18" fill={DARK_INK}>{termCopy.left1}</text>
          <text x="185" y="64" textAnchor="middle" fontSize="18" fontWeight="700" fill={termCopy.leftColor}>{termCopy.left2}</text>
          <text x="735" y="38" textAnchor="middle" fontSize="18" fill={DARK_INK}>{termCopy.right1}</text>
          <text x="735" y="64" textAnchor="middle" fontSize="18" fill={DARK_INK}>{termCopy.right2}</text>
          {kind === 'leaf' && (
            <text x="460" y="406" textAnchor="middle" fontSize="17.5" fill={NAVY_INK}>
              Về sau sẽ định nghĩa kỹ hơn khi nào nút là <tspan fontWeight="700" fill={LEAF_GREEN}>Leaf Node</tspan>.
            </text>
          )}
        </svg>
      </div>
    );
  }

  if (stage === 'tabular-to-tree') {
    const blueId = `dt-t2t-blue-${uid}`;
    const darkId = `dt-t2t-dark-${uid}`;
    return (
      <div className="my-6 w-full flex items-center justify-center">
        <svg viewBox="0 0 920 432" className="w-full max-w-4xl h-auto" role="img" aria-label="Chuyển đổi từ dữ liệu bảng sang cây quyết định với câu hỏi chọn cây tốt hơn">
          <defs>
            <SvgArrowMarker id={blueId} color={DEEP_BLUE} />
            <SvgArrowMarker id={darkId} color={DARK_INK} />
          </defs>

          <IceCreamTableSvg targetGreen />
          <line x1="330" y1="230" x2="442" y2="230" stroke={DEEP_BLUE} strokeWidth="2.8" markerEnd={`url(#${blueId})`} />

          <SvgBranchEdge x1={670} y1={142} x2={594} y2={210} markerId={darkId} />
          <SvgBranchEdge x1={706} y1={142} x2={782} y2={210} markerId={darkId} />
          <SvgBranchEdge x1={578} y1={262} x2={532} y2={322} markerId={darkId} strokeWidth={2.2} />
          <SvgBranchEdge x1={604} y1={262} x2={650} y2={322} markerId={darkId} strokeWidth={2.2} />

          <SvgNodeBox x={598} y={92} w={180} h={50} rx={11} lines="Chọn Root nào?" fontSize={16} yOffset={6} />
          <SvgNodeBox x={512} y={214} w={158} h={48} rx={11} lines="Điều kiện tiếp?" fill={ACTION_BLUE} fontSize={15} fontWeight="600" yOffset={6} />
          <SvgNodeBox x={724} y={214} w={120} h={48} rx={11} lines="Leaf A" fill={LEAF_GREEN} fontSize={15} fontWeight="600" yOffset={6} />
          <SvgNodeBox x={480} y={326} w={102} h={44} rx={10} lines="Leaf B" fill={LEAF_GREEN} fontSize={14.5} fontWeight="600" yOffset={5} />
          <SvgNodeBox x={602} y={326} w={102} h={44} rx={10} lines="Leaf C" fill={LEAF_GREEN} fontSize={14.5} fontWeight="600" yOffset={5} />
        </svg>
      </div>
    );
  }

  if (stage === 'complex-mixed' || stage === 'complex-thresholds' || stage === 'complex-leaves') {
    const isMixed = stage === 'complex-mixed';
    const isThresholds = stage === 'complex-thresholds';
    const isLeaves = stage === 'complex-leaves';
    const arrowId = `dt-cpx-arrow-${uid}`;
    const isActive = (role: 'mixed' | 'mixed-thr' | 'leaves' | 'none') =>
      role === 'mixed' ? isMixed : role === 'mixed-thr' ? isMixed || isThresholds : role === 'leaves' ? isLeaves : false;
    const ariaLabel = isMixed
      ? 'Cây quyết định 4 tầng kết hợp dữ liệu số và dữ liệu Yes/No trong cùng một cây'
      : isThresholds
        ? 'Cây quyết định dùng lại đặc trưng Tập thể dục với các ngưỡng số khác nhau ở từng nhánh'
        : 'Cây quyết định có thể lặp lại cùng một nhãn phân loại ở nhiều nút lá khác nhau';

    return (
      <div className="my-6 w-full flex items-center justify-center">
        <svg viewBox="0 0 920 445" className="w-full max-w-4xl h-auto" role="img" aria-label={ariaLabel}>
          <defs><SvgArrowMarker id={arrowId} color={DARK_INK} /></defs>

          {COMPLEX_EDGES.map(([x1, y1, x2, y2, label, lx, ly, role], i) => (
            <SvgBranchEdge key={i} x1={x1} y1={y1} x2={x2} y2={y2} markerId={arrowId} label={label} lx={lx} ly={ly} labelSize={13} strokeWidth={2.2} opacity={isActive(role) ? 1 : 0.25} />
          ))}

          {COMPLEX_BOXES.map(([x, y, w, h, fill, lines, role], i) => {
            const active = isActive(role);
            return (
              <g key={i} opacity={active ? 1 : 0.22}>
                <rect x={x} y={y} width={w} height={h} rx="12" fill={fill} />
                {lines.length === 1 ? (
                  <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">{lines[0]}</text>
                ) : (
                  <>
                    <text x={x + w / 2} y={y + h / 2 - 4} textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">{lines[0]}</text>
                    <text x={x + w / 2} y={y + h / 2 + 15} textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">{lines[1]}</text>
                  </>
                )}
                {active && <ellipse cx={x + w / 2} cy={y + h / 2} rx={w / 2 + 10} ry={h / 2 + 9} fill="none" stroke={ACCENT_RED} strokeWidth="3.2" />}
              </g>
            );
          })}

          {isMixed && (
            <>
              <text x="180" y="50" textAnchor="middle" fontSize="18" fill={DARK_INK}>Kết hợp <tspan fontWeight="700" fill={DEEP_BLUE}>dữ liệu số</tspan>...</text>
              <text x="740" y="50" textAnchor="middle" fontSize="18" fill={DARK_INK}>...với <tspan fontWeight="700" fill={ACTION_BLUE}>dữ liệu Yes/No</tspan>.</text>
              <text x="460" y="426" textAnchor="middle" fontSize="18" fill={DARK_INK}>Trộn nhiều kiểu dữ liệu trong cùng một cây.</text>
            </>
          )}
          {isThresholds && (
            <text x="460" y="426" textAnchor="middle" fontSize="18" fill={DARK_INK}>
              Cùng đặc trưng <tspan fontWeight="700" fill={DEEP_BLUE}>Tập thể dục</tspan> nhưng dùng ngưỡng số khác nhau.
            </text>
          )}
          {isLeaves && (
            <text x="460" y="426" textAnchor="middle" fontSize="18" fill={DARK_INK}>
              Nhãn phân loại cuối cùng có thể <tspan fontWeight="700" fill={LEAF_GREEN}>lặp lại</tspan> ở nhiều nút lá.
            </text>
          )}
        </svg>
      </div>
    );
  }

  if (stage === 'classification' || stage === 'regression') {
    const isCls = stage === 'classification';
    const arrowId = `dt-cmp-arrow-${uid}`;
    return (
      <div className="my-6 w-full flex flex-col items-center justify-center gap-4">
        <svg
          viewBox="0 0 920 435"
          className="w-full max-w-4xl h-auto"
          role="img"
          aria-label={
            isCls
              ? 'So sánh Classification Tree nổi bật bên trái với Regression Tree làm mờ bên phải'
              : 'So sánh Regression Tree nổi bật bên phải với Classification Tree làm mờ bên trái'
          }
        >
          <defs><SvgArrowMarker id={arrowId} color={DARK_INK} /></defs>
          <TreeKindColumn
            dx={0}
            active={isCls}
            markerId={arrowId}
            rootLines={['Giao dịch > 50 triệu và', 'từ thiết bị mới?']}
            leftLeaf={['Cảnh báo gian lận', '(Fraud)']}
            rightLeaf={['Duyệt giao dịch', 'bình thường']}
            captionLine1={<>Khi <tspan fontWeight="700" fill={DEEP_BLUE}>Decision Tree</tspan> phân loại mẫu</>}
            captionLine2="vào các nhãn rời rạc..."
            captionKind="Classification Tree"
          />
          <TreeKindColumn
            dx={470}
            active={!isCls}
            markerId={arrowId}
            rootLines={['Căn hộ ở quận trung tâm', 'và diện tích > 80 m2?']}
            leftLeaf={['Giá dự đoán:', '5.5 – 7.0 tỷ']}
            rightLeaf={['Giá dự đoán:', '2.5 – 4.0 tỷ']}
            leafLine2Bold
            captionLine1={<>Còn khi <tspan fontWeight="700" fill={DEEP_BLUE}>Decision Tree</tspan> dự đoán</>}
            captionLine2="giá trị số liên tục..."
            captionKind="Regression Tree"
          />
        </svg>
        {!isCls && (
          <p className="max-w-2xl text-center text-sm sm:text-base text-[#030509] leading-relaxed">
            Trong phần này, chúng ta chỉ tập trung vào bài toán <strong className="text-[#205089]">classification</strong>, còn <strong className="text-[#205089]">regression</strong> sẽ được trình bày ở phần sau.
          </p>
        )}
      </div>
    );
  }

  const darkId = `dt-arrow-dark-${uid}`;
  const calloutId = `dt-arrow-callout-${uid}`;
  return (
    <div className="my-6 w-full flex items-center justify-center">
      <svg
        viewBox="0 0 800 400"
        className="w-full max-w-3xl h-auto"
        role="img"
        aria-label={
          stage === 'intro'
            ? 'Một cấu trúc Decision Tree đơn giản cho bài toán phát hiện gian lận giao dịch'
            : 'Cơ chế Decision Tree đặt mệnh đề điều kiện ở nút gốc và ra quyết định theo nhánh True hoặc False'
        }
      >
        <defs>
          <SvgArrowMarker id={darkId} color={DARK_INK} />
          <SvgArrowMarker id={calloutId} color={DEEP_BLUE} />
        </defs>

        {stage === 'intro' ? (
          <>
            <text x="24" y="56" fontSize="20" fill={DARK_INK}>Một cấu trúc</text>
            <text x="24" y="86" fontSize="23" fontWeight="700" fill={DEEP_BLUE}>Decision Tree.</text>
            <line x1="108" y1="102" x2="338" y2="113" stroke={DEEP_BLUE} strokeWidth="2.4" markerEnd={`url(#${calloutId})`} />
            <line x1="108" y1="102" x2="250" y2="298" stroke={DEEP_BLUE} strokeWidth="2.4" markerEnd={`url(#${calloutId})`} />
          </>
        ) : (
          <>
            <text x="165" y="68" textAnchor="middle" fontSize="19" fill={DARK_INK}>Tổng quát, một</text>
            <text x="165" y="96" textAnchor="middle" fontSize="21" fontWeight="700" fill={DEEP_BLUE}>Decision Tree</text>
            <text x="165" y="124" textAnchor="middle" fontSize="19" fill={DARK_INK}>đặt ra một mệnh đề</text>
            <text x="165" y="152" textAnchor="middle" fontSize="19" fill={DARK_INK}>điều kiện...</text>
            <text x="124" y="274" textAnchor="middle" fontSize="18" fill={DARK_INK}>...rồi đưa ra quyết định</text>
            <text x="124" y="302" textAnchor="middle" fontSize="18" fill={DARK_INK}>dựa trên mệnh đề đó là</text>
            <text x="124" y="332" textAnchor="middle" fontSize="19" fill={DARK_INK}>
              <tspan fontWeight="700" fill={DEEP_BLUE}>True</tspan> hay <tspan fontWeight="700" fill={DEEP_BLUE}>False</tspan>.
            </text>
          </>
        )}

        <line x1="508" y1="162" x2="416" y2="268" stroke={DARK_INK} strokeWidth="3" markerEnd={`url(#${darkId})`} />
        <line x1="522" y1="162" x2="614" y2="268" stroke={DARK_INK} strokeWidth="3" markerEnd={`url(#${darkId})`} />
        <text x="434" y="222" textAnchor="end" fontSize="19" fontWeight="600" fill={DARK_INK}>True</text>
        <text x="596" y="222" textAnchor="start" fontSize="19" fontWeight="600" fill={DARK_INK}>False</text>

        <rect x="355" y="64" width="320" height="98" rx="14" fill={DEEP_BLUE} />
        <text x="515" y="106" textAnchor="middle" fontSize="19" fontWeight="600" fill="#FFFFFF">Giao dịch &gt; 50 triệu và</text>
        <text x="515" y="134" textAnchor="middle" fontSize="19" fontWeight="600" fill="#FFFFFF">từ thiết bị mới?</text>

        <rect x="265" y="278" width="225" height="88" rx="14" fill={ACTION_BLUE} />
        <text x="377.5" y="316" textAnchor="middle" fontSize="18" fontWeight="600" fill="#FFFFFF">Cảnh báo gian lận</text>
        <text x="377.5" y="342" textAnchor="middle" fontSize="18" fontWeight="600" fill="#FFFFFF">(Fraud)</text>

        <rect x="540" y="278" width="225" height="88" rx="14" fill={ACTION_BLUE} />
        <text x="652.5" y="316" textAnchor="middle" fontSize="18" fontWeight="600" fill="#FFFFFF">Duyệt giao dịch</text>
        <text x="652.5" y="342" textAnchor="middle" fontSize="18" fontWeight="600" fill="#FFFFFF">bình thường</text>

        {stage === 'annotated' && (
          <>
            <ellipse cx="515" cy="113" rx="180" ry="68" fill="none" stroke={ACCENT_RED} strokeWidth="4" />
            <ellipse cx="377.5" cy="322" rx="128" ry="60" fill="none" stroke={ACCENT_RED} strokeWidth="4" />
            <ellipse cx="652.5" cy="322" rx="128" ry="60" fill="none" stroke={ACCENT_RED} strokeWidth="4" />
          </>
        )}
      </svg>
    </div>
  );
}

// ============================================================
// 3. Interactive ID3 Workbench (Play Badminton / Driver Accept)
// ============================================================
type SplitGroupSummary = { value: string; yes: number; no: number; total: number; h: number; gini: number };

const SPLIT_TREE_PRESETS = {
  frequency: {
    step3: 164, step2: 190, minW: 380, padW: 36, h: 248,
    rootW: 160, rootH: 42, rootY: 12, rootRx: 9, rootFont: 14.5, rootTextY: 38,
    edgeY1: 54, edgeY2: 118, edgeW: 2.2, startFrac: 0.16,
    pillW: 76, pillH: 20, pillRx: 5, pillFont: 11.5, pillDy: 4,
    leafY: 122, leafW: 132, leafH: 74, leafRx: 9,
    footerY: 216, footerFont: 12.5, svgClass: 'w-full h-auto', markerSize: 6,
  },
  detail: {
    step3: 176, step2: 200, minW: 420, padW: 40, h: 232,
    rootW: 160, rootH: 42, rootY: 12, rootRx: 9, rootFont: 14.5, rootTextY: 38,
    edgeY1: 54, edgeY2: 118, edgeW: 2.2, startFrac: 0.16,
    pillW: 76, pillH: 20, pillRx: 5, pillFont: 11.5, pillDy: 4,
    leafY: 122, leafW: 132, leafH: 74, leafRx: 9,
    footerY: 216, footerFont: 12, svgClass: 'w-full max-w-xl h-auto', markerSize: 6,
  },
  mini: {
    step3: 96, step2: 114, minW: 230, padW: 28, h: 184,
    rootW: 104, rootH: 32, rootY: 8, rootRx: 7, rootFont: 12, rootTextY: 28.5,
    edgeY1: 40, edgeY2: 96, edgeW: 1.8, startFrac: 0.18,
    pillW: 56, pillH: 18, pillRx: 4, pillFont: 10.5, pillDy: 3.5,
    leafY: 100, leafW: 80, leafH: 66, leafRx: 8,
    footerY: 0, footerFont: 0, svgClass: 'w-full max-w-[280px] h-auto', markerSize: 5,
  },
} as const;

function FeatureSplitTreeSvg({
  variant,
  feat,
  targetCol,
  groups,
  markerId,
  defineMarker = true,
  ariaLabel,
  footerFor,
}: {
  variant: keyof typeof SPLIT_TREE_PRESETS;
  feat: string;
  targetCol: string;
  groups: readonly SplitGroupSummary[];
  markerId: string;
  defineMarker?: boolean;
  ariaLabel: string;
  footerFor?: (g: SplitGroupSummary) => string;
}) {
  const p = SPLIT_TREE_PRESETS[variant];
  const k = groups.length;
  const colStep = k >= 3 ? p.step3 : p.step2;
  const svgW = Math.max(p.minW, k * colStep + p.padW);
  const rootX = svgW / 2;

  return (
    <svg viewBox={`0 0 ${svgW} ${p.h}`} className={p.svgClass} role="img" aria-label={ariaLabel}>
      {defineMarker && (
        <defs><SvgArrowMarker id={markerId} color={DARK_INK} size={p.markerSize} /></defs>
      )}
      {groups.map((g, idx) => {
        const leafX = (svgW - (k - 1) * colStep) / 2 + idx * colStep;
        const startX = rootX + (leafX - rootX) * p.startFrac;
        const midX = (startX + leafX) / 2;
        const midY = (p.edgeY1 + p.edgeY2) / 2;
        return (
          <g key={g.value}>
            <line x1={startX} y1={p.edgeY1} x2={leafX} y2={p.edgeY2} stroke={DARK_INK} strokeWidth={p.edgeW} markerEnd={`url(#${markerId})`} />
            <rect x={midX - p.pillW / 2} y={midY - p.pillH / 2} width={p.pillW} height={p.pillH} rx={p.pillRx} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
            <text x={midX} y={midY + p.pillDy} textAnchor="middle" fontSize={p.pillFont} fontWeight="600" fill={NAVY_INK}>{g.value}</text>
            <SvgLeafCountBox cx={leafX} y={p.leafY} title={`${targetCol}?`} yes={g.yes} no={g.no} w={p.leafW} h={p.leafH} rx={p.leafRx} />
            {footerFor && (
              <text x={leafX} y={p.footerY} textAnchor="middle" fontSize={p.footerFont} fontWeight="600" fill="#475569">
                {footerFor(g)}
              </text>
            )}
          </g>
        );
      })}
      <rect x={rootX - p.rootW / 2} y={p.rootY} width={p.rootW} height={p.rootH} rx={p.rootRx} fill={DEEP_BLUE} />
      <text x={rootX} y={p.rootTextY} textAnchor="middle" fontSize={p.rootFont} fontWeight="700" fill="#FFFFFF">{feat}?</text>
    </svg>
  );
}

type TwoLevelId3Branch = {
  value: string;
  yes: number;
  no: number;
  total: number;
  subH: number;
  isPure: boolean;
  decision: 'Yes' | 'No' | null;
  subRanking: {
    feat: string;
    condH: number;
    ig: number;
    totalGini: number;
    groups: SplitGroupSummary[];
  }[];
  splitFeat: string | null;
  subBranches: { value: string; yes: number; no: number; total: number; decision: 'Yes' | 'No' }[];
};

function buildTwoLevelId3Tree(dataset: DTDataset, rootH: number) {
  const rootRanking = dataset.features
    .map((feat) => {
      const { condH, totalGini } = computeFeatureStats(dataset, feat);
      return { feat, condH, ig: rootH - condH, totalGini };
    })
    .sort((a, b) => b.ig - a.ig);

  const rootFeat = rootRanking[0].feat;
  const rootValues = Array.from(new Set(dataset.rows.map((r) => r.features[rootFeat])));
  const remainingFeatures = dataset.features.filter((f) => f !== rootFeat);

  const branches: TwoLevelId3Branch[] = rootValues.map((val) => {
    const subRows = dataset.rows.filter((r) => r.features[rootFeat] === val);
    const yes = subRows.filter((r) => r.target === 'Yes').length;
    const no = subRows.length - yes;
    const total = subRows.length;
    const subH = binaryEntropy(yes, no);
    const isPure = yes === 0 || no === 0;

    if (isPure || remainingFeatures.length === 0) {
      return { value: val, yes, no, total, subH, isPure: true, decision: yes >= no ? 'Yes' : 'No', subRanking: [], splitFeat: null, subBranches: [] };
    }

    const subDataset: DTDataset = { ...dataset, rows: subRows };
    const subRanking = remainingFeatures
      .map((feat) => {
        const { groups, condH, totalGini } = computeFeatureStats(subDataset, feat);
        return { feat, condH, ig: subH - condH, totalGini, groups };
      })
      .sort((a, b) => b.ig - a.ig);

    const splitFeat = subRanking[0].feat;
    const subBranches = subRanking[0].groups.map((g) => ({
      value: g.value,
      yes: g.yes,
      no: g.no,
      total: g.total,
      decision: g.yes >= g.no ? ('Yes' as const) : ('No' as const),
    }));

    return { value: val, yes, no, total, subH, isPure: false, decision: null, subRanking, splitFeat, subBranches };
  });

  const totalSlots = branches.reduce((acc, b) => acc + Math.max(1, b.subBranches.length), 0);
  const slotW = 132;
  const svgW = Math.max(560, totalSlots * slotW + 40);
  const startMargin = (svgW - totalSlots * slotW) / 2;
  let cursorSlot = 0;
  const positionedBranches = branches.map((b) => {
    const span = Math.max(1, b.subBranches.length);
    const centerX = startMargin + (cursorSlot + span / 2) * slotW;
    const subPositions = b.subBranches.map((sb, idx) => ({ ...sb, x: startMargin + (cursorSlot + idx + 0.5) * slotW }));
    cursorSlot += span;
    return { ...b, x: centerX, subPositions };
  });

  return { rootFeat, branches, positionedBranches, svgW, rootX: svgW / 2 };
}

function TwoLevelId3TreeSvg({
  markerId,
  ariaLabel,
  rootFeat,
  positionedBranches,
  svgW,
  rootX,
  highlight,
}: {
  markerId: string;
  ariaLabel: string;
  rootFeat: string;
  positionedBranches: ReturnType<typeof buildTwoLevelId3Tree>['positionedBranches'];
  svgW: number;
  rootX: number;
  highlight?: { activeRootVal: string; testVals: Record<string, string>; featureOptions: Record<string, readonly string[]> };
}) {
  return (
    <div className="w-full flex items-center justify-center overflow-x-auto">
      <svg viewBox={`0 0 ${svgW} 312`} className="w-full max-w-3xl h-auto" role="img" aria-label={ariaLabel}>
        <defs><SvgArrowMarker id={markerId} color={DARK_INK} /></defs>

        {positionedBranches.map((b) => {
          const isBranchActive = highlight ? b.value === highlight.activeRootVal : true;
          const startX = rootX + (b.x - rootX) * 0.14;
          const midX = (startX + b.x) / 2;
          const midY = (54 + 114) / 2;
          const activeSubVal =
            highlight && b.splitFeat
              ? highlight.testVals[b.splitFeat] ?? highlight.featureOptions[b.splitFeat]?.[0] ?? b.subPositions[0]?.value
              : null;

          return (
            <g key={b.value} opacity={highlight ? (isBranchActive ? 1 : 0.25) : undefined}>
              <line x1={startX} y1={54} x2={b.x} y2={114} stroke={DARK_INK} strokeWidth={highlight ? (isBranchActive ? 2.6 : 1.8) : 2.2} markerEnd={`url(#${markerId})`} />
              <rect x={midX - 36} y={midY - 10} width={72} height={20} rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
              <text x={midX} y={midY + 4} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={NAVY_INK}>{b.value}</text>

              {b.isPure ? (
                <g>
                  <rect x={b.x - 56} y={118} width={112} height={58} rx="9" fill={LEAF_GREEN} />
                  <text x={b.x} y={141} textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Leaf: {b.decision}</text>
                  <text x={b.x} y={162} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#E2E8F0">{b.yes} Yes · {b.no} No</text>
                </g>
              ) : (
                <g>
                  <rect x={b.x - 62} y={118} width={124} height={36} rx="8" fill={DEEP_BLUE} />
                  <text x={b.x} y={141} textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">{b.splitFeat}?</text>
                  {b.subPositions.map((sb) => {
                    const isSubActive = highlight ? isBranchActive && sb.value === activeSubVal : true;
                    const sStartX = b.x + (sb.x - b.x) * 0.16;
                    const sMidX = (sStartX + sb.x) / 2;
                    const sMidY = (154 + 224) / 2;
                    return (
                      <g key={sb.value} opacity={highlight ? (isBranchActive ? (isSubActive ? 1 : 0.28) : 1) : undefined}>
                        <line x1={sStartX} y1={154} x2={sb.x} y2={224} stroke={DARK_INK} strokeWidth={highlight ? (isSubActive ? 2.6 : 1.8) : 2} markerEnd={`url(#${markerId})`} />
                        <rect x={sMidX - 32} y={sMidY - 10} width={64} height={20} rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
                        <text x={sMidX} y={sMidY + 4} textAnchor="middle" fontSize="11" fontWeight="600" fill={NAVY_INK}>{sb.value}</text>
                        <rect x={sb.x - 52} y={228} width={104} height={58} rx="9" fill={LEAF_GREEN} />
                        <text x={sb.x} y={251} textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Leaf: {sb.decision}</text>
                        <text x={sb.x} y={272} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#E2E8F0">{sb.yes} Yes · {sb.no} No</text>
                      </g>
                    );
                  })}
                </g>
              )}
            </g>
          );
        })}

        <rect x={rootX - 72} y={16} width={144} height={38} rx="8" fill={DEEP_BLUE} />
        <text x={rootX} y={40} textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">{rootFeat}?</text>
      </svg>
    </div>
  );
}

export function DtId3Workbench({
  mode,
  dataset: datasetId = 'badminton',
  feature: lockedFeature,
}: {
  mode: 'data' | 'frequency' | 'feature-detail' | 'split-tree' | 'inference';
  dataset?: DatasetId;
  feature?: string;
}) {
  const uid = useId().replaceAll(':', '');
  const dataset = DT_DATASETS[datasetId];
  const [testVals, setTestVals] = useState<Record<string, string>>(dataset.defaultTestSample);

  useEffect(() => {
    setTestVals(dataset.defaultTestSample);
  }, [dataset]);

  const nTotal = dataset.rows.length;
  const totalYes = dataset.rows.filter((r) => r.target === 'Yes').length;
  const totalNo = nTotal - totalYes;
  const rootH = binaryEntropy(totalYes, totalNo);

  if (mode === 'data') {
    return (
      <div className="my-5 space-y-4">
        <p className="text-sm text-[#030509] leading-relaxed">{dataset.problemStatement}</p>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
            <thead>
              <tr className="text-xs text-[#205089] bg-[#EBEFF4]">
                <th className="py-2 px-2.5 font-mono font-semibold">{dataset.idCol}</th>
                {dataset.features.map((f) => <th key={f} className="py-2 px-2.5 font-semibold">{f}</th>)}
                <th className="py-2 px-2.5 font-semibold">{dataset.targetCol} (y)</th>
              </tr>
            </thead>
            <tbody>
              {dataset.rows.map((row) => (
                <tr key={row.id} className="hover:bg-[#EBEFF4]/50">
                  <td className="py-1.5 px-2.5 font-mono text-[#475569]">{row.id}</td>
                  {dataset.features.map((f) => <td key={f} className="py-1.5 px-2.5 text-[#030509]">{row.features[f]}</td>)}
                  <td className={cx('py-1.5 px-2.5 font-mono font-semibold', row.target === 'Yes' ? 'text-[#205089]' : 'text-[#030509]')}>
                    {row.target}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (mode === 'frequency') {
    const markerId = `dt-freq-dark-${uid}`;
    return (
      <div className="my-5 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {dataset.features.map((feat) => {
            const { groups } = computeFeatureStats(dataset, feat);
            return (
              <div key={feat} className="flex items-center justify-center rounded-xl border border-[#CBD5E1] bg-[#F8FAFC]/60 p-3">
                <FeatureSplitTreeSvg
                  variant="frequency"
                  feat={feat}
                  targetCol={dataset.targetCol}
                  groups={groups}
                  markerId={markerId}
                  defineMarker={false}
                  ariaLabel={`Cây chia nhánh theo đặc trưng ${feat}`}
                  footerFor={(g) => `${g.total}/${nTotal} mẫu ${g.yes === 0 || g.no === 0 ? '· Pure' : ''}`}
                />
              </div>
            );
          })}
        </div>

        <svg className="h-0 w-0 overflow-hidden" aria-hidden="true">
          <defs><SvgArrowMarker id={markerId} color={DARK_INK} /></defs>
        </svg>

        <div className="space-y-1 text-xs sm:text-[13px] text-[#030509] leading-relaxed">
          <div className="font-semibold text-[#205089]">Checklist tránh đếm sót</div>
          <ul className="list-disc pl-5 space-y-1">
            <li>Tổng số mẫu ở tất cả các nhánh lá phải bằng <InlineMath formula={`N = ${nTotal}`} /> (<code>Yes = {totalYes}</code>, <code>No = {totalNo}</code>).</li>
            <li>Nhánh nào chỉ toàn <code>Yes</code> hoặc toàn <code>No</code> là nút lá <strong>Pure (thuần khiết)</strong>.</li>
          </ul>
        </div>
      </div>
    );
  }

  if (mode === 'feature-detail') {
    const feat = lockedFeature && dataset.features.includes(lockedFeature) ? lockedFeature : dataset.features[0];
    const { groups, condH, totalGini } = computeFeatureStats(dataset, feat);
    const ig = rootH - condH;
    const giniSumTex = groups.map((g) => `\\frac{${g.total}}{${nTotal}} \\cdot ${g.gini.toFixed(3)}`).join(' + ');
    const condSumTex = groups.map((g) => `\\frac{${g.total}}{${nTotal}} \\cdot ${g.h.toFixed(3)}`).join(' + ');

    return (
      <div className="my-5 space-y-5">
        <div className="w-full flex items-center justify-center overflow-x-auto">
          <FeatureSplitTreeSvg
            variant="detail"
            feat={feat}
            targetCol={dataset.targetCol}
            groups={groups}
            markerId={`dt-fd-dark-${uid}`}
            ariaLabel={`Cây 1 tầng cho đặc trưng ${feat}`}
            footerFor={(g) => `Gini = ${g.gini.toFixed(3)} · H = ${g.h.toFixed(3)}`}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-center border-collapse text-xs sm:text-[13px]">
            <thead>
              <tr className="text-xs text-[#205089] bg-[#EBEFF4]">
                <th className="py-2 px-2.5 text-center font-semibold">{feat} (v)</th>
                <th className="py-2 px-2.5 text-center font-mono">Yes / No</th>
                <th className="py-2 px-2.5 text-center font-mono">Trọng số P(v)</th>
                <th className="py-2 px-2.5 text-center font-mono">Gini(S_v)</th>
                <th className="py-2 px-2.5 text-center font-mono">Entropy H(S_v)</th>
              </tr>
            </thead>
            <tbody>
              {groups.map((g) => {
                const giniTex = `1 - \\left(\\frac{${g.yes}}{${g.total}}\\right)^2 - \\left(\\frac{${g.no}}{${g.total}}\\right)^2 = ${g.gini.toFixed(3)}`;
                const entropyTex =
                  g.yes === 0 || g.no === 0
                    ? '0.000'
                    : `-\\frac{${g.yes}}{${g.total}}\\log_2\\frac{${g.yes}}{${g.total}} - \\frac{${g.no}}{${g.total}}\\log_2\\frac{${g.no}}{${g.total}} = ${g.h.toFixed(3)}`;
                return (
                  <tr key={g.value} className="border-t border-[#E2E8F0]">
                    <td className="py-2.5 px-2.5 text-center font-medium text-[#030509]">{g.value}</td>
                    <td className="py-2.5 px-2.5 text-center font-mono text-[#030509]">{g.yes} / {g.no}</td>
                    <td className="py-2.5 px-2.5 text-center"><InlineMath formula={`\\frac{${g.total}}{${nTotal}}`} /></td>
                    <td className="py-2.5 px-2.5 text-center text-[#205089]"><InlineMath formula={giniTex} /></td>
                    <td className="py-2.5 px-2.5 text-center text-[#205089]"><InlineMath formula={entropyTex} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          <div className="rounded-xl bg-[#F8FAFC] p-3 overflow-x-auto">
            <div className="text-xs font-semibold text-[#205089] text-center mb-1">Gini Impurity</div>
            <BlockMath formula={`\\text{Total Gini}(S, \\text{${feat}}) = ${giniSumTex} = ${totalGini.toFixed(3)}`} />
          </div>
          <div className="rounded-xl bg-[#F8FAFC] p-3 overflow-x-auto">
            <div className="text-xs font-semibold text-[#205089] text-center mb-1">Entropy &amp; Information Gain</div>
            <BlockMath formula={`\\begin{aligned} H(S) &= -\\frac{${totalYes}}{${nTotal}}\\log_2\\frac{${totalYes}}{${nTotal}} - \\frac{${totalNo}}{${nTotal}}\\log_2\\frac{${totalNo}}{${nTotal}} \\approx ${rootH.toFixed(3)}\\text{ bit} \\\\ H(S \\mid \\text{${feat}}) &= ${condSumTex} = ${condH.toFixed(3)}\\text{ bit} \\\\ IG(S, \\text{${feat}}) &= ${rootH.toFixed(3)} - ${condH.toFixed(3)} = ${ig.toFixed(3)}\\text{ bit} \\end{aligned}`} />
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'split-tree') {
    const { rootFeat, branches, positionedBranches, svgW, rootX } = buildTwoLevelId3Tree(dataset, rootH);
    return (
      <div className="my-5 space-y-6">
        <div className="space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#205089]">
            1. Tiếp tục split các nhánh chưa thuần khiết từ {rootFeat}
          </div>
          {branches.some((b) => b.isPure) && (
            <p className="text-xs sm:text-[13px] text-[#030509]">
              Nhánh đã thuần khiết (dừng chia ngay):{' '}
              <strong>
                {branches
                  .filter((b) => b.isPure)
                  .map((b) => `${rootFeat} = ${b.value} (${b.yes} Yes, ${b.no} No → Leaf ${b.decision})`)
                  .join(', ')}
              </strong>
              .
            </p>
          )}

          <div className="space-y-4">
            {branches.filter((b) => !b.isPure).map((b) => (
              <div key={b.value} className="rounded-xl bg-[#F8FAFC] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-sm font-bold text-[#205089]">Nhánh {rootFeat} = {b.value} → chọn {b.splitFeat}</span>
                  <span className="text-xs font-mono text-[#475569]">{b.total} mẫu ({b.yes} Yes, {b.no} No) · H = {b.subH.toFixed(3)} bit</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {b.subRanking.map((sr, idx) => {
                    const isWinner = idx === 0;
                    return (
                      <div
                        key={sr.feat}
                        className={cx('rounded-xl p-2.5 flex flex-col items-center gap-1.5', isWinner ? 'bg-[#FFFFFF] ring-2 ring-[#205089]' : 'bg-[#FFFFFF]/80')}
                      >
                        <div className="flex items-center justify-between w-full px-1 text-xs">
                          <span className={cx('font-bold', isWinner ? 'text-[#205089]' : 'text-[#030509]')}>{sr.feat}</span>
                          {isWinner && <span className="text-[11px] font-semibold text-[#2E8A5A]">Chọn split</span>}
                        </div>

                        <FeatureSplitTreeSvg
                          variant="mini"
                          feat={sr.feat}
                          targetCol={dataset.targetCol}
                          groups={sr.groups}
                          markerId={`dt-sub-${uid}-${b.value}-${sr.feat}`}
                          ariaLabel={`Split nhánh ${b.value} theo ${sr.feat}`}
                        />

                        <div className="text-[11px] font-mono text-[#475569] text-center">
                          Gini = {sr.totalGini.toFixed(3)} · IG ={' '}
                          <span className={isWinner ? 'font-bold text-[#205089]' : 'text-[#030509]'}>{sr.ig.toFixed(3)}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#205089]">
            2. Cây quyết định hoàn chỉnh sau khi split
          </div>
          <TwoLevelId3TreeSvg
            markerId={`dt-st-dark-${uid}`}
            ariaLabel={`Cây quyết định hoàn chỉnh với Root Node ${rootFeat}`}
            rootFeat={rootFeat}
            positionedBranches={positionedBranches}
            svgW={svgW}
            rootX={rootX}
          />
        </div>
      </div>
    );
  }

  // mode === 'inference'
  const { rootFeat, positionedBranches, svgW, rootX } = buildTwoLevelId3Tree(dataset, rootH);
  const trace = dataset.predictTrace(testVals);
  const activeRootVal = testVals[rootFeat] ?? dataset.featureOptions[rootFeat][0];

  return (
    <div className="my-5 space-y-5">
      <div className="overflow-x-auto">
        <table className="w-full text-center border-collapse text-xs sm:text-[13px]">
          <thead>
            <tr className="text-xs text-[#205089] bg-[#EBEFF4]">
              {dataset.features.map((feat) => <th key={feat} className="py-2 px-2.5 text-center font-semibold">{feat}</th>)}
              <th className="py-2 px-2.5 text-center font-semibold bg-[#2E8A5A] text-white">{dataset.targetCol}</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-[#CBD5E1] bg-[#F8FAFC]">
              {dataset.features.map((feat) => {
                const opts = dataset.featureOptions[feat] ?? Array.from(new Set(dataset.rows.map((r) => r.features[feat])));
                return (
                  <td key={feat} className="py-2.5 px-2.5">
                    <select
                      aria-label={feat}
                      value={testVals[feat] ?? opts[0]}
                      onChange={(e) => setTestVals((prev) => ({ ...prev, [feat]: e.target.value }))}
                      className={cx('rounded-lg bg-[#FFFFFF] border border-[#B8C8DA] px-2.5 py-1 text-xs font-medium text-[#030509]', theme.focusRing)}
                    >
                      {opts.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                  </td>
                );
              })}
              <td className="py-2.5 px-2.5 font-bold text-sm">
                <span className={trace.result === 'Yes' ? 'text-[#2E8A5A]' : 'text-[#9F3450]'}>{trace.result}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <TwoLevelId3TreeSvg
        markerId={`dt-inf-dark-${uid}`}
        ariaLabel={`Suy luận mẫu mới trên cây ${dataset.shortLabel}`}
        rootFeat={rootFeat}
        positionedBranches={positionedBranches}
        svgW={svgW}
        rootX={rootX}
        highlight={{ activeRootVal, testVals, featureOptions: dataset.featureOptions }}
      />

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F8FAFC] px-4 py-2.5 text-xs sm:text-sm">
        <span className="font-mono text-[#030509]">{trace.path}</span>
        <span className="font-semibold text-[#172A43]">
          Dự đoán {dataset.targetCol} ={' '}
          <span className={trace.result === 'Yes' ? 'text-[#2E8A5A]' : 'text-[#9F3450]'}>{trace.result}</span>
        </span>
      </div>
    </div>
  );
}

// ============================================================
// 4. Root Intuition Practice (Exercise 1)
// ============================================================
type RootIntuitionCaseId = 'pure-branch' | 'imbalance' | 'id-trap' | 'skewed-pure' | 'multi-branch';

type RootIntuitionFeature = {
  id: string;
  label: string;
  branches: readonly (readonly [string, number, number])[];
  feedback: string;
  isCorrect: boolean;
};

const ROOT_INTUITION_CASES: Record<RootIntuitionCaseId, { prompt: string; hint: string; features: RootIntuitionFeature[] }> = {
  'pure-branch': {
    prompt: 'Tập dữ liệu có 12 mẫu (6 Yes, 6 No). Không cần bấm máy tính Gini hay Entropy, đặc trưng nào nên chọn làm Root Node?',
    hint: 'Ưu tiên đặc trưng tạo được nhánh thuần nhất 100% (chỉ toàn Yes hoặc toàn No), đồng thời loại ngay đặc trưng chia 50/50.',
    features: [
      { id: 'A', label: 'A — Đặt lịch trước', branches: [['Yes', 3, 3], ['No', 3, 3]], feedback: 'Chưa đúng: cả hai nhánh của A đều chia đúng 50/50 (3 Yes, 3 No), nên Information Gain = 0 và không giúp tách lớp nào.', isCorrect: false },
      { id: 'B', label: 'B — Thành viên VIP', branches: [['Yes', 5, 0], ['No', 1, 6]], feedback: 'Chính xác! Nhánh VIP = Yes thuần khiết 100% (5 Yes, 0 No), còn nhánh No lệch rất mạnh (1 Yes, 6 No) nên B chắc chắn là Root Node tốt nhất.', isCorrect: true },
      { id: 'C', label: 'C — Cuối tuần', branches: [['Yes', 4, 2], ['No', 2, 4]], feedback: 'Chưa tối ưu: C có tách được nhãn nhưng cả hai nhánh vẫn lẫn khá nhiều (4/2 và 2/4), kém hơn hẳn B vốn có một nhánh thuần 5/0.', isCorrect: false },
    ],
  },
  imbalance: {
    prompt: 'Tập dữ liệu có 10 mẫu (5 Yes, 5 No), không có đặc trưng nào tạo nhánh thuần 100%. Hãy đoán nhanh Root Node tốt nhất.',
    hint: 'Loại đặc trưng có mọi nhánh 50/50 trước, rồi chọn đặc trưng tạo sự chênh lệch Yes/No mạnh nhất ở các nhánh.',
    features: [
      { id: 'X', label: 'X — Màu sắc', branches: [['Đỏ', 2, 2], ['Xanh', 3, 3]], feedback: 'Chưa đúng: cả hai nhánh Đỏ (2/2) và Xanh (3/3) đều có tỷ lệ 50/50 — độ hỗn loạn giữ nguyên cực đại.', isCorrect: false },
      { id: 'Y', label: 'Y — Có khuyến mãi', branches: [['Có', 4, 1], ['Không', 1, 4]], feedback: 'Chính xác! Y tách hai nhánh lệch mạnh 80/20 (4/1 và 1/4), giảm độ hỗn loạn nhiều hơn hẳn Z (60/40) và X (50/50).', isCorrect: true },
      { id: 'Z', label: 'Z — Giao nhanh', branches: [['Có', 3, 2], ['Không', 2, 3]], feedback: 'Chưa tối ưu: Z chỉ lệch nhẹ 60/40 (3/2 và 2/3), vẫn hỗn loạn hơn nhiều so với Y (4/1 và 1/4).', isCorrect: false },
    ],
  },
  'id-trap': {
    prompt: 'Một bảng 8 đơn hàng (4 Yes, 4 No) có 3 cột sau. Cẩn thận: bạn sẽ chọn cột nào làm Root Node?',
    hint: 'Hãy kiểm tra xem có cột định danh High-Cardinality (mỗi giá trị chỉ xuất hiện 1 lần) gây overfitting hay không!',
    features: [
      { id: 'ID', label: 'Order ID (#001..#008)', branches: [['#001..#004 (4 nhánh)', 1, 0], ['#005..#008 (4 nhánh)', 0, 1]], feedback: 'Bẫy High-Cardinality! Mỗi Order ID chỉ khớp đúng 1 mẫu nên mọi nhánh đều có vẻ thuần 100%, nhưng hoàn toàn vô dụng khi gặp đơn hàng #009 mới.', isCorrect: false },
      { id: 'Area', label: 'Khu vực giao hàng', branches: [['Nội thành', 3, 1], ['Ngoại thành', 1, 3]], feedback: 'Chính xác! Sau khi loại bỏ cột định danh Order ID và cột Thanh toán chia 50/50, Khu vực là đặc trưng có ý nghĩa phân tách tốt nhất (3/1 và 1/3).', isCorrect: true },
      { id: 'Pay', label: 'Hình thức thanh toán', branches: [['Thẻ', 2, 2], ['Tiền mặt', 2, 2]], feedback: 'Chưa đúng: cả hai nhánh Thẻ và Tiền mặt đều chia đều 2 Yes, 2 No (50/50), không có giá trị phân loại.', isCorrect: false },
    ],
  },
  'skewed-pure': {
    prompt: 'Tập dữ liệu có 12 mẫu (6 Yes, 6 No). Cẩn thận: hai đặc trưng đều có nhánh thuần 100%, bạn chọn đặc trưng nào làm Root Node?',
    hint: 'Đừng chỉ nhìn thấy có 1 nhánh thuần là chọn ngay — hãy nhìn xem nhánh thuần đó gom được bao nhiêu mẫu và phần còn lại có bị 50/50 không!',
    features: [
      { id: 'P', label: 'P — Gói cước Pro', branches: [['Có', 5, 0], ['Không', 1, 6]], feedback: 'Chính xác! Nhánh Pro = Có gom được tới 5 mẫu thuần nhất (5/0), và 7 mẫu còn lại cũng lệch rất mạnh (1/6) nên P tốt hơn hẳn Q.', isCorrect: true },
      { id: 'Q', label: 'Q — Dùng thử 7 ngày', branches: [['Có', 1, 0], ['Không', 5, 6]], feedback: 'Chưa tối ưu: tuy Q có nhánh thuần 1/0 nhưng chỉ gom được đúng 1 mẫu, còn lại 11 mẫu rơi vào nhánh Không với tỷ lệ gần như 50/50 (5/6).', isCorrect: false },
      { id: 'R', label: 'R — Đăng nhập Google', branches: [['Có', 3, 3], ['Không', 3, 3]], feedback: 'Chưa đúng: R chia cả hai nhánh theo tỷ lệ 50/50 (3 Yes, 3 No), không giảm được độ hỗn loạn.', isCorrect: false },
    ],
  },
  'multi-branch': {
    prompt: 'Tập dữ liệu 12 mẫu (6 Yes, 6 No) có đặc trưng gồm 3 giá trị. Không cần tính toán, đặc trưng nào là Root Node tốt nhất?',
    hint: 'Tìm đặc trưng giải quyết dứt điểm được nhiều mẫu thuần khiết nhất ngay ở tầng đầu tiên.',
    features: [
      { id: 'W', label: 'W — Thời tiết (3 nhánh)', branches: [['Nắng', 0, 4], ['Mây', 4, 0], ['Mưa', 2, 2]], feedback: 'Chính xác! W có tới 2 nhánh thuần khiết 100% (0/4 và 4/0), xử lý xong ngay 8/12 mẫu chỉ trong 1 bước chia.', isCorrect: true },
      { id: 'T', label: 'T — Nhiệt độ (3 nhánh)', branches: [['Nóng', 2, 2], ['Mát', 2, 2], ['Lạnh', 2, 2]], feedback: 'Chưa đúng: cả 3 nhánh của T đều rơi vào tỷ lệ 50/50 (2/2), nên Information Gain = 0.', isCorrect: false },
      { id: 'H', label: 'H — Độ ẩm (2 nhánh)', branches: [['Cao', 4, 2], ['Bình thường', 2, 4]], feedback: 'Chưa tối ưu: H chỉ tách lệch nhẹ 4/2 và 2/4, không tạo được nhánh thuần khiết nào như W.', isCorrect: false },
    ],
  },
};

export function DtRootIntuitionPractice({ caseId }: { caseId: RootIntuitionCaseId }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const spec = ROOT_INTUITION_CASES[caseId];
  const chosen = spec.features.find((f) => f.id === selectedId) ?? null;

  return (
    <div className="my-5 space-y-4">
      <div className="space-y-1">
        <p className="text-sm font-semibold text-[#172A43]">{spec.prompt}</p>
        <p className="text-xs text-[#475569]">Gợi ý: {spec.hint}</p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {spec.features.map((feat) => {
          const isPicked = selectedId === feat.id;
          const borderClass = isPicked
            ? feat.isCorrect
              ? 'border-[#2E8A5A] bg-[#ECFDF5]'
              : 'border-[#DC2626] bg-[#FEF2F2]'
            : 'border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#205089] hover:bg-[#EFF3F8]';
          return (
            <button
              key={feat.id}
              type="button"
              onClick={() => setSelectedId(feat.id)}
              className={`rounded-xl border p-4 text-left transition ${borderClass}`}
            >
              <div className="text-sm font-bold text-[#205089]">{feat.label}</div>
              <div className="mt-2.5 divide-y divide-[#E2E8F0]">
                {feat.branches.map(([value, yes, no]) => (
                  <div key={value} className="flex items-center justify-between py-1.5 text-xs">
                    <span className="font-medium text-[#172A43]">{value}</span>
                    <span className="font-mono font-semibold text-[#172A43]">
                      <span className="text-[#2E8A5A]">{yes} Yes</span> · <span className="text-[#DC2626]">{no} No</span>
                    </span>
                  </div>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {chosen && (
        <div
          className={`rounded-lg px-4 py-3 text-sm leading-relaxed ${
            chosen.isCorrect ? 'bg-[#ECFDF5] text-[#14532D]' : 'bg-[#FEF2F2] text-[#7F1D1D]'
          }`}
        >
          {chosen.feedback}
        </div>
      )}
    </div>
  );
}
