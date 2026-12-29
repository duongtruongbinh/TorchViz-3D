// Chapter 2, first half: in-context learning (2.1) and what each head looks at (2.2).
// Every number without the note "chỉ để minh họa" was measured on GPT-2 small (labs 2.3 and 2.5) or is cited.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Down, Fig, Grid, heat, MUTED, slide, Sources, T, Table, Tokens, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { TOY, toyLook } from './ToyHead';
import { GptMap } from './GptMap';
import { Hot, ILLUSTRATIVE, Known, Look, Note, num, SENTENCE, SentenceRow, TableNote, tokenX } from './shared';
import { ActivationFig } from './WhyVisuals';

// ── 2.1 In-context learning ──

const TwoNamesFig = () => (
  <Fig h={306} label="Cùng một câu có hai tên. Kết thúc bằng Oliver thì GPT-2 đoán Window 52.3%, kết thúc bằng Emma thì đoán Lake 50.0%">
    <rect x={40} y={4} width={820} height={78} rx={14} fill={TONES.gray.fill} />
    <T x={450} y={30} size={16}>My friend Oliver Window went to school with Emma Lake.</T>
    <T x={450} y={52} size={16}>Then Oliver Window went home with Emma Lake. Today …</T>
    <Note y={73}>Bạn tôi Oliver Window đi học cùng Emma Lake. Rồi Oliver Window về nhà cùng Emma Lake. Hôm nay …</Note>
    {([[225, 'Oliver', 'Window', 0.523, 'Lake', '0.1%'], [675, 'Emma', 'Lake', 0.5, 'Window', 'gần 0%']] as const).map(([x, name, word, p, other, q]) => (
      <g key={name}>
        <Arrow pts={[[450, 86], [450, 102], [x, 102], [x, 120]]} />
        <Box x={x - 60} y={124} w={120} h={40} t={name} tone="gray" size={17} />
        <Down x={x} y1={168} y2={192} />
        <Bars x={x - 190} y={200} labelW={96} w={300} h={30} full={0.7} best={0} items={[[word, p]]} fmt={(v) => `${(v * 100).toFixed(1)}%`} />
        <T x={x - 104} y={262} anchor="end" weight={600} color={MUTED}>{other}</T>
        <T x={x - 94} y={262} anchor="start" weight={600} color={MUTED}>{q}</T>
      </g>
    ))}
  </Fig>
);

/** Every token has a vector while the sentence is being read. The name sits in the two "Window" vectors. */
const WhereFig = () => (
  <Fig h={250} label="Mỗi token có một vector của riêng nó. Cái họ Window nằm trong vector của hai token Window, còn Oliver cuối chưa có">
    {SENTENCE.map((_, i) => {
      const on = i === 3 || i === 10;
      return Array.from({ length: 4 }, (__, k) => <rect key={`${i}-${k}`} x={tokenX(i) - 12} y={70 + k * 17} width={24} height={14} rx={4} fill={on ? TONES.blue.fill : TONES.gray.fill} stroke={on ? DEEP_BLUE : '#CBD5E1'} strokeWidth={1.4} />);
    })}
    <SentenceRow y={148} tones={{ 3: 'blue', 10: 'blue', 15: 'gray' }} fade />
    {[3, 10].map((i) => <path key={i} d={`M ${tokenX(i)} 62 C ${tokenX(i)} ${i === 3 ? 4 : 26} ${tokenX(15)} ${i === 3 ? 4 : 26} ${tokenX(15)} 52`} fill="none" stroke="#94A3B8" strokeWidth={2} strokeDasharray="6 5" />)}
    <Arrow pts={[[tokenX(15), 50], [tokenX(15), 64]]} />
    <T x={(tokenX(3) + tokenX(10)) / 2} y={210} size={16} color={DEEP_BLUE}>vector của hai token này chứa họ cần tìm</T>
    <T x={tokenX(15) + 26} y={210} size={16} anchor="end">cần đoán ở đây</T>
    <Note y={242}>Mỗi cột ô vuông là vector 768 số của token bên dưới</Note>
  </Fig>
);

