// Chapter 2: in-context learning, what heads look at, logit lens, QK and OV.
// Every number without the note "chỉ để minh họa" was measured on GPT-2 small (scripts named in the course plan) or is cited.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Down, Fig, Formula, Grid, heat, MUTED, slide, Sources, T, Table, Tokens, TONES, Vec, type ToneName } from '../deep-learning/transformer/kit';
import { GptMap } from './GptMap';
import { Hot, ILLUSTRATIVE, Look, Mat, Note, SENTENCE, SentenceRow } from './shared';

const Caption = ({ children }: { children: React.ReactNode }) => <p className="mt-4 text-center text-[#64748B]" style={{ fontSize: '14px' }}>{children}</p>;
const seq = (n: number) => Array.from({ length: n }, (_, i) => i);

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
        <Box x={x - 60} y={124} w={120} h={40} t={name} tone="blue" size={17} />
        <Down x={x} y1={168} y2={192} />
        <Bars x={x - 190} y={200} labelW={96} w={300} h={30} full={0.7} best={0} items={[[word, p]]} fmt={(v) => `${(v * 100).toFixed(1)}%`} />
        <T x={x - 104} y={262} anchor="end" weight={600} color={MUTED}>{other}</T>
        <T x={x - 94} y={262} anchor="start" weight={600} color={MUTED}>{q}</T>
      </g>
    ))}
  </Fig>
);

const RANDOM = ['land', 'never', 'months', 'ord', 'mult', 'bro', 'instead', 'AR'];
const RepeatFig = () => (
  <Fig h={164} label="Tám token ngẫu nhiên, rồi lặp lại đúng tám token đó. Lần đầu đoán đúng 0.0%, lần lặp lại đoán đúng 99.5%">
    <T x={12} y={22} anchor="start" color={MUTED}>8 trong 50 token</T>
    <T x={888} y={22} anchor="end" color={MUTED}>GPT-2 đoán đúng</T>
    {([['lần đầu', 40, 'gray', '0.0%'], ['lặp lại', 100, 'blue', '99.5%']] as const).map(([t, y, tone, p]) => (
      <g key={t}>
        <T x={12} y={y + 26} anchor="start" size={16}>{t}</T>
        <Tokens x={84} y={y} items={RANDOM} w={76} gap={6} h={40} tone={tone} />
        <T x={888} y={y + 28} anchor="end" size={22} weight={800} color={TONES[tone].text}>{p}</T>
      </g>
    ))}
  </Fig>
);

/** Mean loss at tokens 1 to 100 over 32 sequences of 50 random tokens repeated twice. */
const LOSS = [14.5, 13.6, 13.7, 13.6, 14.6, 13.5, 14.3, 12.4, 13.9, 13.5, 13.5, 13.3, 12.7, 12.7, 12.3, 12.8, 12.8, 12, 12.1, 12.1, 12.2, 11.8, 12.3, 12.1, 12.1, 11.5, 12.2, 12.1, 12.5, 11.6, 11.9, 12, 12.1, 12.2, 11.7, 12.4, 11.9, 11.8, 11.9, 11.8, 11.9, 12, 12.4, 11.9, 12, 11.8, 12.1, 12, 11.6, 12, 11.2, 2.9, 1.1, 0.7, 0.6, 0.4, 0.5, 0.4, 0.2, 0.2, 0.2, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.2, 0.1, 0, 0.1, 0, 0, 0.1, 0.1, 0.1, 0.1, 0.1, 0, 0.1, 0.1, 0, 0.1, 0.1, 0, 0.1, 0, 0, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0, 0, 0, 0.2];

const LossFig = () => {
  const px = (t: number) => 70 + (t - 1) * 8;
  const py = (v: number) => 250 - v * 15;
  return (
    <Fig h={300} label="Loss khoảng 12 ở 50 token đầu, rơi xuống 2.9 ở token 52 và 0.4 ở token 56">
      <path d="M 70 20 V 250 H 880" fill="none" stroke="#94A3B8" strokeWidth={1.8} />
      {[0, 5, 10, 15].map((v) => <T key={v} x={58} y={py(v) + 5} anchor="end" weight={600} color={MUTED}>{v}</T>)}
      {[1, 50, 100].map((t) => <T key={t} x={px(t)} y={272} weight={600} color={MUTED}>{t}</T>)}
      <T x={880} y={294} anchor="end" weight={600} color={MUTED}>token thứ mấy</T>
      <T x={82} y={26} anchor="start" weight={600} color={MUTED}>loss</T>
      <path d={`M ${px(51)} 24 V 250`} stroke="#94A3B8" strokeWidth={1.8} strokeDasharray="6 5" />
      <T x={px(51) + 10} y={40} anchor="start" color={DEEP_BLUE}>chuỗi bắt đầu lặp lại</T>
      <path d={LOSS.map((v, i) => `${i ? 'L' : 'M'} ${px(i + 1)} ${py(v)}`).join(' ')} fill="none" stroke={DEEP_BLUE} strokeWidth={3} strokeLinejoin="round" />
      {([[52, 2.9], [56, 0.4]] as const).map(([t, v]) => (
        <g key={t}>
          <circle cx={px(t)} cy={py(v)} r={6} fill={DEEP_BLUE} />
          <T x={px(t) + 12} y={py(v) - 8} anchor="start" color={DEEP_BLUE}>{`token ${t}, loss ${v}`}</T>
        </g>
      ))}
    </Fig>
  );
};

/** The 144 heads of GPT-2 as a 12 x 12 grid. */
const HeadGrid = ({ tone, tags }: { tone: (l: number, h: number) => ToneName | undefined; tags: ReadonlyArray<readonly [number, number]> }) => (
  <>
    <Grid x={250} y={26} rows={12} cols={12} cw={34} ch={18} gap={4} rowLabels={seq(12).map((l) => `lớp ${l}`)} colLabels={seq(12).map(String)} cell={(l, h) => {
      const t = tone(l, h);
      return { fill: t ? TONES[t].stroke : '#E8EDF3' };
    }} />
    <T x={478} y={308} weight={600} color={MUTED}>head</T>
    {tags.map(([l, h]) => {
      const t = tone(l, h) ?? 'gray';
      const y = 26 + l * 22 + 9;
      return (
        <g key={`${l}.${h}`}>
          <Arrow pts={[[250 + h * 38 + 36, y], [724, y]]} color={TONES[t].stroke} width={1.6} head={false} />
          <T x={730} y={y + 5} anchor="start" color={TONES[t].text}>{`head ${l}.${h}`}</T>
        </g>
      );
    })}
  </>
);

