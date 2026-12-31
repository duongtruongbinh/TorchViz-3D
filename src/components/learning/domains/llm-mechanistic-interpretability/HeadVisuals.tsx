// Lesson 1.4: which rule head 7.10 follows. The prompt is stacked in three lines so that repeated words share a column, and what the head looks at is written under each column.
// Every page keeps those columns. The words change once to pull the three rules apart, then only the last word changes. Measured on GPT-2 small unless a page says otherwise.
import { Arrow, B, Box, DEEP_BLUE, Fig, MUTED, slide, Sources, T, type ToneName } from '../llm-ai-engineering/transformer/kit';
import { ILLUSTRATIVE, Known, Note, SENTENCE, sentenceParts } from './shared';

const COL_X = [250, 370, 490, 610, 704, 802] as const;
const COL_W = [104, 104, 104, 104, 56, 104] as const;
const LINE_Y = [4, 48, 92] as const;
const CHIP_H = 36;
/** Right edge of the words that open each line. */
const OPEN_X = 174;
const [RULE_Y, RULE_H, LOOK_Y, LOOK_H] = [164, 42, 246, 38];
const MEASURED = 'Đo trên GPT-2 small. Mức chú ý của hai dòng được cộng lại theo từng cột';

type Prompt = { lines: readonly [readonly string[], readonly string[]]; last: string; /** Centre of the fifth column when its word is a long one. */ fifth?: number };
const NEW: Prompt = { lines: [['Oliver', 'showed', 'Emma', 'Smith', 'a', 'table'], ['Oliver', 'showed', 'Emma', 'Smith', 'a', 'table']], last: 'Oliver' };
const EMMA: Prompt = { ...NEW, last: 'Emma' };
const OLD: Prompt = { lines: [['Oliver', 'Window', 'went', 'to', 'school'], ['Oliver', 'Window', 'went', 'home']], last: 'Oliver', fifth: 730 };

type Rule = { t: string; /** Column the rule points at. */ col: number; x: number; w: number; state?: 'out' | 'in' };
const [AFTER, SURNAME, THING] = ['chữ ngay sau "Oliver"', 'một cái họ', 'tên một đồ vật'];
const RULES: readonly Rule[] = [{ t: AFTER, col: 1, x: 370, w: 210 }, { t: SURNAME, col: 3, x: 610, w: 132 }, { t: THING, col: 5, x: 802, w: 150 }];
/** Which rule is left once the measurement is in. */
const settle = (rules: readonly Rule[], right: number): readonly Rule[] => rules.map((r, i) => ({ ...r, state: i === right ? 'in' : 'out' }));
const ASK = '??';

type StackProps = {
  p: Prompt; tones?: Readonly<Record<number, ToneName>>; rules?: readonly Rule[];
  /** Attention per column. `first` is the first word of the prompt, "My". */
  look?: readonly (string | undefined)[]; first?: string;
  says?: { t: string; tone: ToneName }; /** Written beside the last word. */ was?: string; note?: React.ReactNode; label: string;
};

