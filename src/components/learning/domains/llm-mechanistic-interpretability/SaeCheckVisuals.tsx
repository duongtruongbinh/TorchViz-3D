// Chapter 5, lesson 5.5: does the list of a Sparse Autoencoder hold everything, and are the names of its rows right.
// Anchor: the vectors before layer 7 go on as they are, or through the SAE first. Measured on GPT-2 small unless a paper is cited.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Fig, Grid, MUTED, slide, Sources, T, Table, TONES, type ToneName } from '../deep-learning/transformer/kit';
import { NoteRow, OLIVER } from './NoteRow';
import { Hot, ILLUSTRATIVE, Known, Look, Note, SentenceRow, TableNote } from './shared';

/** Anchor. `p` is the probability of "Window" after the detour through the SAE. */
const DetourFig = ({ p }: { p?: string }) => (
  <Fig h={272} label={`Vector trước lớp 7 chạy tiếp thì GPT-2 đoán "Window" 48.5%. Thay bằng bản SAE dựng lại thì ${p ? `còn ${p}` : 'chưa biết'}`}>
    <SentenceRow y={6} />
    <path d="M 30 46 V 54 H 870 V 46" fill="none" stroke="#94A3B8" strokeWidth={1.8} />
    <Arrow pts={[[90, 54], [90, 116]]} />
    <Box x={20} y={122} w={140} h={56} t="lớp 0 đến 6" tone="gray" size={16} />
    <Arrow pts={[[166, 140], [196, 140], [196, 98], [404, 98]]} />
    <Arrow pts={[[166, 160], [196, 160], [196, 208], [222, 208]]} />
    <T x={300} y={88} size={16}>vector thật</T>
    <Box x={230} y={184} w={74} h={48} t="SAE" tone="violet" size={17} />
    <Arrow pts={[[310, 208], [404, 208]]} />
    <T x={357} y={198} size={14.5}>dựng lại</T>
    {[74, 184].map((y) => <Box key={y} x={412} y={y} w={150} h={48} t="lớp 7 đến 11" tone="gray" size={16} />)}
    {[98, 208].map((y) => <Arrow key={y} pts={[[568, y], [612, y]]} />)}
    {([[74, '48.5%', 'blue'], [184, p ?? '??', 'orange']] as const).map(([y, v, tone]) => (
      <g key={y}>
        <T x={692} y={y + 30} size={17}>"Window"</T>
        <Box x={752} y={y} w={110} h={48} t={v} tone={tone} size={20} dash={v === '??'} strong={v !== '??'} />
      </g>
    ))}
    <Note y={264}>Mọi token đều qua SAE, trừ token đầu câu</Note>
  </Fig>
);

const CasesFig = () => (
  <Fig h={186} label="Danh sách đủ thì xác suất vẫn gần 48.5%. Danh sách thiếu thì xác suất tụt xa">
    {([['Danh sách đủ', 'lớp 7 nhận được gần như vector cũ', 'gần 48.5%', 'green'], ['Danh sách thiếu', 'mất thứ mà các lớp sau cần', 'thấp hơn nhiều', 'orange']] as const).map(([a, b, c, tone], i) => {
      const y = 12 + i * 88;
      return (
        <g key={a}>
          <Box x={20} y={y} w={210} h={64} t={a} tone={tone} size={18} />
          <Arrow pts={[[238, y + 32], [284, y + 32]]} />
          <Box x={292} y={y} w={330} h={64} t={b} size={16.5} />
          <Arrow pts={[[630, y + 32], [676, y + 32]]} />
          <Box x={684} y={y} w={196} h={64} t={c} tone={tone} size={18} />
        </g>
      );
    })}
  </Fig>
);

