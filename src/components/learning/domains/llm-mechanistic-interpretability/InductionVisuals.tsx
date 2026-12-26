// Chapter 3: how heads compose, the induction circuit, the evidence for it.
// Every number without the note "chỉ để minh họa" was measured on GPT-2 small or on the models trained in lab 3.5, or is cited.
import { Arrow, B, Bars, Box, Compare, DARK_INK, DEEP_BLUE, Down, Fig, Formula, Grid, heat, MUTED, slide, Sources, T, Table, TONES, Vec, type ToneName } from '../deep-learning/transformer/kit';
import { ILLUSTRATIVE, Look, Mat, Note, SentenceRow, tokenX } from './shared';

// ── 3.1 Các head ghép với nhau ──

const StrangersFig = () => (
  <Fig h={296} label="Theo bảng QK, Window đứng hạng 17 477 trong 50 257 token khi head 7.10 đọc Oliver. Trong câu, head này lại dành 0.80 và 0.16 cho hai chữ Window">
    <Box x={150} y={10} w={120} h={42} t="Oliver" tone="blue" size={17} />
    <Arrow pts={[[274, 31], [386, 31]]} dash="6 5" />
    <Box x={390} y={10} w={120} h={42} t="Window" tone="gray" size={17} />
    <T x={530} y={28} anchor="start" size={16}>theo bảng QK</T>
    <T x={530} y={49} anchor="start" weight={600} color={MUTED}>hạng 17 477 trong 50 257 token</T>
    <Look from={15} to={3} y={246} h={156} w={2} label="0.16" />
    <Look from={15} to={10} y={246} h={74} w={6} label="0.80" />
    <SentenceRow y={248} tones={{ 3: 'green', 10: 'green', 15: 'blue' }} fade />
    <T x={40} y={150} anchor="start" size={16}>khi đọc câu</T>
  </Fig>
);

const StackFig = () => {
  const parts: ReadonlyArray<readonly [string, ToneName]> = [['Embedding của "Window"', 'pink'], ['attention và MLP lớp 0 đến 3', 'gray'], ['head 4.11', 'orange'], ['các khối khác, lớp 4 đến 6', 'gray']];
  return (
    <Fig h={236} label="Vector ở chữ Window khi tới lớp 7 gồm embedding, phần của lớp 0 đến 3, phần head 4.11 ghi và phần của các khối khác. Head 7.10 đọc cả tổng này">
      <T x={230} y={18} size={16}>Vector ở chữ "Window", ngay trước lớp 7</T>
      {parts.map(([t, tone], i) => <Box key={t} x={70} y={184 - i * 50} w={320} h={44} rx={8} t={t} tone={tone} size={15.5} strong={tone === 'orange'} />)}
      <Arrow pts={[[398, 131], [560, 131]]} color={DEEP_BLUE} width={4} />
      <T x={479} y={119} size={16} color={DEEP_BLUE}>đọc cả tổng</T>
      <Box x={566} y={98} w={220} h={66} t="Head 7.10" sub="ở lớp 7" tone="green" size={18} />
    </Fig>
  );
};

const ThreeDoorsFig = () => (
  <Fig h={296} label="Phần head trước ghi vào residual stream có thể đi vào head sau qua W_Q, W_K hoặc W_V">
    <rect x={20} y={228} width={860} height={36} rx={12} fill={TONES.sky.fill} stroke={DEEP_BLUE} strokeWidth={2} />
    <T x={450} y={252} size={16} weight={800} color={DEEP_BLUE}>residual stream</T>
    <Box x={40} y={120} w={150} h={54} t="Head trước" tone="orange" size={17} />
    <Arrow pts={[[115, 178], [115, 224]]} color={TONES.orange.stroke} width={3.4} />
    <T x={128} y={206} anchor="start" color={TONES.orange.text}>ghi</T>
    <rect x={262} y={8} width={618} height={128} rx={18} fill={TONES.green.fill} stroke={TONES.green.stroke} strokeWidth={2} />
    <T x={571} y={34} size={17} weight={800} color={TONES.green.text}>Head sau</T>
    {([['Q', 'đổi thứ nó đi tìm', 365], ['K', 'đổi thứ nó thấy ở token kia', 571], ['V', 'đổi thứ nó mang về', 777]] as const).map(([t, sub, x]) => (
      <g key={t}>
        <Box x={x - 48} y={50} w={96} h={42} t={<Mat k={t} />} tone="plain" size={18} />
        <T x={x} y={120} size={14.5} weight={600} color={TONES.green.text}>{sub}</T>
        <Arrow pts={[[x, 224], [x, 142]]} color={TONES.orange.stroke} width={2.8} />
      </g>
    ))}
    <Note y={288}>Theo Elhage và cộng sự, 2021</Note>
  </Fig>
);

