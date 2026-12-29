// The one picture of GPT-2 small that lessons 1.2, 1.3, 1.7 and 1.8 share: the residual stream of one word, the last "Oliver" unless told otherwise, from left to right,
// 12 layers on it, 12 heads in each layer from top to bottom. Attention adds first, then the MLP reads and adds.
import { Arrow, Box, DEEP_BLUE, Fig, MUTED, Plus, T, TONES } from '../deep-learning/transformer/kit';

const LINE = '#94A3B8';
const MARK = '#64748B';

/** Attention each of the 144 heads gives, from the last "Oliver", to the two "Window" together. Rows are layers. Measured on GPT-2 small. */
export const WINDOW_ATT: ReadonlyArray<ReadonlyArray<number>> = [
  [0.09, 0.00, 0.06, 0.00, 0.02, 0.00, 0.15, 0.08, 0.05, 0.26, 0.03, 0.12],
  [0.14, 0.05, 0.10, 0.06, 0.10, 0.05, 0.03, 0.13, 0.06, 0.05, 0.12, 0.00],
  [0.01, 0.06, 0.01, 0.03, 0.01, 0.01, 0.02, 0.10, 0.01, 0.06, 0.09, 0.04],
  [0.00, 0.01, 0.01, 0.00, 0.10, 0.07, 0.01, 0.01, 0.00, 0.01, 0.05, 0.01],
  [0.00, 0.01, 0.04, 0.01, 0.05, 0.00, 0.05, 0.03, 0.07, 0.01, 0.01, 0.00],
  [0.23, 0.18, 0.07, 0.03, 0.01, 0.94, 0.00, 0.00, 0.54, 0.37, 0.14, 0.04],
  [0.05, 0.06, 0.04, 0.04, 0.02, 0.05, 0.04, 0.02, 0.01, 0.93, 0.12, 0.00],
  [0.00, 0.44, 0.46, 0.05, 0.01, 0.01, 0.16, 0.04, 0.00, 0.12, 0.96, 0.24],
  [0.02, 0.05, 0.02, 0.01, 0.00, 0.01, 0.21, 0.03, 0.07, 0.03, 0.08, 0.04],
  [0.35, 0.05, 0.07, 0.01, 0.00, 0.03, 0.34, 0.03, 0.04, 0.20, 0.00, 0.07],
  [0.77, 0.78, 0.28, 0.71, 0.05, 0.00, 0.58, 0.37, 0.04, 0.00, 0.33, 0.65],
  [0.06, 0.23, 0.20, 0.05, 0.11, 0.27, 0.53, 0.18, 0.10, 0.50, 0.54, 0.16],
];

/** Height of the residual stream inside the map, and the height of the whole map. */
export const STREAM_Y = 208;
export const MAP_H = 292;
/** Left edge of layer `l`. The heads add at `addX`, the MLP adds at `mlpX`. */
export const layerX = (l: number) => 188 + l * 54;
export const addX = (l: number) => layerX(l) + 23;
export const mlpX = (l: number) => layerX(l) + 46;
/** Top of the cell of head `h`, 10 high and 28 wide. */
export const headY = (h: number) => 16 + h * 13;

const Join = ({ x }: { x: number }) => (
  <g>
    <circle cx={x} cy={STREAM_Y} r={6.5} fill="#FFFFFF" stroke={MARK} strokeWidth={1.5} />
    <path d={`M ${x - 3.4} ${STREAM_Y} h 6.8 M ${x} ${STREAM_Y - 3.4} v 6.8`} stroke={MARK} strokeWidth={1.6} />
  </g>
);

type Mode = 'path' | 'layers' | 'heads';
/**
 * `path` keeps each layer closed on the stream, `layers` lifts the closed layers off it so their reading and adding shows, `heads` opens them.
 * `shade` darkens the heads that look at "Window", `pick` rings head 7.10, `only` fades every other layer,
 * `word` names the word whose stream this is.
 */