const HeadsFig = () => (
  <Fig h={314} label="Lưới 12 lớp nhân 12 head, trong đó head 4.11 và 7.10 đã gặp ở chương 1">
    <HeadGrid tone={(l, h) => (l === 4 && h === 11 ? 'orange' : l === 7 && h === 10 ? 'green' : undefined)} tags={[[4, 11], [7, 10]]} />
  </Fig>
);

const IN_CONTEXT_SLIDES = {
  'icl-two-names': slide(<>Câu này có <B>hai cái tên bịa</B>. Chỉ đổi chữ cuối, GPT-2 đã đổi câu trả lời sang đúng tên cần thiết.</>, <TwoNamesFig />),
  'icl-frozen': slide(<>GPT-2 đã train xong từ trước, và <B>không trọng số nào đổi</B> khi nó đọc câu này. Thứ thay đổi chỉ là phần chữ đứng trước.</>, (
    <Table size={16} head={['', 'Lúc train', 'Lúc đọc câu']} rows={[
      ['Học từ đâu', 'Lượng văn bản rất lớn', 'Phần chữ đứng trước'],
      ['Trọng số', 'Được sửa', <Hot key="h">Giữ nguyên</Hot>],
      ['Câu sau còn nhớ', 'Có', 'Không'],
    ]} />
  )),
  'icl-name': slide(<>Khả năng học từ phần chữ đứng trước gọi là <B>in-context learning</B>. Đưa thêm ví dụ thì GPT-2 hiểu ta đang hỏi thủ đô của Ý.</>, (
    <div>
      <Table size={16} head={['Chữ đưa vào', 'Thứ hạng của "Rome"', 'Xác suất']} rows={[
        ['Italy:', '645', 'gần 0%'],
        ['France: Paris, Italy:', '1', '17.2%'],
        ['France: Paris, Japan: Tokyo, Italy:', '1', '22.3%'],
        ['France: Paris, Japan: Tokyo, Egypt: Cairo, Italy:', '1', <Hot key="h">28.0%</Hot>],
      ]} />
      <Caption>Khi đưa vào mô hình, mỗi cặp nằm trên một dòng riêng</Caption>
    </div>
  )),
  'icl-repeat': slide(<>Có thể GPT-2 đã nhớ "Rome" từ lúc train. Để chắc chắn, ta đưa vào <B>50 token ngẫu nhiên</B> rồi lặp lại đúng chuỗi đó.</>, <RepeatFig />),
  'icl-loss': slide(<>Loss cho biết mô hình đoán sai nhiều hay ít. Khi chuỗi bắt đầu lặp lại, loss <B>rơi xuống gần 0</B> chỉ sau vài token.</>, <LossFig />),
  'icl-who': slide(<>Muốn chép lại, mô hình phải <B>mang thông tin từ token trước sang token sau</B>. Trong GPT-2 chỉ attention làm được, vì MLP xử lý từng token riêng lẻ.</>, <GptMap on={['attention']} />),
  'icl-heads': slide(<>GPT-2 có 12 lớp, mỗi lớp 12 head, tổng cộng <B>144 head</B>. Bài sau xem head nào nhìn lại đúng chỗ.</>, <HeadsFig />),
  'icl-sources': slide(<>Các số về GPT-2 được đo bằng code trong khóa học. Tên gọi và cách đo lấy từ các nguồn sau.</>, <Sources items={[
    ['Brown và cộng sự, 2020', 'Language Models are Few-Shot Learners. Dạy mô hình bằng ví dụ đặt trong prompt'],
    ['Olsson và cộng sự, 2022', 'In-context Learning and Induction Heads. Loss giảm khi đọc được nhiều hơn'],
  ]} />),
};

// ── 2.2 Mỗi head tìm một thứ ──

/** Attention map of head 4.11 on the running sentence: 1.00 on the previous token in every row, itself in row 0. */
const MapFig = () => (
  <Fig h={344} label="Bản đồ attention của head 4.11, mỗi hàng chỉ đậm ở cột ngay trước nó. Hàng cuối, Oliver nhìn Today">
    <T x={330} y={14} size={14} weight={600} color={MUTED}>cột là token được nhìn</T>
    {([[0, 'My'], [14, 'Today']] as const).map(([i, t]) => <T key={t} x={150 + i * 24 + 11} y={35} size={13} color={i ? DEEP_BLUE : DARK_INK}>{t}</T>)}
    <Grid x={150} y={42} rows={16} cols={16} cw={22} ch={16} gap={2} cell={(i, j) => ({ fill: heat(j === Math.max(0, i - 1) ? 1 : 0) })} />
    {SENTENCE.map((t, i) => <T key={i} x={142} y={42 + i * 18 + 13} size={13} anchor="end" color={i === 15 ? DEEP_BLUE : DARK_INK}>{t}</T>)}
    <rect x={148} y={310} width={386} height={20} rx={5} fill="none" stroke={DEEP_BLUE} strokeWidth={2.2} />
    <Arrow pts={[[540, 320], [596, 320], [596, 216]]} color={DEEP_BLUE} width={2} />
    <Box x={568} y={150} w={312} h={62} t={'Hàng của chữ "Oliver" cuối'} sub={'nhìn "Today" với mức chú ý 1.00'} tone="blue" size={16} />
  </Fig>
);

const PreviousFig = () => (
  <Fig h={136} label="Head 4.11: Window nhìn Oliver đứng trước, home nhìn went, Oliver cuối nhìn Today, đều với mức 1.00">
    {[3, 6, 10, 12, 15].map((i) => <Look key={i} from={i} to={i - 1} y={76} h={52} w={3.4} label="1.00" tone="orange" />)}
    <SentenceRow y={78} tones={Object.fromEntries([3, 6, 10, 12, 15].map((i) => [i, 'blue']))} fade />
  </Fig>
);

const DuplicateFig = () => (
  <Fig h={200} label="Từ chữ Oliver cuối, head 3.0 dành 0.79 chú ý cho Oliver đầu tiên và 0.06 cho Oliver thứ hai">
    <Look from={15} to={2} y={150} h={166} w={6} label="0.79" tone="violet" />
    <Look from={15} to={9} y={150} h={76} w={2} label="0.06" tone="violet" />
    <SentenceRow y={152} tones={{ 2: 'violet', 9: 'violet', 15: 'blue' }} fade />
  </Fig>
);

const AfterFig = () => (
  <Fig h={200} label="Từ chữ Oliver cuối, head 7.10 dành 0.80 chú ý cho Window thứ hai và 0.16 cho Window thứ nhất">
    <Look from={15} to={3} y={152} h={168} w={2} label="0.16" />
    <Look from={15} to={10} y={152} h={78} w={6} label="0.80" />
    <SentenceRow y={154} tones={{ 3: 'green', 10: 'green', 15: 'blue' }} fade />
  </Fig>
);

