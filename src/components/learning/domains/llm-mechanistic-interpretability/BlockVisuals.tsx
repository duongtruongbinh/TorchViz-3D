// Lesson 1.5: where "to" comes from when GPT-2 has read only "My friend Oliver Window went". The MLP is opened on one real neuron, number 2287 of layer 10:
// one figure of its four numbers is filled in page by page, then the last word is changed to see when it switches on. Measured on GPT-2 small unless a page says otherwise.
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Fig, MUTED, Plus, slide, Sources, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { GptMap } from './GptMap';
import { Hot, ILLUSTRATIVE, Known, Note, num, SENTENCE, sentenceParts } from './shared';

/** What GPT-2 has read so far. The next word is still open. */
const READ = 4;
const { tokenX, SentenceRow } = sentenceParts([...SENTENCE.slice(0, READ + 1), '??']);
const Prompt = ({ y = 2 }: { y?: number }) => <SentenceRow y={y} tones={{ [READ]: 'gray', [READ + 1]: 'blue' }} />;
/** Two places "to" can come from. `open` says which of them the course has looked into already. */
const SourceFig = ({ open }: { open?: boolean }) => (
  <Fig h={286} label='GPT-2 mới đọc "My friend Oliver Window went", chưa có chữ to, mà đoán to với 45.1%. Điểm của to có thể đến từ các khối Attention hoặc các khối MLP'>
    <Prompt />
    <T x={tokenX(READ)} y={58} size={14} color={MUTED}>mới đọc tới đây</T>
    <Box x={130} y={92} w={290} h={60} t="12 khối Attention" sub={open ? 'đã mở ở bài 1.2 đến 1.4' : 'lấy thông tin từ năm chữ đã đọc'} tone="green" size={16} op={open ? 0.5 : 1} />
    <Box x={130} y={182} w={290} h={60} t="12 khối MLP" sub={open ? 'chưa mở, bài này sẽ mở' : 'chỉ tính trên vector của "went"'} tone="orange" size={16} strong={open} />
    <Arrow pts={[[424, 122], [530, 122], [530, 150], [592, 150]]} color={TONES.green.stroke} width={2.8} />
    <Arrow pts={[[424, 212], [530, 212], [530, 184], [592, 184]]} color={TONES.orange.stroke} width={2.8} />
    <T x={480} y={112} size={18} weight={800} color={DEEP_BLUE}>??</T>
    <T x={480} y={202} size={18} weight={800} color={DEEP_BLUE}>??</T>
    <Box x={598} y={132} w={190} h={70} t={'đoán "to"'} sub="45.1%" tone="blue" size={17} />
    <Note y={278}>Xác suất đo trên GPT-2 small</Note>
  </Fig>
);

/** The whole way of "went" with its 24 blocks drawn as two. Under each part, what it gives to "to". `done` fills in the measured shares. */
const RouteFig = ({ done }: { done?: boolean }) => {
  const [y, row] = [170, 262];
  const parts = [[150, '−0.07', 'pink'], [366, done ? '1.31' : '??', 'green'], [582, done ? '10.73' : '??', 'orange'], [838, '11.97', 'gray']] as const;
  return (
    <Fig h={356} label={`Vector của went qua embedding, 12 khối Attention, 12 khối MLP rồi unembedding. To được 11.97 điểm, embedding góp trừ 0.07, ${done ? 'Attention góp 1.31, MLP góp 10.73' : 'phần của Attention và MLP chưa biết'}`}>
      <Prompt />
      <Arrow pts={[[tokenX(READ), 38], [tokenX(READ), 50], [42, 50], [42, y - 24]]} width={2} />
      <Arrow pts={[[80, y], [792, y]]} color="#94A3B8" width={5} />
      <Box x={4} y={y - 20} w={78} h={40} rx={11} t="went" tone="gray" />
      <Box x={96} y={y - 24} w={108} h={48} t="Embedding" tone="pink" />
      {([[366, '12 khối Attention', 'green'], [582, '12 khối MLP', 'orange']] as const).map(([x, t, tone]) => (
        <g key={t}>
          <Box x={x - 82} y={78} w={164} h={48} t={t} tone={tone} strong={tone === 'orange'} />
          <Arrow pts={[[x - 34, y - 4], [x - 34, 129]]} width={2.2} />
          <Arrow pts={[[x + 34, 128], [x + 34, y - 15]]} color={TONES[tone].stroke} width={2.8} />
          <Plus x={x + 34} y={y} />
        </g>
      ))}
      <Box x={672} y={y - 24} w={112} h={48} t="Unembedding" tone="violet" size={14.5} />
      <Box x={798} y={y - 20} w={80} h={40} rx={11} t="to" tone="blue" />
      <T x={4} y={row - 14} anchor="start" size={14.5} color={MUTED}>điểm góp cho "to"</T>
      {parts.map(([x, v, tone], i) => {
        const ask = v === '??';
        const lit = ask || (done && i === 2);
        return (
          <g key={x}>
            <path d={`M ${i === 1 || i === 2 ? x + 34 : x} ${y + (i === 1 || i === 2 ? 14 : 26)} V ${row - 4}`} stroke="#CBD5E1" strokeWidth={1.8} strokeDasharray="4 4" />
            {i > 0 && <T x={[0, 258, 474, 710][i]} y={row + 31} size={22} color={MUTED}>{i === 3 ? '=' : '+'}</T>}
            <rect x={x - 48} y={row} width={96} height={46} rx={12} fill={ask ? '#FFFFFF' : TONES[tone].fill} stroke={lit ? DEEP_BLUE : 'none'} strokeWidth={2} strokeDasharray={ask ? '5 4' : undefined} />
            <T x={x} y={row + 31} size={20} weight={800} color={lit ? DEEP_BLUE : TONES[tone].text}>{v}</T>
          </g>
        );
      })}
      <Note y={346}>So với điểm trung bình của mọi chữ, chưa tính 6.25 là hằng số của mô hình. Đo trên GPT-2 small</Note>
    </Fig>
  );
};

const WENT_VEC = ['−0.36', '−0.27', '0.16', '…'] as const;
const WROTE = ['0.50', '0.14', '0.15', '…'] as const;
const LAYER_NORM = 'Đo trên GPT-2 small. Vector đã qua Layer Norm (bài 1.8)';

