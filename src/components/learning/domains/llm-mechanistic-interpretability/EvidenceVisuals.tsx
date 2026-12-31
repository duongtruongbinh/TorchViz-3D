// Lesson 3.3: how much induction heads matter, first in small models, then in large ones.
// Numbers come from Olsson et al. (2022), from lab 3.5, or were measured on GPT-2 small. Figures drawn by hand say so.
import { Arrow, B, Bars, Box, DEEP_BLUE, Fig, MUTED, slide, Sources, T, TONES } from '../llm-ai-engineering/transformer/kit';
import { colX } from './NoteRow';
import { Known, Note } from './shared';

/** Steps and accuracy printed by lab 3.5 for the two-layer model. */
const TINY = [[0, 0.02], [100, 0.05], [200, 0.1], [250, 0.73], [300, 0.82], [600, 0.91], [1000, 0.92]] as const;

const SuddenFig = () => {
  const px = (s: number) => 66 + s * 0.36;
  const py = (v: number) => 226 - v * 180;
  return (
    <Fig h={272} label="Mô hình tí hon đúng 0.10 ở bước 200 và 0.73 ở bước 250. Mô hình lớn chưa biết">
      <T x={246} y={18} size={17}>mô hình tí hon, 2 lớp</T>
      <rect x={px(200)} y={34} width={px(250) - px(200)} height={192} fill={TONES.gray.fill} />
      <path d={`M 66 34 V 226 H ${px(1020)}`} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
      {[0, 0.5, 1].map((v) => <T key={v} x={56} y={py(v) + 5} anchor="end" weight={600} color={MUTED}>{v}</T>)}
      {[0, 500, 1000].map((v) => <T key={v} x={px(v)} y={246} weight={600} color={MUTED}>{v}</T>)}
      <path d={TINY.map(([s, v], i) => `${i ? 'L' : 'M'} ${px(s)} ${py(v)}`).join(' ')} fill="none" stroke={DEEP_BLUE} strokeWidth={4} strokeLinejoin="round" />
      {([[200, 0.1, 'bước 200, đúng 0.10'], [250, 0.73, 'bước 250, đúng 0.73']] as const).map(([s, v, t]) => (
        <g key={s}>
          <circle cx={px(s)} cy={py(v)} r={7} fill={DEEP_BLUE} />
          <T x={px(s) + 34} y={py(v) + 8} anchor="start" size={16} color={DEEP_BLUE}>{t}</T>
        </g>
      ))}
      <Note x={246} y={267}>số bước train, đo ở lab 3.5</Note>
      <T x={694} y={18} size={17}>mô hình lớn</T>
      <path d="M 510 34 V 226 H 878" fill="none" stroke="#94A3B8" strokeWidth={1.8} strokeDasharray="6 5" />
      <Box x={650} y={96} w={88} h={56} t="??" dash size={24} />
    </Fig>
  );
};

const MeasureFig = () => (
  <Fig h={262} label="Loss ở token thứ 50 cao, loss ở token thứ 500 thấp hơn. Hiệu của hai loss là phần giảm được nhờ đã đọc nhiều hơn">
    <rect x={30} y={200} width={840} height={30} rx={10} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.6} />
    <T x={52} y={220} anchor="start" size={15} weight={500} color={MUTED}>văn bản, đọc từ trái sang phải</T>
    {([[330, 150, 'token thứ 50'], [660, 88, 'token thứ 500']] as const).map(([x, h, t]) => (
      <g key={t}>
        <rect x={x - 42} y={194 - h} width={84} height={h} rx={8} fill={TONES.gray.stroke} opacity={0.55} />
        <T x={x} y={194 - h / 2 + 6} size={18} weight={800}>loss</T>
        <rect x={x - 5} y={200} width={10} height={30} fill={DEEP_BLUE} />
        <T x={x} y={250} size={15}>{t}</T>
      </g>
    ))}
    <path d="M 378 44 H 716" fill="none" stroke="#94A3B8" strokeWidth={1.8} strokeDasharray="5 5" />
    <Arrow pts={[[660, 46], [660, 102]]} color={DEEP_BLUE} width={4} />
    <T x={676} y={76} anchor="start" size={16} color={DEEP_BLUE}>giảm được nhờ đã</T>
    <T x={676} y={97} anchor="start" size={16} color={DEEP_BLUE}>đọc nhiều hơn</T>
    <T x={330} y={30} size={14} weight={500} color={MUTED}>cao là đoán khó</T>
  </Fig>
);