const SinkFig = () => (
  <Fig h={274} label="Từ chữ Oliver cuối, head 9.9 dành 0.76 chú ý cho chữ My ở đầu câu. 102 trên 144 head dành hơn nửa chú ý cho chữ này">
    <Look from={15} to={0} y={140} h={150} w={5.5} label="head 9.9, 0.76" tone="blue" />
    <SentenceRow y={142} tones={{ 0: 'blue', 15: 'blue' }} fade />
    <rect x={40} y={206} width={820 * 102 / 144} height={36} rx={8} fill={DEEP_BLUE} opacity={0.82} />
    <rect x={40 + 820 * 102 / 144 + 3} y={206} width={820 * 42 / 144 - 3} height={36} rx={8} fill="#E2E8F0" />
    <T x={330} y={230} size={16} color="#FFFFFF">102 head dành hơn nửa chú ý cho "My"</T>
    <T x={741} y={230} size={16}>42 head còn lại</T>
    <Note y={266}>Trung bình trên mọi token đọc, trừ chính chữ "My"</Note>
  </Fig>
);

const SoftmaxFig = () => {
  const words = ['Then', 'we', 'went', 'home', '.'];
  const row = (y: number, scores: readonly string[], weights: readonly number[], text: string) => (
    <g>
      <T x={14} y={y + 24} anchor="start" weight={600} color={MUTED}>điểm</T>
      <T x={14} y={y + 76} anchor="start" weight={600} color={MUTED}>chú ý</T>
      {words.map((_, i) => (
        <g key={i}>
          <T x={130 + i * 96} y={y + 24} size={17}>{scores[i]}</T>
          <rect x={90 + i * 96} y={y + 52} width={80} height={36} rx={9} fill={heat(weights[i])} />
          <T x={130 + i * 96} y={y + 76} size={16} color={weights[i] > 0.6 ? '#FFFFFF' : DARK_INK}>{weights[i].toFixed(2)}</T>
        </g>
      ))}
      <T x={600} y={y + 64} anchor="start" size={17} weight={800} color={DEEP_BLUE}>{text}</T>
    </g>
  );
  return (
    <Fig h={296} label="Năm điểm bằng nhau thì mỗi token được 0.20. Token đầu có điểm 4 thì nó được 0.93, bốn token kia mỗi token 0.02">
      <Tokens x={90} y={4} items={words} w={80} gap={16} h={34} />
      {row(44, ['0', '0', '0', '0', '0'], [0.2, 0.2, 0.2, 0.2, 0.2], 'trộn cả năm chữ')}
      {row(158, ['4', '0', '0', '0', '0'], [0.93, 0.02, 0.02, 0.02, 0.02], 'gần như chỉ đọc token đầu')}
      <Note y={284}>{ILLUSTRATIVE}. Cách giải thích của Xiao và cộng sự, 2023</Note>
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
      <Note y={264}>Độ dài vector value, trung vị trên 12 head của mỗi lớp</Note>
    </Fig>
  );
};

/** Anchor of lab 2.3: where the four kinds of head look from the second A. */
const FourWaysFig = () => {
  const x = (i: number) => 60 + i * 110;
  const items = ['đầu', 'A', 'B', 'C', '…', 'Z', 'A'];
  const arc = (to: number, h: number, tone: ToneName, label: string, dx = 0) => (
    <g>
      <path d={`M ${x(6)} 176 C ${x(6)} ${176 - h} ${x(to)} ${176 - h} ${x(to)} 166`} fill="none" stroke={TONES[tone].stroke} strokeWidth={3} />
      <Arrow pts={[[x(to), 160], [x(to), 174]]} color={TONES[tone].stroke} width={3} />
      <T x={x(to) + dx} y={234} size={15} color={TONES[tone].text}>{label}</T>
    </g>
  );
  return (
    <Fig w={820} h={244} label="Từ chữ A thứ hai có bốn chỗ để nhìn: token đầu, chữ A trước, chữ B đứng sau A, và chữ Z đứng ngay trước">
      {arc(0, 220, 'gray', 'token đầu')}
      {arc(1, 176, 'violet', 'từ trùng')}
      {arc(2, 132, 'green', 'từ sau từ trùng', 22)}
      {arc(5, 50, 'orange', 'từ đứng trước')}
      {items.map((t, i) => <Box key={i} x={x(i) - 36} y={178} w={72} h={36} t={t} tone={i === 6 ? 'blue' : 'plain'} size={16} />)}
    </Fig>
  );
};

const HEAD_SLIDES = {
  'hd-map': slide(<>Mỗi head cho một bản đồ. <B>Hàng</B> là token đang đọc, <B>cột</B> là token được nhìn, ô càng đậm thì chú ý càng nhiều.</>, <MapFig />),
  'hd-previous': slide(<>Đó là bản đồ của head 4.11. Nó luôn nhìn <B>token đứng ngay trước</B>, dù đó là chữ gì.</>, <PreviousFig />),
  'hd-duplicate': slide(<>Head 3.0 tìm <B>chính chữ đang đọc</B> ở phía trước. Từ "Oliver" cuối, nó nhìn "Oliver" đầu tiên.</>, <DuplicateFig />),
  'hd-after': slide(<>Head 7.10 không nhìn "Oliver" cũ mà nhìn <B>chữ đứng ngay sau nó</B>. Đó chính là chữ cần đoán.</>, <AfterFig />),
  'hd-sink': slide(<>Phần lớn head lại nhìn một chỗ khó hiểu là <B>chữ đầu câu</B>, dù chữ "My" không giúp gì cho việc đoán tên.</>, <SinkFig />),
  'hd-not-my': slide(<>Đổi chữ đầu câu thành chữ khác, các head vẫn nhìn vào đó. Chúng chọn <B>vị trí đầu</B>, không chọn chữ.</>, (
    <Table size={16} hl={1} head={['Chữ đầu câu', 'Head 9.9 nhìn chữ đầu', 'Số head dành hơn nửa chú ý cho chữ đầu']} rows={[
      ['My', '0.76', '102'], ['His', '0.78', '104'], ['The', '0.77', '103'], ['Red', '0.77', '100'],
    ]} />
  )),
  'hd-softmax': slide(<>Softmax bắt mỗi head chia đủ 1.0, kể cả khi <B>không có gì đáng nhìn</B>. Dồn hết vào token đầu giúp nó không trộn các chữ khác vào.</>, <SoftmaxFig />),
  'hd-values': slide(<>Vector value ở token đầu lại rất ngắn, nên head nhìn vào đó <B>gần như không ghi gì</B>. Token được nhìn kiểu này gọi là attention sink.</>, <ValueFig />),
  'hd-one-sentence': slide(<>Trong câu Oliver, head 9.9 đỗ ở token đầu. Ở câu khác nó lại <B>nhìn đúng cái tên</B>, nên cần một bài kiểm tra chung cho mọi head.</>, (
    <Table size={16} head={['Câu', 'Head 9.9 nhìn vào', 'Chú ý']} rows={[
      ['… Then Oliver Window went home. Today Oliver', 'My, chữ đầu câu', '0.76'],
      ['When John and Mary went to the shops, John gave the bag to', <Hot key="h">Mary, người nhận</Hot>, '0.81'],
    ]} />
  )),
  'hd-sources': slide(<>Các số được đo trên GPT-2 small. Tên gọi attention sink lấy từ nguồn thứ nhất.</>, <Sources items={[
    ['Xiao và cộng sự, 2023', 'Efficient Streaming Language Models with Attention Sinks'],
    ['Olsson và cộng sự, 2022', 'In-context Learning and Induction Heads'],
  ]} />),
  'hd-four-ways': slide(<>Từ một token, có <B>bốn chỗ</B> đáng để kiểm tra.</>, <FourWaysFig />),
};