/** One MLP block as a field of neurons. One dot in six is lit, the measured share of neurons above 0 for "went" in layer 10. */
const FieldFig = () => {
  const y = 268;
  return (
    <Fig h={332} label="Vector của went được đưa cho cả 3 072 neuron của một khối MLP. Một số neuron bật và ghi thêm vào vector">
      <Prompt />
      <Arrow pts={[[tokenX(READ), 38], [tokenX(READ), 50], [70, 50], [70, y - 26]]} width={2} />
      <Arrow pts={[[126, y], [768, y]]} color="#94A3B8" width={5} />
      <Box x={14} y={y - 24} w={112} h={48} t={'vector'} sub={'của "went"'} tone="gray" size={15} />
      <rect x={250} y={74} width={400} height={128} rx={16} fill={TONES.orange.fill} stroke={TONES.orange.stroke} strokeWidth={1.8} />
      {Array.from({ length: 96 }, (_, i) => {
        const on = (i * 37) % 96 < 16;
        return <circle key={i} cx={277 + (i % 16) * 23} cy={92 + Math.floor(i / 16) * 18.5} r={6.5} fill={on ? TONES.orange.stroke : '#FFFFFF'} stroke={TONES.orange.stroke} strokeWidth={1.2} />;
      })}
      <T x={236} y={132} anchor="end" size={16} color={TONES.orange.text}>một khối MLP</T>
      <T x={236} y={154} anchor="end" size={15} weight={500} color={MUTED}>3 072 neuron</T>
      <circle cx={672} cy={112} r={6.5} fill={TONES.orange.stroke} />
      <T x={686} y={117} anchor="start" size={15}>đang bật</T>
      <circle cx={672} cy={142} r={6.5} fill="#FFFFFF" stroke={TONES.orange.stroke} strokeWidth={1.2} />
      <T x={686} y={147} anchor="start" size={15}>đang tắt</T>
      <Arrow pts={[[340, y - 4], [340, 206]]} width={2.4} />
      <T x={328} y={236} anchor="end" size={14.5} color={MUTED}>đọc</T>
      <Arrow pts={[[560, 204], [560, y - 15]]} color={TONES.orange.stroke} width={2.8} />
      <T x={574} y={236} anchor="start" size={14.5} color={TONES.orange.text}>ghi thêm</T>
      <Plus x={560} y={y} />
      <Box x={774} y={y - 24} w={112} h={48} t="vector mới" tone="blue" size={15} />
      <Note y={322}>Hình vẽ 96 chấm thay cho 3 072 neuron. Ở lớp 10, khi đọc "went" thì khoảng một phần sáu số neuron bật</Note>
    </Fig>
  );
};

/** Six of the 3 072 neurons of the MLP in layer 10: a column of the reading matrix, a row of the writing matrix, and the number each works out for "went". */
const ROWS = [
  { n: '0', read: ['−0.05', '0.05', '0.17'], write: ['0.053', '0.204', '−0.228'], pre: '−1.03' },
  { n: '1', read: ['−0.18', '−0.29', '−0.06'], write: ['0.165', '−0.204', '0.016'], pre: '−2.09' },
  { n: '379', read: ['−0.07', '−0.13', '−0.05'], write: ['0.016', '0.081', '−0.160'], pre: '4.36' },
  { n: '900', read: ['−0.01', '0.06', '−0.36'], write: ['−0.061', '0.018', '0.141'], pre: '3.44' },
  { n: '2287', read: ['0.00', '−0.36', '−0.19'], write: ['0.135', '0.037', '0.041'], pre: '3.72' },
  { n: '3071', read: ['0.07', '0.10', '0.09'], write: ['0.180', '−0.129', '0.139'], pre: '−0.21' },
] as const;
const MINE = '2287';

/** The path of one vector through the block, drawn to scale. It heads four pages in the same place, each of which lights the parts it is about. */
const STRIP = [
  { k: 'vec', x: 66, w: 30, h: 12, tone: 'gray', t: 'vector của "went"', shape: '1 × 768' },
  { k: 'read', x: 215, w: 120, h: 30, tone: 'amber', t: 'ma trận để đọc', shape: '768 × 3 072' },
  { k: 'pre', x: 365, w: 120, h: 12, tone: 'amber', t: 'số đọc ra', shape: '1 × 3 072' },
  { k: 'act', x: 550, w: 120, h: 12, tone: 'orange', t: 'độ bật', shape: '1 × 3 072' },
  { k: 'write', x: 690, w: 30, h: 120, tone: 'teal', t: 'ma trận để ghi', shape: '3 072 × 768' },
  { k: 'wrote', x: 822, w: 30, h: 12, tone: 'orange', t: 'phần ghi', shape: '1 × 768' },
] as const satisfies ReadonlyArray<{ k: string; x: number; w: number; h: number; tone: ToneName; t: string; shape: string }>;
type Part = (typeof STRIP)[number]['k'];
const MID_Y = 84;
const STRIP_H = 172;
const MlpStrip = ({ on, mark }: { /** Parts at full strength. All of them when left out. */ on?: readonly Part[]; /** Draws neuron 2287 in the lit parts. */ mark?: boolean }) => {
  const lit = (k: Part) => !on || on.includes(k);
  const op = (...ks: Part[]) => (ks.every(lit) ? 1 : 0.3);
  const share = Number(MINE) / 3072;
  return (
    <g>
      {STRIP.map(({ k, x, w, h, tone, t, shape }) => (
        <g key={k} opacity={op(k)}>
          <rect x={x - w / 2} y={MID_Y - h / 2} width={w} height={h} rx={3} fill={TONES[tone].fill} stroke={TONES[tone].stroke} strokeWidth={1.8} />
          <T x={x} y={MID_Y - h / 2 - 9} size={14.5} color={TONES[tone].text}>{t}</T>
          <T x={x} y={MID_Y + h / 2 + 20} size={14.5} weight={800}>{shape}</T>
          {mark && lit(k) && w === 120 && <rect x={x - w / 2 + w * share - 1.5} y={MID_Y - h / 2} width={3} height={h} fill={DEEP_BLUE} />}
          {mark && lit(k) && h === 120 && <rect x={x - w / 2} y={MID_Y - h / 2 + h * share - 1.5} width={w} height={3} fill={DEEP_BLUE} />}
        </g>
      ))}
      {([[130, '×', 'vec', 'read'], [290, '=', 'read', 'pre'], [632, '×', 'act', 'write'], [760, '=', 'write', 'wrote']] as const).map(([x, t, a, b]) => <T key={x} x={x} y={MID_Y + 7} size={20} op={op(a, b)}>{t}</T>)}
      <g opacity={op('pre', 'act')}>
        <Arrow pts={[[433, MID_Y], [483, MID_Y]]} width={2.4} />
        <T x={458} y={MID_Y - 12} size={14}>GELU</T>
      </g>
    </g>
  );
};

