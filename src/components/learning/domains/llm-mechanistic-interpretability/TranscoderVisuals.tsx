// Lesson 7.1: what the MLP of layer 10 recognises in "went" when it adds 2.30 to "to" (continues lesson 1.5).
// Anchor: the prompt, the block of layer 10 and its score for "to", on one line. Numbers were measured on GPT-2 small with the
// public transcoders of Dunefsky et al., one per layer, 24 576 features each, and checked with a second script.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Fig, Grid, MUTED, slide, Sources, T, TONES, type ToneName, Vec } from '../llm-ai-engineering/transformer/kit';
import { Note, num, sentenceParts } from './shared';

const prompt = sentenceParts(['My', 'friend', 'Oliver', 'Window', 'went']);
const WENT = 4;
const SHIFT = 187 - prompt.tokenX(2);

/** Prompt, block, score for "to", on one line. The arrows stay at the same place on every slide. */
const Line = ({ y = 0, t, sub, tone = 'gray', dash, to = '+2.30', end = '"to"', children }: { y?: number; t?: string; sub?: string; tone?: ToneName; dash?: boolean; to?: string; end?: string; children?: React.ReactNode }) => (
  <g transform={`translate(0 ${y})`}>
    <g transform={`translate(${SHIFT} 0)`}><prompt.SentenceRow y={33} tones={{ [WENT]: 'blue' }} /></g>
    <Arrow pts={[[prompt.tokenX(WENT) + SHIFT + 32, 50], [418, 50]]} />
    <Box x={426} y={4} w={260} h={92} t={children ? undefined : t} sub={sub} tone={tone} dash={dash} size={18} />
    {children}
    <Arrow pts={[[694, 50], [742, 50]]} />
    <Box x={750} y={20} w={136} h={60} t={end} sub={to} tone="blue" size={18} />
  </g>
);

/** Same scale for the MLP and for its transcoder, so the two pictures can be laid over each other. */
const SumFig = ({ up, down, bias, total, unit, top }: { up: number; down: number; bias: number; total: number; unit: string; top?: ReadonlyArray<readonly [string, number]> }) => {
  const px = (v: number) => 270 + v * 58;
  const bars = [[`${unit} nâng "to"`, 0, up, 'orange'], [`${unit} hạ "to"`, up + down, up, 'gray'], ['hằng số của khối', up + down, up + down + bias, 'orange'], ['cả khối', 0, total, 'blue']] as const;
  const value = [up, down, bias, total];
  return (
    <Fig h={top ? 356 : 232} label={`Các ${unit} nâng "to" ${up}, hạ ${-down}, hằng số ${bias}, cả khối thêm ${total}`}>
      <path d="M 270 4 V 200" stroke="#CBD5E1" strokeWidth={1.6} />
      {bars.map(([t, a, b, tone], i) => (
        <g key={t}>
          <T x={256} y={30 + i * 50} size={16} anchor="end" weight={i === 3 ? 800 : undefined}>{t}</T>
          <rect x={px(a)} y={8 + i * 50} width={Math.max(4, px(b) - px(a))} height={34} rx={i === 1 && -down < 0.2 ? 1 : 7} fill={i === 3 ? DEEP_BLUE : TONES[tone].stroke} opacity={0.78} />
          <T x={px(b) + 12} y={31 + i * 50} size={18} anchor="start" weight={800} color={i === 3 ? DEEP_BLUE : i === 1 ? MUTED : TONES.orange.text}>{`${value[i] > 0 ? '+' : ''}${num(value[i], 2)}`}</T>
        </g>
      ))}
      {top && (
        <g>
          <T x={450} y={236} size={16}>năm feature nâng "to" nhiều nhất</T>
          {top.map(([t, v], i) => <Box key={t} x={66 + i * 156} y={250} w={144} h={58} t={t} sub={`+${v}`} tone={i ? 'gray' : 'blue'} size={16} />)}
          <Note y={342}>Đo trên GPT-2 small. #5154 là số thứ tự của feature, chưa phải tên</Note>
        </g>
      )}
      {!top && <Note y={226}>Neuron 2287 ở bài 1.5 nâng 0.34 trong số đó. Hằng số là phần khối ghi ở mọi chữ như nhau. Đo trên GPT-2 small</Note>}
    </Fig>
  );
};