const RANDOM = ['land', 'never', 'months', 'ord', 'mult', 'bro', 'instead', 'AR'];
const RepeatFig = () => (
  <Fig h={190} label="Tám token ngẫu nhiên, rồi lặp lại đúng tám token đó. Lần đầu đoán đúng 0.0%, lần lặp lại đoán đúng 99.5%">
    <T x={12} y={22} anchor="start" color={MUTED}>8 trong 50 token</T>
    <T x={888} y={22} anchor="end" color={MUTED}>GPT-2 đoán đúng</T>
    {([['lần đầu', 40, 'gray', '0.0%'], ['lặp lại', 100, 'blue', '99.5%']] as const).map(([t, y, tone, p]) => (
      <g key={t}>
        <T x={12} y={y + 26} anchor="start" size={16}>{t}</T>
        <Tokens x={84} y={y} items={RANDOM} w={76} gap={6} h={40} tone="gray" />
        <T x={888} y={y + 28} anchor="end" size={22} weight={800} color={TONES[tone].text}>{p}</T>
      </g>
    ))}
    <Note y={176}>Đo trên 16 chuỗi, không tính token đầu tiên của đoạn lặp</Note>
  </Fig>
);

/** Mean loss at tokens 1 to 100 over 32 sequences of 50 random tokens repeated twice. */
const LOSS = [14.5, 13.6, 13.7, 13.6, 14.6, 13.5, 14.3, 12.4, 13.9, 13.5, 13.5, 13.3, 12.7, 12.7, 12.3, 12.8, 12.8, 12, 12.1, 12.1, 12.2, 11.8, 12.3, 12.1, 12.1, 11.5, 12.2, 12.1, 12.5, 11.6, 11.9, 12, 12.1, 12.2, 11.7, 12.4, 11.9, 11.8, 11.9, 11.8, 11.9, 12, 12.4, 11.9, 12, 11.8, 12.1, 12, 11.6, 12, 11.2, 2.9, 1.1, 0.7, 0.6, 0.4, 0.5, 0.4, 0.2, 0.2, 0.2, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.2, 0.1, 0, 0.1, 0, 0, 0.1, 0.1, 0.1, 0.1, 0.1, 0, 0.1, 0.1, 0, 0.1, 0.1, 0, 0.1, 0, 0, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0, 0, 0, 0.2];
const EVEN = Math.log(50257);

const LossFig = () => {
  const px = (t: number) => 70 + (t - 1) * 8;
  const py = (v: number) => 250 - v * 15;
  return (
    <Fig h={326} label="Loss khoảng 12 ở 50 token đầu. Token 51 vẫn 11.2, token 52 rơi xuống 2.9 và token 56 còn 0.4">
      <path d="M 70 20 V 250 H 880" fill="none" stroke="#94A3B8" strokeWidth={1.8} />
      {[0, 5, 10, 15].map((v) => <T key={v} x={58} y={py(v) + 5} anchor="end" weight={600} color={MUTED}>{v}</T>)}
      {[1, 50, 100].map((t) => <T key={t} x={px(t)} y={272} weight={600} color={MUTED}>{t}</T>)}
      <T x={880} y={294} anchor="end" weight={600} color={MUTED}>token thứ mấy</T>
      <T x={82} y={18} anchor="start" weight={600} color={MUTED}>loss</T>
      <path d={`M ${px(51)} 24 V 250`} stroke="#94A3B8" strokeWidth={1.8} strokeDasharray="6 5" />
      <T x={px(51) + 10} y={38} anchor="start" color={MUTED}>chuỗi bắt đầu lặp lại</T>
      <path d={`M 70 ${py(EVEN)} H 880`} stroke="#CBD5E1" strokeWidth={1.6} strokeDasharray="3 5" />
      <T x={880} y={py(EVEN) - 8} anchor="end" size={14} weight={600} color={MUTED}>chia đều cho mọi token, 10.8</T>
      <path d={LOSS.map((v, i) => `${i ? 'L' : 'M'} ${px(i + 1)} ${py(v)}`).join(' ')} fill="none" stroke="#94A3B8" strokeWidth={3} strokeLinejoin="round" />
      {([[52, 2.9], [56, 0.4]] as const).map(([t, v]) => (
        <g key={t}>
          <circle cx={px(t)} cy={py(v)} r={6} fill={DEEP_BLUE} />
          <T x={px(t) + 12} y={py(v) - 8} anchor="start" color={DEEP_BLUE}>{`token ${t}, loss ${v}`}</T>
        </g>
      ))}
      <Note y={318}>Nửa đầu loss rất cao, vì GPT-2 đang chờ một câu có nghĩa</Note>
    </Fig>
  );
};

/** The 144 heads of GPT-2 as a 12 x 12 grid. */
const HeadsFig = () => (
  <Fig h={314} label="Lưới 12 lớp nhân 12 head">
    <Grid x={250} y={26} rows={12} cols={12} cw={34} ch={18} gap={4} rowLabels={Array.from({ length: 12 }, (_, l) => `lớp ${l}`)} colLabels={Array.from({ length: 12 }, (_, i) => String(i))} cell={() => ({ fill: TONES.green.fill, ring: TONES.green.stroke })} />
    <Note x={478} y={308}>Head 7.10 là head số 10 ở lớp 7 (bài 1.2)</Note>
  </Fig>
);