/** The whole path with the names of its three steps, and the prompt the vector comes from. */
const PathFig = () => {
  const y = STRIP_H + 12;
  return (
    <Fig h={294} label="Vector 1 × 768 nhân ma trận để đọc 768 × 3 072 ra 1 × 3 072. Qua GELU vẫn là 1 × 3 072. Nhân ma trận để ghi 3 072 × 768 ra 1 × 768">
      <MlpStrip />
      {([[155, 398, '1. đọc'], [518, 840, '3. ghi']] as const).map(([a, b, t]) => (
        <g key={t}>
          <path d={`M ${a} ${y - 8} V ${y} H ${b} V ${y - 8}`} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
          <T x={(a + b) / 2} y={y + 20} size={16} weight={800}>{t}</T>
        </g>
      ))}
      <T x={458} y={y + 20} size={16} weight={800}>2. bật hay tắt</T>
      <Prompt y={228} />
      <Arrow pts={[[tokenX(READ), 226], [tokenX(READ), 216], [66, 216], [66, 118]]} width={2} />
      <Note y={286}>Vẽ đúng tỉ lệ. Chưa vẽ các hằng số được cộng thêm ở bước đọc và bước ghi</Note>
    </Fig>
  );
};

const [PANEL_Y, CELL_H] = [STRIP_H + 34, 30];
const cellY = (r: number) => PANEL_Y + 32 + r * 34;
/** Some numbers of both matrices, a neuron per column on the left and per row on the right. `pull` lights neuron 2287. */
const MatrixPanels = ({ pull }: { pull?: boolean }) => {
  const neurons = ROWS.filter((row) => row.n !== '900');
  const cell = (x: number, y: number, w: number, v: string, tone: ToneName) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={w} height={CELL_H} rx={8} fill={TONES[tone].fill} />
      <T x={x + w / 2} y={y + 21} size={15} color={TONES[tone].text}>{v}</T>
    </g>
  );
  const name = (n: string) => ({ weight: pull && n === MINE ? 800 : undefined, color: pull && n === MINE ? DEEP_BLUE : DARK_INK });
  const colX = (c: number) => 20 + c * 69;
  const mine = neurons.findIndex((row) => row.n === MINE);
  return (
    <g>
      {([[10, 420, 'amber', 'mỗi neuron là một cột, dài 768 số'], [456, 434, 'teal', 'mỗi neuron là một hàng, dài 768 số']] as const).map(([x, w, tone, t]) => (
        <g key={t}>
          <rect x={x} y={PANEL_Y} width={w} height={202} rx={16} fill="#FFFFFF" stroke={TONES[tone].stroke} strokeWidth={1.8} />
          <T x={x + w / 2} y={PANEL_Y - 9} size={15} color={TONES[tone].text}>{t}</T>
        </g>
      ))}
      {neurons.map(({ n, read, write }, i) => (
        <g key={n} opacity={pull && n !== MINE ? 0.35 : 1}>
          <T x={colX(i) + 32} y={PANEL_Y + 22} size={14.5} {...name(n)}>{n}</T>
          {[...read, '…'].map((v, r) => cell(colX(i), cellY(r), 64, v, 'amber'))}
          <T x={562} y={PANEL_Y + 32 + i * 33} size={14.5} anchor="end" {...name(n)}>{`neuron ${n}`}</T>
          {[...write, '…'].map((v, c) => cell(570 + c * 77, PANEL_Y + 11 + i * 33, 72, v, 'teal'))}
        </g>
      ))}
      <T x={colX(5) + 28} y={cellY(1) + 21} size={16} color={MUTED}>…</T>
      {!pull && <T x={666} y={PANEL_Y + 192} size={16} color={MUTED}>…</T>}
      {pull && (
        <g fill="none" stroke={DEEP_BLUE} strokeWidth={2.4}>
          <rect x={colX(mine) - 4} y={PANEL_Y + 5} width={72} height={166} rx={11} />
          <rect x={461} y={PANEL_Y + 7 + mine * 33} width={423} height={38} rx={11} />
        </g>
      )}
      {pull && <T x={colX(mine) + 32} y={PANEL_Y + 191} size={15} weight={800} color={DEEP_BLUE}>vector để đọc</T>}
      {pull && <T x={673} y={PANEL_Y + 192} size={15} weight={800} color={DEEP_BLUE}>vector để ghi</T>}
    </g>
  );
};
const StoreFig = ({ pull }: { pull?: boolean }) => (
  <Fig h={438} label={pull ? 'Neuron 2287 là cột 2287 của ma trận để đọc và hàng 2287 của ma trận để ghi' : 'Hai ma trận được tô sáng trên đường đi của vector. Ma trận để đọc 768 × 3 072 có mỗi neuron một cột, ma trận để ghi 3 072 × 768 có mỗi neuron một hàng'}>
    <MlpStrip on={['read', 'write']} mark={pull} />
    <MatrixPanels pull={pull} />
    <Note y={430}>Số thật của GPT-2 small, lớp 10. Mới vẽ 5 trong 3 072 neuron, chưa vẽ các hằng số</Note>
  </Fig>
);