/** The prompt in columns, the rules under the words they point at, and the attention of head 7.10 in the last row. */
function Stack({ p, tones = {}, rules, look, first, says, was, note, label }: StackProps) {
  const h = (says ? 352 : look ? 296 : 216) + (note ? 22 : 0);
  const colX = (c: number) => (c === 4 && p.fifth) || COL_X[c];
  const colW = (c: number) => (c === 4 && p.fifth ? 104 : COL_W[c]);
  return (
    <Fig h={h} label={label}>
      {['My friend', 'Then', 'Today'].map((t, r) => <T key={t} x={OPEN_X} y={LINE_Y[r] + 24} anchor="end" size={16} weight={500} color={MUTED}>{t}</T>)}
      {p.lines.map((words, r) => words.map((t, c) => <Box key={`${r}-${c}`} x={colX(c) - colW(c) / 2} y={LINE_Y[r]} w={colW(c)} h={CHIP_H} rx={10} t={t} size={16} tone={tones[c] ?? 'plain'} />))}
      <Box x={COL_X[0] - 52} y={LINE_Y[2]} w={104} h={CHIP_H} rx={10} t={p.last} size={16} tone="gray" strong />
      {was && <T x={COL_X[0] + 66} y={LINE_Y[2] + 24} anchor="start" size={15} color={MUTED}>{was}</T>}
      <T x={78} y={LINE_Y[2] + 24} size={14.5} color={MUTED}>đang đọc</T>
      {/* the rule that is left is drawn over the crossed out ones */}
      {rules && [...rules].sort((a, b) => Number(a.state === 'in') - Number(b.state === 'in')).map(({ t, col, x, w, state }) => {
        const stroke = state === 'in' ? DEEP_BLUE : '#94A3B8';
        const [cx, tip] = [COL_X[col], LINE_Y[1] + CHIP_H + 4];
        return (
          <g key={t} opacity={state === 'out' ? 0.4 : 1}>
            <Arrow pts={x === cx ? [[x, RULE_Y - 2], [x, tip]] : [[x, RULE_Y - 2], [x, RULE_Y - 16], [cx, RULE_Y - 16], [cx, tip]]} color={stroke} width={2.4} />
            <Box x={x - w / 2} y={RULE_Y} w={w} h={RULE_H} t={t} tone={state === 'in' ? 'blue' : 'amber'} size={16} strong={state === 'in'} />
            {state === 'out' && <path d={`M ${x - w / 2 + 12} ${RULE_Y + RULE_H / 2} h ${w - 24}`} stroke="#475569" strokeWidth={2} />}
          </g>
        );
      })}
      {look && (
        <g>
          <T x={78} y={LOOK_Y + 17} size={14.5} color={MUTED}>head 7.10</T>
          <T x={78} y={LOOK_Y + 35} size={14.5} color={MUTED}>nhìn bao nhiêu</T>
          {look.map((v, c) => {
            if (v === undefined) return null;
            const [ask, a] = [v === ASK, Number(v)];
            const w = Math.min(COL_W[c], 84);
            return (
              <g key={COL_X[c]}>
                <rect x={COL_X[c] - w / 2} y={LOOK_Y} width={w} height={LOOK_H} rx={10} fill={ask ? '#FFFFFF' : DEEP_BLUE} opacity={ask ? 1 : 0.06 + a * 0.94} stroke={ask ? DEEP_BLUE : 'none'} strokeWidth={1.6} strokeDasharray="5 4" />
                <T x={COL_X[c]} y={LOOK_Y + 26} size={a > 0.2 || ask ? 19 : 16} weight={a > 0.2 || ask ? 800 : 500} color={a > 0.55 ? '#FFFFFF' : a > 0.2 || ask ? DEEP_BLUE : MUTED}>{v}</T>
              </g>
            );
          })}
        </g>
      )}
      {says && <Box x={210} y={304} w={480} h={42} t={says.t} tone={says.tone} size={16} strong />}
      {note && <Note y={h - 5}>{first ? <>{note}. Chữ "My" nhận {first}</> : note}</Note>}
    </Fig>
  );
}

const onRules: Readonly<Record<number, ToneName>> = { 1: 'amber', 3: 'amber', 5: 'amber' };
const three = (a: string, b: string, c: string) => [undefined, a, undefined, b, undefined, c];
const MEASURED_OLIVER = ['0.01', '0.79', '0.01', '0.01', '0.01', '0.00'];
const MEASURED_EMMA = ['0.00', '0.00', '0.00', '0.96', '0.00', '0.00'];

/** The last word is now "Emma". What the head would look at if it kept to "Oliver", and if it went along. */
const TWO_RULES: readonly Rule[] = [{ t: AFTER, col: 1, x: 370, w: 210 }, { t: 'chữ ngay sau "Emma"', col: 3, x: 610, w: 200 }];
const EMMA_TONES: Readonly<Record<number, ToneName>> = { 2: 'gray', 3: 'blue' };

/** The three measurements of the lesson, one per row. */
const RUNS = [['Oliver', 'Window', '0.96'], ['Oliver', 'showed', '0.79'], ['Emma', 'Smith', '0.96']] as const;
const RunsFig = () => (
  <Fig h={272} label="Ba lần đo. Chữ cuối Oliver, trước đó có Oliver Window, head nhìn Window 0.96. Chữ cuối Oliver, trước đó có Oliver showed, head nhìn showed 0.79. Chữ cuối Emma, trước đó có Emma Smith, head nhìn Smith 0.96">
    {([[150, 'chữ cuối prompt'], [450, 'trong prompt từng có'], [750, 'head 7.10 nhìn']] as const).map(([x, t]) => <T key={t} x={x} y={18} size={15} color={MUTED}>{t}</T>)}
    {RUNS.map(([t, next, v], i) => {
      const y = 36 + i * 66;
      return (
        <g key={next}>
          <Box x={90} y={y} w={120} h={46} t={t} tone="gray" size={17} strong />
          <Arrow pts={[[222, y + 23], [318, y + 23]]} width={2.4} />
          <Box x={330} y={y} w={116} h={46} t={t} tone="gray" size={17} />
          <Box x={454} y={y} w={116} h={46} t={next} tone="blue" size={17} />
          <Arrow pts={[[582, y + 23], [658, y + 23]]} color={DEEP_BLUE} width={2.4} />
          <Box x={670} y={y} w={160} h={46} t={`${next} ${v}`} tone="blue" size={18} strong />
        </g>
      );
    })}
    <Note y={264}>Thử thêm 100 prompt khác, có 98 prompt mà chữ ngay sau tên được nhìn nhiều hơn cả họ và đồ vật</Note>
  </Fig>
);

