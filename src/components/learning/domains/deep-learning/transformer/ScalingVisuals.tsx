// Lesson 1.5.18: scaling laws, pre-training objectives and large-scale training (AIO2026 section 3.3)
import { B, Bars, Box, DEEP_BLUE, Down, Fig, Frame, MUTED, Plot, slide, Sources, T, Table, Tokens, TONES, type ToneName } from './kit';
import { weightGigabytes } from './researchNumbers';

function PowerLaw() {
  return (
    <Fig h={296} label="Trên thang log, loss giảm theo đường thẳng khi tăng quy mô">
      <Plot x={170} y={40} w={560} h={200} xs={[0, 6]} ys={[0, 3.4]} xLabel="quy mô mô hình, thang log" yLabel="loss, thang log" curves={[{ f: (v) => 3 - 0.4 * v, color: DEEP_BLUE, to: 3.6 }, { f: (v) => 3 - 0.4 * v, color: '#94A3B8', dash: '7 6', from: 3.6 }]} />
      {[0.4, 1.2, 2, 2.8, 3.6].map((v) => <circle key={v} cx={170 + (v / 6) * 560} cy={240 - ((3 - 0.4 * v) / 3.4) * 200} r="6.5" fill={DEEP_BLUE} />)}
      <T x={318} y={84} anchor="start" size={15} weight={800} color={DEEP_BLUE}>đã đo</T>
      <T x={600} y={150} anchor="start" size={15} weight={800} color={MUTED}>dự đoán</T>
    </Fig>
  );
}

function Chinchilla() {
  return (
    <Fig h={250} label="Gopher có 280 tỉ tham số và 300 tỉ token, Chinchilla có 70 tỉ tham số và 1400 tỉ token">
      <T x={250} y={24} size={16} weight={800}>Số tham số</T>
      <Bars x={30} y={44} labelW={104} w={250} h={34} full={280} items={[['Gopher', 280], ['Chinchilla', 70]]} best={1} fmt={(v) => `${v} tỉ`} />
      <T x={680} y={24} size={16} weight={800}>Số token đã học</T>
      <Bars x={460} y={44} labelW={104} w={210} h={34} full={1400} items={[['Gopher', 300], ['Chinchilla', 1400]]} best={1} fmt={(v) => `${v} tỉ`} />
      <Box x={250} y={176} w={400} h={48} t="cùng chi phí tính toán, Chinchilla tốt hơn" tone="green" />
    </Fig>
  );
}

function Objectives() {
  const row = (y: number, t: string, items: string[], tones: (ToneName | undefined)[], note: string) => (
    <g>
      <T x={180} y={y + 25} anchor="end" size={16} weight={800}>{t}</T>
      <Tokens x={206} y={y} items={items} w={104} gap={10} h={40} tones={tones} />
      <T x={488} y={y + 68} size={15} weight={600} color={MUTED}>{note}</T>
    </g>
  );
  return (
    <Fig h={214} label="BERT đoán từ bị che ở giữa câu, GPT đoán từ kế tiếp">
      {row(10, 'BERT', ['Hôm', 'nay', '?', 'rất', 'đẹp'], [undefined, undefined, 'orange'], 'che một từ, nhìn cả hai phía để đoán')}
      {row(118, 'GPT', ['Hôm', 'nay', 'trời', 'rất', '?'], [undefined, undefined, undefined, undefined, 'orange'], 'chỉ nhìn phía trước, đoán từ kế tiếp')}
    </Fig>
  );
}

function MultiToken() {
  return (
    <Fig h={250} label="Nhiều đầu ra, mỗi đầu đoán một từ xa hơn">
      <Tokens x={255} y={8} items={['Hôm', 'nay', 'trời']} w={120} gap={15} h={40} />
      <Down x={450} y1={52} y2={80} />
      <Box x={250} y={84} w={400} h={48} t="Transformer" tone="blue" size={17} />
      {[['đầu 1', 'rất'], ['đầu 2', 'đẹp'], ['đầu 3', 'và']].map(([h, t], i) => (
        <g key={h}>
          <Down x={310 + i * 140} y1={136} y2={176} />
          <T x={322 + i * 140} y={161} anchor="start" size={14.5} weight={600} color={MUTED}>{h}</T>
          <Box x={255 + i * 140} y={180} w={110} h={44} t={t} tone={i ? 'violet' : 'green'} strong={!i} size={16} />
        </g>
      ))}
    </Fig>
  );
}