/** The vector of "went" against every column of the reading matrix. Each column gives the number of its neuron. */
const AllFig = () => {
  const colX = (c: number) => 262 + c * 82;
  const resultY = cellY(4) + 14;
  return (
    <Fig h={476} label="Vector của went nhân với từng cột của ma trận để đọc. Neuron 379 và 900 ra số dương nên bật, neuron 0, 1 và 3071 ra số âm nên tắt, neuron 2287 còn là dấu hỏi">
      <MlpStrip on={['vec', 'read', 'pre']} mark />
      <T x={120} y={PANEL_Y + 21} size={14.5}>vector của "went"</T>
      {WENT_VEC.map((v, r) => (
        <g key={v}>
          <rect x={84} y={cellY(r)} width={72} height={CELL_H} rx={8} fill={TONES.gray.fill} />
          <T x={120} y={cellY(r) + 21} size={15}>{v}</T>
          {r < 3 && <T x={204} y={cellY(r) + 22} size={20}>×</T>}
        </g>
      ))}
      <T x={504} y={PANEL_Y - 9} size={15} color={TONES.amber.text}>ma trận để đọc, mỗi neuron một cột</T>
      <rect x={250} y={PANEL_Y} width={530} height={170} rx={16} fill="none" stroke={TONES.amber.stroke} strokeWidth={1.8} />
      <T x={236} y={resultY + 21} size={15} anchor="end">nhân từng cặp rồi cộng lại</T>
      {ROWS.map(({ n, read, pre }, i) => {
        const [mine, on] = [n === MINE, !pre.startsWith('−')];
        const x = colX(i);
        return (
          <g key={n}>
            <T x={x + 38} y={PANEL_Y + 21} size={14.5} weight={mine ? 800 : undefined} color={mine ? DEEP_BLUE : DARK_INK}>{n}</T>
            {[...read, '…'].map((v, r) => (
              <g key={cellY(r)}>
                <rect x={x} y={cellY(r)} width={76} height={CELL_H} rx={8} fill={TONES.amber.fill} />
                <T x={x + 38} y={cellY(r) + 21} size={15} color={TONES.amber.text}>{v}</T>
              </g>
            ))}
            {mine && <rect x={x - 3} y={PANEL_Y + 4} width={82} height={162} rx={11} fill="none" stroke={DEEP_BLUE} strokeWidth={2.4} />}
            <rect x={x} y={resultY} width={76} height={CELL_H} rx={8} fill={mine ? '#FFFFFF' : TONES[on ? 'orange' : 'gray'].fill} stroke={mine ? DEEP_BLUE : 'none'} strokeWidth={1.8} strokeDasharray="5 4" />
            <T x={x + 38} y={resultY + 21} size={16.5} weight={mine || on ? 800 : 500} color={mine ? DEEP_BLUE : on ? TONES.orange.text : MUTED}>{mine ? '??' : pre}</T>
            {!mine && <T x={x + 38} y={resultY + 49} size={15} weight={on ? 800 : 500} color={on ? TONES.orange.text : MUTED}>{on ? 'bật' : 'tắt'}</T>}
          </g>
        );
      })}
      <T x={806} y={cellY(1) + 21} size={18} color={MUTED}>…</T>
      <Note y={468}>Đo trên GPT-2 small, lớp 10. Vector dựng dọc cho thẳng hàng với cột. Kết quả đã cộng hằng số của từng neuron</Note>
    </Fig>
  );
};

type NeuronProps = {
  /** The four numbers, "??" while still unknown. */
  pre?: string; act?: string; wrote?: readonly string[]; to?: string;
  /** Step the page works out. The other three are drawn lighter. */ at?: number;
  /** Real numbers of the vector. Left out on the pages with invented numbers. */ vec?: readonly string[];
  says?: { t: string; tone: ToneName }; h?: number; note: string; label: string; children?: React.ReactNode;
};
const UNKNOWN = ['??'] as const;
const STEPS = [[305, '1. đọc', 'ra một số'], [465, '2. bật hay tắt', 'độ bật'], [666, '3. ghi', 'phần ghi vào vector'], [847, '4. điểm', 'thêm cho "to"']] as const;
const ROW = 104;

/** What one neuron does with the vector of "went", from left to right. The same four places are filled in over the lesson. */
function NeuronFig({ pre = '??', act = '??', wrote = UNKNOWN, to = '??', at, vec = WENT_VEC, says, h = 222, note, label, children }: NeuronProps) {
  const full = h + (says ? 50 : 0);
  const cell = (i: number, x: number, w: number, v: string, tone: ToneName) => {
    const ask = v === '??';
    const lit = ask || at === i;
    return (
      <g>
        <rect x={x} y={ROW} width={w} height={44} rx={12} fill={ask ? '#FFFFFF' : TONES[tone].fill} stroke={lit ? DEEP_BLUE : TONES[tone].stroke} strokeWidth={at === i ? 2.8 : 1.6} strokeDasharray={ask ? '5 4' : undefined} />
        <T x={x + w / 2} y={ROW + 29} size={19} weight={800} color={lit ? DEEP_BLUE : TONES[tone].text}>{v}</T>
      </g>
    );
  };
  return (
    <Fig h={full} label={label}>
      <Prompt />
      <Arrow pts={[[tokenX(READ), 38], [tokenX(READ), 52], [106, 52], [106, 72]]} width={2} />
      <T x={106} y={92} size={15}>vector của "went"</T>
      <Vec x={10} y={ROW + 2} v={vec.length > 3 ? [...vec.slice(0, 2), '…'] : vec} pitch={61} />
      <T x={106} y={ROW + 66} size={14} weight={500} color={MUTED}>768 số</T>
      {STEPS.map(([x, t, what], i) => (
        <g key={t}>
          <T x={x} y={92} size={15} weight={at === i ? 800 : undefined} color={at === i ? DEEP_BLUE : DARK_INK}>{t}</T>
          <T x={x} y={ROW + 66} size={14} weight={500} color={MUTED}>{what}</T>
        </g>
      ))}
      {([[206, 254], [360, 412], [520, 566], [766, 798]] as const).map(([a, b]) => <Arrow key={a} pts={[[a, ROW + 22], [b, ROW + 22]]} width={2.4} />)}
      {cell(0, 258, 98, pre, 'amber')}
      {cell(1, 416, 98, act, 'gray')}
      {wrote[0] === '??' ? cell(2, 570, 192, '??', 'orange') : <Vec x={570} y={ROW + 2} v={wrote.length > 3 ? [...wrote.slice(0, 2), '…'] : wrote} tone="orange" pitch={61} strong={at === 2} />}
      {cell(3, 802, 90, to, 'blue')}
      {children}
      {says && <Box x={210} y={h - 26} w={480} h={42} t={says.t} tone={says.tone} size={16} strong />}
      <Note y={full - 6}>{note}</Note>
    </Fig>
  );
}

