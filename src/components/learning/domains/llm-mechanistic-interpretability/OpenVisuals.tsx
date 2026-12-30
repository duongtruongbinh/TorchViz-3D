// Lesson 8.3: how far the course can explain why GPT-2 says "Window" after "Today Oliver", and what stays open.
// Anchor: the route from the prompt to the answer, with a numbered ?? wherever something was measured but not explained.
// All numbers are printed by labs 4.2, 4.5, 4.6 and 5.6 (GPT-2 small). The 10% for GPT-4 is from Gao et al., 2024, read through Sharkey et al., 2025.
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Fig, MUTED, slide, Sources, T, Table, TONES, type ToneName } from '../deep-learning/transformer/kit';
import { Hot, Note, sentenceParts, TableNote } from './shared';

const prompt = sentenceParts(['My', 'friend', 'Oliver', 'Window', '…', 'Oliver', 'Window', '…', 'Today', 'Oliver']);
const [FIRST, SECOND, LAST] = [3, 6, 9];
const SHIFT = -170;
const [firstX, secondX, lastX] = [FIRST, SECOND, LAST].map((i) => prompt.tokenX(i) + SHIFT);
const ORANGE = TONES.orange.stroke;

type State = 'ask' | 'on' | 'done' | 'open' | 'fade';
const LOOK: Record<State, { tone: ToneName; strong?: boolean; dash?: boolean; op?: number }> = {
  ask: { tone: 'orange', dash: true },
  on: { tone: 'blue', strong: true },
  done: { tone: 'sky' },
  open: { tone: 'orange', strong: true, dash: true },
  fade: { tone: 'gray', op: 0.4 },
};
/** The three groups of heads: left edge, top, width, name, layers. */
const GROUPS = {
  notes: [firstX, 236, secondX - firstX + 26, 'năm head ghi chú', 'lớp 1 đến 4'],
  find: [lastX - 86, 166, 172, 'năm induction head', 'lớp 5 đến 7'],
  late: [lastX - 86, 96, 172, '36 head cuối', 'lớp 9 đến 11'],
} as const;
/** Where each numbered ?? sits. */
const MARKS = [[lastX + 92, 107], [lastX + 92, 177], [firstX - 23, 370], [393, 212]] as const;

const Mark = ({ n, x, y, op }: { n: number; x: number; y: number; op?: number }) => <Box x={x} y={y} w={46} h={26} rx={9} t={`?? ${n}`} tone="orange" size={14} op={op} />;

type RouteProps = { notes?: State; find?: State; late?: State; marks?: readonly number[]; only?: number; written?: boolean; ways?: boolean; other?: boolean };

/** Anchor. `marks` are the ?? found so far, `only` keeps one of them bright, `ways` draws the two ways "Window" can reach the last layers. */
function Route({ notes = 'done', find = 'done', late = 'ask', marks = [], only, written, ways, other }: RouteProps) {
  const states = { notes, find, late };
  const lit = (on: boolean) => ({ color: on ? DEEP_BLUE : undefined, width: on ? 3.4 : 2.2 });
  return (
    <g>
      <g transform={`translate(${SHIFT} 0)`}>
        <prompt.SentenceRow y={330} tones={{ [FIRST]: other ? 'orange' : 'blue', [SECOND]: other ? 'orange' : 'blue', [LAST]: 'blue' }} swap={other ? { [FIRST]: 'họ khác', [SECOND]: 'họ khác' } : undefined} />
      </g>
      <Arrow pts={[[firstX + 14, 286], [firstX + 14, 327]]} {...lit(notes === 'on')} />
      <Arrow pts={[[secondX, 286], [secondX, 327]]} {...lit(notes === 'on')} />
      {written && <T x={(firstX + secondX) / 2 + 7} y={312} size={14} weight={800} color={DEEP_BLUE}>đứng sau "Oliver"</T>}
      <Arrow pts={[[secondX + 28, 260], [416, 260], [416, 190], [lastX - 89, 190]]} {...lit(find === 'on')} />
      <Arrow pts={[[lastX, 327], [lastX, 217]]} {...lit(find === 'on')} />
      {ways
        ? (
          <g>
            <Arrow pts={[[firstX - 14, 327], [firstX - 14, 120], [lastX - 89, 120]]} color={ORANGE} width={3} dash="7 6" />
            <T x={(firstX + lastX) / 2 - 50} y={110} size={15} weight={800} color={TONES.orange.text}>tự đọc "Window"</T>
            <Arrow pts={[[lastX, 164], [lastX, 147]]} color={ORANGE} width={3} />
            <T x={lastX - 12} y={160} anchor="end" size={15} weight={800} color={TONES.orange.text}>chuyển tiếp</T>
          </g>
        )
        : <Arrow pts={[[lastX, 164], [lastX, 147]]} />}
      <Arrow pts={[[lastX, 94], [lastX, 77]]} />
      <Box x={lastX - 86} y={26} w={172} h={48} t={other ? 'họ khác' : '"Window"'} sub={other ? undefined : '48.5%'} tone={other ? 'orange' : 'blue'} size={17} />
      {(Object.keys(GROUPS) as (keyof typeof GROUPS)[]).map((k) => {
        const [x, y, w, t, sub] = GROUPS[k];
        const ask = states[k] === 'ask';
        return <Box key={k} x={x} y={y} w={w} h={48} t={ask ? '??' : t} sub={ask ? undefined : sub} size={ask ? 19 : 15} {...LOOK[states[k]]} />;
      })}
      {marks.map((n) => <Mark key={n} n={n} x={MARKS[n - 1][0]} y={MARKS[n - 1][1]} op={only && only !== n ? 0.35 : 1} />)}
    </g>
  );
}