/** Prompts with zero to three worked examples, and how likely "Rome" gets. */
const SHOTS = [['Italy:', 0], ['France: Paris, Italy:', 0.172], ['France: Paris, Japan: Tokyo, Italy:', 0.223], ['France: Paris, Japan: Tokyo, Egypt: Cairo, Italy:', 0.28]] as const;
const ShotsFig = () => (
  <Fig h={226} label="Xác suất của Rome. Không có ví dụ thì gần 0%, một ví dụ 17.2%, hai ví dụ 22.3%, ba ví dụ 28.0%">
    {SHOTS.map(([t, v], i) => {
      const y = 6 + i * 48;
      const hot = i === 3;
      return (
        <g key={t}>
          <T x={470} y={y + 24} anchor="end" size={16} weight={500}>{t}</T>
          <rect x={490} y={y} width={Math.max(3, v * 1000)} height={36} rx={8} fill={hot ? DEEP_BLUE : '#CBD5E1'} opacity={hot ? 0.8 : 1} />
          <T x={502 + Math.max(3, v * 1000)} y={y + 25} anchor="start" size={17} weight={hot ? 800 : 600} color={hot ? DEEP_BLUE : MUTED}>{i ? `${(v * 100).toFixed(1)}%` : 'gần 0%'}</T>
        </g>
      );
    })}
    <Note y={218}>Thanh là xác suất của "Rome". Không trọng số nào được train thêm</Note>
  </Fig>
);

const KindsFig = () => (
  <Fig h={218} label="Làm theo ví dụ thì Rome không có trong prompt, phải lấy từ kiến thức lúc train. Chép lại thì Window có sẵn trong prompt">
    {([['làm theo ví dụ', 'France: Paris, Italy:', 'Rome', 'không có trong prompt'], ['chép lại', 'Oliver Window … Oliver', 'Window', 'có sẵn trong prompt']] as const).map(([kind, prompt, out, where], i) => {
      const y = 22 + i * 104;
      return (
        <g key={kind}>
          <T x={176} y={y + 34} anchor="end" size={18} >{kind}</T>
          <Box x={200} y={y} w={280} h={56} t={prompt} size={17} />
          <Arrow pts={[[488, y + 28], [548, y + 28]]} />
          <Box x={560} y={y} w={120} h={56} t={out} tone="blue" size={18} />
          <T x={696} y={y + 34} anchor="start" size={16} weight={500} color={MUTED}>{where}</T>
        </g>
      );
    })}
    <Note y={210}>Chương 2 và 3 theo kiểu chép lại, vì kiểm được từng bước</Note>
  </Fig>
);

const RECIPE = [['Oliver', 'Window', 0.49], ['Emma', 'Lake', 0.42], ['David', 'Bridge', 0.67], ['Sarah', 'Cloud', 0.67]] as const;
const RecipeFig = () => (
  <Fig h={232} label="Đổi cái tên trong prompt thì GPT-2 đổi theo. Oliver ra Window 49%, Emma ra Lake 42%, David ra Bridge 67%, Sarah ra Cloud 67%">
    {RECIPE.map(([name, sur, v], i) => {
      const y = 4 + i * 50;
      return (
        <g key={name}>
          <Box x={100} y={y} w={210} h={40} t={`… ${name} ${sur} … ${name}`} size={16} />
          <Arrow pts={[[318, y + 20], [372, y + 20]]} />
          <Box x={382} y={y} w={110} h={40} t={sur} tone="blue" size={16} />
          <rect x={516} y={y + 5} width={v * 320} height={30} rx={8} fill="#CBD5E1" />
          <T x={528 + v * 320} y={y + 26} anchor="start" size={16} color={MUTED}>{`${Math.round(v * 100)}%`}</T>
        </g>
      );
    })}
    <Note y={224}>Mỗi prompt nhắc cái tên hai lần. Cả bốn dùng cùng một bộ trọng số</Note>
  </Fig>
);

