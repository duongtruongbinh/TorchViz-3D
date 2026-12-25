// Lesson 1.5.13: classic text preprocessing and why Transformers mostly skip it
import { B, Box, Chain, Compare, DEEP_BLUE, Down, Fig, Grid, MUTED, slide, T, Tokens, TONES, type ToneName } from './kit';

const RED = TONES.red.text;

function Pipeline() {
  return (
    <Fig h={330} label="Các bước tiền xử lý văn bản truyền thống">
      <Chain x={90} y={8} w={300} h={42} gap={24} items={[['Câu gốc', 'plain'], ['Tách từ, viết thường', 'sky'], ['Bỏ stopword', 'orange'], ['Đưa từ về gốc', 'violet'], ['Đếm số lần xuất hiện', 'green']]} />
      {[
        ['The students were studying', ''],
        ['the · students · were · studying', ''],
        ['students · studying', ''],
        ['student · studi', ''],
        ['student 1, studi 1', ''],
      ].map(([t], i) => <T key={i} x={440} y={35 + i * 66} anchor="start" size={16} weight={600} color={i === 4 ? TONES.green.text : '#334155'}>{t}</T>)}
    </Fig>
  );
}


function PairsDown({ rows, inTone = 'sky', outTone }: { rows: ReadonlyArray<readonly [string, string]>; inTone?: ToneName; outTone: ToneName }) {
  return (
    <Fig h={164} label="Từ gốc ở hàng trên, dạng đưa về ở hàng dưới">
      {rows.map(([a, b], i) => {
        const cx = 450 + (i - (rows.length - 1) / 2) * 200;
        return (
          <g key={a}>
            <Box x={cx - 80} y={10} w={160} h={44} t={a} tone={inTone} size={17} />
            <Down x={cx} y1={58} y2={98} />
            <Box x={cx - 80} y={102} w={160} h={48} t={b} tone={outTone} strong size={18} />
          </g>
        );
      })}
    </Fig>
  );
}

function StemVsLemma() {
  const words = ['studies', 'studying', 'better', 'was'];
  const stem = ['studi', 'studi', 'better', 'wa'];
  const lemma = ['study', 'study', 'good', 'be'];
  return (
    <Fig h={210} label="So sánh stemming và lemmatization trên cùng bốn từ">
      <Grid x={230} y={44} rows={2} cols={4} cw={146} ch={56} gap={10} size={17} colLabels={words} rowLabels={['Stemming', 'Lemmatization']}
        cell={(i, j) => (i === 0 ? { t: stem[j], fill: TONES.violet.fill, color: TONES.violet.text } : { t: lemma[j], fill: TONES.green.fill, color: TONES.green.text })} />
      <T x={536} y={196} size={14.5} weight={600} color={MUTED}>hàng trên theo thuật toán Porter, hàng dưới theo từ điển</T>
    </Fig>
  );
}

function Stopwords({ bad }: { bad?: boolean }) {
  const items = bad ? ['Phim', 'này', 'không', 'hay'] : ['the', 'student', 'is', 'in', 'the', 'library'];
  const drop = bad ? [1, 2] : [0, 2, 3, 4];
  const w = 112;
  const x0 = 450 - (items.length * (w + 14) - 14) / 2;
  const kept = items.filter((_, i) => !drop.includes(i));
  return (
    <Fig h={bad ? 226 : 174} label="Bỏ các từ xuất hiện quá thường xuyên">
      <Tokens x={x0} y={12} items={items} w={w} gap={14} h={42} size={16} tones={items.map((_, i) => (bad && i === 2 ? 'red' : drop.includes(i) ? 'gray' : 'sky'))} op={(i) => (drop.includes(i) && !(bad && i === 2) ? 0.45 : 1)} />
      {drop.map((i) => <path key={i} d={`M ${x0 + i * (w + 14) + 14} 33 H ${x0 + i * (w + 14) + w - 14}`} stroke={bad && i === 2 ? RED : '#64748B'} strokeWidth="2.4" />)}
      <Down x={450} y1={62} y2={104} />
      <Tokens x={450 - (kept.length * (w + 14) - 14) / 2} y={110} items={kept} w={w} gap={14} h={42} size={16} tone="sky" />
      {bad && <T x={450} y={196} size={16} weight={800} color={RED}>câu chê thành câu khen</T>}
    </Fig>
  );
}

