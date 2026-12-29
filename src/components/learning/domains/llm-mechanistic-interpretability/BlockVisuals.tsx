// Lesson 1.4: one MLP block worked out by hand. The toy numbers follow from M and NEURONS, so every slide shows the same calculation.
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Fig, MUTED, Plot, slide, Sources, T, Table, TONES, Vec } from '../deep-learning/transformer/kit';
import { GptMap } from './GptMap';
import { NAMES, s0 } from './HeadVisuals';
import { Hot, ILLUSTRATIVE, Known, NamedVec, Note, num, TableNote, } from './shared';

/** The token "Window", (0, 1, 0), after a head added (1, 0, 0) for the "Oliver" before it. */
const M = [1, 1, 0] as const;
const NEURONS = [
  { read: [1, 1, 0], bias: -1, write: [0, 0, 2] },
  { read: [0, 0, 1], bias: 0, write: [1, 0, 0] },
  { read: [-1, 0, 0], bias: 0, write: [0, 1, 0] },
  { read: [0, 2, 0], bias: 0, write: [0, -0.5, 0] },
] as const;
const raw = (v: readonly number[], n: (typeof NEURONS)[number]) => v.reduce((s, a, i) => s + a * n.read[i], 0) + n.bias;
const PRE = NEURONS.map((n) => raw(M, n));
const ACT = PRE.map((v) => Math.max(0, v));
const WROTE = NEURONS.map((n, i) => n.write.map((w) => (w && ACT[i] ? w * ACT[i] : 0)));
const MLP_OUT = [0, 1, 2].map((j) => WROTE.reduce((s, w) => s + w[j], 0));
const signed = (v: number) => (v < 0 ? `(${num(v)})` : num(v));

const MlpShapeFig = () => (
  <Fig h={262} label="Vector 768 số được nới lên 3 072 số, qua hàm kích hoạt, rồi thu về 768 số và cộng vào vector ban đầu">
    {([[92, 118, 'vào', '768 số', 'gray'], [330, 210, 'trước kích hoạt', '3 072 số', 'orange'], [530, 210, 'sau kích hoạt', '3 072 số', 'orange'], [768, 118, 'phần ghi ra', '768 số', 'gray']] as const).map(([x, h, t, n, tone]) => (
      <g key={t}>
        <rect x={x - 17} y={122 - h / 2} width={34} height={h} rx={9} fill={TONES[tone].fill} stroke={TONES[tone].stroke} strokeWidth={1.8} />
        <T x={x + (x < 400 ? -26 : 26)} y={118} size={15} anchor={x < 400 ? 'end' : 'start'}>{t}</T>
        <T x={x + (x < 400 ? -26 : 26)} y={138} size={15} weight={500} anchor={x < 400 ? 'end' : 'start'} color={MUTED}>{n}</T>
      </g>
    ))}
    <Arrow pts={[[116, 96], [196, 96]]} width={2.6} />
    <T x={156} y={84} size={14.5} color={TONES.orange.text}>đọc</T>
    <Arrow pts={[[354, 96], [506, 96]]} width={2.6} />
    <T x={430} y={84} size={14.5} color={TONES.orange.text}>hàm kích hoạt</T>
    <Arrow pts={[[662, 96], [744, 96]]} width={2.6} />
    <T x={703} y={84} size={14.5} color={TONES.orange.text}>ghi</T>
    <Note y={256}>3 072 = 4 × 768, mỗi lớp có neuron riêng</Note>
  </Fig>
);

