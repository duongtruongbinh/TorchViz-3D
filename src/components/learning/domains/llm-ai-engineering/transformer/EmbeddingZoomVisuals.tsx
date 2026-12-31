// Slides that keep the Encoder half of the architecture map on the left and open up one block on the right.
import { type Part, MapBody } from './ArchitectureMap';
import { LinearActivationBox } from './EmbeddingVisuals';
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Fig, MUTED, Plus, slide, T, type ToneName, TONES } from './kit';
import { ENC_E, ENC_EMB, FR_VOCAB, FR_WORDS, showRows } from './transformerNumbers';

const LINE = '#64748B';
const DIM = 0.3;
/** Middle of the panel on the right. */
const MID = 645;
const PINK = TONES.pink;
/** This lesson keeps the first three numbers of each vector, so the whole network fits on a slide. */
const D = 3;
const VECTORS = showRows(ENC_EMB, 1).map((v) => v.slice(0, D));
const VEC_TEXT = VECTORS.map((v) => v.join(', '));
const idOf = (word: string) => (FR_VOCAB as readonly string[]).indexOf(word);

const up = (x: number, y1: number, y2: number, op?: number) => <Arrow pts={[[x, y1], [x, y2]]} color={LINE} op={op} />;

/** `at` picks the lit block and where the magnifier leaves the map: right edge, top and bottom in figure units. */
const SOURCES = {
  embedding: { on: ['enc-emb'], at: [337, 330, 364], to: [20, 404], color: PINK.stroke },
  position: { on: ['enc-pe'], at: [241, 292, 304], to: [250, 346], color: DEEP_BLUE },
} satisfies Record<string, { on: readonly Part[]; at: readonly number[]; to: readonly number[]; color: string }>;

/** `wide` shrinks the map to make room for a table to the right of the panel, `split` also narrows the panel for a plot there.
 *  Children keep the same coordinates: the panel always starts at x = 400. */
const LAYOUTS = {
  full: { w: 900, map: 1, top: 0, shift: 0, panel: 490 },
  wide: { w: 1000, map: 0.79, top: 76, shift: -84, panel: 490 },
  split: { w: 1020, map: 0.7, top: 114, shift: -122, panel: 290 },
};

function ZoomFig({ from = 'embedding', layout = 'full', label, children }: { from?: keyof typeof SOURCES; layout?: keyof typeof LAYOUTS; label: string; children: React.ReactNode }) {
  const { on, at: [x, y1, y2], to: [t1, t2], color } = SOURCES[from];
  const { w, map, top, shift, panel } = LAYOUTS[layout];
  return (
    <Fig w={w} h={424} label={`Bên trái là nửa Encoder của kiến trúc. Bên phải phóng to khối đang học. ${label}`}>
      <g transform={`translate(0 ${top}) scale(${map})`}>
        <svg x="0" y="4" width="380" height="416" viewBox="14 274 378 403">
          <title>Nửa Encoder của kiến trúc</title>
          <MapBody on={on} />
        </svg>
      </g>
      <g transform={`translate(${shift} 0)`}>
        <path d={`M ${x * map - shift} ${top + y1 * map} L 400 ${t1} V ${t2} L ${x * map - shift} ${top + y2 * map} z`} fill={color} opacity="0.12" />
        <rect x="400" y="20" width={panel} height="384" rx="18" fill="#FFFFFF" stroke={color} strokeWidth="2" />
        {children}
      </g>
    </Fig>
  );
}

/** Three tokens in, one block, three vectors out. `name` renames the block and fades what goes in and out. */
function InOut({ name }: { name?: string }) {
  const io = name ? DIM : 1;
  const x = (i: number) => 509 + i * 136;
  return (
    <ZoomFig label="Ba token Je, suis, étudiant đi vào và ba vector đi ra">
      <T x={MID} y={56} size={16} op={io}>Output</T>
      <Box x={449} y={182} w={392} h={60} t={name ?? 'Input Embedding'} tone="pink" size={19} strong />
      {FR_WORDS.map((t, i) => (
        <g key={t} opacity={io}>
          <Box x={x(i) - 60} y={74} w={120} h={48} t={VEC_TEXT[i]} size={13.5} />
          {up(x(i), 178, 128)}
          {up(x(i), 298, 248)}
          <Box x={x(i) - 60} y={302} w={120} h={48} t={t} tone="green" size={17} />
        </g>
      ))}
      <T x={MID} y={382} size={16} op={io}>Input</T>
    </ZoomFig>
  );
}

const NET_INPUTS = [...FR_WORDS, '<EOS>'];
const netX = (i: number) => 498 + i * 98;
const NET_OUTS = [[535, 0], [645, 1], [755, 2]] as const;

/** The small network: one neuron per vocabulary entry below, one per number of the vector above.
 *  `ids` numbers the input neurons and fades the rest, `active` switches on a single one and writes its weights on the edges. */
function Net({ active, ids }: { active?: number; ids?: boolean }) {
  const one = active !== undefined;
  const hot = (i: number) => !one || active === i;
  const lines = NET_INPUTS.flatMap((t, i) => NET_OUTS.map(([o]) => ({ key: `${t}${o}`, i, o }))).sort((a, b) => Number(hot(a.i)) - Number(hot(b.i)));
  return (
    <g>
      <Box x={449} y={128} w={392} h={172} tone="pink" strong />
      <g opacity={ids ? DIM : 1}>
        {lines.map(({ key, i, o }) => (
          <path key={key} d={`M ${netX(i)} 246 L ${o} 162`} stroke={one && hot(i) ? PINK.text : PINK.stroke} strokeWidth={one && hot(i) ? 3 : 1.8} opacity={hot(i) ? 1 : DIM} />
        ))}
        {NET_OUTS.map(([o]) => <circle key={o} cx={o} cy="160" r="14" fill="#FFFFFF" stroke={PINK.text} strokeWidth="2.2" />)}
        {one && NET_OUTS.map(([o, k]) => {
          const at = Math.abs(o - netX(active)) < 60 ? 0.45 : 0.6; // steep edges sit close together
          const x = netX(active) + (o - netX(active)) * at;
          const y = 246 - 84 * at;
          return (
            <g key={o}>
              <rect x={x - 20} y={y - 11} width="40" height="22" rx="7" fill="#FFFFFF" stroke={PINK.text} strokeWidth="1.6" />
              <T x={x} y={y + 5} size={13.5} weight={800} color={PINK.text}>{VECTORS[active][k]}</T>
            </g>
          );
        })}
      </g>
      {NET_INPUTS.map((t, i) => (
        <g key={t} opacity={hot(i) ? 1 : DIM}>
          <circle cx={netX(i)} cy="246" r={ids ? 17 : 14} fill={PINK.text} />
          {(one || ids) && <T x={netX(i)} y={ids ? 252 : 251} size={ids ? 17 : 14} weight={800} color="#FFFFFF">{idOf(t)}</T>}
          <T x={netX(i)} y={284} size={15} weight={800} color={PINK.text}>{t}</T>
        </g>
      ))}
    </g>
  );
}

/** The vocabulary as a table of ID and token. The IDs look like the neurons they number.
 *  `active` keeps one ID lit, `input` adds the number each neuron receives. */