/** Reading done by hand: 768 products, their sum, then the constant. */
const ReadWork = () => {
  const px = (j: number) => 190 + j * 76;
  const rows = [['vector của "went"', WENT_VEC, 'gray'], ['vector để đọc', ['0.00', '−0.36', '−0.19', '…'], 'amber']] as const;
  return (
    <g>
      <rect x={10} y={192} width={880} height={166} rx={16} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.4} />
      {rows.map(([t, v, tone], i) => (
        <g key={t}>
          <T x={174} y={226 + i * 50} size={15} anchor="end" color={TONES[tone].text}>{t}</T>
          <Vec x={186} y={202 + i * 50} v={v} tone={tone} pitch={76} />
        </g>
      ))}
      <T x={174} y={331} size={15} anchor="end">nhân từng cặp</T>
      {['0.00', '0.10', '−0.03', '…'].map((v, j) => <T key={v} x={px(j) + 38} y={331} size={16}>{v}</T>)}
      {[1, 2, 3].map((j) => <T key={j} x={px(j)} y={331} size={16} color={MUTED}>+</T>)}
      <Arrow pts={[[506, 326], [552, 326]]} width={2.2} />
      <T x={566} y={331} size={16} anchor="start">3.85</T>
      <T x={630} y={331} size={16} anchor="start" weight={500}>− 0.13</T>
      <T x={704} y={331} size={16} weight={500}>=</T>
      <Box x={724} y={306} w={76} h={38} t="3.72" tone="blue" size={18} />
      <T x={584} y={304} size={14} weight={500} color={MUTED}>cộng 768 tích</T>
      <T x={650} y={351} size={14} weight={500} color={MUTED}>hằng số của neuron</T>
    </g>
  );
};
const WriteWork = () => (
  <g>
    <rect x={10} y={192} width={880} height={98} rx={16} fill="#F8FAFC" stroke="#E2E8F0" strokeWidth={1.4} />
    <Box x={70} y={206} w={90} h={42} t="3.72" tone="gray" size={18} />
    <T x={115} y={274} size={15}>độ bật</T>
    <T x={192} y={234} size={20}>×</T>
    <Vec x={220} y={206} v={['0.135', '0.037', '0.041', '…']} tone="teal" pitch={66} />
    <T x={356} y={274} size={15} color={TONES.teal.text}>vector để ghi, có sẵn sau khi train</T>
    <T x={522} y={234} size={20}>=</T>
    <Vec x={550} y={206} v={WROTE} tone="orange" pitch={66} />
    <T x={686} y={274} size={15} color={TONES.orange.text}>phần ghi vào vector</T>
  </g>
);

/** Last words tried after "My friend Oliver Window", and how far neuron 2287 switches on. The rows never move. */
const WORDS = ['went', 'walked', 'flew', 'ate', 'slept', 'table'] as const;
const slot = sentenceParts([...SENTENCE.slice(0, READ), 'chữ cuối']);
const WordsFig = ({ v, group, says, note, label }: { v: readonly string[]; /** Names the rows that switch it on. */ group?: string; says?: string; note: string; label: string }) => {
  const h = 328 + (says ? 50 : 0);
  return (
    <Fig h={h} label={label}>
      <slot.SentenceRow y={2} tones={{ [READ]: 'gray' }} />
      <T x={250} y={66} size={14.5} color={MUTED} anchor="end">chữ cuối</T>
      <T x={280} y={66} size={14.5} color={MUTED} anchor="start">neuron 2287 bật bao nhiêu</T>
      {WORDS.map((w, i) => {
        const [y, ask] = [78 + i * 37, v[i] === '??'];
        const a = ask ? 0 : Number(v[i].replace('−', '-'));
        const on = a > 0.5;
        return (
          <g key={w}>
            <Box x={150} y={y} w={104} h={32} rx={10} t={w} size={15.5} tone="gray" />
            {ask ? <rect x={280} y={y} width={64} height={32} rx={8} fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth={1.6} strokeDasharray="5 4" /> : <rect x={280} y={y} width={Math.max(3, a * 88)} height={32} rx={on ? 8 : 1} fill={on ? TONES.orange.stroke : '#94A3B8'} opacity={on ? 0.85 : 0.6} />}
            <T x={ask ? 312 : 292 + Math.max(3, a * 88)} y={y + 22} size={on || ask ? 18 : 16} anchor={ask ? 'middle' : 'start'} weight={on || ask ? 800 : 500} color={ask ? DEEP_BLUE : on ? TONES.orange.text : MUTED}>{v[i]}</T>
          </g>
        );
      })}
      {group && (
        <g>
          <path d="M 684 80 H 694 V 182 H 684" fill="none" stroke={DEEP_BLUE} strokeWidth={2} />
          <T x={708} y={136} size={16} anchor="start" weight={800} color={DEEP_BLUE}>{group}</T>
        </g>
      )}
      {says && <Box x={210} y={308} w={480} h={42} t={says} tone="gray" size={16} strong />}
      <Note y={h - 6}>{note}</Note>
    </Fig>
  );
};

/** The same neuron on two words: the weights stay, the vector changes, so the number it works out changes. */
const SAME = [['went', ['−0.36', '−0.27', '0.16', '…'], '3.72', '3.72', 'bật'], ['ate', ['−0.21', '0.04', '−0.10', '…'], '−1.45', '−0.11', 'tắt']] as const;
const SameWeightsFig = () => (
  <Fig h={246} label="Cùng vector để đọc (0.00, −0.36, −0.19, …). Vector của went cho ra 3.72 nên bật, vector của ate cho ra −1.45 nên tắt">
    {([[50, 'chữ cuối'], [218, 'vector của chữ đó'], [482, 'vector để đọc (trọng số)'], [672, 'đọc ra'], [810, 'độ bật']] as const).map(([x, t]) => <T key={t} x={x} y={20} size={14.5} color={MUTED}>{t}</T>)}
    <rect x={366} y={32} width={232} height={176} rx={16} fill="none" stroke={DEEP_BLUE} strokeWidth={2} strokeDasharray="6 5" />
    <T x={482} y={126} size={15} weight={800} color={DEEP_BLUE}>giống hệt nhau</T>
    {SAME.map(([w, v, pre, act, state], i) => {
      const y = 46 + i * 106;
      const tone = i ? 'gray' : 'orange';
      return (
        <g key={w}>
          <Box x={8} y={y} w={84} h={40} t={w} tone="gray" size={16} />
          <Vec x={106} y={y} v={v} pitch={54} />
          <T x={347} y={y + 27} size={20}>×</T>
          <Vec x={376} y={y} v={['0.00', '−0.36', '−0.19', '…']} tone="amber" pitch={51} />
          <T x={614} y={y + 27} size={20}>=</T>
          <Box x={630} y={y - 1} w={84} h={42} t={pre} tone="amber" size={18} />
          <Arrow pts={[[720, y + 20], [762, y + 20]]} width={2.4} />
          <Box x={768} y={y - 1} w={84} h={42} t={act} tone={tone} size={18} strong />
          <T x={810} y={y + 62} size={15.5} weight={800} color={TONES[tone].text}>{state}</T>
        </g>
      );
    })}
    <Note y={238}>Đo trên GPT-2 small. Số đọc ra đã cộng hằng số −0.13 của neuron, hằng số này cũng không đổi</Note>
  </Fig>
);

