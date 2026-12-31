// Lesson 3.2: the three ways one head can use what an earlier head wrote, then the same note inside GPT-2.
// Every number was measured on GPT-2 small, or on the small models of lab 3.5.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Fig, Grid, MUTED, slide, Sources, T, TONES, type ToneName } from '../llm-ai-engineering/transformer/kit';
import { INDUCTION_HEADS } from './causalData';
import { CHAIN, colX, LookArc, NoteRow, QueryLines, RoleName, ValueLine, WriteArrow } from './NoteRow';
import { Mat, Note } from './shared';

const ALL = [1, 2, 3, 4, 5, 6] as const;

/** Query, key and value all read the same vector: what was there from the start, and the note. */
const PATHS = [
  ['query', 40, 'amber', 'chữ đang đọc là "phone"'],
  ['key', 124, 'pink', 'chữ này đứng sau "phone"'],
  ['value', 208, 'teal', 'chữ này là "table"'],
] as const;

export const PathsFig = ({ results = ['??', '0.09', '??'], need }: { results?: readonly [string, string, string]; need?: boolean }) => (
  <Fig h={294} label={`Query, key và value của head sau đều đọc phần có sẵn từ embedding và phần ghi chú. Cắt từng đường từ ghi chú thì mô hình còn đúng ${results.join(', ')}`}>
    <T x={776} y={18} size={15} color={MUTED}>cắt đường xanh thì còn đúng</T>
    {need && <T x={566} y={18} size={15} color={MUTED}>phải biết</T>}
    <Box x={16} y={70} w={200} h={52} t="có sẵn từ đầu" sub="embedding của chữ" tone="gray" size={17} />
    <Box x={16} y={174} w={200} h={52} t="ghi chú" sub="lớp trước ghi" tone="blue" size={17} />
    {PATHS.map(([t, y, tone, knows], i) => {
      const own = !need || i !== 1;
      const note = !need || i === 1;
      return (
        <g key={t}>
          <Arrow pts={[[222, 96], [342, y + 18]]} width={own ? 2.6 : 1.6} op={own ? 1 : 0.3} />
          <Arrow pts={[[222, 200], [342, y + 34]]} color={TONES.blue.stroke} width={note ? 3 : 1.8} op={note ? 1 : 0.25} />
          <Box x={348} y={y} w={104} h={52} t={t} tone={tone} size={18} />
          {need && <T x={566} y={y + 32} size={16} color={TONES[tone].text}>{knows}</T>}
          <Box x={726} y={y + 4} w={100} h={44} t={results[i]} tone={results[i] === '??' ? 'plain' : i === 1 ? 'red' : 'green'} dash={results[i] === '??'} size={20} />
        </g>
      );
    })}
    <Note y={288}>Mô hình tí hon hai lớp của bài 3.1. Mỗi lần chỉ cắt một đường, chưa cắt thì đúng 0.92</Note>
  </Fig>
);

const KFig = () => (
  <Fig h={316} label="Ghi chú đứng sau phone ở cột table được đọc ra làm key. Query phone khớp nên head nhìn table">
    <NoteRow prompt={{ 3: 'green', 6: 'gray' }} written={ALL} self={{ 6: 'amber' }} note={{ 3: 'pink' }} />
    <LookArc from={6} to={3} top={36} label="nên head nhìn đây" />
    <WriteArrow i={3} width={4} tone="sky" />
    <QueryLines from={6} hit={3} />
    <RoleName row="self" tone="amber">query</RoleName>
    <T x={colX(3)} y={304} size={16} weight={800} color={TONES.pink.text}>ghi chú làm key</T>
  </Fig>
);

/** One word of the prompt is changed, so the word this head looks for is not only the one just before. */
const TWO_MOONS = ['river', 'moon', 'phone', 'table', 'seven', 'moon', 'phone'] as const;