const ErrorTermFig = () => (
  <Fig h={176} label="Vector thật bằng bản dựng lại cộng error term. Bản dựng lại gồm 59 latent, error term chưa biết là gì">
    {([['vector thật', 'dài 97.3', 10, 'gray', false], ['bản dựng lại', 'dài 81.9', 330, 'gray', false], ['error term', 'dài 32.1', 650, 'orange', true]] as const).map(([t, sub, x, tone, dash]) => <Box key={t} x={x} y={20} w={240} h={72} t={t} sub={sub} tone={tone} size={18} dash={dash} />)}
    <T x={290} y={65} size={26}>=</T>
    <T x={610} y={65} size={26}>+</T>
    <T x={450} y={118} size={16} color={MUTED}>59 latent cộng lại</T>
    <T x={770} y={118} size={16} color={TONES.orange.text}>chưa biết là gì</T>
    <Note y={164}>Đo ở chữ "Window" đầu tiên. Độ dài của vector không cộng thẳng được như số</Note>
  </Fig>
);

const TwoPartsFig = () => (
  <Fig h={218} label='Ở "Window" thứ hai, vector có hai phần: đây là Window, và ghi chú đứng sau Oliver'>
    <g transform="translate(0 -92)">
      <NoteRow words={OLIVER} first="." prompt={{ 2: 'blue' }} self={{ 2: 'blue' }} note={{ 2: 'green' }} written={[1, 2, 3, 4, 5, 6, 7]} />
    </g>
    <Note y={212}>Nửa sau của prompt. Hình ở chương 3, ghi chú do head 4.11 và bốn head khác viết</Note>
  </Fig>
);

const KeptFig = () => (
  <Fig h={164} label="SAE giữ 72% phần nói đây là chữ nào, và 37% phần ghi chú đứng sau ai">
    {[10, 62].map((y) => <rect key={y} x={290} y={y} width={480} height={38} rx={8} fill="#F1F5F9" />)}
    <T x={782} y={34} anchor="start" size={14} color={MUTED}>100%</T>
    <Bars x={60} y={10} labelW={230} w={480} h={38} gap={14} full={1} best={1} tone="gray" bestTone="orange" fmt={(v) => `${Math.round(v * 100)}%`} items={[['đây là chữ nào', 0.72], ['ghi chú, đứng sau ai', 0.37]]} />
    <Note y={130}>Ví dụ đổi "Oliver" thành "Emma", vector thật ở "Window" dịch 16.1, bản dựng lại chỉ dịch theo 5.6, tức 35%.</Note>
    <Note y={150}>Hai số trong hình là trung bình khi đổi qua lại 8 tên và 8 họ</Note>
  </Fig>
);

const WINDOW = 10;
const LAST = 15;

const LookFig = () => (
  <Fig h={300} label='Head 7.10 ở "Oliver" cuối nhìn "Window" thứ hai 0.80 trong GPT-2 gốc, và 0.22 khi qua SAE'>
    {([['GPT-2 gốc', '0.80', 8, 'green', 104], ['Qua SAE', '0.22', 2.4, 'orange', 236]] as const).map(([t, v, w, tone, y]) => (
      <g key={t}>
        <T x={24} y={y - 26} anchor="start" size={17} weight={800} color={TONES[tone].text}>{t}</T>
        <Look from={LAST} to={WINDOW} y={y} h={72} w={w} label={v} tone={tone} />
        <SentenceRow y={y} tones={{ [WINDOW]: tone, [LAST]: 'gray' }} />
      </g>
    ))}
    <Note y={294}>Lệch ngẫu nhiên dài đúng bằng error term, thử 20 lần, thì trung vị vẫn là 0.66</Note>
  </Fig>
);