function VocabTable({ active, input }: { active?: number; input?: boolean }) {
  const tx = input ? 965 : 988;
  return (
    <g transform="translate(34 0)">
      <T x={958} y={64} size={16}>Từ vựng</T>
      <T x={904} y={98} size={14.5} weight={800} color={PINK.text}>ID</T>
      <T x={tx} y={98} size={14.5} color={MUTED}>token</T>
      {input && <T x={1022} y={98} size={14.5} weight={800} color={DEEP_BLUE}>input</T>}
      {FR_VOCAB.map((t, id) => (
        <g key={t} opacity={active === undefined || active === id ? 1 : DIM}>
          <rect x="872" y={112 + id * 50} width="172" height="43" rx="9" fill={active === id ? PINK.fill : '#FFFFFF'} stroke={active === id ? PINK.stroke : '#CBD5E1'} strokeWidth={active === id ? 2.8 : 1.6} />
          <circle cx="904" cy={133.5 + id * 50} r="15" fill={PINK.text} />
          <T x={904} y={139.5 + id * 50} size={16} weight={800} color="#FFFFFF">{id}</T>
          <T x={tx} y={139 + id * 50} size={input ? 15 : 16}>{t}</T>
          {input && <T x={1022} y={139.5 + id * 50} size={17} weight={800} color={DEEP_BLUE}>{active === id ? 1 : 0}</T>}
        </g>
      ))}
    </g>
  );
}

/** The network inside the zoom panel. Outputs stay unknown, the numbers to read are the weights on the edges. */
function Network({ active, ids }: { active?: number; ids?: boolean }) {
  const one = active !== undefined;
  const label = one ? `Chỉ neuron của ${NET_INPUTS[active]} được bật, weight trên các cạnh của nó là vector của ${NET_INPUTS[active]}` : ids ? 'Mỗi token đi vào một neuron, số trên neuron là Token ID. Bảng từ vựng ghi 0 étudiant, 1 Je, 2 suis, 3 EOS' : 'Mạng neural nhỏ có một neuron đầu vào cho mỗi từ trong từ vựng';
  return (
    <ZoomFig layout={ids || one ? 'wide' : 'full'} label={label}>
      <T x={MID} y={46} size={16} op={one ? 1 : DIM}>Output</T>
      <Net active={active} ids={ids} />
      {(ids || one) && <VocabTable active={one ? idOf(NET_INPUTS[active]) : undefined} />}
      {FR_WORDS.map((t, i) => {
        const vx = 509 + i * 136;
        const lit = one && active === i;
        return (
          <g key={t}>
            <g opacity={lit ? 1 : DIM}>
              <Box x={vx - 60} y={58} w={120} h={40} t="?, ?, ?" size={16} />
              {up(vx, 124, 104)}
            </g>
            <g opacity={lit || ids ? 1 : DIM}>
              {up(netX(i), 324, 306)}
              <Box x={netX(i) - 44} y={328} w={88} h={one ? 48 : 40} t={one ? `ID ${idOf(t)}` : t} sub={one ? t : undefined} tone={one ? 'pink' : 'green'} size={15.5} />
            </g>
          </g>
        );
      })}
      {!one && <T x={MID} y={391} size={16} op={ids ? 1 : DIM}>Input</T>}
    </ZoomFig>
  );
}

const E_ROWS = showRows(ENC_E, 1).map((v) => v.slice(0, D));
/** The network of the previous pages on the left, the table that stores its weights on the right. */
function NetAsMatrix() {
  const je = idOf(FR_WORDS[0]);
  const rowY = (id: number) => 78 + id * 58;
  const cellX = (k: number) => 690 + k * 74;
  return (
    <Fig w={900} h={316} label="Bên trái là mạng neural, bên phải là ma trận Embedding 4 hàng. Các weight trên cạnh của neuron Je là các số ở hàng index 1">
      <T x={208} y={84} size={17}>Mạng neural</T>
      <g transform="translate(-437 -24)"><Net active={0} /></g>
      <Arrow pts={[[418, 190], [468, 190]]} color={LINE} width={3} />
      <T x={683} y={20} size={17}>Ma trận Embedding</T>
      <T x={506} y={60} size={14.5} weight={800} color={PINK.text}>index</T>
      <T x={582} y={60} size={14.5} color={MUTED}>token</T>
      <T x={cellX(1)} y={60} size={14.5} color={MUTED}>weight trên các cạnh</T>
      {FR_VOCAB.map((t, id) => {
        const on = id === je;
        const y = rowY(id);
        return (
          <g key={t}>
            <rect x="478" y={y} width="410" height="50" rx="10" fill={on ? PINK.fill : '#FFFFFF'} stroke={on ? PINK.stroke : '#CBD5E1'} strokeWidth={on ? 2.8 : 1.6} />
            <circle cx="506" cy={y + 25} r="15" fill={PINK.text} opacity={on ? 1 : 0.45} />
            <T x={506} y={y + 31} size={16} weight={800} color="#FFFFFF">{id}</T>
            <T x={582} y={y + 31} size={16} color={on ? PINK.text : DARK_INK}>{t}</T>
            {E_ROWS[id].map((v, k) => <T key={`${k}${v}`} x={cellX(k)} y={y + 31} size={16} weight={on ? 800 : 600} color={on ? PINK.text : DARK_INK}>{v}</T>)}
          </g>
        );
      })}
    </Fig>
  );
}

const weight = (i: number, k: number) => ENC_E[idOf(NET_INPUTS[i])][k];

/** The network once more, now with every step of the calculation: 1 and 0 come in, each output neuron adds up, Linear keeps the sum.
 *  `sum` looks at the first output neuron only, `one-hot` stops at the inputs. */
function Calc({ active, stage }: { active: number; stage: 'one-hot' | 'sum' | 'output' }) {
  const done = stage === 'output';
  const lit = (i: number, k: number) => (stage === 'sum' ? k === 0 : done && i === active);
  const edges = NET_INPUTS.flatMap((t, i) => NET_OUTS.map(([o, k]) => ({ key: `${t}${k}`, i, o, k }))).sort((a, b) => Number(lit(a.i, a.k)) - Number(lit(b.i, b.k)));
  return (
    <g>
      <T x={412} y={58} size={14.5} anchor="start" op={done ? 1 : DIM}>Output</T>
      <Box x={449} y={100} w={392} h={234} tone="pink" strong />
      {NET_OUTS.map(([o, k]) => (
          <g key={k} opacity={done ? 1 : DIM}>
            <Box x={o - 37} y={34} w={74} h={36} t={done ? VECTORS[active][k] : '?'} tone={done ? 'pink' : 'plain'} size={17} />
            {up(o, 103, 76)}
            <LinearActivationBox cx={o} cy={124} size={36} stroke={PINK.text} />
            {up(o, 172, 146)}
            {done && <T x={o + 9} y={164} size={14} weight={800} anchor="start" color={PINK.text}>{VECTORS[active][k]}</T>}
          </g>
      ))}
      {done && <T x={457} y={129} size={13.5} anchor="start" color={PINK.text}>Linear</T>}
      {edges.map(({ key, i, o, k }) => <path key={key} d={`M ${netX(i)} 290 L ${o} 190`} stroke={lit(i, k) ? PINK.text : PINK.stroke} strokeWidth={lit(i, k) ? 3 : 1.8} opacity={lit(i, k) ? 1 : DIM} />)}
      {NET_OUTS.map(([o, k]) => (
        <g key={k} opacity={done || (stage === 'sum' && k === 0) ? 1 : DIM}>
          <circle cx={o} cy="190" r="16" fill="#FFFFFF" stroke={PINK.text} strokeWidth="2.2" />
          <T x={o} y={196} size={17} weight={800} color={PINK.text}>Σ</T>
        </g>
      ))}
      {edges.filter(({ i, k }) => lit(i, k)).map(({ key, i, o, k }) => {
        const at = stage === 'sum' ? 0.36 : Math.abs(o - netX(i)) < 60 ? 0.42 : 0.58;
        const x = netX(i) + (o - netX(i)) * at;
        const y = 290 - 100 * at;
        return (
          <g key={key}>
            <rect x={x - 20} y={y - 11} width="40" height="22" rx="7" fill="#FFFFFF" stroke={PINK.text} strokeWidth="1.6" />
            <T x={x} y={y + 5} size={13.5} weight={800} color={PINK.text}>{minus(weight(i, k))}</T>
          </g>
        );
      })}
      {NET_INPUTS.map((t, i) => (
        <g key={t} opacity={i === active || stage !== 'output' ? 1 : DIM}>
          <circle cx={netX(i)} cy="290" r="14" fill={PINK.text} />
          <T x={netX(i)} y={295} size={14} weight={800} color="#FFFFFF">{idOf(t)}</T>
          <T x={netX(i)} y={323} size={15} weight={800} color={PINK.text}>{t}</T>
          {up(netX(i), 356, 340)}
          <Box x={netX(i) - 24} y={360} w={48} h={34} t={i === active ? '1' : '0'} tone="blue" size={18} strong={i === active} />
        </g>
      ))}
      <T x={412} y={382} size={14.5} anchor="start">Input</T>
    </g>
  );
}