const QFig = () => (
  <Fig h={334} label="Ghi chú đứng sau moon ở cột phone cuối được đọc ra làm query, nên head đi tìm các chữ moon">
    <NoteRow words={TWO_MOONS} prompt={{ 1: 'green', 5: 'green', 6: 'gray' }} written={ALL} self={{ 1: 'pink', 5: 'pink' }} note={{ 6: 'amber' }} />
    <LookArc from={6} to={1} top={30} label="nên head nhìn các chữ moon" />
    <LookArc from={6} to={5} top={76} width={3} />
    <WriteArrow i={6} width={4} tone="sky" />
    <T x={colX(6)} y={304} size={16} weight={800} color={TONES.amber.text}>ghi chú làm query</T>
    <T x={colX(6) + 50} y={266} anchor="start" size={16} color={TONES.amber.text}>tìm "moon"</T>
    <Note y={328}>Một head tưởng tượng, chỉ để minh họa. Chữ thứ hai của prompt được đổi thành "moon"</Note>
  </Fig>
);

const VFig = () => (
  <Fig h={328} label="Head vẫn nhìn table, nhưng value lấy cả ghi chú, nên phone cuối nhận thêm điều table đứng sau phone">
    <NoteRow prompt={{ 3: 'green', 6: 'gray' }} written={ALL} self={{ 3: 'teal' }} note={{ 3: 'teal' }} />
    <LookArc from={6} to={3} top={36} label="head vẫn nhìn đây" />
    <WriteArrow i={3} width={4} tone="sky" />
    <ValueLine from={3} to={6} t="+ table" />
    <Arrow pts={[[colX(3), 280], [colX(3), 306], [colX(6) - 78, 306]]} color={TONES.teal.stroke} width={4} />
    <Box x={colX(6) - 74} y={291} w={150} h={30} rx={9} t="+ đứng sau phone" tone="teal" strong size={14.5} />
    <Note x={270} y={311}>Một head tưởng tượng, chỉ để minh họa</Note>
  </Fig>
);

const KindsFig = () => (
  <Fig h={246} label="K-composition, ghi chú làm key, head đổi chỗ nhìn, induction head dùng cách này. Q-composition, ghi chú làm query, head đổi chỗ nhìn. V-composition, ghi chú làm value, head mang về thêm">
    {([['K-composition', 'pink', 'ghi chú làm key', 'chỗ nhìn', 'như induction head'], ['Q-composition', 'amber', 'ghi chú làm query', 'chỗ nhìn', 'bài 4.7 có ví dụ thật'], ['V-composition', 'teal', 'ghi chú làm value', 'thứ mang về', 'bài 4.7 có ví dụ thật']] as ReadonlyArray<readonly [string, ToneName, string, string, string]>).map(([t, tone, how, change, eg], i) => {
      const x = 10 + i * 300;
      return (
        <g key={t}>
          <rect x={x} y={8} width={280} height={224} rx={18} fill="#FFFFFF" stroke={TONES[tone].stroke} strokeWidth={i ? 1.8 : 3} />
          <T x={x + 140} y={44} size={20} weight={800} color={TONES[tone].text}>{t}</T>
          <Box x={x + 40} y={62} w={200} h={42} t={how} tone={tone} size={16} />
          <Arrow pts={[[x + 140, 108], [x + 140, 132]]} />
          <T x={x + 140} y={156} size={16}>head sau đổi</T>
          <T x={x + 140} y={182} size={19} weight={800} color={DARK_INK}>{change}</T>
          <T x={x + 140} y={216} size={14.5} weight={500} color={MUTED}>{eg}</T>
        </g>
      );
    })}
  </Fig>
);

const ReadFig = () => (
  <Fig h={272} label="Ghi chú ở table là 768 số. Nhân với W_K của head 7.10 ra key 64 số, rồi so với query của sáu chữ xem chữ nào khớp nhất">
    <Box x={16} y={50} w={84} h={40} t="phone" size={17} tone="gray" />
    <Box x={116} y={50} w={84} h={40} t="table" size={17} />
    <Arrow pts={[[58, 94], [58, 145], [82, 145]]} color={TONES.green.stroke} width={3.4} />
    <Box x={88} y={118} w={140} h={54} t="ghi chú" sub="768 số" tone="blue" size={17} />
    <T x={62} y={204} anchor="start" size={15} color={TONES.green.text}>head 4.11 ghi</T>
    <Arrow pts={[[234, 145], [348, 145]]} width={3} />
    <T x={291} y={132} size={16} color={TONES.pink.text}>nhân <Mat k="K" /></T>
    <T x={291} y={170} size={14} weight={500} color={MUTED}>của head 7.10</T>
    <Box x={354} y={118} w={120} h={54} t="key" sub="64 số" tone="pink" size={17} />
    {CHAIN.slice(0, 6).map((t, i) => (
      <g key={t}>
        <Arrow pts={[[480, 145], [582, 40 + i * 42]]} color={TONES.amber.stroke} width={1.8} />
        <Box x={588} y={22 + i * 42} w={104} h={36} t={t} tone="amber" size={16} />
      </g>
    ))}
    <T x={640} y={14} size={14.5} color={TONES.amber.text}>query của chữ</T>
    <path d="M 702 24 H 714 V 268 H 702" fill="none" stroke="#94A3B8" strokeWidth={2} />
    <T x={730} y={136} anchor="start" size={16}>chữ khớp nhất</T>
    <Box x={730} y={148} w={84} h={42} t="??" tone="blue" dash size={19} />
  </Fig>
);

