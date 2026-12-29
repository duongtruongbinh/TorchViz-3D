// Chapter 4, lesson 4.12: where facts are stored. Numbers of GPT-2 small were measured for this lesson, the others come from the cited papers.
import { Arrow, B, Bars, Box, DEEP_BLUE, Fig, MUTED, Plus, slide, Sources, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { GptMap } from './GptMap';
import { Hot, ILLUSTRATIVE, Known, LayerLines, Note, sentenceParts, TableNote } from './shared';

const FACT = sentenceParts(['Steve', 'Jobs', 'was', 'the', 'founder', 'of']);
const [FIRST, NAME, OF] = [0, 1, 5];

// ── Trên GPT-2 small ──

const SourceFig = ({ on }: { on?: 0 | 1 }) => (
  <Fig h={214} label="Oliver đoán ra Window, cái họ có sẵn trong câu. Steve Jobs was the founder of đoán ra Apple, chữ này không có trong câu">
    {([['… Oliver Window went home. Today Oliver', 'Window', 'có sẵn trong câu, chỉ cần chép', 'green'], ['Steve Jobs was the founder of', 'Apple', 'không có trong câu', 'orange']] as const).map(([t, out, why, tone], i) => (
      <g key={t} opacity={on === undefined || on === i ? 1 : 0.25}>
        <Box x={20} y={12 + i * 98} w={360} h={52} t={t} size={16} />
        <Arrow pts={[[388, 38 + i * 98], [452, 38 + i * 98]]} width={3} />
        <Box x={460} y={12 + i * 98} w={130} h={52} t={out} tone={tone} size={18} />
        <T x={610} y={44 + i * 98} anchor="start" size={16} color={TONES[tone].text}>{why}</T>
      </g>
    ))}
    <Note y={204}>GPT-2 small đoán "Apple" với xác suất 69.4%. Câu dưới nghĩa là "Steve Jobs là người sáng lập"</Note>
  </Fig>
);

const PairFig = () => (
  <Fig h={214} label="Hai câu cùng 6 token, chỉ khác cái tên. Steve Jobs cho Apple 69.4%, Bill Gates cho Microsoft 83.0%">
    {([['Steve', 'Jobs', '"Apple" 69.4%', 'green'], ['Bill', 'Gates', '"Microsoft" 83.0%', 'orange']] as const).map(([a, b, out, tone], i) => (
      <g key={a}>
        <FACT.SentenceRow y={24 + i * 86} tones={{ [FIRST]: tone, [NAME]: tone }} swap={{ [FIRST]: a, [NAME]: b }} />
        <T x={FACT.tokenX(OF) + 40} y={47 + i * 86} anchor="start" size={17} weight={800} color={TONES[tone].text}>{out}</T>
        <T x={FACT.tokenX(FIRST) - 50} y={47 + i * 86} anchor="end" size={16}>{i ? 'Câu hỏng' : 'Câu sạch'}</T>
      </g>
    ))}
    <Note y={202}>Thước đo là logit của "Apple" trừ logit của "Microsoft"</Note>
  </Fig>
);

/** Recovery when the residual stream at one token is copied from the Jobs sentence into the Gates sentence, GPT-2 small. */
const AT_NAME = [0.93, 0.94, 0.98, 0.98, 0.99, 1, 1.01, 0.98, 0.96, 0.78, 0.61, 0.01];
const AT_END = [0, 0, 0.01, 0, 0.01, 0.01, 0.03, 0.07, 0.07, 0.24, 0.41, 0.99];

const SweepFig = () => (
  <Fig h={296} label="Mức khôi phục theo lớp. Chép ở chữ Jobs được khoảng 0.95 tới lớp 8 rồi giảm về 0, chép ở token cuối tăng từ 0 lên 0.99">
    <LayerLines lines={[{ t: '"Jobs"', at: [6.8, 0.88], tone: 'orange', v: AT_NAME }, { t: '"of", token cuối', at: [8.2, 0.4], tone: 'blue', v: AT_END }]} />
    <Note y={290}>Trục đứng là mức khôi phục khi chép một ô, GPT-2 small</Note>
  </Fig>
);

const HiddenFig = () => (
  <Fig h={216} label="Trước lớp 0 vector ở chữ Jobs mới mang cái tên. Trước lớp 8 nó có thể đã mang thêm Apple. Chép ô nào cũng khôi phục được">
    {([['trước lớp 0', ['tên Jobs'], '0.93'], ['trước lớp 8', ['tên Jobs', '"Apple"?'], '0.96']] as const).map(([t, parts, v], i) => (
      <g key={t}>
        <T x={170} y={44 + i * 88} anchor="end" size={16}>{t}</T>
        {parts.map((p, k) => <Box key={p} x={190 + k * 170} y={14 + i * 88} w={158} h={48} t={p} tone={k ? 'plain' : 'orange'} dash={k > 0} size={16} />)}
        <Arrow pts={[[540, 38 + i * 88], [610, 38 + i * 88]]} width={3} />
        <T x={628} y={45 + i * 88} anchor="start" size={20} weight={800} color={DEEP_BLUE}>{v}</T>
        <T x={682} y={44 + i * 88} anchor="start" size={16} color={MUTED}>mức khôi phục</T>
      </g>
    ))}
    <Note y={204}>Trước lớp 0, vector chỉ có embedding của chữ "Jobs" và vị trí</Note>
  </Fig>
);

const WhoFig = ({ rows, best, note, label }: { rows: ReadonlyArray<readonly [string, number]>; best: number; note: string; label: string }) => (
  <Fig h={36 + rows.length * 52} label={label}>
    <Bars x={90} y={8} labelW={230} w={430} h={38} gap={14} full={1} best={best} tone="gray" bestTone="blue" items={rows} />
    <Note y={26 + rows.length * 52}>{note}</Note>
  </Fig>
);

/** Six pairs of facts with the same number of tokens: recovery when all MLPs or all attention blocks are copied at the name. */
const PAIRS = [
  ['Steve Jobs hay Bill Gates', 0.79, 0.33], ['iPhone hay Xbox', 0.9, 0.22], ['thủ đô của France hay Japan', 0.87, 0.07],
  ['thủ đô của Italy hay Germany', 0.88, 0.16], ['tiếng nói ở France hay Germany', 0.86, 0.18], ['nước của Paris hay Berlin', 0.89, 0.18],
] as const;

const SixFig = () => {
  const px = (v: number) => 380 + v * 440;
  return (
    <Fig h={286} label="Sáu cặp sự kiện. Chép các MLP được từ 0.79 tới 0.90, chép các khối Attention được từ 0.07 tới 0.33">
      {PAIRS.map(([t, mlp, attn], i) => (
        <g key={t}>
          <T x={352} y={46 + i * 33} anchor="end" size={16} weight={500}>{t}</T>
          <path d={`M ${px(0)} ${40 + i * 33} H ${px(1)}`} stroke="#E2E8F0" strokeWidth={2} />
          <circle cx={px(attn)} cy={40 + i * 33} r={8} fill="#94A3B8" />
          <circle cx={px(mlp)} cy={40 + i * 33} r={8} fill={DEEP_BLUE} />
        </g>
      ))}
      <T x={px(0.19)} y={18} size={15} color={MUTED}>Attention</T>
      <T x={px(0.86)} y={18} size={15} weight={800} color={DEEP_BLUE}>MLP</T>
      {[0, 0.5, 1].map((v) => <T key={v} x={px(v)} y={238} size={14} weight={600} color={MUTED}>{v}</T>)}
      <Note y={274}>Mức khôi phục khi chép phần ghi vào chữ cuối của cái tên, ví dụ "Jobs". Dòng đầu là cặp cũ</Note>
    </Fig>
  );
};

const GuessFig = ({ guess }: { guess?: boolean }) => (
  <Fig h={212} label="Ở chữ Jobs, các MLP tra ra Apple. Attention ở lớp sau mang Apple sang token cuối">
    <FACT.SentenceRow y={150} tones={{ [NAME]: 'orange', [OF]: 'blue' }} />
    <Box x={FACT.tokenX(NAME) - 150} y={14} w={210} h={56} t="MLP tra cứu" sub='"Jobs" ra "Apple"' tone="orange" size={17} dash={guess} />
    <Arrow pts={[[FACT.tokenX(NAME), 146], [FACT.tokenX(NAME), 78]]} color={TONES.orange.stroke} width={3.6} />
    <Arrow pts={[[FACT.tokenX(NAME) + 68, 42], [FACT.tokenX(OF), 42], [FACT.tokenX(OF), 144]]} color={DEEP_BLUE} width={3.6} />
    <T x={FACT.tokenX(OF) + 14} y={92} anchor="start" size={17} weight={800} color={DEEP_BLUE}>Attention mang sang</T>
  </Fig>
);

// ── Trên GPT-2 XL, theo Meng và cộng sự ──

const NoiseFig = () => (
  <Fig h={196} label="Embedding của tên là 2, −1, 0, 3. Cộng số ngẫu nhiên −3, 4, 2, −5 thành −1, 3, 2, −2, mô hình không còn đọc ra tên">
    {([['embedding của tên', ['2', '−1', '0', '3'], 'green'], ['số ngẫu nhiên', ['−3', '4', '2', '−5'], 'gray'], ['tên bị che', ['−1', '3', '2', '−2'], 'orange']] as const).map(([t, v, tone], i) => (
      <g key={t}>
        <T x={148 + i * 302} y={34} size={16} color={TONES[tone].text}>{t}</T>
        <Vec x={32 + i * 302} y={48} v={v} pitch={56} tone={tone} />
        {i < 2 && <T x={299 + i * 302} y={78} size={24}>{i ? '=' : '+'}</T>}
      </g>
    ))}
    <T x={450} y={146} size={17}>Xác suất của đáp án đúng giảm từ <tspan fontWeight={800}>27.0%</tspan> xuống <tspan fontWeight={800} fill={TONES.orange.text}>8.5%</tspan></T>
    <Note y={184}>Số trong vector chỉ để minh họa. Xác suất là trung bình 1000 sự kiện trên GPT-2 XL</Note>
  </Fig>
);

const TraceFig = () => (
  <Fig h={264} label="Ba lần chạy. Lần sạch cho đáp án đúng, lần có nhiễu cho đáp án sai, lần có nhiễu nhưng trả lại một vector sạch thì xem đáp án có trở về không">
    {([['1. Chạy sạch', 'green', 'lưu mọi vector', 'đáp án đúng'], ['2. Cộng nhiễu vào tên', 'orange', 'không trả lại gì', 'xác suất giảm'], ['3. Cộng nhiễu, trả lại một ô', 'orange', 'một vector sạch', 'tăng lại bao nhiêu?']] as const).map(([t, tone, mid, out], i) => (
      <g key={t}>
        <Box x={8} y={8 + i * 76} w={260} h={54} t={t} tone={tone} size={16} />
        <Arrow pts={[[274, 35 + i * 76], [350, 35 + i * 76]]} />
        <Box x={356} y={8 + i * 76} w={200} h={54} t={mid} tone={i === 1 ? 'plain' : 'green'} size={16} />
        <Arrow pts={[[562, 35 + i * 76], [638, 35 + i * 76]]} />
        <Box x={644} y={8 + i * 76} w={248} h={54} t={out} tone={i === 2 ? 'blue' : i ? 'orange' : 'green'} size={16} />
      </g>
    ))}
    <Note y={254}>Làm lại lần 3 cho mọi token và mọi lớp</Note>
  </Fig>
);

const SitesFig = () => {
  const px = (l: number) => 200 + l * 13.6;
  return (
    <Fig h={312} label="Lưới token theo lớp của GPT-2 XL. Hai vùng nổi lên là token cuối của tên ở các lớp giữa, cao nhất 8.7% ở lớp 15, và token cuối của câu ở các lớp cuối">
      {['đầu tên', 'giữa tên', 'cuối tên', 'ngay sau tên', 'các token sau', 'cuối câu'].map((t, i) => {
        const hot = i === 2 || i === 5;
        return (
          <g key={t}>
            <T x={186} y={28 + i * 38} anchor="end" size={16} weight={hot ? 800 : 600} color={hot ? DEEP_BLUE : MUTED}>{t}</T>
            <rect x={px(0)} y={8 + i * 38} width={px(47) - px(0)} height={30} rx={8} fill="#F1F5F9" />
          </g>
        );
      })}
      <rect x={px(10)} y={84} width={px(20) - px(10)} height={30} rx={8} fill={DEEP_BLUE} opacity={0.72} />
      <T x={px(21)} y={105} anchor="start" size={16} weight={800}>cao nhất 8.7% ở lớp 15</T>
      <rect x={px(33)} y={198} width={px(47) - px(33)} height={30} rx={8} fill={DEEP_BLUE} opacity={0.72} />
      {[0, 15, 30, 47].map((l) => <T key={l} x={px(l)} y={254} size={14} weight={600} color={MUTED}>{l}</T>)}
      <T x={px(47) + 14} y={254} anchor="start" size={14} weight={600} color={MUTED}>lớp</T>
      <Note y={284}>Phác lại hình 2 của Meng và cộng sự, 2022, ranh giới vùng đọc bằng mắt. GPT-2 XL có 48 lớp</Note>
      <Note y={304}>8.7% là phần xác suất lấy lại được khi trả một vector, trong khoảng 19% đã mất vì nhiễu</Note>
    </Fig>
  );
};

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
    <Note y={254}>Ví dụ theo hình 1 của Geva và cộng sự, 2020. Độ dài thanh chỉ để minh họa</Note>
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
const BY_NOISE = [0.04, 0.06, 0.72, 0.7, 0.69, 0.61, 0.38, 0.25, 0.17, 0.09, 0.05, 0];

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

/** Zhang and Nanda give the ratio as a range, two to five times. */
const RatioFig = () => (
  <Fig h={190} label="Đỉnh của MLP khi cộng nhiễu cao gấp 2 đến 5 lần khi đổi sang tên khác">
    <T x={300} y={52} anchor="end" size={17}>Đổi sang tên khác</T>
    <rect x={320} y={30} width={85} height={34} rx={8} fill="#B6C2D2" />
    <T x={422} y={53} anchor="start" size={16} color={MUTED}>lấy làm mốc</T>
    <T x={300} y={112} anchor="end" size={17}>Cộng nhiễu vào tên</T>
    <rect x={320} y={90} width={425} height={34} rx={8} fill={TONES.orange.stroke} opacity={0.35} />
    <rect x={320} y={90} width={170} height={34} rx={8} fill={TONES.orange.stroke} />
    <T x={756} y={113} anchor="start" size={17} weight={800} color={TONES.orange.text}>gấp 2 đến 5 lần</T>
    <Note y={168}>Đỉnh của MLP ở token cuối của tên. Ví dụ đổi "The Eiffel Tower" thành "The Colosseum"</Note>
  </Fig>
);

const BreakFig = () => (
  <Fig h={296} label="Phần xác suất của Apple lấy lại được khi trả lại ô ở chữ Jobs. Làm hỏng bằng tên khác thì cao tới lớp 8, làm hỏng bằng nhiễu thì giảm từ lớp 5">
    <LayerLines lines={[{ t: 'đổi sang tên khác', at: [10, 0.93], tone: 'blue', v: BY_SWAP.map((v) => Math.min(v, 1)) }, { t: 'cộng nhiễu', at: [3.6, 0.5], tone: 'orange', v: BY_NOISE }]} />
    <Note y={290}>Phần xác suất "Apple" lấy lại được, nên số khác hình đo bằng hiệu logit. GPT-2 small, nhiễu trung bình 32 lần</Note>
  </Fig>
);

const city = (t: string, tone: ToneName) => <Hot key={t} tone={tone}>{t}</Hot>;

export const FACT_SLIDES = {
  'fr-not-there': slide(<>Trong câu Oliver, cái họ có sẵn để chép. Còn khi đọc "Steve Jobs was the founder of", GPT-2 đoán "Apple" dù chữ này <B>không hề có trong câu</B>.</>, <SourceFig />),
  'fr-weights': slide(<>Vậy "Apple" phải đến từ những gì mô hình học được lúc train, tức là từ <B>trọng số</B>. Câu hỏi của bài này là nó nằm trong trọng số của khối nào.</>, <GptMap on={['attention', 'mlp']} />),
  'fr-pair': slide(<>Ta dùng lại activation patching. Lần này câu hỏng thay cả tên người bằng Bill Gates, nên GPT-2 đổi câu trả lời sang <B>"Microsoft"</B>.</>, <PairFig />),
  'fr-sweep': slide(<>Chép từng ô như bài 4.3 thì thấy thứ quyết định câu trả lời nằm ở <B>chữ "Jobs"</B> suốt nhiều lớp, rồi chuyển sang token cuối trong các lớp cuối.</>, <SweepFig />),
  'fr-hidden': slide(<>Hình đó chưa cho biết "Apple" xuất hiện lúc nào. Chép ngay trước lớp 0 đã được 0.93, dù lúc ấy vector <B>mới chỉ mang cái tên</B>.</>, <HiddenFig />),
  'fr-at-name': slide(<>Vì vậy ta chỉ chép phần từng loại khối ghi thêm vào chữ "Jobs". Phần của <B>các khối MLP</B> đưa câu trả lời về nhiều hơn hẳn phần của Attention.</>, (
    <WhoFig best={0} rows={[['12 khối MLP ở "Jobs"', 0.79], ['Riêng MLP ở lớp 0', 0.63], ['12 khối Attention ở "Jobs"', 0.33]]} note="Mức khôi phục, GPT-2 small. Các phần góp chồng lên nhau, nên không cộng lại thành 1" label="Chép output của 12 MLP ở chữ Jobs được 0.79, của riêng MLP lớp 0 được 0.63, của 12 khối Attention được 0.33" />
  )),
  'fr-six': slide(<>Một cặp câu thì chưa nói được gì nhiều. Thử thêm năm cặp sự kiện khác, <B>lần nào MLP cũng hơn</B> Attention ở chỗ cái tên.</>, <SixFig />),
  'fr-at-end': slide(<>Ở token cuối thì ngược lại. Chép phần <B>Attention</B> ghi vào đó là đủ để GPT-2 trả lời "Apple", còn MLP chỉ góp một phần nhỏ.</>, (
    <WhoFig best={0} rows={[['12 khối Attention ở "of"', 1], ['12 khối MLP ở "of"', 0.18]]} note="Mức khôi phục, GPT-2 small. Năm cặp kia cũng được 1.00 khi chép Attention" label="Chép output của 12 khối Attention ở token cuối được 1.00, của 12 MLP được 0.18" />
  )),
  'fr-guess': slide(<>Hai kết quả gợi ra một <B>giả thuyết</B>. MLP ở chữ "Jobs" tra ra "Apple" và ghi vào đó, sau này Attention mang sang token cuối.</>, <GuessFig guess />),
  'fr-noise': slide(<>Meng và cộng sự (2022) có cùng giả thuyết, và thử trên GPT-2 XL lớn hơn. Họ không đổi tên mà <B>cộng nhiễu</B> vào embedding của tên.</>, <NoiseFig />),
  'fr-tracing': slide(<>Sau đó họ trả lại từng vector sạch, xem vector nào làm đáp án đúng quay về. Cách này là denoising, và họ gọi nó là <B>causal tracing</B>.</>, <TraceFig />),
  'fr-two-sites': slide(<>Họ cũng thấy hai chỗ nổi lên, là <B>token cuối của tên</B> và token cuối của câu. Khác với hình của ta, chỗ ở cái tên chỉ nổi lên ở các lớp giữa.</>, <SitesFig />),
  'fr-mlp': slide(<>Tách riêng từng loại khối ở token cuối của tên, <B>MLP</B> cũng đưa đáp án về nhiều hơn Attention. Tới đây giả thuyết đứng vững trên cả hai mô hình.</>, (
    <Fig h={132} label="MLP đưa về 6.6%, attention 1.6%">
      <Bars x={120} y={8} labelW={120} w={470} h={34} gap={12} full={6.6} best={0} tone="gray" bestTone="blue" fmt={(v) => `${v}%`} items={[['MLP', 6.6], ['Attention', 1.6]]} />
      <Note y={122}>Phần xác suất lấy lại được, GPT-2 XL, mỗi lần trả lại 10 lớp liền nhau. Meng và cộng sự, 2022</Note>
    </Fig>
  )),
  'fr-neuron': slide(<>Vì sao MLP tra cứu được? Mỗi neuron có một vector để đọc và một vector để ghi (bài 1.5). Token càng khớp với vector để đọc thì vector để ghi <B>được cộng vào càng mạnh</B>.</>, <NeuronFig />),
  'fr-memory': slide(<>Vì vậy Geva và cộng sự (2020) xem cả khối MLP như một <B>bảng tra</B>. Mỗi neuron là một dòng, dòng nào khớp với câu thì value của dòng đó được cộng vào.</>, <MemoryFig />),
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
  'fr-edit': slide(<>Nếu MLP là bảng tra thì phải <B>ghi đè được một dòng</B>. Meng và cộng sự sửa trọng số của một MLP để mô hình tin rằng tháp Eiffel ở Rome.</>, <EditFig />),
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
      <TableNote>GPT-2 XL, 7500 lần sửa. Đạt là khi đáp án mong đợi hơn đáp án kia về xác suất. Meng và cộng sự, 2022</TableNote>
    </div>
  )),
  'fr-hase-ask': slide(<>Sửa được rồi thì có thể nói sự kiện nằm đúng ở lớp vừa sửa chưa? Nếu đúng, lớp mà causal tracing chỉ ra phải là <B>lớp dễ sửa nhất</B>.</>, <AskEditFig />),
  'fr-hase-layers': slide(<>Hase và cộng sự (2023) dùng ROME sửa 652 sự kiện, thử lần lượt ở chín lớp của GPT-J. Lớp nào cũng <B>sửa được gần như hoàn toàn</B>, chỉ trừ lớp cuối.</>, <LayersFig />),
  'fr-hase': slide(<>Vậy causal tracing có giúp chọn lớp không? Biết kết quả của nó <B>gần như không giúp đoán</B> lần sửa nào thành công, nên sửa được chưa có nghĩa là sự kiện nằm ở đó.</>, (
    <Fig h={150} label="Lớp được sửa giải thích 94.7% khác biệt giữa các lần sửa, kết quả causal tracing giải thích 1.6%">
      <Bars x={40} y={8} labelW={330} w={400} h={38} gap={14} full={100} best={1} tone="gray" bestTone="orange" fmt={(v) => `${v}%`} items={[['Biết sửa ở lớp số mấy', 94.7], ['Biết kết quả causal tracing ở lớp đó', 1.6]]} />
      <Note y={140}>Giải thích được bao nhiêu phần khác biệt giữa các lần sửa (R²). Biết số lớp là gần đủ, vì chỉ lớp cuối kém hẳn</Note>
    </Fig>
  )),
  'fr-break': slide(<>Vẫn chép ô ở chữ "Jobs". Làm hỏng câu bằng <B>nhiễu</B> thì chỉ các lớp 2 đến 5 nổi lên, còn đổi sang tên khác thì từ lớp 2 tới lớp 8 đều cao.</>, <BreakFig />),
  'fr-zhang': slide(<>Zhang và Nanda (2023) thấy điều tương tự trên GPT-2 XL. Vùng MLP ở giữa mà Meng và cộng sự tìm ra <B>mờ đi nhiều</B> khi đổi sang tên khác thay vì cộng nhiễu.</>, <RatioFig />),
  'fr-tools': slide(<>Chương này đã dùng năm cách can thiệp. Mỗi cách trả lời <B>một câu hỏi riêng</B>, nên khi đọc một kết quả, cần xem nó đến từ cách nào.</>, (
    <Table size={15.5} head={['Cách làm', 'Cho biết', 'Chưa cho biết']} rows={[
      ['Tắt head (4.1)', 'Mất head này thì câu trả lời đổi bao nhiêu', 'Head khác có bù vào không'],
      ['Activation patching (4.3)', 'Thông tin khác nhau giữa hai câu nằm ở đâu', 'Phần hai câu giống nhau'],
      ['Cắt đường nối (4.9)', 'Khối nào gửi thẳng cho khối nào', 'Đường nối đó mang thông tin gì'],
      ['Ước lượng bằng gradient (4.10)', 'Nên thử ở đâu trước', 'Kết quả khi thay đổi lớn'],
      ['Sửa trọng số (4.12)', 'Sửa ở đây có đổi được câu trả lời', 'Sự kiện có nằm đúng ở đây không'],
    ]} />
  )),
  'fr-known': slide(<>MLP có vai trò lớn khi mô hình nhớ một sự kiện, điều này khá chắc. Nói một sự kiện <B>nằm gọn ở một lớp</B> thì chưa có bằng chứng.</>, (
    <Known rows={[
      ['Ở cái tên, MLP góp nhiều hơn Attention', 'Từng neuron MLP đang giữ thứ gì (chương 5 và 6)'],
      ['Ở token cuối, Attention mang câu trả lời tới', 'Vì sao riêng MLP ở lớp 0 đã được 0.63'],
      ['Sửa một MLP có thể đổi một sự kiện', 'Vì sao sửa ở lớp khác cũng được'],
    ]} />
  )),
  'fr-sources': slide(<>Các số của GPT-2 small do khóa học đo trên sáu cặp câu. Số của những mô hình khác lấy từ <B>các nguồn sau</B>.</>, (
    <Sources items={[
      ['Meng và cộng sự, 2022', 'Locating and Editing Factual Associations in GPT'],
      ['Geva và cộng sự, 2020', 'Transformer Feed-Forward Layers Are Key-Value Memories'],
      ['Hase và cộng sự, 2023', 'Does Localization Inform Editing?'],
      ['Zhang và Nanda, 2023', 'Towards Best Practices of Activation Patching in Language Models'],
    ]} />
  )),
};