const SaeFig = () => (
  <Fig h={286} label="Một SAE đọc input của MLP, một SAE đọc output của MLP. MLP ở giữa vẫn là dấu hỏi">
    <Box x={350} y={20} w={200} h={76} t="MLP lớp 10" sub="tính thế nào ??" tone="orange" dash size={18} />
    {[['input', 60], ['output', 660]].map(([t, x], i) => (
      <g key={t}>
        <Vec x={x as number} y={36} v={['…', '…', '…']} pitch={56} />
        <T x={(x as number) + 88} y={26} size={16}>{t}</T>
        <Arrow pts={i ? [[556, 58], [650, 58]] : [[242, 58], [342, 58]]} />
        <Arrow pts={[[(x as number) + 88, 88], [(x as number) + 88, 118]]} />
        <Box x={(x as number) + 28} y={124} w={120} h={42} t="SAE" />
        <Arrow pts={[[(x as number) + 88, 170], [(x as number) + 88, 198]]} />
        <Box x={(x as number) - 2} y={204} w={180} h={46} t="danh sách" sub={i ? 'của output' : 'của input'} tone="blue" />
      </g>
    ))}
    <T x={450} y={222} size={16} color={TONES.orange.text}>hai danh sách, chưa có đường nối</T>
  </Fig>
);

/** Dots standing for neurons or features. `lit` of them are on. */
const Dots = ({ lit }: { lit?: readonly number[] }) => (
  <g>
    {Array.from({ length: 105 }, (_, i) => {
      const on = !lit || lit.includes(i);
      return <circle key={i} cx={450 + (i % 21) * 10.6} cy={20 + Math.floor(i / 21) * 15} r={4.2} fill={on ? (lit ? DEEP_BLUE : TONES.orange.stroke) : '#E2E8F0'} opacity={on && !lit ? 0.35 + ((i * 37) % 60) / 100 : 1} />;
    })}
  </g>
);

const JobFig = () => (
  <Fig h={296} label="MLP có 3 072 neuron, gần như neuron nào cũng góp. Transcoder có 24 576 feature, chỉ 76 feature bật ở went. Cả hai cùng input và phải ra output gần giống nhau">
    <Line end="output" to="của MLP"><Dots /></Line>
    <T x={556} y={118} size={15} color={TONES.orange.text}>MLP: 3 072 neuron, gần như neuron nào cũng góp</T>
    <Line y={142} end="output" to="gần giống"><Dots lit={[17, 46, 71, 88]} /></Line>
    <T x={556} y={260} size={15} color={DEEP_BLUE}>transcoder: 24 576 feature, chỉ 76 feature bật</T>
    <Note y={290}>76 là số đếm ở chữ "went". Số chấm chỉ để minh họa</Note>
  </Fig>
);

const DiffFig = () => (
  <Fig h={234} label="SAE đọc một vector và dựng lại chính nó. Transcoder đọc input của MLP và dựng output của MLP">
    {([['SAE', 'một vector', 'chính vector đó', 'gray'], ['Transcoder', 'input của MLP', 'output của MLP', 'blue']] as const).map(([t, a, b, tone], i) => {
      const y = 20 + i * 98;
      return (
        <g key={t}>
          <T x={130} y={y + 35} anchor="end" size={18} weight={800} color={i ? DEEP_BLUE : DARK_INK}>{t}</T>
          <Box x={156} y={y} w={170} h={58} t={a} sub="đọc" size={16} />
          <Arrow pts={[[332, y + 29], [388, y + 29]]} />
          <Box x={396} y={y} w={210} h={58} t="danh sách ngắn" sub="vài chục dòng khác 0" size={16} />
          <Arrow pts={[[612, y + 29], [668, y + 29]]} />
          <Box x={676} y={y} w={200} h={58} t={b} sub="phải dựng" tone={tone} strong={!!i} size={16} />
        </g>
      );
    })}
    <Note y={222}>Một feature của transcoder có vai trò giống một latent của SAE</Note>
  </Fig>
);