const IN_CONTEXT_SLIDES = {
  'icl-question': slide(<>Chương 1 mới mở một head là 7.10, trong khi GPT-2 small có 144 head. Chương này mở <B>các head còn lại</B> để xem mỗi head tìm gì và mang gì về.</>, <GptMap on={['attention']} />),
  'icl-two-names': slide(<>Trước hết xem các head phải làm được việc gì. Câu này có hai cái tên bịa. Chỉ đổi <B>chữ cuối</B>, GPT-2 đã đổi sang đúng họ của người đó.</>, <TwoNamesFig />),
  'icl-frozen': slide(<>Đổi cái họ trong prompt thì chỉ activation đổi theo, còn trọng số giữ nguyên. Vậy cái họ vừa đọc phải <B>nằm trong activation</B>, không nằm trong trọng số.</>, <ActivationFig />),
  'icl-where': slide(<>Vậy khi đọc tới "Oliver" cuối, cái họ nằm trong <B>vector của hai token "Window"</B> đã đọc trước đó. Phải có bộ phận mang nó sang token cuối.</>, <WhereFig />),
  'icl-shots': slide(<>Có prompt mà câu trả lời không nằm sẵn trong đó. Chỉ thấy "Italy:", GPT-2 không đoán "Rome". Thêm <B>ba ví dụ</B> thì xác suất của "Rome" lên 28%.</>, <ShotsFig />),
  'icl-name': slide(<>Ở cả hai prompt, GPT-2 dùng được thông tin vừa đọc mà không đổi trọng số nào. Khả năng đó gọi là <B>in-context learning</B>.</>, <KindsFig />),
  'icl-repeat': slide(<>Để chắc GPT-2 chép chứ không nhớ sẵn, ta bốc bừa <B>50 token</B> trong từ điển rồi lặp lại đúng chuỗi đó. Chuỗi vô nghĩa này khó có trong dữ liệu train.</>, <RepeatFig />),
  'icl-loss-one': slide(<>Để biết GPT-2 bắt đầu đoán được từ đâu, ta tính loss ở từng token. Loss là <B>trừ log của xác suất</B> dành cho token đúng, đoán càng chắc thì càng gần 0.</>, (
    <div>
      <Table size={17} hl={1} head={['Xác suất dành cho token đúng', 'Loss', 'Nghĩa là']} rows={[
        ['99%', '0.01', 'gần như chắc chắn'],
        ['50%', '0.69', 'một nửa'],
        ['1%', '4.61', 'gần như không đoán ra'],
        ['1 / 50 257', num(EVEN, 2), 'chia đều cho mọi token trong từ điển'],
      ]} />
      <TableNote>Log ở đây là log tự nhiên. Ví dụ −ln(0.5) = 0.69</TableNote>
    </div>
  )),
  'icl-loss': slide(<>Khi chuỗi bắt đầu lặp lại, loss <B>rơi xuống gần 0</B> chỉ sau vài token. Token đầu tiên của đoạn lặp thì vẫn khó, vì chưa có gì báo rằng chuỗi sắp lặp.</>, <LossFig />),
  'icl-recipe': slide(<>Cùng một bộ trọng số chép được những cái họ khác nhau. Trọng số giữ <B>cách tìm và chép</B>, còn cái họ thì nằm trong prompt.</>, <RecipeFig />),
  'icl-heads': slide(<>Trong GPT-2, chỉ Attention chuyển được thông tin giữa các token (bài 1.2). Vậy việc chép phải có head tham gia. Head 7.10 là một, còn <B>143 head khác</B> thì ta chưa xem.</>, <HeadsFig />),
  'icl-known': slide(<>Ta đã biết <B>việc cần làm</B>. Bài sau xem từng head nhìn vào đâu.</>, (
    <Known rows={[
      ['Trọng số không đổi khi đọc câu', 'Head nào nhìn vào đúng chỗ có cái họ (bài 2.2)'],
      ['Cái họ nằm trong vector của token "Window"', 'Head mang được gì từ đó về (bài 2.7)'],
      ['GPT-2 chép được cả chuỗi vô nghĩa', 'Các head phối hợp với nhau ra sao (chương 3)'],
    ]} />
  )),
  'icl-sources': slide(<>Các số về GPT-2 được đo bằng code trong khóa học. Tên gọi và cách đo lấy từ các nguồn sau.</>, <Sources items={[
    ['Brown và cộng sự, 2020', 'Language Models are Few-Shot Learners. Dạy mô hình bằng ví dụ đặt trong prompt'],
    ['Olsson và cộng sự, 2022', 'In-context Learning and Induction Heads. Loss giảm khi đọc được nhiều hơn'],
  ]} />),
};

// ── 2.2 Mỗi head tìm một thứ ──

const ink = (v: number) => (v > 0.6 ? '#FFFFFF' : DARK_INK);

