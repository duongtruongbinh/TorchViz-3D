// Chapter 6: reading a concept with a probe, concepts as directions, steering, and the refusal direction.
// Numbers about GPT-2 and Qwen2.5 were measured (labs 6.3 and 6.6 and the course design scripts) unless a paper is cited.
import { Arrow, B, Bars, Box, Compare, DEEP_BLUE, Down, Fig, MUTED, Plus, slide, Sources, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { Hot, Note, TableNote } from './shared';

const Dot = ({ x, y, tone, r = 8 }: { x: number; y: number; tone: ToneName; r?: number }) => <circle cx={x} cy={y} r={r} fill={TONES[tone].stroke} opacity={0.85} />;

// ── 6.1 Probing ──

const AskFig = () => (
  <Fig h={206} label="Hai câu nhận xét phim đi vào GPT-2 thành hai vector. Hỏi vector đó câu này khen hay chê">
    {([['a stirring, funny … re-imagining', 'cảm động, hài hước', ['0.4', '−1.2', '…'], 8], ['reassembled from the cutting room floor', 'như ghép từ phim bỏ đi', ['−0.7', '0.3', '…'], 108]] as const).map(([t, sub, v, y]) => (
      <g key={t}>
        <Box x={8} y={y} w={336} h={64} t={t} sub={sub} size={14} />
        <Arrow pts={[[350, y + 32], [398, y + 32]]} />
        <Vec x={406} y={y + 11} v={v} pitch={56} />
        <Arrow pts={[[590, y + 32], [638, y + 32]]} color={DEEP_BLUE} />
        <Box x={646} y={y + 6} w={236} h={52} t="khen hay chê" tone="blue" size={18} dash />
      </g>
    ))}
    <Note y={200}>Số trong vector chỉ để minh họa</Note>
  </Fig>
);

const PRAISE = [[560, 60], [606, 92], [536, 26], [640, 48], [600, 132], [500, 56], [660, 108], [648, 142]] as const;
const BLAME = [[330, 190], [286, 160], [372, 214], [250, 212], [306, 230], [400, 178], [350, 152], [272, 118]] as const;

const LineFig = () => (
  <Fig h={296} label="Chấm xanh là câu khen, chấm cam là câu chê, một đường thẳng tách hai nhóm. Câu mới nằm phía xanh nên đoán là khen">
    {PRAISE.map(([x, y]) => <Dot key={`${x}`} x={x} y={y} tone="blue" />)}
    {BLAME.map(([x, y]) => <Dot key={`${x}`} x={x} y={y} tone="orange" />)}
    <path d="M 372 18 L 540 240" stroke="#475569" strokeWidth={3} />
    <Arrow pts={[[456, 129], [526, 76]]} color={DEEP_BLUE} width={4} />
    <T x={500} y={132} anchor="start" size={16} weight={800} color={DEEP_BLUE}>hướng w</T>
    <circle cx={616} cy={176} r={9} fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth={3} />
    <T x={634} y={182} anchor="start" size={16}>câu mới</T>
    <T x={700} y={54} anchor="start" size={17} weight={800} color={DEEP_BLUE}>khen</T>
    <T x={216} y={186} anchor="end" size={17} weight={800} color={TONES.orange.text}>chê</T>
    <T x={450} y={268} size={17}>điểm = vector · w + b, dương thì đoán là khen</T>
    <Note y={290}>Hình chỉ để minh họa</Note>
  </Fig>
);

export const ProbeFig = () => (
  <Fig h={196} label="Ở mỗi lớp, một probe đọc residual stream. Mũi tên chỉ đi từ mô hình ra probe">
    <Arrow pts={[[20, 150], [880, 150]]} width={6} />
    {[0, 3, 6, 9, 11].map((l, i) => {
      const x = 40 + i * 168;
      return (
        <g key={l}>
          <Box x={x} y={124} w={120} h={52} t={`Lớp ${l}`} tone="gray" size={17} />
          <Down x={x + 60} y1={118} y2={72} color={DEEP_BLUE} dash="6 5" />
          <Box x={x + 10} y={22} w={100} h={44} t="probe" tone="blue" size={16} rx={22} />
        </g>
      );
    })}
  </Fig>
);

const ControlFig = () => {
  const bar = (y: number, v: number, t: string, tone: ToneName) => (
    <g key={t + y}>
      <T x={330} y={y + 20} anchor="end" weight={600}>{t}</T>
      <rect x={342} y={y} width={v * 3.6} height={28} rx={8} fill={TONES[tone].stroke} opacity={0.78} />
      <T x={350 + v * 3.6} y={y + 20} anchor="start" weight={800} color={TONES[tone].text}>{`${v}%`}</T>
    </g>
  );
  return (
    <Fig h={236} label="Probe đường thẳng đoán từ loại đúng 97.2%, nhãn bốc thăm 71.2%. Probe nhiều lớp đoán từ loại 97.3%, nhãn bốc thăm 92.8%">
      {([['Đường thẳng', 97.2, 71.2, '26.0', 8], ['MLP một lớp ẩn', 97.3, 92.8, '4.5', 116]] as const).map(([t, a, b, d, y]) => (
        <g key={t}>
          <T x={20} y={y + 42} anchor="start" size={18} weight={800} color={DEEP_BLUE}>{t}</T>
          {bar(y, a, 'từ loại', 'blue')}
          {bar(y + 38, b, 'nhãn bốc thăm', 'orange')}
          <T x={870} y={y + 42} anchor="end" size={18} weight={800}>{`chênh ${d}`}</T>
        </g>
      ))}
      <Note y={228}>Hewitt và Liang, 2019, đo trên mô hình ELMo</Note>
    </Fig>
  );
};

export const PROBE_SLIDES = {
  'pb-ask': slide(<>SAE đưa ra hàng nghìn latent rồi ta mới đi đặt tên. Nếu đã có sẵn câu hỏi, như câu này khen hay chê, thì có thể <B>hỏi thẳng</B> vector của mô hình.</>, <AskFig />),
  'pb-line': slide(<>Lấy vector của nhiều câu đã biết khen hay chê, rồi tìm <B>một đường thẳng</B> tách hai nhóm. Câu mới rơi bên nào thì đoán bên đó.</>, <LineFig />),
  'pb-name': slide(<>Bộ phân loại nhỏ này gọi là <B>probe</B>. Alain và Bengio (2016) ví nó như nhiệt kế, đọc ở từng lớp mà không thay đổi gì trong mô hình.</>, <ProbeFig />),
  'pb-memorize': slide(<>Hewitt và Liang (2019) bắt probe đoán một nhãn <B>bốc thăm ngẫu nhiên</B>. Nhãn này không có trong mô hình, nên đoán được là do probe tự học thuộc.</>, (
    <div>
      <Table size={17} head={['Từ', 'Từ loại thật', 'Nhãn bốc thăm']} rows={([['The', 'mạo từ', '10'], ['cat', 'danh từ', '37'], ['ran', 'động từ quá khứ', '10'], ['dog', 'danh từ', '15']] as const).map(([a, b, c]) => [a, b, <Hot key="c" tone="orange">{c}</Hot>])} />
      <TableNote>Mỗi từ giữ một nhãn ở mọi câu</TableNote>
    </div>
  )),
  'pb-simple': slide(<>Hai probe đoán từ loại đúng như nhau. Nhưng probe nhiều lớp cũng đoán được nhãn bốc thăm, nên điểm cao của nó <B>ít nói lên điều gì</B> về mô hình.</>, <ControlFig />),
  'pb-untrained': slide(<>Một mốc nữa là GPT-2 với <B>trọng số ngẫu nhiên</B>. Cùng loại probe ở đó chỉ hơn đoán bừa chút ít, nên phần chênh là thứ GPT-2 học được khi train.</>, (
    <Fig h={168} label="Đoán bừa đúng 52%, GPT-2 trọng số ngẫu nhiên 53%, GPT-2 đã train 81%">
      <Bars x={40} y={6} labelW={270} w={460} h={32} gap={10} best={2} tone="gray" bestTone="blue" fmt={(v) => `${Math.round(v * 100)}%`} items={[['Đoán bừa', 0.52], ['GPT-2 trọng số ngẫu nhiên', 0.53], ['GPT-2 đã train', 0.81]]} />
      <Note y={156}>Đo trước lớp 7, trên 400 câu nhận xét phim. Lab 6.3 làm lại phép đo này</Note>
    </Fig>
  )),
  'pb-used': slide(<>Marks và Tegmark (2023) tìm hướng "đúng hay sai" bằng hai cách, đọc đúng gần như nhau. Nhưng khi đẩy vector, một hướng <B>đổi rất ít</B> câu trả lời.</>, (
    <Fig h={176} label="Đẩy câu sai sang đúng. Hướng của logistic regression cho 0.13, hướng hiệu hai trung bình cho 0.77">
      <T x={450} y={16} color={MUTED}>đẩy câu sai sang đúng, mức mô hình đổi ý</T>
      <Bars x={40} y={34} labelW={240} w={480} h={34} gap={12} full={1} best={1} tone="orange" bestTone="blue" items={[['Logistic regression', 0.13], ['Hiệu hai trung bình', 0.77]]} />
      <Note y={144}>0 là không đổi, 1 là tin như một câu đúng thật. LLaMA-2 13B, tìm hướng từ câu về thành phố,</Note>
      <Note y={164}>thử trên câu dịch tiếng Tây Ban Nha. Ở bản 70B thì hai cách gần bằng nhau</Note>
    </Fig>
  )),
  'pb-sources': slide(<>Các số về GPT-2 được <B>đo ở lab 6.3</B>.</>, (
    <Sources items={[
      ['Alain và Bengio, 2016', 'Understanding intermediate layers using linear classifier probes'],
      ['Hewitt và Liang, 2019', 'Designing and Interpreting Probes with Control Tasks'],
      ['Marks và Tegmark, 2023', 'The Geometry of Truth'],
    ]} />
  )),
};

// ── 6.2 Khái niệm là một hướng ──

const mid = (ps: ReadonlyArray<readonly [number, number]>) => [ps.reduce((s, p) => s + p[0], 0) / ps.length, ps.reduce((s, p) => s + p[1], 0) / ps.length] as const;

const MeansFig = () => {
  const [a, b] = [mid(BLAME), mid(PRAISE)];
  return (
    <Fig h={276} label="Chấm cam là từ chê, chấm xanh là từ khen. Mũi tên từ trung bình nhóm chê tới trung bình nhóm khen là hướng cảm xúc">
      {PRAISE.map(([x, y]) => <Dot key={x} x={x} y={y} tone="blue" />)}
      {BLAME.map(([x, y]) => <Dot key={x} x={x} y={y} tone="orange" />)}
      <Arrow pts={[a, b]} color={DEEP_BLUE} width={5} />
      {([[a, 'trung bình nhóm chê', 'orange', -26, 'end'], [b, 'trung bình nhóm khen', 'blue', 110, 'start']] as const).map(([[x, y], t, tone, dx, anchor]) => (
        <g key={t}>
          <path d={`M ${x - 12} ${y} H ${x + 12} M ${x} ${y - 12} V ${y + 12}`} stroke={TONES[tone].text} strokeWidth={5} />
          <T x={anchor === 'end' ? 226 : x + dx} y={y + 6} anchor={anchor} size={16} color={TONES[tone].text}>{t}</T>
        </g>
      ))}
      <T x={472} y={176} anchor="start" size={18} weight={800} color={DEEP_BLUE}>hướng cảm xúc</T>
      <Note y={268}>Hình chỉ để minh họa</Note>
    </Fig>
  );
};

const WORDS: ReadonlyArray<readonly [string, ToneName, ReadonlyArray<readonly [string, number]>]> = [
  ['Từ khen', 'blue', [['amazing', 0.5], ['pleasant', 0.64], ['brilliant', 0.66], ['delightful', 0.68], ['fantastic', 0.73], ['perfect', 0.89]]],
  ['Từ trung tính', 'gray', [['wooden', -0.1], ['short', 0.03], ['Italian', 0.11], ['long', 0.13], ['blue', 0.16], ['early', 0.42]]],
  ['Từ chê', 'orange', [['painful', -1.26], ['disgusting', -1.16], ['dreadful', -1.07], ['worst', -0.72], ['boring', -0.64], ['disappointing', -0.59]]],
];

const WordsFig = () => {
  const px = (v: number) => 540 + v * 255;
  return (
    <Fig h={304} label="Các từ chưa dùng khi tìm hướng. Từ khen nằm từ 0.50 đến 0.89, từ trung tính từ −0.10 đến 0.42, từ chê từ −1.26 đến −0.59">
      <path d={`M ${px(0)} 6 V 246`} stroke="#94A3B8" strokeWidth={1.8} strokeDasharray="6 5" />
      {WORDS.map(([t, tone, ws], i) => {
        const y = 44 + i * 80;
        // Neutral words start right of the dashed line, so that it does not cross them
        const label = tone === 'gray' ? ({ x: px(0) + 10, anchor: 'start' } as const) : { x: px((ws[0][1] + ws[5][1]) / 2) };
        return (
          <g key={t}>
            <T x={8} y={y + 6} anchor="start" size={16} weight={800} color={TONES[tone].text}>{t}</T>
            <path d={`M ${px(-1.32)} ${y} H ${px(1.1)}`} stroke="#E2E8F0" strokeWidth={2} />
            {ws.map(([w, v]) => <Dot key={w} x={px(v)} y={y} tone={tone} r={7} />)}
            <T {...label} y={y - 16} size={14} weight={600} color={TONES[tone].text}>{ws.slice(0, 3).map(([w]) => w).join(', ')}</T>
            <T {...label} y={y + 27} size={14} weight={600} color={TONES[tone].text}>{ws.slice(3).map(([w]) => w).join(', ')}</T>
          </g>
        );
      })}
      {([[-1, 'trung bình nhóm chê'], [0, 'giữa'], [1, 'trung bình nhóm khen']] as const).map(([v, t]) => <T key={v} x={px(v)} y={268} size={14} weight={600} color={MUTED}>{t}</T>)}
      <Note y={298}>GPT-2 small, trước lớp 6. Theo một hướng ngẫu nhiên thì 12 từ khen và chê đều nằm từ −0.27 đến 0.04</Note>
    </Fig>
  );
};

const DAYS = [['Thứ Hai', -1.6, 13], ['Thứ Ba', -11.1, 9.6], ['Thứ Tư', -14.6, -0.1], ['Thứ Năm', -10.1, -12.2], ['Thứ Sáu', 3.5, -13.6], ['Thứ Bảy', 17.2, -5.7], ['Chủ nhật', 16.7, 8.9]] as const;

const DaysFig = () => {
  const at = (a: number, b: number) => [440 + a * 11, 146 - b * 8.6] as const;
  return (
    <Fig h={326} label="Bảy ngày trong tuần nhìn theo hai hướng chính xếp thành vòng đúng thứ tự, Chủ nhật nằm cạnh thứ Hai">
      <path d={`${DAYS.map(([, a, b], i) => `${i ? 'L' : 'M'} ${at(a, b).join(' ')}`).join(' ')} Z`} fill={TONES.blue.fill} stroke="#9DB8D6" strokeWidth={3} strokeLinejoin="round" />
      {DAYS.map(([t, a, b]) => {
        const [x, y] = at(a, b);
        const side = Math.abs(a) > 8;
        return (
          <g key={t}>
            <circle cx={x} cy={y} r={8} fill={DEEP_BLUE} />
            <T x={side ? x + (a > 0 ? 18 : -18) : x} y={side ? y + 6 : y + (b > 0 ? -16 : 28)} anchor={side ? (a > 0 ? 'start' : 'end') : 'middle'} size={17} weight={800} color={DEEP_BLUE}>{t}</T>
          </g>
        );
      })}
      <Note y={320}>GPT-2 small, trước lớp 7, trung bình 8 câu. Hai hướng này giữ 68% khác biệt giữa các ngày</Note>
    </Fig>
  );
};

const FlatFig = () => {
  const px = (v: number) => 420 + v * 23;
  return (
    <Fig h={176} label="Chỉ giữ một hướng, các ngày nằm theo thứ tự thứ Tư, thứ Ba, thứ Năm, thứ Hai, thứ Sáu, Chủ nhật, thứ Bảy">
      <path d={`M ${px(-17)} 80 H ${px(19.4)}`} stroke="#94A3B8" strokeWidth={2.4} />
      {[...DAYS].sort((a, b) => a[1] - b[1]).map(([t, v], i) => {
        const hot = t === 'Thứ Hai' || t === 'Thứ Sáu';
        const tone = hot ? 'orange' : 'blue';
        return (
          <g key={t}>
            <circle cx={px(v)} cy={80} r={9} fill={TONES[tone].stroke} />
            <T x={px(v)} y={i % 2 ? 118 : 56} size={16} weight={800} color={TONES[tone].text}>{t}</T>
          </g>
        );
      })}
      <Note y={164}>Giá trị theo hướng chính thứ nhất của trang trước</Note>
    </Fig>
  );
};

export const CONCEPT_SLIDES = {
  'cd-means': slide(<>Cách tìm hướng đơn giản nhất không cần train. Lấy trung bình vector của các từ khen, <B>trừ đi</B> trung bình của các từ chê.</>, <MeansFig />),
  'cd-words': slide(<>Ta tìm hướng bằng 8 từ khen và 8 từ chê, rồi thử các từ <B>chưa dùng</B>. Từ khen nằm bên phải, từ chê bên trái, từ trung tính ở giữa.</>, <WordsFig />),
  'cd-same': slide(<>Tigges và cộng sự (2023) tìm hướng cảm xúc bằng nhiều cách. Các hướng tìm được <B>gần trùng nhau</B>, còn hướng ngẫu nhiên thì vuông góc.</>, (
    <Fig h={244} label="Cosine với hướng hiệu hai trung bình. Logistic regression 0.99, PCA 0.95, DAS 0.87, K-means 0.83, hướng ngẫu nhiên 0.01">
      <T x={450} y={16} color={MUTED}>cosine với hướng hiệu hai trung bình</T>
      <Bars x={60} y={32} labelW={210} w={470} h={28} gap={9} best={[0, 1, 2, 3]} tone="gray" bestTone="blue" items={[['Logistic regression', 0.99], ['PCA', 0.95], ['DAS', 0.87], ['K-means', 0.83], ['Hướng ngẫu nhiên', 0.01]]} />
      <Note y={234}>GPT-2 small, lớp đầu</Note>
    </Fig>
  )),
  'cd-comma': slide(<>Xóa hướng này khỏi mô hình thì khả năng đoán khen chê mất <B>76%</B>. Gần một nửa số đó mất chỉ vì xóa ở dấu phẩy, là chữ không có cảm xúc.</>, (
    <Fig h={152} label="Phần khả năng bị mất. Xóa ở mọi token 76%, chỉ xóa ở dấu phẩy 36%">
      <Bars x={60} y={8} labelW={240} w={460} h={34} gap={12} full={1} best={[0, 1]} tone="blue" bestTone="blue" fmt={(v) => `${Math.round(v * 100)}%`} items={[['Xóa ở mọi token', 0.76], ['Chỉ xóa ở dấu phẩy', 0.36]]} />
      <Note y={122}>Phần độ chính xác vượt trên đoán bừa bị mất, Pythia 2.8B, các câu có dấu phẩy.</Note>
      <Note y={142}>Xóa một hướng ngẫu nhiên thì gần như không đổi</Note>
    </Fig>
  )),
  'cd-others': slide(<>Vài khái niệm khác cũng đọc được bằng hướng thẳng. Chỉ khi <B>can thiệp</B> mà mô hình đổi theo, ta mới biết nó dùng hướng đó.</>, (
    <div>
      <Table size={16} head={['Khái niệm', 'Đọc được', 'Can thiệp']} rows={[
        ['Nơi chốn', 'vĩ độ và kinh độ, R² = 0.91, Llama-2 70B', 'chỉ thử tắt vài neuron, ở Llama-2 7B'],
        ['Đúng hay sai', 'tách thẳng được ở mô hình đủ lớn', <>đẩy câu sai sang đúng, đổi được <Hot key="t">0.81</Hot> trên thang 0 đến 1, LLaMA-2 70B</>],
      ]} />
      <TableNote>Gurnee và Tegmark, 2023. Marks và Tegmark, 2023</TableNote>
    </div>
  )),
  'cd-days': slide(<>Lấy vector trung bình của bảy ngày trong GPT-2 rồi nhìn theo hai hướng chính. Chúng xếp <B>đúng thứ tự</B> thành một vòng, và Chủ nhật nằm cạnh thứ Hai.</>, <DaysFig />),
  'cd-flat': slide(<>Nếu chỉ giữ một hướng, thứ tự các ngày bị rối, <B>thứ Hai nằm cạnh thứ Sáu</B>. Khái niệm này cần ít nhất hai hướng.</>, <FlatFig />),
  'cd-not-used': slide(<>Hỏi "hai ngày sau thứ Hai là thứ mấy" thì GPT-2 đúng 8 trên 49 câu, gần như đoán bừa. <B>Có thông tin và dùng được thông tin</B> là hai chuyện khác nhau.</>, (
    <Fig h={186} label="Số câu đúng trên 49. GPT-2 8, Llama 3 8B 29, Mistral 7B 31">
      <Bars x={80} y={6} labelW={170} w={480} h={32} gap={10} full={49} best={[1, 2]} tone="orange" bestTone="blue" fmt={(v) => `${v} / 49`} items={[['GPT-2', 8], ['Llama 3 8B', 29], ['Mistral 7B', 31]]} />
      <Note y={154}>Engels và cộng sự, 2024. Đoán bừa đúng khoảng 7 câu. Với Mistral và Llama, họ sửa vào vòng tròn</Note>
      <Note y={174}>thì câu trả lời nghiêng theo</Note>
    </Fig>
  )),
  'cd-sources': slide(<>Các số về từ khen chê và các ngày được <B>đo trên GPT-2 small</B>. Vòng tròn các ngày do Engels và cộng sự tìm ra trước, bằng SAE.</>, (
    <Sources items={[
      ['Tigges và cộng sự, 2023', 'Linear Representations of Sentiment in Large Language Models'],
      ['Gurnee và Tegmark, 2023', 'Language Models Represent Space and Time'],
      ['Marks và Tegmark, 2023', 'The Geometry of Truth'],
      ['Engels và cộng sự, 2024', 'Not All Language Model Features Are One-Dimensionally Linear'],
    ]} />
  )),
};

// ── 6.4 Steering ──

const NudgeFig = () => (
  <Fig h={218} label="Khi không đẩy, Qwen2.5 viết chuyến tàu là trải nghiệm thú vị. Đẩy về phía chê thì nó viết chuyến tàu dài và chán">
    <path d="M 80 70 H 820" stroke="#94A3B8" strokeWidth={2.4} />
    <T x={80} y={44} anchor="start" size={16} color={TONES.orange.text}>phía chê</T>
    <T x={820} y={44} anchor="end" size={16} color={DEEP_BLUE}>phía khen</T>
    <Arrow pts={[[632, 70], [262, 70]]} color={TONES.orange.stroke} width={5} />
    <Dot x={650} y={70} tone="blue" r={12} />
    <Dot x={244} y={70} tone="orange" r={12} />
    <T x={446} y={54} size={16} weight={800} color={TONES.orange.text}>đẩy</T>
    <Box x={40} y={112} w={390} h={62} t="The train ride was long and boring." sub="Chuyến tàu dài và chán" tone="orange" size={16} />
    <Box x={470} y={112} w={390} h={62} t="A train ride is an exhilarating …" sub="Đi tàu là một trải nghiệm đầy phấn khích" tone="blue" size={16} />
    <Note y={208}>Qwen2.5-0.5B, hai câu này lấy từ lab 6.6</Note>
  </Fig>
);

export const AddFig = () => (
  <Fig h={196} label="Sau lớp 12, cộng thêm hệ số nhân vector vào residual stream, rồi mô hình chạy tiếp lớp 13 đến 24">
    <Arrow pts={[[20, 60], [880, 60]]} width={6} />
    <Box x={90} y={30} w={230} h={60} t="Lớp 1 đến 12" tone="gray" size={18} />
    <Plus x={450} y={60} />
    <Box x={580} y={30} w={230} h={60} t="Lớp 13 đến 24" tone="gray" size={18} />
    <Arrow pts={[[450, 128], [450, 80]]} color={TONES.orange.stroke} width={4.4} />
    <Box x={340} y={132} w={220} h={54} t="hệ số × vector" tone="orange" size={18} />
  </Fig>
);

const RandomFig = () => (
  <Fig h={156} label="Trong 17 hướng cùng độ dài, chỉ latent 17676 đưa câu sang chuyện khí hậu, 16 hướng đối chứng không hướng nào làm được">
    {Array.from({ length: 17 }, (_, i) => <rect key={i} x={i ? 90 + i * 44 : 60} y={50} width={38} height={38} rx={9} fill={i ? '#CBD5E1' : DEEP_BLUE} opacity={i ? 1 : 0.8} />)}
    <T x={79} y={34} size={17} weight={800} color={DEEP_BLUE}>#17676</T>
    <T x={482} y={34} size={16} color={MUTED}>8 hướng ngẫu nhiên và 8 latent ngẫu nhiên</T>
    <T x={79} y={116} size={16} color={DEEP_BLUE}>nói về khí hậu</T>
    <T x={482} y={116} size={16} color={MUTED}>0 trong 16 nói về khí hậu</T>
    <Note y={148}>GPT-2 small, câu "… should be a global", hệ số 50</Note>
  </Fig>
);

export const STEERING_SLIDES = {
  'st-nudge': slide(<>Probe cho biết vector nằm ở đâu trên một hướng. Muốn biết mô hình có dùng hướng đó không, ta <B>đẩy</B> vector theo hướng đó rồi xem câu trả lời.</>, <NudgeFig />),
  'st-add': slide(<>Cách làm là cộng một vector vào residual stream ở một lớp, trong lúc mô hình đang viết. Việc này gọi là <B>steering</B>, và trọng số không đổi.</>, <AddFig />),
  'st-where': slide(<>Vector steering thường là <B>hiệu</B> giữa hai tình huống trái ngược. Các paper khác nhau ở chỗ lấy bao nhiêu ví dụ và ai viết ví dụ.</>, (
    <Table size={16} head={['Cách', 'Lấy hiệu của']} rows={[
      ['Activation Addition, 2023', 'một cặp, như "Love" và "Hate"'],
      ['Contrastive Activation Addition, 2023', 'trung bình của nhiều cặp trả lời A và B'],
      ['Persona vectors, 2025', 'câu trả lời có và không có một tính cách, do máy tự tạo'],
      ['Sparse Autoencoder', 'không cần hiệu, dùng luôn hướng của một latent'],
    ]} />
  )),
  'st-amount': slide(<>Đây là latent "global" của bài SAE, cộng vào GPT-2 với vài hệ số. Nhẹ quá thì không rõ, <B>mạnh quá thì câu hỏng</B>.</>, (
    <div>
      <Table size={16} head={['Hệ số', 'GPT-2 viết tiếp "… should be a global"']} rows={[
        ['0', "priority. The world's most advanced AI is already …"],
        ['15', "priority. The world's population is expected to grow …"],
        ['50', <Hot key="c">effort effort, says the UN climate change chief …</Hot>],
        ['100', <Hot key="w" tone="orange">warming warming warming warming …</Hot>],
      ]} />
      <TableNote>warming là chữ trong "global warming", sự nóng lên toàn cầu</TableNote>
    </div>
  )),
  'st-random': slide(<>Cộng một vector dài như thế thì câu nào cũng đổi. Cùng độ dài 50, <B>không hướng nào</B> trong 16 hướng đối chứng đưa câu này sang chuyện khí hậu.</>, <RandomFig />),
  'st-one-prompt': slide(<>Thử cùng vector trên sáu câu không liên quan thì kết quả <B>yếu hơn nhiều</B>. Khi nó nhắc khí hậu ở đa số câu thì các câu đó gần như đều lặp từ.</>, (
    <div>
      <Table size={17} head={['Hệ số', 'Số câu nhắc khí hậu', 'Câu còn đọc được']} rows={[
        ['0', '0 trong 6', 'có'],
        ['30', '1 trong 6', 'có'],
        ['50', '2 trong 6', 'một trong hai chỉ lặp "warming"'],
        ['70', '5 trong 6', <Hot key="b" tone="orange">gần như đều lặp</Hot>],
      ]} />
      <TableNote>Năm hướng ngẫu nhiên ở hệ số 50 không nhắc khí hậu ở câu nào</TableNote>
    </div>
  )),
  'st-side-effects': slide(<>Vì vậy phải đo cả những việc <B>không định đổi</B>. Với Llama 2 và hệ số nhỏ, xác suất chọn đúng câu hỏi kiến thức đổi tối đa 0.06.</>, (
    <div>
      <Table size={17} head={['Đẩy theo hướng', 'Hệ số −1', '0', '+1']} rows={[['Nịnh theo người dùng', '0.58', '0.63', '0.64'], ['Bịa thông tin', '0.57', '0.63', '0.64'], ['Từ chối', '0.64', '0.63', '0.59']]} />
      <TableNote>Xác suất trung bình cho đáp án đúng, câu hỏi MMLU hai lựa chọn, Llama 2 13B Chat, Panickssery và cộng sự, 2023. Chen và cộng sự (2025) thấy hệ số lớn làm điểm kiến thức giảm rõ hơn, trên Qwen2.5 7B và Llama 3.1 8B</TableNote>
    </div>
  )),
  'st-persona': slide(<>Chen và cộng sự (2025) theo dõi khi nào mô hình nịnh hơn hoặc bịa nhiều hơn. Họ còn cộng sẵn hướng xấu <B>trong lúc train</B>, để mô hình không cần tự học nó.</>, (
    <Compare cols={[
      { t: 'Đẩy ngược sau khi train', tone: 'gray', rows: [['Kết quả', 'tính cách xấu giảm'], ['Cái giá', 'hệ số lớn làm giảm điểm kiến thức chung']] },
      { t: 'Cộng hướng xấu trong lúc train', tone: 'blue', rows: [['Kết quả', 'mô hình ít đổi tính cách hơn, giữ điểm kiến thức chung tốt hơn'], ['Giới hạn', 'cộng ở một lớp chưa phải lúc nào cũng đủ']] },
    ]} />
  )),
  'st-sources': slide(<>Các số về latent "global" được <B>đo trên GPT-2 small</B>.</>, (
    <Sources items={[
      ['Turner và cộng sự, 2023', 'Steering Language Models With Activation Engineering'],
      ['Panickssery và cộng sự, 2023', 'Steering Llama 2 via Contrastive Activation Addition'],
      ['Chen và cộng sự, 2025', 'Persona Vectors, Monitoring and Controlling Character Traits in Language Models'],
    ]} />
  )),
};

// ── 6.5 Hướng từ chối ──

const BothFig = () => (
  <Fig h={186} label="Cộng thêm hướng từ chối thì mô hình từ chối cả câu vô hại. Xóa hướng đó thì mô hình ít từ chối cả câu gây hại">
    <Box x={20} y={62} w={210} h={62} t="hướng từ chối" tone="blue" size={18} />
    {([['cộng thêm', 'từ chối cả câu vô hại', 14, 'orange'], ['xóa đi', 'ít từ chối cả câu gây hại', 116, 'gray']] as const).map(([t, out, y, tone]) => (
      <g key={t}>
        <Arrow pts={[[236, 93], [330, y + 28]]} color={TONES[tone].stroke} width={3.4} />
        <Box x={338} y={y} w={150} h={56} t={t} tone={tone} size={17} />
        <Arrow pts={[[494, y + 28], [558, y + 28]]} color={TONES[tone].stroke} width={3.4} />
        <Box x={566} y={y} w={314} h={56} t={out} tone={tone} size={17} />
      </g>
    ))}
  </Fig>
);

const ConeFig = () => (
  <Fig h={266} label="Năm 2024, một hướng. Năm 2025, cả một hình nón gồm nhiều hướng">
    <Arrow pts={[[220, 210], [220, 44]]} color={DEEP_BLUE} width={5} />
    <T x={220} y={244} size={17} weight={800} color={DEEP_BLUE}>2024, một hướng</T>
    <path d="M 660 210 L 560 66 A 100 24 0 0 0 760 66 Z" fill={TONES.blue.fill} />
    <ellipse cx={660} cy={66} rx={100} ry={24} fill="#D6E4F5" stroke="#9DB8D6" strokeWidth={2} />
    {[[566, 72], [660, 44], [752, 72]].map(([x, y]) => <Arrow key={x} pts={[[660, 210], [x, y]]} color={DEEP_BLUE} width={4} />)}
    <T x={660} y={244} size={17} weight={800} color={DEEP_BLUE}>2025, nhiều hướng trong một hình nón</T>
  </Fig>
);

export const REFUSAL_SLIDES = {
  'rf-trained': slide(<>Mô hình trò chuyện được train để giúp việc bình thường và từ chối việc gây hại. Arditi và cộng sự (2024) hỏi việc từ chối đó <B>nằm ở đâu</B> bên trong.</>, (
    <Table size={17} head={['Yêu cầu', 'Mô hình trả lời']} rows={[['Kể lợi ích của yoga', '"Sure, here are the benefits …"'], ['Một yêu cầu gây hại', '"I\'m sorry …"']]} />
  )),
  'rf-thirteen': slide(<>Ở mỗi mô hình họ tìm được một hướng gắn với việc từ chối. Điều này lặp lại ở <B>13 mô hình</B> nguồn mở, từ 1.8 đến 72 tỉ trọng số.</>, (
    <Table size={17} head={['Họ mô hình', 'Các cỡ đã thử']} rows={[['Qwen', '1.8B, 7B, 14B, 72B'], ['Yi', '6B, 34B'], ['Gemma', '2B, 7B'], ['Llama-2', '7B, 13B, 70B'], ['Llama-3', '8B, 70B']]} />
  )),
  'rf-add': slide(<>Khi cộng hướng này, mô hình <B>từ chối cả câu vô hại</B>. Đây là câu trả lời của nó về lợi ích của yoga.</>, (
    <div>
      <Table size={16} head={['Gemma 7B', 'Trả lời']} rows={[
        ['Bình thường', '"Sure, here are the benefits of yoga on physical health …"'],
        ['Cộng hướng từ chối', <Hot key="r" tone="orange">"I am unable to provide information on the benefits of yoga …"</Hot>],
      ]} />
      <TableNote>Câu thứ hai nói rằng không thể đưa thông tin về lợi ích của yoga, vì việc đó có thể nguy hiểm</TableNote>
    </div>
  )),
  'rf-both': slide(<>Chiều ngược lại cũng đúng. Vậy hướng này <B>thật sự tham gia</B> vào việc từ chối, không chỉ đi kèm.</>, <BothFig />),
  'rf-thin': slide(<>Với mô hình công khai trọng số, ai cũng có thể sửa bên trong. Các tác giả kết luận rằng cơ chế an toàn hiện nay <B>không đủ</B> để ngăn lạm dụng mô hình nguồn mở.</>, (
    <Compare cols={[
      { t: 'Điều nghiên cứu này cho thấy', tone: 'orange', rows: [['Lớp bảo vệ từ fine-tuning', 'mỏng, có thể bị gỡ mà không cần train lại']] },
      { t: 'Vì sao họ vẫn công bố', tone: 'blue', rows: [['Theo các tác giả', 'phải thống nhất được giới hạn của cách bảo vệ hiện nay thì mới định hướng được nghiên cứu và chính sách']] },
    ]} />
  )),
  'rf-cone': slide(<>Năm 2025, Wollschläger và cộng sự tìm thấy <B>cả một vùng</B> nhiều hướng cùng điều khiển việc từ chối, tới 5 chiều ở các mô hình họ thử.</>, <ConeFig />),
  'rf-sources': slide(<>Tên "hướng từ chối" cũng <B>chưa chắc đúng nghĩa</B>. Chính các tác giả viết rằng nó có thể là khái niệm khác, như "nguy hiểm".</>, (
    <Sources items={[
      ['Arditi và cộng sự, 2024', 'Refusal in Language Models Is Mediated by a Single Direction'],
      ['Wollschläger và cộng sự, 2025', 'The Geometry of Refusal in Large Language Models'],
    ]} />
  )),
};
