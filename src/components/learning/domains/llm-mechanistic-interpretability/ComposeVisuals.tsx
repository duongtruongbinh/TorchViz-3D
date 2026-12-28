// Chapter 3, lesson 3.1: how a head uses what an earlier head wrote.
// Every number without the note "chỉ để minh họa" was measured on GPT-2 small or is cited.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Fig, Grid, MUTED, slide, Sources, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { GptMap } from './GptMap';
import { Hot, ILLUSTRATIVE, Known, Mat, Note, Ray, TableNote } from './shared';

const Sub = ({ k }: { k: 'Q' | 'K' | 'V' | 'O' }) => <>W<sub>{k}</sub></>;

const GapFig = () => (
  <Fig h={176} label="Điểm chú ý của Window khi head 7.10 đọc Oliver. Theo bảng QK là 1.4, khi chạy câu Oliver là 6.7">
    <Bars x={60} y={10} labelW={230} w={440} h={42} gap={18} full={7} best={1} tone="blue" fmt={(v) => v.toFixed(1)} items={[['theo bảng QK', 1.4], ['khi chạy câu Oliver', 6.7]]} />
    <Note y={162}>Đã trừ trung bình của 16 token, nên 0 là bằng một token bình thường</Note>
  </Fig>
);

/** Two token streams. `on` lights the matrix that receives the extra part and the stream it was written on. */
const ReadsFig = ({ on }: { on?: 'Q' | 'K' | 'V' }) => {
  const yA = 66;
  const yB = 216;
  const lit = (k: 'Q' | 'K' | 'V') => on === undefined || on === k;
  return (
    <Fig h={272} label="Kênh của Window qua W_K và W_V, kênh của Oliver cuối qua W_Q. Query so với key ra mức chú ý, value được mang sang kênh của Oliver cuối">
      {([[yA, 'Window', 'token được nhìn'], [yB, 'Oliver', 'token đang đọc']] as const).map(([y, t, sub]) => (
        <g key={t}>
          <Box x={10} y={y - 21} w={98} h={42} t={t} tone="plain" size={16} />
          <T x={59} y={y + 40} size={14} weight={500} color={MUTED}>{sub}</T>
          <Arrow pts={[[112, y], [888, y]]} width={5} />
        </g>
      ))}
      {([['K', 220, yA, 'key', 'pink'], ['V', 470, yA, 'value', 'teal'], ['Q', 220, yB, 'query', 'amber']] as const).map(([k, x, y, t, tone]) => {
        const up = k === 'Q';
        return (
          <g key={k} opacity={lit(k) ? 1 : 0.3}>
            <Arrow pts={[[x, y], [x, y + (up ? -26 : 26)]]} width={2.4} head={false} />
            <Box x={x - 76} y={up ? y - 66 : y + 26} w={152} h={40} t={<><Mat k={k} />{`  ra ${t}`}</>} tone={tone} size={16} />
          </g>
        );
      })}
      <Arrow pts={[[300, 112], [338, 112], [338, 130]]} width={2} />
      <Arrow pts={[[300, 170], [338, 170], [338, 152]]} width={2} />
      <T x={350} y={146} size={15} anchor="start">mức chú ý</T>
      <Arrow pts={[[432, 141], [600, 141]]} width={2} />
      <Arrow pts={[[550, 112], [650, 112], [650, 124]]} width={2} />
      <Box x={604} y={126} w={92} h={34} t="nhân" tone="gray" size={15} />
      <Arrow pts={[[650, 162], [650, yB - 6]]} color={TONES.green.stroke} width={3} />
      <T x={664} y={192} size={15} anchor="start" color={TONES.green.text}>cộng vào "Oliver" cuối</T>
    </Fig>
  );
};

const StackFig = () => {
  const parts: ReadonlyArray<readonly [string, boolean]> = [['embedding của "Window" và vị trí', false], ['các khối ở lớp 0 đến 3 ghi', false], ['head 4.11 ghi', true], ['các khối khác ở lớp 4 đến 6 ghi', false]];
  return (
    <Fig h={252} label="Vector ở chữ Window khi tới lớp 7 gồm embedding, phần của lớp 0 đến 3, phần head 4.11 ghi và phần của các khối khác. Head 7.10 lấy key và value từ cả tổng này">
      <T x={230} y={18} size={16}>Vector của "Window", ngay trước lớp 7</T>
      {parts.map(([t, on], i) => <Box key={t} x={70} y={184 - i * 50} w={320} h={44} rx={8} t={t} tone={on ? 'blue' : 'gray'} size={15.5} />)}
      <Arrow pts={[[398, 131], [560, 131]]} width={4} />
      <T x={479} y={119} size={16}>đọc cả tổng</T>
      <Box x={566} y={98} w={240} h={66} t="Head 7.10" sub="lấy key và value từ đây" tone="green" size={18} />
      <Note y={246}>Bảng QK không biết phần của lớp 1 tới lớp 6</Note>
    </Fig>
  );
};