type Row = readonly [label: string, value: number, shown: string, tone: ToneName];
/** Right column: labelled bars from 0 to 1. `ends` names both ends of the scale. */
const Meters = ({ rows, y = 120, ends }: { rows: readonly Row[]; y?: number; ends?: boolean }) => (
  <g>
    {rows.map(([t, v, shown, tone], i) => {
      const yy = y + i * 74;
      return (
        <g key={t}>
          <T x={672} y={yy} anchor="start" size={15.5}>{t}</T>
          <rect x={672} y={yy + 10} width={150} height={26} rx={7} fill="#F1F5F9" />
          <rect x={672} y={yy + 10} width={Math.max(3, 150 * v)} height={26} rx={v < 0.05 ? 1.5 : 7} fill={tone === 'blue' ? DEEP_BLUE : TONES[tone].stroke} />
          <T x={832} y={yy + 29} anchor="start" size={17} weight={800} color={TONES[tone].text}>{shown}</T>
        </g>
      );
    })}
    {ends && (
      <g>
        <T x={672} y={y + rows.length * 74 - 18} anchor="start" size={14} weight={600} color={MUTED}>0, Bridge</T>
        <T x={822} y={y + rows.length * 74 - 18} anchor="end" size={14} weight={600} color={MUTED}>1, Window</T>
      </g>
    )}
  </g>
);

const AskFig = () => (
  <Fig h={376} label='Đường từ prompt tới "Window" 48.5%, ba nhóm head ở giữa đều chưa điền'>
    <Route notes="ask" find="ask" />
    <Box x={672} y={120} w={216} h={54} t="ô xanh" sub="kể được, và đã thử" tone="sky" size={16} />
    <Box x={672} y={194} w={216} h={54} t="??" sub="chưa kể được" tone="orange" dash size={16} />
  </Fig>
);

const NotesFig = () => (
  <Fig h={376} label='Năm head ở lớp 1 đến 4 ghi vào "Window" rằng nó đứng sau "Oliver". Đổi chỗ ghi chú thì "Window" từ 48.5% còn 0.2%'>
    <Route notes="on" find="ask" written />
    <Meters rows={[['lúc đầu', 0.485, '48.5%', 'gray'], ['tráo ghi chú', 0.002, '0.2%', 'blue']]} />
  </Fig>
);

const FindFig = () => (
  <Fig h={398} label='Năm induction head tìm ghi chú và chép "Window" về "Oliver" cuối. Tắt cả năm thì "Window" từ 48.5% còn 2.5%'>
    <Route find="on" written />
    <Meters rows={[['lúc đầu', 0.485, '48.5%', 'gray'], ['tắt năm induction head', 0.025, '2.5%', 'blue']]} />
    <Note y={392}>Tắt là điền mức trung bình vào chỗ head ghi, như bài 4.1</Note>
  </Fig>
);

