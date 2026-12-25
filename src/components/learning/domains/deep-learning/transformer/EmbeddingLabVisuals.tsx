// Code Lab on the embedding space. Every number comes from labs/transformer/embedding.py.
import results from '../../../../../../labs/transformer/results/embedding.json';
import { B, Box, DEEP_BLUE, Down, Fig, MUTED, slide, T, type ToneName, TONES } from './kit';
import { LabTable } from './LabVisuals';

const WORDS = results.setup.words;
const [UNTRAINED, PRETRAINED] = results.rows;
const GROUP_TONES: readonly ToneName[] = ['green', 'violet', 'sky', 'orange'];
const groupOf = (i: number) => Math.floor(i / 3);

/** Twelve words in, two tables that turn them into vectors, one plot each. */
function LabFigure() {
  const branches = [
    { x: 40, t: 'Embedding tự tạo', sub: 'chưa huấn luyện', shape: '[12, 3]' },
    { x: 470, t: 'Embedding của CamemBERT', sub: 'đã huấn luyện', shape: '[12, 768]' },
  ];
  return (
    <Fig h={292} label="Mười hai từ tiếng Pháp đi qua hai bảng embedding, một bảng chưa huấn luyện và một bảng pretrained, cho ra hai bộ vector">
      {WORDS.map((w, i) => (
        <Box key={w} x={8 + i * 70 + groupOf(i) * 16} y={26} w={66} h={36} rx={9} t={w} tone={GROUP_TONES[groupOf(i)]} size={w.length > 8 ? 11.5 : 14} />
      ))}
      <T x={450} y={14} size={14} color={MUTED}>Input là 12 từ, 4 nhóm nghĩa</T>
      {branches.map(({ x, t, sub, shape }) => (
        <g key={t}>
          <Down x={x + 195} y1={70} y2={104} />
          <Box x={x} y={108} w={390} h={66} t={t} sub={sub} tone="pink" size={17} strong />
          <Down x={x + 195} y1={180} y2={214} />
          <Box x={x + 95} y={218} w={200} h={40} t={shape} size={16} />
        </g>
      ))}
      <T x={450} y={284} size={14} color={MUTED}>Output là 12 vector</T>
    </Fig>
  );
}

/** Label position next to a point: dx, dy and side. Only the crowded words need one. */
type Offset = readonly [number, number, 'start' | 'end'];
const PRETRAINED_LABELS: Record<string, Offset> = {
  je: [-12, 5, 'end'], tu: [12, 16, 'start'], il: [12, -5, 'start'],
  lundi: [-12, 20, 'end'], mardi: [-14, 3, 'end'], jeudi: [12, 0, 'start'],
  rouge: [-12, -2, 'end'], bleu: [12, 14, 'start'], vert: [12, 0, 'start'],
};

/** The plot drawn by the notebook: PCA down to two numbers, one colour per group. */
function Plot({ row, labels = {} }: { row: typeof UNTRAINED; labels?: Record<string, Offset> }) {
  const xs = row.points.map((p) => p[0]);
  const ys = row.points.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const k = Math.min(520 / (x1 - x0), 250 / (y1 - y0));
  const px = (v: number) => 340 + (v - (x0 + x1) / 2) * k;
  const py = (v: number) => 170 - (v - (y0 + y1) / 2) * k;
  return (
    <Fig w={680} h={340} max="max-w-2xl" label={`Vị trí của 12 từ sau PCA: ${WORDS.map((w, i) => `${w} ${row.points[i].join(' ')}`).join(', ')}`}>
      <rect x="8" y="8" width="664" height="324" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />
      {row.points.map(([x, y], i) => {
        const c = TONES[GROUP_TONES[groupOf(i)]];
        const [dx, dy, anchor] = labels[WORDS[i]] ?? [12, 5, 'start'];
        return (
          <g key={WORDS[i]}>
            <circle cx={px(x)} cy={py(y)} r="6.5" fill={c.stroke} />
            <T x={px(x) + dx} y={py(y) + dy} size={15} anchor={anchor} color={c.text}>{WORDS[i]}</T>
          </g>
        );
      })}
    </Fig>
  );
}

const CELL = 25;
/** Cosine of every pair. Darker means closer, negative values stay white. */
function Heatmap({ x, title, row }: { x: number; title: string; row: typeof UNTRAINED }) {
  return (
    <g>
      <T x={x + CELL * 6} y={18} size={16}>{title}</T>
      {row.cosine.map((line, i) => (
        <g key={WORDS[i]}>
          <T x={x - 8} y={34 + i * CELL + 17} size={13} anchor="end" color={TONES[GROUP_TONES[groupOf(i)]].text}>{WORDS[i]}</T>
          {line.map((v, j) => <rect key={WORDS[j]} x={x + j * CELL} y={34 + i * CELL} width={CELL - 1.5} height={CELL - 1.5} rx="3" fill={DEEP_BLUE} fillOpacity={Math.max(0.03, v)} />)}
        </g>
      ))}
      {[0, 1, 2, 3].map((g) => <rect key={g} x={x + g * 3 * CELL - 1.5} y={32.5 + g * 3 * CELL} width={3 * CELL + 1.5} height={3 * CELL + 1.5} rx="5" fill="none" stroke={TONES[GROUP_TONES[g]].stroke} strokeWidth="2.6" />)}
    </g>
  );
}

const Heatmaps = () => (
  <Fig h={344} max="max-w-4xl" label="Cosine giữa mọi cặp từ. Bảng chưa huấn luyện đậm nhạt lộn xộn, bảng pretrained chỉ đậm bên trong bốn nhóm nghĩa">
    <Heatmap x={110} title="Chưa huấn luyện" row={UNTRAINED} />
    <Heatmap x={560} title="Pretrained" row={PRETRAINED} />
  </Fig>
);

export const EMBEDDING_LAB_SLIDES = {
  'lab-embedding': slide(<>Đưa cùng 12 từ qua hai bảng <B>Embedding</B>, một bảng chưa huấn luyện và một bảng pretrained, rồi xem các từ nằm ở đâu.</>, (
    <div className="space-y-6">
      <LabFigure />
      <LabTable rows={{
        keep: '12 từ tiếng Pháp, chia 4 nhóm nghĩa',
        change: 'Bảng embedding tự tạo có 3 chiều, bảng của CamemBERT có 768 chiều',
        metric: 'Vị trí sau PCA, và cosine giữa các từ',
        see: [
          'Chưa huấn luyện thì các từ cùng nhóm nằm rải rác',
          'Pretrained thì mỗi nhóm nghĩa tụ lại một chỗ',
          'Tăng số chiều mà không huấn luyện thì các từ vẫn rải rác',
        ],
      }} />
    </div>
  )),
  'el-untrained-plot': () => <Plot row={UNTRAINED} />,
  'el-pretrained-plot': () => <Plot row={PRETRAINED} labels={PRETRAINED_LABELS} />,
  'el-cosine': () => <Heatmaps />,
};