// ── 2.4 Logit lens ──

const lx = (l: number) => 70 + l * 62;

const WhenFig = () => (
  <Fig h={132} label="Residual stream đi qua 12 lớp. Chỉ sau lớp 11 ta mới thấy dự đoán Window 48.5%">
    <Arrow pts={[[20, 92], [880, 92]]} color={DEEP_BLUE} width={6} />
    {seq(12).map((l) => (
      <g key={l}>
        <path d={`M ${lx(l)} 82 V 102`} stroke={DEEP_BLUE} strokeWidth={3} />
        <T x={lx(l)} y={124} size={14} weight={600} color={MUTED}>{l === 0 ? 'lớp 0' : l}</T>
        {l < 11 && <Box x={lx(l) - 24} y={22} w={48} h={40} t="…" dash />}
      </g>
    ))}
    <Box x={lx(11) - 26} y={12} w={134} h={56} t="Window" sub="48.5%" tone="green" size={17} />
  </Fig>
);

const DirectionsFig = () => {
  const row = (y: number, word: string, dir: readonly string[], sum: string, score: string, p: string, on: boolean) => (
    <g>
      <Vec x={14} y={y} v={['1', '2', '1']} tone="blue" />
      <T x={210} y={y + 30} size={20}>·</T>
      <Vec x={230} y={y} v={dir} tone={on ? 'green' : 'gray'} />
      <T x={424} y={y + 30} anchor="start" size={16} color={on ? TONES.green.text : MUTED}>{word}</T>
      <T x={508} y={y + 30} anchor="start" size={16} color={MUTED}>{sum}</T>
      <Box x={690} y={y} w={62} h={46} t={score} tone={on ? 'green' : 'gray'} size={19} />
      <Arrow pts={[[758, y + 23], [800, y + 23]]} />
      <T x={846} y={y + 30} size={19} weight={800} color={on ? TONES.green.text : MUTED}>{p}</T>
    </g>
  );
  return (
    <Fig h={184} label="Vector cuối 1, 2, 1 nhân với hướng của Window ra 5, với hướng của is ra 2. Sau softmax là 0.95 và 0.05">
      {([[103, 'vector cuối'], [319, 'hướng của token'], [721, 'logit'], [846, 'xác suất']] as const).map(([x, t]) => <T key={t} x={x} y={16} color={MUTED}>{t}</T>)}
      {row(28, 'Window', ['0', '2', '1'], '1×0 + 2×2 + 1×1 =', '5', '0.95', true)}
      {row(94, 'is', ['2', '0', '0'], '1×2 + 2×0 + 1×0 =', '2', '0.05', false)}
      <Note y={176}>{ILLUSTRATIVE}</Note>
    </Fig>
  );
};

const EarlyFig = () => (
  <Fig h={232} label="Sau lớp 3, lớp 7 và lớp 11, vector được đưa qua cùng Layer Norm và Unembedding để ra dự đoán. Đường ở lớp 11 là đường thật của mô hình">
    <Arrow pts={[[14, 32], [886, 32]]} color={DEEP_BLUE} width={6} />
    {([['Lớp 3', 180], ['Lớp 7', 450], ['Lớp 11', 720]] as const).map(([t, x], i) => (
      <g key={t}>
        <Box x={x - 90} y={10} w={92} h={44} t={t} tone="gray" />
        <Down x={x + 40} y1={40} y2={92} width={i === 2 ? 3 : 2.2} dash={i === 2 ? undefined : '6 5'} color={i === 2 ? DEEP_BLUE : undefined} />
        <Box x={x - 82} y={96} w={244} h={44} t="Layer Norm + Unembedding" tone="violet" dash={i < 2} strong={i === 2} />
        <Down x={x + 40} y1={144} y2={168} width={i === 2 ? 3 : 2.2} dash={i === 2 ? undefined : '6 5'} color={i === 2 ? DEEP_BLUE : undefined} />
        <Box x={x - 40} y={172} w={160} h={48} t={i === 2 ? 'dự đoán thật' : 'dự đoán sớm'} tone={i === 2 ? 'blue' : 'plain'} dash={i < 2} />
      </g>
    ))}
  </Fig>
);

const SMALL_STEPS = [['Lúc đầu', ['1', '0', '0'], undefined, '0', '0.12'], ['Sau lớp A', ['1', '1', '0'], [1], '2', '0.50'], ['Sau lớp B', ['1', '2', '1'], [1, 2], '5', '0.95']] as const;

const SmallLensFig = () => (
  <Fig h={246} label="Vector 1, 0, 0 rồi 1, 1, 0 rồi 1, 2, 1. Điểm của Window là 0, 2, 5 còn điểm của is luôn là 2. Xác suất Window 0.12, 0.50, 0.95">
    {SMALL_STEPS.map(([t, v, focus, score, p], i) => {
      const x = 190 + i * 230;
      return (
        <g key={t}>
          <T x={x + 88} y={18} size={16}>{t}</T>
          <Vec x={x} y={30} v={v} tone="blue" focus={focus} />
          {i > 0 && <Arrow pts={[[x - 50, 53], [x - 6, 53]]} />}
          <T x={x + 88} y={118} size={19} color={TONES.green.text}>{score}</T>
          <T x={x + 88} y={158} size={19} color={MUTED}>2</T>
          <rect x={x + 8} y={184} width={110} height={20} rx={6} fill="#E8EDF3" />
          <rect x={x + 8} y={184} width={110 * Number(p)} height={20} rx={6} fill={TONES.green.stroke} />
          <T x={x + 128} y={200} size={16} anchor="start" color={TONES.green.text}>{p}</T>
        </g>
      );
    })}
    {([['vector', 59], ['điểm "Window"', 118], ['điểm "is"', 158], ['xác suất "Window"', 199]] as const).map(([t, y]) => <T key={t} x={160} y={y} anchor="end" size={15}>{t}</T>)}
    <Note y={238}>{ILLUSTRATIVE}, bỏ qua Layer Norm. Hướng của "Window" là (0, 2, 1), của "is" là (2, 0, 0)</Note>
  </Fig>
);