function OneHot() {
  return (
    <ZoomFig layout="wide" label="Neuron Je nhận số 1, ba neuron còn lại nhận số 0">
      <Calc active={0} stage="one-hot" />
      <VocabTable active={idOf(FR_WORDS[0])} input />
    </ZoomFig>
  );
}

/** Outside the panel: the sum of the first output neuron, one line per edge. */
function WeightedSum() {
  const products = NET_INPUTS.map((t, i) => ({ t, x: i === 0 ? 1 : 0, w: weight(i, 0) }));
  const total = products.reduce((sum, { x, w }) => sum + x * w, 0);
  return (
    <ZoomFig layout="wide" label={`Neuron đầu ra thứ nhất cộng ${products.map(({ x, w }) => `${x} nhân ${minus(w)}`).join(', ')}, được ${minus(total)}`}>
      <Calc active={0} stage="sum" />
      <g transform="translate(34 0)">
        <T x={958} y={64} size={16}>Neuron đầu ra 1</T>
        <T x={904} y={98} size={14.5} weight={800} color={DEEP_BLUE}>input</T>
        <T x={992} y={98} size={14.5} weight={800} color={PINK.text}>weight</T>
        {products.map(({ t, x, w }, i) => (
          <g key={t} opacity={x ? 1 : 0.5}>
            <T x={904} y={134 + i * 38} size={17} weight={800} color={DEEP_BLUE}>{x}</T>
            <T x={944} y={134 + i * 38} size={17}>×</T>
            <T x={992} y={134 + i * 38} size={17} weight={800} color={PINK.text}>{minus(w)}</T>
            {i > 0 && <T x={876} y={134 + i * 38} size={17}>+</T>}
          </g>
        ))}
        <path d="M 872 268 H 1040" stroke={LINE} strokeWidth="2" />
        <T x={904} y={302} size={18} weight={800}>Σ</T>
        <T x={944} y={302} size={17}>=</T>
        <T x={992} y={302} size={19} weight={800} color={PINK.text}>{minus(total)}</T>
      </g>
    </ZoomFig>
  );
}

/** Outside the panel: the line y = x, where the three sums of "Je" come out unchanged. */
function LinearOutput() {
  const O = [946, 232] as const;
  const at = (v: number) => [O[0] + v * 72, O[1] - v * 72] as const;
  return (
    <ZoomFig layout="wide" label="Hàm Linear giữ nguyên ba tổng, output của Je là 0.2, −0.1, 1.2">
      <Calc active={0} stage="output" />
      <g transform="translate(34 0)">
        <T x={958} y={64} size={16}>Hàm Linear</T>
        <T x={958} y={90} size={14.5} color={MUTED}>output = tổng</T>
        <Arrow pts={[[876, O[1]], [1046, O[1]]]} color={LINE} width={2} />
        <Arrow pts={[[O[0], 292], [O[0], 116]]} color={LINE} width={2} />
        <path d={`M ${at(-0.75).join(' ')} L ${at(1.42).join(' ')}`} stroke={DARK_INK} strokeWidth="2.6" />
        <T x={1044} y={O[1] + 22} size={13.5} anchor="end" color={MUTED}>tổng</T>
        <T x={O[0] - 8} y={128} size={13.5} anchor="end" color={MUTED}>output</T>
        {ENC_EMB[0].slice(0, D).map((v) => (
          <g key={v}>
            <circle cx={at(v)[0]} cy={at(v)[1]} r="6" fill={PINK.text} />
            <T x={at(v)[0] + (v > 1 ? -11 : v < 0 ? -4 : 11)} y={at(v)[1] + (v > 1 ? 1 : v < 0 ? 24 : 4)} size={14} weight={800} anchor={v > 1 ? 'end' : 'start'} color={PINK.text}>{minus(v)}</T>
          </g>
        ))}
      </g>
    </ZoomFig>
  );
}

/** Outside the panel: the outputs found so far, one row per token. */
function SecondOutput() {
  const rows = [0, 2];
  return (
    <ZoomFig layout="wide" label="Với étudiant, output là −0.2, −0.9, 0.9, đúng bằng weight trên các cạnh của neuron étudiant">
      <Calc active={2} stage="output" />
      <g transform="translate(34 0)">
        <T x={958} y={124} size={16}>Vector tìm được</T>
        {rows.map((i, n) => (
          <g key={i}>
            <Box x={872} y={144 + n * 78} w={172} h={66} t={NET_INPUTS[i]} sub={VEC_TEXT[i]} tone={i === 2 ? 'pink' : 'plain'} size={16} strong={i === 2} />
          </g>
        ))}
      </g>
    </ZoomFig>
  );
}

