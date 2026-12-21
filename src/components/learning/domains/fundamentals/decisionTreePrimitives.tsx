import { SvgArrowMarker as SharedSvgArrowMarker } from '../../primitives/diagramPrimitives';

export const DEEP_BLUE = '#205089';
export const DARK_INK = '#030509';
export const LEAF_GREEN = '#2E8A5A';
export const ACCENT_RED = '#DC2626';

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