/** Logit lens after each of the 12 layers on the running sentence. */
const LENS = [['Oliver', 0], ['Oliver', 0], ['Oliver', 0], ['Oliver', 0], ["'s", 0], ["'s", 0], ["'s", 0], ["'s", 0], ["'s", 0], ["'s", 0.1], ['Window', 0.98], ['Window', 0.49]] as const;
const LENS_RANK = [29002, 31128, 28670, 20612, 20584, 16560, 6902, 105, 102, 2, 1, 1];

const LensFig = () => (
  <Fig h={242} label="Dự đoán đứng đầu sau từng lớp: Oliver ở lớp 0 đến 3, 's ở lớp 4 đến 9, Window ở lớp 10 và 11. Xác suất của Window là 0.10, 0.98, 0.49 ở lớp 9, 10, 11">
    <T x={12} y={18} anchor="start" color={MUTED}>dự đoán đứng đầu sau từng lớp</T>
    {LENS.map(([t, p], l) => {
      const x = 12 + l * 73;
      const on = t === 'Window';
      return (
        <g key={l}>
          <Box x={x} y={30} w={69} h={40} t={t} tone={on ? 'green' : 'gray'} size={14.5} />
          <rect x={x + 14} y={188 - p * 86} width={41} height={Math.max(2, p * 86)} rx={4} fill={on ? TONES.green.stroke : '#CBD5E1'} />
          <T x={x + 34} y={180 - p * 86} weight={600} color={on ? TONES.green.text : MUTED}>{p ? p.toFixed(2) : '0'}</T>
          <T x={x + 34} y={210} size={14} weight={600} color={MUTED}>{l === 0 ? 'lớp 0' : l}</T>
        </g>
      );
    })}
    <Note y={238}>Cột là xác suất của "Window"</Note>
  </Fig>
);

const RankFig = () => {
  const py = (r: number) => 30 + (Math.log10(r) / Math.log10(50257)) * 200;
  const px = (l: number) => 120 + l * 64;
  return (
    <Fig h={280} label="Thứ hạng của Window sau từng lớp. Từ 6 902 ở lớp 6 nhảy lên 105 ở lớp 7, rồi hạng 1 từ lớp 10">
      <path d="M 90 20 V 236 H 860" fill="none" stroke="#94A3B8" strokeWidth={1.8} />
      {([[1, '1'], [100, '100'], [10000, '10 000']] as const).map(([r, t]) => <T key={t} x={80} y={py(r) + 5} anchor="end" weight={600} color={MUTED}>{t}</T>)}
      {seq(12).map((l) => <T key={l} x={px(l)} y={256} weight={600} color={l === 7 ? TONES.green.text : MUTED}>{l}</T>)}
      <T x={860} y={276} anchor="end" weight={600} color={MUTED}>sau lớp</T>
      <path d={LENS_RANK.map((r, l) => `${l ? 'L' : 'M'} ${px(l)} ${py(r)}`).join(' ')} fill="none" stroke={DEEP_BLUE} strokeWidth={3} />
      {LENS_RANK.map((r, l) => <circle key={l} cx={px(l)} cy={py(r)} r={l === 7 ? 8 : 5} fill={l === 7 ? TONES.green.stroke : DEEP_BLUE} />)}
      <T x={px(6) - 12} y={py(6902) + 26} color={DEEP_BLUE}>6 902</T>
      <T x={px(7) - 14} y={py(105) - 10} anchor="end" color={TONES.green.text}>105, lớp của head 7.10</T>
      <T x={px(10)} y={py(1) - 12} color={DEEP_BLUE}>1</T>
    </Fig>
  );
};

const HiddenNoteFig = () => {
  const row = (y: number, reader: string, tone: ToneName, out: string, sub: string, good: boolean) => (
    <g>
      <Arrow pts={[[236, 105], [270, 105], [270, y + 28], [306, y + 28]]} />
      <Box x={310} y={y} w={190} h={56} t={reader} tone={tone} size={16} />
      <Arrow pts={[[504, y + 28], [552, y + 28]]} />
      <Box x={556} y={y} w={326} h={56} t={out} sub={sub} tone={good ? 'orange' : 'gray'} size={16} />
    </g>
  );
  return (
    <Fig h={212} label="Phần head 4.11 ghi vào chữ Window. Đọc bằng logit lens ra các chữ vô nghĩa và Oliver hạng 6 059. Head 7.10 đọc thì Oliver hạng 1">
      <Box x={14} y={70} w={220} h={70} t="Phần head 4.11 ghi" sub={'vào chữ "Window"'} tone="orange" size={16} />
      {row(16, 'Logit lens', 'violet', 'imaru, onz, arte, aley', '"Oliver" đứng hạng 6 059', false)}
      {row(138, 'Head 7.10', 'green', 'Oliver', 'đứng hạng 1', true)}
    </Fig>
  );
};

const TunedFig = () => {
  const y2 = 122;
  return (
    <Fig h={196} label="Logit lens đọc thẳng vector sau lớp 16 của Qwen2.5 ra chữ etcode. Tuned lens thêm một phép biến đổi riêng cho lớp đó trước khi đọc">
      {([['Logit lens', 14], ['Tuned lens', y2]] as const).map(([t, y]) => (
        <g key={t}>
          <T x={12} y={y + 32} anchor="start" size={16} color={MUTED}>{t}</T>
          <Box x={120} y={y} w={170} h={52} t="vector sau lớp 16" tone="blue" />
        </g>
      ))}
      <Arrow pts={[[294, 40], [536, 40]]} />
      <Arrow pts={[[294, y2 + 26], [326, y2 + 26]]} />
      <Box x={330} y={y2} w={172} h={52} t="phép biến đổi" sub="train riêng cho lớp 16" tone="amber" />
      <Arrow pts={[[506, y2 + 26], [536, y2 + 26]]} />
      {[14, y2].map((y) => <g key={y}><Box x={540} y={y} w={130} h={52} t="Unembedding" tone="violet" /><Arrow pts={[[674, y + 26], [706, y + 26]]} /></g>)}
      <Box x={710} y={14} w={176} h={52} t="etcode" sub={'"Window" hạng 56 643'} tone="gray" />
      <Box x={710} y={y2} w={176} h={52} t="dự đoán sát hơn" tone="green" />
    </Fig>
  );
};