const EnoughFig = () => (
  <Fig h={376} label="Chép năm induction head vào câu Bridge. Nếu đã đủ thì mức khôi phục gần 1, nếu còn thiếu thì cách xa 1">
    <Route />
    <T x={672} y={84} anchor="start" size={15.5}>chép năm induction head</T>
    <Box x={672} y={96} w={150} h={34} t="??" tone="orange" dash size={17} />
    <T x={672} y={150} anchor="start" size={14} weight={600} color={MUTED}>0, Bridge</T>
    <T x={822} y={150} anchor="end" size={14} weight={600} color={MUTED}>1, Window</T>
    <Box x={672} y={184} w={216} h={58} t="đã đủ" sub="gần 1" tone="green" size={16.5} />
    <Box x={672} y={256} w={216} h={58} t="còn thiếu" sub="cách xa 1" tone="orange" size={16.5} />
  </Fig>
);

const FIVE: Row = ['chép năm induction head', 0.2, '0.20', 'blue'];
const FifthFig = () => (
  <Fig h={416} label="Chép năm induction head được 0.20 trên thang từ câu Bridge là 0 tới câu Window là 1">
    <Route find="on" />
    <Meters rows={[FIVE]} y={170} ends />
    <Note y={392}>Tắt năm head còn 2.5% và chép được 0.20 không trái nhau, vì hai thước đo khác nhau.</Note>
    <Note y={411}>Phần trăm so "Window" với mọi token, còn thước này chỉ so với "Bridge", như bài 4.4</Note>
  </Fig>
);

const LateFig = () => (
  <Fig h={398} label='Chép 36 head ở lớp 9 đến 11 được 0.69. Chưa biết chúng tự đọc "Window" hay chuyển tiếp từ năm induction head'>
    <Route late="open" marks={[1]} ways />
    <Meters rows={[[FIVE[0], 0.2, '0.20', 'gray'], ['chép 36 head cuối', 0.69, '0.69', 'blue']]} y={134} ends />
    <Note y={392}>Hai số này không cộng với nhau được, vì 36 head cuối có thể đang dùng lại phần của năm head kia</Note>
  </Fig>
);

const ZeroFig = () => (
  <Fig h={376} label='Tắt năm induction head. Điền mức trung bình thì "Window" còn 2.5%, điền số 0 thì lên 97.5%, không tắt là 48.5%'>
    <Route find="on" late="fade" marks={[1, 2]} only={2} />
    <Meters rows={[['không tắt', 0.485, '48.5%', 'gray'], ['điền trung bình', 0.025, '2.5%', 'blue'], ['điền số 0', 0.975, '97.5%', 'orange']]} y={98} />
  </Fig>
);

const NamesFig = () => (
  <Fig h={400} label="Tắt năm induction head với 16 họ. 10 họ vẫn đứng đầu, 6 họ không còn đứng đầu. Xác suất thấp nhất 3%, cao nhất 97%">
    <Route find="on" late="fade" marks={[1, 2, 3]} only={3} other />
    <T x={672} y={106} anchor="start" size={15.5}>thử 16 họ, có cả "Window"</T>
    {Array.from({ length: 16 }, (_, i) => {
      const { fill, stroke } = TONES[i < 10 ? 'blue' : 'orange'];
      return <rect key={i} x={672 + (i % 8) * 27} y={120 + Math.floor(i / 8) * 27} width={22} height={22} rx={6} fill={fill} stroke={stroke} strokeWidth={1.8} />;
    })}
    <T x={672} y={200} anchor="start" size={16} weight={800} color={DEEP_BLUE}>10 họ vẫn đoán đúng</T>
    <T x={672} y={226} anchor="start" size={16} weight={800} color={TONES.orange.text}>6 họ thì không</T>
    <T x={672} y={266} anchor="start" size={15} color={MUTED}>xác suất sau khi tắt</T>
    <T x={672} y={290} anchor="start" size={15.5}>"Window" thấp nhất, 2.5%</T>
    <T x={672} y={312} anchor="start" size={15.5}>họ cao nhất, 97%</T>
  </Fig>
);

