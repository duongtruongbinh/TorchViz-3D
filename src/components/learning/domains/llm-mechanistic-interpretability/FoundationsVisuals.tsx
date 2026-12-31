// Chapter 1: features and circuits (1.9), the first lab (1.10).
// Every number without the note "chỉ để minh họa" was measured on GPT-2 small (see the course plan) or is cited.
import { Arrow, B, Box, DEEP_BLUE, Down, Fig, MUTED, slide, Sources, T, Table, TONES, Vec } from '../llm-ai-engineering/transformer/kit';
import { CreditFig } from './ReadingVisuals';
import { Hot, ILLUSTRATIVE, Known, Note, num, SentenceRow, tokenX } from './shared';

// ── 1.9 Feature và circuit ──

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

type PlaneFigProps = { measure?: boolean; work?: readonly string[]; label: string; children?: React.ReactNode };
/** The same plane on two slides: the directions, then the reading along "animal". */
const FeaturePlane = ({ measure, work, label, children }: PlaneFigProps) => (
  <Fig h={334 + (work ? work.length * 26 + 6 : 0)} label={label}>
    <Arrow pts={[[O[0] - 190, O[1]], [O[0] + 330, O[1]]]} width={1.6} />
    <Arrow pts={[[O[0], O[1] + 10], [O[0], 14]]} width={1.6} />
    <T x={O[0] + 330} y={O[1] + 22} size={14} weight={500} anchor="end" color={MUTED}>số thứ nhất</T>
    <T x={O[0] + 10} y={20} size={14} weight={500} anchor="start" color={MUTED}>số thứ hai</T>
    <Arrow pts={[O, at(3.6, 0)]} color={TONES.green.stroke} width={3.6} />
    <Arrow pts={[O, at(0, 3.8)]} color={TONES.orange.stroke} width={3.6} op={measure ? 0.3 : 1} />
    <T x={at(3.6, 0)[0] - 12} y={at(3.6, 0)[1] + 8} size={16} weight={800} anchor="end" color={TONES.green.text}>hướng "động vật"</T>
    <T x={at(0, 3.8)[0] + 12} y={at(0, 3.8)[1] + 4} size={16} weight={800} anchor="start" color={TONES.orange.text} op={measure ? 0.4 : 1}>hướng "thức ăn"</T>
    {WORDS2D.map(([t, a, f, side]) => {
      const [x, y] = at(a, f);
      return (
        <g key={t}>
          {measure && <path d={`M ${x} ${y} L ${at(a, 0)[0]} ${at(a, 0)[1]}`} stroke="#64748B" strokeWidth={1.6} strokeDasharray="5 5" />}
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

/**
 * The two heads of the running example on one frame. `plan` leaves open what the pieces mean, `write` names the note of head 4.11,
 * `read` adds what head 7.10 does with it. Numbers measured on GPT-2 small.
 */
const CircuitFig = ({ step }: { step: 'plan' | 'write' | 'read' }) => {
  const [plan, read] = [step === 'plan', step === 'read'];
  const far = plan || read;
  return (
    <Fig h={380} label={plan ? 'Head 4.11 nhìn Oliver với mức 1.00 rồi ghi vào vector của Window. Head 7.10 nhìn Window lần hai với mức 0.80 và góp 1.02. Chưa biết vector chứa gì và hai head có nối với nhau không' : read ? 'Giả thuyết. Head 7.10 tìm chữ có ghi chú đứng sau Oliver, gặp Window rồi mang Window về' : 'Head 4.11 nhìn chữ Oliver đứng trước rồi ghi điều đó vào vector của Window'}>
      <SentenceRow y={92} tones={{ 9: 'gray', 10: read ? 'green' : 'blue', 15: far ? 'gray' : 'plain' }} fade />
      <g opacity={read ? 0.45 : 1}>
        <Box x={tokenX(9) - 190} y={8} w={200} h={44} t="head 4.11" tone="green" size={16} />
        <path d={`M ${tokenX(9) - 6} 90 V 54`} stroke={TONES.green.stroke} strokeWidth={2.6} />
        <T x={tokenX(9) - 18} y={78} size={14.5} anchor="end" weight={800} color={TONES.green.text}>nhìn 1.00</T>
        <Arrow pts={[[tokenX(9) + 12, 30], [tokenX(10), 30], [tokenX(10), 89]]} color={TONES.green.stroke} width={2.8} />
        <T x={tokenX(10) + 12} y={66} size={14.5} anchor="start" weight={800} color={TONES.green.text}>ghi</T>
      </g>
      <Down x={tokenX(10)} y1={130} y2={162} />
      <Box x={tokenX(10) - 150} y={166} w={300} h={62} t={'vector của "Window"'} sub={plan ? 'chứa gì ??' : 'có lẽ thêm "đứng sau Oliver"'} tone="blue" size={16} dash={plan} strong={!plan} />
      {far && (
        <g>
          <Arrow pts={[[tokenX(10), 231], [tokenX(10), 292]]} color={DEEP_BLUE} width={2.8} dash="6 5" />
          <T x={tokenX(10) - 14} y={266} size={15} weight={800} anchor="end" color={DEEP_BLUE}>{plan ? 'có nối với nhau ??' : 'tìm "đứng sau Oliver"'}</T>
          <Box x={tokenX(10) - 100} y={296} w={200} h={44} t="head 7.10" tone="green" size={16} />
          <T x={tokenX(10) - 112} y={323} size={14.5} weight={800} anchor="end" color={TONES.green.text}>nhìn 0.80</T>
          <Arrow pts={[[tokenX(10) + 103, 318], [tokenX(15), 318], [tokenX(15), 130]]} color={TONES.green.stroke} width={2.8} />
          <T x={tokenX(15) - 14} y={256} size={14.5} weight={800} anchor="end" color={TONES.green.text}>"Window" +1.02</T>
        </g>
      )}
      <Note y={372}>{far ? 'Mũi tên chỉ chiều thông tin đi. Các con số đo trên GPT-2 small' : 'Mũi tên chỉ chiều thông tin đi, từ "Oliver" sang "Window"'}</Note>
    </Fig>
  );
};

const CONCEPT_SLIDES = {
  'fc-levels': slide(<>Bài 1.8 cho biết khối nào góp bao nhiêu cho "Window", nhưng chưa nói vì sao. Muốn hiểu, ta phải trả lời thêm <B>hai câu hỏi</B>.</>, (
    <Table size={16} head={['Còn thiếu', 'Tên gọi của câu trả lời', 'Ví dụ']} rows={[
      ['Vector ở mỗi chữ chứa điều gì', <Hot key="f">Feature</Hot>, 'Vector của "Window" có ghi "đứng sau Oliver"'],
      ['Các khối nối với nhau ra sao', <Hot key="c">Circuit</Hot>, 'Head này ghi lại một điều, head kia đọc điều đó'],
    ]} />
  )),
  'fc-plan': slide(<>Đặt lên hai head đã gặp. Mức chú ý và điểm góp đều đã đo, nhưng <B>hai chỗ ??</B> thì chưa. Bài này đặt tên cho từng chỗ.</>, <CircuitFig step="plan" />),
  'fc-feature': slide(<>Chỗ ?? thứ nhất là thứ nằm trong vector. <B>Feature</B> là một tính chất của chữ đang đọc mà mô hình có lưu lại, và con người gọi tên được.</>, <FeatureFig />),
  'fc-one-number': slide(<>Feature nằm ở đâu trong 768 số? Ý đầu tiên là mỗi số giữ một feature. Nhưng cùng một số có thể <B>lớn với nhiều thứ không liên quan</B>, như ví dụ dưới đây.</>, <OneNumberFig />),
  'fc-direction': slide(<>Ý thứ hai hợp hơn. Mỗi feature là <B>một hướng</B>, như hướng ở bài 1.6. Càng đi xa theo hướng "động vật" thì càng giống động vật.</>, <FeaturePlane label="Chó và mèo nằm xa theo hướng động vật, cà rốt và bánh mì nằm xa theo hướng thức ăn" />),
  'fc-measure': slide(<>Đo một feature là lấy <B>tích vô hướng</B> với hướng của nó, như ở bài 1.6. Chó đi 3 bước theo hướng "động vật", còn bánh mì gần như không đi bước nào.</>, (
    <FeaturePlane measure work={['Hướng "động vật" là (−0.5, 0.87)', 'Chó (−1.24, 2.75) đo được 1.24×0.5 + 2.75×0.87 ≈ 3.0', 'Bánh mì (2.87, 1.43) đo được −2.87×0.5 + 1.43×0.87 ≈ −0.2']} label="Đo theo hướng động vật, chó được 3, mèo được 2,2, cà rốt được 0,3, bánh mì được trừ 0,2">
      <Readings title={'đo theo "động vật"'} rows={WORDS2D.map(([t, a]) => [t, num(a, 1), a > 1 ? 'green' : 'gray'] as const)} />
    </FeaturePlane>
  )),
  'fc-car': slide(<>Chỗ ?? thứ hai là đường nối. Các bộ phận nối nhau để làm một việc gọi là <B>circuit</B>. Ở mô hình đọc ảnh, "cửa kính" và "bánh xe" nối vào "ô tô".</>, <CarFig />),
  'fc-heads': slide(<>Trở lại GPT-2. Head 4.11 nhìn chữ đứng ngay trước "Window", nên thứ nó ghi vào vector có lẽ là feature <B>"đứng sau Oliver"</B>.</>, <CircuitFig step="write" />),
  'fc-heads-2': slide(<>Head 7.10 tìm chữ đứng sau "Oliver" cũ (bài 1.4), nên có lẽ nó đọc đúng feature này. Hai head nối nhau thành một circuit, nhưng đây mới là <B>giả thuyết</B>.</>, <CircuitFig step="read" />),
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
  'fc-known': slide(<>Hai chỗ ?? giờ đã có tên, và ta có một giả thuyết để kiểm. Trước hết, lab kế tiếp sẽ tự lấy <B>các số thật</B> từ GPT-2.</>, (
    <Known rows={[
      ['Feature là thứ nằm trong vector, circuit là đường nối giữa các bộ phận', 'Tìm hướng của một feature bằng cách nào (chương Probing và Steering)'],
      ['Head 4.11 ghi, head 7.10 mang "Window" về', 'Hai head này có thật sự nối với nhau không (chương 3 và 4)'],
    ]} />
  )),
  'fc-sources': slide(<>Các nguồn dùng trong bài này.</>, <Sources items={[
    ['Olah và cộng sự, 2020', 'Zoom In, An Introduction to Circuits. Nguồn của ví dụ ô tô và cả hai giả thuyết'],
    ['Rai và cộng sự, 2024', 'A Practical Review of Mechanistic Interpretability. Nguồn của ví dụ "dog"'],
    ['Engels và cộng sự, 2024', 'Not All Language Model Features Are One-Dimensionally Linear'],
  ]} />),
};

// ── 1.10 Lab ──

const LAB_SLIDES = {
  'lab-activations': slide(<>Input là câu "Oliver Window" quen thuộc. Lab này tự lấy 25 phần ra khỏi GPT-2 thật rồi điền các ô <B>??</B>, để thấy khối nào góp nhiều nhất cho "Window".</>, <CreditFig />),
  'lab-activations-end': slide(<>Code của lab ra đúng hình ở bài 1.8. Nhưng ta mới chỉ nhìn chứ chưa can thiệp. Khối nào <B>thật sự cần</B> thì phải tắt đi mới biết, chương 4 sẽ làm.</>, <CreditFig show="measured" />),
};

export const FOUNDATION_SLIDES = { ...CONCEPT_SLIDES, ...LAB_SLIDES };