function Diffusion() {
  const rows = [['?', '?', '?', '?', '?'], ['Hôm', '?', '?', '?', 'đẹp'], ['Hôm', 'nay', '?', 'rất', 'đẹp'], ['Hôm', 'nay', 'trời', 'rất', 'đẹp']];
  return (
    <Fig h={296} label="LLaDA bắt đầu từ câu bị che hết rồi mở dần nhiều từ mỗi bước">
      {rows.map((r, i) => (
        <g key={i}>
          <T x={186} y={36 + i * 76} anchor="end" size={15} weight={800} color={MUTED}>{i ? `Bước ${i}` : 'Bắt đầu'}</T>
          <Tokens x={206} y={10 + i * 76} items={r} w={104} h={40} tones={r.map((t, j) => (t !== '?' && (i === 0 || rows[i - 1][j] === '?') ? 'green' : t === '?' ? 'gray' : undefined))} />
          {i < 3 && <Down x={486} y1={54 + i * 76} y2={82 + i * 76} />}
        </g>
      ))}
    </Fig>
  );
}

const PARAMS = 70e9;
function Bits() {
  return (
    <Fig h={226} label="Số bit cho mỗi trọng số quyết định dung lượng của mô hình">
      <T x={436} y={22} size={14.5} weight={600} color={MUTED}>mỗi ô là một bit của một trọng số</T>
      {[32, 16, 8].map((b, i) => (
        <g key={b}>
          <T x={150} y={64 + i * 64} anchor="end" size={16} weight={800}>{`FP${b}`}</T>
          {Array.from({ length: b }).map((_, k) => <rect key={k} x={176 + k * 16.4} y={44 + i * 64} width="13" height="30" rx="4" fill={['#94A3B8', '#6C9BCB', '#7FB27A'][i]} />)}
          <T x={724} y={64 + i * 64} anchor="start" size={16} weight={800} color={i === 2 ? TONES.green.text : '#334155'}>{`${weightGigabytes(PARAMS, b)} GB`}</T>
        </g>
      ))}
    </Fig>
  );
}

function Parallel() {
  const mat = (x: number, y: number, on: number[], tone: ToneName) => Array.from({ length: 4 }).map((_, i) => <rect key={i} x={x + i * 30} y={y} width="26" height="84" rx="6" fill={on.includes(i) ? TONES[tone].stroke : '#EEF2F7'} />);
  return (
    <Fig h={286} label="Tensor parallelism chia ma trận, ZeRO bỏ các bản sao thừa">
      <Frame x={20} y={6} w={415} h={274} tone="enc" />
      <T x={227} y={38} size={17} weight={800}>Tensor parallelism</T>
      {[0, 1].map((g) => (
        <g key={g}>
          <T x={130 + g * 195} y={76} size={15} weight={800}>{`GPU ${g + 1}`}</T>
          {mat(72 + g * 195, 92, g ? [2, 3] : [0, 1], 'sky')}
        </g>
      ))}
      <T x={227} y={214} size={15} weight={600} color="#334155">mỗi GPU tính một nửa ma trận</T>
      <T x={227} y={238} size={15} weight={600} color="#334155">của cùng một lớp</T>
      <Frame x={465} y={6} w={415} h={274} tone="dec" />
      <T x={672} y={38} size={17} weight={800}>ZeRO</T>
      {[0, 1].map((g) => (
        <g key={g}>
          <T x={575 + g * 195} y={76} size={15} weight={800}>{`GPU ${g + 1}`}</T>
          <Box x={517 + g * 195} y={92} w={116} h={36} t={`dữ liệu ${g + 1}`} tone="plain" size={14} />
          <Box x={517 + g * 195} y={138} w={116} h={36} t={`trọng số ${g ? 'sau' : 'đầu'}`} tone="violet" size={14} />
        </g>
      ))}
      <T x={672} y={214} size={15} weight={600} color="#334155">mỗi GPU học dữ liệu khác nhau,</T>
      <T x={672} y={238} size={15} weight={600} color="#334155">chỉ giữ một phần trọng số</T>
    </Fig>
  );
}

