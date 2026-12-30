// Chapter 4, lesson 4.13: the MLP as a lookup table, and what editing it shows. Numbers of GPT-2 small were measured for this lesson, the others come from the cited papers.
import { Arrow, B, Bars, Box, DEEP_BLUE, Fig, MUTED, Plus, slide, Sources, T, Table, TONES, type ToneName } from '../deep-learning/transformer/kit';
import { Hot, ILLUSTRATIVE, Known, LayerLines, Note, TableNote } from './shared';

// ── Sáu sự kiện, rồi GPT-2 XL ──

/** Probability of the right answer in percent on the clean prompt: nothing held, then the MLPs at the name held at their mean over eight or nine other names, from layer 0 or from layer 8 on. */
const SIX = [
  ['Steve Jobs was the founder of', 'Apple', 69.4, 9.3, 68.5], ['The iPhone was made by', 'Apple', 40.2, 1.7, 42],
  ['People in France speak', 'French', 16.2, 3.1, 13.1], ['The city of Paris is located in the country of', 'France', 15.2, 3.1, 14.7],
  ['The capital of France is the city of', 'Paris', 11.1, 1.7, 10.1], ['The capital of Italy is the city of', 'Rome', 5.8, 1.6, 5.9],
] as const;

const SixFig = () => {
  const cols = [500, 652, 806] as const;
  return (
    <Fig h={326} label="Sáu sự kiện. Chặn MLP ở cái tên từ lớp 0 thì đáp án mất phần lớn, chặn từ lớp 8 thì vẫn gần đủ">
      <rect x={576} y={4} width={152} height={286} rx={14} fill={TONES.orange.fill} opacity={0.5} />
      <rect x={730} y={4} width={152} height={286} rx={14} fill={TONES.blue.fill} />
      {([['không chặn', ''], ['chặn MLP', 'từ lớp 0'], ['chặn MLP', 'từ lớp 8']] as const).map(([t, sub], k) => (
        <g key={k}>
          <T x={cols[k]} y={sub ? 25 : 34} size={15} weight={800} color={k ? TONES[k === 1 ? 'orange' : 'blue'].text : MUTED}>{t}</T>
          {sub && <T x={cols[k]} y={43} size={14} weight={600} color={MUTED}>{sub}</T>}
        </g>
      ))}
      {SIX.map(([t, ans, ...v], i) => (
        <g key={t}>
          <T x={16} y={78 + i * 38} anchor="start" size={15}>{t} <tspan fontWeight={800} fill={TONES.green.text}>{ans}</tspan></T>
          {v.map((p, k) => <T key={k} x={cols[k]} y={79 + i * 38} size={17} weight={k ? 800 : 600} color={k ? TONES[k === 1 ? 'orange' : 'blue'].text : MUTED}>{p.toFixed(1)}%</T>)}
        </g>
      ))}
      <Note y={316}>Chặn là chỉ cho ghi mức trung bình của các tên khác. Ở bốn sự kiện cuối, riêng MLP lớp 0 đã làm phần lớn việc này</Note>
    </Fig>
  );
};

const XlFig = () => (
  <Fig h={196} label="Trên GPT-2 XL, trả output của MLP lấy lại 6.6 điểm, của Attention 1.6 điểm, trong 18.6 điểm đã mất">
    <Bars x={60} y={8} labelW={210} w={520} h={34} gap={12} full={18.6} best={1} tone="gray" bestTone="blue" fmt={(v) => `${v} điểm`} items={[['mất đi vì nhiễu', 18.6], ['trả phần MLP ghi', 6.6], ['trả phần Attention ghi', 1.6]]} />
    <Note y={164}>Mỗi lần trả 10 lớp liền nhau, vì chỉ trả một lớp thì gần như không có tác dụng</Note>
    <Note y={186}>Chặn MLP cũng giống bài trước: trả ở lớp thấp thì mất tác dụng, trả ở lớp cao thì gần như giữ nguyên</Note>
  </Fig>
);

// ── MLP như một bảng tra ──