const TwoHopsFig = () => {
  const xs = [180, 450, 720];
  const arc = (a: number, b: number, h: number, tone: ToneName, t: string) => (
    <g>
      <path d={`M ${xs[a] + 12} 116 C ${xs[a] + 12} ${116 - h} ${xs[b] - 12} ${116 - h} ${xs[b] - 12} 102`} fill="none" stroke={TONES[tone].stroke} strokeWidth={3.4} />
      <Arrow pts={[[xs[b] - 12, 100], [xs[b] - 12, 115]]} color={TONES[tone].stroke} width={3.2} />
      <T x={(xs[a] + xs[b]) / 2} y={116 - h * 0.75 - 10} size={16} color={TONES[tone].text}>{t}</T>
    </g>
  );
  return (
    <Fig h={200} label="Head thứ nhất đưa A sang chỗ của B. Head thứ hai đọc B rồi đưa sang C, nên C nhận được A">
      {arc(0, 1, 90, 'orange', 'head thứ nhất mang A sang')}
      {arc(1, 2, 90, 'green', 'head thứ hai mang tiếp')}
      {(['A', 'B', 'C'] as const).map((t, i) => <Box key={t} x={xs[i] - 50} y={118} w={100} h={44} t={t} tone={i === 2 ? 'blue' : 'plain'} size={20} />)}
      {(['', 'có thêm A', 'nhận được A'] as const).map((t, i) => <T key={t} x={xs[i]} y={188} size={16} weight={i === 2 ? 800 : 600} color={i === 2 ? DEEP_BLUE : TONES.orange.text}>{t}</T>)}
    </Fig>
  );
};

const ComposeFig = () => (
  <Fig h={196} label="Độ ghép của head 4.11 với cửa K của head 7.10 là 0.090, với cửa Q là 0.042, với cửa V là 0.027. Hai ma trận ngẫu nhiên cho 0.036">
    <Bars x={90} y={8} labelW={170} w={540} h={34} gap={14} full={0.1} best={0} tone="orange" items={[['cửa K', 0.09], ['cửa Q', 0.042], ['cửa V', 0.027], ['ma trận ngẫu nhiên', 0.036]]} fmt={(v) => v.toFixed(3)} />
  </Fig>
);

const COMPOSITION_SLIDES = {
  'hc-strangers': slide(<>"Oliver Window" là tên bịa, nên trọng số không thể ghi sẵn rằng "Oliver" phải nhìn "Window". Head 7.10 phải dựa vào <B>một thông tin khác</B>.</>, <StrangersFig />),
  'hc-stack': slide(<>Khi tới lớp 7, vector ở "Window" không còn là riêng chữ đó. Nó là <B>tổng của embedding và mọi thứ các lớp trước đã ghi</B>.</>, <StackFig />),
  'hc-doors': slide(<>Head sau đọc residual stream qua <B>ba ma trận</B> W<sub>Q</sub>, W<sub>K</sub> và W<sub>V</sub>. Phần do head trước ghi có thể đi vào từng cửa.</>, <ThreeDoorsFig />),
  'hc-kinds': slide(<>Ba cách nối này gọi là <B>Q-, K- và V-composition</B>. Mỗi kiểu có một ví dụ trong khóa.</>, (
    <Table size={16} head={['Kiểu', 'Head trước giúp gì', 'Ví dụ']} rows={[
      ['Q-composition', 'Cho head sau biết cần tìm gì', 'Circuit IOI, chương 4'],
      ['K-composition', 'Dán ghi chú lên một token để head sau nhận ra', 'Câu "Oliver Window", bài kế tiếp'],
      ['V-composition', 'Đổi nội dung mà head sau mang về', 'Trang sau'],
    ]} />
  )),
  'hc-two-hops': slide(<>Đây là V-composition. Hai head chỉ nhìn từ đứng ngay trước, nối nhau thì mang về được <B>chữ cách hai vị trí</B>.</>, <TwoHopsFig />),
  'hc-measure': slide(<>Có thể đo độ ghép từ trọng số. Nhân ma trận ghi của head 4.11 với từng cửa của head 7.10, kết quả <B>chỉ lớn ở cửa K</B>.</>, (
    <div className="space-y-4">
      <ComposeFig />
      <Formula tex="\frac{\lVert W_{\text{ghi}}\, W_{\text{đọc}} \rVert}{\lVert W_{\text{ghi}} \rVert \; \lVert W_{\text{đọc}} \rVert}" />
    </div>
  )),
  'hc-limits': slide(<>Con số này chưa cho biết hai head <B>nói với nhau điều gì</B>. Head 4.7 đạt gần bằng 4.11, dù nó không phải head nhìn từ đứng trước.</>, (
    <Table size={16} head={['Head', 'Độ ghép với cửa K của 7.10', 'Chú ý cho từ đứng trước', 'Ghi chú khớp đúng từ đứng trước']} rows={[
      ['4.11', '0.090', '0.99', '96% số token'],
      ['4.7', '0.086', '0.16', '13% số token'],
    ]} />
  )),
  'hc-sources': slide(<>Ba kiểu ghép và cách đo lấy từ nguồn thứ nhất.</>, <Sources items={[
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits'],
    ['Wang và cộng sự, 2022', 'Interpretability in the Wild, a Circuit for Indirect Object Identification in GPT-2 Small'],
  ]} />),
};