/** Same numbers as SmallLensFig, read part by part. */
const PartsFig = () => (
  <Fig h={260} label="Đọc tổng sau từng bước được 0, 2, 5. Đọc riêng từng phần được 0, cộng 2, cộng 3, tổng cũng là 5">
    {([['Embedding', 'pink', ['1', '0', '0'], '0', ['1', '0', '0'], '0'], ['Lớp A ghi', 'gray', ['0', '1', '0'], '+2', ['1', '1', '0'], '2'], ['Lớp B ghi', 'gray', ['0', '1', '1'], '+3', ['1', '2', '1'], '5']] as const).map(([t, tone, part, add, sum, score], i) => {
      const x = 190 + i * 236;
      return (
        <g key={t}>
          <T x={x + 88} y={18} size={16}>{t}</T>
          <Vec x={x} y={28} v={part} tone={tone} />
          <T x={x + 88} y={104} size={22} weight={800} color={TONES.green.text}>{add}</T>
          <Vec x={x} y={142} v={sum} tone="blue" />
          <T x={x + 88} y={218} size={22} weight={800} color={DEEP_BLUE}>{score}</T>
        </g>
      );
    })}
    <T x={164} y={58} anchor="end">phần vừa ghi</T>
    <T x={164} y={102} anchor="end" color={TONES.green.text}>điểm của phần đó</T>
    <T x={164} y={172} anchor="end">tổng đến lúc này</T>
    <T x={164} y={216} anchor="end" color={DEEP_BLUE}>logit lens</T>
    <Note y={254}>{ILLUSTRATIVE}. Điểm của "Window", 0 + 2 + 3 = 5</Note>
  </Fig>
);

const LENS_SLIDES = {
  'll-when': slide(<>GPT-2 chỉ đưa ra dự đoán sau lớp cuối. Ta muốn biết <B>sau từng lớp</B> nó đã nghiêng về chữ nào.</>, <WhenFig />),
  'll-directions': slide(<>Nhắc lại cách mô hình đọc vector cuối. Nó nhân vector đó với <B>hướng của từng token</B> trong từ điển để ra điểm, gọi là logit.</>, <DirectionsFig />),
  'll-early': slide(<>Vector ở giữa mô hình cũng có 768 số như vector cuối. Vậy ta <B>đem nó nhân với cùng các hướng đó</B>, như thể mô hình dừng ở đây.</>, <EarlyFig />),
  'll-small': slide(<>Giả sử vector chỉ có 3 số. Mỗi lớp cộng thêm một phần vào vector, và điểm của "Window" <B>tăng dần</B> từ 0 lên 5.</>, <SmallLensFig />),
  'll-gpt2': slide(<>Cách đọc này gọi là <B>logit lens</B>. Trên câu Oliver, GPT-2 vẫn đoán "'s" cho tới lớp 9, sau lớp 10 mới chuyển sang "Window".</>, <LensFig />),
  'll-rank': slide(<>Xác suất che mất những gì đang lớn dần. Nhìn <B>thứ hạng</B>, "Window" đã nhảy từ 6 902 lên 105 ngay ở lớp 7.</>, <RankFig />),
  'll-hidden': slide(<>Logit lens không đọc được mọi thứ. Phần head 4.11 ghi vào chữ "Window" trông như <B>chữ vô nghĩa</B>, nhưng head 7.10 lại đọc ra "Oliver".</>, <HiddenNoteFig />),
  'll-tuned': slide(<>Với Qwen2.5, logit lens chỉ ra chữ vô nghĩa cho tới gần cuối. <B>Tuned lens</B> của Belrose và cộng sự (2023) train thêm một phép biến đổi nhỏ cho từng lớp để sửa điều này.</>, <TunedFig />),
  'll-parts': slide(<>Logit lens đọc tổng. Đọc riêng phần mỗi khối ghi thì gọi là <B>direct logit attribution</B>, chính là phép chia công ở chương 1.</>, <PartsFig />),
  'll-sources': slide(<>Hai cách đọc này được dùng lại nhiều lần ở các chương sau.</>, <Sources items={[
    ['nostalgebraist, 2020', 'interpreting GPT: the logit lens'],
    ['Belrose và cộng sự, 2023', 'Eliciting Latent Predictions from Transformers with the Tuned Lens'],
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits. Tách điểm của một từ theo từng khối'],
  ]} />),
};

// ── 2.6 QK circuit và OV circuit ──
// Toy vectors have one number per word: Oliver, Window, went.

const OppositeFig = () => {
  const bar = (y: number, v: number, tone: ToneName, t: string) => (
    <g>
      <path d={`M 450 ${y - 6} V ${y + 36}`} stroke="#94A3B8" strokeWidth={1.8} />
      <rect x={v > 0 ? 450 : 450 + v * 130} y={y} width={Math.abs(v) * 130} height={30} rx={6} fill={TONES[tone].stroke} />
      <T x={v > 0 ? 450 + v * 130 + 12 : 462} y={y + 21} anchor="start" size={17} weight={800} color={TONES[tone].text}>{t}</T>
    </g>
  );
  return (
    <Fig h={392} label="Head 7.10 nhìn hai chữ Window với tổng 0.96 và đẩy Window lên 1.02. Head 11.10 cũng nhìn hai chữ đó với tổng 0.54 nhưng đẩy Window xuống 1.32">
      {bar(6, 1.02, 'green', 'head 7.10 đẩy "Window" +1.02')}
      <Look from={15} to={3} y={176} h={130} w={2} label="0.16" />
      <Look from={15} to={10} y={176} h={64} w={6} label="0.80" />
      <SentenceRow y={178} tones={{ 3: 'gray', 10: 'gray', 15: 'blue' }} fade />
      <Look from={15} to={3} y={214} h={130} w={4} label="0.39" tone="red" below />
      <Look from={15} to={10} y={214} h={64} w={2} label="0.15" tone="red" below />
      {bar(350, -1.32, 'red', 'head 11.10 đẩy "Window" −1.32')}
    </Fig>
  );
};

const TwoJobsFig = () => {
  const row = (y: number, m: React.ReactNode, name: string, does: string, tone: ToneName) => (
    <g>
      <Box x={14} y={y} w={180} h={62} t={m} tone={tone} size={19} />
      <Arrow pts={[[198, y + 31], [256, y + 31]]} />
      <Box x={260} y={y} w={300} h={62} t={does} sub={name} tone={tone} size={17} />
    </g>
  );
  return (
    <Fig h={202} label="W_Q và W_K quyết định nhìn đâu, gọi là QK circuit. W_V và W_O quyết định mang gì về, gọi là OV circuit">
      {row(10, <><Mat k="Q" />, <Mat k="K" /></>, 'QK circuit', 'nhìn vào token nào', 'blue')}
      {row(102, <><Mat k="V" />, <Mat k="O" /></>, 'OV circuit', 'mang gì từ token đó về', 'green')}
      <Arrow pts={[[564, 41], [620, 41], [620, 72], [656, 72]]} color={TONES.blue.stroke} />
      <Arrow pts={[[564, 133], [620, 133], [620, 102], [656, 102]]} color={TONES.green.stroke} />
      <Box x={660} y={54} w={226} h={66} t="phần head ghi" sub="vào residual stream" tone="plain" size={17} />
      <Note y={192}><Mat k="O" /> đưa 64 số của head trở lại 768 số của residual stream</Note>
    </Fig>
  );
};