function BagOfWords({ merged }: { merged: boolean }) {
  const cols = merged ? ['student'] : ['student', 'students', 'student’s'];
  const v = merged ? [[1], [1], [1]] : [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  const x = merged ? 620 : 170;
  return (
    <g>
      <T x={x + (cols.length * 108 - 8) / 2} y={22} size={16} weight={800} color={DEEP_BLUE}>{merged ? 'Sau khi đưa về gốc' : 'Trước'}</T>
      <Grid x={x} y={70} rows={3} cols={cols.length} cw={100} ch={42} gap={8} colLabels={cols} rowLabels={['câu 1', 'câu 2', 'câu 3']}
        cell={(i, j) => ({ t: v[i][j], fill: v[i][j] ? TONES.blue.fill : '#F8FAFC', color: v[i][j] ? DEEP_BLUE : '#CBD5E1' })} />
    </g>
  );
}

function SubwordKeeps() {
  return (
    <Fig h={250} label="Tokenizer theo mảnh từ giữ cả gốc và đuôi, Self-Attention kết hợp chúng">
      <Tokens x={171} y={10} items={['The', 'students', 'were', 'studying']} w={132} gap={10} h={42} size={16} />
      {[237, 379, 521, 663].map((x) => <Down key={x} x={x} y1={56} y2={86} />)}
      <Tokens x={171} y={90} items={['The', 'student', '##s', 'were', 'study', '##ing']} w={86} gap={8} h={42} tones={['sky', 'green', 'orange', 'sky', 'green', 'orange']} />
      <Down x={450} y1={138} y2={168} />
      <Box x={171} y={172} w={556} h={50} t="Self-Attention kết hợp gốc, đuôi và ngữ cảnh" tone="blue" size={16} />
    </Fig>
  );
}

export const PREPROCESSING_SLIDES = {
  'pp-pipeline': slide(<>Trước Transformer, văn bản thường đi qua nhiều bước <B>làm sạch</B> trước khi vào mô hình.</>, <Pipeline />),
  'pp-stem': slide(<><B>Stemming</B> cắt đuôi từ theo luật. Kết quả có thể không phải một từ có thật, như "studi".</>, <PairsDown rows={[['studies', 'studi'], ['studying', 'studi'], ['connected', 'connect'], ['connection', 'connect']]} outTone="violet" />),
  'pp-lemma': slide(<><B>Lemmatization</B> tra từ điển để đưa từ về <B>dạng gốc có thật</B>.</>, <PairsDown rows={[['studies', 'study'], ['better', 'good'], ['was', 'be'], ['mice', 'mouse']]} outTone="green" />),
  'pp-compare': slide(<>Stemming nhanh nhưng thô. Lemmatization đúng hơn, nhưng cần <B>từ điển và loại từ</B>.</>, <StemVsLemma />),
  'pp-stop': slide(<><B>Stopword</B> là các từ xuất hiện khắp nơi như "the", "is". Chúng thường bị bỏ để giảm dữ liệu.</>, <Stopwords />),
  'pp-why': slide(<>Các mô hình cũ đếm từ, mỗi dạng từ là một cột riêng. Đưa về gốc giúp <B>gộp các cột</B> cùng nghĩa.</>, (
    <Fig h={226} label="Ba cột student, students và student's gộp thành một cột"><BagOfWords merged={false} /><BagOfWords merged /></Fig>
  )),
  'pp-harm': slide(<>Nhưng làm sạch cũng <B>xóa thông tin</B>. Nếu danh sách stopword có "không", nghĩa của câu bị đảo ngược.</>, <Stopwords bad />),
  'pp-modern': slide(<>Transformer thường bỏ qua các bước này. Tokenizer giữ lại <B>cả gốc lẫn đuôi</B>, còn Self-Attention tự học cách dùng chúng.</>, <SubwordKeeps />),
  'pp-when': slide(<>Các bước cũ vẫn có ích khi mô hình <B>chỉ đếm từ</B>.</>, (
    <Compare cols={[
      { t: 'Vẫn nên làm sạch', tone: 'orange', rows: [['Bài toán', 'Tìm kiếm theo từ khóa, phân loại bằng TF-IDF (đếm từ có trọng số)'], ['Lý do', 'Mỗi dạng từ là một đặc trưng riêng']] },
      { t: 'Giữ nguyên câu', tone: 'blue', rows: [['Bài toán', 'BERT, GPT và các mô hình Transformer khác'], ['Lý do', 'Đuôi từ, từ nối và thứ tự đều mang nghĩa']] },
    ]} />
  )),
};
