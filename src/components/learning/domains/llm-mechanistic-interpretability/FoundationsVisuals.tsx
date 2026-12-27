// Chapter 1: why look inside a model (1.1), features and circuits (1.8), the first lab (1.9).
// Every number without the note "chỉ để minh họa" was measured on GPT-2 small (see the course plan) or is cited.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Down, Fig, Grid, heat, MUTED, slide, Sources, T, Table, TONES, Vec } from '../deep-learning/transformer/kit';
import { Hot, ILLUSTRATIVE, Known, Look, Note, num, SENTENCE_VI, SentenceRow, TableNote, tokenX } from './shared';

// ── 1.1 Vì sao cần mở mô hình ──

const GuessFig = () => (
  <Fig h={384} label="GPT-2 đọc câu có tên Oliver Window hai lần rồi đoán từ sau chữ Oliver thứ ba. Window được 48.5%, cao nhất">
    <SentenceRow y={4} tones={{ 2: 'gray', 3: 'gray', 9: 'gray', 10: 'gray', 15: 'gray' }} />
    <Note y={62}>{SENTENCE_VI}</Note>
    <Down x={450} y1={76} y2={98} />
    <Box x={370} y={102} w={160} h={44} t="GPT-2" tone="gray" size={16} />
    <Down x={450} y1={149} y2={171} />
    <Bars x={236} y={178} labelW={96} w={330} h={26} gap={9} full={0.485} best={0} fmt={(v) => `${(v * 100).toFixed(1)}%`} items={[['Window', 0.485], ['is', 0.08], ['was', 0.067], ["'s", 0.031], ['window', 0.03]]} />
    <Note y={374}>Năm từ GPT-2 cho xác suất cao nhất. Viết hoa và viết thường được tính là hai từ khác nhau</Note>
  </Fig>
);

/** The same weights and different activations for two sentences. Activations: residual stream after layer 7, last token. */
const TwoKindsFig = () => (
  <Fig h={248} label="Trọng số giống hệt nhau ở hai câu. Activation khác nhau, vì được tính lại cho từng câu">
    <T x={416} y={20} size={16}>trọng số</T>
    <T x={736} y={20} size={16} weight={800} color={DEEP_BLUE}>activation</T>
    {([['Câu có "Oliver Window"', ['−0.79', '0.66', '7.17', '0.92', '…']], ['Câu có "Oliver Bridge"', ['−2.67', '1.07', '6.05', '0.66', '…']]] as const).map(([t, v], i) => (
      <g key={t}>
        <T x={244} y={74 + i * 78} size={16} anchor="end">{t}</T>
        <Vec x={272} y={48 + i * 78} v={['0.05', '0.03', '0.05', '0.02', '…']} pitch={56} />
        <Vec x={590} y={48 + i * 78} v={v} tone="blue" pitch={57} />
      </g>
    ))}
    <T x={416} y={112} size={15} weight={500} color={MUTED}>giống hệt nhau</T>
    <T x={736} y={112} size={15} color={DEEP_BLUE}>khác nhau</T>
    <Note y={210}>Đo trên GPT-2 small. Trọng số lấy ở một ma trận của lớp 7, activation lấy ở từ "Oliver" cuối, sau lớp 7</Note>
    <Note y={234}>Lớp là một chặng tính, GPT-2 small có 12 lớp. "Bridge" là cây cầu, cũng dùng làm họ bịa</Note>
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
    <Note y={258}>Một góc của một ma trận ở lớp 7. Đây là 45 trong 124 439 808 trọng số của GPT-2 small</Note>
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
  <Fig h={232} label="Từ chữ Oliver cuối, một bộ phận ở lớp 7 dành 0.80 chú ý cho Window thứ hai và 0.16 cho Window thứ nhất">
    <Look from={15} to={3} y={152} h={168} w={2} label="0.16" plain />
    <Look from={15} to={10} y={152} h={78} w={6} label="0.80" plain />
    <SentenceRow y={154} tones={{ 3: 'green', 10: 'green', 15: 'gray' }} fade />
    <Note y={222}>Đường nối "Oliver" cuối với từ được nhìn. Số là tỉ lệ chú ý dành cho từ đó, cộng hết 16 từ thì bằng 1</Note>
  </Fig>
);