const PairScoreFig = () => {
  const words = ['Oliver', 'Window', 'went', 'Oliver'];
  const xs = [150, 350, 550, 750];
  const vec = [['1', '0', '0'], ['0', '1', '0'], ['0', '0', '1'], ['1', '0', '0']];
  const key = [['3', '0'], ['0', '3'], ['−1', '−1'], ['3', '0']];
  const score = ['9', '0', '−3', '9'];
  return (
    <Fig h={332} label="Query của Oliver cuối là 3, 0. Nhân với key của bốn token được 9, 0, trừ 3 và 9">
      {words.map((t, i) => (
        <g key={i}>
          <Box x={xs[i] - 50} y={4} w={100} h={36} t={t} tone={i === 3 ? 'blue' : 'plain'} size={16} />
          <Vec x={xs[i] - 70} y={50} v={vec[i]} tone="gray" pitch={44} />
          <Down x={xs[i]} y1={100} y2={132} />
          <Vec x={xs[i] - 48} y={136} v={key[i]} tone="sky" pitch={44} />
          <Down x={xs[i]} y1={186} y2={254} />
          <Box x={xs[i] - 36} y={258} w={72} h={42} t={score[i]} tone={score[i] === '9' ? 'blue' : 'gray'} size={20} />
        </g>
      ))}
      <T x={62} y={122} anchor="end" color={MUTED}><Mat k="K" /></T>
      <T x={62} y={166} anchor="end">key</T>
      <T x={62} y={286} anchor="end">điểm</T>
      <rect x={90} y={204} width={730} height={34} rx={11} fill={TONES.blue.fill} stroke={DEEP_BLUE} strokeWidth={1.6} />
      <T x={455} y={227} size={16} color={DEEP_BLUE}>nhân với query (3, 0) của "Oliver" cuối, tính bằng <Mat k="Q" /></T>
      <Note y={324}>{ILLUSTRATIVE}. Ô đầu là 3×3 + 0×0 = 9</Note>
    </Fig>
  );
};

const TOY = ['Oliver', 'Window', 'went'];
const TOY_QK = [[9, 0, -3], [0, 9, -3], [-3, -3, 2]];
const minus = (v: number | string) => String(v).replace('-', '−');

const ToyTableFig = () => (
  <Fig h={234} label="Bảng điểm 3 nhân 3. Đường chéo là 9, 9, 2, lớn nhất trong từng hàng">
    <T x={330} y={16} weight={600} color={MUTED}>chữ được nhìn</T>
    <Grid x={190} y={48} rows={3} cols={3} cw={90} ch={46} rowLabels={TOY} colLabels={TOY} size={18} cell={(i, j) => ({ t: minus(TOY_QK[i][j]), fill: heat(Math.max(0, TOY_QK[i][j]) / 12), ring: i === j ? DEEP_BLUE : undefined })} />
    <T x={50} y={124} weight={600} color={MUTED}>chữ đang đọc</T>
    <Arrow pts={[[486, 122], [540, 122]]} />
    <Box x={546} y={88} w={330} h={68} t="Head này nhìn chữ giống" sub="với chữ đang đọc" tone="blue" size={17} />
    <Note y={226}>{ILLUSTRATIVE}</Note>
  </Fig>
);

/** QK of head 0.5, score minus the mean of its row. Output of lab 2.7. */
const QK05_WORDS = ['Oliver', 'Window', 'went', 'school', 'Today'];
const QK05 = [
  [24.7, -5.7, -6.5, -7.6, -4.9],
  [-3.6, 22.2, -13.7, -4.9, -0.1],
  [-3.3, -13.3, 24.9, -2.6, -5.7],
  [-6.3, -7.2, -5.5, 20.5, -1.5],
  [-5.8, -5.0, -7.4, -1.7, 19.9],
];
const QK05_MAX = 24.9;

const RealQkFig = () => (
  <Fig h={272} label="Bảng QK của head 0.5 đậm nhất trên đường chéo. Khi chạy câu Oliver, head này dành 0.49 và 0.28 cho hai chữ Oliver trước, 0.22 cho chính nó">
    <Grid x={84} y={30} rows={5} cols={5} cw={76} ch={38} rowLabels={QK05_WORDS} colLabels={QK05_WORDS} cell={(i, j) => ({ t: minus(QK05[i][j].toFixed(1)), fill: heat(Math.max(0, QK05[i][j]) / QK05_MAX), color: QK05[i][j] / QK05_MAX > 0.75 ? '#FFFFFF' : DARK_INK })} />
    <T x={708} y={44} size={16}>Khi chạy, từ "Oliver" cuối</T>
    <Bars x={526} y={66} labelW={134} w={170} h={30} gap={14} full={0.6} items={[['"Oliver" đầu', 0.49], ['"Oliver" thứ hai', 0.28], ['chính nó', 0.22]]} />
    <Note y={264}>Số trong ô là điểm so với trung bình của hàng</Note>
  </Fig>
);

const OvStepFig = () => {
  const row = (y: number, out: string, label: string, tone: ToneName) => (
    <g>
      <Arrow pts={[[498, 100], [526, 100], [526, y + 23], [552, y + 23]]} />
      <Vec x={556} y={y} v={['0', out, '0']} tone={tone} pitch={50} />
      <Arrow pts={[[718, y + 23], [746, y + 23]]} />
      <Box x={750} y={y - 4} w={146} h={54} t={label} sub={'điểm "Window"'} tone={tone} size={16.5} />
    </g>
  );
  return (
    <Fig h={214} label="Từ vector của Window, W_V cho ra 0, 2. W_O của head thứ nhất biến thành cộng 2 điểm cho Window, W_O của head thứ hai biến thành trừ 2 điểm">
      <T x={92} y={62} color={MUTED}>"Window"</T>
      <Vec x={14} y={77} v={['0', '1', '0']} tone="gray" pitch={50} />
      <Arrow pts={[[176, 100], [366, 100]]} />
      <T x={270} y={90} color={MUTED}><tspan>nhân </tspan><Mat k="V" /></T>
      <Vec x={384} y={77} v={['0', '2']} tone="sky" pitch={50} />
      <T x={636} y={20} color={MUTED}><tspan>nhân </tspan><Mat k="O" /></T>
      {row(34, '2', '+2', 'green')}
      {row(120, '−2', '−2', 'red')}
      <Note y={206}>{ILLUSTRATIVE}. Hai head có cùng <Mat k="V" /> nhưng khác <Mat k="O" /></Note>
    </Fig>
  );
};

