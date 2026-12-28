// Chapter 4, lessons 4.9 and 4.10: finding circuits automatically, and estimating a patch from a gradient.
// Numbers without a cited paper were measured on the 32 sentences of lab 4.8; lab 4.11 prints those of lesson 4.10 again.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Fig, Formula, MUTED, Plot, slide, Sources, T, Table, TONES, Vec } from '../deep-learning/transformer/kit';
import { ATTRIBUTION } from './causalData';
import { SUBJECT } from './IoiVisuals';
import { Dots, Hot, ILLUSTRATIVE, Known, LayerLines, Note } from './shared';

// ── 4.9 Tìm circuit tự động ──

const ByHandFig = () => (
  <Fig h={222} label="Tìm circuit bằng tay. Mỗi bước người nghiên cứu phải tự chọn thử gì, rồi chạy lại mô hình nhiều lần">
    {([['Chép 108 head ở token cuối', '108 lần chạy', 'ra 4 head'], ['Chép 108 head ở "John" thứ hai', '108 lần chạy', 'ra 3 head'], ['Tắt từng nhóm, đo lại từng head', 'thêm nhiều lần nữa', 'ra head dự phòng']] as const).map(([a, b, c], i) => (
      <g key={a}>
        <Box x={14} y={8 + i * 66} w={350} h={50} t={a} tone="gray" size={16} />
        <Arrow pts={[[370, 33 + i * 66], [420, 33 + i * 66]]} />
        <T x={516} y={39 + i * 66} size={16} color={MUTED}>{b}</T>
        <Arrow pts={[[612, 33 + i * 66], [662, 33 + i * 66]]} />
        <Box x={668} y={8 + i * 66} w={218} h={50} t={c} size={16} />
      </g>
    ))}
    <Note y={216}>Việc chọn thử gì ở mỗi bước là do người làm quyết định</Note>
  </Fig>
);

type EdgeId = '3.0>8.6' | '5.5>8.6' | '3.0>9.9' | '5.5>9.9' | '8.6>9.9' | '8.6>out' | '9.9>out';
const NODES: Readonly<Record<string, readonly [number, number, string]>> = { '3.0': [96, 62, '3.0'], '5.5': [96, 198, '5.5'], '8.6': [370, 130, '8.6'], '9.9': [620, 62, '9.9'], out: [828, 130, 'output'] };
/** Logit difference that is left after one edge is cut. Uncut it is 2.66. */
const LEFT: Readonly<Record<EdgeId, number>> = { '3.0>8.6': 2.47, '5.5>8.6': 1.86, '3.0>9.9': 2.64, '5.5>9.9': 2.63, '8.6>9.9': 2.13, '8.6>out': 2.72, '9.9>out': -1.34 };
const LABEL_AT: Readonly<Record<EdgeId, readonly [number, number]>> = { '3.0>8.6': [236, 84], '5.5>8.6': [236, 186], '3.0>9.9': [360, 36], '5.5>9.9': [480, 204], '8.6>9.9': [488, 86], '8.6>out': [700, 152], '9.9>out': [742, 78] };
const PATHS: Readonly<Record<EdgeId, ReadonlyArray<readonly [number, number]>>> = {
  '3.0>8.6': [[128, 70], [336, 122]], '5.5>8.6': [[128, 190], [336, 138]], '3.0>9.9': [[130, 54], [586, 54]], '5.5>9.9': [[130, 208], [560, 208], [616, 87]], '8.6>9.9': [[402, 120], [588, 72]], '8.6>out': [[404, 130], [784, 130]], '9.9>out': [[652, 72], [786, 116]],
};
const IDS = Object.keys(PATHS) as EdgeId[];

/** Five parts of the IOI circuit and the seven edges between them. */
const GraphFig = ({ lit, cut, gone = [], values, only, note }: { lit?: readonly EdgeId[]; cut?: EdgeId; gone?: readonly EdgeId[]; values?: boolean; only?: readonly EdgeId[]; note: string }) => (
  <Fig h={270} label={`Đồ thị gồm head 3.0, 5.5, 8.6, 9.9 và output, nối với nhau bằng bảy đường. ${note}`}>
    {IDS.filter((e) => !gone.includes(e)).map((e) => {
      const on = lit?.includes(e);
      const c = cut === e;
      return (
        <g key={e}>
          <Arrow pts={PATHS[e]} color={c ? TONES.red.stroke : on ? DEEP_BLUE : '#94A3B8'} width={c || on ? 4 : 2.4} dash={c ? '7 6' : undefined} />
          {(values && (!only || only.includes(e))) && <T x={LABEL_AT[e][0]} y={LABEL_AT[e][1]} size={16} weight={800} color={c ? TONES.red.text : on ? DEEP_BLUE : MUTED}>{LEFT[e].toFixed(2).replace('-', '−')}</T>}
        </g>
      );
    })}
    {Object.entries(NODES).map(([k, [x, y, t]]) => <Box key={k} x={x - (k === 'out' ? 40 : 32)} y={y - 22} w={k === 'out' ? 92 : 64} h={44} rx={14} t={t} tone={k === 'out' ? 'plain' : 'green'} size={17} />)}
    <Note y={262}>{note}</Note>
  </Fig>
);

