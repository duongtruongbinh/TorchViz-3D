// Lesson 7.3: does Claude 3.5 Haiku go through Texas on its way from Dallas to Austin.
// Anchor: the prompt with two groups of features above it and the answer on top. Every percentage is the probability of the next word,
// printed in the intervention figures of Lindsey et al., 2025 (On the Biology of a Large Language Model). The course did not measure them again.
import { Arrow, B, Bars, Box, Fig, MUTED, slide, Sources, T, Table, TONES, type ToneName } from '../deep-learning/transformer/kit';
import { Note, sentenceParts, TableNote } from './shared';

const prompt = sentenceParts(['Fact', ':', 'the', 'capital', 'of', 'the', 'state', 'containing', 'Dallas', 'is']);
const [CAPITAL, DALLAS] = [3, 8];
const SHIFT = -186;
const [capitalX, dallasX] = [prompt.tokenX(CAPITAL) + SHIFT, prompt.tokenX(DALLAS) + SHIFT];
const [BLUE, GREEN] = [TONES.blue.stroke, TONES.green.stroke];

type Look = { t?: string; sub?: string; tone?: ToneName; dash?: boolean; strong?: boolean; op?: number };
const UNKNOWN: Look = { t: '??', tone: 'orange', dash: true };
const TEXAS: Look = { t: 'Texas', tone: 'blue', strong: true };
const TEXAS_DOWN: Look = { t: 'Texas', sub: 'đẩy −2 lần', tone: 'red' };
const CALIFORNIA: Look = { t: 'California', sub: '+2 lần', tone: 'green', strong: true };
const CAPITAL_GROUP: Look = { t: 'nói tên thủ phủ' };
const AUSTIN: Look = { t: 'Austin', sub: '98%', tone: 'blue' };

/** Anchor. `mid` is the box above "Dallas", `say` the box above "capital", `short` the opacity of the shortcut, `pushed` a tag for the Texas group once another state took its place. */
function Anchor({ mid, say, out = AUSTIN, lit = [DALLAS], path, short, pushed, op, cut }: {
  mid: Look; say?: Look; out?: Look; lit?: readonly number[]; path?: string; short?: number; pushed?: boolean; op?: number; cut?: boolean;
}) {
  return (
    <g>
      <g opacity={op}>
        <g transform={`translate(${SHIFT} 0)`}><prompt.SentenceRow y={320} tones={Object.fromEntries(lit.map((i) => [i, 'blue' as const]))} /></g>
        <Arrow pts={[[dallasX, 316], [dallasX, pushed ? 266 : 230]]} color={path === BLUE ? BLUE : undefined} width={path === BLUE ? 3.4 : 2.4} />
        <Arrow pts={[[dallasX, 166], [dallasX, 78], [386, 78]]} color={path} width={path ? 3.4 : 2.4} op={cut ? 0.35 : 1} />
        {say && (
          <g>
            <Arrow pts={[[capitalX, 316], [capitalX, 230]]} width={2.4} />
            <Arrow pts={[[capitalX, 166], [capitalX, 64], [230, 64]]} width={2.4} />
            <Box x={capitalX - 100} y={170} w={200} h={56} size={17} tone="gray" {...say} />
          </g>
        )}
        {short !== undefined && (
          <g opacity={short}>
            <Arrow pts={[[dallasX + 20, 316], [dallasX + 20, 290], [548, 290], [548, 50], [386, 50]]} width={2.4} dash="7 6" />
            <T x={558} y={274} anchor="start" size={15} color={MUTED}>đường tắt</T>
          </g>
        )}
        <Box x={234} y={34} w={148} h={60} size={19} {...out} />
        {pushed && <Box x={dallasX - 70} y={234} w={140} h={28} t="Texas −2 lần" tone="red" size={14} rx={9} />}
      </g>
      <Box x={dallasX - 70} y={170} w={140} h={56} size={17} {...mid} />
    </g>
  );
}