/** Multiplying by 1 and 0 only copies a row, so the code reads that row directly. */
function Lookup() {
  const je = idOf(FR_WORDS[0]);
  const nx = (k: number) => 556 + k * 50;
  const cell = (x: number, y: number, t: string | number, on: boolean) => (
    <g key={x}>
      <rect x={x - 17} y={y - 18} width="34" height="36" rx="7" fill={on ? TONES.blue.fill : '#FFFFFF'} stroke={on ? DEEP_BLUE : '#CBD5E1'} strokeWidth={on ? 2.4 : 1.6} />
      <T x={x} y={y + 6} size={16} weight={800} color={on ? DEEP_BLUE : MUTED}>{t}</T>
    </g>
  );
  const card = (y: number, t: string) => (
    <g>
      <rect x="722" y={y} width="412" height="140" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />
      <T x={928} y={y + 32} size={16}>{t}</T>
      <T x={968} y={y + 90} size={19}>=</T>
      <Box x={992} y={y + 64} w={128} h={42} t={VEC_TEXT[0]} tone="pink" size={15} />
    </g>
  );
  return (
    <ZoomFig layout="split" label="Nhân vector 0 1 0 0 với ma trận E hay lấy thẳng hàng 1 của E đều ra vector của Je">
      <T x={545} y={52} size={16}>Ma trận Embedding E</T>
      <T x={432} y={98} size={13.5} weight={800} color={PINK.text}>index</T>
      <T x={492} y={98} size={13.5} color={MUTED}>token</T>
      {FR_VOCAB.map((t, id) => {
        const on = id === je;
        const y = 112 + id * 58;
        return (
          <g key={t}>
            <rect x="410" y={y} width="270" height="48" rx="10" fill={on ? PINK.fill : '#FFFFFF'} stroke={on ? PINK.stroke : '#CBD5E1'} strokeWidth={on ? 2.8 : 1.6} />
            <circle cx="432" cy={y + 24} r="14" fill={PINK.text} opacity={on ? 1 : 0.45} />
            <T x={432} y={y + 29.5} size={15} weight={800} color="#FFFFFF">{id}</T>
            <T x={492} y={y + 30} size={15} color={on ? PINK.text : DARK_INK}>{t}</T>
            {E_ROWS[id].map((v, k) => <T key={`${k}${v}`} x={nx(k)} y={y + 30} size={15} weight={on ? 800 : 600} color={on ? PINK.text : DARK_INK}>{v}</T>)}
          </g>
        );
      })}
      {card(50, 'Nhân input với ma trận')}
      {FR_VOCAB.map((_, id) => cell(756 + id * 40, 134, id === je ? 1 : 0, id === je))}
      <T x={911} y={140} size={18}>×</T>
      <T x={938} y={141} size={19} weight={800}>E</T>
      {card(222, 'Lấy thẳng hàng có index 1')}
      <T x={834} y={313} size={21} weight={800} color={DEEP_BLUE}>E[1]</T>
    </ZoomFig>
  );
}

/** Rows of the embedding matrix of almanach/camembert-base ([32 005, 768]): Token ID, token, weights 1, 2, 3 and 768. */
const CAMEMBERT_ROWS: ReadonlyArray<readonly [string, string, readonly string[]]> = [
  ['50', 'je', ['0.033', '−0.012', '−0.004', '0.019']],
  ['146', 'suis', ['−0.032', '−0.171', '−0.015', '−0.136']],
  ['5\u00a0186', 'étudiant', ['−0.103', '0.054', '0.071', '−0.240']],
  ['32\u00a0004', '<mask>', ['0.014', '−0.027', '0.004', '−0.007']],
];

/** The same picture with a real vocabulary: one more token is one more neuron and one more row. */
function MoreRows() {
  const nx = (i: number) => 62 + i * 97;
  const outs = [98, 208, 318];
  const rowY = (i: number) => 78 + i * 70;
  const total = '32\u00a0005';
  return (
    <Fig w={900} h={352} label="CamemBERT có 32 005 token, nên mạng có 32 005 neuron đầu vào và ma trận có 32 005 hàng">
      <T x={208} y={84} size={17}>Mạng neural</T>
      <Box x={12} y={104} w={392} h={172} tone="pink" strong />
      {CAMEMBERT_ROWS.map(([id], i) => outs.map((o) => <path key={`${id}${o}`} d={`M ${nx(i)} 222 L ${o} 138`} stroke={PINK.stroke} strokeWidth="1.8" />))}
      {outs.map((o) => <circle key={o} cx={o} cy="136" r="14" fill="#FFFFFF" stroke={PINK.text} strokeWidth="2.2" />)}
      {CAMEMBERT_ROWS.map(([id, t], i) => (
        <g key={id}>
          <rect x={nx(i) - 32} y="208" width="64" height="28" rx="14" fill={PINK.text} />
          <T x={nx(i)} y={227} size={14} weight={800} color="#FFFFFF">{id}</T>
          <T x={nx(i)} y={260} size={15} weight={800} color={PINK.text}>{t}</T>
          {i > 0 && <T x={nx(i) - 48.5} y={226} size={18} color={PINK.text}>…</T>}
        </g>
      ))}
      <path d="M 24 286 V 296 H 392 V 286" fill="none" stroke={DEEP_BLUE} strokeWidth="2.2" />
      <T x={208} y={320} size={17} weight={800} color={DEEP_BLUE}>{total} neuron đầu vào</T>
      <Arrow pts={[[414, 190], [454, 190]]} color={LINE} width={3} />
      <T x={628} y={20} size={17}>Ma trận Embedding</T>
      <T x={504} y={60} size={14.5} weight={800} color={PINK.text}>index</T>
      <T x={582} y={60} size={14.5} color={MUTED}>token</T>
      <T x={708} y={60} size={14.5} color={MUTED}>3 weight đầu tiên</T>
      {CAMEMBERT_ROWS.map(([id, t, weights], i) => (
        <g key={id}>
          <rect x="464" y={rowY(i)} width="336" height="44" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />
          <rect x="472" y={rowY(i) + 8} width="64" height="28" rx="14" fill={PINK.text} />
          <T x={504} y={rowY(i) + 27} size={14} weight={800} color="#FFFFFF">{id}</T>
          <T x={582} y={rowY(i) + 28} size={15.5}>{t}</T>
          {weights.slice(0, 3).map((v, k) => <T key={`${k}${v}`} x={652 + k * 56} y={rowY(i) + 27} size={13.5} weight={600}>{v}</T>)}
          {i > 0 && <T x={632} y={rowY(i) - 8} size={18} color={MUTED}>⋮</T>}
        </g>
      ))}
      <path d="M 808 82 H 818 V 328 H 808" fill="none" stroke={DEEP_BLUE} strokeWidth="2.2" />
      <T x={860} y={202} size={17} weight={800} color={DEEP_BLUE}>{total}</T>
      <T x={860} y={224} size={17} weight={800} color={DEEP_BLUE}>hàng</T>
    </Fig>
  );
}