const CX = (b: number) => 110 + b * 68;
const CY = (v: number) => 204 - v * 340;

const JumpFig = ({ one }: { one?: boolean }) => (
  <Fig h={268} label={one ? 'Đường của mô hình một lớp gần như nằm ngang, đường của mô hình từ hai lớp tăng nhanh giữa 2.5 và 5 tỉ token' : 'Hiệu của hai loss dưới 0.15 trước 2.5 tỉ token, tăng nhanh tới khoảng 0.4 trong đoạn 2.5 đến 5 tỉ token rồi giữ nguyên'}>
    <rect x={CX(2.5)} y={26} width={CX(5) - CX(2.5)} height={178} fill={TONES.gray.fill} />
    {!one && <T x={CX(3.75)} y={18} size={15}>induction head hình thành</T>}
    <path d={`M 110 20 V 204 H ${CX(10.6)}`} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
    {[0, 0.2, 0.4].map((v) => <T key={v} x={98} y={CY(v) + 5} anchor="end" weight={600} color={MUTED}>{v}</T>)}
    {[2.5, 5, 10].map((v) => <T key={v} x={CX(v)} y={226} weight={600} color={MUTED}>{`${v} tỉ`}</T>)}
    <T x={CX(7.5)} y={226} size={14} weight={500} color={MUTED}>số token đã train</T>
    <path d={`M ${CX(0.2)} ${CY(0.04)} C ${CX(1.4)} ${CY(0.1)} ${CX(2.4)} ${CY(0.1)} ${CX(2.9)} ${CY(0.14)} C ${CX(3.5)} ${CY(0.2)} ${CX(3.7)} ${CY(0.4)} ${CX(5)} ${CY(0.4)} H ${CX(10.4)}`} fill="none" stroke={one ? '#94A3B8' : TONES.blue.stroke} strokeWidth={4} />
    <T x={CX(8)} y={CY(0.4) - 12} size={16} color={one ? MUTED : DEEP_BLUE}>{one ? 'mô hình từ 2 lớp' : 'khoảng 0.4'}</T>
    {one && <path d={`M ${CX(0.2)} ${CY(0.03)} C ${CX(2)} ${CY(0.08)} ${CX(4)} ${CY(0.1)} ${CX(10.4)} ${CY(0.11)}`} fill="none" stroke={TONES.blue.stroke} strokeWidth={4} />}
    {one && <T x={CX(8)} y={CY(0.11) - 12} size={16} color={DEEP_BLUE}>mô hình 1 lớp</T>}
    <Note y={260}>{one ? 'Trục dọc là mức giảm của loss. Bài báo đo thấy như vậy, đường ở đây vẽ phác lại' : 'Trục dọc là mức giảm của loss. Đường vẽ phác, các mốc lấy từ Olsson và cộng sự, 2022'}</Note>
  </Fig>
);

/** Two readings of the same timing. `on` lights one of them, with what it predicts for the next test. */
const CauseFig = ({ on }: { on: 0 | 1 }) => (
  <Fig h={262} label="Hai cách hiểu. Induction head tạo ra đoạn nhảy, hoặc một thay đổi khác làm cả hai cùng tăng">
    <g opacity={on === 1 ? 0.3 : 1}>
      <T x={220} y={18} size={16}>cách hiểu thứ nhất</T>
      <Box x={14} y={86} w={160} h={52} t="induction head" tone={on === 0 ? 'blue' : 'plain'} size={16.5} />
      <Arrow pts={[[180, 112], [252, 112]]} width={3.4} color={on === 0 ? DEEP_BLUE : undefined} />
      <Box x={258} y={86} w={172} h={52} t="đoạn nhảy" tone="plain" size={16} />
    </g>
    <path d="M 450 20 V 176" stroke="#CBD5E1" strokeWidth={1.6} />
    <g opacity={on === 0 ? 0.3 : 1}>
      <T x={680} y={18} size={16}>cách hiểu thứ hai</T>
      <Box x={590} y={38} w={180} h={48} t="một thay đổi khác" tone={on === 1 ? 'blue' : 'plain'} size={16.5} />
      <Arrow pts={[[640, 92], [572, 128]]} width={3} color={on === 1 ? DEEP_BLUE : undefined} />
      <Arrow pts={[[720, 92], [788, 128]]} width={3} color={on === 1 ? DEEP_BLUE : undefined} />
      <Box x={476} y={132} w={180} h={48} t="induction head" tone="plain" size={16.5} />
      <Box x={704} y={132} w={180} h={48} t="đoạn nhảy" tone="plain" size={16} />
    </g>
    <Arrow pts={[[on ? 680 : 220, 186], [on ? 680 : 220, 208]]} />
    <Box x={on ? 490 : 30} y={212} w={380} h={44} t={on ? 'đưa sẵn ghi chú, 1 lớp vẫn không nhảy' : 'đưa sẵn ghi chú, 1 lớp cũng phải nhảy'} tone="blue" dash size={16.5} />
  </Fig>
);