const ShrinkFig = () => {
  const rows = [['Đúng ra', '3', '1'], ['λ = 0.5', '2.75', '0.75'], ['λ = 1', '2.5', '0.5'], ['λ = 2', '2', '0']] as const;
  return (
    <Fig h={280} label="λ càng lớn, mọi độ mạnh càng bị hạ. Cửa sổ từ 3 còn 2, họ người từ 1 về 0">
      {['cửa sổ', 'họ người'].map((t, j) => <T key={t} x={220 + j * 370} y={20} anchor="start" size={16} weight={800}>{t}</T>)}
      {rows.map(([t, a, b], i) => {
        const y = 34 + i * 48;
        const c: ToneName = i ? 'orange' : 'gray';
        return (
          <g key={t}>
            <T x={196} y={y + 24} anchor="end" size={16}>{t}</T>
            {[a, b].map((v, j) => {
              const w = Number(v) * 86;
              return (
                <g key={j}>
                  <rect x={220 + j * 370} y={y} width={Math.max(w, 3)} height={34} rx={8} fill={TONES[c].stroke} opacity={0.7} />
                  <T x={230 + j * 370 + w} y={y + 24} anchor="start" size={18} weight={800} color={v === '0' ? TONES.orange.text : DARK_INK}>{v}</T>
                </g>
              );
            })}
          </g>
        );
      })}
      <Note y={250}>Ví dụ (3, 1) ở bài trước. Với λ = 0.5, danh sách 2.75 và 0.75 bị phạt 1.875, ít hơn mức 2 của danh sách 3 và 1</Note>
      <Note y={270}>{ILLUSTRATIVE}. Ghi chú "Oliver" có mất vì lý do này không thì chưa kiểm</Note>
    </Fig>
  );
};

const RULES: ReadonlyArray<readonly [string, readonly string[], ToneName, string]> = [
  ['Điểm đo được', ['3', '1', '−2'], 'gray', ''],
  ['Có phạt, λ = 1', ['2.5', '0.5', '0'], 'orange', 'dòng nào cũng bị hạ'],
  ['TopK, k = 1', ['3', '0', '0'], 'blue', 'giữ đúng một dòng lớn nhất'],
  ['JumpReLU, ngưỡng 0.5', ['3', '1', '0'], 'blue', 'giữ mọi dòng trên 0.5'],
];

