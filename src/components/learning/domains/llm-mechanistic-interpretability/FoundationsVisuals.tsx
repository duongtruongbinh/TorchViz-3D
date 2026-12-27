// Chapter 1: why look inside a model, features and circuits, the residual stream, first lab.
// Every number without the note "chỉ để minh họa" was measured on GPT-2 small (see the course plan) or is cited.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Down, Fig, Formula, Grid, heat, MUTED, Plus, slide, Sources, T, Table, TONES, Vec } from '../deep-learning/transformer/kit';
import { GptMap } from './GptMap';
import { Hot, ILLUSTRATIVE, Look, Note, SENTENCE_VI, SentenceRow, tokenX } from './shared';

// ── 1.1 Vì sao cần mở mô hình ──

const GuessFig = () => (
  <Fig h={358} label="GPT-2 đọc câu có tên Oliver Window hai lần rồi đoán từ sau chữ Oliver thứ ba. Window được 48.5%, cao nhất">
    <SentenceRow y={4} tones={{ 2: 'gray', 3: 'gray', 9: 'gray', 10: 'gray', 15: 'gray' }} />
    <Note y={62}>{SENTENCE_VI}</Note>
    <Down x={450} y1={76} y2={98} />
    <Box x={370} y={102} w={160} h={44} t="GPT-2" tone="gray" size={16} />
    <Down x={450} y1={149} y2={171} />
    <Bars x={236} y={178} labelW={96} w={330} h={26} gap={9} full={0.485} best={0} fmt={(v) => `${(v * 100).toFixed(1)}%`} items={[['Window', 0.485], ['is', 0.08], ['was', 0.067], ["'s", 0.031], ['window', 0.03]]} />
  </Fig>
);

const BlackBox = () => (
  <Fig h={130} label="Câu đi vào, từ Window đi ra, phần ở giữa không nhìn thấy">
    <Box x={20} y={42} w={236} h={46} t="… Today Oliver" size={17} />
    <Arrow pts={[[260, 65], [318, 65]]} />
    <rect x={322} y={10} width={256} height={110} rx={18} fill="#334155" />
    <T x={450} y={71} size={20} weight={800} color="#FFFFFF">GPT-2</T>
    <Arrow pts={[[582, 65], [640, 65]]} />
    <Box x={644} y={42} w={236} h={46} t="Window" tone="blue" size={17} />
  </Fig>
);

const Wrong = ({ children }: { children: React.ReactNode }) => <span style={{ color: TONES.orange.text }}>{children}</span>;

// Rows 0 to 4, columns 0 to 8 of the output matrix of head 7.10 (c_proj), rounded to 2 decimals
const WEIGHTS = [
  [0.05, 0.03, 0.05, 0.02, 0.08, 0.2, -0.11, 0.05, 0],
  [-0.03, -0.01, 0.13, -0.22, 0.1, -0.06, -0.09, -0.07, 0],
  [0.22, -0.05, -0.11, -0.05, -0.1, 0, -0.03, -0.03, 0.07],
  [0.1, -0.1, 0.03, -0.07, -0.12, -0.15, -0.04, 0.06, -0.01],
  [-0.09, 0.05, -0.05, -0.05, -0.01, 0.05, -0.03, 0.02, 0.03],
];

const WeightsFig = () => (
  <Fig h={270} label="Bốn mươi lăm trọng số thật của GPT-2 small, đều là số nhỏ không có tên">
    <Grid x={126} y={6} rows={5} cols={9} cw={68} ch={38} gap={5} cell={(i, j) => ({ t: WEIGHTS[i][j].toFixed(2).replace('-', '−'), fill: heat(Math.abs(WEIGHTS[i][j])), color: DARK_INK })} />
    <Note y={258}>45 trong số 124 439 808 trọng số của GPT-2 small</Note>
  </Fig>
);

/** Program and model side by side: what a person can read on the left, what the machine runs on the right. */
const ReverseFig = () => {
  const row = (y: number, left: string, right: string, forward: string, back: string, hot: boolean) => (
    <g>
      <Box x={20} y={y} w={270} h={64} t={left} tone={hot ? 'plain' : 'gray'} size={17} dash={hot} />
      <Box x={610} y={y} w={270} h={64} t={right} tone="gray" size={17} />
      <Arrow pts={[[296, y + 16], [604, y + 16]]} />
      <T x={450} y={y + 7} size={15} color={MUTED}>{forward}</T>
      <Arrow pts={[[604, y + 48], [296, y + 48]]} color={hot ? DEEP_BLUE : '#94A3B8'} width={hot ? 3.4 : 2.2} />
      <T x={450} y={y + 74} size={15} weight={hot ? 800 : 700} color={hot ? DEEP_BLUE : MUTED}>{back}</T>
    </g>
  );
  return (
    <Fig h={236} label="Chương trình được biên dịch thành file chạy và có thể dịch ngược. Thuật toán của mô hình nằm trong trọng số sau khi train, Mechanistic Interpretability đi chiều ngược lại">
      {row(18, 'Mã nguồn', 'File chạy', 'biên dịch', 'dịch ngược', false)}
      {row(144, 'Các bước mô hình làm', 'Trọng số', 'tự hình thành khi train', 'Mechanistic Interpretability', true)}
    </Fig>
  );
};