/** One output neuron is one column of the matrix, that is one dimension of every vector. */
function MoreColumns() {
  const nx = (i: number) => 62 + i * 97;
  const ox = [72, 154, 236, 346];
  const cx = [656, 712, 768, 856];
  const names = ['1', '2', '3', '768'];
  const rowY = (i: number) => 124 + i * 60;
  const column = (x: number, y: number, t: string) => (
    <g key={t}>
      <circle cx={x} cy={y} r="17" fill="#EAF1FB" stroke={DEEP_BLUE} strokeWidth="2.2" />
      <T x={x} y={y + 5} size={t.length > 1 ? 12.5 : 15} weight={800} color={DEEP_BLUE}>{t}</T>
    </g>
  );
  return (
    <Fig w={900} h={356} label="CamemBERT có 768 neuron đầu ra, nên ma trận có 768 cột và mỗi token là một vector 768 chiều">
      <T x={208} y={60} size={17}>Mạng neural</T>
      <T x={208} y={94} size={17} weight={800} color={DEEP_BLUE}>768 neuron đầu ra</T>
      <path d="M 50 116 V 106 H 368 V 116" fill="none" stroke={DEEP_BLUE} strokeWidth="2.2" />
      <Box x={12} y={126} w={392} h={172} tone="pink" strong />
      {CAMEMBERT_ROWS.map(([id], i) => ox.map((o) => <path key={`${id}${o}`} d={`M ${nx(i)} 231 L ${o} 162`} stroke={PINK.stroke} strokeWidth="1.8" opacity="0.6" />))}
      {ox.map((o, k) => column(o, 160, names[k]))}
      <T x={291} y={163} size={18} color={DEEP_BLUE}>…</T>
      {CAMEMBERT_ROWS.map(([id, t], i) => (
        <g key={id} opacity="0.55">
          <rect x={nx(i) - 32} y="232" width="64" height="28" rx="14" fill={PINK.text} />
          <T x={nx(i)} y={251} size={14} weight={800} color="#FFFFFF">{id}</T>
          <T x={nx(i)} y={284} size={15} weight={800} color={PINK.text}>{t}</T>
          {i > 0 && <T x={nx(i) - 48.5} y={250} size={18} color={PINK.text}>…</T>}
        </g>
      ))}
      <Arrow pts={[[414, 212], [454, 212]]} color={LINE} width={3} />
      <T x={546} y={42} size={17}>Ma trận Embedding</T>
      <T x={756} y={42} size={17} weight={800} color={DEEP_BLUE}>768 cột</T>
      <path d="M 636 66 V 56 H 876 V 66" fill="none" stroke={DEEP_BLUE} strokeWidth="2.2" />
      <T x={504} y={101} size={14.5} color={MUTED}>index</T>
      <T x={582} y={101} size={14.5} color={MUTED}>token</T>
      {cx.map((x, k) => column(x, 96, names[k]))}
      <T x={812} y={99} size={18} color={DEEP_BLUE}>…</T>
      {CAMEMBERT_ROWS.map(([id, t, weights], i) => (
        <g key={id}>
          <rect x="464" y={rowY(i)} width="424" height="42" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />
          <rect x="472" y={rowY(i) + 7} width="64" height="28" rx="14" fill={PINK.text} opacity="0.55" />
          <T x={504} y={rowY(i) + 26} size={14} weight={800} color="#FFFFFF">{id}</T>
          <T x={582} y={rowY(i) + 27} size={15.5}>{t}</T>
          {weights.map((v, k) => <T key={`${k}${v}`} x={cx[k]} y={rowY(i) + 26} size={13.5} weight={600}>{v}</T>)}
          <T x={812} y={rowY(i) + 24} size={16} color={MUTED}>…</T>
          {i > 0 && <T x={504} y={rowY(i) - 4} size={15} color={MUTED}>⋮</T>}
        </g>
      ))}
    </Fig>
  );
}

/** Without the block, the model would only see the Token ID of each word on a number line. */
function IdLine() {
  const x = (id: number) => 480 + id * 110;
  return (
    <ZoomFig label="Nếu bỏ khối Embedding, Je là số 1 và suis là số 2, nằm cạnh nhau trên trục số">
      <Arrow pts={[[446, 150], [858, 150]]} color={LINE} width={2} />
      <path d={`M ${x(1)} 92 V 80 H ${x(2)} V 92`} fill="none" stroke={TONES.red.stroke} strokeWidth="2.4" />
      <T x={(x(1) + x(2)) / 2} y={68} size={16} weight={800} color={TONES.red.text}>sát nhau</T>
      {FR_VOCAB.map((t, id) => {
        const near = id === 1 || id === 2;
        return (
          <g key={t}>
            <T x={x(id)} y={118} size={16} color={near ? DARK_INK : MUTED}>{t}</T>
            <circle cx={x(id)} cy="150" r="8" fill={near ? TONES.red.stroke : '#94A3B8'} />
            <T x={x(id)} y={184} size={17} weight={800} color={near ? TONES.red.text : MUTED}>{id}</T>
          </g>
        );
      })}
      <T x={MID} y={218} size={16}>Token ID</T>
      {up(MID, 298, 236)}
      {FR_WORDS.map((t, i) => <Box key={t} x={449 + i * 136} y={302} w={120} h={48} t={t} tone="green" size={17} />)}
      <T x={MID} y={382} size={16}>Input</T>
    </ZoomFig>
  );
}

type Spot = readonly [string, ...number[]];
/** Illustrative vectors of three pairs of close words. After training, Je, suis and étudiant keep their numbers of the lesson. */
const PAIRS: ReadonlyArray<{ tone: ToneName; before: readonly Spot[]; after: readonly Spot[] }> = [
  { tone: 'green', before: [['Je', 0.9, -0.6, 0.3], ['tu', -0.3, 0.8, -1.1]], after: [['Je', ...ENC_EMB[0].slice(0, D)], ['tu', 0, 0.1, 1.1]] },
  { tone: 'orange', before: [['suis', 0.2, 0.3, -0.7], ['es', 0.4, -0.9, 0.6]], after: [['suis', ...ENC_EMB[1].slice(0, D)], ['es', 0.9, 0.8, -1.2]] },
  { tone: 'violet', before: [['étudiant', 1, 0.5, -0.2], ['élève', -0.4, -0.3, 1]], after: [['étudiant', ...ENC_EMB[2].slice(0, D)], ['élève', 0, -0.7, 0.8]] },
];
const minus = (v: number, digits = 1) => v.toFixed(digits).replace('-', '−');

/** The embedding matrix inside the narrow panel. Each row carries the colour of its point in the plot outside. */
function SpaceMatrix({ rows, heads, note }: { rows: ReadonlyArray<{ t: string; tone: ToneName; v: readonly string[]; gap?: boolean }>; heads: readonly string[]; note?: string }) {
  const step = heads.length > 3 ? 47 : 180 / heads.length;
  const cx = (k: number) => (heads.length > 3 ? 511 + k * step : 502 + (k + 0.5) * step);
  const extra = (i: number) => rows.slice(0, i + 1).filter((r) => r.gap).length * 10;
  const h = rows.length * 44 + extra(rows.length - 1) - 4;
  const top = 106 + (280 - h) / 2;
  return (
    <g>
      <T x={545} y={52} size={16}>Ma trận Embedding</T>
      {note && <T x={545} y={74} size={13.5} weight={600} color={MUTED}>{note}</T>}
      <T x={452} y={top - 10} size={13.5} color={MUTED}>token</T>
      {heads.map((t, k) => <T key={t} x={cx(k)} y={top - 10} size={13.5} color={MUTED}>{t}</T>)}
      {rows.map(({ t, tone, v }, i) => {
        const y = top + i * 44 + extra(i);
        return (
          <g key={t}>
            <rect x="410" y={y} width="270" height="40" rx="9" fill={TONES[tone].fill} stroke={TONES[tone].stroke} strokeWidth="1.6" />
            <T x={452} y={y + 25} size={15.5} color={TONES[tone].text}>{t}</T>
            {v.map((n, k) => <T key={heads[k]} x={cx(k)} y={y + 25} size={heads.length > 3 ? 13.5 : 15} weight={600}>{n}</T>)}
          </g>
        );
      })}
    </g>
  );
}

const PAIR_HEADS = ['chiều 1', 'chiều 2', 'chiều 3'];