/** Neighbours of neuron 2287 in layer 10: what each adds to "to", and what the whole block adds. */
const NEIGHBOURS = [['neuron 379', 0.61], ['neuron 2287', 0.34], ['neuron 1', 0], ['neuron 900', -0.21]] as const;
const NeighboursFig = () => (
  <Fig h={296} label="Trong lớp 10, neuron 379 thêm 0.61, neuron 2287 thêm 0.34, neuron 1 thêm 0, neuron 900 trừ 0.21. Cả khối thêm 2.30">
    <T x={440} y={18} size={14.5} color={MUTED}>điểm thêm cho "to"</T>
    <path d="M 440 28 V 188" stroke="#CBD5E1" strokeWidth={1.6} />
    {NEIGHBOURS.map(([t, v], i) => {
      const y = 32 + i * 40;
      const w = Math.max(3, Math.abs(v) * 460);
      const mine = i === 1;
      return (
        <g key={t}>
          <T x={250} y={y + 22} size={16} anchor="end" weight={mine ? 800 : undefined} color={mine ? DEEP_BLUE : DARK_INK}>{t}</T>
          <rect x={v < 0 ? 440 - w : 440} y={y} width={w} height={32} rx={v ? 8 : 1} fill={v < 0 ? '#94A3B8' : TONES.orange.stroke} opacity={0.75} />
          <T x={v < 0 ? 428 - w : 452 + w} y={y + 22} size={17} anchor={v < 0 ? 'end' : 'start'} weight={800} color={v > 0 ? TONES.orange.text : MUTED}>{`${v > 0 ? '+' : ''}${num(v, 2)}`}</T>
        </g>
      );
    })}
    <T x={250} y={212} size={16} anchor="end" color={MUTED}>và 3 068 neuron khác</T>
    <T x={440} y={212} size={18} color={MUTED}>…</T>
    <Box x={250} y={226} w={400} h={38} t="cả khối MLP của lớp 10 thêm 2.30" tone="orange" size={16} strong />
    <Note y={289}>Đo trên GPT-2 small. 2.30 đã gồm hằng số của khối</Note>
  </Fig>
);

/** What the MLP block of each layer adds to "to". */
const LAYERS = [0.52, 0.23, 0.21, 0.07, 0.23, 0.06, 0.34, 0.65, 0.91, 1.32, 2.3, 3.89] as const;
const LayersFig = () => {
  const base = 206;
  return (
    <Fig h={284} label="Điểm mà khối MLP của từng lớp thêm cho to, từ lớp 0 tới lớp 11. Lớp 10 thêm 2.30, lớp 11 thêm 3.89, cả 12 lớp thêm 10.73">
      <T x={50} y={18} size={14.5} anchor="start" color={MUTED}>điểm khối MLP của mỗi lớp thêm cho "to"</T>
      {LAYERS.map((v, l) => (
        <g key={l}>
          <rect x={50 + l * 54} y={base - v * 42} width={42} height={v * 42} rx={5} fill={TONES.orange.stroke} opacity={l === 10 ? 1 : 0.5} />
          <T x={71 + l * 54} y={base - v * 42 - 8} size={15} weight={l === 10 ? 800 : undefined} color={l === 10 ? TONES.orange.text : DARK_INK}>{num(v, 2)}</T>
          <T x={71 + l * 54} y={base + 22} size={14.5} weight={500} color={MUTED}>{l}</T>
        </g>
      ))}
      <path d={`M 44 ${base} H 694`} stroke="#94A3B8" strokeWidth={1.8} />
      <T x={369} y={base + 42} size={14.5} color={MUTED}>lớp</T>
      <T x={724} y={136} size={24} color={MUTED}>=</T>
      <Box x={750} y={100} w={136} h={64} t="10.73" tone="orange" size={24} strong />
      <T x={818} y={186} size={15} color={MUTED}>cả 12 khối MLP</T>
      <Note y={278}>Đo trên GPT-2 small, tính như ở bài 1.3</Note>
    </Fig>
  );
};

type Share = { word: string; mlp: number; attention: number };
/** What the two kinds of block give to a word: the two ways it could turn out, then the measured one, then next to another word. */
const SharesFig = ({ shares, digits = 2, note, says }: { shares: readonly Share[]; digits?: number; note: string; says?: string }) => {
  const [group, end] = [116, shares.length * 116];
  return (
    <Fig h={end + (says ? 90 : 28)} label={shares.map((s) => `Trong điểm của ${s.word}, MLP góp ${s.mlp}, Attention góp ${s.attention}`).join('. ')}>
      {shares.map(({ word, mlp, attention }, k) => (
        <g key={word} transform={`translate(0 ${k * group})`}>
          <T x={70} y={58} size={18} weight={800} color={DEEP_BLUE}>{`"${word}"`}</T>
          {([['12 khối MLP', mlp, 'orange'], ['12 khối Attention', attention, 'green']] as const).map(([t, v, tone], i) => {
            const most = v >= Math.max(mlp, attention);
            return (
              <g key={t}>
                <T x={270} y={36 + i * 46} size={16} anchor="end">{t}</T>
                <rect x={286} y={12 + i * 46} width={Math.max(3, v * 34)} height={36} rx={8} fill={TONES[tone].stroke} opacity={most ? 0.9 : 0.45} />
                <T x={302 + v * 34} y={36 + i * 46} size={most ? 20 : 17} anchor="start" weight={most ? 800 : 500} color={most ? TONES[tone].text : DARK_INK}>{num(v, digits)}</T>
              </g>
            );
          })}
        </g>
      ))}
      {says && <Box x={230} y={end + 4} w={440} h={44} t={says} tone="blue" size={16} strong />}
      <Note y={end + (says ? 80 : 18)}>{note}</Note>
    </Fig>
  );
};