/** OV of two heads: row is the token looked at, column is the token whose score changes. */
const OV_WORDS = ['Window', 'Lake', 'Bridge', 'Cloud'];
const OV710 = [[28.8, -3.9, 8.1, 0.6], [-8.7, 29.9, 1.3, 0.1], [8.8, -0.8, 28.8, 10.3], [-0.9, -2, 8.6, 24.1]];
const OV1110 = [[-95, -10, -38, -49], [-8, -128, 1, -49], [-44, -12, -103, -40], [-43, -40, -29, -98]];
const signed = (v: number, max: number) => (v >= 0 ? `rgba(127, 178, 122, ${(0.08 + 0.72 * v / max).toFixed(2)})` : `rgba(220, 107, 107, ${(0.08 - 0.62 * v / max).toFixed(2)})`);

const OvTablesFig = () => (
  <Fig h={290} label="Bảng OV của head 7.10 có đường chéo dương từ 24 đến 30. Bảng của head 11.10 có đường chéo âm từ trừ 95 đến trừ 128">
    {([[OV710, 88, 30, 'Head 7.10 chép', 'green'], [OV1110, 540, 128, 'Head 11.10 chặn', 'red']] as const).map(([m, x, max, t, tone]) => (
      <g key={t}>
        <T x={x + 164} y={18} size={17} weight={800} color={TONES[tone].text}>{t}</T>
        <Grid x={x} y={54} rows={4} cols={4} cw={78} ch={42} rowLabels={OV_WORDS} colLabels={OV_WORDS} cell={(i, j) => ({ t: minus(m[i][j]), fill: signed(m[i][j], max) })} />
      </g>
    ))}
    <Note y={264}>Hàng là chữ được nhìn, cột là chữ được cộng hay trừ điểm</Note>
    <Note y={284}>Mỗi bảng có thang màu riêng, độ lớn không so được giữa hai head</Note>
  </Fig>
);

const MissingFig = () => {
  const score = [-4.2, 0.7, 1.4, 2.2, -0.1];
  const seen = [0, 0.96, 0, 0, 0];
  return (
    <Fig h={176} label="Theo bảng QK, từ Oliver head 7.10 cho Window 0.7 điểm, thấp hơn went và school. Khi chạy thật nó dành 0.96 chú ý cho Window">
      <Grid x={250} y={36} rows={1} cols={5} cw={110} ch={46} colLabels={QK05_WORDS} size={18} cell={(_, j) => ({ t: minus(score[j]), fill: heat(Math.max(0, score[j]) / 6) })} />
      <Grid x={250} y={98} rows={1} cols={5} cw={110} ch={46} size={18} cell={(_, j) => ({ t: seen[j].toFixed(2), fill: seen[j] ? TONES.green.stroke : '#F1F5F9', color: seen[j] ? '#FFFFFF' : DARK_INK })} />
      <T x={232} y={65} anchor="end" size={16}>điểm theo bảng QK</T>
      <T x={232} y={127} anchor="end" size={16}>chú ý khi chạy câu</T>
      <Note y={170}>Chữ đang đọc là "Oliver" cuối. Điểm so với trung bình của năm chữ này</Note>
    </Fig>
  );
};

const QKOV_SLIDES = {
  'ov-opposite': slide(<>Ở chữ "Oliver" cuối, head 7.10 và head 11.10 <B>cùng nhìn "Window"</B>. Một head đẩy "Window" lên, head kia đẩy xuống.</>, <OppositeFig />),
  'ov-two-jobs': slide(<>Bốn ma trận của một head chia thành <B>hai cặp</B>, mỗi cặp lo một việc. Cách chia này của Elhage và cộng sự (2021).</>, <TwoJobsFig />),
  'ov-pair': slide(<>Token đang đọc nhân với W<sub>Q</sub> ra query, token được nhìn nhân với W<sub>K</sub> ra key. <B>Tích của hai vector</B> là điểm của cặp đó.</>, <PairScoreFig />),
  'ov-toy-table': slide(<>W<sub>Q</sub> và W<sub>K</sub> không đổi khi ta đổi câu. Vậy có thể <B>tính sẵn điểm cho mọi cặp token</B> mà chưa cần câu nào.</>, <ToyTableFig />),
  'ov-qk-cells': slide(<>Bảng thật của head 0.5 cũng <B>đậm trên đường chéo</B>. Từ bảng ta đoán head này tìm từ trùng, và khi chạy câu Oliver nó làm đúng như vậy.</>, <RealQkFig />),
  'ov-step': slide(<>Giả sử hai head cùng nhìn "Window". W<sub>V</sub> và W<sub>O</sub> biến vector đó thành <B>phần được ghi ra</B>, và phần này có thể cùng chiều hoặc ngược chiều với "Window".</>, <OvStepFig />),
  'ov-two-tables': slide(<>Đây là bảng OV thật. Head 7.10 <B>chép</B> chữ nó nhìn, head 11.10 <B>chặn</B> chữ nó nhìn.</>, <OvTablesFig />),
  'ov-formula': slide(<>Cả hai bảng chỉ cần <B>phép nhân với ma trận cố định</B>. Câu chỉ quyết định những token nào có mặt để head chọn.</>, (
    <div className="space-y-6">
      <Formula tex="\text{QK} = x_a\, W_Q\, W_K^{\top}\, x_b^{\top}" />
      <Formula tex="\text{OV} = x_b\, W_V\, W_O\, W_U" />
      <Table size={16} head={['Bảng', 'Cần gì', 'Cho ra gì']} rows={[
        ['QK', 'Token đang đọc a và token được nhìn b', 'Một điểm cho cặp đó'],
        ['OV', 'Token được nhìn b', 'Điểm cộng hay trừ cho cả 50 257 token'],
      ]} />
    </div>
  )),
  'ov-missing': slide(<>Bảng QK của head 7.10 <B>không hề chỉ ra "Window"</B> khi đang đọc "Oliver". Vậy mà trong câu, nó dành 0.96 chú ý cho chữ này.</>, <MissingFig />),
  'ov-sources': slide(<>Chương 3 giải thích chỗ còn thiếu. Cách tách QK và OV lấy từ nguồn thứ nhất.</>, <Sources items={[
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits'],
    ['McDougall và cộng sự, 2023', 'Copy Suppression, Comprehensively Understanding an Attention Head. Nghiên cứu head 10.7, gặp ở lab sau'],
  ]} />),
};

export const ATTENTION_SLIDES = { ...IN_CONTEXT_SLIDES, ...HEAD_SLIDES, ...LENS_SLIDES, ...QKOV_SLIDES };
