// From the toy model of chapters 1.1 to 1.5 to real Transformers. Counts come from tokenization.ts.
import { Arrow, B, Bars, Box, DEEP_BLUE, Down, Fig, Frame, Grid, MUTED, Plot, slide, T, Table, TONES } from './kit';
import { BASE_MODEL, BASE_PARAMS, millions } from './tokenization';
import { ENC_HEADS_W, ENC_R, EN_VOCAB, FR_VOCAB, PE_TOY_BASE, show } from './transformerNumbers';

const { d: D, heads: H, ff: FF, layers: N } = BASE_MODEL;
const DK = D / H;
const TOY_D = ENC_R[0].length;

function Width() {
  return (
    <Fig h={214} label="Vector 4 số của ví dụ so với vector 512 số của mô hình thật">
      <T x={160} y={48} anchor="end" size={15.5} weight={800}>Ví dụ</T>
      <Grid x={180} y={26} rows={1} cols={4} cw={62} ch={38} gap={4} cell={(_, j) => ({ t: show(ENC_R[0][j]), fill: TONES.green.fill, color: TONES.green.text })} />
      <T x={160} y={136} anchor="end" size={15.5} weight={800}>Bài báo gốc</T>
      {Array.from({ length: D }).map((_, i) => <rect key={i} x={180 + (i % 128) * 5.3} y={100 + Math.floor(i / 128) * 17} width="4.2" height="14" rx="1.4" fill="#7FB27A" opacity={0.35 + 0.6 * Math.abs(Math.sin(i * 12.9898))} />)}
      <T x={518} y={194} size={15} weight={600} color={MUTED}>{`${D} số cho mỗi token`}</T>
    </Fig>
  );
}

function Heads() {
  const c = ['green', 'sky', 'violet', 'orange', 'amber', 'pink', 'teal', 'gray'] as const;
  return (
    <Fig h={250} label="Tám head, mỗi head cho 64 số, ghép lại thành 512 số">
      {c.map((tone, i) => (
        <g key={tone}>
          <Box x={26 + i * 107} y={12} w={99} h={54} t={`Head ${i + 1}`} sub={`${DK} số`} tone={tone} />
          <Down x={75 + i * 107} y1={70} y2={104} />
          <rect x={26 + i * 107} y={108} width="107" height="40" fill={TONES[tone].fill} stroke={TONES[tone].stroke} strokeWidth="1.4" />
        </g>
      ))}
      <T x={450} y={178} size={16} weight={800} color={DEEP_BLUE}>{`${H} × ${DK} = ${D}`}</T>
      <T x={450} y={208} size={14.5} weight={600} color={MUTED}>{`các bài trước dùng ${ENC_HEADS_W.length} head, mỗi head 2 số, rồi ghép lại và đưa về ${TOY_D} số`}</T>
    </Fig>
  );
}

function Ffn() {
  const bar = (y: number, w: number, t: string, tone: 'green' | 'orange') => <Box x={450 - w / 2} y={y} w={w} h={44} t={t} tone={tone} size={16} />;
  return (
    <Fig h={250} label="MLP mở rộng vector lên bốn lần rồi thu về">
      {bar(8, 180, `${D} số`, 'green')}
      <Down x={450} y1={56} y2={98} />
      <T x={466} y={82} anchor="start" color={MUTED}>mở rộng 4 lần, rồi ReLU</T>
      {bar(102, 720, `${FF} số`, 'orange')}
      <Down x={450} y1={150} y2={192} />
      <T x={466} y={176} anchor="start" color={MUTED}>thu về</T>
      {bar(196, 180, `${D} số`, 'green')}
    </Fig>
  );
}

function Layers() {
  const h = 34;
  const y = (i: number) => 48 + i * 46;
  return (
    <Fig h={346} label="Sáu khối Encoder và sáu khối Decoder xếp nối tiếp">
      <Frame x={90} y={4} w={320} h={336} tone="enc" />
      <Frame x={490} y={4} w={320} h={336} tone="dec" />
      <T x={250} y={34} size={17} weight={800}>Encoder</T>
      <T x={650} y={34} size={17} weight={800}>Decoder</T>
      {Array.from({ length: N }).map((_, i) => (
        <g key={i}>
          <Box x={130} y={y(i)} w={240} h={h} t={`Khối ${i + 1}`} tone="green" />
          <Box x={530} y={y(i)} w={240} h={h} t={`Khối ${i + 1}`} tone="sky" />
          {i < N - 1 && <Down x={250} y1={y(i) + h} y2={y(i + 1)} width={2} />}
          {i < N - 1 && <Down x={650} y1={y(i) + h} y2={y(i + 1)} width={2} />}
          <Arrow pts={[[450, y(i) + h / 2], [526, y(i) + h / 2]]} color={DEEP_BLUE} width={2} />
        </g>
      ))}
      <Arrow pts={[[250, y(5) + h], [250, 330], [450, 330], [450, y(0) + h / 2]]} color={DEEP_BLUE} width={2} head={false} />
    </Fig>
  );
}