const WHY_SLIDES = {
  'why-guess': slide(<>"Oliver Window" là một cái tên bịa. Câu nhắc tên này hai lần, và khi gặp lại chữ "Oliver", GPT-2 đoán ngay từ tiếp theo là <B>"Window"</B>.</>, <GuessFig />),
  'why-learned': slide(<>Cái tên này đến từ <B>câu đưa vào</B>. Bỏ nó khỏi câu thì GPT-2 gần như không thể đoán ra, còn nhắc hai lần thì đoán chắc hơn hẳn nhắc một lần.</>, (
    <div>
      <Table size={16} head={['Câu đưa vào', 'Hạng của "Window"', 'Xác suất']} rows={[
        ['Today Oliver', '24 297', 'gần 0%'],
        ['My friend Oliver Window went to school. Today Oliver', '23', '0.4%'],
        ['My friend Oliver Window went to school. Then Oliver Window went home. Today Oliver', '1', <Hot key="h">48.5%</Hot>],
      ]} />
      <TableNote>GPT-2 chấm điểm 50 257 từ và mẩu chữ trong từ điển của nó. Hạng 1 là được chấm cao nhất</TableNote>
    </div>
  )),
  'why-kinds': slide(<>Trong mô hình có hai loại số. Trọng số được học khi train rồi giữ cố định. <B>Activation</B> là những số tính ra khi đọc một câu, đổi câu thì chúng đổi theo.</>, <TwoKindsFig />),
  'why-where': slide(<>Vậy lúc đọc câu, cái tên nằm trong <B>activation</B>. Đọc xong thì activation bị bỏ đi, nên sang câu khác GPT-2 không còn biết "Oliver Window" là ai.</>, (
    <Table size={16} head={['Lúc nào', 'Trọng số', 'Activation', 'Tên "Oliver Window" nằm ở đâu']} rows={[
      ['Khi train', 'thay đổi', 'tính rồi bỏ', 'không ở đâu, vì là tên bịa'],
      ['Khi đọc câu của ta', 'giữ nguyên', 'tính cho câu này', <Hot key="a">trong activation</Hot>],
      ['Khi đọc một câu khác', 'giữ nguyên', 'tính lại từ đầu', 'không còn'],
    ]} />
  )),
  'why-box': slide(<>Ta thấy câu đi vào và từ đi ra. Phần nào ở giữa đã <B>tìm ra cái tên</B> thì nhìn từ ngoài không biết được.</>, <BlackBox />),
  'why-two-ways': slide(<>Vì nhiều cách làm khác nhau cho <B>cùng một câu trả lời</B>. Đổi tên thì loại được cách đầu trong bảng, nhưng không phân biệt được hai cách sau.</>, (
    <div>
      <Table size={16} head={['Cách làm', 'Câu có "Oliver Window"', 'Câu có "Oliver Bridge"']} rows={[
      ['Luôn đoán "Window" sau "Oliver"', 'Window', <Wrong key="w">Window, sai</Wrong>],
      ['Tìm "Oliver" lần trước, chép từ đứng ngay sau', 'Window', <Hot key="a">Bridge</Hot>],
      ['Tìm chữ "went", chép từ đứng ngay trước', 'Window', <Hot key="b">Bridge</Hot>],
      ['GPT-2 thật', 'Window, 48.5%', 'Bridge, 54.7%'],
    ]} />
      <TableNote>Đổi cả chữ "went" thì tách được hai cách này, nhưng vẫn còn nhiều cách khác. Thử từ bên ngoài chỉ loại bớt cách sai</TableNote>
    </div>
  )),
  'why-numbers': slide(<>Muốn biết GPT-2 dùng cách nào thì phải mở nó ra. Nhưng bên trong chỉ có <B>124 triệu con số</B>, và nhìn từng số thì không thấy cách làm nào cả.</>, <WeightsFig />),
  'why-reverse': slide(<><B>Mechanistic Interpretability</B> là việc dịch ngược các con số đó thành những bước mà con người đọc hiểu được.</>, (
    <div>
      <ReverseFig />
      <TableNote>Trọng số giữ cách làm. Activation cho thấy cách làm đó chạy trên một câu, nên khóa này đọc cả hai</TableNote>
    </div>
  )),
  'why-answer': slide(<>Đây là một kết quả ta sẽ tự tìm ra. Khi đọc tới "Oliver" cuối, một attention head ở lớp 7 lấy thông tin chủ yếu từ <B>hai chữ "Window"</B>. Bài 1.3 giải thích attention head là gì.</>, <AnswerFig />),
  'why-check': slide(<>Thấy head đó nhìn vào "Window" chưa chứng minh được nó quyết định câu trả lời. Cả khóa đi theo hai bước, <B>nhìn để đoán, can thiệp để kiểm</B>.</>, (
    <Table size={16} head={['', 'Nhìn', 'Can thiệp']} rows={[
      ['Làm gì', 'Xem các số bên trong, không đổi gì', 'Đổi một phần bên trong, rồi xem câu trả lời'],
      ['Biết được', 'Phần nào có thể liên quan', 'Phần đó có làm thay đổi câu trả lời không'],
      ['Ví dụ', 'Head ở lớp 7 nhìn vào "Window"', 'Tắt head đó, GPT-2 còn đoán "Window" không'],
      ['Học ở', 'chương 1 đến 3', 'từ chương 4'],
    ]} />
  )),
  'why-four': slide(<>Bereska và Gavves (2024) chia các cách giải thích mô hình thành bốn hướng. Khóa này học <B>hướng cuối</B>, và ghé qua hướng Concept-based ở một chương.</>, (
    <Table size={16} head={['Hướng', 'Cách làm', 'Với câu "Oliver Window"']} rows={[
      ['Behavioral', 'Đổi input rồi xem output, không mở mô hình', 'Đổi "Window" thành "Bridge" thì mô hình có đoán "Bridge" không'],
      ['Attributional', 'Đo mức ảnh hưởng của từng từ trong input', 'Từ nào khiến mô hình đoán "Window"'],
      ['Concept-based', 'Tìm một khái niệm trong các vector bên trong', 'Có vector nào cho biết "Oliver" là tên người không'],
      [<Hot key="m">Mechanistic</Hot>, 'Tìm các phần bên trong và cách chúng nối với nhau', 'Head nào tìm ra "Window", head nào giúp nó'],
    ]} />
  )),
  'why-roadmap': slide(<>Khóa học trả lời lần lượt <B>tám câu hỏi</B>, phần lớn trên chính câu "Oliver Window".</>, (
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

// ── 1.8 Feature và circuit ──

const FeatureFig = () => (
  <Fig h={262} label="Token dog có các feature động vật, thú nuôi, có bốn chân. Bên trong mô hình chỉ có một vector 768 số">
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
    <T x={430} y={201} size={15.5} anchor="end">Trong mô hình không có nhãn chữ nào, chỉ có</T>
    <Vec x={446} y={175} v={['·', '·', '·', '…', '·']} pitch={36} />
    <T x={646} y={201} size={15.5} anchor="start">768 số</T>
    <Note y={252}>Ví dụ "dog" của Rai và cộng sự, 2024</Note>
  </Fig>
);

const OneNumberFig = () => (
  <Fig h={222} label="Một ô trong vector có giá trị lớn với cả tên người lẫn dấu phẩy, nên không thể gọi nó là ô tên người">
    <T x={376} y={24} size={15} weight={500} color={MUTED}>giá trị ở ô thứ 3</T>
    {([['Oliver', ['0.2', '−1.0', '5.1', '0.4']], ['dấu phẩy', ['−0.7', '0.3', '4.8', '1.1']], ['went', ['0.9', '0.6', '0.1', '−0.5']]] as const).map(([t, v], i) => (
      <g key={t}>
        <Box x={60} y={38 + i * 52} w={130} h={42} t={t} />
        <Vec x={216} y={38 + i * 52} v={v} pitch={64} focus={[2]} />
      </g>
    ))}
    <T x={530} y={90} anchor="start" size={16}>Lớn với "Oliver", và cũng lớn với dấu phẩy.</T>
    <T x={530} y={118} anchor="start" size={16}>Gọi ô này là "tên người" thì sai.</T>
    <Note y={212}>{ILLUSTRATIVE}</Note>
  </Fig>
);

// Illustrative plane. A word is `a` steps along "animal" plus `f` steps along "food"; the two directions are perpendicular
const O = [330, 262] as const;
const U = 68;
const ANIMAL = [-0.5, 0.866] as const;
const FOOD = [0.866, 0.5] as const;
const at = (a: number, f: number) => [O[0] + (a * ANIMAL[0] + f * FOOD[0]) * U, O[1] - (a * ANIMAL[1] + f * FOOD[1]) * U] as const;
const WORDS2D = [['chó', 3, 0.3, 'r'], ['mèo', 2.2, -0.2, 'l'], ['cà rốt', 0.3, 2.5, 'l'], ['bánh mì', -0.2, 3.2, 'r']] as const;

type PlaneFigProps = { measure?: boolean; both?: boolean; work?: readonly string[]; label: string; children?: React.ReactNode };
/** The same plane on three slides: the directions, the reading along "animal", and one word that has both features. */
const FeaturePlane = ({ measure, both, work, label, children }: PlaneFigProps) => (
  <Fig h={334 + (work ? work.length * 26 + 6 : 0)} label={label}>
    <Arrow pts={[[O[0] - 190, O[1]], [O[0] + 330, O[1]]]} width={1.6} />
    <Arrow pts={[[O[0], O[1] + 10], [O[0], 14]]} width={1.6} />
    <T x={O[0] + 330} y={O[1] + 22} size={14} weight={500} anchor="end" color={MUTED}>số thứ nhất</T>
    <T x={O[0] + 10} y={20} size={14} weight={500} anchor="start" color={MUTED}>số thứ hai</T>
    <Arrow pts={[O, at(3.6, 0)]} color={TONES.green.stroke} width={3.6} />
    <Arrow pts={[O, at(0, 3.8)]} color={TONES.orange.stroke} width={3.6} op={measure ? 0.3 : 1} />
    <T x={at(3.6, 0)[0] - 12} y={at(3.6, 0)[1] + 8} size={16} weight={800} anchor="end" color={TONES.green.text}>hướng "động vật"</T>
    <T x={at(0, 3.8)[0] + 12} y={at(0, 3.8)[1] + 4} size={16} weight={800} anchor="start" color={TONES.orange.text} op={measure ? 0.4 : 1}>hướng "thức ăn"</T>
    {(both ? [['gà', 2.4, 2, 'r'] as const] : WORDS2D).map(([t, a, f, side]) => {
      const [x, y] = at(a, f);
      return (
        <g key={t}>
          {(measure || both) && <path d={`M ${x} ${y} L ${at(a, 0)[0]} ${at(a, 0)[1]}`} stroke="#64748B" strokeWidth={1.6} strokeDasharray="5 5" />}
          {both && <path d={`M ${x} ${y} L ${at(0, f)[0]} ${at(0, f)[1]}`} stroke="#64748B" strokeWidth={1.6} strokeDasharray="5 5" />}
          <circle cx={x} cy={y} r={7} fill="#475569" />
          <T x={side === 'r' ? x + 12 : x - 12} y={side === 'r' ? y + 14 : y - 4} size={16} anchor={side === 'r' ? 'start' : 'end'}>{t}</T>
        </g>
      );
    })}
    {children}
    {work?.map((t, i) => <T key={t} x={450} y={322 + i * 26} size={16}>{t}</T>)}
    <Note y={326 + (work ? work.length * 26 + 4 : 0)}>{`${ILLUSTRATIVE}. Mũi tên hướng vẽ dài hơn 1 cho dễ nhìn`}</Note>
  </Fig>
);

const Readings = ({ title, rows }: { title: string; rows: ReadonlyArray<readonly [string, string, 'green' | 'orange' | 'gray']> }) => (
  <g>
    <T x={722} y={96} size={15} anchor="start" weight={500} color={MUTED}>{title}</T>
    {rows.map(([t, v, tone], i) => (
      <g key={t}>
        <T x={796} y={129 + i * 32} size={16} anchor="end">{t}</T>
        <T x={816} y={129 + i * 32} size={17} weight={800} anchor="start" color={TONES[tone].text}>{v}</T>
      </g>
    ))}
  </g>
);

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

/** The two heads of the running example on one frame. The second slide adds the second head. */
const TwoHeadsFig = ({ second }: { second?: boolean }) => (
  <Fig h={312} label={second ? 'Từ chữ Oliver cuối, head 7.10 tìm token có ghi chú trước tôi là Oliver, và gặp Window' : 'Ở chữ Window thứ hai, head 4.11 nhìn Oliver đứng ngay trước rồi ghi vào vector của Window'}>
    <SentenceRow y={104} tones={second ? { 10: 'green', 15: 'gray' } : { 9: 'gray', 10: 'blue' }} fade />
    <g opacity={second ? 0.4 : 1}>
      <path d={`M ${tokenX(9)} 100 C ${tokenX(9)} 66 ${tokenX(10)} 66 ${tokenX(10)} 88`} fill="none" stroke={TONES.green.stroke} strokeWidth={3} />
      <Arrow pts={[[tokenX(10), 86], [tokenX(10), 101]]} color={TONES.green.stroke} width={3} />
      <Box x={300} y={8} w={360} h={48} t="Head 4.11 lấy thông tin của từ ngay trước" tone="green" />
    </g>
    <Down x={tokenX(10)} y1={142} y2={166} />
    <Box x={420} y={170} w={250} h={56} t={'Vector của "Window"'} sub={'có thêm "trước tôi là Oliver"'} tone={second ? 'gray' : 'blue'} />
    {second && (
      <g>
        <path d={`M 674 198 C 760 198 ${tokenX(15)} 200 ${tokenX(15)} 156`} fill="none" stroke={TONES.green.stroke} strokeWidth={3.4} />
        <Arrow pts={[[tokenX(15), 158], [tokenX(15), 142]]} color={TONES.green.stroke} width={3.4} />
        <Box x={560} y={242} w={330} h={44} t={'Head 7.10 tìm "trước tôi là Oliver"'} tone="green" />
      </g>
    )}
    <Note y={306}>{second ? 'Mũi tên chỉ chiều thông tin đi' : 'Mũi tên chỉ chiều thông tin đi, từ "Oliver" sang "Window"'}</Note>
  </Fig>
);

const CONCEPT_SLIDES = {
  'fc-levels': slide(<>Ta đã mở từng bộ phận của GPT-2, nhưng có tới 144 head và hơn 36 000 neuron. Để mô tả cả mô hình, người ta đặt <B>hai câu hỏi</B>.</>, (
    <Table size={16} head={['Câu hỏi', 'Tên gọi của câu trả lời', 'Ví dụ']} rows={[
      ['Mô hình biết gì về chữ đang đọc', <Hot key="f">Feature</Hot>, 'Chữ "Oliver" này là tên người'],
      ['Mô hình làm thế nào để ra câu trả lời', <Hot key="c">Circuit</Hot>, 'Bộ phận A ghi lại một điều, bộ phận B đọc điều đó rồi ghi ra "Window"'],
    ]} />
  )),
  'fc-feature': slide(<><B>Feature</B> là một tính chất của thứ đang đọc mà mô hình có lưu trong vector, và con người gọi tên được.</>, <FeatureFig />),
  'fc-one-number': slide(<>Feature nằm ở đâu trong 768 số? Ý đầu tiên là mỗi số giữ một feature. Nhưng trong mô hình, <B>một số thường lớn với nhiều thứ không liên quan</B>.</>, <OneNumberFig />),
  'fc-direction': slide(<>Ý thứ hai hợp hơn. Mỗi feature là <B>một hướng</B>, như hướng ở bài 1.5. Càng đi xa theo hướng "động vật" thì càng giống động vật.</>, <FeaturePlane label="Chó và mèo nằm xa theo hướng động vật, cà rốt và bánh mì nằm xa theo hướng thức ăn" />),
  'fc-measure': slide(<>Đo một feature là lấy <B>tích vô hướng</B> với hướng của nó, như ở bài 1.5. Chó đi 3 bước theo hướng "động vật", còn bánh mì gần như không đi bước nào.</>, (
    <FeaturePlane measure work={['Hướng "động vật" là (−0.5, 0.87)', 'Chó (−1.24, 2.75) đo được 1.24×0.5 + 2.75×0.87 ≈ 3.0', 'Bánh mì (2.87, 1.43) đo được −2.87×0.5 + 1.43×0.87 ≈ −0.2']} label="Đo theo hướng động vật, chó được 3, mèo được 2,2, cà rốt được 0,3, bánh mì được trừ 0,2">
      <Readings title={'đo theo "động vật"'} rows={WORDS2D.map(([t, a]) => [t, num(a, 1), a > 1 ? 'green' : 'gray'] as const)} />
    </FeaturePlane>
  )),
  'fc-both': slide(<>Một vector có thể mang <B>nhiều feature cùng lúc</B>. "Gà" vừa là động vật vừa là thức ăn, nên đi xa theo cả hai hướng.</>, (
    <FeaturePlane both work={['Gà (0.53, 3.08) theo "động vật" (−0.5, 0.87) đo được −0.53×0.5 + 3.08×0.87 ≈ 2.4', 'Theo "thức ăn" (0.87, 0.5) đo được 0.53×0.87 + 3.08×0.5 ≈ 2.0']} label="Gà được 2,4 theo hướng động vật và 2 theo hướng thức ăn">
      <Readings title={'đo "gà"'} rows={[['động vật', '2.4', 'green'], ['thức ăn', '2.0', 'orange']]} />
    </FeaturePlane>
  )),
  'fc-car': slide(<>Một feature được tính từ các feature trước nó, qua trọng số. Những feature nối nhau như vậy để làm một việc gọi là <B>circuit</B>. Trong một mô hình nhận ảnh, feature "cửa kính" và "bánh xe" cùng nối vào feature "ô tô".</>, <CarFig />),
  'fc-heads': slide(<>Trong mô hình ngôn ngữ, circuit thường được vẽ bằng head. Đây là nửa đầu của một circuit. Ở "Window", head 4.11 <B>ghi lại từ đứng trước</B>.</>, <TwoHeadsFig />),
  'fc-heads-2': slide(<>Nửa sau nằm ở "Oliver" cuối. Head 7.10 tìm token có ghi "trước tôi là Oliver", gặp "Window", rồi <B>chép "Window" về</B>.</>, (
    <div>
      <TwoHeadsFig second />
      <TableNote>Đây mới là giả thuyết. Chương 3 xem hai head có khớp với nhau không, chương 4 thử tắt chúng</TableNote>
    </div>
  )),
  'fc-nodes': slide(<>Như vậy, một mắt xích của circuit có thể là <B>head, MLP hoặc feature</B>, tùy ta muốn nhìn chi tiết tới đâu.</>, (
    <Table size={16} head={['Mắt xích', 'Là gì', 'Dùng ở']} rows={[
      ['Attention head', 'một bộ phận có sẵn trong mô hình', 'chương 2 đến 4'],
      ['Khối MLP hoặc từng neuron', 'một bộ phận có sẵn trong mô hình', 'chương 4 và chương Superposition'],
      ['Feature', 'một hướng ta phải tự tìm ra', 'từ chương 5'],
    ]} />
  )),
  'fc-hypotheses': slide(<>Có hai điều hay được giả định. Cả hai vẫn là <B>giả thuyết</B>, và đã có trường hợp không khớp.</>, (
    <Table size={16} head={['Giả thuyết', 'Trường hợp chưa khớp', 'Nguồn']} rows={[
      ['Mỗi feature là một hướng', 'Bảy ngày trong tuần xếp thành vòng tròn, cần hai hướng mới mô tả được', 'Engels, 2024'],
      ['Các mô hình khác nhau học ra cùng một circuit', 'Train lại từ đầu, cùng một việc có thể ra circuit khác', 'Rai, 2024'],
    ]} />
  )),
  'fc-known': slide(<>Ta đã có tên cho <B>hai thứ cần tìm</B>. Lab kế tiếp bắt đầu lấy số thật từ GPT-2.</>, (
    <Known rows={[
      ['Feature là điều mô hình biết, circuit là cách nó làm', 'Head nào của GPT-2 thuộc circuit của câu "Oliver Window" (chương 2 và 3)'],
      ['Feature được đo bằng tích vô hướng', 'Tìm hướng của một feature bằng cách nào (từ chương 5)'],
      ['Head 4.11 ghi, head 7.10 đọc mới là giả thuyết', 'Kiểm giả thuyết bằng cách nào (chương 4)'],
    ]} />
  )),
  'fc-sources': slide(<>Các nguồn dùng trong bài này.</>, <Sources items={[
    ['Olah và cộng sự, 2020', 'Zoom In, An Introduction to Circuits. Nguồn của ví dụ ô tô và cả hai giả thuyết'],
    ['Rai và cộng sự, 2024', 'A Practical Review of Mechanistic Interpretability. Nguồn của ví dụ "dog"'],
    ['Engels và cộng sự, 2024', 'Not All Language Model Features Are One-Dimensionally Linear'],
  ]} />),
};

// ── 1.9 Lab ──

const LAB_SLIDES = {
  'lab-activations': slide(<>Bài 1.7 nói vector cuối là tổng của 25 phần. Lab này lấy từng phần ra khỏi GPT-2 thật, rồi tìm xem <B>khối nào</B> đẩy "Window" lên.</>, (
    <Table size={16} head={['Lab này', 'Nội dung']} rows={[
      ['Input', 'Câu "My friend Oliver Window …", 16 token'],
      ['Lấy ra', '25 phần, mỗi phần là một vector 768 số cho mỗi token'],
      ['Tính', 'Mỗi phần cộng bao nhiêu vào logit của "Window"'],
      ['Sẽ thấy', 'Cộng 25 phần ra đúng vector cuối. Attention ở lớp 7, 9, 10 và 11 đẩy nhiều nhất'],
    ]} />
  )),
  'lab-activations-end': slide(<>Lab này mới chỉ nhìn, chưa can thiệp. Muốn biết <B>phần nào thật sự cần</B> thì phải tắt nó đi, chương 4 sẽ làm việc đó.</>, (
    <Known rows={[
      ['Head 7.10 nhìn vào hai chữ "Window"', 'Tắt nó đi thì GPT-2 còn đoán đúng không'],
      ['Các lớp 0 đến 5 gần như không đẩy trực tiếp "Window"', 'Chúng có ghi thông tin cho các lớp sau không'],
      ['Với bốn cái tên khác nhau, head 7.10 đều nhìn vào họ', 'Nó tìm ra đúng chỗ bằng cách nào (chương 3)'],
    ]} />
  )),
};

export const FOUNDATION_SLIDES = { ...WHY_SLIDES, ...CONCEPT_SLIDES, ...LAB_SLIDES };