const AnswerFig = () => (
  <Fig h={200} label="Từ chữ Oliver cuối, head 7.10 dành 0.80 chú ý cho Window thứ hai và 0.16 cho Window thứ nhất">
    <Look from={15} to={3} y={152} h={168} w={2} label="0.16" />
    <Look from={15} to={10} y={152} h={78} w={6} label="0.80" />
    <SentenceRow y={154} tones={{ 3: 'green', 10: 'green', 15: 'gray' }} fade />
  </Fig>
);

const WHY_SLIDES = {
  'why-guess': slide(<>"Oliver Window" là một cái tên bịa. Nhưng khi gặp lại chữ "Oliver", GPT-2 đoán ngay từ tiếp theo là <B>"Window"</B>.</>, <GuessFig />),
  'why-learned': slide(<>Trọng số của GPT-2 không lưu sẵn cái tên này. Nó <B>lấy tên từ câu đưa vào</B>, và nhắc càng nhiều thì đoán càng chắc.</>, (
    <Table size={16} head={['Câu đưa vào', 'Thứ hạng của "Window"', 'Xác suất']} rows={[
      ['Today Oliver', '24 297', 'gần 0%'],
      ['My friend Oliver Window went to school. Today Oliver', '23', '0.4%'],
      ['My friend Oliver Window went to school. Then Oliver Window went home. Today Oliver', '1', <Hot key="h">48.5%</Hot>],
    ]} />
  )),
  'why-box': slide(<>Ta thấy câu đi vào và từ đi ra. Phần nào ở giữa đã <B>tìm ra cái tên</B> thì nhìn từ ngoài không biết được.</>, <BlackBox />),
  'why-two-ways': slide(<>Ba cách làm dưới đây đều đoán ra "Window". Đổi tên thì loại được cách đầu, còn hai cách sau vẫn <B>trả lời giống nhau</B>.</>, (
    <Table size={16} head={['Cách làm', 'Câu có "Oliver Window"', 'Câu có "Oliver Bridge"']} rows={[
      ['Luôn đoán "Window" sau "Oliver"', 'Window', <Wrong key="w">Window</Wrong>],
      ['Tìm "Oliver" lần trước, chép từ đứng ngay sau', 'Window', <Hot key="a">Bridge</Hot>],
      ['Tìm chữ "went", chép từ đứng ngay trước', 'Window', <Hot key="b">Bridge</Hot>],
      ['GPT-2 thật', 'Window, 48.5%', 'Bridge, 54.7%'],
    ]} />
  )),
  'why-numbers': slide(<>Mở GPT-2 ra, ta chỉ gặp <B>124 triệu con số</B>. Đọc từng số một không cho biết mô hình làm gì.</>, <WeightsFig />),
  'why-reverse': slide(<><B>Mechanistic Interpretability</B> là việc dịch ngược các con số đó thành những bước mà con người đọc hiểu được.</>, <ReverseFig />),
  'why-answer': slide(<>Từ chữ "Oliver" cuối, <B>head 7.10</B> (lớp 7, head 10, đếm từ 0) dành 96% chú ý cho hai chữ "Window". Nó có quyết định câu trả lời không thì chương 4 mới kiểm.</>, <AnswerFig />),
  'why-four': slide(<>Bereska và Gavves (2024) chia các cách giải thích mô hình thành bốn hướng. Khóa này học <B>hướng cuối</B>, và gặp lại hướng Concept-based ở chương 6.</>, (
    <Table size={16} head={['Hướng', 'Cách làm', 'Với câu "Oliver Window"']} rows={[
      ['Behavioral', 'Đổi input rồi xem output, không mở mô hình', 'Đổi "Window" thành "Bridge" thì mô hình có đoán "Bridge" không'],
      ['Attributional', 'Đo mức ảnh hưởng của từng từ trong input', 'Từ nào khiến mô hình đoán "Window"'],
      ['Concept-based', 'Tìm một khái niệm trong các vector bên trong', 'Có vector nào cho biết "Oliver" là tên người không'],
      [<Hot key="m">Mechanistic</Hot>, 'Tìm các phần bên trong và cách chúng nối với nhau', 'Head nào tìm ra "Window", head nào giúp nó'],
    ]} />
  )),
  'why-roadmap': slide(<>Khóa học đi qua <B>tám câu hỏi</B>. Ba chương đầu dùng lại chính câu "Oliver Window".</>, (
    <Table head={['Chương', 'Câu hỏi']} rows={[
      ['1. Mở hộp đen', 'Bên trong mô hình có gì'],
      ['2. Đọc attention head', 'Mỗi head tìm gì và chép gì'],
      ['3. Induction head', 'Những head nào cùng tìm ra "Window"'],
      ['4. Can thiệp nhân quả', 'Làm sao biết đúng là chúng'],
      ['5. Superposition', 'Vì sao một neuron mang nhiều nghĩa'],
      ['6. Probing và Steering', 'Đọc và thay đổi một khái niệm ra sao'],
      ['7. Circuit tracing', 'Lần theo cả câu trả lời thế nào'],
      ['8. Ứng dụng', 'Dùng được gì, chưa làm được gì'],
    ]} />
  )),
  'why-sources': slide(<>Các số về GPT-2 được đo bằng code trong khóa học. Phần còn lại lấy từ các nguồn sau.</>, <Sources items={[
    ['Olah, 2022', 'Mechanistic Interpretability, Variables, and the Importance of Interpretable Bases'],
    ['Bereska và Gavves, 2024', 'Mechanistic Interpretability for AI Safety, A Review'],
    ['Rai và cộng sự, 2024', 'A Practical Review of Mechanistic Interpretability for Transformer-Based Language Models'],
    ['Neural Breakdown with AVB', 'Video về circuit tracing, khung sườn của ba chương đầu'],
  ]} />),
};