const SwapFig = ({ v }: { v?: boolean }) => (
  <Fig h={278} label={v ? 'GPT-2 gốc đoán to 45.1%, khối thêm 2.30 điểm. Thay MLP lớp 10 bằng transcoder thì to 49.9%, khối thêm 2.56 điểm' : 'GPT-2 gốc đoán to 45.1%. Thay MLP lớp 10 bằng transcoder thì chưa biết'}>
    <T x={392} y={54} color={MUTED}>lớp 10 dùng</T>
    <T x={566} y={54} color={MUTED}>thêm cho "to"</T>
    <T x={712} y={54} color={MUTED}>xác suất "to"</T>
    {([['MLP', '+2.30', '45.1%'], ['transcoder', v ? '+2.56' : '??', v ? '49.9%' : '??']] as const).map(([t, a, b], i) => {
      const y = 68 + i * 80;
      const open = b === '??';
      return (
        <g key={t}>
          <T x={284} y={y + 34} anchor="end" size={17}>{i ? 'sau khi thay' : 'GPT-2 gốc'}</T>
          <Box x={306} y={y} w={172} h={56} t={t} tone={i ? 'blue' : 'gray'} size={18} />
          <Box x={510} y={y} w={112} h={56} t={a} tone={open ? 'orange' : 'gray'} dash={open} size={20} />
          <Box x={654} y={y} w={116} h={56} t={b} tone={open ? 'orange' : i ? 'blue' : 'gray'} dash={open} strong={v && !!i} size={20} />
        </g>
      );
    })}
    <T x={450} y={16} size={16}>"My friend Oliver Window <tspan fontWeight={800} fill={DEEP_BLUE}>went</tspan>" rồi tới chữ gì</T>
    <Note y={268}>Đo trên GPT-2 small. Mười một lớp còn lại giữ nguyên MLP gốc</Note>
  </Fig>
);

const OneFig = () => (
  <Fig h={270} label="Feature 5154 đọc went, bật 14.3 và nâng to 0.58. Nó chỉ nhận ra chữ went, hay nhận ra có người di chuyển">
    <Line t="feature #5154" sub="bật 14.3" tone="blue" to="+0.58" />
    <T x={450} y={146} size={16}>Nó bật vì điều gì ở "went"</T>
    <Box x={80} y={166} w={350} h={66} t='chỉ nhận ra chữ "went"' sub="câu nào có chữ này cũng bật" tone="green" size={17} />
    <Box x={470} y={166} w={350} h={66} t="nhận ra có người di chuyển" sub='bật cả với "goes", "walked"' tone="orange" size={17} />
    <Note y={262}>Bật 14.3 là độ mạnh, giống neuron 2287 bật 3.72. Đo trên GPT-2 small</Note>
  </Fig>
);

/** Test sentences, what each guess predicts, and how strongly feature 5154 switches on at the last word. */
const TESTS = [['My sister went', 1, 1, '20.9', 'Chị tôi đi'], ['My sister goes', 0, 1, '22.9', 'Chị tôi đi, thì hiện tại'], ['My sister walked', 0, 1, '0', 'Chị tôi đi bộ'], ['The price went', 1, 0, '0', 'Giá tăng hoặc giảm'], ['My sister ate', 0, 0, '0', 'Chị tôi ăn']] as const;
const TestFig = ({ done }: { done?: boolean }) => (
  <Fig h={326} label={done ? `Feature 5154 đo được: ${TESTS.map(([s, , , v]) => `${s} ${v}`).join(', ')}` : 'Năm câu thử và hai dự đoán. Kết quả đo chưa biết'}>
    <T x={420} y={18} color={TONES.green.text}>nếu chỉ nhận chữ "went"</T>
    <T x={612} y={18} color={TONES.orange.text}>nếu người di chuyển</T>
    <T x={790} y={18} size={16} weight={800} color={DEEP_BLUE}>#5154 bật</T>
    <Grid x={334} y={34} rows={TESTS.length} cols={3} cw={176} ch={42} gap={10} size={17} cell={(i, j) => {
      const v = TESTS[i][j + 1];
      if (j < 2) return { t: v ? 'bật' : 'tắt', fill: v ? TONES[j ? 'orange' : 'green'].fill : '#F8FAFC', color: v ? TONES[j ? 'orange' : 'green'].text : MUTED };
      return done ? { t: v, fill: v === '0' ? '#F1F5F9' : TONES.blue.fill, color: v === '0' ? MUTED : DEEP_BLUE, ring: v === '0' ? undefined : TONES.blue.stroke } : { t: '??', fill: TONES.orange.fill, color: TONES.orange.text };
    }} />
    {TESTS.map(([s, , , , vi], i) => (
      <g key={s}>
        <T x={318} y={52 + i * 52} anchor="end" size={17}>{s}</T>
        <T x={318} y={70 + i * 52} anchor="end" size={14} weight={500} color={MUTED}>{vi}</T>
      </g>
    ))}
    <Note y={316}>{done ? 'Thử thêm: 13 câu "... went" về vật đều ra 0. Với người thì không đều, "My father went" 21.6 mà "The president went" chỉ 0.2' : 'Đo ở chữ cuối của mỗi câu'}</Note>
  </Fig>
);