/** One dot product before and after the extra part, for the key or for the query. */
const ChangeFig = ({ side }: { side: 'key' | 'query' }) => {
  const row = (y: number, t: string, extra: boolean) => {
    const v = extra ? ['2', '0'] : ['0', '0'];
    const q = side === 'query' ? v : ['2', '0'];
    const k = side === 'key' ? v : ['2', '0'];
    return (
      <g>
        <T x={292} y={y + 30} anchor="end" size={16}>{t}</T>
        <Vec x={320} y={y} v={q} tone={side === 'query' && extra ? 'blue' : 'amber'} pitch={62} />
        <T x={474} y={y + 30} size={20}>·</T>
        <Vec x={494} y={y} v={k} tone={side === 'key' && extra ? 'blue' : 'pink'} pitch={62} />
        <T x={650} y={y + 30} size={20}>=</T>
        <Box x={680} y={y} w={76} h={46} t={extra ? '4' : '0'} tone={extra ? 'blue' : 'gray'} size={20} />
      </g>
    );
  };
  return (
    <Fig h={214} label={side === 'key' ? 'Query là (2, 0). Key của Window lúc đầu là (0, 0) nên điểm là 0. Sau khi head trước ghi thêm, key thành (2, 0) và điểm là 4' : 'Key là (2, 0). Query của token đang đọc lúc đầu là (0, 0) nên điểm là 0. Sau khi head trước ghi thêm, query thành (2, 0) và điểm là 4'}>
      <T x={386} y={20} size={15} color={TONES.amber.text}>query của token đang đọc</T>
      <T x={574} y={20} size={15} color={TONES.pink.text}>{side === 'key' ? 'key của "Window"' : 'key'}</T>
      <T x={718} y={20} size={15}>điểm</T>
      {row(36, 'chưa ai ghi thêm', false)}
      {row(110, side === 'key' ? 'head trước ghi vào "Window"' : 'head trước ghi vào token đang đọc', true)}
      <Note y={200}>{ILLUSTRATIVE}</Note>
    </Fig>
  );
};

const TwoHopsFig = () => {
  const xs = [180, 450, 720];
  const arc = (from: number, to: number, t: string, on: boolean) => (
    <g>
      <path d={`M ${xs[from] - 14} 116 C ${xs[from] - 14} 36 ${xs[to] + 14} 36 ${xs[to] + 14} 102`} fill="none" stroke={TONES.green.stroke} strokeWidth={3.4} />
      <Arrow pts={[[xs[to] + 14, 100], [xs[to] + 14, 115]]} color={TONES.green.stroke} width={3.2} />
      <T x={(xs[from] + xs[to]) / 2} y={40} size={16} weight={on ? 800 : 500} color={TONES.green.text}>{t}</T>
    </g>
  );
  return (
    <Fig h={268} label="Head ở lớp trước, đọc Window, nhìn Oliver và ghi thông tin Oliver vào Window. Head ở lớp sau, đọc went, nhìn Window và nhận cả Window lẫn Oliver">
      {arc(1, 0, 'head ở lớp trước', false)}
      {arc(2, 1, 'head ở lớp sau', false)}
      {(['Oliver', 'Window', 'went'] as const).map((t, i) => <Box key={t} x={xs[i] - 58} y={118} w={116} h={44} t={t} tone={i === 2 ? 'gray' : 'plain'} size={18} />)}
      {([['mang: Oliver', 'plain'], ['mang: Window, Oliver', 'gray'], ['nhận: Window, Oliver', 'blue']] as ReadonlyArray<readonly [string, ToneName]>).map(([t, tone], i) => <Box key={t} x={xs[i] - 100} y={176} w={200} h={40} t={t} tone={tone} size={15.5} />)}
      <Note y={240}>"went" nhận được "Oliver" dù không head nào nhìn thẳng như vậy</Note>
    </Fig>
  );
};