// ── 1.2 Feature và circuit ──

const FeatureFig = () => (
  <Fig h={178} label="Token dog có các feature động vật, thú nuôi, có bốn chân">
    <Box x={150} y={52} w={150} h={46} t="dog" size={18} />
    <T x={225} y={122} size={15} weight={500} color={MUTED}>con chó</T>
    {['là động vật', 'là thú nuôi', 'có bốn chân'].map((t, i) => (
      <g key={t}>
        <Arrow pts={[[304, 75], [466, 27 + i * 48]]} width={1.8} />
        <Box x={470} y={6 + i * 48} w={240} h={42} t={t} tone="gray" size={16} />
      </g>
    ))}
    <path d="M 722 10 H 734 V 140 H 722" fill="none" stroke={DEEP_BLUE} strokeWidth={2} />
    <T x={748} y={81} anchor="start" size={17} weight={800} color={DEEP_BLUE}>ba feature</T>
    <Note y={172}>Ví dụ của Rai và cộng sự, 2024</Note>
  </Fig>
);

/** The vector of the last "Oliver" read at three points of layer 0. First two and last of its 768 numbers, measured on GPT-2 small. */
const TAPS = [[270, 'sau Embedding', ['−0.05', '−0.07', '…', '−0.11']], [490, 'sau Attention', ['−0.10', '0.53', '…', '−0.21']], [710, 'sau MLP', ['−0.05', '1.55', '…', '−0.14']]] as const;

const ActivationFig = () => (
  <Fig h={366} label="Vector của chữ Oliver đi dọc residual stream. Lấy ra sau Embedding, sau Attention hay sau MLP của lớp 0 đều được 768 số">
    <rect x={318} y={4} width={344} height={82} rx="16" fill="none" stroke="#CBD5E1" strokeWidth="1.8" strokeDasharray="6 5" />
    <T x={490} y={42} size={15} weight={800} color={MUTED}>Lớp 0</T>
    <Box x={4} y={98} w={76} h={40} t="Oliver" />
    <Arrow pts={[[82, 118], [102, 118]]} width={2} />
    <Box x={104} y={94} w={104} h={48} t="Embedding" tone="pink" size={14.5} />
    <Arrow pts={[[210, 118], [790, 118]]} color="#94A3B8" width={6} />
    <T x={800} y={123} anchor="start" size={15} weight={600} color={MUTED}>11 lớp nữa</T>
    <T x={732} y={100} size={15} weight={600}>residual stream</T>
    {([[330, 'Attention', 'green'], [550, 'MLP', 'orange']] as const).map(([x, t, tone]) => (
      <g key={t}>
        <Box x={x} y={14} w={100} h={46} t={t} tone={tone} size={14.5} />
        <Arrow pts={[[x + 22, 113], [x + 22, 64]]} width={2} />
        <Arrow pts={[[x + 78, 62], [x + 78, 105]]} color={TONES[tone].stroke} width={2.6} />
        <Plus x={x + 78} y={118} />
      </g>
    ))}
    {TAPS.map(([x, t, v]) => (
      <g key={t}>
        <circle cx={x} cy={118} r={6} fill="#475569" />
        <Down x={x} y1={126} y2={154} width={2} dash="4 4" />
        <Vec x={x - 38} y={158} v={v} dir="col" pitch={36} />
        <T x={x} y={332} size={15.5}>{t}</T>
      </g>
    ))}
    <path d="M 760 162 H 772 V 306 H 760" fill="none" stroke={DEEP_BLUE} strokeWidth={2} />
    <T x={786} y={240} anchor="start" size={18} weight={800} color={DEEP_BLUE}>768 số</T>
    <Note y={360}>Số đo trên GPT-2 small, ở chữ "Oliver" cuối câu của bài trước</Note>
  </Fig>
);

// Illustrative 2D activations. The two features are oblique on purpose: a feature is a direction, not one of the coordinates
const O = [450, 256] as const;
const U = 74;
const at = (x: number, y: number) => [O[0] + x * U, O[1] - y * U] as const;
const WORDS2D = [['chó', -0.94, 2.24], ['mèo', -0.06, 2.51], ['cà rốt', 2.24, 1.75], ['bánh mì', 1.76, 2.17]] as const;

