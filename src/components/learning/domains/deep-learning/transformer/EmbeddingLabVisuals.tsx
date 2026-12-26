// Code Lab on the embedding space. The plotted numbers are the output of its code pages.
import results from './embeddingLab.json';
import { B, Box, DEEP_BLUE, Down, Fig, slide, T, type ToneName, TONES } from './kit';
import { LabSplit } from './LabVisuals';

const { words: WORDS, untrained: UNTRAINED, pretrained: PRETRAINED } = results;
const GROUP_TONES: readonly ToneName[] = ['green', 'violet', 'sky', 'orange'];
const GROUP_NAMES = ['Đại từ', 'Người ở trường', 'Thứ trong tuần', 'Màu sắc'];
const groupOf = (i: number) => Math.floor(i / 3);

/** The four groups by name, in the colours every later figure keeps. */
const Groups = () => (
  <Fig w={640} h={214} max="max-w-2xl" label={`Bốn nhóm nghĩa: ${GROUP_NAMES.map((name, g) => `${name} gồm ${WORDS.slice(g * 3, g * 3 + 3).join(', ')}`).join('. ')}`}>
    {GROUP_NAMES.map((name, g) => (
      <g key={name}>
        <T x={170} y={34 + g * 52} size={16} anchor="end" color={TONES[GROUP_TONES[g]].text}>{name}</T>
        {[0, 1, 2].map((j) => <Box key={j} x={194 + j * 140} y={8 + g * 52} w={128} h={42} t={WORDS[g * 3 + j]} tone={GROUP_TONES[g]} size={16} />)}
      </g>
    ))}
  </Fig>
);

/** Names the colours under a figure, centred on x. */
const Legend = ({ x, y }: { x: number; y: number }) => (
  <g>
    {GROUP_NAMES.map((name, g) => (
      <g key={name}>
        <circle cx={x - 262 + [0, 102, 258, 412][g]} cy={y - 5} r="6" fill={TONES[GROUP_TONES[g]].stroke} />
        <T x={x - 250 + [0, 102, 258, 412][g]} y={y} size={14.5} anchor="start" color={TONES[GROUP_TONES[g]].text}>{name}</T>
      </g>
    ))}
  </g>
);

/** Twelve words in, two tables that turn them into vectors, one plot each. */
function LabFigure() {
  const branches = [
    { x: 4, t: 'Embedding tự tạo', sub: 'chưa huấn luyện', shape: '[12, 3]' },
    { x: 236, t: 'Embedding BERT', sub: 'đã huấn luyện', shape: '[12, 768]' },
  ];
  return (
    <Fig w={460} h={392} max="max-w-lg" label="Mười hai từ tiếng Anh đi qua hai bảng embedding, một bảng chưa huấn luyện và một bảng pretrained, cho ra hai bộ vector">
      <T x={230} y={14}>Input</T>
      {WORDS.map((w, i) => (
        <Box key={w} x={65 + (i % 3) * 112} y={24 + groupOf(i) * 41} w={106} h={34} rx={11} t={w} tone={GROUP_TONES[groupOf(i)]} size={14.5} />
      ))}
      {branches.map(({ x, t, sub, shape }) => (
        <g key={t}>
          <Down x={x + 110} y1={186} y2={214} />
          <Box x={x} y={218} w={220} h={60} t={t} sub={sub} tone="pink" strong />
          <Down x={x + 110} y1={283} y2={311} />
          <Box x={x + 40} y={315} w={140} h={38} t={shape} />
        </g>
      ))}
      <T x={230} y={384}>Output là 12 vector</T>
    </Fig>
  );
}

/** Label position next to a point: dx, dy and side. Only the crowded words need one. */
type Offset = readonly [number, number, 'start' | 'end'];
const PRETRAINED_LABELS: Record<string, Offset> = {
  i: [-12, 5, 'end'], you: [12, 16, 'start'], he: [12, -5, 'start'],
  student: [-12, 0, 'end'], teacher: [12, -4, 'start'], professor: [-12, 14, 'end'],
  monday: [-12, 14, 'end'], tuesday: [0, -14, 'end'], thursday: [-12, -2, 'end'],
  red: [-12, -2, 'end'], blue: [12, 14, 'start'], green: [12, -2, 'start'],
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
    <Fig w={680} h={366} max="max-w-2xl" label={`Vị trí của 12 từ sau PCA: ${WORDS.map((w, i) => `${w} ${row.points[i].join(' ')}`).join(', ')}`}>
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
      <Legend x={340} y={360} />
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
  <Fig h={376} max="max-w-4xl" label="Cosine giữa mọi cặp từ. Bảng chưa huấn luyện đậm nhạt lộn xộn, bảng pretrained chỉ đậm bên trong bốn nhóm nghĩa">
    <Heatmap x={110} title="Chưa huấn luyện" row={UNTRAINED} />
    <Heatmap x={560} title="Pretrained" row={PRETRAINED} />
    <Legend x={450} y={366} />
  </Fig>
);

export const EMBEDDING_LAB_SLIDES = {
  'lab-embedding': slide(<>Đưa cùng 12 từ qua hai bảng <B>Embedding</B>, một bảng chưa huấn luyện và một bảng pretrained, rồi xem các từ nằm ở đâu.</>, (
    <LabSplit rows={{
      keep: '12 từ tiếng Anh thuộc 4 nhóm nghĩa, gồm đại từ, người ở trường, thứ trong tuần và màu sắc',
      change: 'Bảng embedding tự tạo có 3 chiều, bảng của BERT có 768 chiều',
      metric: 'Vị trí sau PCA, và cosine giữa các từ',
      see: [
        'Chưa huấn luyện thì các từ cùng nhóm nằm rải rác',
        'Pretrained thì ba từ cùng nhóm nằm sát nhau, như "red", "blue" và "green"',
        'Tăng số chiều mà không huấn luyện thì các từ vẫn rải rác',
      ],
    }}>
      <LabFigure />
    </LabSplit>
  )),
  'el-groups': () => <Groups />,
  'el-untrained-plot': () => <Plot row={UNTRAINED} />,
  'el-pretrained-plot': () => <Plot row={PRETRAINED} labels={PRETRAINED_LABELS} />,
  'el-cosine': () => <Heatmaps />,
};