/** Rows: the word being read (query of head 7.10). Columns: the word a note of head 4.11 is about. From the weights alone. */
const MATCH = [
  [36.5, -0.3, 12.0, 4.0, 5.1, 22.6],
  [11.4, 47.0, 20.7, 2.3, 11.1, 20.9],
  [9.5, 7.2, 34.7, 1.9, -4.2, 1.4],
  [9.4, 3.6, 1.1, 25.7, 2.1, 9.3],
  [11.8, 8.9, 11.0, 2.4, 42.4, 17.6],
  [23.0, 15.5, 5.7, 8.2, 13.4, 42.0],
] as const;

const MatchFig = () => (
  <Fig h={324} label="Bảng 6 nhân 6. Ghi chú về river khớp nhất với query của river 36.5, green 47.0, phone 34.7, table 25.7, seven 42.4, moon 42.0">
    <T x={502} y={16} size={15} color={TONES.pink.text}>ghi chú về chữ</T>
    <T x={132} y={174} anchor="end" size={15} color={TONES.amber.text}>query của chữ</T>
    <Grid x={230} y={50} rows={6} cols={6} cw={86} ch={34} gap={6} rowLabels={CHAIN.slice(0, 6)} colLabels={CHAIN.slice(0, 6)} size={16} cell={(i, j) => ({ t: MATCH[i][j].toFixed(1).replace('-', '−'), fill: i === j ? TONES.blue.fill : '#F8FAFC', color: i === j ? DEEP_BLUE : MUTED, ring: i === j ? DEEP_BLUE : undefined })} />
    <Note y={316}>Tính từ trọng số. Lab 3.4 thử thêm chữ khác, và không phải chữ nào cũng khớp đúng như vậy</Note>
  </Fig>
);

const U = 440 / 7;
const PARTS = [['4.11', 1.64, DEEP_BLUE], ['bốn head khác', 2.16, TONES.sky.stroke], ['lớp 0', 0.62, '#CBD5E1'], ['các khối còn lại', 2.32, '#CBD5E1']] as const;

const GapFig = ({ split }: { split?: boolean }) => (
  <Fig h={232} label={split ? '6.7 điểm gồm ghi chú của 4.11 là 1.6, ghi chú của bốn head khác là 2.2, embedding và lớp 0 là 0.6, các khối còn lại là 2.3. Riêng ghi chú là 3.8' : 'Điểm chú ý của Window khi head 7.10 đọc Oliver. Chỉ tính từ chữ là 1.4, khi chạy thật là 6.7'}>
    <Bars x={40} y={10} labelW={230} w={440} h={42} gap={44} full={7} tone="gray" fmt={(v) => v.toFixed(1)} items={split ? [['chỉ tính từ chữ', 1.4]] : [['chỉ tính từ chữ', 1.4], ['khi chạy câu Oliver', 6.7]]} />
    {!split && <path d={`M 270 92 V 82 H ${270 + 6.7 * U} V 92`} fill="none" stroke={DEEP_BLUE} strokeWidth={2.2} />}
    {!split && <T x={270 + 3.35 * U} y={74} size={18} weight={800} color={DEEP_BLUE}>gồm những phần nào ??</T>}
    {split && <T x={260} y={122} anchor="end">khi chạy câu Oliver</T>}
    {split && PARTS.map(([t, v, fill], i) => {
      const x = 270 + PARTS.slice(0, i).reduce((s, p) => s + p[1], 0) * U;
      const mid = x + (v * U) / 2;
      return (
        <g key={t}>
          <rect x={x} y={96} width={v * U - 2} height={42} rx={6} fill={fill} />
          <T x={mid} y={123} size={16} weight={800} color={i < 2 ? '#FFFFFF' : DARK_INK}>{v.toFixed(1)}</T>
          <T x={mid} y={i === 2 ? 178 : 158} size={14.5} color={i < 2 ? DEEP_BLUE : MUTED}>{t}</T>
        </g>
      );
    })}
    {split && <path d={`M 270 92 V 82 H ${268 + 3.8 * U} V 92`} fill="none" stroke={DEEP_BLUE} strokeWidth={2.2} />}
    {split && <T x={270 + 1.9 * U} y={74} size={17} weight={800} color={DEEP_BLUE}>ghi chú 3.8</T>}
    {split && <T x={282 + 6.74 * U} y={123} anchor="start" size={17} weight={800}>6.7</T>}
    <Note y={224}>{split ? '"lớp 0" là phần của riêng chữ này. Nó thấp hơn 1.4 vì khi chạy thật, query cũng đổi' : 'Điểm của "Window" ở head 7.10, đã trừ trung bình của 16 token'}</Note>
  </Fig>
);