export const SCALING_SLIDES = {
  'sc-kaplan': slide(<>Khi tăng quy mô, loss giảm theo một <B>quy luật lũy thừa</B>. Nhờ đó ta đoán được loss của mô hình lớn trước khi train.</>, <PowerLaw />),
  'sc-chinchilla': slide(<>Với cùng chi phí, nên làm mô hình to hơn hay học nhiều dữ liệu hơn. Chinchilla cho thấy phải tăng <B>cả hai cùng nhịp</B>.</>, <Chinchilla />),
  'sc-ratio': slide(<>Từ đó có quy tắc ước lượng <B>khoảng 20 token cho mỗi tham số</B>. Nhiều mô hình nhỏ ngày nay học vượt xa mức này để chạy rẻ hơn khi dùng.</>, (
    <Table head={['Mô hình', 'Tham số', 'Token', 'Token trên mỗi tham số']} hl={3} rows={[
      ['Gopher', '280 tỉ', '300 tỉ', 'khoảng 1'], ['Chinchilla', '70 tỉ', '1400 tỉ', `${1400 / 70}`], ['LLaDA 8B', '8 tỉ', '2300 tỉ', `khoảng ${Math.round(2300 / 8 / 10) * 10}`],
    ]} />
  )),
  'sc-objective': slide(<>Pre-training cho mô hình tự học từ văn bản thô. Hai bài tập phổ biến là <B>đoán từ bị che</B> và <B>đoán từ kế tiếp</B>.</>, <Objectives />),
  'sc-mtp': slide(<><B>Multi-token prediction</B> bắt mô hình đoán nhiều từ phía trước cùng lúc. Các đầu phụ còn giúp sinh văn bản nhanh hơn.</>, <MultiToken />),
  'sc-diffusion': slide(<><B>Diffusion language model</B> không sinh từ trái sang phải. LLaDA mở dần <B>nhiều từ mỗi bước</B> từ một câu bị che hết.</>, <Diffusion />),
  'sc-optim': slide(<>Cách cập nhật trọng số cũng thay đổi. <B>Muon</B> cần khoảng một nửa phép tính so với AdamW trong thí nghiệm của nhóm tác giả.</>, (
    <Table head={['Optimizer', 'Ý tưởng', 'Dùng ở']} rows={[
      ['AdamW', 'Mỗi trọng số có bước cập nhật riêng', 'Lựa chọn mặc định trong nhiều năm'],
      ['Muon', 'Xem cả ma trận cập nhật như một khối và làm các hướng của nó đều nhau', 'DeepSeek-V4, cho phần lớn các ma trận'],
    ]} />
  )),
  'sc-bits': slide(<>Dùng ít bit hơn cho mỗi số thì train rẻ hơn. DeepSeek-V3 train ở quy mô rất lớn với <B>FP8</B> cho phần lớn phép tính. Dưới đây là dung lượng của 70 tỉ trọng số.</>, <Bits />),
  'sc-parallel': slide(<>Mô hình lớn không vừa một GPU. Có hai cách chia, và chúng <B>thường được dùng cùng nhau</B>.</>, <Parallel />),
  'sc-sources': slide(<>Các nguồn dùng trong node này.</>, <Sources items={[
    ['Kaplan và cộng sự, 2020', 'Scaling Laws for Neural Language Models'], ['Hoffmann và cộng sự, 2022', 'Chinchilla'],
    ['Devlin và cộng sự, 2018', 'BERT'], ['Gloeckle và cộng sự, 2024', 'Multi-token Prediction'],
    ['Nie và cộng sự, 2025', 'LLaDA'], ['Loshchilov và Hutter, 2017', 'AdamW'],
    ['Liu và cộng sự, 2025', 'Muon is Scalable for LLM Training'], ['DeepSeek-AI, 2024 và 2026', 'DeepSeek-V3 và DeepSeek-V4'],
    ['Shoeybi và cộng sự, 2019', 'Megatron-LM'], ['Rajbhandari và cộng sự, 2019', 'ZeRO'],
    ['AIO2026, Module 6', 'Mục 3.3, nhận xét về các mô hình nhỏ'],
  ]} />),
};