const OLD_RULES: readonly Rule[] = [{ t: AFTER, col: 1, x: 220, w: 210 }, { t: SURNAME, col: 1, x: 450, w: 160 }, { t: THING, col: 1, x: 680, w: 170 }];

/** What GPT-2 has read when it says "to", a word the prompt does not have yet. */
const early = sentenceParts([...SENTENCE.slice(0, 5), '??']);
const NextFig = () => (
  <Fig h={106} label='GPT-2 mới đọc "My friend Oliver Window went", trong đó chưa có chữ "to", mà đã đoán chữ kế tiếp là "to"'>
    <early.SentenceRow y={2} tones={{ 4: 'gray', 5: 'blue' }} />
    <T x={early.tokenX(4)} y={58} anchor="end" size={14.5} color={MUTED}>mới đọc tới đây</T>
    <Arrow pts={[[early.tokenX(5), 40], [early.tokenX(5), 64]]} width={2.4} />
    <Box x={early.tokenX(5) - 70} y={67} w={140} h={36} t={'đoán "to"'} tone="blue" size={15.5} />
  </Fig>
);

export const HEAD_SLIDES = {
  'ah-rules': slide(<>Cuối bài 1.3 còn ba quy tắc. Trong prompt này cả ba <B>cùng chỉ vào "Window"</B>, nên nhìn mức chú ý 0.96 thì không biết head 7.10 theo quy tắc nào.</>, (
    <Stack p={OLD} tones={{ 1: 'amber' }} rules={OLD_RULES} look={[undefined, '0.96']} note={MEASURED} label='Prompt của bài trước xếp thành ba dòng. Ba quy tắc, chữ ngay sau "Oliver", một cái họ, tên một đồ vật, đều chỉ vào cột "Window", nơi head 7.10 nhìn 0.96' />
  )),
  'ah-split': slide(<>Vậy cần một prompt khác. Ở prompt này, chữ ngay sau "Oliver" là "showed", cái họ là "Smith", đồ vật là "table". Mỗi quy tắc giờ chỉ vào <B>một chữ khác nhau</B>.</>, (
    <Stack p={NEW} tones={onRules} rules={RULES} label='Prompt mới có hai dòng giống nhau, Oliver showed Emma Smith a table, rồi Today Oliver. Ba quy tắc chỉ vào ba cột showed, Smith và table' />
  )),
  'ah-plan': slide(<>Ta cho GPT-2 đọc prompt này tới "Oliver" cuối, rồi xem head 7.10 nhìn cột nào nhiều nhất. Cột đó cho biết <B>quy tắc của nó</B>.</>, (
    <Stack p={NEW} tones={onRules} rules={RULES} look={three(ASK, ASK, ASK)} label="Cùng prompt và ba quy tắc. Mức chú ý ở ba cột showed, Smith, table còn là dấu hỏi" />
  )),
  'ah-one': slide(<>Trường hợp tốt nhất, gần hết mức chú ý <B>dồn vào một cột</B>. Chẳng hạn dồn vào "Smith" thì head tìm một cái họ, và hai quy tắc kia bị loại.</>, (
    <Stack p={NEW} rules={settle(RULES, 1)} look={three('0.05', '0.90', '0.05')} says={{ t: 'chỉ còn một quy tắc', tone: 'green' }} note={ILLUSTRATIVE} label="Ví dụ mức chú ý dồn vào Smith 0.90, hai cột kia 0.05. Chỉ còn quy tắc tìm một cái họ" />
  )),
  'ah-even': slide(<>Trường hợp xấu nhất, mức chú ý <B>chia đều cho ba cột</B>. Khi đó không loại được quy tắc nào, và ta phải nghĩ ra một cách thử khác.</>, (
    <Stack p={NEW} rules={RULES} look={three('0.33', '0.33', '0.33')} says={{ t: 'vẫn còn cả ba quy tắc', tone: 'red' }} note={ILLUSTRATIVE} label="Ví dụ mức chú ý chia đều 0.33 cho ba cột. Vẫn còn cả ba quy tắc" />
  )),
  'ah-result': slide(<>Kết quả đo rơi vào trường hợp tốt. Head 7.10 nhìn "showed" 0.79, còn "Smith" và "table" gần bằng 0. Nó tìm <B>chữ ngay sau "Oliver"</B>.</>, (
    <Stack p={NEW} tones={{ 1: 'blue' }} rules={settle(RULES, 0)} look={MEASURED_OLIVER} first="0.16" note={MEASURED} label="Mức chú ý đo được, showed 0.79, Smith 0.01, table 0.00. Quy tắc tìm họ và tìm đồ vật bị loại" />
  )),
  'ah-window': slide(<>Quay lại prompt đầu bài thì cũng vậy. Head 7.10 nhìn "Window" không phải vì đó là một cái họ, mà vì chữ này <B>đứng ngay sau "Oliver"</B>.</>, (
    <Stack p={OLD} tones={{ 1: 'blue' }} rules={settle(OLD_RULES, 0)} look={[undefined, '0.96']} note={MEASURED} label='Prompt đầu bài, head 7.10 nhìn "Window" 0.96. Quy tắc tìm họ và tìm đồ vật đã bị loại, còn quy tắc chữ ngay sau "Oliver"' />
  )),
  'ah-emma': slide(<>Hai prompt trên đều kết thúc bằng "Oliver". Giờ ta giữ nguyên prompt, chỉ đổi <B>chữ cuối thành "Emma"</B>. Head 7.10 sẽ nhìn vào đâu?</>, (
    <Stack p={EMMA} was={'trước đó là "Oliver"'} look={three(ASK, ASK, ASK)} label="Cùng prompt, chữ cuối đổi từ Oliver thành Emma. Chưa biết head 7.10 nhìn showed, Smith hay table" />
  )),
  'ah-stay': slide(<>Trường hợp thứ nhất, head <B>vẫn nhìn "showed"</B>. Khi đó head này chỉ biết tìm chữ đứng sau "Oliver", dù chữ cuối là chữ gì.</>, (
    <Stack p={EMMA} tones={{ 0: 'gray', 1: 'blue' }} rules={[{ ...TWO_RULES[0], state: 'in' }]} look={three('0.90', '0.05', '0.05')} says={{ t: 'lúc nào cũng tìm "Oliver"', tone: 'gray' }} note={ILLUSTRATIVE} label="Ví dụ chữ cuối là Emma mà head vẫn nhìn showed 0.90, chữ đứng sau Oliver" />
  )),
  'ah-move': slide(<>Trường hợp thứ hai, head <B>chuyển sang "Smith"</B>. Khi đó đọc "Oliver" thì nó tìm chữ sau "Oliver", đọc "Emma" thì nó tìm chữ sau "Emma".</>, (
    <Stack p={EMMA} tones={EMMA_TONES} rules={[{ ...TWO_RULES[1], state: 'in' }]} look={three('0.05', '0.90', '0.05')} says={{ t: 'chữ cuối là gì thì tìm chữ đó', tone: 'gray' }} note={ILLUSTRATIVE} label="Ví dụ chữ cuối là Emma và head nhìn Smith 0.90, chữ đứng sau Emma" />
  )),
  'ah-follow': slide(<>Kết quả đo là trường hợp thứ hai. Head bỏ "showed" và <B>nhìn "Smith" 0.96</B>, dù trong prompt chỉ có chữ cuối thay đổi.</>, (
    <Stack p={EMMA} tones={EMMA_TONES} rules={settle(TWO_RULES, 1)} look={MEASURED_EMMA} first="0.03" note={MEASURED} label="Khi chữ cuối là Emma, head 7.10 nhìn Smith 0.96 và showed 0.00" />
  )),
  'ah-runs': slide(<>Ba lần đo đều theo một quy tắc. Head 7.10 tìm chỗ chữ cuối từng xuất hiện trong prompt, rồi nhìn <B>chữ đứng ngay sau nó</B>.</>, <RunsFig />),
  'ah-known': slide(<>Head chỉ lấy được thứ có sẵn trong prompt. Vậy mà mới đọc tới "went", GPT-2 đã đoán đúng "to", một chữ <B>chưa hề xuất hiện</B>. Chữ đó từ đâu ra?</>, (
    <div className="space-y-4">
      <NextFig />
      <Known rows={[
        ['Head 7.10 nhìn chữ từng đứng ngay sau chữ cuối', 'Nhờ đâu nó biết "Window" từng đứng sau "Oliver" (chương 3)'],
        ['Head lấy thông tin từ các chữ có sẵn trong prompt', 'Chữ "to" chưa có trong prompt thì từ đâu ra (bài 1.5)'],
      ]} />
    </div>
  )),
  'ah-sources': slide(<>Mọi mức chú ý trong bài do khóa học đo trên <B>GPT-2 small</B>, trừ những trang có ghi là minh họa. Cách tính attention và kiểu head này lấy từ các nguồn sau.</>, <Sources items={[
    ['Vaswani và cộng sự, 2017', 'Attention Is All You Need'],
    ['Radford và cộng sự, 2019', 'Language Models are Unsupervised Multitask Learners, bài giới thiệu GPT-2'],
    ['Olsson và cộng sự, 2022', 'In-context Learning and Induction Heads. Nguồn mô tả kiểu head có quy tắc này'],
  ]} />),
};