/** Left: the numbers. Right, outside the panel: the first two numbers of each row as a point. */
function Space({ trained }: { trained: boolean }) {
  const px = (v: number) => 838 + v * 185;
  const py = (v: number) => 194 - v * 130;
  const pairs = PAIRS.map(({ tone, before, after }) => ({ tone, words: trained ? after : before }));
  return (
    <ZoomFig layout="split" label={trained ? 'Sau khi huấn luyện, các từ gần nghĩa có số gần giống nhau và nằm gần nhau trên đồ thị' : 'Khi chưa huấn luyện, các từ gần nghĩa có số khác nhau và nằm xa nhau trên đồ thị'}>
      <SpaceMatrix heads={PAIR_HEADS} rows={pairs.flatMap(({ tone, words }, p) => words.map(([t, ...v], i) => ({ t, tone, v: v.map((n) => minus(n)), gap: p > 0 && i === 0 })))} />
      <Arrow pts={[[697, 212], [724, 212]]} color={LINE} width={3} />
      <Arrow pts={[[736, 344], [1134, 344]]} color={LINE} width={2} />
      <Arrow pts={[[736, 344], [736, 34]]} color={LINE} width={2} />
      <T x={1134} y={366} size={14} anchor="end" color={MUTED}>Chiều thứ nhất của vector</T>
      <T x={748} y={46} size={14} anchor="start" color={MUTED}>Chiều thứ hai của vector</T>
      {pairs.map(({ tone, words: [a, b] }) => {
        const c = TONES[tone];
        return (
          <g key={tone}>
            {trained
              ? <ellipse cx={(px(a[1]) + px(b[1])) / 2 + 28} cy={(py(a[2]) + py(b[2])) / 2} rx={tone === 'violet' ? 92 : 78} ry="42" fill={c.fill} />
              : <path d={`M ${px(a[1])} ${py(a[2])} L ${px(b[1])} ${py(b[2])}`} stroke={c.stroke} strokeWidth="1.8" strokeDasharray="6 6" opacity="0.7" />}
            {[a, b].map(([t, u, v]) => (
              <g key={t}>
                <circle cx={px(u)} cy={py(v)} r="7" fill={c.stroke} />
                <T x={px(u) + 14} y={py(v) + 5} size={16} anchor="start" color={c.text}>{t}</T>
              </g>
            ))}
          </g>
        );
      })}
      <T x={935} y={396} size={14} weight={500} color={MUTED}>Các số chỉ để minh họa</T>
    </ZoomFig>
  );
}

/** The matrix is trained with the rest of the model: the error of the translation comes back to its weights. */
function Learned() {
  const steps = [['Transformer', 'gray', 268], ['Bản dịch', 'plain', 176], ['Loss', 'red', 84]] as const;
  return (
    <ZoomFig layout="split" label="Vector đi vào Transformer, ra bản dịch, tính loss, rồi backpropagation sửa các weight của ma trận">
      <SpaceMatrix heads={PAIR_HEADS} rows={PAIRS.flatMap(({ tone, before }, p) => before.map(([t, ...v], i) => ({ t, tone, v: v.map((n) => minus(n)), gap: p > 0 && i === 0 })))} />
      <Arrow pts={[[697, 292], [886, 292]]} color={LINE} width={3} />
      {steps.map(([t, tone, y]) => <Box key={t} x={892} y={y} w={210} h={50} t={t} tone={tone} size={17} strong={t === 'Loss'} />)}
      {up(997, 262, 232)}
      {up(997, 170, 140)}
      <Arrow pts={[[886, 109], [697, 109]]} color={TONES.red.stroke} width={3} dash="8 6" />
      <T x={791} y={92} size={15} weight={800} color={TONES.red.text}>backpropagation</T>
      <T x={791} y={134} size={14.5} color={TONES.red.text}>sửa các weight</T>
      <T x={935} y={396} size={14} weight={500} color={MUTED}>Các số chỉ để minh họa</T>
    </ZoomFig>
  );
}

const cosine2 = (a: Spot, b: Spot) => (a[1] * b[1] + a[2] * b[2]) / (Math.hypot(a[1], a[2]) * Math.hypot(b[1], b[2]));

/** Three rows of the matrix as arrows, drawn with their first two numbers. The angle, not the length, says how close two words are. */
function Angles() {
  const [suis] = PAIRS[1].after;
  const [etudiant, eleve] = PAIRS[2].after;
  const O = [800, 170] as const;
  const end = ([, u, v]: Spot) => [O[0] + u * 170, O[1] - v * 170] as const;
  const row = ([t, ...v]: Spot, tone: ToneName) => ({ t, tone, v: v.slice(0, 2).map((n) => minus(n)) });
  const rows: ReadonlyArray<readonly [Spot, Spot, string, ToneName]> = [[etudiant, eleve, 'góc nhỏ', 'violet'], [etudiant, suis, 'góc lớn', 'gray']];
  return (
    <ZoomFig layout="split" label="Vector của étudiant và élève gần cùng hướng, vector của étudiant và suis khác hướng">
      <SpaceMatrix heads={PAIR_HEADS.slice(0, 2)} rows={[row(etudiant, 'violet'), row(eleve, 'violet'), { ...row(suis, 'orange'), gap: true }]} note="chỉ lấy 2 chiều đầu để vẽ" />
      <Arrow pts={[[697, 212], [724, 212]]} color={LINE} width={3} />
      <Arrow pts={[O, end(suis)]} color={TONES.orange.stroke} width={3.4} />
      <Arrow pts={[O, end(etudiant)]} color={TONES.violet.stroke} width={3.4} />
      <Arrow pts={[O, end(eleve)]} color={TONES.violet.stroke} width={3.4} />
      <circle cx={O[0]} cy={O[1]} r="5" fill={LINE} />
      <T x={end(suis)[0] + 8} y={end(suis)[1] - 4} size={16} anchor="start" color={TONES.orange.text}>suis</T>
      <T x={end(etudiant)[0]} y={end(etudiant)[1] + 24} size={16} color={TONES.violet.text}>étudiant</T>
      <T x={end(eleve)[0] + 14} y={end(eleve)[1] + 2} size={16} anchor="start" color={TONES.violet.text}>élève</T>
      {rows.map(([a, b, note, tone], i) => (
        <Box key={b[0]} x={900} y={186 + i * 84} w={230} h={68} t={`${a[0]}, ${b[0]}`} sub={`${note}, cosine ${minus(cosine2(a, b), 2)}`} tone={tone} size={16} />
      ))}
      <T x={935} y={396} size={14} weight={500} color={MUTED}>Các số chỉ để minh họa</T>
    </ZoomFig>
  );
}

/** Width of the vector in real models: d_model or hidden_size of each published configuration. */
const DIMS = [['Ví dụ của ta', 3], ['Transformer 2017', 512], ['CamemBERT', 768], ['GPT-2 small', 768], ['Llama 3 8B', 4096]] as const;

function Dims() {
  return (
    <ZoomFig label="Số chiều của vector: ví dụ của ta 3, Transformer 2017 512, CamemBERT 768, GPT-2 small 768, Llama 3 8B 4096">
      <T x={MID} y={64} size={16}>Số chiều của mỗi vector</T>
      <Bars x={420} y={92} items={DIMS} w={230} h={34} gap={22} labelW={160} full={4096} best={0} tone="gray" bestTone="pink" fmt={(v) => (v > 999 ? `${Math.floor(v / 1000)}\u00a0${String(v % 1000).padStart(3, '0')}` : String(v))} />
    </ZoomFig>
  );
}