/** Measuring the written part along the direction a matrix reads. */
const AlignFig = () => {
  const pane = (x: number, title: string, write: readonly [number, number], got: string, on: boolean) => (
    <g>
      <T x={x + 10} y={20} size={16}>{title}</T>
      <Ray o={[x - 60, 170]} v={[1.9, 0]} u={76} tone="pink" width={3} dash="7 5" />
      <T x={x + 92} y={176} size={15} anchor="start" color={TONES.pink.text}>hướng được đọc</T>
      <Ray o={[x - 60, 170]} v={write} u={64} tone="green" width={4.4} />
      <T x={x - 60 + write[0] * 64 + (on ? 0 : 14)} y={170 - write[1] * 64 - 12} size={15} anchor={on ? 'middle' : 'start'} color={TONES.green.text}>phần head trước ghi</T>
      <T x={x + 10} y={218} size={17} weight={800} color={on ? DEEP_BLUE : MUTED}>{got}</T>
    </g>
  );
  return (
    <Fig h={240} label="Bên trái, phần ghi nằm gần cùng hướng được đọc nên key đổi nhiều. Bên phải, phần ghi vuông góc với hướng được đọc nên key không đổi">
      {pane(210, 'gần cùng hướng', [1.7, 0.7], 'key đổi nhiều', true)}
      {pane(620, 'vuông góc', [0, 1.6], 'key không đổi', false)}
    </Fig>
  );
};

/** Two hand-sized products: the size of A·B over the sizes of A and B. */
const DegreeFig = () => {
  const mat = (x: number, y: number, m: readonly (readonly number[])[], on = false) => <Grid x={x} y={y} rows={2} cols={2} cw={44} ch={36} gap={4} size={17} cell={(i, j) => ({ t: String(m[i][j]), fill: m[i][j] ? (on ? TONES.blue.fill : TONES.gray.fill) : '#F8FAFC', color: m[i][j] ? DARK_INK : MUTED })} />;
  const row = (y: number, b: readonly (readonly number[])[], p: readonly (readonly number[])[], sum: string, out: string) => (
    <g>
      {mat(70, y, [[1, 0], [0, 0]])}
      <T x={188} y={y + 44} size={20}>·</T>
      {mat(212, y, b)}
      <T x={330} y={y + 44} size={20}>=</T>
      {mat(354, y, p)}
      <Arrow pts={[[456, y + 38], [500, y + 38]]} />
      <T x={596} y={y + 44} size={18}>{sum}</T>
      <Box x={706} y={y + 12} w={90} h={52} t={out} tone="blue" size={21} />
    </g>
  );
  return (
    <Fig h={262} label="Ma trận head trước ghi có độ lớn 1, ma trận head sau đọc có độ lớn 2. Khi khớp, tích có độ lớn 2 nên độ ghép là 1. Khi không khớp, tích bằng 0 nên độ ghép là 0">
      {([[116, 'head trước ghi'], [258, 'head sau đọc'], [400, 'tích'], [596, 'độ lớn chia nhau'], [751, 'độ ghép']] as const).map(([x, t]) => <T key={t} x={x} y={18} size={15}>{t}</T>)}
      {row(32, [[2, 0], [0, 0]], [[2, 0], [0, 0]], '2 / (1 × 2)', '1')}
      {row(136, [[0, 0], [0, 2]], [[0, 0], [0, 0]], '0 / (1 × 2)', '0')}
      <Note y={250}>{ILLUSTRATIVE}. Độ lớn là căn của tổng bình phương mọi số trong ma trận</Note>
    </Fig>
  );
};

const ComposeFig = () => (
  <Fig h={204} label="Độ ghép của head 4.11 với W_K của head 7.10 là 0.090, với W_Q là 0.042, với W_V là 0.027. Hai ma trận ngẫu nhiên cho 0.036">
    <Bars x={90} y={8} labelW={210} w={480} h={34} gap={14} full={0.1} best={0} tone="blue" items={[['vào key', 0.09], ['vào query', 0.042], ['vào value', 0.027], ['hai ma trận ngẫu nhiên', 0.036]]} fmt={(v) => v.toFixed(3)} />
  </Fig>
);