/** One tested model on the left, what happened on the right. */
const PairRow = ({ y, left, right, on = false }: { y: number; left: readonly [string, string]; right: string; on?: boolean }) => (
  <g>
    <Box x={110} y={y} w={250} h={68} t={left[0]} sub={left[1]} tone="gray" size={18} />
    <Arrow pts={[[370, y + 34], [476, y + 34]]} color={on ? DEEP_BLUE : undefined} width={on ? 3.4 : undefined} />
    <Box x={490} y={y} w={300} h={68} t={right} tone={on ? 'blue' : 'plain'} dash={!on} size={18} />
  </g>
);

/** Attention of head 7.10 on "seven" when it reads "chair", for six choices of the word before "seven". */
const NEAR = [['chair', 0.56], ['seat', 0.28], ['table', 0.23], ['window', 0.05], ['cat', 0.04], ['apple', 0.01]] as const;

const NearFig = () => (
  <Fig h={330} label="Đọc chair, head 7.10 nhìn seven với mức 0.56 khi chữ trước seven là chair, 0.28 khi là seat, 0.23 khi là table, 0.05 window, 0.04 cat, 0.01 apple">
    {['river', 'green', 'phone', '??', 'seven', 'moon', 'chair'].map((t, i) => <Box key={i} x={colX(i) - 90} y={48} w={84} h={40} rx={10} t={t} tone={i === 3 ? 'blue' : i === 4 ? 'green' : i === 6 ? 'gray' : 'plain'} dash={i === 3} size={17} />)}
    <path d={`M ${colX(6) - 48} 46 C ${colX(6) - 48} 6 ${colX(4) - 48} 6 ${colX(4) - 48} 36`} fill="none" stroke={TONES.green.stroke} strokeWidth={3.6} />
    <Arrow pts={[[colX(4) - 48, 33], [colX(4) - 48, 46]]} color={TONES.green.stroke} width={3} />
    <T x={120} y={124} anchor="start" size={15} color={DEEP_BLUE}>chữ ở chỗ ??</T>
    <T x={330} y={124} anchor="start" size={15} color={TONES.green.text}>head 7.10 nhìn "seven" bao nhiêu</T>
    <Bars x={120} y={134} labelW={100} w={440} h={22} gap={7} full={0.6} best={[0, 1, 2]} tone="gray" bestTone="blue" items={NEAR} />
    <Note y={324}>Đo trên GPT-2 small, mới thử sáu chữ</Note>
  </Fig>
);