const ReadFig = () => (
  <Fig h={334} label="Bốn neuron đọc vector (1, 1, 0) và ra 1, 0, trừ 1, 2">
    <NamedVec x={60} y={34} v={s0(M)} names={NAMES} pitch={78} />
    <T x={320} y={61} size={15.5} anchor="start">vector của "Window" sau khối Attention</T>
    {NEURONS.map((n, i) => (
      <g key={i}>
        <T x={130} y={130 + i * 46} size={16} anchor="end">{`neuron ${i + 1}`}</T>
        <Vec x={150} y={104 + i * 46} v={s0(n.read)} tone="orange" pitch={54} />
        <T x={346} y={130 + i * 46} size={16} anchor="start" color={MUTED}>{`${M.map((a, j) => `${a}×${signed(n.read[j])}`).join(' + ')}${n.bias ? ` ${n.bias < 0 ? '−' : '+'} ${Math.abs(n.bias)}` : ''} =`}</T>
        <Box x={690} y={104 + i * 46} w={84} h={40} t={num(PRE[i])} tone={i === 0 ? 'blue' : 'gray'} size={18} />
      </g>
    ))}
    <Note y={304}>{'Một head đã cộng (1, 0, 0) vào "Window" ở giữa câu'}</Note>
    <Note y={328}>{`Neuron 2, 3, 4 có hằng số 0. ${ILLUSTRATIVE}`}</Note>
  </Fig>
);

const gelu = (v: number) => 0.5 * v * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (v + 0.044715 * v ** 3)));

const ActFig = () => (
  <Fig h={292} label="Đường ReLU đưa mọi số âm về 0 và giữ nguyên số dương. Đường GELU gần giống nhưng cong ở quanh số 0">
    <Plot x={90} y={40} w={360} h={190} xs={[-3, 3]} ys={[-0.5, 3]} xLabel="số vào" yLabel="số ra" curves={[{ f: (v) => Math.max(0, v), color: DEEP_BLUE, width: 3.4 }, { f: gelu, color: TONES.orange.stroke, width: 3, dash: '7 5' }]} />
    <path d="M 270 40 V 230" stroke="#CBD5E1" strokeWidth={1.4} />
    <T x={270} y={248} size={14} weight={500} color={MUTED}>0</T>
    <T x={78} y={208} size={14} weight={500} color={MUTED}>0</T>
    <T x={360} y={112} size={16} weight={800} anchor="end" color={DEEP_BLUE}>ReLU</T>
    <T x={404} y={150} size={16} weight={800} anchor="start" color={TONES.orange.text}>GELU</T>
    <T x={640} y={48} size={15} weight={500} color={MUTED}>trước</T>
    <T x={780} y={48} size={15} weight={500} color={MUTED}>sau ReLU</T>
    {PRE.map((v, i) => (
      <g key={i}>
        <T x={590} y={83 + i * 44} size={15.5} anchor="end">{`neuron ${i + 1}`}</T>
        <Box x={604} y={60 + i * 44} w={72} h={36} t={num(v)} tone="gray" size={16} />
        <Arrow pts={[[682, 78 + i * 44], [738, 78 + i * 44]]} width={2} />
        <Box x={744} y={60 + i * 44} w={72} h={36} t={num(ACT[i])} tone={ACT[i] > 0 ? 'orange' : 'plain'} size={16} />
      </g>
    ))}
    <Note y={284}>GPT-2 dùng GELU. Ví dụ tính tay dùng ReLU cho gọn</Note>
  </Fig>
);