// ── 3.2 Induction circuit ──
// Pages 2 to 5 redraw one table: four tokens, each with a "từ này" slot and a "từ trước" slot.

const WORDS = ['Oliver', 'Window', 'went'] as const;
const ROWS = ['Oliver', 'Window', 'went', 'Oliver'] as const;
const SELF = [0, 1, 2, 0] as const;
const BEFORE = [-1, 0, 1, 2] as const;
const CW = 62;
const CH = 38;
const GAP = 6;
const rowY = (i: number) => 62 + i * (CH + GAP);

/** One slot of the table: 4 rows by 3 words. `on[i]` is the word written in row i, -1 for empty. */
const Slot = ({ x, title, on, tone, dim }: { x: number; title: string; on: readonly number[]; tone: ToneName; dim?: boolean }) => (
  <g opacity={dim ? 0.35 : 1}>
    <T x={x + (3 * CW + 2 * GAP) / 2} y={18} size={16} weight={800} color={TONES[tone].text}>{title}</T>
    <Grid x={x} y={rowY(0)} rows={4} cols={3} cw={CW} ch={CH} gap={GAP} colLabels={WORDS} size={17} cell={(i, j) => {
      const hit = on[i] === j;
      return { t: hit ? '1' : '0', fill: hit ? TONES[tone].fill : '#F8FAFC', color: hit ? TONES[tone].text : '#94A3B8', ring: hit ? TONES[tone].stroke : undefined };
    }} />
  </g>
);
const RowNames = ({ x }: { x: number }) => ROWS.map((t, i) => <T key={i} x={x} y={rowY(i) + 25} anchor="end" size={16} color={i === 3 ? DEEP_BLUE : DARK_INK}>{t}</T>);
const NOTE_H = 262;

const TwoPlacesFig = () => {
  const xs = [150, 350, 550, 750];
  return (
    <Fig h={240} label="Ở chữ Window chỉ có thông tin đây là Window. Oliver cuối tìm chữ đứng sau Oliver. Hai bên chưa khớp nhau">
      <Box x={230} y={10} w={240} h={60} t={'đây là chữ "Window"'} tone="gray" size={16} />
      <Box x={620} y={10} w={260} h={60} t={'tìm chữ đứng sau "Oliver"'} tone="blue" size={16} />
      <Down x={350} y1={148} y2={76} />
      <Down x={750} y1={148} y2={76} color={DEEP_BLUE} />
      <Arrow pts={[[614, 40], [478, 40]]} dash="6 5" color={TONES.red.stroke} />
      <T x={546} y={28} size={15} color={TONES.red.text}>không khớp</T>
      {ROWS.map((t, i) => <Box key={i} x={xs[i] - 60} y={154} w={120} h={44} t={t} tone={i === 3 ? 'blue' : 'plain'} size={17} />)}
      <Note y={228}>Câu rút gọn còn bốn token để dễ theo dõi</Note>
    </Fig>
  );
};

