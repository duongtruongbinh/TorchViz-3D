// Lesson 3.1: how an induction head works, on one anchor figure (NoteRow).
// Every number was measured on GPT-2 small, or on the small models of lab 3.5.
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Fig, MUTED, slide, Sources, T, TONES, type ToneName } from '../llm-ai-engineering/transformer/kit';
import { CHAIN, colX, Levels, LookArc, ModelsFig, NoteRow, OLIVER, QueryLines, RoleName, ValueLine, WriteArrow } from './NoteRow';
import { Note } from './shared';

const ALL = [1, 2, 3, 4, 5, 6] as const;
const UNKNOWN = { t: '??' } as const;
const TABLE = { t: 'table', p: '69.1%' } as const;

const AskFig = () => (
  <Fig h={250} label="Phần cuối của câu Oliver. Head 7.10 đọc Oliver cuối và nhìn Window với mức 0.80. Chưa biết ở Window có gì để head tìm thấy">
    <NoteRow words={OLIVER} prompt={{ 2: 'green', 7: 'gray' }} />
    <LookArc from={7} to={2} top={36} label="head 7.10 nhìn 0.80" />
    <Box x={colX(2) - 42} y={166} w={84} h={38} rx={9} t="??" tone="blue" dash size={18} />
    <T x={colX(2) + 56} y={191} anchor="start" size={16} color={DEEP_BLUE}>có gì ở đây để head tìm thấy</T>
    <Note y={240}>Đây là nửa sau của prompt quen thuộc. Nửa đầu còn một "Window" nữa, nhận 0.16</Note>
  </Fig>
);

const PatternFig = () => {
  const row = (y: number, h: number, size: number, a: string, b: string, p?: string) => (
    <g>
      {([[140, a, 'gray'], [270, b, 'blue'], [490, a, 'gray'], [700, b, 'blue']] as ReadonlyArray<readonly [number, string, ToneName]>).map(([x, t, tone]) => <Box key={x} x={x} y={y} w={120} h={h} t={t} tone={tone} strong={x === 700} size={size} />)}
      <T x={440} y={y + h / 2 + 4} size={22} color={MUTED}>…</T>
      <Arrow pts={[[618, y + h / 2], [692, y + h / 2]]} color={DEEP_BLUE} width={3} />
      {p && <T x={834} y={y + h / 2 + 6} anchor="start" size={17} weight={800} color={DEEP_BLUE}>{p}</T>}
    </g>
  );
  return (
    <Fig h={290} label="Mẫu A B, rồi gặp lại A thì đoán B. Oliver Window, gặp lại Oliver thì đoán Window 48.5%. phone table, gặp lại phone thì đoán table 69.1%">
      {([[140, 250, 'đã thấy'], [490, 120, 'gặp lại'], [700, 120, 'đoán tiếp']] as const).map(([x, w, t]) => (
        <g key={t}>
          <T x={x + w / 2} y={16} size={15} color={MUTED}>{t}</T>
          <path d={`M ${x} 34 V 26 H ${x + w} V 34`} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
        </g>
      ))}
      {row(44, 60, 26, 'A', 'B')}
      {row(132, 46, 18, 'Oliver', 'Window', '48.5%')}
      {row(196, 46, 18, 'phone', 'table', '69.1%')}
      <Note y={276}>Hai dòng dưới là prompt thật, phần trăm là xác suất GPT-2 dành cho chữ đó</Note>
    </Fig>
  );
};

/** Attention of head 7.10 on the six words, for four different last words. */
const LAST_WORDS = [
  ['river', [0.24, 0.59, 0.01, 0, 0, 0], 1, 'green', '38.5%'],
  ['green', [0.41, 0, 0.58, 0, 0, 0], 2, 'phone', '15.3%'],
  ['phone', [0.32, 0.01, 0.01, 0.64, 0.01, 0], 3, 'table', '69.1%'],
  ['chair', [0.75, 0, 0, 0, 0.23, 0.01], -1, 'seven', '8.2%'],
] as const;