/** The head of `ToyHead`, every row of its attention table. */
const ToyMapFig = () => (
  <Fig h={286} label="Bảng mức chú ý 4 hàng 4 cột của một head tí hon. Hàng cuối là 0.05, 0.85, 0.05, 0.05. Các ô phía sau token đang đọc để trống">
    <T x={500} y={16} size={15} color={MUTED}>token được nhìn</T>
    <T x={196} y={150} size={15} anchor="end" color={MUTED}>token đang đọc</T>
    <Grid x={310} y={50} rows={4} cols={4} cw={88} ch={42} gap={6} rowLabels={[...TOY]} colLabels={[...TOY]} size={17} cell={(i, j) => {
      const v = toyLook(i)[j];
      return v === undefined ? { fill: '#FFFFFF', ring: '#E2E8F0' } : { t: v.toFixed(2), fill: heat(v), color: ink(v) };
    }} />
    <rect x={304} y={188} width={382} height={54} rx={12} fill="none" stroke={DEEP_BLUE} strokeWidth={2.4} />
    <T x={704} y={221} size={15.5} anchor="start" color={DEEP_BLUE}>hàng của "Oliver" cuối</T>
    <Note y={274}>{ILLUSTRATIVE}. Ô trống là token đứng sau, GPT-2 phải đoán token kế tiếp nên không được nhìn trước</Note>
  </Fig>
);

/** Attention table of head 4.11 on the running sentence: 1.00 on the previous token in every row, itself in row 0. */
const MapFig = () => (
  <Fig h={396} label="Bảng chú ý của head 4.11, mỗi hàng chỉ đậm ở cột ngay trước nó. Hàng cuối, Oliver nhìn Today">
    <T x={344} y={14} size={14} weight={600} color={MUTED}>token được nhìn</T>
    {SENTENCE.map((t, j) => <g key={j} transform={`translate(${165 + j * 24} 84) rotate(-58)`}><T x={0} y={0} size={13} anchor="start">{t}</T></g>)}
    <Grid x={150} y={92} rows={16} cols={16} cw={22} ch={16} gap={2} cell={(i, j) => ({ fill: j > i ? '#FFFFFF' : heat(j === Math.max(0, i - 1) ? 1 : 0) })} />
    {SENTENCE.map((t, i) => <T key={i} x={142} y={92 + i * 18 + 13} size={13} anchor="end">{t}</T>)}
    <rect x={148} y={360} width={386} height={20} rx={5} fill="none" stroke={DEEP_BLUE} strokeWidth={2.2} />
    <Arrow pts={[[540, 370], [724, 370], [724, 262]]} color={DEEP_BLUE} width={2} />
    <Box x={580} y={196} w={296} h={62} t={'Hàng của "Oliver" cuối'} sub={'nhìn "Today", mức chú ý 1.00'} tone="blue" size={16} />
  </Fig>
);

const PreviousFig = () => (
  <Fig h={136} label="Head 4.11: Window nhìn Oliver đứng trước, home nhìn went, Oliver cuối nhìn Today, đều với mức 1.00">
    {[3, 6, 10, 12, 15].map((i) => <Look key={i} from={i} to={i - 1} y={76} h={52} w={3.4} label="1.00" />)}
    <SentenceRow y={78} tones={Object.fromEntries([3, 6, 10, 12, 15].map((i) => [i, 'gray']))} fade />
  </Fig>
);

const DuplicateFig = () => (
  <Fig h={226} label="Từ chữ Oliver cuối, head 3.0 dành 0.79 chú ý cho Oliver đầu tiên và 0.06 cho Oliver thứ hai">
    <Look from={15} to={2} y={150} h={166} w={6} label="0.79" />
    <Look from={15} to={9} y={150} h={76} w={2} label="0.06" />
    <SentenceRow y={152} tones={{ 2: 'green', 9: 'green', 15: 'gray' }} fade />
    <Note y={218}>0.09 nữa dành cho token đầu câu, phần còn lại rải rác</Note>
  </Fig>
);

const AfterFig = () => (
  <Fig h={200} label="Từ chữ Oliver cuối, head 7.10 dành 0.80 chú ý cho Window thứ hai và 0.16 cho Window thứ nhất">
    <Look from={15} to={3} y={152} h={168} w={2} label="0.16" />
    <Look from={15} to={10} y={152} h={78} w={6} label="0.80" />
    <SentenceRow y={154} tones={{ 3: 'green', 10: 'green', 15: 'gray' }} fade />
  </Fig>
);