const DirectionFig = () => (
  <Fig h={306} label="Mỗi từ là một điểm. Đi theo hướng động vật gặp chó và mèo, đi theo hướng thực phẩm gặp cà rốt và bánh mì. Hai hướng này không trùng với trục nào">
    <Arrow pts={[at(-3.4, 0), at(4.2, 0)]} width={1.6} />
    <Arrow pts={[O, at(0, 3.2)]} width={1.6} />
    <T x={at(4.2, 0)[0] + 10} y={O[1] + 5} size={15} weight={500} anchor="start" color={MUTED}>số thứ nhất</T>
    <T x={O[0] + 12} y={at(0, 3.2)[1] + 8} size={15} weight={500} anchor="start" color={MUTED}>số thứ hai</T>
    <Arrow pts={[O, at(-1.6, 2.77)]} color={TONES.green.stroke} width={3.6} />
    <Arrow pts={[O, at(3.3, 1.89)]} color={TONES.orange.stroke} width={3.6} />
    <T x={at(-1.6, 2.77)[0] - 12} y={at(-1.6, 2.77)[1] + 8} size={16} weight={800} anchor="end" color={TONES.green.text}>hướng "động vật"</T>
    <T x={at(3.3, 1.89)[0] + 12} y={at(3.3, 1.89)[1] + 6} size={16} weight={800} anchor="start" color={TONES.orange.text}>hướng "thực phẩm"</T>
    {WORDS2D.map(([t, x, y]) => (
      <g key={t}>
        <circle cx={at(x, y)[0]} cy={at(x, y)[1]} r={7} fill="#64748B" />
        <T x={at(x, y)[0] + 12} y={at(x, y)[1] - 6} size={16} anchor="start">{t}</T>
      </g>
    ))}
    <Note y={298}>Hình hai chiều chỉ để minh họa, activation của GPT-2 có 768 chiều</Note>
  </Fig>
);

const MeasureFig = () => {
  const row = (y: number, word: string, v: readonly string[], sum: string, total: string, on: boolean) => (
    <g>
      <Box x={20} y={y} w={104} h={46} t={word} size={17} />
      <Vec x={150} y={y} v={v} tone="gray" />
      <T x={352} y={y + 30} size={20}>·</T>
      <Vec x={376} y={y} v={['1', '1', '−1']} tone="green" />
      <T x={578} y={y + 29} size={16} anchor="start" color={MUTED}>{sum}</T>
      <Box x={796} y={y} w={84} h={46} t={total} tone={on ? 'green' : 'gray'} size={19} />
    </g>
  );
  return (
    <Fig h={196} label="Activation của chó nhân vô hướng với hướng động vật ra 3, của cà rốt ra 0">
      <T x={238} y={18} size={15} color={MUTED}>activation</T>
      <T x={464} y={18} size={15} color={TONES.green.text}>hướng "động vật"</T>
      {row(30, 'chó', ['1', '3', '1'], '1×1 + 3×1 + 1×(−1) =', '3', true)}
      {row(100, 'cà rốt', ['1', '1', '2'], '1×1 + 1×1 + 2×(−1) =', '0', false)}
      <Note y={186}>{ILLUSTRATIVE}</Note>
    </Fig>
  );
};

const CarFig = () => (
  <Fig h={266} label="Neuron cửa kính ở phía trên và neuron bánh xe ở phía dưới nối vào neuron ô tô">
    <g>
      <rect x={90} y={20} width={210} height={84} rx={16} fill={TONES.sky.fill} />
      <path d="M 148 84 L 166 42 H 224 L 242 84 z M 195 42 V 84" fill="#FFFFFF" stroke={TONES.sky.text} strokeWidth="3.5" strokeLinejoin="round" />
      <T x={78} y={68} anchor="end" size={16}>cửa kính</T>
      <rect x={90} y={142} width={210} height={84} rx={16} fill={TONES.gray.fill} />
      {[148, 242].map((x) => <g key={x}><circle cx={x} cy={184} r={26} fill="#475569" /><circle cx={x} cy={184} r={11} fill="#FFFFFF" /></g>)}
      <T x={78} y={190} anchor="end" size={16}>bánh xe</T>
    </g>
    <Arrow pts={[[306, 62], [566, 108]]} color={DEEP_BLUE} width={3} />
    <Arrow pts={[[306, 184], [566, 138]]} color={DEEP_BLUE} width={3} />
    <T x={440} y={64} size={15.5}>nằm ở phía trên</T>
    <T x={440} y={194} size={15.5}>nằm ở phía dưới</T>
    <g>
      <rect x={572} y={62} width={240} height={122} rx={16} fill={TONES.gray.fill} />
      <path d="M 602 142 V 118 L 640 112 L 664 84 H 722 L 748 112 L 782 118 V 142 z" fill="#FFFFFF" stroke="#475569" strokeWidth="3.5" strokeLinejoin="round" />
      {[644, 740].map((x) => <circle key={x} cx={x} cy={144} r={15} fill="#475569" stroke="#FFFFFF" strokeWidth="4" />)}
      <T x={692} y={212} size={17} weight={800}>ô tô</T>
    </g>
    <Note y={258}>Ví dụ của Olah và cộng sự, 2020</Note>
  </Fig>
);