const AllFig = () => (
  <Fig h={258} label="Xác suất to: GPT-2 gốc 45.1%, thay lớp 10 được 49.9%, thay lớp 3 tới 11 được 48.6%, thay lớp 1 tới 11 được 25.4%, thay cả 12 lớp còn 3.3%">
    <Bars x={90} y={8} labelW={230} w={480} h={34} gap={10} full={60} best={4} tone="gray" bestTone="orange" fmt={(v) => `${v.toFixed(1)}%`} items={[['GPT-2 gốc', 45.1], ['thay lớp 10', 49.9], ['thay lớp 3 tới 11', 48.6], ['thay lớp 1 tới 11', 25.4], ['thay cả 12 lớp', 3.3]]} />
    <Note y={248}>Xác suất "to", đo trên GPT-2 small. Nếu chỉ thay một lớp thì thấp nhất là lớp 0, còn 32.2%</Note>
  </Fig>
);

const NextFig = () => (
  <Fig h={196} label="Trước feature 5154 là gì và sau nó là gì đều chưa biết">
    <g transform={`translate(${SHIFT - 6} 0)`}><prompt.SentenceRow y={51} tones={{ [WENT]: 'blue' }} /></g>
    {([['??', 392, 90, 'orange'], ['#5154, có người "go"', 526, 176, 'blue'], ['??', 746, 60, 'orange'], ['"to"', 838, 56, 'gray']] as const).map(([t, x, w, tone]) => <Box key={x} x={x} y={42} w={w} h={54} t={t} tone={tone} dash={t === '??'} size={t === '??' ? 20 : 16} />)}
    {[[346, 386], [486, 520], [706, 740], [810, 834]].map(([a, b]) => <Arrow key={a} pts={[[a, 69], [b, 69]]} />)}
    <T x={437} y={126} size={15} color={MUTED}>lớp 0 tới 9</T>
    <T x={614} y={126} size={15} color={MUTED}>lớp 10</T>
    <T x={776} y={126} size={15} color={MUTED}>lớp 11</T>
  </Fig>
);

const TOP = [['#5154', 0.58], ['#20939', 0.34], ['#21723', 0.27], ['#12431', 0.26], ['#19657', 0.17]] as const;