const SinkFig = () => (
  <Fig h={274} label="Từ chữ Oliver cuối, head 9.9 dành 0.76 chú ý cho chữ My ở đầu câu. 102 trên 144 head dành hơn nửa chú ý cho chữ này">
    <Look from={15} to={0} y={140} h={150} w={5.5} label="head 9.9, 0.76" />
    <SentenceRow y={142} tones={{ 0: 'green', 15: 'gray' }} fade />
    <rect x={40} y={206} width={820 * 102 / 144} height={36} rx={8} fill={TONES.blue.fill} stroke={DEEP_BLUE} strokeWidth={1.8} />
    <rect x={40 + 820 * 102 / 144 + 3} y={206} width={820 * 42 / 144 - 3} height={36} rx={8} fill="#EEF2F6" />
    <T x={330} y={230} size={16} color={DEEP_BLUE}>102 head dành hơn nửa chú ý cho "My"</T>
    <T x={741} y={230} size={16}>42 head còn lại</T>
    <Note y={266}>Lấy trung bình trên mọi token đang đọc, trừ chính token "My"</Note>
  </Fig>
);

/** One row of scores and the attention levels softmax makes of them. */
const SinkSoftmaxFig = () => {
  const words = ['My', 'friend', 'Oliver', 'Window'];
  const row = (y: number, scores: readonly number[], text: string, on: boolean) => {
    const e = scores.map(Math.exp);
    const sum = e.reduce((a, b) => a + b, 0);
    return (
      <g>
        <T x={14} y={y + 24} anchor="start" weight={600} color={MUTED}>điểm chú ý</T>
        <T x={14} y={y + 76} anchor="start" weight={600} color={MUTED}>mức chú ý</T>
        {scores.map((s, i) => (
          <g key={i}>
            <T x={180 + i * 104} y={y + 24} size={17}>{s}</T>
            <rect x={136 + i * 104} y={y + 52} width={88} height={36} rx={9} fill={heat(e[i] / sum)} />
            <T x={180 + i * 104} y={y + 76} size={16} color={ink(e[i] / sum)}>{(e[i] / sum).toFixed(2)}</T>
          </g>
        ))}
        <T x={580} y={y + 76} anchor="start" size={16} weight={on ? 800 : 500} color={on ? DEEP_BLUE : MUTED}>{text}</T>
      </g>
    );
  };
  return (
    <Fig h={296} label="Bốn điểm bằng nhau thì mỗi token được 0.25. Token đầu có điểm 4 thì nó được 0.95, ba token kia mỗi token 0.02">
      <Tokens x={136} y={4} items={words} w={88} gap={16} h={34} />
      {row(44, [0, 0, 0, 0], 'trộn đều cả bốn token', false)}
      {row(158, [4, 0, 0, 0], 'gần như chỉ lấy token đầu', true)}
      <Note y={284}>{ILLUSTRATIVE}. Softmax lấy e⁴ ≈ 54.6 và e⁰ = 1, nên hàng dưới là 54.6 / (54.6 + 1 + 1 + 1) ≈ 0.95</Note>
    </Fig>
  );
};

/** The same attention on two tokens. Only the length of the value differs. */
const ValueSumFig = () => {
  const rows = [['nhìn token khác', 0.95, [2, 3]], ['nhìn token đầu', 0.95, [0.1, 0.1]]] as const;
  const got = rows.map(([, a, v]) => v.map((x) => a * x));
  const show = (v: readonly number[]) => v.map((x) => num(x, 2));
  return (
    <Fig h={186} label="Cùng mức chú ý 0.95. Nhìn token khác có value 2, 3 thì mang về 1.90, 2.85. Nhìn token đầu có value 0.1, 0.1 thì chỉ mang về 0.10, 0.10">
      {([[284, 'mức chú ý'], [456, 'value'], [700, 'phần mang về']] as const).map(([x, t]) => <T key={t} x={x} y={18} size={15.5} color={t === 'value' ? TONES.teal.text : DARK_INK}>{t}</T>)}
      {rows.map(([t, a, v], i) => (
        <g key={t}>
          <T x={214} y={60 + i * 60} anchor="end" size={16}>{t}</T>
          <Box x={240} y={33 + i * 60} w={88} h={42} t={a.toFixed(2)} tone="gray" size={17} />
          <T x={356} y={61 + i * 60} size={20}>×</T>
          <Vec x={384} y={33 + i * 60} v={v.map(String)} tone="teal" pitch={68} />
          <T x={566} y={61 + i * 60} size={20}>=</T>
          <Vec x={606} y={33 + i * 60} v={show(got[i])} tone={i ? 'blue' : 'plain'} pitch={92} />
        </g>
      ))}
      <Note y={176}>{ILLUSTRATIVE}</Note>
    </Fig>
  );
};