const RulesFig = () => (
  <Fig h={272} label="Từ điểm 3, 1, −2, cách có phạt cho 2.5, 0.5, 0, TopK cho 3, 0, 0, JumpReLU cho 3, 1, 0">
    <Grid x={230} y={30} rows={4} cols={3} cw={120} ch={44} gap={7} size={18} colLabels={['cửa sổ', 'họ người', 'món ăn']} rowLabels={RULES.map(([t]) => t)} cell={(i, j) => {
      const [, v, tone] = RULES[i];
      const on = i > 0 && v[j] !== '0';
      return { t: v[j], fill: on ? TONES[tone].fill : '#F1F5F9', color: on ? TONES[tone].text : i ? '#94A3B8' : DARK_INK };
    }} />
    {RULES.map(([t, , tone, note], i) => <T key={t} x={626} y={58 + i * 51} anchor="start" size={16} color={TONES[tone].text}>{note}</T>)}
    <Note y={262}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const TradeFig = () => {
  const px = (l0: number) => 130 + ((Math.log10(l0) - 1) / 1.6) * 640;
  const py = (v: number) => 210 - ((v - 65) / 35) * 184;
  const pts = [[10.8, 69], [25.1, 83], [50.3, 89.5], [97.3, 92.5], [329.7, 96.6]] as const;
  return (
    <Fig h={308} label="Số latent bật mỗi token càng ít thì mô hình giữ lại càng ít khả năng. 10.8 latent giữ 69.0%, 329.7 latent giữ 96.6%">
      <path d="M 130 14 V 210 H 790" fill="none" stroke="#94A3B8" strokeWidth={1.8} />
      {[70, 80, 90, 100].map((v) => <T key={v} x={120} y={py(v) + 5} anchor="end" size={14} weight={600} color={MUTED}>{`${v}%`}</T>)}
      {[10, 30, 100, 300].map((v) => <T key={v} x={px(v)} y={230} size={14} weight={600} color={MUTED}>{v}</T>)}
      <T x={142} y={22} anchor="start" size={14} weight={600} color={MUTED}>khả năng đoán chữ còn giữ được</T>
      <T x={790} y={252} anchor="end" size={14} weight={600} color={MUTED}>số latent bật mỗi token</T>
      <path d={pts.map(([a, b], i) => `${i ? 'L' : 'M'} ${px(a)} ${py(b)}`).join(' ')} fill="none" stroke="#94A3B8" strokeWidth={3.4} />
      {pts.map(([a, b]) => (
        <g key={a}>
          <circle cx={px(a)} cy={py(b)} r={6} fill={b < 70 ? DEEP_BLUE : '#94A3B8'} />
          <T x={px(a) + 12} y={py(b) + (b < 70 ? 6 : 24)} anchor="start" size={16} weight={b < 70 ? 800 : 500} color={b < 70 ? DEEP_BLUE : MUTED}>{`${b.toFixed(1)}%`}</T>
        </g>
      ))}
      <Note y={280}>SAE thường của Gemma-7B, Rajamanoharan và cộng sự, 2024a. Xóa hẳn vector ở chỗ đó thì tính là 0%</Note>
      <Note y={300}>Đây là trung bình trên nhiều văn bản. Một prompt riêng như "Oliver Window" có thể giảm nhiều hơn</Note>
    </Fig>
  );
};

const GLOBAL = [
  ['The global economy is slowing down', 'kinh tế toàn cầu', '53.9'],
  ['Climate change is getting worse', 'biến đổi khí hậu', '0'],
  ['Carbon emissions warm the planet', 'khí thải làm Trái Đất nóng lên', '0'],
  ['declare it as a global variable', 'biến toàn cục trong lập trình', '50.3'],
  ['the global minimum of the function', 'cực tiểu toàn cục trong toán', '52.5'],
] as const;

const GlobalTable = ({ known }: { known?: boolean }) => (
  <div>
    <Table size={16} head={['Câu', 'Nghĩa', 'Nếu tên đúng', 'Đo được']} rows={GLOBAL.map(([s, vi, v], i) => {
      const wrong = (i < 3) === (v === '0');
      return [s, vi, i < 3 ? 'bật' : 'không bật', known ? <Hot key="v" tone={wrong ? 'orange' : 'blue'}>{v}</Hot> : <Hot key="v" tone="orange">??</Hot>];
    })} />
    <TableNote>Tên lấy từ Neuronpedia, do gpt-3.5-turbo viết{known ? '. Màu cam là chỗ trái với tên gọi' : ''}</TableNote>
  </div>
);

const AbsorbFig = () => (
  <Fig h={190} label="Với các từ bắt đầu bằng S khác, latent bắt đầu bằng S bật. Với từ short, latent này không bật, chỉ latent của từ short bật">
    <Grid x={330} y={34} rows={2} cols={2} cw={200} ch={52} gap={8} size={17} rowLabels={['latent "bắt đầu bằng S"', 'latent "short"']} colLabels={['nhiều từ bắt đầu bằng S', 'từ "short"']} cell={(i, j) => {
      const on = i === j;
      const bad = i === 0 && j === 1;
      return { t: on ? 'bật' : 'không bật', fill: on ? TONES.gray.fill : bad ? TONES.orange.fill : '#F8FAFC', color: on ? DARK_INK : bad ? TONES.orange.text : '#94A3B8', ring: bad ? TONES.orange.stroke : undefined };
    }} />
    <Note y={178}>Chanin và cộng sự, 2024, một SAE của Gemma. Họ gặp chuyện này ở mọi SAE đã thử</Note>
  </Fig>
);

export const SAE_CHECK_SLIDES = {
  'se-ask': slide(<>Ngay trước lớp 7, ta thay vector của mọi token bằng bản dựng lại từ danh sách, rồi cho GPT-2 chạy tiếp. Nó còn đoán <B>"Window"</B> với 48.5% như cũ không?</>, <DetourFig />),
  'se-two': slide(<>Các lớp sau chỉ thấy bản dựng lại. Nếu danh sách đã đủ thì kết quả gần như cũ. Nếu nó <B>làm mất thứ gì</B> mà các lớp sau cần thì xác suất phải tụt xa.</>, <CasesFig />),
  'se-result': slide(<>Xác suất chỉ còn <B>0.4%</B>. Vậy danh sách của SAE còn thiếu một thứ mà GPT-2 cần để đoán ra "Window".</>, <DetourFig p="0.4%" />),
  'se-error': slide(<>Lấy vector thật trừ bản dựng lại thì được phần SAE bỏ sót, gọi là <B>error term</B>. Thứ làm GPT-2 quên "Window" phải nằm trong phần này.</>, <ErrorTermFig />),
  'se-control': slide(<>Hay vector lệch kiểu nào cũng hỏng? Ta thử lệch ngẫu nhiên, dài đúng bằng error term, và gần như <B>không lần nào</B> tệ bằng SAE.</>, (
    <div>
      <Table size={16} head={['Tên trong prompt', 'GPT-2 gốc', 'Qua SAE', 'Lệch ngẫu nhiên, trung bình', 'Số lần tệ hơn SAE']} rows={[
      ['Oliver Window', '48.5%', <Hot key="a" tone="orange">0.4%</Hot>, '31.8%', '0 trong 20'],
      ['Emma Lake', '41.9%', '9.1%', '30.4%', '0 trong 20'],
      ['David Bridge', '67.4%', '26.2%', '59.9%', '1 trong 20'],
      ['Sarah Cloud', '66.8%', '8.3%', '53.5%', '0 trong 20'],
      ]} />
      <TableNote>Thêm ba tên khác đặt vào cùng prompt, để chắc rằng không chỉ "Oliver Window" bị vậy</TableNote>
    </div>
  )),
  'se-parts': slide(<>Đó là thứ gì? Nhớ lại chương 3, "Window" thứ hai mang một <B>ghi chú</B> rằng nó đứng sau "Oliver". Head 7.10 cần ghi chú này để biết phải nhìn vào "Window".</>, <TwoPartsFig />),
  'se-kept': slide(<>SAE giữ khá tốt phần nói đây là chữ nào, nhưng chỉ giữ <B>37%</B> phần ghi chú. Phần ghi chú còn lại nằm trong error term.</>, <KeptFig />),
  'se-look': slide(<>Ghi chú mờ đi thì head 7.10 khó tìm. Mức chú ý từ "Oliver" cuối tới "Window" giảm từ 0.80 còn <B>0.22</B>.</>, <LookFig />),
  'se-back': slide(<>Trả lại đúng ghi chú "Oliver" thì 7.10 nhìn lại "Window", nhưng GPT-2 vẫn đoán sai. Vậy error term còn chứa <B>những thứ khác</B> mà ta chưa đọc được.</>, (
    <div>
      <Table size={17} head={['Vector đưa cho lớp 7', 'Head 7.10 nhìn "Window"', 'Xác suất "Window"']} rows={[
        ['Bản dựng lại', '0.22', '0.4%'],
        ['Thêm ghi chú của tên khác', '0.14 đến 0.25', '0.3% đến 0.5%'],
        ['Thêm ghi chú "Oliver"', <Hot key="a">0.61</Hot>, <Hot key="b" tone="orange">0.5%</Hot>],
        ['Thêm toàn bộ error term', '0.80', '48.5%'],
      ]} />
      <TableNote>Ghi chú là phần đổi theo tên đứng trước mà SAE làm mất, thêm lại ở "Window" thứ hai. Tên khác gồm bảy tên</TableNote>
    </div>
  )),
  'se-shrink': slide(<>Một lý do SAE bỏ sót là lúc train, tổng độ mạnh bị phạt. Phạt càng nặng, tức λ càng lớn, thì mọi dòng càng bị hạ và <B>dòng nhỏ về 0 trước</B>. Đây là shrinkage.</>, <ShrinkFig />),
  'se-rules': slide(<>Có thể giữ danh sách ngắn mà <B>không phạt độ mạnh</B>. TopK giữ k dòng lớn nhất, JumpReLU giữ các dòng vượt ngưỡng, và dòng được giữ thì không bị hạ.</>, <RulesFig />),
  'se-tradeoff': slide(<>Danh sách càng ngắn thì mô hình <B>đoán chữ càng kém</B>. Vì vậy khi đọc về một SAE, luôn xem cả số latent bật lẫn phần khả năng đoán chữ còn giữ được.</>, <TradeFig />),
  'se-names': slide(<>Vậy danh sách chưa đủ. Còn tên của mỗi dòng có đúng không? Latent #17676 được máy đặt tên là <B>"các vấn đề toàn cầu"</B>. Nếu tên đúng thì nó phải bật ở ba câu đầu.</>, <GlobalTable />),
  'se-global': slide(<>Nó im lặng với khí hậu và khí thải, nhưng bật với biến toàn cục trong lập trình. Vậy nó chủ yếu nhận ra <B>chữ "global"</B>, còn tên gọi thì sai.</>, <GlobalTable known />),
  'se-absorb': slide(<>Tên đúng cũng chưa đủ. Một SAE của Gemma có latent cho các từ bắt đầu bằng "S", nhưng nó <B>bỏ sót "short"</B>. Để latent riêng của từ đó làm thay thì danh sách ngắn hơn.</>, <AbsorbFig />),
  'se-known': slide(<>SAE cho ta những dòng đọc được, nhưng danh sách <B>không đầy đủ</B>, và mỗi cái tên phải được thử. Còn ba điều bài này chưa trả lời được.</>, (
    <Known rows={[
      ['Qua SAE, "Window" từ 48.5% còn 0.4%', 'Phần còn lại của error term chứa gì'],
      ['Ghi chú về chữ đứng trước chỉ còn 37%', 'Nó mất vì shrinkage hay vì lý do khác'],
      ['Latent #17676 mang tên sai', 'Trong 24 576 latent có bao nhiêu tên sai'],
    ]} />
  )),
  'se-next': slide(<>Tới giờ ta mới thay cả vector. Nếu chỉ <B>tắt một latent</B>, ví dụ latent mạnh nhất, thì câu trả lời có kém đi không? Lab sau sẽ thử.</>, (
    <Fig h={206} label='Prompt kết thúc bằng "a global", GPT-2 đoán priority 53.0%. Tắt latent mạnh nhất thì chưa biết'>
      <T x={450} y={24} size={17}>"Mitigating the risk of extinction from AI should be a <tspan fontWeight={800} fill={DEEP_BLUE}>global</tspan>"</T>
      {([['GPT-2 gốc', '53.0%', 'blue'], ['Tắt #17676, mạnh nhất', '??', 'orange']] as const).map(([t, v, tone], i) => (
        <g key={t}>
          <T x={400} y={78 + i * 62} anchor="end" size={17}>{t}</T>
          <Arrow pts={[[414, 72 + i * 62], [456, 72 + i * 62]]} />
          <T x={510} y={78 + i * 62} size={17}>"priority"</T>
          <Box x={562} y={48 + i * 62} w={110} h={48} t={v} tone={tone} dash={v === '??'} size={20} />
        </g>
      ))}
      <Note y={196}>"Giảm nguy cơ tuyệt chủng do AI nên là một ưu tiên toàn cầu", priority nghĩa là ưu tiên</Note>
    </Fig>
  )),
  'se-sources': slide(<>Các số về GPT-2 được <B>đo bằng code</B>, một phần in ra ở lab 5.6.</>, (
    <Sources items={[
      ['Gao và cộng sự, 2024', 'Scaling and evaluating sparse autoencoders'],
      ['Rajamanoharan và cộng sự, 2024a, 2024b', 'Gated Sparse Autoencoders. JumpReLU Sparse Autoencoders'],
      ['Chanin và cộng sự, 2024', 'A is for Absorption'],
    ]} />
  )),
};