/** Four words of CamemBERT: weights 1, 2 and 768 of their rows, and where PCA over 12 words puts them. */
const PCA_WORDS: ReadonlyArray<{ t: string; tone: ToneName; v: readonly string[]; at: readonly [number, number] }> = [
  { t: 'je', tone: 'green', v: ['0.03', '−0.01', '…', '0.02'], at: [0.517, -0.094] },
  { t: 'étudiant', tone: 'violet', v: ['−0.10', '0.05', '…', '−0.24'], at: [0.717, -1.667] },
  { t: 'mardi', tone: 'blue', v: ['0.05', '−0.02', '…', '0.05'], at: [-2.235, 0.236] },
  { t: 'rouge', tone: 'red', v: ['0.02', '−0.15', '…', '−0.09'], at: [0.948, 1.571] },
];

/** 768 numbers per word inside the panel, one point per word outside. */
function ToPlane() {
  const px = (v: number) => 956 + v * 62;
  const py = (v: number) => 186 - v * 62;
  return (
    <ZoomFig layout="split" label="PCA nén 768 số của mỗi từ thành 2 số rồi vẽ thành một điểm">
      <SpaceMatrix heads={['1', '2', '…', '768']} rows={PCA_WORDS} note="CamemBERT, 768 chiều" />
      <Arrow pts={[[693, 212], [706, 212]]} color={LINE} width={3} />
      <Box x={710} y={192} w={56} h={40} t="PCA" tone="blue" size={15} />
      <Arrow pts={[[769, 212], [784, 212]]} color={LINE} width={3} />
      <Arrow pts={[[792, 344], [1134, 344]]} color={LINE} width={2} />
      <Arrow pts={[[792, 344], [792, 34]]} color={LINE} width={2} />
      <T x={1134} y={366} size={14} anchor="end" color={MUTED}>Số thứ nhất sau PCA</T>
      <T x={804} y={46} size={14} anchor="start" color={MUTED}>Số thứ hai sau PCA</T>
      {PCA_WORDS.map(({ t, tone, at: [u, v] }) => (
        <g key={t}>
          <circle cx={px(u)} cy={py(v)} r="7" fill={TONES[tone].stroke} />
          <T x={px(u) + 14} y={py(v) + 5} size={16} anchor="start" color={TONES[tone].text}>{t}</T>
        </g>
      ))}
    </ZoomFig>
  );
}

/** One copy of the block per token. The copies share one set of weights. */
function Copies() {
  const x = (i: number) => 509 + i * 136;
  return (
    <ZoomFig label="Ba token đi qua ba bản của cùng một mạng trong cùng một lúc">
      <T x={MID} y={56} size={16}>Output</T>
      {FR_WORDS.map((t, i) => (
        <g key={t}>
          <Box x={x(i) - 60} y={70} w={120} h={44} t={VEC_TEXT[i]} size={13.5} />
          {up(x(i), 166, 120)}
          <Box x={x(i) - 60} y={170} w={120} h={60} tone="pink" strong />
          <T x={x(i)} y={196} size={15.5} weight={800} color={PINK.text}>Word</T>
          <T x={x(i)} y={215} size={15.5} weight={800} color={PINK.text}>Embedding</T>
          {i > 0 && <path d={`M ${x(i) - 74} 194 h 12 M ${x(i) - 74} 206 h 12`} stroke={PINK.text} strokeWidth="2.6" />}
          {up(x(i), 306, 236)}
          <Box x={x(i) - 60} y={310} w={120} h={44} t={t} tone="green" size={17} />
        </g>
      ))}
      <rect x="440" y="258" width="410" height="26" rx="13" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="1.8" />
      <T x={MID} y={276} size={14.5} weight={800} color={DEEP_BLUE}>cùng lúc</T>
      <T x={MID} y={384} size={16}>Input</T>
    </ZoomFig>
  );
}

const WORD_TONE: Record<string, ToneName> = { mèo: 'orange', đuổi: 'gray', chuột: 'teal' };
const SWAP = [['mèo', 'đuổi', 'chuột'], ['chuột', 'đuổi', 'mèo']] as const;
const POS_FILL = ['#205089', '#6C9BCB', '#C5D9EE'];
const swapX = (s: number, i: number) => 452 + s * 236 + i * 74;

/** A vector as four stacked cells in the colour of its word. */
function Cells({ x, y, tone }: { x: number; y: number; tone: ToneName }) {
  const c = TONES[tone];
  return (
    <g>
      {[0.9, 0.45, 0.7, 0.25].map((o, k) => <rect key={o} x={x - 16} y={y + k * 13} width="32" height="13" fill={c.stroke} opacity={o} />)}
      <rect x={x - 16} y={y} width="32" height="52" rx="3" fill="none" stroke={c.stroke} strokeWidth="1.8" />
    </g>
  );
}

function PosCells({ x, y, pos }: { x: number; y: number; pos: number }) {
  return (
    <g>
      <rect x={x - 16} y={y} width="32" height="52" rx="3" fill={POS_FILL[pos]} stroke={DEEP_BLUE} strokeWidth="1.8" />
      <T x={x} y={y + 32} size={17} weight={800} color={pos === 2 ? DEEP_BLUE : '#FFFFFF'}>{pos}</T>
    </g>
  );
}

/** The same three words in two orders, and who has to run away. */
const SameWords = () => (
  <Fig w={680} h={208} max="max-w-3xl" label="Mèo đuổi chuột thì chuột phải chạy trốn, chuột đuổi mèo thì mèo phải chạy trốn">
    <T x={193} y={18} size={16}>Câu</T>
    <T x={546} y={18} size={16}>Nghĩa</T>
    {SWAP.map((words, s) => {
      const y = 38 + s * 90;
      return (
        <g key={words[0]}>
          {words.map((t, i) => <Box key={t} x={26 + i * 114} y={y} w={104} h={56} t={t} tone={WORD_TONE[t]} size={19} />)}
          <Arrow pts={[[376, y + 28], [426, y + 28]]} />
          <T x={546} y={y + 34} size={18} color={TONES[WORD_TONE[words[2]]].text}>{words[2]} phải chạy trốn</T>
        </g>
      );
    })}
  </Fig>
);

/** Swapping two words changes the meaning but not the vectors. */
function SwapWords() {
  return (
    <ZoomFig label="Mèo đuổi chuột và chuột đuổi mèo cho ra cùng ba vector">
      <T x={MID} y={56} size={16}>Output</T>
      {SWAP.map((words, s) => words.map((t, i) => (
        <g key={`${words[0]}${t}`}>
          <Cells x={swapX(s, i)} y={76} tone={WORD_TONE[t]} />
          {up(swapX(s, i), 184, 136)}
          {up(swapX(s, i), 300, 252)}
          <Box x={swapX(s, i) - 33} y={304} w={66} h={44} t={t} tone={WORD_TONE[t]} size={15.5} />
        </g>
      )))}
      <path d={`M ${MID} 68 V 362`} stroke="#CBD5E1" strokeWidth="1.6" strokeDasharray="5 5" />
      {SWAP.map((words, s) => <Box key={words[0]} x={swapX(s, 0) - 33} y={188} w={214} h={58} t="Word Embedding" tone="pink" size={17} strong />)}
      <T x={MID} y={382} size={16}>Input</T>
    </ZoomFig>
  );
}