/** Two heads of the running example. The attention numbers are measured, the link between them is only a hypothesis here. */
const TwoHeadsFig = () => (
  <Fig h={330} label="Từ chữ Window thứ hai, head 4.11 nhìn Oliver đứng ngay trước. Từ chữ Oliver cuối, head 7.10 nhìn Window">
    <SentenceRow y={114} tones={{ 9: 'orange', 10: 'green', 15: 'gray' }} fade />
    <path d={`M ${tokenX(10)} 110 C ${tokenX(10)} 76 ${tokenX(9)} 76 ${tokenX(9)} 100`} fill="none" stroke={TONES.orange.stroke} strokeWidth={3} />
    <Arrow pts={[[tokenX(9), 96], [tokenX(9), 111]]} color={TONES.orange.stroke} width={3} />
    <Box x={246} y={8} w={420} h={56} t="Head 4.11 nhìn từ đứng ngay trước" sub={'từ "Window" nó nhìn "Oliver", 1.00'} tone="orange" size={16} />
    <path d={`M ${tokenX(15)} 152 C ${tokenX(15)} 220 ${tokenX(10)} 220 ${tokenX(10)} 166`} fill="none" stroke={DEEP_BLUE} strokeWidth={3} />
    <Arrow pts={[[tokenX(10), 170], [tokenX(10), 152]]} color={DEEP_BLUE} width={3} />
    <Box x={400} y={226} w={420} h={56} t={'Head 7.10 nhìn từ đứng sau "Oliver"'} sub={'0.80 ở "Window" này, 0.16 ở "Window" đầu tiên'} tone="blue" size={16} />
    <Note y={320}>Giả thuyết là 4.11 ghi lại từ đứng trước và 7.10 tìm ghi chú đó, chương 3 sẽ kiểm chứng</Note>
  </Fig>
);

const CONCEPT_SLIDES = {
  'fc-levels': slide(<>Không ai đọc hiểu nổi 124 triệu con số. Người ta mô tả mô hình bằng hai đơn vị lớn hơn là <B>feature</B> và <B>circuit</B>.</>, (
    <Table size={16} head={['Câu hỏi', 'Đơn vị', 'Ví dụ trả lời']} rows={[
      ['Mô hình biết gì về chữ "Oliver"', <Hot key="f">Feature</Hot>, 'Đây là tên người'],
      ['Mô hình làm thế nào để ra "Window"', <Hot key="c">Circuit</Hot>, 'Một head ghi lại từ đứng trước, một head khác đọc ghi chú đó'],
    ]} />
  )),
  'fc-feature': slide(<><B>Feature</B> là một tính chất của input mà mô hình ghi lại bên trong và con người hiểu được.</>, <FeatureFig />),
  'fc-activation': slide(<>Activation là những số mô hình tính ra khi đọc câu. Lấy ở điểm nào trên residual stream, mỗi token cũng có một vector <B>768 số</B>.</>, <ActivationFig />),
  'fc-direction': slide(<>Người ta cho rằng mỗi feature ứng với <B>một hướng</B> trong không gian của các vector activation.</>, <DirectionFig />),
  'fc-measure': slide(<>Muốn biết một từ mang feature nhiều hay ít, ta lấy <B>tích vô hướng</B> của activation với hướng đó.</>, <MeasureFig />),
  'fc-car': slide(<>Nhiều feature nối với nhau để làm một việc thì tạo thành <B>circuit</B>. Trong mô hình ảnh InceptionV1, feature cửa kính và bánh xe ghép thành ô tô.</>, <CarFig />),
  'fc-heads': slide(<>Trong mô hình ngôn ngữ, một nút của circuit thường là <B>cả một attention head</B>. Hai head dưới đây có thể nối với nhau thành một circuit.</>, <TwoHeadsFig />),
  'fc-universal': slide(<>Hai loại head vừa rồi có cả trong GPT-2 lẫn <B>Qwen2.5</B>, một mô hình ra đời sau 5 năm.</>, (
    <div>
      <Table size={16} head={['Đo trên', 'GPT-2 small, 2019', 'Qwen2.5-0.5B-Instruct, 2024']} rows={[
        ['Tổng số head', '144', '336'],
        ['Head nhìn từ đứng trước', '3', <Hot key="a">8</Hot>],
        ['Head tìm và chép', '5', <Hot key="b">12</Hot>],
      ]} />
      <p className="mt-4 text-center text-[#64748B]" style={{ fontSize: '14px' }}>Chỉ đếm những head dành trên một nửa chú ý cho đúng token cần nhìn, trên chuỗi token ngẫu nhiên lặp lại hai lần</p>
    </div>
  )),
  'fc-hypotheses': slide(<>Ba ý vừa học đều là <B>giả thuyết</B>. Chúng đúng trong nhiều trường hợp nhưng chưa phải luôn luôn.</>, (
    <Table size={16} hl={1} head={['Giả thuyết', 'Điều chưa chắc', 'Nguồn']} rows={[
      ['Mỗi feature là một hướng', 'Có feature cần nhiều chiều, như các ngày trong tuần xếp thành vòng tròn', 'Engels, 2024'],
      ['Feature nối lại thành circuit', 'Cách lần circuit của Anthropic mới giải thích thỏa đáng khoảng một phần tư số câu họ thử', 'Lindsey, 2025'],
      ['Các mô hình có circuit giống nhau', 'Nhiều mô hình có cùng loại head, nhưng cũng có mô hình train lại thì ra circuit khác', 'Rai, 2024'],
    ]} />
  )),
  'fc-sources': slide(<>Các nguồn dùng trong bài này.</>, <Sources items={[
    ['Olah và cộng sự, 2020', 'Zoom In, An Introduction to Circuits. Nguồn của ví dụ ô tô và ba giả thuyết'],
    ['Rai và cộng sự, 2024', 'A Practical Review of Mechanistic Interpretability. Nguồn của ví dụ "dog"'],
    ['Olsson và cộng sự, 2022', 'In-context Learning and Induction Heads'],
    ['Lindsey và cộng sự, 2025', 'On the Biology of a Large Language Model'],
    ['Engels và cộng sự, 2024', 'Not All Language Model Features Are One-Dimensionally Linear'],
    ['Qwen, 2024', 'Qwen2.5 Technical Report'],
  ]} />),
};