const WriteFig = () => (
  <Fig h={312} label="Neuron 1 bật 1 nên ghi (0, 0, 2). Neuron 4 bật 2 nên ghi (0, trừ 1, 0). Cộng lại được (0, trừ 1, 2)">
    <T x={258} y={20} size={15.5}>độ bật</T>
    <T x={444} y={20} size={15.5} color={TONES.orange.text}>vector ghi</T>
    <T x={722} y={20} size={15.5}>phần ghi ra</T>
    {NEURONS.map((n, i) => (
      <g key={i} opacity={ACT[i] ? 1 : 0.4}>
        <T x={180} y={60 + i * 48} size={16} anchor="end">{`neuron ${i + 1}`}</T>
        <Box x={216} y={34 + i * 48} w={84} h={40} t={num(ACT[i])} tone={ACT[i] ? 'orange' : 'plain'} size={17} />
        <T x={326} y={62 + i * 48} size={20}>×</T>
        <Vec x={350} y={33 + i * 48} v={n.write.map((w) => num(w, w % 1 ? 1 : 0))} tone="orange" pitch={62} />
        <T x={580} y={62 + i * 48} size={20}>=</T>
        <Vec x={626} y={33 + i * 48} v={s0(WROTE[i])} pitch={62} />
      </g>
    ))}
    <path d="M 100 234 H 830" stroke="#94A3B8" strokeWidth={2} />
    <T x={580} y={269} size={16} anchor="end">Cộng cả bốn hàng</T>
    <Vec x={626} y={243} v={s0(MLP_OUT)} tone="blue" pitch={62} />
    <Note y={306}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const MlpAddFig = () => (
  <Fig h={218} label="Vector (1, 1, 0) cộng phần của MLP (0, trừ 1, 2) ra (1, 0, 2). Ô went tăng từ 0 lên 2">
    <NamedVec x={24} y={50} v={s0(M)} names={NAMES} pitch={76} />
    <T x={142} y={120} size={15}>vector vào MLP</T>
    <T x={286} y={78} size={24}>+</T>
    <NamedVec x={312} y={50} v={s0(MLP_OUT)} names={NAMES} tone="orange" pitch={80} />
    <T x={436} y={120} size={15} color={TONES.orange.text}>phần MLP ghi</T>
    <T x={590} y={78} size={24}>=</T>
    <NamedVec x={616} y={50} v={s0(M.map((a, i) => a + MLP_OUT[i]))} names={NAMES} tone="blue" pitch={84} />
    <T x={746} y={120} size={15}>vector mới</T>
    <Note y={162}>Neuron 1 nâng "went", neuron 4 hạ "Window"</Note>
    <Note y={186}>Số trong hình chỉ để minh họa</Note>
    <Note y={210}>GPT-2 thật, khi đọc tới "Window", cũng đoán "went" nhiều nhất, 27.1%</Note>
  </Fig>
);

const ActiveFig = () => (
  <Fig h={174} label="Trong 3 072 neuron ở lớp 7, 318 neuron nhận số dương khi đọc Oliver cuối, tức khoảng 10%">
    <rect x={90} y={36} width={720} height={44} rx={10} fill={TONES.gray.fill} />
    <rect x={90} y={36} width={720 * (318 / 3072)} height={44} rx={10} fill={TONES.orange.stroke} />
    <T x={90 + 360 * (318 / 3072)} y={24} size={16} weight={800} color={TONES.orange.text}>318 bật</T>
    <T x={490} y={64} size={16}>2 754 nhận số âm</T>
    <Note y={122}>Đo ở lớp 7, tại token "Oliver" cuối</Note>
  </Fig>
);

const SHARES = [['Các khối MLP', 56.7, 'orange'], ['Embedding và vị trí', 39.4, 'pink'], ['Các khối Attention', 28.3, 'green']] as const;

const ShareFig = () => (
  <Fig h={194} label="Các khối MLP giữ 56.7 triệu trọng số, embedding và vị trí 39.4 triệu, các khối Attention 28.3 triệu">
    {SHARES.map(([t, v, tone], i) => (
      <g key={t}>
        <T x={250} y={36 + i * 50} size={16} anchor="end">{t}</T>
        <rect x={266} y={12 + i * 50} width={v * 7} height={36} rx={8} fill={TONES[tone].stroke} opacity={i ? 0.45 : 0.9} />
        <T x={278 + v * 7} y={36 + i * 50} size={16} anchor="start" weight={i ? 500 : 800} color={i ? DARK_INK : TONES.orange.text}>{`${v} triệu, ${((v / 124.44) * 100).toFixed(0)}%`}</T>
      </g>
    ))}
    <Note y={184}>Trên 124.4 triệu trọng số của GPT-2 small, đã làm tròn</Note>
  </Fig>
);

export const MLP_SLIDES = {
  'ml-question': slide(<>Attention đã mang thông tin từ token khác về. Khối <B>MLP</B> đứng ngay sau, nhận vector của từng token và tính tiếp, không nhìn sang token khác.</>, <GptMap on={['mlp']} />),
  'ml-shape': slide(<>MLP nới vector từ 768 số thành 3 072 số, đưa qua một hàm kích hoạt, rồi thu về 768 số. Mỗi số trong 3 072 số ở giữa gọi là một <B>neuron</B>.</>, <MlpShapeFig />),
  'ml-read': slide(<>MLP tí hon này có bốn neuron. Mỗi neuron có một hàng trọng số để <B>đọc</B>. Nó lấy tích vô hướng của hàng đó với vector, rồi cộng một hằng số.</>, <ReadFig />),
  'ml-both': slide(<>Hằng số giúp neuron đặt điều kiện. Vì cộng −1, trong ba vector dưới đây neuron 1 chỉ ra số dương với vector có <B>cả "Oliver" lẫn "Window"</B>.</>, (
    <div>
      <Table size={16} head={['Vector chứa', 'Neuron 1 tính', 'Kết quả']} rows={[
        ['Chỉ "Oliver", (1, 0, 0)', '1×1 + 0×1 + 0×0 − 1', '0'],
        ['Chỉ "Window", (0, 1, 0)', '0×1 + 1×1 + 0×0 − 1', '0'],
        ['Cả hai, (1, 1, 0)', '1×1 + 1×1 + 0×0 − 1', <Hot key="y">1</Hot>],
      ]} />
      <TableNote>{ILLUSTRATIVE}</TableNote>
    </div>
  )),
  'ml-act': slide(<>Hàm kích hoạt <B>đưa số âm về 0</B> và giữ số dương. Neuron ra 0 thì coi như tắt, ra số dương thì coi như bật.</>, <ActFig />),
  'ml-write': slide(<>Mỗi neuron còn có một vector để <B>ghi</B>. Neuron bật bao nhiêu thì ghi bấy nhiêu lần vector đó, neuron tắt thì không ghi gì.</>, <WriteFig />),
  'ml-add': slide(<>Cộng phần này vào vector của token thì <B>ô "went" lớn nhất</B>. Trong ví dụ này mỗi ô ứng với một từ, nên "went" là từ được đoán.</>, <MlpAddFig />),
  'ml-compare': slide(<>Đặt cạnh nhau, attention head và neuron đều đọc rồi ghi. Chúng khác nhau ở <B>chỗ lấy thông tin</B>.</>, (
    <Table size={16} head={['', 'Một attention head', 'Một neuron trong MLP']} rows={[
      ['Đọc từ', <Hot key="a">nhiều token</Hot>, <Hot key="m">một token</Hot>],
      ['Quyết định bằng', 'query và key', 'hàng trọng số để đọc, hằng số và hàm kích hoạt'],
      ['Ghi ra', 'value của các token được nhìn', 'một vector cố định, nhân với độ bật'],
      ['Số lượng ở mỗi lớp', '12', '3 072'],
    ]} />
  )),
  'ml-active': slide(<>Trong GPT-2 thật, ở "Oliver" cuối chỉ <B>khoảng 10%</B> neuron nhận số dương, tức là bật.</>, <ActiveFig />),
  'ml-share': slide(<>Gần một nửa số trọng số của GPT-2 small nằm trong <B>các khối MLP</B>. Muốn hiểu mô hình thì không thể bỏ qua chúng.</>, <ShareFig />),
  'ml-known': slide(<>Ta đã biết một neuron <B>tính thế nào</B>. Neuron thật của GPT-2 đọc thứ gì thì khó trả lời hơn nhiều.</>, (
    <Known rows={[
      ['Neuron đọc một vector, bật hoặc tắt, rồi ghi', 'Một neuron thật bật vì thứ gì (chương Superposition)'],
      ['MLP không chuyển thông tin giữa các token', 'MLP có lưu các sự kiện như tên thủ đô không (chương 4)'],
      ['Mọi thứ đều đi qua tích vô hướng', 'Tích vô hướng đo điều gì (bài 1.5)'],
    ]} />
  )),
  'ml-sources': slide(<>Ví dụ số trong bài do khóa học đặt ra. Số neuron bật và số trọng số đo trên GPT-2 small.</>, <Sources items={[
    ['Radford và cộng sự, 2019', 'Language Models are Unsupervised Multitask Learners, bài giới thiệu GPT-2'],
    ['Hendrycks và Gimpel, 2016', 'Gaussian Error Linear Units (GELUs), bài giới thiệu hàm kích hoạt GPT-2 dùng'],
  ]} />),
};