const WRITERS = ['1.0', '2.2', '3.3', '3.7', '4.11'];

/** The two groups of heads found by reading the weights, with the attention the writers pay to the previous token (lab 3.4). */
export const HeadsNetFig = ({ proven = false }: { proven?: boolean }) => (
  <Fig h={proven ? 214 : 244} label="Năm head ghi được từ trước là gì, với mức chú ý dành cho từ đứng trước: 1.0 là 0.20, 2.2 là 0.48, 3.3 là 0.30, 3.7 là 0.53, 4.11 là 0.99. Năm induction head là 5.1, 5.5, 6.9, 7.2, 7.10">
    {([[WRITERS, 14, 'ghi được "từ trước là gì"'], [INDUCTION_HEADS, 162, 'tìm ghi chú đó rồi chép']] as const).map(([heads, y, t], k) => (
      <g key={t}>
        <T x={300} y={y + 29} anchor="end" size={16}>{t}</T>
        {heads.map((h, i) => <Box key={h} x={326 + i * 108} y={y} w={94} h={46} t={h} tone={!k && h === '4.11' ? 'blue' : 'plain'} size={18} />)}
      </g>
    ))}
    <T x={300} y={84} anchor="end" size={15} weight={500} color={MUTED}>chú ý dành cho từ đứng trước</T>
    {[0.2, 0.48, 0.3, 0.53, 0.99].map((v, i) => <T key={v} x={373 + i * 108} y={84} size={16} weight={v > 0.9 ? 800 : 500} color={v > 0.9 ? DEEP_BLUE : MUTED}>{v.toFixed(2)}</T>)}
    <path d="M 326 100 V 108 H 852 V 100" fill="none" stroke="#94A3B8" strokeWidth={2} />
    <Arrow pts={[[589, 109], [589, 152]]} width={3} />
    <T x={604} y={136} anchor="start" size={15} weight={500} color={MUTED}>lớp trước ghi, lớp sau đọc</T>
    {!proven && <Note y={238}>Đo trên chuỗi ngẫu nhiên ở lab 3.4. Chương 4 sẽ thử tắt các head này</Note>}
  </Fig>
);

const BiggerFig = () => (
  <Fig h={226} label="Mô hình tí hon, có induction head đúng 0.92, không có đúng 0.15. Mô hình lớn đọc văn bản thật thì chưa biết">
    {([[16, 'mô hình tí hon', 'token ngẫu nhiên lặp lại', false], [470, 'mô hình lớn', 'văn bản thật', true]] as const).map(([x, t, sub, ask]) => (
      <g key={t}>
        <rect x={x} y={8} width={414} height={204} rx={18} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.8} strokeDasharray={ask ? '7 5' : undefined} />
        <T x={x + 207} y={40} size={18} weight={800}>{t}</T>
        <T x={x + 207} y={64} size={15} weight={500} color={MUTED}>{sub}</T>
        {ask ? ['có induction head', 'không có'].map((s, i) => (
          <g key={s}>
            <T x={x + 176} y={110 + i * 52} anchor="end" weight={600}>{s}</T>
            <Box x={x + 190} y={84 + i * 52} w={150} h={40} t="??" dash size={18} />
          </g>
        )) : <Bars x={x + 6} y={84} labelW={180} w={150} h={40} gap={12} best={0} items={[['có induction head', 0.92], ['không có', 0.15]]} />}
      </g>
    ))}
  </Fig>
);