function EmbScale() {
  const e = [0.02, -0.05, 0.04, 0.01];
  const s = Math.sqrt(D);
  return (
    <Fig h={206} label="Embedding được nhân với căn của 512 trước khi cộng vector vị trí">
      <T x={290} y={36} anchor="end" size={15} weight={800}>Embedding mới khởi tạo</T>
      <Grid x={310} y={12} rows={1} cols={4} cw={76} ch={40} gap={5} cell={(_, j) => ({ t: show(e[j]), fill: TONES.gray.fill, color: TONES.gray.text })} />
      <Down x={470} y1={56} y2={98} />
      <T x={486} y={82} anchor="start" color={DEEP_BLUE}>{`× √${D} ≈ ${s.toFixed(1)}`}</T>
      <T x={290} y={126} anchor="end" size={15} weight={800}>Trước khi cộng vị trí</T>
      <Grid x={310} y={102} rows={1} cols={4} cw={76} ch={40} gap={5} cell={(_, j) => ({ t: show(e[j] * s), fill: TONES.green.fill, color: TONES.green.text })} />
      <T x={470} y={184} size={14.5} weight={600} color={MUTED}>bốn số đầu chỉ để minh họa, giá trị vị trí nằm trong khoảng −1 đến 1</T>
    </Fig>
  );
}

function PeBase() {
  const wave = (base: number) => (p: number) => Math.sin(p / base ** 0.5);
  return (
    <Fig h={350} label="Sóng của chiều thứ ba với cơ số 10 và cơ số 10000">
      {[PE_TOY_BASE, 10000].map((b, k) => (
        <g key={b}>
          <T x={186} y={74 + k * 166} anchor="end" size={16} weight={800} color={k ? DEEP_BLUE : MUTED}>{`Cơ số ${b}`}</T>
          <T x={186} y={98 + k * 166} anchor="end" size={14.5} weight={600} color={MUTED}>{`lặp lại sau ${Math.round(2 * Math.PI * b ** 0.5)} vị trí`}</T>
          <Plot x={220} y={20 + k * 166} w={600} h={116} xs={[0, 100]} ys={[-1.1, 1.1]} xLabel="vị trí" curves={[{ f: wave(b), color: k ? DEEP_BLUE : '#94A3B8' }]} />
        </g>
      ))}
    </Fig>
  );
}

const gelu = (x: number) => 0.5 * x * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (x + 0.044715 * x ** 3)));
function Activation() {
  return (
    <Fig h={282} label="ReLU gãy góc tại 0, GELU cong mượt">
      <Plot x={200} y={30} w={500} h={210} xs={[-3, 3]} ys={[-0.4, 3]} xLabel="đầu vào" curves={[{ f: (x) => Math.max(0, x), color: '#F0A04B' }, { f: gelu, color: DEEP_BLUE }]} />
      <T x={724} y={48} anchor="start" size={16} weight={800} color={DEEP_BLUE}>GELU</T>
      <T x={724} y={72} anchor="start" size={14.5} weight={600} color={MUTED}>GPT-2</T>
      <T x={724} y={122} anchor="start" size={16} weight={800} color="#B45309">ReLU</T>
      <T x={724} y={146} anchor="start" size={14.5} weight={600} color={MUTED}>bài báo gốc</T>
    </Fig>
  );
}

function Params() {
  const { attention, mlp, embedding, encoder, decoder, total } = BASE_PARAMS;
  return (
    <Table head={['Phần', 'Cách đếm', 'Số tham số']} hl={2} rows={[
      ['Attention trong một khối', `4 ma trận ${D} × ${D}`, millions(attention)],
      ['MLP trong một khối', `2 ma trận ${D} × ${FF}`, millions(mlp)],
      ['Embedding dùng chung', `37 000 × ${D}`, millions(embedding)],
      [`Encoder, ${N} khối`, `${N} × (1 Attention + 1 MLP)`, millions(encoder)],
      [`Decoder, ${N} khối`, `${N} × (2 Attention + 1 MLP)`, millions(decoder)],
      ['Tổng', 'Embedding + Encoder + Decoder', <B key="t">{millions(total)}</B>],
    ]} />
  );
}

const Growth = () => (
  <Fig h={138} label="Số tham số của ba mô hình">
    <Bars x={90} y={10} items={[['Transformer 2017', 65], ['GPT-2 small', 124.4], ['Llama 3 8B', 8000]]} full={8000} labelW={170} w={480} fmt={(v) => (v === 8000 ? '8 tỉ' : `${v === 65 ? 65 : 124} triệu`)} best={2} />
  </Fig>
);