const VectorFig = () => (
  <Fig h={422} label='Thay vector trước lớp 7 bằng bản SAE dựng lại thì "Window" từ 48.5% còn 0.4%'>
    <Route late="fade" marks={[1, 2, 3, 4]} only={4} />
    <T x={386} y={230} anchor="end" size={15} weight={800} color={TONES.orange.text}>vector trước lớp 7</T>
    <Meters rows={[['vector thật', 0.485, '48.5%', 'gray'], ['bản SAE dựng lại', 0.004, '0.4%', 'blue']]} />
    <Note y={416}>Head 7.2 và 7.10 nằm trong năm induction head và đọc đúng các vector này</Note>
  </Fig>
);

const OPEN = ['36 head cuối làm gì', 'vì sao số 0 đẩy lên', 'vì sao mỗi họ một khác', 'SAE bỏ sót thứ gì'];
const MapFig = () => (
  <Fig h={400} label={`Bản đồ có hai bước đã thử và bốn chỗ chưa giải thích được: ${OPEN.join(', ')}`}>
    <Route late="open" marks={[1, 2, 3, 4]} />
    {OPEN.map((t, i) => (
      <g key={t}>
        <Mark n={i + 1} x={664} y={220 + i * 42} />
        <T x={720} y={238 + i * 42} anchor="start" size={15}>{t}</T>
      </g>
    ))}
  </Fig>
);

const PickFig = () => (
  <Fig h={400} label='Chọn dấu ?? số 1: 36 head cuối tự đọc "Window" hay chỉ chuyển tiếp'>
    <Route notes="fade" find="fade" late="open" marks={[1, 2, 3, 4]} only={1} ways />
    <Box x={672} y={92} w={216} h={58} t="tự đọc" sub='từ hai chữ "Window"' tone="orange" size={16.5} />
    <T x={780} y={176} size={15} color={DARK_INK}>hay</T>
    <Box x={672} y={196} w={216} h={58} t="chỉ chuyển tiếp" sub="từ các head trước" tone="orange" size={16.5} />
  </Fig>
);