/** Right column: two cases to choose from, or results to compare. */
const Column = ({ rows, y = 92 }: { y?: number; rows: ReadonlyArray<readonly [string, string, ToneName]> }) => (
  <g>{rows.map(([t, sub, tone], i) => <Box key={t} x={640} y={y + i * 88} w={250} h={70} t={t} sub={sub} tone={tone} size={17} />)}</g>
);

const AskFig = () => (
  <Fig h={386} label='Prompt về Dallas, Haiku đoán "Austin" 98%. Chưa biết ở giữa có bước nào'>
    <Anchor mid={UNKNOWN} />
    <Column rows={[['Dallas', 'thành phố ở bang Texas', 'plain'], ['Austin', 'thủ phủ của bang Texas', 'plain']]} />
    <Note x={264} y={378}>Thủ phủ của bang có thành phố Dallas là</Note>
  </Fig>
);

const CasesFig = () => (
  <Fig h={360} label="Nếu đi qua Texas thì ở giữa có nhóm Texas. Nếu nhảy thẳng thì không cần nhóm đó">
    <Anchor mid={UNKNOWN} />
    <Column rows={[['đi qua Texas', 'ở giữa có nhóm Texas', 'green'], ['nhảy thẳng tới Austin', 'không cần nhóm Texas', 'orange']]} />
  </Fig>
);

const FoundFig = () => (
  <Fig h={360} label='Chữ "Dallas" bật một nhóm feature về bang Texas'>
    <Anchor mid={TEXAS} path={BLUE} />
    <Column y={164} rows={[['nhiều chuyện về Texas', 'không riêng Dallas hay Austin', 'plain']]} />
  </Fig>
);

const CapitalFig = () => (
  <Fig h={360} label='Chữ "capital" bật nhóm nói tên thủ phủ, nhóm này đẩy tên nhiều thủ phủ lên'>
    <Anchor mid={{ t: 'Texas', tone: 'gray' }} say={{ ...CAPITAL_GROUP, tone: 'blue', strong: true }} lit={[CAPITAL]} />
    <Column y={164} rows={[['đẩy tên nhiều thủ phủ', 'không riêng Austin', 'plain']]} />
  </Fig>
);

const BothFig = () => (
  <Fig h={386} label="Đồ thị có đường qua Texas và một đường tắt từ Dallas tới Austin. Chưa biết Haiku cần đường nào">
    <Anchor mid={TEXAS} say={CAPITAL_GROUP} path={BLUE} short={1} />
    <Box x={670} y={164} w={210} h={70} t="??" sub="Haiku cần đường nào" tone="orange" size={20} dash />
    <Note y={378}>Đồ thị đã rút gọn nhiều. Bản gốc còn có nhóm "state" và nhóm nói "Austin"</Note>
  </Fig>
);

const PUSHES = [['lúc đầu', 'cộng hướng Texas', 50, 'blue'], ['tắt về 0', 'không ghi gì', 0, 'gray'], ['đẩy −2 lần', 'trừ hướng Texas', -100, 'red']] as const;
const PushFig = () => (
  <Fig h={400} label="Lúc đầu nhóm Texas cộng hướng Texas. Tắt về 0 thì không ghi gì. Đẩy −2 lần thì trừ hướng Texas, dài gấp đôi">
    <Anchor mid={TEXAS_DOWN} say={CAPITAL_GROUP} short={1} op={0.35} />
    <path d="M 760 62 V 318" stroke="#CBD5E1" strokeWidth={1.8} strokeDasharray="4 5" />
    {PUSHES.map(([t, what, dx, tone], i) => {
      const y = 104 + i * 92;
      return (
        <g key={t}>
          <rect x={754} y={y - 40} width={12} height={24} fill="#FFFFFF" />
          <T x={760} y={y - 22} size={16} weight={800} color={TONES[tone].text}>{t}, <tspan fontWeight={500}>{what}</tspan></T>
          {dx ? <Arrow pts={[[760, y + 6], [760 + dx, y + 6]]} color={TONES[tone].stroke} width={6} /> : <circle cx={760} cy={y + 6} r={7} fill={TONES.gray.stroke} />}
        </g>
      );
    })}
    <Note y={376}>Chỉ tắt về 0 thường chưa đủ làm câu trả lời đổi. Nhóm tác giả ngờ rằng một lý do là</Note>
    <Note y={395}>nhóm được gộp còn sót vài feature cùng vai</Note>
  </Fig>
);