const SumFig = ({ swap }: { swap?: boolean }) => (
  <Fig h={246} label={swap ? 'Cắt một đường nối. Head 9.9 đọc tổng, trong đó chỉ phần của 8.6 đổi từ 1 thành −2, nên tổng từ 7 thành 4. Khối khác vẫn đọc tổng cũ là 7' : 'Head 9.9 đọc tổng của mọi thứ đã ghi vào residual stream, 4 cộng 1 cộng 2 bằng 7. Đường nối từ 8.6 tới 9.9 là số hạng 1'}>
    {([['các khối khác ghi', '4', 'gray'], ['8.6 ghi', swap ? '−2' : '1', swap ? 'orange' : 'blue'], ['5.5 ghi', '2', 'gray']] as const).map(([t, v, tone], i) => (
      <g key={t}>
        <T x={86 + i * 156} y={28} size={16} color={tone === 'gray' ? MUTED : TONES[tone].text}>{t}</T>
        <Box x={46 + i * 156} y={42} w={80} h={54} t={v} tone={tone} size={22} />
        {i < 2 && <T x={164 + i * 156} y={76} size={24}>+</T>}
      </g>
    ))}
    <T x={466} y={76} size={24}>=</T>
    <Box x={490} y={42} w={80} h={54} t={swap ? '4' : '7'} tone={swap ? 'orange' : 'gray'} size={22} />
    <Arrow pts={[[576, 69], [660, 69]]} width={3} />
    <T x={618} y={58} size={14} weight={600} color={MUTED}>đọc</T>
    <Box x={668} y={42} w={150} h={54} t="Head 9.9" tone="green" size={17} />
    <T x={86} y={150} size={16} color={MUTED} anchor="middle">tổng trên stream</T>
    <Box x={490} y={134} w={80} h={54} t="7" tone="gray" size={22} />
    <path d="M 160 145 H 478" stroke="#CBD5E1" strokeWidth={2} strokeDasharray="4 5" />
    <Arrow pts={[[576, 161], [660, 161]]} width={3} />
    <Box x={668} y={134} w={150} h={54} t="Khối khác" sub="đọc như cũ" tone="gray" size={16} />
    <Note y={236}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const CountFig = () => (
  <Fig h={232} label="157 nơi ghi gồm embedding, 144 head và 12 MLP. Mỗi head có ba cửa đọc là query, key và value. Tổng cộng khoảng 32 nghìn đường nối">
    <T x={150} y={22} size={16}>157 nơi ghi</T>
    {([['Embedding', '1'], ['Head', '144'], ['MLP', '12']] as const).map(([t, n], i) => <Box key={t} x={40} y={38 + i * 52} w={220} h={42} t={`${n}  ${t}`} tone="gray" size={16} />)}
    <Arrow pts={[[272, 112], [352, 112]]} width={3} />
    <T x={490} y={22} size={16}>Mỗi head đọc ba lần</T>
    {['query', 'key', 'value'].map((t, i) => <Box key={t} x={380} y={38 + i * 52} w={220} h={42} t={t} tone={(['amber', 'pink', 'teal'] as const)[i]} size={16} />)}
    <Arrow pts={[[612, 112], [672, 112]]} width={3} />
    <T x={782} y={108} size={34} weight={800} color={DEEP_BLUE}>≈ 32 000</T>
    <T x={782} y={136} size={16} color={DEEP_BLUE}>đường nối</T>
    <Note y={224}>Mỗi chỗ đọc nối với mọi khối đứng trước nó. Đồ thị nhỏ ở các trang khác gộp query, key, value làm một</Note>
  </Fig>
);

const NodeEdgeFig = ({ edge }: { edge?: boolean }) => (
  <Fig h={250} label={edge ? 'Cắt đường 8.6 tới 9.9. Chỉ 9.9 nhận vector mới, head 10.7 và output vẫn nhận vector cũ' : 'Chép output của 8.6. Mọi khối phía sau gồm 9.9, 10.7 và output đều nhận vector mới'}>
    <Box x={90} y={92} w={150} h={58} t="Head 8.6" tone="orange" size={17} />
    {['Head 9.9', 'Head 10.7', 'Output'].map((n, i) => {
      const on = !edge || i === 0;
      const y = 14 + i * 78;
      return (
        <g key={n}>
          <Arrow pts={[[248, 121], [520, y + 28]]} color={on ? TONES.orange.stroke : '#CBD5E1'} width={on ? 4.4 : 2.4} />
          <Box x={528} y={y} w={250} h={56} t={n} sub={on ? 'nhận vector của câu đảo vai' : 'nhận vector cũ'} tone={on ? 'orange' : 'gray'} size={16} />
        </g>
      );
    })}
  </Fig>
);

const ThresholdFig = () => (
  <Fig h={282} label="Cắt từng đường nối thì hiệu logit đổi bao nhiêu. 9.9 tới output 4.00, 5.5 tới 8.6 0.80, 8.6 tới 9.9 0.53, 3.0 tới 8.6 0.19, ba đường còn lại dưới 0.1. Ngưỡng 0.1 giữ bốn đường">
    {([['9.9 → output', 4], ['5.5 → 8.6', 0.8], ['8.6 → 9.9', 0.53], ['3.0 → 8.6', 0.19], ['8.6 → output', 0.06], ['5.5 → 9.9', 0.03], ['3.0 → 9.9', 0.013]] as const).map(([t, v], i) => {
      const y = 8 + i * 34;
      const on = v > 0.1;
      const w = Math.max(3, Math.min(v, 1) * 420);
      return (
        <g key={t}>
          <T x={230} y={y + 19} anchor="end" size={16} weight={on ? 800 : 500} color={on ? DEEP_BLUE : MUTED}>{t}</T>
          <rect x={246} y={y} width={w} height={25} rx={7} fill={on ? DEEP_BLUE : '#94A3B8'} opacity={on ? 0.75 : 0.5} />
          {v > 1 && <path d={`M 636 ${y - 3} l -9 31 M 646 ${y - 3} l -9 31`} stroke="#FFFFFF" strokeWidth={4} />}
          <T x={on ? 256 + w : 300} y={y + 19} anchor="start" size={16} weight={on ? 800 : 500} color={on ? DEEP_BLUE : MUTED}>{v < 0.02 ? 'dưới 0.02' : v.toFixed(2)}</T>
        </g>
      );
    })}
    <path d="M 288 2 V 246" stroke={TONES.red.stroke} strokeWidth={2.4} strokeDasharray="6 5" />
    <T x={440} y={222} anchor="start" size={15} color={TONES.red.text}>đường đỏ là ngưỡng 0.1</T>
    <Note y={274}>Hiệu logit đổi bao nhiêu khi cắt. Cắt đường đầu thì từ 2.66 xuống −1.34, thanh vẽ ngắn lại cho vừa hình</Note>
  </Fig>
);

const YearFig = () => (
  <Fig h={176} label="The war lasted from the year 1732 to the year 17. Hai chữ số kế tiếp phải lớn hơn 32">
    <T x={450} y={34} size={20}>The war lasted from the year 17<tspan fill={TONES.orange.text} fontWeight={800}>32</tspan> to the year 17<tspan fill={TONES.green.text} fontWeight={800}>__</tspan></T>
    <T x={450} y={62} size={14} weight={500} color={MUTED}>Cuộc chiến kéo dài từ năm 1732 tới năm 17__</T>
    <path d="M 110 112 H 790" stroke="#94A3B8" strokeWidth={2} />
    <path d={`M ${110 + 33 * 6.8} 112 H 790`} stroke={TONES.green.stroke} strokeWidth={9} />
    {[0, 32, 99].map((v) => <T key={v} x={110 + v * 6.8} y={142} size={15} color={v === 32 ? TONES.orange.text : MUTED}>{String(v).padStart(2, '0')}</T>)}
    <T x={560} y={98} size={16} color={TONES.green.text}>hợp lý, từ 33 trở lên</T>
    <Note y={170}>Ví dụ của Hanna và cộng sự, 2023</Note>
  </Fig>
);

export const DISCOVERY_SLIDES = {
  'dc-slow': slide(<>Circuit IOI được tìm bằng tay. Mỗi bước phải tự nghĩ xem nên thử gì, rồi chạy lại mô hình cả trăm lần. Việc này <B>rất lâu và dễ bỏ sót</B>.</>, <ByHandFig />),
  'dc-graph': slide(<>Muốn máy làm thay, ta xem mô hình như một <B>đồ thị</B>. Mỗi khối là một nút, và đường nối nghĩa là khối sau đọc thứ mà khối trước đã ghi.</>, <GraphFig note="Bốn head của circuit IOI, chỉ là một phần nhỏ của đồ thị GPT-2" />),
  'dc-term': slide(<>Residual stream là tổng của mọi thứ đã được ghi. Vì vậy đường nối từ 8.6 tới 9.9 chính là <B>một số hạng</B> trong tổng mà 9.9 đọc.</>, <SumFig />),
  'dc-node': slide(<>Từ đầu chương tới giờ ta chép cả output của một head. Khi đó <B>mọi khối phía sau</B> đều nhận vector mới, nên chưa biết nó nối thẳng với khối nào.</>, <NodeEdgeFig />),
  'dc-edge': slide(<>Giờ ta chỉ đổi vector ở <B>một đường nối</B>. Head 9.9 nhận vector của câu đảo vai, còn các khối khác vẫn nhận vector cũ. Cách này gọi là path patching.</>, <NodeEdgeFig edge />),
  'dc-edge-sum': slide(<>Làm được vậy vì ta biết từng số hạng. Lúc 9.9 đọc, ta lấy phần cũ của 8.6 ra khỏi tổng rồi <B>đặt phần mới vào</B>, chỉ riêng cho 9.9.</>, <SumFig swap />),
  'dc-try': slide(<>Cắt một đường nối là cho nó mang vector của câu đảo vai. Cắt đường 8.6 tới 9.9 thì hiệu logit giảm từ 2.66 xuống 2.13, còn cắt đường 3.0 tới 9.9 thì <B>gần như không đổi</B>.</>, (
    <GraphFig values lit={['8.6>9.9']} only={['8.6>9.9', '3.0>9.9']} note="Số là hiệu logit sau khi cắt đường đó, trung bình 32 câu IOI" />
  )),
  'dc-count': slide(<>GPT-2 small có <B>khoảng 32 000 đường nối</B>. Nhiều như vậy là vì mỗi head có ba chỗ nhận, query, key và value, và mỗi chỗ đọc mọi khối trước đó.</>, <CountFig />),
  'dc-acdc': slide(<>Conmy và cộng sự (2023) để máy <B>thử cắt lần lượt</B> từng đường nối, đi ngược từ output về đầu. Cách này tên là ACDC, viết tắt của Automatic Circuit DisCovery.</>, (
    <GraphFig values cut="8.6>out" only={['8.6>out']} note="Đang thử cắt đường từ 8.6 thẳng tới output, hiệu logit từ 2.66 thành 2.72" />
  )),
  'dc-threshold': slide(<>Cắt xong mà câu trả lời đổi ít hơn một <B>ngưỡng</B> thì bỏ hẳn đường đó, đổi nhiều hơn thì giữ lại. Ngưỡng do người dùng chọn, ở đây là 0.1.</>, <ThresholdFig />),
  'dc-kept': slide(<>Trong bảy đường, bốn đường được giữ. Chúng vẽ lại đúng thứ ta đã tìm bằng tay, từ <B>head tìm tên lặp</B> qua 8.6 tới 9.9 rồi ra câu trả lời.</>, (
    <GraphFig gone={['3.0>9.9', '5.5>9.9', '8.6>out']} lit={['3.0>8.6', '5.5>8.6', '8.6>9.9', '9.9>out']} note="Cắt cả ba đường kia cùng lúc, hiệu logit vẫn còn 2.68" />
  )),
  'dc-tradeoff': slide(<>Kết quả phụ thuộc vào ngưỡng. Ngưỡng cao thì mất những đường yếu mà có thật, như 3.0 tới 8.6. Ngưỡng thấp thì <B>giữ quá nhiều</B>, khó đọc.</>, (
    <Table size={17} head={['Ngưỡng', 'Số đường giữ lại', 'Mất đường 3.0 → 8.6']} rows={[['0.05', '5 trong 7', 'không'], ['0.1', <Hot key="a">4 trong 7</Hot>, 'không'], ['0.3', '3 trong 7', 'có'], ['1', '1 trong 7', 'có']]} />
  )),
  'dc-year': slide(<>Để kiểm ACDC, ta cho nó tìm lại một circuit người đã tìm bằng tay. Circuit của Hanna và cộng sự (2023) giúp GPT-2 chọn <B>năm kết thúc sau năm bắt đầu</B>.</>, <YearFig />),
  'dc-found': slide(<>Trên bài toán đó, ACDC giữ lại 68 trong khoảng 32 000 đường nối. <B>Tất cả 68 đường</B> đều đã có trong circuit tìm bằng tay.</>, (
    <Fig h={150} label="Trong khoảng 32 nghìn đường nối, ACDC giữ 68, tất cả đều có trong circuit tìm bằng tay">
      <rect x={60} y={20} width={780} height={44} rx={10} fill="#E2E8F0" />
      <rect x={60} y={20} width={5} height={44} rx={2} fill={DEEP_BLUE} />
      <T x={450} y={49} size={17} color={MUTED}>khoảng 32 000 đường nối</T>
      <Arrow pts={[[62, 100], [62, 70]]} color={DEEP_BLUE} width={3} />
      <T x={78} y={106} anchor="start" size={18} weight={800} color={DEEP_BLUE}>68 đường được giữ, khoảng 0.2%</T>
      <Note y={144}>Conmy và cộng sự, 2023</Note>
    </Fig>
  )),
  'dc-known': slide(<>ACDC thay người làm phần thử lặp đi lặp lại. Nó vẫn <B>không cho biết</B> mỗi đường nối mang thông tin gì, phần đó người đọc phải tự tìm hiểu.</>, (
    <Known rows={[
      ['Cắt được từng đường nối, không chỉ từng head', 'Đường nối giữ lại đang chuyển thông tin gì'],
      ['ACDC giữ đường nào làm câu trả lời đổi nhiều hơn ngưỡng', 'Nên đặt ngưỡng bao nhiêu'],
      ['Với bài toán chọn năm, cả 68 đường giữ lại đều có trong circuit tìm bằng tay', 'Mỗi đường một lần chạy, có cách nào nhanh hơn không'],
    ]} />
  )),
  'dc-sources': slide(<>Các số trên đồ thị nhỏ do khóa học đo trên 32 câu IOI. Kết quả của ACDC và circuit về năm lấy từ <B>các nguồn sau</B>.</>, (
    <Sources items={[
      ['Conmy và cộng sự, 2023', 'Towards Automated Circuit Discovery for Mechanistic Interpretability'],
      ['Hanna và cộng sự, 2023', 'How does GPT-2 compute greater-than?'],
      ['Wang và cộng sự, 2022', 'Interpretability in the Wild'],
    ]} />
  )),
};

// ── 4.10 Ước lượng bằng gradient ──

const RunsFig = () => (
  <Fig h={168} label="Thử thật 144 head cần 144 lần chạy. Thử 32 nghìn đường nối cần 32 nghìn lần chạy">
    <Bars x={60} y={12} labelW={270} w={400} h={42} gap={20} full={32000} best={1} tone="gray" bestTone="orange" fmt={(v) => `${v > 1000 ? '≈ 32 000' : v} lần chạy`} items={[['Chép từng head', 144], ['Cắt từng đường nối', 32000]]} />
    <Note y={158}>Số lần chạy GPT-2 small cho một bài toán</Note>
  </Fig>
);

const WithRespectFig = ({ on }: { on: 0 | 1 }) => (
  <Fig h={236} label="Khi train, gradient cho biết loss đổi bao nhiêu nếu nhích một trọng số. Ở đây trọng số đứng yên, gradient cho biết hiệu logit đổi bao nhiêu nếu nhích một số trong activation">
    {([['Khi train', 'nhích một trọng số', 'loss đổi bao nhiêu', 'Trọng số', 'Activation'], ['Ở bài này', 'nhích một số trong activation', 'hiệu logit đổi bao nhiêu', 'Activation', 'Trọng số']] as const).map(([t, a, b, move, still], i) => {
      const x = i * 460;
      return (
        <g key={t} opacity={on === i ? 1 : 0.24}>
          <T x={x + 215} y={22} size={18} weight={800} color={on === i ? DEEP_BLUE : undefined}>{t}</T>
          <Box x={x + 10} y={42} w={200} h={54} t={move} sub="được nhích thử" tone="blue" size={16} />
          <Box x={x + 222} y={42} w={200} h={54} t={still} sub={i ? 'đứng yên' : 'tính ra từ đó'} tone="gray" size={16} />
          <T x={x + 215} y={134} size={16} color={MUTED}>{a}</T>
          <Arrow pts={[[x + 215, 144], [x + 215, 172]]} />
          <T x={x + 215} y={198} size={17} weight={800}>{b}</T>
        </g>
      );
    })}
    <path d="M 445 10 V 216" stroke="#E2E8F0" strokeWidth={2} />
  </Fig>
);

const NudgeFig = () => (
  <Fig h={208} label="Nhích số thứ nhất thêm 0.1 thì hiệu logit tăng 0.05, nên gradient của số đó là 0.5. Nếu số đó tăng 1 thì đoán hiệu logit tăng 0.5">
    {([['nhích thử', '1', '1.1', '+0.1', '+0.05', 'đo được'], ['đoán xa hơn', '1', '2', '+1', '+0.5', 'gấp 10 lần']] as const).map(([t, a, b, d, out, note], i) => {
      const y = 24 + i * 84;
      const c = i ? DEEP_BLUE : DARK_INK;
      return (
        <g key={t}>
          <T x={156} y={y + 32} anchor="end" size={17} color={i ? DEEP_BLUE : undefined}>{t}</T>
          <Box x={180} y={y} w={76} h={50} t={a} tone="gray" size={19} />
          <Arrow pts={[[262, y + 25], [372, y + 25]]} />
          <T x={317} y={y + 16} size={16} weight={800} color={c}>{d}</T>
          <Box x={378} y={y} w={76} h={50} t={b} tone={i ? 'blue' : 'gray'} size={19} />
          <T x={496} y={y + 32} anchor="start" size={16} color={MUTED}>hiệu logit</T>
          <T x={590} y={y + 33} anchor="start" size={22} weight={800} color={c}>{out}</T>
          <T x={690} y={y + 32} anchor="start" size={16} color={MUTED}>{note}</T>
        </g>
      );
    })}
    <Note y={200}>{ILLUSTRATIVE}. Gradient của số này là 0.05 / 0.1 = 0.5</Note>
  </Fig>
);

const EstimateFig = () => (
  <Fig h={196} label="Vector sạch 2, 1 trừ vector hỏng 1, 3 được 1, −2. Nhân vô hướng với gradient 0.5, −0.1 được 0.7">
    {([['vector sạch', ['2', '1'], 30, 'green'], ['vector hỏng', ['1', '3'], 210, 'orange'], ['phần chênh', ['1', '−2'], 390, 'blue'], ['gradient', ['0.5', '−0.1'], 570, 'gray']] as const).map(([t, v, x, tone]) => (
      <g key={t}>
        <T x={x + 60} y={22} color={TONES[tone].text}>{t}</T>
        <Vec x={x} y={36} v={v} tone={tone} />
      </g>
    ))}
    {([['−', 180], ['=', 360], ['·', 540], ['=', 720]] as const).map(([s, x]) => <T key={x} x={x} y={65} size={24}>{s}</T>)}
    <T x={796} y={67} size={26} weight={800} color={DEEP_BLUE}>0.7</T>
    <T x={450} y={126} size={18}>1 × 0.5 + (−2) × (−0.1) = 0.7</T>
    <Note y={172}>Số chỉ để minh họa. Chia cho quãng đường giữa hai câu thì ra mức khôi phục, như ở bài 4.3</Note>
  </Fig>
);

const OnceFig = () => (
  <Fig h={252} label="Chạy xuôi một lần, rồi chạy ngược một lần từ hiệu logit. Lần chạy ngược để lại gradient ở output của cả 144 head">
    <Arrow pts={[[60, 66], [720, 66]]} width={5} />
    <T x={60} y={44} anchor="start" size={16}>chạy câu hỏng</T>
    <Box x={728} y={40} w={150} h={52} t="hiệu logit" tone="gray" size={17} />
    {Array.from({ length: 6 }, (_, i) => (
      <g key={i}>
        <Box x={96 + i * 100} y={106} w={84} h={42} t={['0.0', '0.1', '0.2', '…', '11.10', '11.11'][i]} tone={i === 3 ? 'plain' : 'green'} size={15} />
        {i !== 3 && <Arrow pts={[[138 + i * 100, 190], [138 + i * 100, 154]]} color={DEEP_BLUE} width={3} />}
      </g>
    ))}
    <path d="M 803 98 V 194 H 80" fill="none" stroke={DEEP_BLUE} strokeWidth={5} />
    <T x={60} y={222} anchor="start" size={16} weight={800} color={DEEP_BLUE}>chạy ngược một lần, mỗi head nhận gradient của nó</T>
    <Note y={246}>Câu sạch cũng chạy xuôi một lần, để lưu vector của nó</Note>
  </Fig>
);

const curve = (v: number) => 0.22 + 0.55 * v - 0.14 * v * v;

const TangentFig = () => (
  <Fig h={292} label="Hiệu logit thật là một đường cong. Gradient cho đường thẳng tiếp xúc tại câu hỏng, kéo tới câu sạch thì ra ước lượng gần với giá trị đo thật">
    <Plot x={170} y={30} w={480} h={200} xs={[0, 1.08]} ys={[0, 0.85]} yLabel="hiệu logit" curves={[{ f: curve }, { f: (v) => 0.22 + 0.55 * v, color: TONES.orange.stroke, dash: '8 6' }]} />
    <T x={170} y={252} size={15} color={TONES.orange.text}>vector hỏng</T>
    <T x={170 + 480 / 1.08} y={252} size={15} color={TONES.green.text}>vector sạch</T>
    <circle cx={170} cy={230 - (0.22 / 0.85) * 200} r={7} fill={DARK_INK} />
    <T x={184} y={208} anchor="start" size={14} weight={600} color={MUTED}>tính gradient ở đây</T>
    {([[0.77, 'ước lượng', 'orange', 0], [curve(1), 'đo thật', 'blue', 12]] as const).map(([v, t, tone, dy]) => (
      <g key={t}>
        <circle cx={170 + 480 / 1.08} cy={230 - (v / 0.85) * 200} r={8} fill={TONES[tone].stroke} />
        <T x={668} y={230 - (v / 0.85) * 200 + 4 + dy} anchor="start" size={17} weight={800} color={TONES[tone].text}>{t}</T>
      </g>
    ))}
    <Note y={284}>Hình chỉ để minh họa. Trục ngang là đi dần từ vector hỏng tới vector sạch</Note>
  </Fig>
);

const AgreeFig = () => {
  const px = (v: number) => 250 + (v + 0.4) * 560;
  const py = (v: number) => 270 - (v + 0.4) * 340;
  return (
    <Fig h={330} label="Mỗi chấm là một head, trục ngang là mức khôi phục đo thật, trục dọc là ước lượng. Các chấm nằm sát đường chéo">
      <path d={`M 250 16 V 270 H ${px(0.32)}`} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
      <path d={`M ${px(-0.4)} ${py(-0.4)} L ${px(0.32)} ${py(0.32)}`} stroke="#94A3B8" strokeWidth={1.8} strokeDasharray="6 5" />
      {[-0.4, 0, 0.3].map((v) => <T key={v} x={px(v)} y={290} size={14} weight={600} color={MUTED}>{String(v).replace('-', '−')}</T>)}
      {[0, 0.3].map((v) => <T key={v} x={240} y={py(v) + 5} anchor="end" size={14} weight={600} color={MUTED}>{v}</T>)}
      <T x={px(0.32) + 10} y={274} anchor="start" size={14} weight={600} color={MUTED}>đo thật</T>
      <T x={262} y={20} anchor="start" size={14} weight={600} color={MUTED}>ước lượng</T>
      <Dots data={ATTRIBUTION} px={px} py={py} named={{ '10.7': ['blue', 12, 14], '8.10': ['blue', 12, 12], '5.5': ['blue', 12, 14], '9.9': ['blue', -12, 0] }} />
      <Note y={322}>Mức khôi phục, 32 câu IOI. Mười head mạnh nhất theo hai cách trùng nhau cả mười</Note>
    </Fig>
  );
};

/** Agreement with the circuits found by hand, area under the ROC curve; ACDC is the KL divergence version, its better one. */
const SyedFig = () => (
  <Fig h={262} label="Độ khớp với circuit tìm bằng tay. IOI, ước lượng 0.904 và ACDC 0.868. Chọn năm, 0.896 và 0.849. Docstring, 0.976 và 0.982">
    {([['IOI', 0.904, 0.868], ['Chọn năm', 0.896, 0.849], ['Docstring', 0.976, 0.982]] as const).map(([t, eap, acdc], i) => (
      <g key={t}>
        <T x={190} y={42 + i * 72} anchor="end" size={17}>{t}</T>
        {([['Ước lượng', eap], ['ACDC', acdc]] as const).map(([m, v], k) => (
          <g key={m}>
            <T x={296} y={30 + i * 72 + k * 26} anchor="end" size={14} weight={k ? 500 : 800} color={k ? MUTED : DEEP_BLUE}>{m}</T>
            <rect x={308} y={16 + i * 72 + k * 26} width={v * 440} height={20} rx={5} fill={k ? '#B6C2D2' : DEEP_BLUE} />
            <T x={318 + v * 440} y={31 + i * 72 + k * 26} anchor="start" size={15} weight={k ? 500 : 800} color={k ? MUTED : DEEP_BLUE}>{v.toFixed(2)}</T>
          </g>
        ))}
      </g>
    ))}
    <Note y={234}>Độ khớp với circuit tìm bằng tay (AUC), 1 là khớp hoàn toàn. Syed và cộng sự, 2023</Note>
    <Note y={255}>Docstring là bài toán viết tiếp phần mô tả của một hàm Python</Note>
  </Fig>
);

const FailFig = () => (
  <Fig h={302} label='Chép cả ô ở chữ John thứ hai. Đo thật ở các lớp đầu là 1.00, còn ước lượng bằng gradient chỉ quanh 0, cao nhất 0.41 ở lớp 6'>
    <LayerLines lo={-0.2} lines={[
      { t: 'đo thật', at: [2, 0.8], tone: 'gray', v: SUBJECT },
      { t: 'ước lượng', at: [2.4, 0.18], tone: 'orange', dash: '7 5', v: [-0.04, -0.03, 0.02, 0.05, 0.06, 0.23, 0.41, 0.34, 0.15, -0.13, -0.16, -0.09] },
    ]} />
    <Note y={296}>Trục đứng là mức khôi phục khi chép cả ô, như ở bài 4.6</Note>
  </Fig>
);

/** Recovery on the way from the corrupted to the clean vector, in steps of a tenth. */
const WALK = [0, 0, 0.01, 0.05, 0.15, 0.43, 0.79, 0.92, 0.97, 0.99, 1];

const WhyFailFig = () => {
  const px = (i: number) => 190 + i * 46;
  const py = (v: number) => 222 - v * 180;
  return (
    <Fig h={292} label="Đi dần từ vector hỏng tới vector sạch. Nửa đầu mức khôi phục gần như bằng 0, giữa đường mới tăng vọt lên gần 1. Đường thẳng kẻ từ điểm đầu thì nằm ngang">
      <path d={`M 190 28 V 222 H ${px(10) + 24}`} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
      {[0, 0.5, 1].map((v) => <T key={v} x={178} y={py(v) + 5} anchor="end" size={14} weight={600} color={MUTED}>{v}</T>)}
      <path d={WALK.map((v, i) => `${i ? 'L' : 'M'} ${px(i)} ${py(v)}`).join(' ')} fill="none" stroke={DEEP_BLUE} strokeWidth={3.6} strokeLinejoin="round" />
      {WALK.map((v, i) => <circle key={i} cx={px(i)} cy={py(v)} r={4.5} fill={DEEP_BLUE} />)}
      <path d={`M ${px(0)} ${py(0)} L ${px(10)} ${py(-0.03)}`} stroke={TONES.orange.stroke} strokeWidth={3.4} strokeDasharray="8 6" />
      <T x={px(10) + 18} y={py(1) + 6} anchor="start" size={17} weight={800} color={DEEP_BLUE}>đo thật</T>
      <T x={px(10) + 30} y={py(0) + 8} anchor="start" size={17} weight={800} color={TONES.orange.text}>ước lượng</T>
      <T x={px(0)} y={250} size={15} color={MUTED}>vector hỏng</T>
      <T x={px(10)} y={250} size={15} color={MUTED}>vector sạch</T>
      <Note y={284}>"John" thứ hai, trước lớp 0. Trục đứng là mức khôi phục</Note>
    </Fig>
  );
};

export const ATTRIBUTION_SLIDES = {
  'gp-problem': slide(<>Với activation patching, muốn thử một chỗ thì phải chạy mô hình một lần. Riêng GPT-2 small đã có 32 000 đường nối, mô hình lớn hơn thì <B>gần như không làm nổi</B>.</>, <RunsFig />),
  'gp-train': slide(<>Ta có sẵn một công cụ trả lời "nếu nhích chỗ này thì kết quả đổi bao nhiêu", đó là <B>gradient</B>. Khi train, nó được tính theo từng trọng số.</>, <WithRespectFig on={0} />),
  'gp-activation': slide(<>Ở đây trọng số đứng yên. Ta tính gradient theo <B>activation</B>, tức là hỏi nếu một số trong vector nhích lên một chút thì hiệu logit đổi bao nhiêu.</>, <WithRespectFig on={1} />),
  'gp-nudge': slide(<>Với một số thì phép tính rất đơn giản. Biết nhích 0.1 làm hiệu logit tăng 0.05, ta <B>đoán</B> tăng hẳn 1 sẽ làm nó tăng 0.5, mà không cần chạy lại.</>, <NudgeFig />),
  'gp-estimate': slide(<>Với cả vector, ta lấy phần chênh giữa hai câu, <B>nhân với gradient ở từng số</B> rồi cộng lại. Kết quả là ước lượng cho việc chép vector sạch vào.</>, (
    <div className="space-y-4">
      <Formula tex="\text{ước lượng} = (\text{vector sạch} - \text{vector hỏng}) \cdot \text{gradient}" />
      <EstimateFig />
    </div>
  )),
  'gp-once': slide(<>Cách này gọi là <B>attribution patching</B>. Nó chạy xuôi hai câu để lấy vector, rồi chạy ngược một lần để lấy gradient. Cả 144 head dùng chung ba lần chạy đó.</>, <OnceFig />),
  'gp-tangent': slide(<>Gradient chỉ đúng ở gần chỗ tính. Ước lượng là đi theo <B>đường thẳng</B>, còn hiệu logit thật đi theo đường cong, nên hai bên có thể lệch nhau.</>, <TangentFig />),
  'gp-agree': slide(<>Lệch nhiều hay ít thì phải đo. Trên 32 câu IOI, ta chép thật từng head rồi so với ước lượng. Các chấm nằm <B>sát đường chéo</B>, nên hai cách gần như trùng nhau.</>, <AgreeFig />),
  'gp-time': slide(<>Kết quả gần như nhau, nhưng thời gian thì khác hẳn. Chép thật cả 144 head mất hơn hai phút, còn ước lượng mất khoảng ba giây, tức là <B>nhanh hơn khoảng 40 lần</B>.</>, (
    <Fig h={168} label="Chép thật 144 head mất 136 giây, ước lượng mất 3.1 giây">
      <Bars x={60} y={12} labelW={250} w={430} h={42} gap={20} full={136} best={1} tone="gray" bestTone="blue" fmt={(v) => `${v} giây`} items={[['Chép thật 144 head', 136], ['Ước lượng một lần', 3.1]]} />
      <Note y={158}>32 câu, chạy trên CPU của một máy tính cá nhân</Note>
    </Fig>
  )),
  'gp-fail': slide(<>Giờ thử một thay đổi lớn hơn nhiều, là chép cả ô ở "John" thứ hai. Ở các lớp đầu, đo thật được 1.00 mà ước lượng nói <B>gần như không có gì</B>.</>, <FailFig />),
  'gp-why': slide(<>Ta đi dần từ vector hỏng tới vector sạch. Ở đoạn đầu, nhích một chút chưa đổi được gì, nên <B>gradient gần bằng 0</B> và không báo trước bước nhảy phía sau.</>, <WhyFailFig />),
  'gp-use': slide(<>Vì vậy người ta thường dùng hai bước. Ước lượng để <B>lọc nhanh</B> mọi chỗ, rồi chép thật ở những chỗ nổi bật để kiểm lại.</>, (
    <Table size={17} head={['', 'Ước lượng', 'Chép thật']} rows={[
      ['Số lần chạy', 'hai lần xuôi, một lần ngược', 'mỗi chỗ một lần'],
      ['Độ tin cậy', 'có thể sai khi thay đổi lớn', 'đúng với cặp câu đang xét'],
      ['Dùng để', <Hot key="a">lọc 32 000 chỗ còn vài chục</Hot>, <Hot key="b">kiểm lại vài chục chỗ đó</Hot>],
    ]} />
  )),
  'gp-syed': slide(<>Ước lượng dùng được cho cả đường nối. Syed và cộng sự (2023) thử trên ba bài toán, và nó tìm lại circuit <B>tốt hơn hoặc ngang ACDC</B>.</>, <SyedFig />),
  'gp-known': slide(<>Attribution patching cho ta thử rất nhiều chỗ cùng lúc. Đổi lại, ước lượng <B>có thể sai mà không báo trước</B>, nên chỗ quan trọng vẫn phải chép thật.</>, (
    <Known rows={[
      ['Một lần chạy ngược cho ước lượng ở mọi head', 'Khi nào ước lượng sai mà không ai biết'],
      ['Với từng head ở IOI, ước lượng gần trùng với đo thật', 'Vì sao ở docstring nó lệch nhiều (Syed và cộng sự, 2023)'],
      ['Với cả ô ở lớp đầu, ước lượng sai hẳn', 'Cách ước lượng nào chịu được thay đổi lớn'],
    ]} />
  )),
  'gp-sources': slide(<>Các phép so trên 144 head và trên cả ô do khóa học đo, và bạn sẽ <B>chạy lại ở lab 4.11</B>. Ý tưởng ban đầu là của nguồn thứ nhất.</>, (
    <Sources items={[
      ['Nanda, 2023', 'Attribution Patching, Activation Patching At Industrial Scale'],
      ['Syed và cộng sự, 2023', 'Attribution Patching Outperforms Automated Circuit Discovery'],
    ]} />
  )),
};
