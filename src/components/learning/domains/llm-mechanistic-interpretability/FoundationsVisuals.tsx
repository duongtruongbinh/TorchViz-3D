// Chapter 1: why look inside a model, features and circuits, the residual stream, first lab.
// Every number without the note "chỉ để minh họa" was measured on GPT-2 small (see the course plan) or is cited.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Down, Fig, Formula, Grid, heat, MUTED, Plus, slide, Sources, T, Table, TONES, Vec } from '../deep-learning/transformer/kit';
import { GptMap } from './GptMap';
import { SENTENCE_VI, SentenceRow, tokenX } from './sentence';

const ILLUSTRATIVE = 'Số chỉ để minh họa';
const Note = ({ x = 450, y, children }: { x?: number; y: number; children: React.ReactNode }) => <T x={x} y={y} size={14} weight={500} color={MUTED}>{children}</T>;

/** Arc above the sentence from the reading token to the token it looks at. */
const Look = ({ from, to, y, h, w, label }: { from: number; to: number; y: number; h: number; w: number; label: string }) => {
  const color = TONES.green.stroke;
  const [a, b] = [tokenX(from), tokenX(to)];
  return (
    <g>
      <path d={`M ${a} ${y} C ${a} ${y - h} ${b} ${y - h} ${b} ${y - 10}`} fill="none" stroke={color} strokeWidth={w} />
      <Arrow pts={[[b, y - 14], [b, y - 1]]} color={color} width={3} />
      <T x={(a + b) / 2} y={y - h * 0.75 - 9} size={17} weight={800} color={TONES.green.text}>{label}</T>
    </g>
  );
};

// ── 1.1 Vì sao cần mở mô hình ──

const GuessFig = () => (
  <Fig h={358} label="GPT-2 đọc câu có tên Oliver Window hai lần rồi đoán từ sau chữ Oliver thứ ba. Window được 48.5%, cao nhất">
    <SentenceRow y={4} tones={{ 2: 'blue', 3: 'blue', 9: 'blue', 10: 'blue', 15: 'blue' }} />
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

const Wrong = ({ children }: { children: React.ReactNode }) => <span style={{ color: TONES.orange.text, fontWeight: 700 }}>{children}</span>;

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
      <Box x={20} y={y} w={270} h={64} t={left} tone={hot ? 'blue' : 'gray'} size={17} dash={hot} />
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
      {row(144, 'Các bước mô hình làm', 'Trọng số', 'train', 'Mechanistic Interpretability', true)}
    </Fig>
  );
};

const AnswerFig = () => (
  <Fig h={200} label="Từ chữ Oliver cuối, head 7.10 dành 0.80 chú ý cho Window thứ hai và 0.16 cho Window thứ nhất">
    <Look from={15} to={3} y={152} h={168} w={2} label="0.16" />
    <Look from={15} to={10} y={152} h={78} w={6} label="0.80" />
    <SentenceRow y={154} tones={{ 3: 'green', 10: 'green', 15: 'blue' }} fade />
  </Fig>
);