const GuessTexasFig = () => (
  <Fig h={360} label='Đẩy nhóm Texas −2 lần. Nếu chỉ cần đường tắt thì "Austin" vẫn gần 98%, nếu cần Texas thì tụt nhiều'>
    <Anchor mid={TEXAS_DOWN} say={CAPITAL_GROUP} out={{ ...UNKNOWN, t: 'Austin', sub: '??' }} short={1} />
    <Column rows={[['chỉ cần đường tắt', 'Austin vẫn gần 98%', 'green'], ['cần Texas', 'Austin tụt nhiều', 'orange']]} />
  </Fig>
);

const TexasDownFig = () => (
  <Fig h={360} label='Đẩy nhóm Texas −2 lần thì "Austin" từ 98% còn 6%. Nhóm nói tên thủ phủ vẫn mạnh'>
    <Anchor mid={TEXAS_DOWN} say={{ ...CAPITAL_GROUP, sub: 'vẫn mạnh' }} out={{ t: 'Austin', sub: '6%', tone: 'red', strong: true }} short={1} cut />
    <T x={765} y={128} size={16} weight={800}>xác suất của "Austin"</T>
    <Bars x={620} y={146} labelW={96} w={118} h={40} gap={16} best={1} tone="gray" bestTone="red" fmt={(v) => `${Math.round(v * 100)}%`} items={[['lúc đầu', 0.98], ['đẩy Texas', 0.06]]} />
  </Fig>
);

const OAKLAND = [['containing', 640, 92], ['Oakland', 738, 74], ['is', 818, 32]] as const;
const BorrowFig = () => (
  <Fig h={400} label="Lấy nhóm California từ prompt về Oakland, đặt vào chỗ của nhóm Texas ở mức +2 lần">
    <Anchor mid={{ t: 'trống', tone: 'plain', dash: true }} say={CAPITAL_GROUP} out={UNKNOWN} pushed />
    {OAKLAND.map(([t, x, w]) => <Box key={t} x={x} y={320} w={w} h={34} rx={10} t={t} size={14} tone={t === 'Oakland' ? 'green' : 'plain'} />)}
    <T x={632} y={342} anchor="end" color={MUTED}>...</T>
    <Arrow pts={[[775, 316], [775, 230]]} color={GREEN} width={3.4} />
    <Box x={705} y={170} w={140} h={56} t="California" tone="green" size={17} strong />
    <Arrow pts={[[699, 198], [dallasX + 76, 198]]} color={GREEN} width={3.4} />
    <T x={614} y={186} size={16} weight={800} color={TONES.green.text}>+2 lần</T>
    <T x={746} y={300} anchor="end" size={14} color={MUTED}>prompt thứ hai</T>
    <Note y={376}>Oakland là thành phố ở bang California. Số +2 lần ghi theo hình của nhóm tác giả,</Note>
    <Note y={395}>họ thường phải đặt nhóm thêm mạnh hơn mức bình thường của nó</Note>
  </Fig>
);

const GuessStateFig = () => (
  <Fig h={386} label="Ô giữa là California. Nếu Haiku dùng ô giữa thì trả lời Sacramento, nếu không thì Austin hoặc một chữ lung tung">
    <Anchor mid={CALIFORNIA} say={CAPITAL_GROUP} out={UNKNOWN} short={1} pushed />
    <Column rows={[['có dùng ô giữa', 'Sacramento', 'green'], ['không dùng', 'Austin, hoặc chữ lung tung', 'orange']]} />
    <Note y={378}>Sacramento là thủ phủ của bang California</Note>
  </Fig>
);