const SwapFig = () => (
  <Fig h={296} label="Chữ cuối river thì head nhìn green 0.59, green thì nhìn phone 0.58, phone thì nhìn table 0.64. Chữ cuối chair thì head dồn 0.75 về chữ đầu câu và GPT-2 đoán seven 8.2%">
    <T x={66} y={33} size={15} color={MUTED}>chữ cuối</T>
    <T x={colX(6) + 48} y={33} size={15} color={MUTED}>GPT-2 đoán</T>
    {CHAIN.slice(0, 6).map((t, i) => <Box key={t} x={colX(i) - 42} y={8} w={84} h={38} rx={10} t={t} size={17} />)}
    {LAST_WORDS.map(([w, v, hit, guess, p], r) => {
      const y = 60 + r * 50 + (r === 3 ? 12 : 0);
      return (
        <g key={w}>
          <Box x={24} y={y} w={84} h={40} rx={10} t={w} tone="gray" size={17} />
          {v.map((a, i) => <Box key={i} x={colX(i) - 42} y={y} w={84} h={40} rx={8} t={a.toFixed(2)} tone={i === hit ? 'green' : 'plain'} strong={i === hit} op={i === hit ? 1 : a > 0.1 ? 0.85 : 0.4} size={i === hit ? 18 : 15} />)}
          <T x={colX(6) - 30} y={y + 26} anchor="start" size={17} weight={hit < 0 ? 500 : 800} color={hit < 0 ? MUTED : DEEP_BLUE}>{guess}</T>
          <T x={colX(6) + 116} y={y + 26} anchor="end" size={17} weight={hit < 0 ? 500 : 800} color={hit < 0 ? MUTED : DEEP_BLUE}>{p}</T>
        </g>
      );
    })}
    <Note y={288}>Mỗi hàng là mức chú ý của head 7.10. Không tìm được gì thì head dồn về chữ đầu câu. Vì sao "seven" vẫn được 0.23 thì chờ bài 3.3</Note>
  </Fig>
);

const FilledFig = () => (
  <Fig h={312} label="Head 4.11 đọc Window, nhìn Oliver 1.00 và ghi chú đứng sau Oliver. Head 7.10 đọc Oliver cuối, tìm ghi chú đó và nhìn Window 0.80">
    <NoteRow words={OLIVER} first="." written={[1, 2, 3, 4, 5, 6, 7]} prompt={{ 2: 'green', 7: 'gray' }} self={{ 7: 'amber' }} note={{ 2: 'blue' }} />
    <LookArc from={7} to={2} top={30} label="head 7.10 nhìn 0.80" />
    <WriteArrow i={2} width={4} />
    <T x={colX(1) + 4} y={232} size={15} weight={800} color={TONES.green.text}>4.11 ghi</T>
    <Note y={306}>Ghi chú này suy ra từ chỗ hai head nhìn. Bài 3.2 sẽ đọc thử nó</Note>
  </Fig>
);

const TwoLayersFig = () => (
  <Fig h={322} label="Lớp trước, Previous Token Head ghi chú đứng sau phone vào table. Lớp sau, induction head dùng query phone để tìm ghi chú đó rồi mang table về. Cả hai gọi là induction circuit">
    {([[8, 'lớp trước', 'Previous Token Head', 'như head 4.11'], [186, 'lớp sau', 'Induction head', 'như head 7.10']] as const).map(([y, layer, name, eg]) => (
      <g key={layer}>
        <rect x={16} y={y} width={724} height={126} rx={16} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.6} />
        <T x={36} y={y + 34} anchor="start" size={15} color={MUTED}>{layer}</T>
        <T x={36} y={y + 66} anchor="start" size={19} weight={800} color={TONES.green.text}>{name}</T>
        <T x={36} y={y + 92} anchor="start" size={15} weight={500} color={MUTED}>{eg}</T>
      </g>
    ))}
    <Box x={300} y={22} w={90} h={40} t="phone" tone="gray" size={17} />
    <Box x={424} y={22} w={90} h={40} t="table" size={17} />
    <Arrow pts={[[345, 66], [345, 101], [388, 101]]} color={TONES.green.stroke} width={3.4} />
    <Box x={394} y={82} w={150} h={38} t="đứng sau phone" tone="blue" size={15.5} />
    <T x={560} y={106} anchor="start" size={16} color={TONES.green.text}>ghi chú</T>
    <Arrow pts={[[469, 124], [469, 198]]} color={DEEP_BLUE} width={4} />
    <T x={484} y={166} anchor="start" size={15} color={DEEP_BLUE}>ghi xong thì lớp sau mới đọc được</T>
    <Box x={394} y={202} w={150} h={38} t="đứng sau phone" tone="pink" size={15.5} />
    <Box x={606} y={202} w={112} h={38} t="phone" tone="amber" size={17} />
    <Arrow pts={[[602, 221], [550, 221]]} color={TONES.amber.stroke} width={3.4} />
    <Box x={424} y={258} w={90} h={40} t="table" tone="teal" size={17} />
    <T x={530} y={284} anchor="start" size={16} color={TONES.teal.text}>value, mang về</T>
    <Arrow pts={[[469, 242], [469, 256]]} color={TONES.teal.stroke} width={3} />
    <T x={384} y={226} anchor="end" size={16} color={TONES.pink.text}>key</T>
    <T x={576} y={212} size={15} color={TONES.amber.text}>query</T>
    <path d="M 750 14 H 766 V 308 H 750" fill="none" stroke="#94A3B8" strokeWidth={2.2} />
    <T x={828} y={156} size={18} weight={800} color={DARK_INK}>induction</T>
    <T x={828} y={180} size={18} weight={800} color={DARK_INK}>circuit</T>
  </Fig>
);