export const COMPOSITION_SLIDES = {
  'hc-open': slide(<>Chương 2 xem từng head riêng lẻ. Nhưng mỗi head đọc từ residual stream, nơi các lớp trước đã ghi thêm vào. Chương này xem <B>hai head làm việc cùng nhau</B>.</>, <GptMap on={['attention', 'stream']} />),
  'hc-question': slide(<>Ở "Oliver" cuối, head 7.10 cho "Window" 6.7 điểm, trong khi bảng QK chỉ đoán 1.4. Phần chênh phải đến từ những gì <B>các lớp trước đã ghi thêm</B> vào vector.</>, <GapFig />),
  'hc-reads': slide(<>Nhắc lại bài 1.3, lần này chú ý xem mỗi thứ lấy ở đâu. Query lấy từ <B>token đang đọc</B>. Key và value lấy từ token được nhìn.</>, <ReadsFig />),
  'hc-stack': slide(<>Khi tới lớp 7, vector của "Window" đã được các lớp trước cộng thêm nhiều phần. Ta chú ý <B>phần của head 4.11</B>, vì head này gần như chỉ nhìn token đứng ngay trước.</>, <StackFig />),
  'hc-key': slide(<>Trường hợp thứ nhất, head trước ghi vào <B>token được nhìn</B>. Phần ghi thêm làm key của token đó đổi, nên head sau tìm thấy nó. Cách ghép này gọi là K-composition.</>, <ChangeFig side="key" />),
  'hc-query': slide(<>Trường hợp thứ hai, head trước ghi vào <B>token đang đọc</B>. Query đổi, nên head sau đi tìm thứ khác. Cách ghép này gọi là Q-composition.</>, <ChangeFig side="query" />),
  'hc-value': slide(<>Trường hợp thứ ba, thứ được mang về đổi. Token được nhìn đã nhận thông tin từ một token khác, nên <B>value của nó chứa cả hai</B>. Cách ghép này gọi là V-composition.</>, <TwoHopsFig />),
  'hc-kinds': slide(<>Ba cách ghép chỉ khác nhau ở chỗ phần ghi thêm trở thành <B>input của ma trận nào</B>.</>, (
    <div>
      <Table size={16} hl={2} head={['Tên', 'Head trước ghi vào', 'Ma trận đọc phần đó', 'Điều thay đổi ở head sau']} rows={[
        ['K-composition', 'token được nhìn', <span key="k"><Sub k="K" />, ra key</span>, 'nhìn vào chỗ khác'],
        ['Q-composition', 'token đang đọc', <span key="q"><Sub k="Q" />, ra query</span>, 'nhìn vào chỗ khác'],
        ['V-composition', 'token được nhìn', <span key="v"><Sub k="V" />, ra value</span>, 'mang về thứ khác'],
      ]} />
      <TableNote>Bài 3.2 có một ví dụ thật của K-composition</TableNote>
    </div>
  )),
  'hc-align': slide(<>Có đoán được hai head ghép với nhau chỉ từ trọng số không? Phần ghi thêm chỉ có tác dụng khi nó <B>không vuông góc với hướng được đọc</B>, như ở bài 1.5.</>, <AlignFig />),
  'hc-degree': slide(<>Để so nhiều cặp head, ta cần một con số. <B>Độ ghép</B> là độ lớn của tích hai ma trận, chia cho độ lớn của từng ma trận. Nó bằng 0 khi head sau không đọc được gì.</>, <DegreeFig />),
  'hc-measure': slide(<>Tính độ ghép giữa head 4.11 và head 7.10. Chỉ <B>đường vào key</B> cao hơn hẳn mức của hai ma trận ngẫu nhiên, nên ta nghi hai head này ghép qua key.</>, <ComposeFig />),
  'hc-limits': slide(<>Nhưng độ ghép không cho biết hai head <B>trao đổi điều gì</B>. Head 4.7 có độ ghép gần bằng 4.11 dù ít nhìn token đứng trước, nên ta chưa biết nó ghi gì cho 7.10.</>, (
    <Table size={16} head={['Head', 'Độ ghép với key của 7.10', 'Mức chú ý dành cho token đứng trước']} rows={[
      ['4.11', '0.090', '0.99'],
      ['4.7', '0.086', <Hot key="b">0.16</Hot>],
    ]} />
  )),
  'hc-known': slide(<>Ta đã biết head sau <B>có thể</B> dùng phần head trước ghi. Bài sau theo dõi việc đó trên câu "Oliver Window".</>, (
    <Known rows={[
      ['Query lấy ở token đang đọc, key và value lấy ở token được nhìn', 'Head 4.11 ghi gì vào "Window" (bài 3.2)'],
      ['Phần ghi thêm có thể vào query, key hoặc value', 'Phần đó có giúp 7.10 chọn "Window" không (bài 3.2)'],
      ['Độ ghép của 4.11 với key của 7.10 cao hơn hai ma trận ngẫu nhiên', 'Mô hình có thật sự cần chúng không (chương 4)'],
    ]} />
  )),
  'hc-sources': slide(<>Các số được đo trên GPT-2 small. Ba kiểu ghép và cách đo độ ghép lấy từ nguồn thứ nhất.</>, <Sources items={[
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits'],
    ['Wang và cộng sự, 2022', 'Interpretability in the Wild, a Circuit for Indirect Object Identification in GPT-2 Small'],
  ]} />),
};