const SacramentoFig = () => (
  <Fig h={360} label='Thay Texas bằng California thì Haiku trả lời "Sacramento" 97%, lúc đầu là "Austin" 98%'>
    <Anchor mid={CALIFORNIA} say={{ ...CAPITAL_GROUP, sub: 'vẫn mạnh' }} out={{ t: 'Sacramento', sub: '97%', tone: 'blue', strong: true }} path={GREEN} short={0.3} pushed />
    <Column rows={[['Austin 98%', 'ô giữa là Texas', 'gray'], ['Sacramento 97%', 'ô giữa là California', 'blue']]} />
  </Fig>
);

const HALVES = [
  { x: 0, t: 'Đẩy nhóm Dallas −2 lần', down: 'dallas', answer: ['Albany 34%', 'Sacramento 33%'] },
  { x: 460, t: 'Đẩy nhóm nói tên thủ phủ −2 lần', down: 'say', answer: ['"Texas" 76%'] },
] as const;
/** The same three boxes twice, each time with one half gone. */
const HalvesFig = ({ done }: { done?: boolean }) => (
  <Fig h={done ? 372 : 330} label={`Đẩy nhóm Dallas thì ${done ? 'Albany 34%, Sacramento 33%' : 'chưa biết'}. Đẩy nhóm nói tên thủ phủ thì ${done ? 'chữ Texas 76%' : 'chưa biết'}`}>
    {HALVES.map(({ x, t, down, answer }) => {
      const lostState = down === 'dallas';
      const shown = done ? answer : ['??'];
      const w = shown.length > 1 ? 178 : 180;
      return (
        <g key={t} transform={`translate(${x} 0)`}>
          <T x={215} y={20} size={17} weight={800} color={TONES.red.text}>{t}</T>
          {shown.map((a, i) => <Box key={a} x={215 - (shown.length * (w + 10) - 10) / 2 + i * (w + 10)} y={44} w={w} h={48} t={a} size={18} tone={done ? 'blue' : 'orange'} dash={!done} strong={done} />)}
          <Arrow pts={[[110, 156], [170, 98]]} width={lostState ? 3.4 : 2.4} op={lostState ? 1 : 0.35} />
          <Arrow pts={[[340, 156], [270, 98]]} width={lostState ? 2.4 : 3.4} op={lostState ? 0.35 : 1} />
          <Box x={15} y={162} w={190} h={56} size={17} t="nói tên thủ phủ" sub={lostState ? 'vẫn mạnh' : 'đẩy −2 lần'} tone={lostState ? 'gray' : 'red'} />
          <Box x={270} y={162} w={140} h={56} size={17} t="Texas" sub={lostState ? 'tắt' : 'vẫn mạnh'} tone="gray" dash={lostState} op={lostState ? 0.5 : 1} />
          <Arrow pts={[[110, 272], [110, 224]]} />
          <Arrow pts={[[340, 272], [340, 224]]} op={lostState ? 0.35 : 1} />
          <Box x={70} y={276} w={80} h={34} rx={10} size={14} t="capital" />
          <Box x={300} y={276} w={80} h={34} rx={10} size={14} t="Dallas" tone={lostState ? 'red' : 'plain'} />
        </g>
      );
    })}
    <path d="M 445 10 V 312" stroke="#E2E8F0" strokeWidth={1.8} />
    {done && <Note y={344}>Albany là thủ phủ bang New York. Ở hình trái, Texas chỉ về 0, còn ở lần thử đầu nó bị đẩy xuống âm</Note>}
    {done && <Note y={364}>Vì sao hai lần đó cho kết quả khác nhau thì bài báo không giải thích</Note>}
  </Fig>
);