const ValueFig = () => {
  const rows = [['Lớp 3', 1.6, 4.1], ['Lớp 6', 0.5, 5.6], ['Lớp 9', 0.6, 6.9], ['Lớp 11', 1, 8.3]] as const;
  return (
    <Fig h={272} label="Độ dài vector value ở token đầu là 1.6, 0.5, 0.6, 1.0 tại lớp 3, 6, 9, 11. Ở token khác là 4.1, 5.6, 6.9, 8.3">
      {rows.map(([t, first, other], i) => (
        <g key={t}>
          <T x={110} y={i * 60 + 34} anchor="end" size={16}>{t}</T>
          <rect x={126} y={i * 60 + 8} width={first * 76} height={18} rx={5} fill={DEEP_BLUE} />
          <T x={134 + first * 76} y={i * 60 + 23} anchor="start" color={DEEP_BLUE}>{`${first.toFixed(1)}${i === 0 ? ' ở token đầu' : ''}`}</T>
          <rect x={126} y={i * 60 + 30} width={other * 76} height={18} rx={5} fill="#CBD5E1" />
          <T x={134 + other * 76} y={i * 60 + 45} anchor="start" color={MUTED}>{`${other.toFixed(1)}${i === 0 ? ' ở token khác' : ''}`}</T>
        </g>
      ))}
      <Note y={264}>Độ dài vector value, lấy số ở giữa trong 12 head của mỗi lớp</Note>
    </Fig>
  );
};

/** Colours of the four ways of looking, shared with the lab. */
export const KIND_TONE = { previous: 'sky', duplicate: 'violet', after: 'green', first: 'gray' } as const satisfies Record<string, ToneName>;

/** Where the four kinds of head look from the token at place 60. The sequence is one opening token, then 50 tokens twice. */
const FourWaysFig = () => {
  const x = (i: number) => 60 + i * 116;
  const items = ['mở đầu', 'A', 'B', '…', 'Z', 'A'];
  const place = ['0', '10', '11', '', '59', '60'];
  const arc = (to: number, h: number, tone: ToneName, label: string, y: number) => (
    <g>
      <path d={`M ${x(5)} 176 C ${x(5)} ${176 - h} ${x(to)} ${176 - h} ${x(to)} 166`} fill="none" stroke={TONES[tone].stroke} strokeWidth={3} />
      <Arrow pts={[[x(to), 160], [x(to), 174]]} color={TONES[tone].stroke} width={3} />
      <T x={x(to)} y={y} size={15} weight={800} color={TONES[tone].text}>{label}</T>
    </g>
  );
  return (
    <Fig w={700} h={286} label="Đang đọc chữ A ở vị trí 60. Bốn chỗ để nhìn là token mở đầu ở vị trí 0, chữ A trước ở vị trí 10, chữ B ở vị trí 11 và chữ Z ở vị trí 59">
      {arc(0, 220, KIND_TONE.first, 'token đầu', 254)}
      {arc(1, 176, KIND_TONE.duplicate, 'từ trùng', 254)}
      {arc(2, 132, KIND_TONE.after, 'từ sau từ trùng', 276)}
      {arc(4, 50, KIND_TONE.previous, 'từ đứng trước', 254)}
      {items.map((t, i) => <Box key={i} x={x(i) - 40} y={178} w={80} h={36} t={t} tone={i === 5 ? 'gray' : 'plain'} size={15} />)}
      {place.map((t, i) => <T key={i} x={x(i)} y={232} size={13.5} weight={500} color={MUTED}>{t && `vị trí ${t}`}</T>)}
      <T x={x(5)} y={254} size={15}>đang đọc</T>
    </Fig>
  );
};