export const REAL_MODEL_SLIDES = {
  'rm-gap': slide(<>Ví dụ trong các bài trước đủ nhỏ để tính tay. Mô hình thật có <B>cùng cấu trúc</B>, chỉ khác kích thước.</>, (
    <Table head={['', 'Ví dụ đã học', 'Bài báo gốc']} hl={2} rows={[
      ['Độ dài vector', TOY_D, D], ['Số head', ENC_HEADS_W.length, H], ['Số lớn nhất trong MLP', 8, FF], ['Số khối mỗi bên', 1, N], ['Từ vựng', `${FR_VOCAB.length} và ${EN_VOCAB.length}`, 'khoảng 37 000'],
    ]} />
  )),
  'rm-width': slide(<>Vector 4 số không đủ chứa nghĩa của một từ. Bài báo gốc dùng <B>{D} số</B> cho mỗi token.</>, <Width />),
  'rm-heads': slide(<>512 số được chia đều cho <B>8 head</B>, nên thêm head gần như không tốn thêm phép tính.</>, <Heads />),
  'rm-ffn': slide(<>Trong MLP, vector được mở rộng <B>4 lần</B> rồi thu về như cũ. Tỉ lệ này được nhiều mô hình sau giữ lại.</>, <Ffn />),
  'rm-layers': slide(<>Bài báo gốc xếp chồng <B>6 khối</B> mỗi bên. Khối Decoder nào cũng nhìn vào đầu ra của khối Encoder cuối.</>, <Layers />),
  'rm-scale': slide(<>Trước khi cộng vị trí, embedding được <B>nhân với √512</B>. Cách hiểu thường gặp là để vector vị trí không lấn át nghĩa của từ.</>, <EmbScale />),
  'rm-pe': slide(<>Các bài trước dùng cơ số 10 để thấy sóng thay đổi. Bài báo dùng <B>10000</B>, nên các chiều chậm không lặp lại trong một câu dài.</>, <PeBase />),
  'rm-activation': slide(<><B>ReLU</B> của bài báo gốc giữ nguyên số dương và đổi số âm thành 0. Nhiều mô hình sau dùng các hàm <B>mượt hơn</B>, như GELU của GPT-2.</>, <Activation />),
  'rm-params': slide(<>Cộng mọi ma trận lại, ta được khoảng <B>63 triệu tham số</B>. Bài báo công bố 65 triệu và không nói rõ cách đếm.</>, <Params />),
  'rm-models': slide(<>Đặt ba mô hình thật cạnh nhau. Số khối, số head và độ dài vector đều <B>tăng dần</B>.</>, (
    <Table size={14.5} head={['', 'Transformer (2017)', 'GPT-2 small (2019)', 'Llama 3 8B (2024)']} rows={[
      ['Kiến trúc', 'Encoder và Decoder', 'chỉ Decoder', 'chỉ Decoder'],
      ['Số khối', '6 + 6', 12, 32],
      ['Độ dài vector', 512, 768, 4096],
      ['Số head', 8, 12, 32],
      ['Vị trí', 'sin và cos', 'học được', 'RoPE'],
      ['Chuẩn hóa', 'LayerNorm, đặt sau', 'LayerNorm, đặt trước', 'RMSNorm, đặt trước'],
    ]} />
  )),
  'rm-growth': slide(<>Số tham số thì tăng rất nhanh. Llama 3 8B lớn hơn bản gốc <B>hơn 100 lần</B>.</>, <Growth />),
  'rm-map': slide(<>Đây là những chỗ các bài trước đã <B>đơn giản hóa</B>, và bài giải thích bản đầy đủ.</>, (
    <Table size={14.5} head={['Trong ví dụ', 'Trong mô hình thật', 'Xem ở bài']} rows={[
      ['Trọng số có sẵn', 'Học từ rất nhiều cặp câu', 'Training và Inference'],
      ['Decoder chạy từng từ', 'Khi train, chạy cả câu cùng lúc với mask', 'Masked Self-Attention'],
      ['Không có LayerNorm và Dropout', 'Có trong mọi khối', 'Normalization, Dropout và Label Smoothing'],
      ['Hai từ vựng riêng', 'Một từ vựng chung', 'Token và Vocabulary'],
      ['Mỗi từ là một token', 'Một từ có thể thành nhiều token', 'Tokenization'],
      ['Vector 4 số, một khối', 'Vector 512 số, sáu khối', 'Bài này'],
      ['Sinh lại cả câu ở mỗi lượt', 'Lưu lại Key và Value cũ', 'Decoder-only và hai bottleneck'],
    ]} />
  )),
};