const AnswerFig = () => (
  <Fig h={404} label='Giữ Texas thì "Austin" 98%, đẩy Texas xuống thì "Austin" 6%, thay bằng California thì "Sacramento" 97%'>
    <Anchor mid={TEXAS} say={CAPITAL_GROUP} path={BLUE} short={0.45} />
    <Column y={58} rows={[['Austin 98%', 'giữ Texas', 'blue'], ['Austin 6%', 'đẩy Texas xuống', 'red'], ['Sacramento 97%', 'thay bằng California', 'green']]} />
    <Note y={380}>Mới thử trên một prompt, và đường tắt góp bao nhiêu thì chưa đo riêng</Note>
    <Note y={399}>Trên các mô hình khác, Yang và cộng sự (2024) thấy việc đi hai bước rõ hay mờ là tùy loại câu hỏi</Note>
  </Fig>
);

const first = sentenceParts(['He', 'saw', 'a', 'carrot', 'and', 'had', 'to', 'grab', 'it', ',']);
const second = sentenceParts(['??', 'His', 'hunger', 'was', 'like', 'a', 'starving', 'rabbit']);
const RhymeFig = () => (
  <Fig h={226} label='Dòng một kết bằng grab it, dòng hai kết bằng rabbit. Chưa biết "rabbit" đã được chọn ở đầu dòng hai chưa'>
    <first.SentenceRow y={14} tones={{ 7: 'gray', 8: 'gray' }} />
    <second.SentenceRow y={86} tones={{ 0: 'orange', 7: 'blue' }} />
    <Arrow pts={[[second.tokenX(0), 124], [second.tokenX(0), 160], [second.tokenX(7), 160], [second.tokenX(7), 124]]} color={TONES.orange.stroke} width={2.8} dash="7 6" />
    <T x={450} y={184} size={16} weight={800} color={TONES.orange.text}>đã chọn từ đây chưa</T>
    <Note y={218}>Cậu thấy củ cà rốt và phải chộp lấy. Cơn đói của cậu như một con thỏ đói lả</Note>
  </Fig>
);