// ── 1.3 Residual stream là kênh chung ──

const ReadWriteFig = () => (
  <Fig h={250} label="Vector 2, trừ 1, 0, 1 cộng phần của Attention ra 3, 0, 3, trừ 1, cộng tiếp phần của MLP ra 2, 2, 4, 0">
    {([[10, ['2', '−1', '0', '1']], [338, ['3', '0', '3', '−1']], [666, ['2', '2', '4', '0']]] as const).map(([x, v]) => (
      <Vec key={x} x={x} y={166} v={v} tone="gray" pitch={54} />
    ))}
    {([[236, 'Attention', 'green', ['1', '1', '3', '−2']], [564, 'MLP', 'orange', ['−1', '2', '1', '1']]] as const).map(([x, t, tone, v]) => (
      <g key={t}>
        <Arrow pts={[[x - 82, 162], [x - 82, 34], [x - 60, 34]]} width={2} />
        <Box x={x - 56} y={10} w={168} h={48} t={t} tone={tone} size={16} />
        <Down x={x + 48} y1={61} y2={80} width={2} />
        <Vec x={x - 62} y={84} v={v} tone={tone} pitch={54} />
        <Arrow pts={[[x + 48, 134], [x + 48, 177]]} color={TONES[tone].stroke} width={2.6} />
        <Plus x={x + 48} y={190} />
      </g>
    ))}
    {[[232, 270], [298, 336], [560, 598], [626, 664]].map(([a, b], i) => <Arrow key={a} pts={[[a, 190], [b, 190]]} color="#94A3B8" width={3} head={i % 2 === 1} />)}
    <Note y={242}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const SumFig = () => (
  <Fig h={196} label="Vector cuối bằng 1 phần từ embedding, 12 phần từ attention và 12 phần từ MLP">
    <Box x={14} y={66} w={150} h={56} t="Vector cuối" tone="blue" size={17} />
    <T x={184} y={101} size={24}>=</T>
    <Box x={204} y={66} w={124} h={56} t="Embedding" tone="pink" size={15.5} />
    <T x={346} y={101} size={24}>+</T>
    {([[366, 'Attention', 'green'], [636, 'MLP', 'orange']] as const).map(([x, t, tone]) => (
      <g key={t}>
        {Array.from({ length: 12 }).map((_, i) => <Box key={i} x={x + (i % 6) * 41} y={54 + Math.floor(i / 6) * 42} w={37} h={38} rx={9} t={i} tone={tone} size={15} />)}
        <T x={x + 122} y={38} size={16} weight={800} color={TONES[tone].text}>{`${t} của 12 lớp`}</T>
      </g>
    ))}
    <T x={623} y={101} size={24}>+</T>
    <Note y={182}>1 + 12 + 12 = 25 phần</Note>
  </Fig>
);

/** What the last token starts with, and what it still needs from another token. */
const OtherTokenFig = () => (
  <Fig h={250} label="Vector của chữ Oliver cuối lúc đầu chỉ chứa thông tin về chính nó. Điều nó cần biết nằm ở chữ Window phía trước">
    <SentenceRow y={104} tones={{ 10: 'green', 15: 'gray' }} fade />
    <path d={`M ${tokenX(10)} 100 C ${tokenX(10)} 30 ${tokenX(15)} 30 ${tokenX(15)} 86`} fill="none" stroke={TONES.green.stroke} strokeWidth={3} strokeDasharray="7 6" />
    <Arrow pts={[[tokenX(15), 86], [tokenX(15), 101]]} color={TONES.green.stroke} width={3} />
    <T x={(tokenX(10) + tokenX(15)) / 2} y={36} size={16} color={TONES.green.text}>phải có đường chuyển sang</T>
    <Box x={300} y={172} w={270} h={60} t={'Nằm ở "Window"'} sub={'từ này đứng sau "Oliver"'} tone="green" size={16} />
    <Down x={tokenX(10)} y1={168} y2={142} color={TONES.green.stroke} />
    <Box x={626} y={172} w={264} h={60} t={'Có sẵn ở "Oliver" cuối'} sub={'đây là chữ "Oliver"'} tone="blue" size={16} />
    <Down x={tokenX(15)} y1={168} y2={142} color={DEEP_BLUE} />
  </Fig>
);

/** One residual stream per token, drawn as horizontal lanes. `y` of each lane is LANES[i][1]. */
const LANES = [['Oliver', 40], ['Window', 114], ['Oliver', 188]] as const;
const Lanes = () => LANES.map(([t, y], i) => (
  <g key={i}>
    <Box x={16} y={y - 18} w={88} h={36} t={t} tone={i === 2 ? 'gray' : 'plain'} />
    <Arrow pts={[[108, y], [884, y]]} color="#94A3B8" width={5} />
  </g>
));

const LanesFig = () => (
  <Fig h={232} label="Ba token có ba residual stream riêng. MLP đọc và ghi trên cùng một kênh, attention chuyển thông tin từ kênh của Window sang kênh của Oliver cuối">
    <Lanes />
    <Arrow pts={[[300, 109], [300, 84], [326, 84]]} width={2.2} />
    <Box x={328} y={64} w={86} h={36} t="MLP" tone="orange" />
    <Arrow pts={[[416, 84], [442, 84], [442, 105]]} color={TONES.orange.stroke} width={2.8} />
    <Arrow pts={[[650, 117], [650, 180]]} color={TONES.green.stroke} width={4} />
    <T x={666} y={156} anchor="start" size={16} weight={800} color={TONES.green.text}>Attention</T>
  </Fig>
);

const FarFig = () => {
  const x = (l: number) => 180 + (l - 3) * 150;
  const [oliver, window, last] = [LANES[0][1], LANES[1][1], LANES[2][1]];
  return (
    <Fig h={246} label="Ở lớp 4, head 4.11 chuyển thông tin từ kênh của Oliver sang kênh của Window. Thông tin nằm lại đó tới lớp 7, nơi head 7.10 đọc và chuyển sang kênh của Oliver cuối">
      <Lanes />
      <path d={`M ${x(4)} ${window} H ${x(7)}`} stroke={TONES.orange.stroke} strokeWidth={9} />
      <Arrow pts={[[x(4), oliver + 3], [x(4), window - 7]]} color={TONES.orange.stroke} width={4} />
      <T x={x(4) + 14} y={83} anchor="start" size={16} weight={800} color={TONES.orange.text}>head 4.11 ghi</T>
      <Arrow pts={[[x(7), window + 5], [x(7), last - 5]]} color={TONES.green.stroke} width={4} />
      <T x={x(7) - 14} y={157} anchor="end" size={16} weight={800} color={TONES.green.text}>head 7.10 đọc</T>
      {[4, 5, 6, 7].map((l) => <T key={l} x={x(l)} y={232} size={15} weight={600} color={MUTED}>{`Lớp ${l}`}</T>)}
    </Fig>
  );
};

/** Parts of the score of "Window" at the last token, measured in lab 1.4. */
const ScoreFig = () => (
  <Fig h={150} label="Điểm của Window bằng embedding trừ 0.1, cộng 12 attention 13.9, cộng 12 MLP 1.8, cộng hằng số 0.4, ra 16.0">
    {([['Embedding', '−0.1', 'pink', 14], ['12 Attention', '13.9', 'green', 196], ['12 MLP', '1.8', 'orange', 378], ['Hằng số', '0.4', 'gray', 560], ['Điểm của "Window"', '16.0', 'blue', 740]] as const).map(([t, v, tone, x], i) => (
      <g key={t}>
        {i > 0 && <T x={x - 18} y={48} size={24}>{i === 4 ? '=' : '+'}</T>}
        <Box x={x} y={12} w={146} h={56} t={v} tone={tone} size={22} />
        <T x={x + 73} y={92} size={15.5} weight={600}>{t}</T>
      </g>
    ))}
    <Note y={132}>Hằng số do Layer Norm cuối cộng vào. Điểm được so với điểm trung bình của mọi từ</Note>
  </Fig>
);

/** Push of each block towards "Window" at the last token, against the average word. Output of lab 1.4. */
const PUSH_ATTENTION = [0.2, 0.06, 0.05, 0.1, 0.04, 0.32, 0.85, 2.06, 0.22, 2.3, 4.8, 2.85];
const PUSH_MLP = [-0.23, -0.13, 0, 0.13, -0.03, -0.14, -0.1, 0.34, 0.25, 0.68, 1.1, -0.1];

const CreditFig = () => {
  const zero = 226;
  const bar = (x: number, v: number, tone: 'green' | 'orange') => {
    const h = Math.max(1.5, Math.abs(v) * 38);
    return <rect x={x} y={v >= 0 ? zero - h : zero} width={24} height={h} rx={3} fill={TONES[tone].stroke} />;
  };
  return (
    <Fig h={296} label="Mức đẩy chữ Window của từng khối. Attention lớp 10 cao nhất với 4.80, các lớp 0 đến 5 gần như không đẩy">
      {([['Attention', 'green', 90], ['MLP', 'orange', 216]] as const).map(([t, tone, x]) => (
        <g key={t}>
          <rect x={x} y={14} width={18} height={18} rx={4} fill={TONES[tone].stroke} />
          <T x={x + 26} y={29} anchor="start" size={15.5}>{t}</T>
        </g>
      ))}
      <path d={`M 40 ${zero} H 880`} stroke="#94A3B8" strokeWidth="1.8" />
      {PUSH_ATTENTION.map((v, l) => {
        const x = 52 + l * 69;
        return (
          <g key={l}>
            {bar(x, v, 'green')}
            {bar(x + 27, PUSH_MLP[l], 'orange')}
            {v >= 0.8 && <T x={x + 12} y={zero - v * 38 - 8} size={14.5} weight={800} color={TONES.green.text}>{v.toFixed(2)}</T>}
            <T x={x + 25} y={260} size={14.5} weight={600} color={MUTED}>{l}</T>
          </g>
        );
      })}
      <T x={466} y={288} size={15} weight={600} color={MUTED}>Lớp</T>
    </Fig>
  );
};

const NormFig = () => (
  <Fig h={124} label="Vector cuối đi qua Layer Norm, được chia cho 16.79, rồi vào Unembedding để ra điểm của từng từ">
    <Box x={14} y={22} w={170} h={60} t="Vector cuối" tone="sky" size={17} />
    <Arrow pts={[[188, 52], [228, 52]]} />
    <Box x={232} y={22} w={238} h={60} t="Layer Norm" sub="chia cho 16.79" tone="amber" size={17} strong />
    <Arrow pts={[[474, 52], [510, 52]]} />
    <Box x={514} y={22} w={150} h={60} t="Unembedding" tone="violet" size={17} />
    <Arrow pts={[[668, 52], [720, 52]]} />
    <Box x={724} y={22} w={162} h={60} t="Điểm của mỗi từ" tone="plain" size={16} />
    <Note y={114}>16.79 là số đo được ở câu "Oliver Window"</Note>
  </Fig>
);

const RESIDUAL_SLIDES = {
  'rc-other-token': slide(<>Lúc đầu, vector của chữ "Oliver" cuối chỉ cho biết <B>đây là chữ "Oliver"</B>. Muốn đoán "Window", nó phải nhận được thông tin từ một token khác.</>, <OtherTokenFig />),
  'rc-map': slide(<>Đây là <B>GPT-2 small</B>, mô hình ta mổ xẻ suốt khóa. Nó có 12 lớp, mỗi lớp gồm 12 attention head và một khối MLP.</>, <GptMap />),
  'rc-stream': slide(<>Mỗi token có một vector 768 số chạy thẳng từ đầu đến cuối mô hình, gọi là <B>residual stream</B>.</>, <GptMap on={['stream']} />),
  'rc-read-write': slide(<>Mỗi khối đọc vector hiện tại, tính ra một vector mới rồi <B>cộng</B> vào. Vector cũ không bị thay, nó chỉ được cộng thêm.</>, <ReadWriteFig />),
  'rc-lanes': slide(<>Mỗi token có một residual stream riêng. MLP chỉ làm việc trong kênh của một token, còn <B>attention</B> lấy thông tin từ kênh này ghi sang kênh khác.</>, <LanesFig />),
  'rc-far': slide(<>Thông tin đã ghi nằm lại trong kênh cho tới khi có khối khác xóa. Vì vậy thứ head 4.11 ghi ở lớp 4 vẫn còn đó để head 7.10 ở lớp 7 <B>có thể đọc</B>.</>, <FarFig />),
  'rc-sum': slide(<>Vì mọi khối chỉ cộng thêm, vector cuối cùng là <B>tổng của 25 phần</B>. Ta biết chính xác phần nào do khối nào ghi.</>, (
    <div className="space-y-6">
      <SumFig />
      <Formula tex="x_{\text{cuối}} = x_{\text{embedding}} + \sum_{l=0}^{11} \left( \text{attention}_l + \text{mlp}_l \right)" />
    </div>
  )),
  'rc-norm': slide(<>Trước khi tính điểm các từ, vector cuối đi qua <B>Layer Norm</B> và bị chia cho một số. Cả 25 phần cùng chia cho số đó nên vẫn cộng lại được.</>, <NormFig />),
  'rc-score': slide(<>Mỗi từ trong từ điển có một hướng riêng, và <B>điểm</B> của từ là tích vô hướng của vector cuối với hướng đó. Vector cuối là một tổng, nên điểm cũng là một tổng.</>, <ScoreFig />),
  'rc-credit': slide(<>Nhờ phép cộng, ta <B>chia được công</B> cho từng khối. Đây là mức mỗi khối đẩy điểm của "Window" lên ở câu "Oliver Window", đo trên GPT-2.</>, <CreditFig />),
  'rc-sources': slide(<>Các số về GPT-2 được đo ở lab kế tiếp. Cách nhìn residual stream lấy từ các nguồn sau.</>, <Sources items={[
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits. Bài này gọi residual stream là kênh liên lạc'],
    ['Radford và cộng sự, 2019', 'Language Models are Unsupervised Multitask Learners, bài giới thiệu GPT-2'],
  ]} />),
};

// ── 1.4 Lab ──

const LAB_SLIDES = {
  'lab-activations': slide(<>Ta lấy mọi vector mà GPT-2 ghi vào residual stream, rồi tìm xem <B>khối nào</B> đã đẩy chữ "Window" lên.</>, (
    <div className="space-y-5">
      <GptMap on={['stream', 'attention', 'mlp']} />
      <Table head={['Lab này', 'Nội dung']} rows={[
        ['Input', 'Câu "My friend Oliver Window …", 16 token'],
        ['Output', '25 vector 768 số cho mỗi token'],
        ['Điều sẽ thấy', 'Cộng 25 phần ra đúng vector cuối. Phần lớn công thuộc về attention ở lớp 7, 9, 10 và 11'],
      ]} />
    </div>
  )),
  'lab-activations-end': slide(<>Lab này mới chỉ quan sát GPT-2. Muốn biết <B>phần nào thật sự cần</B> thì phải tắt nó đi, chương 4 sẽ làm việc đó.</>, (
    <Table size={16} hl={1} head={['Đã thấy', 'Chưa biết']} rows={[
      ['Head 7.10 nhìn vào hai chữ "Window"', 'Tắt nó đi thì GPT-2 còn đoán đúng không'],
      ['Các lớp 0 đến 5 gần như không đẩy trực tiếp "Window"', 'Chúng có ghi thông tin cho các lớp sau không'],
    ]} />
  )),
};

export const FOUNDATION_SLIDES = { ...WHY_SLIDES, ...CONCEPT_SLIDES, ...RESIDUAL_SLIDES, ...LAB_SLIDES };