/** Two sentences on two rows. The head reads one word and looks at the word after its counterpart. */
const TranslateFig = () => {
  const xs = [250, 400, 550];
  return (
    <Fig h={262} label="Câu tiếng Anh The cat sleeps, câu tiếng Pháp Le chat. Head đọc chat, nhìn sleeps, từ đứng sau cat. Từ kế tiếp đúng là dort">
      {(['The', 'cat', 'sleeps'] as const).map((t, i) => <Box key={t} x={xs[i] - 58} y={24} w={116} h={46} t={t} tone={i === 2 ? 'blue' : 'plain'} size={18} />)}
      {(['Le', 'chat'] as const).map((t, i) => <Box key={t} x={xs[i] - 58} y={150} w={116} h={46} t={t} tone={i ? 'gray' : 'plain'} size={18} />)}
      <Box x={xs[2] - 58} y={150} w={116} h={46} t="dort" tone="plain" size={18} dash />
      <path d="M 400 146 V 76" stroke="#94A3B8" strokeWidth={2} strokeDasharray="5 5" />
      <T x={390} y={116} anchor="end" size={15} color={MUTED}>cùng nghĩa</T>
      <Arrow pts={[[438, 146], [530, 78]]} color={TONES.green.stroke} width={4} />
      <T x={502} y={122} anchor="start" size={16} color={TONES.green.text}>head nhìn</T>
      <T x={620} y={178} anchor="start" size={16}>từ cần đoán, nghĩa là "ngủ"</T>
      <Note y={254}>Câu chỉ để minh họa. Head thật được thử với tiếng Anh, Pháp và Đức</Note>
    </Fig>
  );
};

const PATTERN_ROWS: ReadonlyArray<readonly [string, string, string]> = [['July cat', '0', 'tháng, con vật'], ['May apple', '1', 'tháng, trái cây'], ['green dog', '2', 'màu, con vật'], ['red grape', '3', 'màu, trái cây']];

const LabelFig = () => (
  <Fig h={276} label="Prompt có bốn dòng mẫu với nhãn từ 0 tới 3. Dòng cuối là March horse, cùng loại tháng và con vật với dòng July cat, nên head nhìn vào nhãn 0">
    <T x={258} y={18} size={15} weight={500} color={MUTED}>dòng trong prompt</T>
    <T x={700} y={18} size={15} weight={500} color={MUTED}>loại, mô hình phải tự nhận ra</T>
    {PATTERN_ROWS.map(([t, n, kind], i) => (
      <g key={t}>
        <Box x={150} y={28 + i * 44} w={180} h={38} t={`${t}:`} tone="plain" size={17} />
        <Box x={338} y={28 + i * 44} w={54} h={38} t={n} tone={i ? 'plain' : 'blue'} size={18} />
        <T x={700} y={53 + i * 44} size={16} weight={i ? 500 : 800}>{kind}</T>
      </g>
    ))}
    <Box x={150} y={212} w={180} h={38} t="March horse:" tone="gray" size={17} />
    <T x={700} y={237} size={16}>tháng, con vật</T>
    <path d="M 334 231 C 470 231 470 47 408 47" fill="none" stroke={TONES.green.stroke} strokeWidth={3.6} />
    <Arrow pts={[[410, 47], [395, 47]]} color={TONES.green.stroke} width={3.2} />
    <T x={468} y={146} anchor="start" size={16} color={TONES.green.text}>head nhìn</T>
    <Note y={272}>Từ chỉ để minh họa. Olsson và cộng sự, 2022</Note>
  </Fig>
);