export const TWO_STEP_SLIDES = {
  'ts-ask': slide(<>Ta tìm ra bang <B>Texas</B> trước, rồi mới tới Austin. Claude 3.5 Haiku, gọi tắt là Haiku, cũng đoán "Austin" với 98%. Nó có đi qua Texas như ta không?</>, <AskFig />),
  'ts-cases': slide(<>Chữ "Texas" không có trong prompt. Nếu Haiku đi qua Texas thì bên trong nó phải <B>tự&nbsp;bật</B> một nhóm về Texas, còn nếu nhảy thẳng thì không cần nhóm đó.</>, <CasesFig />),
  'ts-texas': slide(<>Attribution graph cho thấy có. Chữ "Dallas" bật nhiều feature về <B>bang Texas</B>, và nhóm tác giả gộp chúng thành một nhóm như ở bài trước.</>, <FoundFig />),
  'ts-capital': slide(<>Mới biết bang Texas thì chưa đủ, vì Texas có nhiều thành phố. Chữ "capital" bật nhóm thứ hai, nhóm này <B>đẩy tên thủ phủ</B> lên khi Haiku chọn chữ.</>, <CapitalFig />),
  'ts-both': slide(<>Hai nhóm cùng đẩy "Austin", nhưng đồ thị cũng có một <B>đường tắt</B> thẳng từ Dallas. Đồ thị chỉ tả bản thay thế, nên phải thử trên Haiku xem nó cần đường nào.</>, <BothFig />),
  'ts-push': slide(<>Ta sẽ thử trên nhóm Texas. Lúc đầu nó cộng hướng Texas vào vector. Đẩy xuống <B>−2&nbsp;lần</B> là bắt nó trừ hướng đó đi, mạnh gấp đôi lúc đầu.</>, <PushFig />),
  'ts-guess-texas': slide(<>Trong Haiku thật, đẩy nhóm Texas xuống −2 lần. Nếu chỉ cần đường tắt thì "Austin" vẫn gần 98%, còn nếu cần Texas thì nó <B>phải tụt</B>. Bạn đoán bên nào?</>, <GuessTexasFig />),
  'ts-texas-down': slide(<>"Austin" tụt từ 98% còn <B>6%</B>, dù chữ "Dallas" vẫn nằm trong prompt. Mất tên bang, Haiku không chắc chữ nào nữa, chữ cao nhất cũng chỉ được 11%.</>, <TexasDownFig />),
  'ts-borrow': slide(<>Nhưng có thể ta chỉ làm hỏng Haiku. Thử chắc hơn là <B>thay Texas</B> bằng một bang khác, lấy nhóm California từ một prompt về thành phố Oakland.</>, <BorrowFig />),
  'ts-guess-state': slide(<>Prompt vẫn ghi Dallas, nhưng ô giữa giờ là California. Nếu Haiku <B>dùng ô giữa</B> để chọn thủ phủ, nó phải trả lời "Sacramento" chứ không phải "Austin".</>, <GuessStateFig />),
  'ts-sacramento': slide(<>Haiku trả lời <B>"Sacramento"</B> với 97%. Nhóm nói tên thủ phủ vẫn làm việc cũ, chỉ có bang ở giữa đã đổi, nên câu trả lời đổi theo bang.</>, <SacramentoFig />),
  'ts-places': slide(<>Làm lại với bốn nơi khác, prompt vẫn ghi Dallas. Haiku nói <B>đúng thủ phủ</B> hoặc thủ đô của nơi được thay, nhưng ba nơi cuối phải đẩy mạnh hơn hẳn, tới +8 lần.</>, (
    <div>
      <Table size={16} hl={2} head={['Lấy nhóm từ prompt về', 'Thay Texas bằng', 'Haiku trả lời']} rows={[
        ['Oakland', 'California', 'Sacramento 97%'],
        ['Savannah', 'Georgia', 'Atlanta 78%'],
        ['Vancouver', 'British Columbia, Canada', 'Victoria 92%'],
        ['Thượng Hải', 'Trung Quốc', 'Bắc Kinh 66%'],
        ['Thessaloniki', 'Đế quốc Byzantine', 'Constantinople 93%'],
      ]} />
      <TableNote>Mỗi nhóm lấy từ một prompt riêng. Hai bang của Mỹ đặt ở +2 lần. Ba nơi kia có thể kém khớp với một câu hỏi về bang</TableNote>
    </div>
  )),
  'ts-guess-half': slide(<>Có vẻ ô Texas giữ tên bang, còn ô kia giữ việc phải nói thủ phủ. Nếu mỗi ô giữ <B>một&nbsp;nửa</B>, mất đúng một ô thì Haiku sẽ nói gì?</>, <HalvesFig />),
  'ts-half': slide(<>Lần này ta đẩy "Dallas" nên Texas chỉ tắt về 0, và Haiku nói <B>thủ phủ bang khác</B>. Còn khi mất việc nói thủ phủ, nó dừng lại ở tên bang, "Texas" 76%.</>, <HalvesFig done />),
  'ts-answer': slide(<>Vậy ở prompt này, Haiku <B>có đi qua Texas</B>. Đẩy Texas xuống thì "Austin" từ 98% còn 6%, thay bằng California thì câu trả lời thành "Sacramento".</>, <AnswerFig />),
  'ts-rhyme': slide(<>Haiku tìm ra Texas mà không viết ra. Vậy khi làm thơ, nó có <B>chọn sẵn "rabbit"</B> cho hợp vần trước khi viết chữ đầu tiên của dòng hai không?</>, <RhymeFig />),
  'ts-sources': slide(<>Mọi số trong bài do Lindsey và cộng sự đo trên <B>Claude 3.5 Haiku</B>, khóa học không đo lại. Bài thứ hai giải thích vì sao phải đẩy xuống âm.</>, (
    <Sources items={[
      ['Lindsey và cộng sự, 2025', 'On the Biology of a Large Language Model'],
      ['Ameisen và cộng sự, 2025', 'Circuit Tracing, Revealing Computational Graphs in Language Models'],
      ['Yang và cộng sự, 2024', 'Do Large Language Models Latently Perform Multi-Hop Reasoning'],
    ]} />
  )),
};