export const MLP_SLIDES = {
  'ml-question': slide(<>Mới đọc tới "went", GPT-2 đã đoán đúng "to". Năm chữ đã đọc không có "to", nên không head nào lấy về được. Vậy chữ này <B>từ đâu ra</B>?</>, <SourceFig />),
  'ml-open': slide(<>Attention thì ta đã mở ở các bài trước và biết cách đo phần góp của nó. MLP thì chưa, nên bài này <B>mở khối MLP</B> trước, rồi đo cả hai bên.</>, <SourceFig open />),
  'ml-where': slide(<>Khối <B>MLP</B> đứng ngay sau khối Attention ở mỗi lớp. Nó nhận vector của từng token rồi tính tiếp, không nhìn sang token khác.</>, <GptMap on={['mlp']} end="đoán chữ" />),
  'ml-plan': slide(<>Cách trả lời giống bài 1.3. Output là tổng, nên ta xem một khối MLP cộng gì vào vector, rồi đo <B>phần của từng bên</B> trong 11.97 điểm của "to".</>, <RouteFig />),
  'ml-most': slide(<>Trường hợp thứ nhất, <B>MLP góp gần hết</B>. Khi đó muốn hiểu vì sao GPT-2 đoán "to" thì phải mở MLP, chỉ xem attention head là chưa đủ.</>, <SharesFig shares={[{ word: 'to', mlp: 11.5, attention: 0.5 }]} digits={1} says={'"to" chủ yếu nhờ MLP'} note={ILLUSTRATIVE} />),
  'ml-none': slide(<>Trường hợp thứ hai, <B>MLP góp gần 0</B>. Khi đó các head đã tự làm ra "to" bằng cách nào đó, và ta chưa cần mở MLP để hiểu chỗ này.</>, <SharesFig shares={[{ word: 'to', mlp: 0.5, attention: 11.5 }]} digits={1} says={'"to" chủ yếu nhờ Attention'} note={ILLUSTRATIVE} />),
  'ml-field': slide(<>Một khối MLP có 3 072 neuron. Mỗi neuron đọc vector của "went" rồi tính ra một số. Số đó dương thì ta nói <B>neuron bật</B>, và nó ghi thêm vào vector.</>, <FieldFig />),
  'ml-shape': slide(<>Khối MLP làm ba bước. Vector 768 số của "went" được <B>đọc thành 3 072 số</B>, mỗi neuron một số, rồi được ghi về lại 768 số.</>, <PathFig />),
  'ml-store': slide(<>Trên đường đó, phần MLP lưu lại là <B>hai ma trận</B>, có được sau khi train rồi giữ nguyên. Bốn phần còn lại được tính lại mỗi khi đọc một chữ.</>, <StoreFig />),
  'ml-rows': slide(<>Lấy neuron 2287 ra thì được một cột của ma trận để đọc và một hàng của ma trận để ghi. Một neuron chính là <B>hai vector đó</B>.</>, <StoreFig pull />),
  'ml-all': slide(<>Ở bước đọc, vector của "went" nhân với từng cột, <B>mỗi neuron ra một số</B>. Số dương là bật, số âm là tắt. Neuron 2287 ra bao nhiêu?</>, <AllFig />),
  'ml-one': slide(<>Giờ ta theo riêng <B>neuron 2287</B> qua ba bước đó, rồi xem nó thêm bao nhiêu điểm cho "to". Ta sẽ điền dần bốn ô còn trống.</>, (
    <NeuronFig note={LAYER_NORM} label="Neuron 2287 đọc vector của went ra một số, bật hay tắt, ghi vào vector, rồi thêm điểm cho to. Bốn ô còn là dấu hỏi" />
  )),
  'ml-on': slide(<>Trường hợp thứ nhất, bước đọc ra <B>một số dương</B>. Neuron bật, ghi vào vector, và phần ghi đó có thể nâng điểm của "to".</>, (
    <NeuronFig vec={['…', '…', '…']} pre="3.0" act="3.0" wrote={['…', '…', '…']} to="+0.5" says={{ t: 'neuron bật và có ghi', tone: 'green' }} note={ILLUSTRATIVE} label="Ví dụ bước đọc ra 3.0, neuron bật 3.0, có phần ghi và thêm 0.5 điểm cho to" />
  )),
  'ml-off': slide(<>Trường hợp thứ hai, bước đọc ra <B>một số âm</B>. Số âm bị đưa về gần 0, nên neuron tắt, không ghi gì đáng kể và điểm của "to" giữ nguyên.</>, (
    <NeuronFig vec={['…', '…', '…']} pre="−3.0" act="0.0" wrote={['0.0', '0.0', '…']} to="0.0" says={{ t: 'neuron tắt, gần như không ghi', tone: 'gray' }} note={`Hàm giữ số dương và đưa số âm về gần 0 tên là GELU. ${ILLUSTRATIVE}`} label="Ví dụ bước đọc ra −3.0, độ bật gần 0, phần ghi gần 0 và to không được thêm điểm" />
  )),
  'ml-read': slide(<>Giờ tính với số thật. Nhân vector của "went" với vector để đọc của neuron 2287 rồi cộng lại thì được <B>3.72</B>. Đây là số dương, nên neuron bật.</>, (
    <NeuronFig pre="3.72" act="3.72" at={0} h={386} note={LAYER_NORM} label="768 số của vector nhân 768 số để đọc, cộng lại được 3.85, trừ 0.13 còn 3.72. Neuron bật 3.72"><ReadWork /></NeuronFig>
  )),
  'ml-write': slide(<>Giờ dùng tới vector để ghi của neuron 2287. Neuron bật bao nhiêu thì ghi <B>bấy nhiêu lần</B> vector đó, ở đây là 3.72 lần.</>, (
    <NeuronFig pre="3.72" act="3.72" wrote={WROTE} at={2} h={318} note={LAYER_NORM} label="Độ bật 3.72 nhân vector để ghi (0.135, 0.037, 0.041, …) ra phần ghi (0.50, 0.14, 0.15, …)"><WriteWork /></NeuronFig>
  )),
  'ml-score': slide(<>Nhân phần ghi với hàng "to" của bảng unembedding như ở bài 1.3 thì được 0.34. Đây là trường hợp thứ nhất, neuron này <B>nâng "to" lên</B>.</>, (
    <NeuronFig pre="3.72" act="3.72" wrote={WROTE} to="+0.34" at={3} note={LAYER_NORM} label="Bốn ô đã đủ. Đọc ra 3.72, bật 3.72, ghi (0.50, 0.14, 0.15, …), thêm 0.34 điểm cho to" />
  )),
  'ml-when': slide(<>Neuron này bật vì điều gì ở "went"? Ta giữ nguyên bốn chữ đầu của prompt, chỉ <B>đổi chữ cuối</B>, rồi xem nó còn bật không.</>, (
    <WordsFig v={['3.72', '??', '??', '??', '??', '??']} note="Đo trên GPT-2 small" label="Chữ cuối went thì neuron 2287 bật 3.72. Với walked, flew, ate, slept, table thì chưa biết" />
  )),
  'ml-only': slide(<>Trường hợp thứ nhất, nó chỉ bật ở "went" và tắt ở mọi chữ khác. Khi đó neuron này chỉ nhận ra <B>đúng một chữ</B>.</>, (
    <WordsFig v={['3.7', '0.0', '0.0', '0.0', '0.0', '0.0']} says={'chỉ nhận ra "went"'} note={ILLUSTRATIVE} label="Ví dụ neuron chỉ bật ở went, còn tắt ở năm chữ kia" />
  )),
  'ml-verbs': slide(<>Trường hợp thứ hai, nó bật ở cả năm động từ và chỉ tắt ở "table". Khi đó neuron này nhận ra <B>mọi động từ</B>.</>, (
    <WordsFig v={['3.7', '3.5', '3.5', '3.5', '3.5', '0.0']} says="nhận ra mọi động từ" note={ILLUSTRATIVE} label="Ví dụ neuron bật ở went, walked, flew, ate, slept và tắt ở table" />
  )),
  'ml-moves': slide(<>Kết quả nằm giữa hai trường hợp. "walked" và "flew" cũng làm nó bật, còn "ate" và "slept" thì không. Nó bật ở <B>động từ chỉ di chuyển</B>.</>, (
    <WordsFig v={['3.72', '2.51', '2.15', '−0.11', '−0.16', '−0.17']} group="chỉ di chuyển" note={'Đo trên GPT-2 small. Trong 10 động từ di chuyển đã thử, 9 chữ làm nó bật, riêng "returned" thì không. 18 chữ khác đều tắt'} label="Neuron 2287 bật 3.72 ở went, 2.51 ở walked, 2.15 ở flew, và tắt ở ate, slept, table" />
  )),
  'ml-same': slide(<>Khi đổi chữ, trọng số của neuron 2287 <B>không hề đổi</B>. Chỉ vector của chữ là khác, nên neuron bật với "went" mà lại tắt với "ate".</>, <SameWeightsFig />),
  'ml-neighbours': slide(<>Neuron 2287 chỉ là một trong 3 072 neuron của lớp 10. Có neuron nâng "to", có neuron hạ xuống, và cả khối cộng lại <B>thêm 2.30 điểm</B>.</>, <NeighboursFig />),
  'ml-layers': slide(<>GPT-2 small có 12 lớp, lớp nào cũng có một khối MLP như vậy. Cộng phần thêm của cả 12 khối thì "to" được <B>10.73 điểm</B>.</>, <LayersFig />),
  'ml-route': slide(<>Quay lại đường đi ở đầu bài và điền hai ô còn trống. <B>MLP góp 10.73</B>, còn 12 khối Attention đo cùng một cách thì chỉ góp 1.31.</>, <RouteFig done />),
  'ml-to': slide(<>Đúng là trường hợp thứ nhất. Chữ "to" chưa có trong prompt, và gần 90% số điểm của nó là <B>do MLP thêm vào</B>.</>, <SharesFig shares={[{ word: 'to', mlp: 10.73, attention: 1.31 }]} note={'Đo trên GPT-2 small. Bỏ phần ghi của cả 12 khối MLP thì xác suất "to" từ 45.1% còn dưới 0.001%'} />),
  'ml-two-words': slide(<>So với "Window" ở bài 1.3 thì ngược hẳn. "Window" có sẵn trong prompt và <B>chủ yếu nhờ Attention</B>, còn "to" chưa có và chủ yếu nhờ MLP.</>, <SharesFig shares={[{ word: 'to', mlp: 10.73, attention: 1.31 }, { word: 'Window', mlp: 1.77, attention: 13.87 }]} note="Đo trên GPT-2 small. Mới là hai chữ, chưa phải quy luật cho mọi chữ" />),
  'ml-compare': slide(<>Đặt cạnh nhau, attention head và neuron đều đọc rồi ghi. Chúng khác nhau ở <B>chỗ lấy thông tin</B>.</>, (
    <Table size={16} head={['', 'Một attention head', 'Một neuron']} rows={[
      ['Lấy thông tin từ', <Hot key="a">nhiều token</Hot>, <Hot key="m">một token</Hot>],
      ['Việc 1', 'chọn token để nhìn', 'quyết định bật hay tắt'],
      ['Việc 2', 'mang value về', 'ghi một vector cố định'],
      ['Số lượng ở mỗi lớp', '12', '3 072'],
    ]} />
  )),
  'ml-known': slide(<>Cùng neuron 2287, cùng trọng số, mà "went" đọc ra 3.72 còn "ate" ra −1.45. Vậy vector của "went" <B>có gì</B> mà vector của "ate" không có?</>, (
    <Known rows={[
      ['Neuron nhân vector của một chữ với vector để đọc, ra một số', 'Số đó nói gì về vector của chữ (bài 1.6)'],
      ['Neuron 2287 bật ở động từ chỉ di chuyển', 'Neuron nào cũng bật vì một thứ rõ như vậy không (chương Superposition)'],
      ['MLP góp 10.73 trong 11.97 điểm của "to"', 'MLP có lưu các sự kiện như tên thủ đô không (chương 4)'],
    ]} />
  )),
  'ml-sources': slide(<>Khóa học tự đo các số của GPT-2 small. Số nào đặt ra thì đều ghi là minh họa.</>, <Sources items={[
    ['Radford và cộng sự, 2019', 'Language Models are Unsupervised Multitask Learners, bài giới thiệu GPT-2'],
    ['Hendrycks và Gimpel, 2016', 'Gaussian Error Linear Units (GELUs), bài giới thiệu hàm kích hoạt GPT-2 dùng'],
  ]} />),
};