export function StreamMap({ mode = 'heads', lit, shade, pick, only, word = 'Oliver' }: { mode?: Mode; lit?: boolean; shade?: boolean; pick?: boolean; only?: readonly number[]; word?: string }) {
  return (
    <g>
      <path d={`M 74 ${STREAM_Y} H 842`} stroke={lit ? DEEP_BLUE : LINE} strokeWidth={lit ? 7 : 5} />
      <Box x={4} y={STREAM_Y - 20} w={72} h={40} rx={10} t={word} tone="gray" size={word.length > 6 ? 14 : 15} />
      <Box x={88} y={STREAM_Y - 20} w={88} h={40} rx={10} t="embedding" size={13} />
      <Box x={840} y={STREAM_Y - 20} w={58} h={40} rx={10} t="output" size={13} tone="gray" />
      {WINDOW_ATT.map((row, l) => {
        const x = layerX(l);
        if (mode === 'path') return <Box key={l} x={x + 4} y={STREAM_Y - 34} w={44} h={68} rx={10} t={String(l)} size={15} />;
        return (
          <g key={l} opacity={only && !only.includes(l) ? 0.3 : 1}>
            {mode === 'layers' ? (
              <g>
                <Box x={x + 2} y={104} w={46} h={56} rx={10} t={String(l)} size={15} />
                <Arrow pts={[[x + 11, STREAM_Y - 3], [x + 11, 163]]} color={LINE} width={2} />
                <Arrow pts={[[x + 38, 161], [x + 38, STREAM_Y - 7]]} color={MARK} width={2} />
                <Join x={x + 38} />
              </g>
            ) : (
              <g>
                {row.map((v, h) => {
                  const on = pick && l === 7 && h === 10;
                  return <rect key={h} x={x} y={headY(h)} width={28} height={10} rx={3} fill={shade ? '#3E6B43' : on ? DEEP_BLUE : TONES.green.stroke} opacity={shade ? 0.08 + v * 0.92 : on ? 1 : 0.42} />;
                })}
                {pick && l === 7 && <rect x={x - 3} y={headY(10) - 3} width={34} height={16} rx={5} fill="none" stroke={DEEP_BLUE} strokeWidth={2.4} />}
                <Arrow pts={[[x + 6, STREAM_Y - 3], [x + 6, 175]]} color={LINE} width={1.8} />
                <Arrow pts={[[x + 23, 174], [x + 23, STREAM_Y - 7]]} color={MARK} width={1.8} />
                <Join x={x + 23} />
                <Arrow pts={[[x + 34, STREAM_Y + 3], [x + 34, 238]]} color={LINE} width={1.8} />
                <rect x={x + 29} y={240} width={22} height={22} rx={5} fill={TONES.orange.fill} stroke={TONES.orange.stroke} strokeWidth={1.4} />
                <Arrow pts={[[x + 46, 239], [x + 46, STREAM_Y + 7]]} color={MARK} width={1.8} />
                <Join x={x + 46} />
              </g>
            )}
            {mode === 'heads' && <T x={x + 25} y={284} size={13} weight={600} color={MUTED}>{String(l)}</T>}
          </g>
        );
      })}
      {mode === 'heads' && (
        <g>
          <T x={176} y={88} anchor="end" size={15} weight={800} color={TONES.green.text}>Attention</T>
          <T x={176} y={107} anchor="end" size={13.5} color={MUTED}>12 head mỗi lớp</T>
          <T x={176} y={256} anchor="end" size={15} weight={800} color={TONES.orange.text}>MLP</T>
          <T x={176} y={284} anchor="end" size={13} color={MUTED}>lớp</T>
        </g>
      )}
      {mode === 'layers' && <T x={176} y={138} anchor="end" size={14} color={MUTED}>lớp</T>}
      {mode === 'path' && <T x={510} y={STREAM_Y + 58} size={14} color={MUTED}>12 lớp, đánh số từ 0 đến 11</T>}
    </g>
  );
}