export const OPEN_SLIDES = {
  'ow-ask': slide(<>Cả khóa học đi theo một câu hỏi, vì sao GPT-2 đoán "Window" sau "Today Oliver". Giờ ta thử kể lại từ đầu, và để <B>dấu ??</B> ở chỗ nào chưa kể được.</>, <AskFig />),
  'ow-notes': slide(<>Ở lớp 1 đến 4, năm head ghi vào "Window" rằng nó <B>đứng sau "Oliver"</B>. Bước này đã thử rồi, tráo ghi chú đó với ghi chú của từ khác thì "Window" từ 48.5% còn 0.2%.</>, <NotesFig />),
  'ow-find': slide(<>Đọc "Oliver" cuối, năm <B>induction head</B> tìm ghi chú đó rồi chép "Window" về. Bước này cũng đã thử, tắt cả năm thì "Window" chỉ còn 2.5%.</>, <FindFig />),
  'ow-enough': slide(<>Nghe như đã trọn. Nếu đủ thật, chép năm induction head từ câu "Window" sang câu "Bridge" phải đưa câu trả lời về <B>gần 1</B>. Nếu còn thiếu thì chỉ được một phần.</>, <EnoughFig />),
  'ow-fifth': slide(<>Chép cả năm chỉ được <B>0.20</B>. Phần "Window" do năm head này mang về là có thật, nhưng phần lớn quãng đường còn lại phải tới bằng lối khác.</>, <FifthFig />),
  'ow-late': slide(<>Chép cả 36 head của ba lớp cuối thì được <B>0.69</B>. Nhưng chúng chạy sau năm head kia, nên có thể tự đọc "Window", cũng có thể chỉ chuyển tiếp thứ đã mang về.</>, <LateFig />),
  'ow-zero': slide(<>Ngay ở năm induction head cũng còn chỗ lạ. Điền mức trung bình thì "Window" còn 2.5%, điền số 0 thì nó lại lên <B>97.5%</B>, và khóa học chưa giải thích được.</>, <ZeroFig />),
  'ow-names': slide(<>Thay "Window" bằng họ khác rồi lại điền trung bình vào năm head, 10 trên 16 họ <B>vẫn được đoán đúng</B>. Ta chưa biết điều gì làm mỗi họ một khác như vậy.</>, <NamesFig />),
  'ow-vector': slide(<>Ngay trước lớp 7, ta viết lại vector của mọi token bằng các latent của SAE. "Window" chỉ còn <B>0.4%</B>, vậy các latent này đã bỏ sót thứ GPT-2 cần.</>, <VectorFig />),
  'ow-map': slide(<>Vậy ta kể được hai bước, bước nào cũng đã thử. Nhưng chép năm induction head mới được 0.20, và còn bốn chỗ ta đo được mà <B>chưa giải thích được</B>.</>, <MapFig />),
  'ow-field': slide(<>Không chỉ khóa học này vướng. Sharkey và cộng sự (2025) gom các <B>câu hỏi còn mở</B> của cả ngành, và ba trong bốn dấu ?? của ta có chuyện tương tự ở đó.</>, (
    <div>
      <Table size={16} head={['Ở câu Oliver', 'Ở các nghiên cứu khác']} rows={[
        ['?? 2, điền số 0 hay trung bình', 'Điểm của một circuit đổi theo cách can thiệp (Miller và cộng sự, 2024)'],
        ['?? 3, mỗi họ một khác', 'Circuit đúng ở mức trung bình, nhưng có thể sai ở từng câu (Miller và cộng sự, 2024)'],
        ['?? 4, SAE bỏ sót', 'Cho GPT-4 chạy qua một SAE 16 triệu latent, nó đoán chữ kém hẳn, chỉ ngang mô hình được train với 10% lượng tính toán (Gao và cộng sự, 2024)'],
      ]} />
      <TableNote>Việc ghép với từng dấu ?? là do khóa học. Còn ?? 1 là chuyện riêng của câu Oliver</TableNote>
    </div>
  )),
  'ow-easy': slide(<>Câu Oliver lại còn là câu dễ, vì đáp án là <B>một token</B> có sẵn trong prompt. Với việc như viết một đoạn văn hay thì không có token nào để đo như vậy.</>, (
    <div>
      <Table size={16} head={['Việc của mô hình', 'Đo bằng gì']} rows={[
        ['Nhắc lại "Oliver Window"', 'một token, có sẵn trong prompt'],
        ['Đoán tên người nhận quà (IOI, bài 4.7)', 'logit của hai cái tên'],
        ['Thủ phủ của bang có Dallas (bài 7.3)', 'một token, "Austin"'],
        ['Viết một đoạn văn hay', <Hot key="o" tone="orange">không có token nào là đáp án đúng</Hot>],
      ]} />
      <TableNote>Chỉ chọn những câu dễ đo như vậy thì Sharkey và cộng sự gọi là streetlight interpretability,<br />giống tìm chìa khóa dưới đèn đường chỉ vì chỗ đó sáng</TableNote>
    </div>
  )),
  'ow-pick': slide(<>Trong bốn dấu ??, chỗ 36 head cuối là chỗ thử được ngay. Chúng <B>tự đọc "Window"</B> hay chỉ chuyển tiếp? Bài sau làm trọn thí nghiệm này, kể cả phần chưa biết.</>, <PickFig />),
  'ow-sources': slide(<>Sharkey và cộng sự liệt kê <B>nhiều câu hỏi mở hơn</B> bài này. Các số trên GPT-2 small do khóa học đo, in ở lab 4.2, 4.5, 4.6 và 5.6.</>, (
    <Sources items={[
      ['Sharkey và cộng sự, 2025', 'Open Problems in Mechanistic Interpretability'],
      ['Bereska và Gavves, 2024', 'Mechanistic Interpretability for AI Safety, A Review'],
      ['Gao và cộng sự, 2024', 'Scaling and evaluating sparse autoencoders, dẫn theo Sharkey'],
      ['Miller và cộng sự, 2024', 'Transformer Circuit Evaluation Metrics Are Not Robust, dẫn theo Sharkey'],
    ]} />
  )),
};