export const TRANSCODER_SLIDES = {
  'tc-ask': slide(<>Ở bài 1.5, GPT-2 đọc tới "went" thì đoán "to", và riêng MLP của lớp 10 thêm 2.30 điểm. Khối này <B>nhận ra điều gì</B> ở "went" mà thêm như vậy?</>, (
    <Fig h={134} label="Prompt My friend Oliver Window went, MLP lớp 10 nhận ra gì thì chưa biết, thêm 2.30 điểm cho to">
      <Line t="MLP lớp 10" sub="nhận ra gì ??" tone="orange" dash />
      <Note y={128}>Bạn tôi, Oliver Window, đi tới</Note>
    </Fig>
  )),
  'tc-neurons': slide(<>Thử cộng riêng phần nâng và phần hạ của 3 072 neuron. Chúng nâng "to" 8.51 rồi lại hạ 6.45, tức là phần lớn <B>bù trừ nhau</B>, nên khó chỉ ra neuron nào là lý do.</>, <SumFig up={8.51} down={-6.45} bias={0.23} total={2.3} unit="neuron" />),
  'tc-sae': slide(<>SAE ở chương 5 đổi được một vector thành danh sách dễ đọc. Nhưng nó chỉ tả vector <B>đã tính xong</B>, không cho biết MLP đi từ input tới output bằng cách nào.</>, <SaeFig />),
  'tc-job': slide(<>Vậy ta làm một bản thay cho khối MLP, gọi là <B>transcoder</B>. Cùng input, output phải gần giống, nhưng mỗi lần chỉ vài chục ô của nó bật. Mỗi ô là một feature.</>, <JobFig />),
  'tc-diff': slide(<>Transcoder cũng có Encoder, Decoder và cũng bị phạt khi danh sách dài, như SAE. Chỉ khác là SAE dựng lại vector vừa đọc, còn transcoder dựng <B>output của MLP</B>.</>, <DiffFig />),
  'tc-swap-ask': slide(<>Trước khi tin, ta thay nó vào lớp 10 rồi cho GPT-2 đoán lại. Nếu nó làm đúng việc của MLP thì "to" vẫn <B>gần 45.1%</B>, nếu không thì sẽ lệch xa.</>, <SwapFig />),
  'tc-swap': slide(<>GPT-2 vẫn đoán "to", với <B>49.9%</B>. Phần thêm của lớp 10 cũng gần như cũ. Bản thay không giống hệt, nhưng đủ gần để ta mở danh sách của nó ra đọc.</>, <SwapFig v />),
  'tc-list': slide(<>Ở "went" chỉ có 76 feature bật. Chúng nâng "to" 2.21 điểm và <B>gần như không hạ</B>. Riêng năm feature đầu đã góp 1.61, nên giờ ta biết phải đọc cái nào.</>, <SumFig up={2.21} down={-0.07} bias={0.42} total={2.56} unit="feature" top={TOP} />),
  'tc-one': slide(<>Feature nâng "to" nhiều nhất là <B>#5154</B>, thêm 0.58. Nó chỉ nhận ra chữ "went", hay nhận ra có người đang di chuyển?</>, <OneFig />),
  'tc-guess': slide(<>Muốn phân biệt, ta chọn những câu mà hai cách đoán <B>cho kết quả khác nhau</B>. Ví dụ "The price went" cũng có chữ "went", nhưng không có ai đi cả.</>, <TestFig />),
  'tc-test': slide(<>Không khớp hẳn bên nào. Nó bật với "goes", nhưng tắt với "walked" và "The price went". Vậy nó cần <B>cả hai điều</B>: có người, và người đó "go".</>, <TestFig done />),
  'tc-all': slide(<>Muốn lần từ prompt tới "to" thì phải mở mọi lớp. Nhưng thay cả 12 lớp thì "to" chỉ còn 3.3%. Phần lớn là do <B>ba lớp đầu</B> làm lệch, rồi các lớp sau đọc tiếp số đã lệch.</>, <AllFig />),
  'tc-next': slide(<>Ta đã đọc được một feature ở lớp 10. Điều gì ở <B>các lớp trước</B> làm nó bật, và sau nó còn feature nào giúp "to"? Bài sau sẽ nối các feature lại với nhau.</>, <NextFig />),
  'tc-sources': slide(<>Khóa học <B>tự đo</B> các số của GPT-2 small, dùng bộ transcoder mà nhóm tác giả của bài thứ nhất công bố.</>, (
    <Sources items={[
      ['Dunefsky và cộng sự, 2024', 'Transcoders Find Interpretable LLM Feature Circuits'],
      ['Ameisen và cộng sự, 2025', 'Circuit Tracing, Revealing Computational Graphs in Language Models'],
    ]} />
  )),
};