/** The same six vectors, now with one position vector added to each slot. */
function AddPosition() {
  return (
    <ZoomFig from="position" label="Mỗi vector từ được cộng một vector vị trí, nên mèo ở đầu câu khác mèo ở cuối câu">
      {SWAP.map((words, s) => words.map((t, i) => {
        const x = swapX(s, i);
        const c = TONES[WORD_TONE[t]];
        const cat = t === 'mèo';
        return (
          <g key={`${words[0]}${t}`}>
            <rect x={x - 16} y={56} width="16" height="52" fill={c.stroke} opacity="0.75" />
            <rect x={x} y={56} width="16" height="52" fill={POS_FILL[i]} />
            <rect x={x - 16} y={56} width="32" height="52" rx="3" fill="none" stroke={cat ? c.text : LINE} strokeWidth={cat ? 3 : 1.6} />
            {up(x, 148, 114)}
            <PosCells x={x} y={152} pos={i} />
            <Plus x={x} y={226} />
            <Cells x={x} y={248} tone={WORD_TONE[t]} />
            {up(x, 336, 306)}
            <Box x={x - 33} y={340} w={66} h={40} t={t} tone={WORD_TONE[t]} size={15.5} />
          </g>
        );
      }))}
      <path d={`M ${MID} 44 V 384`} stroke="#CBD5E1" strokeWidth="1.6" strokeDasharray="5 5" />
    </ZoomFig>
  );
}

export const EMBEDDING_ZOOM_SLIDES = {
  'map-embedding-zoom': slide(<>Phóng to khối này. <B>Mỗi token</B> đi vào thì có <B>một vector</B> đi ra.</>, <InOut />),
  'emb-intro-word-embedding': slide(<><B>Word Embedding</B> là cách phổ biến nhất để mạng neural đổi mỗi từ thành một vector số.</>, <InOut name="Word Embedding" />),
  'emb-simple-nn-idea': slide(<>Bên trong Word Embedding là một mạng neural đơn giản. Mỗi từ trong bộ từ vựng có <B>một neuron đầu vào riêng</B>.</>, <Network />),
  'emb-token-id-step': slide(<>Mỗi token ứng với <B>một neuron đầu vào</B>. Số trên neuron là <B>Token ID</B> của token đó trong từ vựng.</>, <Network ids />),
  'emb-token-vector-step': slide(<>Token ID bật <B>đúng một neuron</B>. ID 1 bật neuron của "Je", và <B>weight trên các cạnh</B> của nó là vector của "Je".</>, <Network active={0} />),
  'emb-token-vector-etudiant': slide(<>Với "étudiant", ID 0 bật <B>một neuron khác</B>. Weight trên các cạnh của neuron này là vector của "étudiant".</>, <Network active={2} />),
  'emb-calc-one-hot': slide(<>Bật một neuron là đưa vào nó số <B>1</B>. Các neuron còn lại nhận số <B>0</B>. Cách ghi này gọi là <B>One-Hot</B>.</>, <OneHot />),
  'emb-calc-sum': slide(<>Mỗi neuron đầu ra nhân từng input với weight trên cạnh rồi cộng lại, gọi là <B>tổng trọng số</B>. Input 0 không góp gì vào tổng.</>, <WeightedSum />),
  'emb-calc-linear': slide(<>Tổng đi qua hàm <B>Linear</B> và được giữ nguyên. Ba output hợp lại là <B>vector embedding</B> của "Je", đúng bằng weight trên cạnh của nó.</>, <LinearOutput />),
  'emb-calc-etudiant': slide(<>Đưa số 1 vào neuron "étudiant" thì output là vector của "étudiant". Mỗi vector như vậy gọi là <B>Token Embedding</B>.</>, <SecondOutput />),
  'emb-lookup': slide(<>Nhân với 1 và 0 chỉ để lấy ra một hàng. Vì vậy trong code, <B>nn.Embedding</B> lấy thẳng hàng đó theo <B>Token ID</B>.</>, <Lookup />),
  'emb-learned': slide(<>Các số này là weight, nên được học <B>cùng lúc với cả Transformer</B>. Mỗi lần dịch sai, <B>backpropagation</B> sửa chúng một chút.</>, <Learned />),
  'emb-matrix': slide(<>Thực tế, mạng này được lưu thành <B>ma trận Embedding</B>. Mỗi token là một hàng, chứa các <B>weight trên cạnh</B> của token đó. Token ID là <B>index của hàng</B>.</>, <NetAsMatrix />),
  'emb-more-rows': slide(<>Từ vựng thêm một token thì ma trận thêm <B>một hàng</B>. CamemBERT, một mô hình tiếng Pháp thật, có <B>32 005 token</B> nên có từng ấy hàng.</>, <MoreRows />),
  'emb-more-columns': slide(<>Mỗi <B>neuron đầu ra</B> là một cột, hay một <B>chiều</B> của vector. CamemBERT có 768 chiều, nên mỗi token được mô tả bằng 768 số.</>, <MoreColumns />),
  'emb-token-parallel': slide(<>RNN đọc lần lượt từng từ. Ở đây cả câu đi qua <B>cùng lúc</B>, mỗi token dùng một bản của <B>cùng một mạng</B>.</>, <Copies />),
  'emb-token-id-limit': slide(<>Nếu dừng ở Token ID và đưa thẳng nó vào Transformer, "Je" và "suis" sẽ <B>sát nhau</B> dù chúng khác hẳn nghĩa.</>, <IdLine />),
  'emb-space-before': slide(<>Vector cho mỗi từ một chỗ trong <B>không gian embedding</B>. Lúc chưa huấn luyện, các số là ngẫu nhiên nên từ gần nghĩa vẫn nằm xa nhau.</>, <Space trained={false} />),
  'emb-near-meaning': slide(<>Sau khi huấn luyện, các từ <B>gần nghĩa</B> thường nằm <B>gần nhau</B>.</>, <Space trained />),
  'emb-cosine': slide(<>Ta đo độ gần bằng <B>góc giữa hai vector</B>. Góc càng nhỏ thì cosine càng gần 1.</>, <Angles />),
  'emb-dims': slide(<>Ví dụ của ta chỉ dùng <B>3 chiều</B> cho dễ nhìn. Mô hình thật dùng hàng trăm đến hàng nghìn chiều, để có đủ chỗ ghi nghĩa của từ.</>, <Dims />),
  'emb-pca': slide(<>Không vẽ được 768 chiều. <B>PCA</B> nén mỗi vector còn 2 số để vẽ lên mặt phẳng, và cố giữ lại phần khác nhau nhiều nhất.</>, <ToPlane />),
  'emb-not-enough': slide(<>Embedding cho biết nghĩa của từng từ, nhưng thế thôi chưa đủ. Cùng ba từ mà đổi <B>thứ tự</B> thì câu đổi nghĩa.</>, <SameWords />),
  'emb-order-problem': slide(<>Đưa hai câu đó qua Embedding thì mỗi từ vẫn ra <B>đúng vector cũ</B>. Embedding không biết từ nào đứng trước.</>, <SwapWords />),
  'emb-positional-need': slide(<>Ta cộng vào mỗi vector một phần riêng của <B>vị trí</B>. Giờ "mèo" ở đầu câu khác "mèo" ở cuối câu.</>, <AddPosition />),
};