const SUM_PARTS = [[96, 104, 'embedding'], [240, 134, '143 head khác'], [414, 126, 'head 7.10'], [580, 90, '12 MLP'], [710, 90, 'output']] as const;
/** The output written as a sum under the map, with a wedge from the cell of head 7.10 to its part. `values` go below the names, in the same order. */
export const OutputSum = ({ values = ['', '', '?', '', ''] }: { values?: readonly string[] }) => {
  const y = MAP_H + 10;
  const [cellX, cellY] = [layerX(7), headY(10)];
  const [headX, headW] = SUM_PARTS[2];
  return (
    <g>
      <path d={`M ${cellX - 3} ${cellY + 13} L ${headX} ${y} H ${headX + headW} L ${cellX + 31} ${cellY + 13} Z`} fill={DEEP_BLUE} opacity={0.12} />
      {SUM_PARTS.map(([x, w, t], i) => {
        const [lit, value] = [i === 2, values[i]];
        const h = value ? 60 : 44;
        return (
          <g key={t}>
            {i > 0 && <T x={(SUM_PARTS[i - 1][0] + SUM_PARTS[i - 1][1] + x) / 2} y={y + 37} size={22} color={MUTED}>{i === SUM_PARTS.length - 1 ? '=' : '+'}</T>}
            <rect x={x} y={y + 30 - h / 2} width={w} height={h} rx={12} fill={i === 4 ? TONES.gray.fill : '#FFFFFF'} stroke={lit ? DEEP_BLUE : i === 4 ? TONES.gray.stroke : '#CBD5E1'} strokeWidth={lit ? 2.4 : 1.8} />
            <T x={x + w / 2} y={value ? y + 23 : y + 35} size={15} weight={lit ? 800 : 600} color={lit ? DEEP_BLUE : undefined}>{t}</T>
            {value && <T x={x + w / 2} y={y + 48} size={lit ? 21 : 18} weight={800} color={lit ? DEEP_BLUE : MUTED}>{value}</T>}
          </g>
        );
      })}
    </g>
  );
};

/** One layer of the map, enlarged. `heads` opens the Attention block into its 12 heads. */
export const LayerZoomFig = ({ heads }: { heads?: boolean }) => (
  <Fig h={404} label={heads ? 'Mở khối Attention của một lớp ra 12 head xếp chồng. Cả 12 head đọc residual stream, 12 kết quả được cộng trở lại, rồi tới MLP' : 'Một lớp gồm khối Attention đọc residual stream rồi cộng trở lại, sau đó khối MLP đọc rồi cộng trở lại'}>
    <Arrow pts={[[40, 306], [872, 306]]} color={LINE} width={5} />
    <T x={44} y={334} anchor="start" size={14} color={MUTED}>residual stream</T>
    {heads ? (
      <g>
        <rect x={216} y={2} width={236} height={258} rx={14} fill={TONES.green.fill} stroke={TONES.green.stroke} strokeWidth={1.8} />
        {Array.from({ length: 12 }, (_, h) => <Box key={h} x={226} y={9 + h * 20.6} w={216} h={18} rx={5} t={`Head ${h}`} size={12.5} />)}
      </g>
    ) : <Box x={216} y={2} w={236} h={258} t="Attention" tone="green" size={20} />}
    <Arrow pts={[[256, 303], [256, 264]]} color={LINE} width={2.6} />
    <T x={244} y={288} anchor="end" size={14} color={MUTED}>{heads ? '12 head cùng đọc' : 'đọc'}</T>
    <Arrow pts={[[412, 262], [412, 292]]} color={MARK} width={2.6} />
    <Plus x={412} y={306} />
    <T x={428} y={288} anchor="start" size={14} color={MUTED}>{heads ? 'cộng cả 12 kết quả' : 'cộng vào'}</T>
    <Arrow pts={[[600, 309], [600, 342]]} color={LINE} width={2.6} />
    <T x={588} y={332} anchor="end" size={14} color={MUTED}>đọc</T>
    <Box x={570} y={346} w={180} h={50} t="MLP" tone="orange" size={18} />
    <Arrow pts={[[720, 344], [720, 320]]} color={MARK} width={2.6} />
    <Plus x={720} y={306} />
    <T x={738} y={336} anchor="start" size={14} color={MUTED}>cộng vào</T>
  </Fig>
);