const HEAD_SLIDES = {
  'hd-toy-map': slide(<>Head nào nhìn vào đúng chỗ có cái họ? Muốn biết, ta xem <B>bảng mức chú ý</B> của từng head. Mỗi hàng là token đang đọc, mỗi cột là token được nhìn.</>, <ToyMapFig />),
  'hd-map': slide(<>Bảng của head 4.11 trên câu Oliver có 16 hàng. Trừ hàng đầu tiên, hàng nào ô đậm cũng nằm <B>ngay bên trái</B> token đang đọc.</>, <MapFig />),
  'hd-previous': slide(<>Vẽ lại bằng mũi tên cho dễ nhìn. Head 4.11 luôn nhìn <B>token đứng ngay trước</B>, dù đó là token gì.</>, <PreviousFig />),
  'hd-duplicate': slide(<>Head 3.0 tìm những chỗ mà <B>token đang đọc đã xuất hiện</B> trước đó. Khi đọc "Oliver" cuối, nó nhìn nhiều nhất vào "Oliver" đầu tiên.</>, <DuplicateFig />),
  'hd-after': slide(<>Còn head 7.10, như đã thử ở bài 1.4, nhìn <B>token đứng ngay sau</B> "Oliver" cũ. Đó chính là cái họ cần đoán. Vì sao nó tìm được đúng chỗ này thì chương 3 trả lời.</>, <AfterFig />),
  'hd-sink': slide(<>Nhưng phần lớn head lại nhìn một chỗ khó hiểu. Đó là <B>token đầu câu</B>, dù chữ "My" không giúp gì cho việc đoán họ.</>, <SinkFig />),
  'hd-not-my': slide(<>Đổi chữ đầu câu thành chữ khác thì các head vẫn nhìn vào đó. Chúng chọn <B>vị trí đầu</B>, không chọn chữ "My".</>, (
    <Fig h={214} label="Số head dành hơn nửa chú ý cho token đầu câu. My 102, His 104, The 103, Red 100">
      <Bars x={150} y={6} labelW={90} w={480} h={32} gap={12} full={144} tone="gray" fmt={(v) => `${v} head`} items={[['My', 102], ['His', 104], ['The', 103], ['Red', 100]]} />
      <Note y={206}>Số head trong 144 head dành hơn nửa chú ý cho chữ đầu câu</Note>
    </Fig>
  )),
  'hd-softmax': slide(<>Mức chú ý luôn cộng lại bằng 1, kể cả khi <B>không có gì đáng nhìn</B>. Dồn hết vào một token cố định thì head khỏi phải trộn các token khác vào.</>, <SinkSoftmaxFig />),
  'hd-value-sum': slide(<>Head mang về value (bài 1.3) nhân với mức chú ý. Vì vậy dù nhìn token đầu rất nhiều, nếu <B>value ở đó gần bằng 0</B> thì head vẫn ghi ra rất ít.</>, <ValueSumFig />),
  'hd-values': slide(<>Trong GPT-2, value ở token đầu <B>ngắn hơn hẳn</B> từ lớp 3 trở đi, đúng như cách giải thích trên. Token được nhìn kiểu này gọi là attention sink.</>, <ValueFig />),
  'hd-one-sentence': slide(<>Một câu chưa đủ để biết việc của một head. Ở câu Oliver, head 9.9 nhìn token đầu. Ở câu khác, nó lại <B>nhìn đúng cái tên cần đoán</B>.</>, (
    <Table size={16} head={['Câu', 'Head 9.9 nhìn', 'Mức chú ý']} rows={[
      ['… Then Oliver Window went home. Today Oliver', 'My, chữ đầu câu', '0.76'],
      [<div key="s">When John and Mary went to the shops, John gave the bag to<div className="mt-1 text-[#64748B]" style={{ fontSize: '14px' }}>Khi John và Mary đi mua sắm, John đưa cái túi cho</div></div>, <Hot key="h">Mary, người nhận túi</Hot>, '0.81'],
    ]} />
  )),
  'hd-four-ways': slide(<>Vì vậy cần một bài kiểm tra chung cho cả 144 head. Ta dùng lại chuỗi ngẫu nhiên lặp hai lần, rồi đo mức chú ý dành cho <B>bốn chỗ</B>.</>, <FourWaysFig />),
  'hd-known': slide(<>Ta đã gặp bốn kiểu nhìn, nhưng mới xem <B>vài head trên vài câu</B>.</>, (
    <Known rows={[
      ['4.11 nhìn token đứng trước, 3.0 nhìn từ trùng, 7.10 nhìn từ sau từ trùng', 'Trong 144 head, mỗi kiểu có bao nhiêu head (lab 2.3)'],
      ['Nhiều head nhìn token đầu và ghi ra rất ít', 'Khi nào "Window" thành câu trả lời (bài 2.4)'],
      ['Bảng chú ý cho biết head nhìn vào đâu', 'Nhìn xong thì head mang gì về (bài 2.7)'],
    ]} />
  )),
  'hd-sources': slide(<>Các số được đo trên GPT-2 small. Tên attention sink và lý do từ softmax lấy từ nguồn thứ nhất. Ý value ở token đó rất ngắn lấy từ nguồn thứ hai.</>, <Sources items={[
    ['Xiao và cộng sự, 2023', 'Efficient Streaming Language Models with Attention Sinks'],
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits'],
    ['Olsson và cộng sự, 2022', 'In-context Learning and Induction Heads'],
  ]} />),
};

export const CONTEXT_SLIDES = { ...IN_CONTEXT_SLIDES, ...HEAD_SLIDES };