export const EVIDENCE_SLIDES = {
  'ie-sudden': slide(<>Mô hình tí hon không giỏi lên từ từ. Ở bước 200 nó mới đúng 0.10, tới bước 250 đã đúng 0.73. Mô hình lớn có <B>đoạn nhảy</B> như vậy không?</>, <SuddenFig />),
  'ie-measure': slide(<>Với văn bản thật, Olsson và cộng sự so loss, tức là mức đoán sai, ở token thứ 50 và thứ 500. Giảm càng nhiều, mô hình càng <B>tận dụng được</B> phần đã đọc.</>, <MeasureFig />),
  'ie-jump': slide(<>Mức giảm đó cũng nhảy, trong lúc mô hình train từ 2.5 đến 5 tỉ token, rồi gần như đứng yên. Induction head <B>hình thành đúng lúc</B> đó.</>, <JumpFig />),
  'ie-one-layer': slide(<>Theo bài 3.1, mô hình một lớp không có ai ghi chú trước nên không có induction head. Đường của nó quả thật <B>không có đoạn nhảy</B>.</>, <JumpFig one />),
  'ie-cause-direct': slide(<>Vậy có thể induction head <B>tạo ra</B> đoạn nhảy. Nếu đúng, đưa sẵn ghi chú cho mô hình một lớp thì đường của nó cũng phải nhảy.</>, <CauseFig on={0} />),
  'ie-cause-other': slide(<>Cũng có thể <B>một thay đổi khác</B> lúc train làm induction head và đoạn nhảy cùng xuất hiện. Nếu đúng, chỉ đưa sẵn ghi chú thì mô hình một lớp vẫn không nhảy.</>, <CauseFig on={1} />),
  'ie-ready': slide(<>Họ đưa sẵn ghi chú cho mô hình một lớp, giống phép thử 0.88 ở bài 3.1. Lần này đường của nó <B>cũng nhảy</B>, khớp với cách hiểu thứ nhất.</>, (
    <Fig h={206} label="Mô hình một lớp với key bình thường không có đoạn nhảy. Đưa sẵn ghi chú thì có">
      <PairRow y={10} left={['1 lớp', 'không ai ghi chú']} right="không có đoạn nhảy" />
      <PairRow y={98} left={['1 lớp', 'đưa sẵn ghi chú']} right="có đoạn nhảy" on />
      <Note y={196}>Olsson và cộng sự, 2022. Bài báo gọi cách trộn này là smeared key</Note>
    </Fig>
  )),
  'ie-ablate': slide(<>Khả năng tận dụng phần đã đọc chính là in-context learning. Họ tắt thử từng head, và ở mô hình nhỏ chỉ có attention, <B>gần như toàn bộ</B> đến từ induction head.</>, (
    <Fig h={286} label="Mô hình nhỏ chỉ có attention, gần như toàn bộ in-context learning đến từ induction head. Mô hình nhỏ có MLP, kết quả chỉ mới gợi ý. Mô hình lớn chưa thử tắt">
      <T x={640} y={14} size={15} weight={500} color={MUTED}>in-context learning đến từ induction head</T>
      <PairRow y={26} left={['mô hình nhỏ', 'chỉ có attention']} right="gần như toàn bộ" on />
      <PairRow y={112} left={['mô hình nhỏ', 'có thêm MLP']} right="có dấu hiệu, chưa chắc" />
      <PairRow y={198} left={['mô hình lớn', 'có thêm MLP']} right="chưa thử tắt" />
    </Fig>
  )),
  'ie-near': slide(<>Induction head còn làm hơn việc chép. Đọc "chair", head 7.10 vẫn nhìn "seven" khi chữ trước đó là "seat" hay "table". Có vẻ nó khớp cả <B>chữ gần nghĩa</B>.</>, <NearFig />),
  'ie-translate': slide(<>Ở một mô hình 40 lớp, có induction head khớp cả giữa hai ngôn ngữ. Đọc "chat" tiếng Pháp, nó nhìn chữ đứng sau <B>từ cùng nghĩa</B> trong câu tiếng Anh.</>, <TranslateFig />),
  'ie-pattern': slide(<>Một head khác trong mô hình đó tìm dòng <B>cùng loại</B> với dòng đang đọc, rồi nhìn vào đáp án của dòng ấy. Prompt "Italy: Rome" ở bài 2.1 cũng có dạng này.</>, <LabelFig />),
  'ie-known': slide(<>Vậy induction head rất quan trọng ở <B>mô hình nhỏ</B> chỉ có attention. Ở mô hình lớn, ta mới biết nó có mặt và xuất hiện cùng lúc với đoạn nhảy.</>, (
    <Known rows={[
      ['Ở mô hình nhỏ chỉ có attention, gần như toàn bộ in-context learning đến từ induction head', 'Ở mô hình lớn, induction head làm bao nhiêu phần'],
      ['Đưa sẵn ghi chú thì mô hình một lớp cũng có đoạn nhảy', 'Tự train thì đoạn nhảy hiện ra lúc nào (lab 3.5)'],
      ['GPT-2 có năm head ghi được "từ trước là gì"', 'Làm sao tìm ra năm head đó chỉ từ trọng số (lab 3.4)'],
    ]} />
  )),
  'ie-sources': slide(<>Các phép thử lúc train và mô hình 40 lớp lấy từ nguồn sau. Trang về "chair" và mô hình tí hon do <B>khóa học</B> đo. Bài báo ghi mức giảm của loss bằng số âm.</>, <Sources items={[
    ['Olsson và cộng sự, 2022', 'In-context Learning and Induction Heads'],
  ]} />),
};