const WHY_SLIDES = {
  'why-guess': slide(<>"Oliver Window" là một <B>cái tên bịa</B>. Nhưng khi gặp lại chữ "Oliver", GPT-2 đoán ngay từ tiếp theo là <B>"Window"</B>.</>, <GuessFig />),
  'why-learned': slide(<>GPT-2 không nhớ sẵn cái tên này. Nó <B>học ngay trong câu</B>, và nhắc càng nhiều thì đoán càng chắc.</>, (
    <Table size={16} head={['Câu đưa vào', 'Thứ hạng của "Window"', 'Xác suất']} rows={[
      ['Today Oliver', '24 297', 'gần 0%'],
      ['My friend Oliver Window went to school. Today Oliver', '23', '0.4%'],
      ['My friend Oliver Window went to school. Then Oliver Window went home. Today Oliver', '1', '48.5%'],
    ]} />
  )),
  'why-box': slide(<>Ta thấy câu đi vào và từ đi ra. Phần nào ở giữa đã <B>tìm ra cái tên</B> thì nhìn từ ngoài không biết được.</>, <BlackBox />),
  'why-two-ways': slide(<>Hai mô hình có thể cùng trả lời đúng mà <B>làm theo hai cách</B>. Gặp một cái tên khác, chỉ một cách còn đúng.</>, (
    <Table size={16} head={['Hai mô hình giả định', 'Câu có "Oliver Window"', 'Câu có "Oliver Bridge"']} rows={[
      ['Chép từ đứng sau "Oliver" lần trước', 'Window', 'Bridge'],
      ['Luôn đoán "Window" sau "Oliver"', 'Window', <Wrong key="w">Window</Wrong>],
    ]} />
  )),
  'why-numbers': slide(<>Mở GPT-2 ra, ta chỉ gặp <B>124 triệu con số</B>. Đọc từng số một không cho biết mô hình làm gì.</>, <WeightsFig />),
  'why-reverse': slide(<><B>Mechanistic Interpretability</B> là việc dịch ngược các con số đó thành những bước mà con người đọc hiểu được.</>, <ReverseFig />),
  'why-four': slide(<>Đây là một trong bốn hướng giải thích mô hình. Ba hướng kia dừng trước khi chỉ ra <B>từng bước tính</B>.</>, (
    <Table size={16} head={['Hướng', 'Câu hỏi']} rows={[
      ['Behavioral', 'Đổi input thì output đổi ra sao'],
      ['Attributional', 'Từ nào trong input ảnh hưởng nhiều nhất'],
      ['Concept-based', 'Mô hình có biểu diễn khái niệm này không'],
      [<B key="m">Mechanistic</B>, 'Phần nào bên trong tính ra câu trả lời, qua những bước nào'],
    ]} />
  )),
  'why-answer': slide(<>Đây là một mảnh của lời giải. Khi đọc chữ "Oliver" cuối, <B>head 7.10</B> dành 96% chú ý cho hai chữ "Window". Tên này nghĩa là lớp 7, head 10, đếm từ 0.</>, <AnswerFig />),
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

const LevelsFig = () => (
  <Fig h={196} label="Bốn mức từ nhỏ đến lớn: trọng số, feature, circuit, hành vi, mỗi mức có một ví dụ">
    {([['Trọng số', '−0.22', 'gray'], ['Feature', 'đây là tên người', 'blue'], ['Circuit', 'tìm và chép tên', 'blue'], ['Hành vi', 'đoán "Window"', 'gray']] as const).map(([t, ex, tone], i) => {
      const h = 58 + i * 34;
      return (
        <g key={t}>
          <Box x={12 + i * 222} y={164 - h} w={208} h={h} t={t} tone={tone} size={18} />
          <T x={116 + i * 222} y={188} size={15.5} weight={600}>{ex}</T>
        </g>
      );
    })}
  </Fig>
);

const FeatureFig = () => (
  <Fig h={150} label="Token dog có các feature động vật, thú nuôi, có bốn chân">
    <Box x={150} y={52} w={150} h={46} t="dog" size={18} />
    <T x={225} y={122} size={15} weight={500} color={MUTED}>con chó</T>
    {['là động vật', 'là thú nuôi', 'có bốn chân'].map((t, i) => (
      <g key={t}>
        <Arrow pts={[[304, 75], [466, 27 + i * 48]]} width={1.8} />
        <Box x={470} y={6 + i * 48} w={240} h={42} t={t} tone="blue" size={16} />
      </g>
    ))}
  </Fig>
);

// Illustrative 2D activations: x is "thực phẩm", y is "động vật"
const O = [330, 262] as const;
const U = 74;
const at = (x: number, y: number) => [O[0] + x * U, O[1] - y * U] as const;
const WORDS2D = [['chó', 0.5, 2.7], ['mèo', 1.1, 2.4], ['cà rốt', 2.8, 0.4], ['bánh mì', 2.6, 1]] as const;

const DirectionFig = () => (
  <Fig h={306} label="Mỗi từ là một điểm. Đi theo hướng động vật gặp chó và mèo, đi theo hướng thực phẩm gặp cà rốt và bánh mì">
    <Arrow pts={[O, at(0, 3.2)]} color={TONES.green.stroke} width={3.4} />
    <Arrow pts={[O, at(3.6, 0)]} color={TONES.orange.stroke} width={3.4} />
    <T x={O[0] - 14} y={O[1] - 200} size={16} weight={800} anchor="end" color={TONES.green.text}>hướng "động vật"</T>
    <T x={at(3.6, 0)[0] + 10} y={O[1] + 6} size={16} weight={800} anchor="start" color={TONES.orange.text}>hướng "thực phẩm"</T>
    {WORDS2D.map(([t, x, y]) => (
      <g key={t}>
        <circle cx={at(x, y)[0]} cy={at(x, y)[1]} r={7} fill={DEEP_BLUE} />
        <T x={at(x, y)[0] + 14} y={at(x, y)[1] + 6} size={16} anchor="start">{t}</T>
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
      <Vec x={376} y={y} v={['0', '1', '0']} tone="green" />
      <T x={578} y={y + 29} size={16} anchor="start" color={MUTED}>{sum}</T>
      <Box x={796} y={y} w={84} h={46} t={total} tone={on ? 'green' : 'gray'} size={19} />
    </g>
  );
  return (
    <Fig h={196} label="Activation của chó nhân vô hướng với hướng động vật ra 3, của cà rốt ra 0">
      <T x={238} y={18} size={15} color={MUTED}>activation</T>
      <T x={464} y={18} size={15} color={TONES.green.text}>hướng "động vật"</T>
      {row(30, 'chó', ['1', '3', '2'], '1×0 + 3×1 + 2×0 =', '3', true)}
      {row(100, 'cà rốt', ['4', '0', '1'], '4×0 + 0×1 + 1×0 =', '0', false)}
      <Note y={186}>{ILLUSTRATIVE}</Note>
    </Fig>
  );
};

const CarFig = () => (
  <Fig h={246} label="Neuron cửa kính ở phía trên và neuron bánh xe ở phía dưới nối vào neuron ô tô">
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
    <T x={440} y={64} size={15.5} color={DEEP_BLUE}>nằm ở phía trên</T>
    <T x={440} y={194} size={15.5} color={DEEP_BLUE}>nằm ở phía dưới</T>
    <g>
      <rect x={572} y={62} width={240} height={122} rx={16} fill={TONES.blue.fill} />
      <path d="M 602 142 V 118 L 640 112 L 664 84 H 722 L 748 112 L 782 118 V 142 z" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="3.5" strokeLinejoin="round" />
      {[644, 740].map((x) => <circle key={x} cx={x} cy={144} r={15} fill="#475569" stroke="#FFFFFF" strokeWidth="4" />)}
      <T x={692} y={212} size={17} weight={800}>ô tô</T>
    </g>
  </Fig>
);

/** The two heads of the running example. Attention numbers are measured, the wire between them is proved in chapter 3. */
const TwoHeadsFig = () => (
  <Fig h={330} label="Head 4.11 ở chữ Window ghi rằng từ trước là Oliver. Head 7.10 ở chữ Oliver cuối tìm ghi chú đó và chép Window">
    <SentenceRow y={114} tones={{ 9: 'orange', 10: 'green', 15: 'blue' }} fade />
    <path d={`M ${tokenX(10)} 110 C ${tokenX(10)} 76 ${tokenX(9)} 76 ${tokenX(9)} 100`} fill="none" stroke={TONES.orange.stroke} strokeWidth={3} />
    <Arrow pts={[[tokenX(9), 96], [tokenX(9), 111]]} color={TONES.orange.stroke} width={3} />
    <Box x={246} y={8} w={420} h={56} t="Head 4.11 nhìn từ đứng ngay trước" sub={'ở "Window" nó ghi lại là trước đó có "Oliver"'} tone="orange" size={16} />
    <path d={`M ${tokenX(15)} 152 C ${tokenX(15)} 220 ${tokenX(10)} 220 ${tokenX(10)} 166`} fill="none" stroke={DEEP_BLUE} strokeWidth={3} />
    <Arrow pts={[[tokenX(10), 170], [tokenX(10), 152]]} color={DEEP_BLUE} width={3} />
    <Box x={400} y={226} w={420} h={56} t="Head 7.10 tìm từ có ghi chú đó" sub={'rồi chép "Window" sang làm từ kế tiếp'} tone="blue" size={16} />
    <Note y={320}>Chương 3 sẽ kiểm chứng rằng hai head này thật sự nối với nhau</Note>
  </Fig>
);

const CONCEPT_SLIDES = {
  'fc-levels': slide(<>Không ai đọc hiểu nổi 124 triệu con số. Ta gom chúng thành hai đơn vị có nghĩa là <B>feature</B> và <B>circuit</B>.</>, <LevelsFig />),
  'fc-feature': slide(<><B>Feature</B> là một tính chất của input mà mô hình ghi lại bên trong và con người hiểu được.</>, <FeatureFig />),
  'fc-direction': slide(<>Khi đọc một từ, mô hình tạo ra một vector gọi là <B>activation</B>. Người ta cho rằng mỗi feature ứng với <B>một hướng</B> trong không gian của các vector này.</>, <DirectionFig />),
  'fc-measure': slide(<>Muốn biết một từ mang feature nhiều hay ít, ta lấy <B>tích vô hướng</B> của activation với hướng đó.</>, <MeasureFig />),
  'fc-car': slide(<>Nhiều feature nối với nhau để làm một việc thì tạo thành <B>circuit</B>. Trong mô hình ảnh InceptionV1, feature cửa kính và bánh xe ghép thành ô tô.</>, <CarFig />),
  'fc-heads': slide(<>Trong mô hình ngôn ngữ, mỗi nút của circuit thường là <B>cả một head</B>. Circuit đoán ra "Window" cần ít nhất hai head.</>, <TwoHeadsFig />),
  'fc-universal': slide(<>Cùng một circuit có thể xuất hiện ở nhiều mô hình. Hai loại head vừa rồi có cả trong GPT-2 lẫn <B>Qwen2.5</B>, một mô hình ra đời sau 5 năm.</>, (
    <div>
      <Table size={16} head={['Đo trên', 'GPT-2 small, 2019', 'Qwen2.5-0.5B, 2024']} rows={[
        ['Tổng số head', '144', '336'],
        ['Head nhìn từ đứng trước', '3', '8'],
        ['Head tìm và chép', '5', '12'],
      ]} />
      <p className="mt-4 text-center text-[#64748B]" style={{ fontSize: '14px' }}>Chỉ đếm những head dành trên một nửa chú ý cho đúng token cần nhìn, trên chuỗi token ngẫu nhiên lặp lại hai lần</p>
    </div>
  )),
  'fc-hypotheses': slide(<>Ba ý vừa học đều là <B>giả thuyết</B>. Chúng đúng trong nhiều trường hợp nhưng chưa phải luôn luôn.</>, (
    <Table size={16} head={['Giả thuyết', 'Điều chưa chắc']} rows={[
      ['Mỗi feature là một hướng', 'Có feature cần nhiều chiều, như các ngày trong tuần xếp thành vòng tròn'],
      ['Feature nối lại thành circuit', 'Năm 2025, cách lần circuit của Anthropic mới giải thích thỏa đáng khoảng một phần tư số câu họ thử'],
      ['Các mô hình có circuit giống nhau', 'Kết quả hiện còn trái ngược nhau giữa các nghiên cứu'],
    ]} />
  )),
  'fc-sources': slide(<>Các nguồn dùng trong bài này.</>, <Sources items={[
    ['Olah và cộng sự, 2020', 'Zoom In, An Introduction to Circuits. Nguồn của ví dụ ô tô và ba giả thuyết'],
    ['Rai và cộng sự, 2024', 'A Practical Review of Mechanistic Interpretability. Nguồn của ví dụ "dog"'],
    ['Olsson và cộng sự, 2022', 'In-context Learning and Induction Heads'],
    ['Lindsey và cộng sự, 2025', 'On the Biology of a Large Language Model'],
    ['Engels và cộng sự, 2024', 'Not All Language Model Features Are One-Dimensionally Linear'],
  ]} />),
};

// ── 1.3 Residual stream là kênh chung ──

const ReadWriteFig = () => (
  <Fig h={250} label="Vector 2, trừ 1, 0, 1. Attention cộng thêm 3 vào số thứ ba, MLP cộng 1 vào số đầu và trừ 2 ở số cuối">
    {([[10, ['2', '−1', '0', '1']], [338, ['2', '−1', '3', '1']], [666, ['3', '−1', '3', '−1']]] as const).map(([x, v], i) => (
      <Vec key={x} x={x} y={166} v={v} tone="sky" pitch={54} focus={i === 1 ? [2] : i === 2 ? [0, 3] : undefined} />
    ))}
    {([[236, 'Attention', 'green', ['0', '0', '3', '0']], [564, 'MLP', 'orange', ['1', '0', '0', '−2']]] as const).map(([x, t, tone, v]) => (
      <g key={t}>
        <Arrow pts={[[x - 82, 162], [x - 82, 34], [x - 60, 34]]} width={2} />
        <Box x={x - 56} y={10} w={168} h={48} t={t} tone={tone} size={16} />
        <Down x={x + 48} y1={61} y2={80} width={2} />
        <Vec x={x - 62} y={84} v={v} tone={tone} pitch={54} />
        <Arrow pts={[[x + 48, 134], [x + 48, 177]]} color={TONES[tone].stroke} width={2.6} />
        <Plus x={x + 48} y={190} />
      </g>
    ))}
    {[[232, 270], [298, 336], [560, 598], [626, 664]].map(([a, b], i) => <Arrow key={a} pts={[[a, 190], [b, 190]]} color={DEEP_BLUE} width={3} head={i % 2 === 1} />)}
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

const HeadSizeFig = () => (
  <Fig h={226} label="Head đọc 64 số từ 768 số của residual stream, rồi ghi trở lại">
    <rect x={20} y={164} width={860} height={34} rx={12} fill={TONES.sky.fill} stroke={DEEP_BLUE} strokeWidth={2} />
    <T x={450} y={187} size={16} weight={800} color={DEEP_BLUE}>residual stream, 768 số</T>
    <Arrow pts={[[270, 160], [270, 116]]} width={2.4} />
    <T x={256} y={144} anchor="end" size={16}>đọc</T>
    <Arrow pts={[[630, 116], [630, 160]]} color={TONES.green.stroke} width={3} />
    <T x={646} y={144} anchor="start" size={16} color={TONES.green.text}>ghi</T>
    <Box x={234} y={74} w={72} h={38} t="64 số" tone="green" size={15} />
    <Arrow pts={[[310, 93], [360, 93]]} />
    <Box x={364} y={64} w={172} h={58} t="Một head" tone="green" size={18} strong />
    <Arrow pts={[[540, 93], [590, 93]]} />
    <Box x={594} y={74} w={72} h={38} t="64 số" tone="green" size={15} />
    <T x={450} y={34} size={16} weight={600} color={MUTED}>768 / 12 head = 64</T>
  </Fig>
);

const FarFig = () => {
  const x = (l: number) => 72 + l * 69;
  return (
    <Fig h={226} label="Head 4.11 ghi vào residual stream ở lớp 4, các head ở lớp 5, 6 và 7 đọc lại">
      <Arrow pts={[[24, 160], [888, 160]]} color={DEEP_BLUE} width={6} />
      {Array.from({ length: 12 }).map((_, l) => <T key={l} x={x(l)} y={198} size={15} color={l >= 4 && l <= 7 ? DARK_INK : MUTED} weight={l >= 4 && l <= 7 ? 800 : 500}>{`Lớp ${l}`}</T>)}
      <Box x={x(4) - 50} y={24} w={72} h={44} t="4.11" tone="orange" size={16} />
      <Arrow pts={[[x(4) - 14, 72], [x(4) - 14, 154]]} color={TONES.orange.stroke} width={3.4} />
      <T x={x(4) - 26} y={118} anchor="end" size={16} color={TONES.orange.text}>ghi</T>
      {([['5.5', 5], ['6.9', 6], ['7.10', 7]] as const).map(([t, l]) => (
        <g key={t}>
          <Box x={x(l) - 32} y={24} w={64} h={44} t={t} tone="blue" size={16} />
          <Arrow pts={[[x(l), 154], [x(l), 72]]} color={TONES.sky.stroke} width={2.4} />
        </g>
      ))}
      <T x={x(7) + 16} y={118} anchor="start" size={16} color={DEEP_BLUE}>đọc</T>
    </Fig>
  );
};

const CrowdedFig = () => (
  <Fig h={172} label="Residual stream có 768 chiều, còn các khối MLP có tổng cộng 36 864 neuron, gấp 48 lần">
    <T x={20} y={24} anchor="start" size={16}>Residual stream</T>
    <rect x={20} y={34} width={860 / 48} height={34} rx={6} fill={DEEP_BLUE} />
    <T x={50} y={57} anchor="start" size={16} weight={800} color={DEEP_BLUE}>768 chiều</T>
    <T x={20} y={108} anchor="start" size={16}>Neuron của 12 khối MLP</T>
    <rect x={20} y={118} width={860} height={34} rx={8} fill={TONES.orange.stroke} opacity={0.7} />
    <T x={450} y={141} size={16} weight={800}>12 × 3 072 = 36 864 neuron</T>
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
  <Fig h={176} label="Residual stream đi qua Layer Norm trước khi vào Attention, kết quả cộng trở lại stream">
    <Arrow pts={[[30, 146], [870, 146]]} color={DEEP_BLUE} width={6} />
    <Arrow pts={[[190, 140], [190, 54], [262, 54]]} width={2.4} />
    <Box x={266} y={28} w={160} h={52} t="Layer Norm" tone="amber" size={16.5} strong />
    <Arrow pts={[[430, 54], [496, 54]]} width={2.4} />
    <Box x={500} y={28} w={160} h={52} t="Attention" tone="green" size={16.5} />
    <Arrow pts={[[664, 54], [730, 54], [730, 133]]} color={TONES.green.stroke} width={3} />
    <Plus x={730} y={146} />
  </Fig>
);

const RESIDUAL_SLIDES = {
  'rc-map': slide(<>Đây là <B>GPT-2 small</B>, mô hình ta mổ xẻ suốt khóa. Nó có 12 lớp, mỗi lớp gồm 12 attention head và một khối MLP.</>, <GptMap />),
  'rc-stream': slide(<>Mỗi token có một vector <B>768 số</B> chạy thẳng từ đầu đến cuối mô hình, gọi là <B>residual stream</B>.</>, <GptMap on={['stream']} />),
  'rc-read-write': slide(<>Mỗi khối <B>đọc</B> vector hiện tại, tính ra một vector mới rồi <B>cộng</B> vào. Những số nó không đụng tới vẫn giữ nguyên.</>, <ReadWriteFig />),
  'rc-sum': slide(<>Vì mọi khối chỉ cộng thêm, vector cuối cùng là <B>tổng của 25 phần</B>. Ta biết chính xác phần nào do khối nào ghi.</>, <SumFig />),
  'rc-formula': slide(<>Viết thành công thức, với x là vector của token và mỗi lớp <B>ghi hai lần</B>.</>, (
    <div className="space-y-6">
      <Formula tex="x_{\text{cuối}} = x_{\text{embedding}} + \sum_{l=0}^{11} \left( \text{attention}_l + \text{mlp}_l \right)" />
      <GptMap on={['embedding', 'attention', 'mlp']} />
    </div>
  )),
  'rc-head-size': slide(<>Một head chỉ làm việc với <B>64 số</B>, nhỏ hơn residual stream 12 lần. Vì vậy mỗi head chỉ đọc và ghi trong một phần nhỏ của kênh chung.</>, <HeadSizeFig />),
  'rc-far': slide(<>Thông tin đã ghi sẽ ở lại cho đến khi có khối khác xóa. Nhờ vậy một head ở lớp 4 có thể <B>gửi tin</B> cho các head ở những lớp sau.</>, <FarFig />),
  'rc-crowded': slide(<>Kênh chung <B>rất chật</B>. Số neuron của GPT-2 nhiều gấp 48 lần số chiều của residual stream, nên nhiều thông tin phải nằm chồng lên nhau.</>, <CrowdedFig />),
  'rc-credit': slide(<>Nhờ phép cộng, ta <B>chia được công</B> cho từng khối. Đây là mức mỗi khối đẩy điểm của "Window" lên ở câu "Oliver Window", đo trên GPT-2.</>, <CreditFig />),
  'rc-norm': slide(<>Hình đơn giản này bỏ qua một bước. Trước khi đọc, mỗi khối đưa vector qua <B>Layer Norm</B>, nên khi chia công ta phải tính cả hệ số chia của bước đó.</>, <NormFig />),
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
  'lab-activations-end': slide(<>Các lớp đầu hầu như không đẩy trực tiếp chữ "Window". Điều đó <B>chưa có nghĩa</B> là chúng vô ích, vì chúng có thể đã ghi thông tin cho các lớp sau đọc.</>, <CreditFig />),
};

export const FOUNDATION_SLIDES = { ...WHY_SLIDES, ...CONCEPT_SLIDES, ...RESIDUAL_SLIDES, ...LAB_SLIDES };