const SlotsFig = () => (
  <Fig h={NOTE_H} label="Bảng bốn token. Ngăn từ này ghi đúng chữ của token đó, ngăn từ trước còn trống">
    <RowNames x={196} />
    <Slot x={214} title={'ngăn "từ này"'} on={SELF} tone="blue" />
    <Slot x={512} title={'ngăn "từ trước"'} on={[-1, -1, -1, -1]} tone="orange" />
    <Note y={258}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const Step1Fig = () => (
  <Fig h={NOTE_H} label="Head 4.11 chép chữ ở ngăn từ này của mỗi hàng sang ngăn từ trước của hàng dưới. Hàng Window nhận ghi chú Oliver">
    <RowNames x={136} />
    <Slot x={154} title={'ngăn "từ này"'} on={SELF} tone="blue" />
    <Slot x={612} title={'ngăn "từ trước"'} on={BEFORE} tone="orange" />
    {[0, 1, 2].map((i) => <Arrow key={i} pts={[[364, rowY(i) + 19], [600, rowY(i + 1) + 19]]} color={TONES.orange.stroke} width={i === 0 ? 4.5 : 2} op={i === 0 ? 1 : 0.55} />)}
    <T x={482} y={rowY(0) - 6} size={16} color={TONES.orange.text}>head 4.11 ghi</T>
    <Note y={258}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const KEYS = [['0', '0', '0'], ['2', '0', '0'], ['0', '2', '0'], ['0', '0', '2']] as const;
const SCORES = ['0', '4', '0', '0'] as const;
const LOOK = [0.02, 0.95, 0.02, 0.02] as const;

const Step2Fig = () => (
  <Fig h={NOTE_H + 8} label="Query của Oliver cuối là 2, 0, 0. Key lấy từ ngăn từ trước, chỉ hàng Window khớp với điểm 4 và nhận 0.95 chú ý">
    <T x={118} y={98} size={16} color={DEEP_BLUE}>query của "Oliver" cuối</T>
    <Vec x={36} y={112} v={['2', '0', '0']} tone="blue" pitch={52} />
    <Arrow pts={[[214, 135], [262, 135]]} color={DEEP_BLUE} />
    <RowNames x={344} />
    <T x={459} y={18} size={16} weight={800} color={TONES.orange.text}>key, từ ngăn "từ trước"</T>
    <Grid x={360} y={rowY(0)} rows={4} cols={3} cw={CW} ch={CH} gap={GAP} colLabels={WORDS} size={17} cell={(i, j) => {
      const hit = KEYS[i][j] !== '0';
      return { t: KEYS[i][j], fill: hit ? TONES.orange.fill : '#F8FAFC', color: hit ? TONES.orange.text : '#94A3B8', ring: hit ? TONES.orange.stroke : undefined };
    }} />
    <Grid x={620} y={rowY(0)} rows={4} cols={1} cw={80} ch={CH} gap={GAP} colLabels={['điểm']} size={18} cell={(i) => ({ t: SCORES[i], fill: i === 1 ? TONES.blue.fill : '#F8FAFC', color: i === 1 ? DEEP_BLUE : MUTED })} />
    <Grid x={752} y={rowY(0)} rows={4} cols={1} cw={96} ch={CH} gap={GAP} colLabels={['chú ý']} size={18} cell={(i) => ({ t: LOOK[i].toFixed(2), fill: i === 1 ? TONES.green.stroke : heat(0.02), color: i === 1 ? '#FFFFFF' : DARK_INK })} />
    <Arrow pts={[[704, rowY(1) + 19], [746, rowY(1) + 19]]} />
    <Note y={262}>{ILLUSTRATIVE}. Điểm hàng "Window" là 2×2 + 0×0 + 0×0 = 4</Note>
  </Fig>
);

const Step3Fig = () => (
  <Fig h={NOTE_H + 8} label="Nhân mức chú ý với ngăn từ này rồi cộng lại, được Oliver 0.03, Window 0.95, went 0.02. Mô hình đoán Window">
    <RowNames x={94} />
    <Grid x={110} y={rowY(0)} rows={4} cols={1} cw={86} ch={CH} gap={GAP} colLabels={['chú ý']} size={18} cell={(i) => ({ t: LOOK[i].toFixed(2), fill: i === 1 ? TONES.green.stroke : heat(0.02), color: i === 1 ? '#FFFFFF' : DARK_INK })} />
    <T x={222} y={154} size={22}>×</T>
    <Slot x={246} title={'ngăn "từ này"'} on={SELF} tone="blue" />
    <Arrow pts={[[458, 146], [506, 146]]} />
    <T x={600} y={110} size={16}>head ghi ra</T>
    <Grid x={514} y={126} rows={1} cols={3} cw={54} ch={42} gap={5} size={17} cell={(_, j) => ({ t: ['0.03', '0.95', '0.02'][j], fill: j === 1 ? TONES.green.fill : '#F8FAFC', color: j === 1 ? TONES.green.text : MUTED, ring: j === 1 ? TONES.green.stroke : undefined })} />
    {WORDS.map((t, j) => <T key={t} x={541 + j * 59} y={190} size={14} color={MUTED}>{t}</T>)}
    <Arrow pts={[[694, 146], [734, 146]]} />
    <Box x={738} y={118} w={150} h={56} t="Window" sub="từ kế tiếp" tone="green" size={18} />
    <Note y={262}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const PatternFig = () => {
  const xs = [170, 330, 490, 650];
  const row = (y: number, items: readonly string[], next: string) => (
    <g>
      {items.map((t, i) => <Box key={i} x={xs[i] - 56} y={y} w={112} h={42} t={t} tone={i === 3 ? 'blue' : i === 1 ? 'green' : 'plain'} size={18} />)}
      <Arrow pts={[[710, y + 21], [746, y + 21]]} />
      <Box x={750} y={y} w={120} h={42} t={next} tone="green" size={18} />
    </g>
  );
  return (
    <Fig h={296} label="Mẫu A B rồi A thì đoán B. Head nhìn từ đứng trước nối B với A, induction head nối A cuối với B">
      <path d={`M ${xs[1]} 98 C ${xs[1]} 52 ${xs[0]} 52 ${xs[0]} 86`} fill="none" stroke={TONES.orange.stroke} strokeWidth={3.2} />
      <Arrow pts={[[xs[0], 84], [xs[0], 98]]} color={TONES.orange.stroke} width={3} />
      <T x={250} y={50} size={16} color={TONES.orange.text}>head nhìn từ đứng trước</T>
      <path d={`M ${xs[3]} 98 C ${xs[3]} 34 ${xs[1] + 16} 34 ${xs[1] + 16} 86`} fill="none" stroke={TONES.green.stroke} strokeWidth={3.2} />
      <Arrow pts={[[xs[1] + 16, 84], [xs[1] + 16, 98]]} color={TONES.green.stroke} width={3} />
      <T x={510} y={38} size={16} color={TONES.green.text}>induction head</T>
      {row(100, ['A', 'B', '…', 'A'], 'B')}
      {row(180, ['Oliver', 'Window', '…', 'Oliver'], 'Window')}
      <Note y={256}>Head trước giúp head sau qua cửa K, nên đây là K-composition</Note>
      <Note y={280}>Tên gọi theo Elhage và cộng sự, 2021</Note>
    </Fig>
  );
};

/** Attention score that the note of head 4.11 adds for head 7.10 at the last token, one value per token. */
const NOTE_PUSH = [-0.02, -0.55, -0.98, 0.94, -0.67, -1.6, -1.28, -1.22, -0.76, -1.18, 0.93, -0.16, -1.36, -1.72, -0.87, -0.91];

const NotePushFig = () => {
  const zero = 88;
  return (
    <Fig h={262} label="Ghi chú của head 4.11 cộng 0.94 và 0.93 điểm cho hai chữ Window, mọi token khác đều bị trừ">
      {NOTE_PUSH.map((v, i) => {
        const up = v > 0;
        return (
          <g key={i}>
            <rect x={tokenX(i) - 14} y={up ? zero - v * 58 : zero} width={28} height={Math.max(2, Math.abs(v) * 58)} rx={4} fill={up ? TONES.orange.stroke : '#CBD5E1'} />
            {up && <T x={tokenX(i)} y={zero - v * 58 - 8} size={16} weight={800} color={TONES.orange.text}>{`+${v.toFixed(2)}`}</T>}
          </g>
        );
      })}
      <path d={`M 24 ${zero} H 876`} stroke="#64748B" strokeWidth={1.6} />
      <SentenceRow y={200} tones={{ 3: 'orange', 10: 'orange', 15: 'blue' }} fade />
      <Note y={256}>Phần điểm trước softmax của head 7.10, khi nó đọc từ "Oliver" cuối</Note>
    </Fig>
  );
};

const WRITERS = ['1.0', '2.2', '3.3', '3.7', '4.11'];
const FINDERS = ['5.1', '5.5', '6.9', '7.2', '7.10'];

export const HeadsNetFig = () => (
  <Fig h={296} label="Năm head dán ghi chú là 1.0, 2.2, 3.3, 3.7, 4.11. Năm induction head là 5.1, 5.5, 6.9, 7.2, 7.10. Mọi head bên trái đều nối với mọi head bên phải">
    <T x={246} y={22} size={16} weight={800} color={TONES.orange.text}>dán ghi chú</T>
    <T x={654} y={22} size={16} weight={800} color={TONES.green.text}>tìm ghi chú rồi chép</T>
    {WRITERS.map((_, i) => FINDERS.map((__, j) => <path key={`${i}-${j}`} d={`M 300 ${58 + i * 52} L 600 ${58 + j * 52}`} stroke={i === 4 ? TONES.orange.stroke : '#CBD5E1'} strokeWidth={i === 4 ? 2.6 : 1.4} />))}
    {WRITERS.map((t, i) => <Box key={t} x={192} y={38 + i * 52} w={108} h={40} t={t} tone="orange" size={17} strong={i === 4} />)}
    {FINDERS.map((t, i) => <Box key={t} x={600} y={38 + i * 52} w={108} h={40} t={t} tone="green" size={17} strong={i === 4} />)}
  </Fig>
);

const CIRCUIT_SLIDES = {
  'ic-two-places': slide(<>Head 7.10 ở "Oliver" cuối cần chép "Window". Nhưng ở vị trí của "Window" lúc đầu <B>chỉ có chữ "Window"</B>, không có gì nhắc tới "Oliver".</>, <TwoPlacesFig />),
  'ic-slots': slide(<>Ta tưởng tượng mỗi vector có hai ngăn, <B>"từ này"</B> và <B>"từ trước"</B>. Lúc đầu ngăn thứ hai còn trống ở mọi vị trí.</>, <SlotsFig />),
  'ic-step1': slide(<>Bước 1. Ở mỗi token, head 4.11 nhìn từ đứng trước rồi <B>ghi chữ đó vào ngăn "từ trước"</B>. Giờ "Window" mang ghi chú "từ trước là Oliver".</>, <Step1Fig />),
  'ic-step2': slide(<>Bước 2. Ở "Oliver" cuối, head 7.10 lấy query từ ngăn "từ này" và so với ngăn <B>"từ trước"</B> của các token. Chỉ hàng "Window" khớp.</>, <Step2Fig />),
  'ic-step3': slide(<>Bước 3. Head 7.10 lấy ngăn <B>"từ này"</B> của các hàng theo mức chú ý đó. Kết quả gần như chỉ còn "Window".</>, <Step3Fig />),
  'ic-name': slide(<>Các bước này gộp lại là <B>induction circuit</B>, còn head tìm và chép như 7.10 gọi là <B>induction head</B>. Nó đúng với mọi cặp chữ, kể cả tên bịa.</>, <PatternFig />),
  'ic-note': slide(<>GPT-2 không có ngăn riêng, ghi chú chỉ là một hướng trong 768 số. Ta hỏi head 7.10 <B>token nào khớp nhất</B> với ghi chú đó, trong cả 50 257 token.</>, (
    <div>
    <Table size={16} head={['Head 4.11 ghi khi từ đứng trước là', 'Ba token khớp nhất với ghi chú']} rows={[
      ['Oliver', 'Oliver, Orion, enchanted'],
      ['seven', 'seven, seven, Seven'],
      ['Emma', 'Helen, Emil, Ezekiel'],
    ]} />
    <p className="mt-4 text-center text-[#64748B]" style={{ fontSize: '14px' }}>Ghi chú có lúc chỉ gần đúng, như "Emma" thành tên người khác. Hai token "seven" khác nhau ở dấu cách phía trước</p>
    </div>
  )),
  'ic-push': slide(<>Ghi chú của head 4.11 thêm hay bớt bao nhiêu điểm cho từng token. Chỉ <B>hai chữ "Window"</B> được cộng, mọi token khác bị trừ.</>, <NotePushFig />),
  'ic-heads': slide(<>Head 4.11 không làm một mình. GPT-2 có <B>năm head</B> dán được loại ghi chú này và năm induction head tìm nó, nên mất một head thì các head khác vẫn làm được.</>, <HeadsNetFig />),
  'ic-sources': slide(<>Circuit này và tên gọi induction head có từ bài thứ nhất. Phần lớn số đo trên GPT-2 small được chạy lại ở lab 3.4.</>, <Sources items={[
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits'],
    ['Olsson và cộng sự, 2022', 'In-context Learning and Induction Heads'],
  ]} />),
};

// ── 3.3 Bằng chứng về induction head ──
// All numbers in this lesson are quoted from Olsson et al. (2022).

const ClaimFig = () => (
  <Fig h={190} label="Từ việc chép lại một cái tên tới giả thuyết induction head làm phần lớn in-context learning">
    <Box x={30} y={64} w={250} h={62} t="chép lại một cái tên" sub="đã thấy ở bài trước" tone="green" size={16.5} />
    <Arrow pts={[[286, 95], [436, 95]]} dash="7 6" />
    <T x={361} y={82} size={16} color={MUTED}>giả thuyết</T>
    <Box x={442} y={14} w={430} h={162} t="phần lớn in-context learning" sub="kể cả ở mô hình lớn" tone="blue" size={20} dash />
  </Fig>
);

const MeasureFig = () => (
  <Fig h={262} label="So loss ở token thứ 50 với loss ở token thứ 500. Khoảng chênh là điểm in-context learning">
    <rect x={40} y={206} width={820} height={18} rx={9} fill="#E2E8F0" />
    {([[150, 'token thứ 50', 170, 'gray'], [790, 'token thứ 500', 96, 'blue']] as const).map(([x, t, h, tone]) => (
      <g key={t}>
        <rect x={x - 34} y={202 - h} width={68} height={h} rx={8} fill={TONES[tone].fill} stroke={TONES[tone].stroke} strokeWidth={2} />
        <T x={x} y={202 - h / 2 + 5} size={16} color={TONES[tone].text}>loss</T>
        <T x={x} y={248} size={16}>{t}</T>
      </g>
    ))}
    <path d="M 188 32 H 750" stroke="#94A3B8" strokeWidth={1.8} strokeDasharray="6 5" />
    <Arrow pts={[[790, 34], [790, 102]]} color={TONES.green.stroke} width={4} />
    <T x={770} y={74} anchor="end" size={17} weight={800} color={TONES.green.text}>khoảng chênh, tức là in-context learning</T>
    <Note y={150}>Chiều cao cột chỉ để minh họa</Note>
  </Fig>
);

const TogetherFig = () => (
  <Fig h={232} label="Trước 2.5 tỉ token khoảng chênh dưới 0.15 nat. Từ 2.5 đến 5 tỉ token induction head hình thành. Sau đó khoảng chênh giữ ở khoảng 0.4 nat">
    <rect x={250} y={14} width={190} height={160} fill={TONES.green.fill} />
    <T x={345} y={86} size={16} color={TONES.green.text}>induction head</T>
    <T x={345} y={107} size={16} color={TONES.green.text}>hình thành</T>
    {([[135, 'dưới 0.15'], [660, 'khoảng 0.4']] as const).map(([x, t]) => <g key={t}><T x={x} y={90} size={26} weight={800} color={DEEP_BLUE}>{t}</T><T x={x} y={116} weight={600} color={MUTED}>{x < 200 ? 'nat' : 'nat, giữ nguyên tới cuối'}</T></g>)}
    <Arrow pts={[[24, 176], [884, 176]]} color="#64748B" />
    {([[250, '2.5 tỉ'], [440, '5 tỉ']] as const).map(([x, t]) => <T key={t} x={x} y={200} size={16}>{t}</T>)}
    <T x={884} y={200} anchor="end" weight={600} color={MUTED}>số token đã train</T>
    <Note y={226}>Nat là đơn vị của loss. Số của Olsson và cộng sự, 2022</Note>
  </Fig>
);

const SmearedFig = () => {
  const xs = [220, 450, 680];
  return (
    <Fig h={236} label="Key của mỗi token trộn từ chính nó và token đứng trước, nên ghi chú có sẵn mà không cần head ở lớp trước">
      {(['A', 'B', 'C'] as const).map((t, i) => (
        <g key={t}>
          <Box x={xs[i] - 55} y={10} w={110} h={44} t={t} tone="plain" size={19} />
          <Down x={xs[i]} y1={58} y2={146} />
          {i > 0 && <Arrow pts={[[xs[i - 1] + 34, 58], [xs[i] - 36, 146]]} color={TONES.orange.stroke} width={3.4} />}
          <Box x={xs[i] - 80} y={150} w={160} h={48} t={`key của ${t}`} sub={i ? `có thêm ${['A', 'B'][i - 1]}` : undefined} tone={i ? 'orange' : 'gray'} size={16} />
        </g>
      ))}
      <Note y={226}>Tỉ lệ trộn được học khi train. Olsson và cộng sự gọi đây là smeared key</Note>
    </Fig>
  );
};

const Strong = ({ children }: { children: React.ReactNode }) => <span style={{ color: DEEP_BLUE, fontWeight: 700 }}>{children}</span>;

const EVIDENCE_SLIDES = {
  'ie-claim': slide(<>Lặp lại một cái tên là việc nhỏ. Olsson và cộng sự (2022) đưa ra giả thuyết lớn hơn, rằng induction head làm <B>phần lớn in-context learning</B>.</>, <ClaimFig />),
  'ie-measure': slide(<>Họ đo in-context learning bằng cách so loss ở <B>token thứ 500 với token thứ 50</B>. Mô hình học được từ phần đã đọc thì token thứ 500 dễ đoán hơn.</>, <MeasureFig />),
  'ie-together': slide(<>Trong lúc train, khoảng chênh này tăng vọt trong một đoạn ngắn. Induction head cũng <B>hình thành đúng trong đoạn đó</B>.</>, <TogetherFig />),
  'ie-one-layer': slide(<>Mô hình một lớp <B>không có đoạn tăng vọt này</B>. Induction head cần đọc ghi chú của một head ở lớp trước, mà mô hình này không có lớp trước.</>, (
    <Compare cols={[
      { t: 'Mô hình 1 lớp', tone: 'gray', rows: [['Induction head', 'Không hình thành'], ['In-context learning', 'Gần như không tăng']] },
      { t: 'Mô hình từ 2 lớp', tone: 'blue', rows: [['Induction head', 'Hình thành trong một đoạn ngắn'], ['In-context learning', 'Tăng vọt trong đúng đoạn đó']] },
    ]} />
  )),
  'ie-smeared': slide(<>Xuất hiện cùng lúc chưa chắc là nguyên nhân. Nên họ <B>trộn sẵn key của token trước</B> vào mỗi token, và mô hình một lớp cũng học được in-context learning.</>, <SmearedFig />),
  'ie-strength': slide(<>Ở mô hình nhỏ, họ còn tắt được induction head để kiểm. Với mô hình lớn thì <B>chưa làm được</B>, nên bằng chứng yếu hơn.</>, (
    <div>
      <Table size={16} head={['Induction head tạo ra', 'Mô hình nhỏ chỉ có attention', 'Mô hình nhỏ có MLP', 'Mô hình lớn']} rows={[
        ['Một phần in-context learning', <Strong key="a">Mạnh, có can thiệp</Strong>, <Strong key="b">Mạnh, có can thiệp</Strong>, 'Trung bình, chỉ quan sát'],
        ['Phần lớn in-context learning', <Strong key="c">Mạnh, có can thiệp</Strong>, 'Trung bình, có can thiệp', 'Trung bình, chỉ quan sát'],
      ]} />
      <p className="mt-4 text-center text-[#64748B]" style={{ fontSize: '14px' }}>Mức độ chắc chắn do chính các tác giả tự đánh giá</p>
    </div>
  )),
  'ie-abstract': slide(<>Một số induction head của mô hình lớn làm được <B>việc trừu tượng hơn</B>. Chúng tìm thứ giống A rồi trả lời bằng thứ giống B.</>, (
    <Table size={16} head={['Head', 'Điểm chép', 'Điểm nhìn đúng chỗ', 'Làm được']} rows={[
      ['Chép nguyên văn', '0.89', '0.75', 'Lặp lại đoạn văn đã có'],
      ['Dịch', '0.20', '0.85', 'Nhìn đúng từ tương ứng ở bản tiếng Anh, Pháp hoặc Đức'],
      ['Khớp mẫu', '0.69', '0.94', 'Gán đúng nhãn theo quy tắc trong prompt'],
    ]} />
  )),
  'ie-sources': slide(<>Bằng chứng mạnh với mô hình nhỏ, còn gián tiếp với mô hình lớn. Lab 3.5 làm lại phần mô hình một lớp và hai lớp.</>, <Sources items={[
    ['Olsson và cộng sự, 2022', 'In-context Learning and Induction Heads. Mọi số trong bài lấy từ đây'],
  ]} />),
};

export const INDUCTION_SLIDES = { ...COMPOSITION_SLIDES, ...CIRCUIT_SLIDES, ...EVIDENCE_SLIDES };