const Models = ({ rows, known, focus, note }: { rows: number; known: number; focus?: number; note?: string }) => (
  <Fig h={318} label={`Bốn mô hình tí hon. ${['2 lớp 0.92', '1 lớp 0.15', '1 lớp có sẵn ghi chú 0.88', '2 lớp bị cắt đường vào key 0.09'].slice(0, known).join(', ') || 'Chưa có kết quả'}`}>
    <ModelsFig rows={rows} known={known} focus={focus} />
    {note && <Note y={312}>{note}</Note>}
  </Fig>
);

export const INDUCTION_SLIDES = {
  'ih-ask': slide(<>Đọc "Oliver" cuối, head 7.10 nhìn đúng "Window", chữ từng đứng sau "Oliver". Chương 2 còn để lại câu hỏi <B>nhờ đâu nó biết</B> phải nhìn vào đó.</>, <AskFig />),
  'ih-job': slide(<>Những head như 7.10 gọi là <B>induction head</B>. Việc của chúng là đoán tiếp một mẫu đã gặp. Từng thấy A rồi tới B, nên khi gặp lại A thì đoán B.</>, <PatternFig />),
  'ih-chain': slide(<>Thử với sáu chữ ghép bừa, để nghĩa của từ không giúp được gì. Gặp lại "phone", GPT‑2 vẫn đoán <B>"table" 69.1%</B>, và head 7.10 vẫn nhìn vào "table".</>, (
    <Fig h={250} label="Prompt river green phone table seven moon phone. Head 7.10 đọc phone cuối và nhìn table 0.64. GPT-2 đoán table 69.1%">
      <NoteRow prompt={{ 3: 'green', 6: 'gray' }} next={TABLE} />
      <LookArc from={6} to={3} top={36} label="head 7.10 nhìn 0.64" />
      <Box x={colX(3) - 42} y={166} w={84} h={38} rx={9} t="??" tone="blue" dash size={18} />
      <T x={colX(3) + 56} y={191} anchor="start" size={16} color={DEEP_BLUE}>có gì ở đây để head tìm thấy</T>
      <Note y={240}>Đo trên GPT-2 small</Note>
    </Fig>
  )),
  'ih-missing': slide(<>Muốn tìm chữ đứng sau "phone", head phải đọc được điều đó ở vector của "table". Nhưng lúc đầu, vector này <B>chưa ghi</B> chữ nào đứng trước nó.</>, (
    <Fig h={316} label="Dưới mỗi chữ có hai ô. Ô đây là đã có chữ. Ô đứng sau của mọi chữ còn chưa biết, trong đó có table">
      <NoteRow prompt={{ 3: 'blue', 6: 'gray' }} written={[]} note={{ 3: 'blue' }} next={UNKNOWN} />
      <Note y={310}>Mỗi cột là thông tin nằm trong vector của chữ đó, viết thành chữ cho dễ đọc</Note>
    </Fig>
  )),
  'ih-write': slide(<>Bước 1, ở lớp 4. Head 4.11 đứng tại "table", nhìn lùi một chữ và thấy "phone". Nó ghi thêm vào vector ở đó rằng <B>"table" đứng sau "phone"</B>.</>, (
    <Fig h={316} label="Head 4.11 đọc table, nhìn phone 1.00, rồi ghi phone vào ô đứng sau của table">
      <NoteRow prompt={{ 2: 'gray', 3: 'blue' }} written={[3]} note={{ 3: 'blue' }} next={UNKNOWN} />
      <LookArc from={3} to={2} top={56} label="head 4.11 nhìn 1.00" />
      <WriteArrow i={3} width={4} />
      <T x={colX(2) - 2} y={234} size={16} weight={800} color={TONES.green.text}>ghi</T>
      <Note y={310}>1.00 nghĩa là head dồn hết mức chú ý vào chữ này</Note>
    </Fig>
  )),
  'ih-write-all': slide(<>Head 4.11 làm y như vậy ở mọi chữ, nên chữ nào cũng mang một <B>ghi chú</B> về chữ đứng trước nó. Head làm việc này gọi là Previous Token Head.</>, (
    <Fig h={316} label="Mọi chữ đều có ghi chú. green đứng sau river, phone đứng sau green, table đứng sau phone, seven đứng sau table, moon đứng sau seven, phone cuối đứng sau moon">
      <NoteRow written={ALL} note={{ 1: 'sky', 2: 'sky', 3: 'blue', 4: 'sky', 5: 'sky', 6: 'sky' }} next={UNKNOWN} />
      {ALL.map((i) => <LookArc key={i} from={i} to={i - 1} top={72} width={2.6} />)}
      {ALL.map((i) => <WriteArrow key={i} i={i} width={2.4} />)}
      <T x={colX(3)} y={42} size={17} weight={800} color={TONES.green.text}>head 4.11 nhìn chữ đứng trước, 1.00 ở mọi chữ</T>
      <Note y={310}>Ghi chú trả lời câu hỏi "từ trước là gì"</Note>
    </Fig>
  )),
  'ih-query': slide(<>Bước 2, tới lớp 7. Head 7.10 đọc "phone" cuối, và <B>query</B> của nó hỏi chữ nào đứng sau "phone". Key của mỗi chữ trả lời bằng ghi chú của chữ đó.</>, (
    <Fig h={340} label="Query lấy từ phone cuối. Key của mỗi chữ là ghi chú đứng sau. Query so với từng key, mức chú ý chưa biết">
      <NoteRow prompt={{ 6: 'gray' }} written={ALL} self={{ 6: 'amber' }} note={{ 1: 'pink', 2: 'pink', 3: 'pink', 4: 'pink', 5: 'pink', 6: 'pink' }} next={UNKNOWN} />
      <QueryLines from={6} />
      <RoleName row="self" tone="amber">query</RoleName>
      <RoleName row="note" tone="pink">key</RoleName>
      <Levels v={CHAIN.map(() => '??')} />
    </Fig>
  )),
  'ih-match': slide(<>Chỉ ghi chú của "table" khớp với query, vì chỉ "table" đứng sau "phone". Head 7.10 dành cho nó <B>0.64 mức chú ý</B>, nhiều nhất trong cả prompt.</>, (
    <Fig h={362} label="Query phone khớp với ghi chú phone ở cột table. Mức chú ý là 0.32 ở chữ đầu câu, 0.64 ở table, các cột khác gần 0">
      <NoteRow prompt={{ 3: 'green', 6: 'gray' }} written={ALL} self={{ 6: 'amber' }} note={{ 1: 'pink', 2: 'pink', 3: 'pink', 4: 'pink', 5: 'pink', 6: 'pink' }} next={UNKNOWN} />
      <LookArc from={6} to={3} top={36} label="head 7.10 nhìn 0.64" />
      <QueryLines from={6} hit={3} />
      <RoleName row="self" tone="amber">query</RoleName>
      <RoleName row="note" tone="pink">key</RoleName>
      <Levels v={['0.32', '0.01', '0.01', '0.64', '0.01', '0.00', '0.00']} hot={3} />
      <Note y={354}>0.32 ở "river" là phần head hay dồn về chữ đầu câu (bài 2.2)</Note>
    </Fig>
  )),
  'ih-value': slide(<>Bước 3. Tìm được chỗ rồi, head lấy <B>value</B> ở đó, tức là chính chữ "table", cộng vào vector của "phone" cuối. Nhờ vậy GPT-2 nghiêng về "table".</>, (
    <Fig h={316} label="Head 7.10 lấy value table ở cột table, cộng vào vector của phone cuối. GPT-2 đoán table 69.1%">
      <NoteRow prompt={{ 3: 'green', 6: 'gray' }} written={ALL} self={{ 3: 'teal' }} note={{ 3: 'pink' }} next={TABLE} />
      <LookArc from={6} to={3} top={36} label="head 7.10 nhìn 0.64" />
      <ValueLine from={3} to={6} t="+ table" />
      <Arrow pts={[[colX(6) + 44, 222], [colX(7), 222], [colX(7), 156]]} color={DEEP_BLUE} width={3.4} />
      <Note y={310}>Đo trên GPT-2 small. Các head khác cũng góp vào 69.1%</Note>
    </Fig>
  )),
  'ih-swap': slide(<>Đổi chữ cuối thì head 7.10 đổi chỗ nhìn theo đúng ghi chú. Riêng "chair" chưa từng xuất hiện, <B>không ghi chú nào</B> khớp hẳn, nên GPT-2 không đoán chắc.</>, <SwapFig />),
  'ih-window': slide(<>Giờ điền được chỗ ?? ở đầu bài. Head 4.11 đã ghi vào "Window" rằng nó <B>đứng sau "Oliver"</B>. Đọc "Oliver" cuối, head 7.10 tìm đúng ghi chú đó.</>, <FilledFig />),
  'ih-layers': slide(<>Các head cùng một lớp chạy cùng lúc, không đọc được thứ của nhau. Vì vậy phải có <B>hai lớp</B>, lớp trước ghi chú, lớp sau đi tìm. Hai head gộp lại gọi là induction circuit.</>, <TwoLayersFig />),
  'ih-one': slide(<>Để kiểm, ta train hai mô hình tí hon trên chuỗi token ngẫu nhiên lặp lại. Mô hình một lớp <B>không có ai ghi chú</B> trước, vậy nó đoán đúng bao nhiêu?</>, <Models rows={2} known={0} note="1.00 là đoán đúng mọi lần, đoán bừa thì được 0.02" />),
  'ih-given': slide(<>Hai lớp đúng 0.92, còn một lớp chỉ đúng 0.15. Giờ ta <B>đưa sẵn ghi chú</B> cho mô hình một lớp, không cần head nào ghi. Bạn đoán nó đúng bao nhiêu?</>, <Models rows={3} known={2} focus={2} note="Cách đưa sẵn là trộn key của token đứng trước vào key của mỗi token" />),
  'ih-cut': slide(<>Đúng như vậy, một lớp lên tới 0.88. Lần này ta giữ đủ hai lớp nhưng <B>không cho key đọc</B> ghi chú. Ghi chú vẫn còn đó, vậy mô hình đúng bao nhiêu?</>, <Models rows={4} known={3} focus={3} note="0.15 vẫn hơn đoán bừa, một phần vì mô hình chỉ đoán những token có trong chuỗi" />),
  'ih-four': slide(<>Chỉ còn 0.09, vì head đi tìm mà không đọc được ghi chú nào. Có ghi chú và <B>key đọc được</B> nó thì mô hình làm được, thiếu một trong hai thì hỏng.</>, <Models rows={4} known={4} note="Lab 3.5 tự train các mô hình này. Bài sau cắt thử hai đường còn lại, query và value" />),
  'ih-sources': slide(<>Các số trên GPT-2 small và trên mô hình tí hon do khóa học đo. Mạch hai bước và tên gọi induction head lấy từ <B>hai nguồn</B> sau.</>, <Sources items={[
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits'],
    ['Olsson và cộng sự, 2022', 'In-context Learning and Induction Heads'],
  ]} />),
};