export const COMPOSITION_SLIDES = {
  'hc-ask': slide(<>Ở bài 3.1, không cho key đọc ghi chú thì mô hình chỉ còn đúng 0.09. Query và value cũng có đường để đọc ghi chú. Cắt <B>hai đường đó</B> thì còn đúng bao nhiêu?</>, <PathsFig />),
  'hc-need': slide(<>Query phải biết chữ đang đọc là gì, value phải biết chữ được nhìn là gì. Hai điều này <B>có sẵn từ đầu</B> trong vector của mỗi chữ. Chỉ key mới cần tới ghi chú.</>, <PathsFig need />),
  'hc-cut': slide(<>Vì vậy cắt query hay cắt value thì mô hình vẫn đúng 0.91, gần bằng lúc chưa cắt. Ghi chú chỉ cần tới được head sau <B>qua key</B>.</>, <PathsFig need results={['0.91', '0.09', '0.91']} />),
  'hc-key': slide(<>Head sau dùng thứ head trước ghi thì ta nói hai head ghép với nhau. Ở induction head, ghi chú được đọc ra làm key, nên gọi là <B>K-composition</B>.</>, <KFig />),
  'hc-query': slide(<>Giả sử một head khác dùng ghi chú làm query. "phone" cuối đứng sau "moon", nên head này đi tìm các chữ "moon". Cách ghép này gọi là <B>Q-composition</B>.</>, <QFig />),
  'hc-value': slide(<>Nếu ghi chú được dùng làm value thì head vẫn nhìn "table" như induction head, nhưng mang về thêm điều ghi ở đó. Cách ghép này gọi là <B>V-composition</B>.</>, <VFig />),
  'hc-kinds': slide(<>Ba cách chỉ khác ở chỗ ghi chú làm key, query hay value. Hai cách đầu làm head sau đổi <B>chỗ nhìn</B>, cách thứ ba đổi thứ nó mang về.</>, <KindsFig />),
  'hc-read': slide(<>Tới giờ ta viết ghi chú thành chữ, còn trong GPT-2 nó là 768 số. Muốn đọc, ta cho 7.10 biến nó thành key bằng W<sub>K</sub>, rồi xem <B>query của chữ nào</B> khớp nhất.</>, <ReadFig />),
  'hc-match': slide(<>Ghi chú về "phone" khớp nhất với query của "phone", được 34.7 điểm. Năm ghi chú còn lại cũng vậy, cái nào cũng <B>khớp đúng chữ</B> mà nó nói tới.</>, <MatchFig />),
  'hc-gap': slide(<>Ghi chú còn giải thích được một chỗ lạ ở bài 2.6. Chỉ tính từ chữ thì "Window" được 1.4 điểm, chạy thật lại được 6.7. Vậy 6.7 điểm này <B>gồm những phần nào</B>?</>, <GapFig />),
  'hc-split': slide(<>Tách 6.7 điểm ra từng phần thì ghi chú góp 3.8 điểm, <B>hơn một nửa</B>. Riêng 4.11 góp 1.6, còn 2.2 đến từ bốn head khác cũng ghi chú như nó.</>, <GapFig split />),
  'hc-heads': slide(<>Vậy GPT-2 có năm head ghi chú và năm induction head. Trong nhóm ghi chú, <B>chỉ 4.11</B> nhìn gần hết vào chữ đứng trước, bốn head kia còn nhìn chỗ khác.</>, <HeadsNetFig />),
  'hc-next': slide(<>Ở mô hình tí hon, có induction head thì đúng 0.92, không có thì 0.15. Với mô hình lớn đọc văn bản thật, nó còn <B>quan trọng như vậy</B> không?</>, <BiggerFig />),
  'hc-sources': slide(<>Các số do khóa học đo trên GPT-2 small và trên mô hình tí hon của lab 3.5. Tên <B>ba cách ghép</B> lấy từ nguồn sau.</>, <Sources items={[
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits'],
  ]} />),
};