const NeuronFig = () => (
  <Fig h={236} label="Một neuron đọc vector bằng hàng trọng số của nó, ra độ khớp 2, rồi ghi 2 lần vector mang nghĩa while">
    <Box x={8} y={62} w={170} h={64} t="Vector của token" tone="gray" size={16} />
    <Arrow pts={[[184, 94], [246, 94]]} />
    <Box x={252} y={48} w={200} h={92} t="Vector để đọc" sub="gọi là key" tone="orange" size={17} />
    <Arrow pts={[[458, 94], [560, 94]]} color={TONES.orange.stroke} width={3.6} />
    <T x={506} y={76} size={16} color={TONES.orange.text}>khớp 2</T>
    <Box x={566} y={48} w={200} h={92} t="Vector để ghi" sub="gọi là value" tone="green" size={17} />
    <Arrow pts={[[772, 94], [828, 94]]} color={TONES.green.stroke} width={3.6} />
    <Plus x={848} y={94} />
    <T x={848} y={140} size={15} color={TONES.green.text}>2 × value</T>
    <T x={450} y={190} size={16} color={MUTED}>Key và value ở đây là trọng số cố định, không phải key và value của attention</T>
    <Note y={226}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const MemoryFig = () => (
  <Fig h={262} label="MLP như một bảng tra. Câu Stay with you for a khớp với key nhận khoảng thời gian kết thúc bằng a, nên value while được cộng vào output">
    <T x={400} y={18} size={16} color={MUTED}>key</T>
    <T x={560} y={18} size={16} color={MUTED}>độ khớp</T>
    <T x={692} y={18} size={16} color={MUTED}>value</T>
    <Box x={6} y={96} w={190} h={54} t="Stay with you for a" size={16} />
    {([['khoảng thời gian', 'kết thúc bằng "a"', 84, '"while"', 1], ['mẫu khác', '', 8, 'từ khác', 0], ['mẫu khác', '', 5, 'từ khác', 0]] as const).map(([k, sub, w, v, on], i) => {
      const y = 34 + i * 70;
      return (
        <g key={i}>
          <Arrow pts={[[202, 123], [292, y + 27]]} color={on ? TONES.orange.stroke : '#CBD5E1'} width={on ? 3.6 : 2} />
          <Box x={298} y={y} w={204} h={54} t={k} sub={sub || undefined} tone={on ? 'orange' : 'gray'} size={16} op={on ? 1 : 0.6} />
          <rect x={518} y={y + 15} width={w} height={24} rx={Math.min(8, w / 2)} fill={on ? TONES.orange.stroke : '#B6C2D2'} />
          <Box x={636} y={y} w={112} h={54} t={v} tone={on ? 'green' : 'gray'} size={16} op={on ? 1 : 0.6} />
          {on === 1 && <Arrow pts={[[754, y + 27], [830, y + 27], [830, 108]]} color={TONES.green.stroke} width={3.6} />}
        </g>
      );
    })}
    <Plus x={830} y={123} />
    <Arrow pts={[[830, 138], [830, 172]]} />
    <Box x={772} y={176} w={116} h={48} t='"while"' tone="gray" size={17} />
    <Note y={254}>Ví dụ theo hình 1 của Geva và cộng sự, 2020, độ dài thanh chỉ để minh họa. Với "Apple", bài này chưa chỉ ra được dòng nào khớp</Note>
  </Fig>
);

const EditFig = () => (
  <Fig h={214} label="Bảng tra trước và sau khi sửa. Dòng tháp Eiffel đổi từ Paris sang Rome, các dòng khác giữ nguyên">
    {([['Trước khi sửa', 'Paris', 'gray', 20], ['Sau khi sửa', 'Rome', 'blue', 490]] as const).map(([t, city, tone, x]) => (
      <g key={t}>
        <T x={x + 195} y={20} size={17}>{t}</T>
        {([['tháp Eiffel', city, tone], ['bảo tàng Louvre', 'Paris', 'gray'], ['Colosseum', 'Rome', 'gray']] as const).map(([k, v, c], i) => (
          <g key={k}>
            <Box x={x} y={36 + i * 50} w={220} h={42} rx={8} t={k} tone="plain" size={16} />
            <Box x={x + 228} y={36 + i * 50} w={162} h={42} rx={8} t={v} tone={c} size={16} />
          </g>
        ))}
      </g>
    ))}
    <Arrow pts={[[422, 107], [478, 107]]} width={4} color={DEEP_BLUE} />
    <Note y={206}>Hình dung bảng tra. Trong MLP thật, một sự kiện không nằm gọn trong một dòng</Note>
  </Fig>
);

// ── Hai phản biện ──

const AskEditFig = () => (
  <Fig h={196} label="Nếu causal tracing chỉ đúng chỗ lưu thì lớp có kết quả cao phải là lớp dễ sửa nhất">
    <Box x={14} y={40} w={250} h={64} t="Trả lại lớp nào" sub="thì đáp án về nhiều nhất" tone="blue" size={17} />
    <Arrow pts={[[272, 72], [346, 72]]} width={3.4} />
    <Box x={352} y={40} w={180} h={64} t="Lớp đó lưu" sub="sự kiện này" tone="plain" dash size={17} />
    <Arrow pts={[[540, 72], [614, 72]]} width={3.4} />
    <Box x={620} y={40} w={266} h={64} t="Sửa đúng lớp đó" sub="thì phải dễ thành công nhất" tone="blue" size={17} />
    <T x={450} y={156} size={17}>Hai ô xanh đo được cả hai, nên so được với nhau</T>
  </Fig>
);

/** Share of the lost probability that comes back at "Jobs" in GPT-2 small, for two ways of breaking the sentence. */
const BY_SWAP = [0.28, 0.78, 1, 0.99, 1.01, 1.05, 1.08, 1.02, 0.94, 0.56, 0.28, 0];
const BY_NOISE = [0.03, 0.06, 0.67, 0.65, 0.64, 0.57, 0.34, 0.22, 0.15, 0.08, 0.04, 0];

const LayersFig = () => (
  <Fig h={190} label="Chín lớp đã thử là 1, 5, 6, 9, 13, 17, 21, 25 và 28. Tám lớp đầu đều đạt trên 96%, lớp 28 thấp hơn">
    <T x={40} y={28} anchor="start" size={16} color={MUTED}>sửa ở lớp</T>
    {[1, 5, 6, 9, 13, 17, 21, 25, 28].map((l, i) => <Box key={l} x={40 + i * 92} y={42} w={82} h={52} t={String(l)} tone={l === 28 ? 'gray' : 'blue'} size={18} />)}
    <path d="M 40 106 V 116 H 766 V 106" fill="none" stroke={DEEP_BLUE} strokeWidth={2} />
    <T x={403} y={138} size={18} weight={800} color={DEEP_BLUE}>điểm sửa trên 96%</T>
    <T x={817} y={138} size={16} color={MUTED}>thấp hơn</T>
    <Note y={178}>Điểm sửa là đáp án mới được đẩy lên bao nhiêu phần so với mức tối đa. Trong bài báo, lớp đếm từ 1</Note>
  </Fig>
);

const BreakFig = () => (
  <Fig h={326} label="Phần xác suất của Apple lấy lại được khi trả lại ô ở chữ Jobs. Làm hỏng bằng tên khác thì cao tới lớp 8, làm hỏng bằng nhiễu thì giảm từ lớp 5">
    <LayerLines axis="trả trước lớp" lines={[{ t: 'đổi sang tên khác', at: [10, 0.93], tone: 'blue', v: BY_SWAP.map((v) => Math.min(v, 1)) }, { t: 'cộng nhiễu', at: [3.6, 0.5], tone: 'orange', v: BY_NOISE }]} />
    <Note y={296}>Trục đứng là phần "Apple" lấy lại được khi trả "Jobs", 1 là về đủ 69.4%. GPT-2 small</Note>
    <Note y={318}>Trên GPT-2 XL, Zhang và Nanda (2023) đo được đỉnh của MLP khi cộng nhiễu cao gấp 2 đến 5 lần khi đổi tên</Note>
  </Fig>
);

const city = (t: string, tone: ToneName) => <Hot key={t} tone={tone}>{t}</Hot>;

export const FACT_SLIDES = {
  'ml-six': slide(<>Thử với sáu sự kiện, giữ prompt sạch và chỉ chặn MLP ở cái tên. Chặn từ lớp 0 thì đáp án <B>mất phần lớn</B>, chặn từ lớp 8 thì vẫn còn gần đủ.</>, <SixFig />),
  'ml-xl': slide(<>Meng và cộng sự (2022) đo trên GPT-2 XL, lần này chỉ trả phần <B>MLP</B> ghi vào token cuối của tên. Xác suất đáp án tăng 6.6 điểm, với Attention chỉ 1.6.</>, <XlFig />),
  'fr-neuron': slide(<>Vậy một MLP tra ra "Apple" bằng cách nào? Mỗi neuron có vector để đọc và vector để ghi (bài 1.5), token <B>càng khớp</B> thì phần ghi cộng vào càng mạnh.</>, <NeuronFig />),
  'fr-memory': slide(<>Geva và cộng sự (2020) xem cả khối MLP như một <B>bảng tra</B>. Mỗi neuron là một dòng, dòng nào khớp với prompt thì value của dòng đó được cộng vào.</>, <MemoryFig />),
  'fr-patterns': slide(<>Họ lấy ngẫu nhiên 160 key và đọc những câu làm mỗi key khớp mạnh nhất. <B>Key nào cũng có</B> ít nhất một mẫu mà người đọc nhận ra được.</>, (
    <div>
      <Table size={16} head={['Lớp', 'Mẫu của key', 'Một câu làm nó khớp']} rows={[
        ['1', <B key="1">kết thúc bằng "substitutes"</B>, 'In German service, they were used as substitutes'],
        ['6', <B key="6">quân sự, kết thúc bằng "base"</B>, 'Aircraft from all four carriers attacked the Australian base'],
        ['13', <B key="13">kết thúc bằng một khoảng giờ</B>, 'Weekend tolls are in effect from 7:00 pm Friday until'],
        ['16', <B key="16">chương trình TV</B>, "Time shifting viewing added 57 percent to the episode's"],
      ]} />
      <TableNote>Mô hình 16 lớp train trên WikiText-103. Trong bài báo, lớp đếm từ 1</TableNote>
    </div>
  )),
  'fr-edit': slide(<>Nếu MLP hoạt động gần giống bảng tra thì sửa trọng số của nó phải <B>đổi được câu trả lời</B>. Meng và cộng sự thử cho tháp Eiffel ở Rome.</>, <EditFig />),
  'fr-checks': slide(<>Cách sửa này tên là <B>ROME</B>. Để biết nó sửa đúng sự kiện hay chỉ sửa một câu chữ, cần hỏi mô hình thêm hai kiểu câu khác.</>, (
    <div>
      <Table size={17} head={['Hỏi thử', 'Ví dụ', 'Mong đợi']} rows={[
        ['Câu vừa sửa', 'Tháp Eiffel nằm ở thành phố', city('Rome', 'blue')],
        ['Cùng ý, viết khác', 'Muốn thăm tháp Eiffel thì bay tới', city('Rome', 'blue')],
        ['Sự kiện gần đó', 'Bảo tàng Louvre nằm ở thành phố', city('Paris', 'green')],
      ]} />
      <TableNote>Câu ví dụ do khóa học đặt. ROME viết tắt của Rank-One Model Editing</TableNote>
    </div>
  )),
  'fr-rome': slide(<>ROME qua được gần hết các câu hỏi thử. Đáng chú ý nhất là câu viết khác đi <B>cũng đổi theo</B>, nên thứ bị sửa không chỉ là một câu chữ.</>, (
    <div>
      <Table size={17} head={['Hỏi thử', 'Trước khi sửa', 'Sau khi sửa']} rows={[
        ['Câu vừa sửa cho đáp án mới', '22.2%', '100%'],
        ['Câu viết khác cho đáp án mới', '24.7%', <Hot key="b">96.4%</Hot>],
        ['Sự kiện gần đó vẫn trả lời đúng', '78.1%', '75.4%'],
      ]} />
      <TableNote>GPT-2 XL, 7500 lần sửa. Đạt là khi đáp án mong đợi có xác suất cao hơn đáp án kia, nên trước khi sửa vẫn có 22.2% đạt</TableNote>
    </div>
  )),
  'fr-hase-ask': slide(<>Sửa được rồi thì có thể nói sự kiện nằm đúng ở lớp vừa sửa chưa? Nếu đúng, lớp mà causal tracing chỉ ra phải là <B>lớp dễ sửa nhất</B>.</>, <AskEditFig />),
  'fr-hase-layers': slide(<>Hase và cộng sự (2023) dùng ROME sửa 652 sự kiện, thử lần lượt ở chín lớp của GPT-J. Lớp nào cũng <B>sửa được gần như hoàn toàn</B>, chỉ trừ lớp cuối.</>, <LayersFig />),
  'fr-hase': slide(<>Biết kết quả causal tracing <B>gần như không giúp đoán</B> lần sửa nào thành công. Vậy ô đậm chưa cho biết trọng số nào đang giữ sự kiện.</>, (
    <Fig h={150} label="Lớp được sửa giải thích 94.7% khác biệt giữa các lần sửa, kết quả causal tracing giải thích 1.6%">
      <Bars x={40} y={8} labelW={330} w={400} h={38} gap={14} full={100} best={1} tone="gray" bestTone="orange" fmt={(v) => `${v}%`} items={[['Biết sửa ở lớp số mấy', 94.7], ['Biết kết quả causal tracing ở lớp đó', 1.6]]} />
      <Note y={140}>Giải thích được bao nhiêu phần khác biệt giữa các lần sửa (R²). Biết số lớp là gần đủ, vì chỉ lớp cuối kém hẳn</Note>
    </Fig>
  )),
  'fr-break': slide(<>Cách làm hỏng prompt cũng đổi kết quả. <B>Cộng nhiễu</B> thì "Jobs" cao nhất ở lớp 2 đến 5 rồi giảm, còn đổi sang tên khác thì vẫn cao tới lớp 8.</>, <BreakFig />),
  'fr-tools': slide(<>Chương này đã dùng sáu cách can thiệp. Mỗi cách trả lời <B>một câu hỏi riêng</B>, nên khi đọc một kết quả, cần xem nó đến từ cách nào.</>, (
    <Table size={15.5} head={['Cách làm', 'Cho biết', 'Chưa cho biết']} rows={[
      ['Tắt head (4.1)', 'Mất head này thì câu trả lời đổi bao nhiêu', 'Head khác có bù vào không'],
      ['Activation patching (4.3)', 'Thông tin khác nhau giữa hai câu nằm ở đâu', 'Phần hai câu giống nhau'],
      ['Cắt đường nối (4.9)', 'Khối nào gửi thẳng cho khối nào', 'Đường nối đó mang thông tin gì'],
      ['Ước lượng bằng gradient (4.10)', 'Nên thử ở đâu trước', 'Kết quả khi thay đổi lớn'],
      ['Causal tracing (4.12)', 'Vector nào có thứ câu trả lời cần', 'Vector đã mang sẵn đáp án chưa, phải chặn MLP mới biết'],
      ['Sửa trọng số (4.13)', 'Sửa ở đây có đổi được câu trả lời', 'Sự kiện có nằm đúng ở đây không'],
    ]} />
  )),
  'fr-known': slide(<>MLP có vai trò lớn khi mô hình nhớ một sự kiện, điều này khá chắc. Nói một sự kiện <B>nằm gọn ở một lớp</B> thì chưa có bằng chứng.</>, (
    <Known rows={[
      ['Chặn MLP ở cái tên thì đáp án mất phần lớn', 'Từng neuron MLP đang giữ thứ gì (chương 5 và 6)'],
      ['Nhiều MLP góp vào, rồi Attention ở token cuối đọc sang', 'Vì sao riêng MLP lớp 0 góp nhiều đến vậy'],
      ['Sửa một MLP có thể đổi một sự kiện', 'Vì sao sửa ở lớp khác cũng được'],
    ]} />
  )),
  'fr-sources': slide(<>Các số của GPT-2 small do khóa học đo trên sáu prompt. Số của GPT-2 XL, GPT-J và mô hình 16 lớp lấy từ <B>các nguồn sau</B>.</>, (
    <Sources items={[
      ['Meng và cộng sự, 2022', 'Locating and Editing Factual Associations in GPT'],
      ['Geva và cộng sự, 2020', 'Transformer Feed-Forward Layers Are Key-Value Memories'],
      ['Hase và cộng sự, 2023', 'Does Localization Inform Editing?'],
      ['Zhang và Nanda, 2023', 'Towards Best Practices of Activation Patching in Language Models'],
    ]} />
  )),
};
