// First and last page of the labs of chapters 2 to 6. Numbers are the printed outputs of those labs.
import { Arrow, B, Bars, Box, DEEP_BLUE, Fig, Grid, MUTED, slide, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { WholeFig } from './CircuitVisuals';
import { AddFig, ProbeFig } from './DirectionVisuals';
import { GptMap } from './GptMap';
import { HeadsNetFig } from './InductionVisuals';
import { SaeFig } from './SaeVisuals';
import { Hot, Note, Ray } from './shared';

const Intro = ({ rows, children }: { rows: readonly [string, string, string]; children?: React.ReactNode }) => (
  <div className="space-y-5">
    {children}
    <Table size={16} head={['Lab này', 'Nội dung']} rows={[['Input', rows[0]], ['Output', rows[1]], ['Điều sẽ thấy', rows[2]]]} />
  </div>
);

/** What each head looks at on repeated random tokens: P previous, D duplicate, I induction, S first token, "." none above 0.5. */
const HEAD_TYPES = ['.....D......', '...S........', '....S......S', 'D......P.S..', 'SSS.SS....SP', '.I..SI.SS..S', '.S......PI..', '..ISSS..SSIS', 'S.SSS...SSSS', '.S.SSS.SS.SS', '..S..S..SSS.', '..SSS......S'];
const TYPE_FILL: Readonly<Record<string, string>> = { P: TONES.orange.stroke, D: TONES.violet.stroke, I: TONES.green.stroke, S: '#AAB8CA', '.': '#EEF2F7' };
const TYPE_KEY = [['P', 'nhìn từ đứng trước', 3], ['D', 'nhìn từ trùng', 2], ['I', 'nhìn từ sau từ trùng', 5], ['S', 'nhìn token đầu', 46], ['.', 'không kiểu nào', 88]] as const;

const TypesFig = () => (
  <Fig h={300} label="Lưới 144 head tô theo kiểu nhìn. 3 head nhìn từ đứng trước, 2 head nhìn từ trùng, 5 head nhìn từ sau từ trùng, 46 head nhìn token đầu, 88 head không thuộc kiểu nào">
    <Grid x={90} y={26} rows={12} cols={12} cw={34} ch={18} gap={4} rowLabels={HEAD_TYPES.map((_, l) => `lớp ${l}`)} colLabels={HEAD_TYPES.map((_, h) => String(h))} cell={(l, h) => ({ fill: TYPE_FILL[HEAD_TYPES[l][h]] })} />
    {TYPE_KEY.map(([k, t, n], i) => (
      <g key={k}>
        <rect x={600} y={54 + i * 42} width={34} height={18} rx={9} fill={TYPE_FILL[k]} />
        <T x={648} y={68 + i * 42} anchor="start" size={16}>{t}</T>
        <T x={868} y={68 + i * 42} anchor="end" size={17} weight={800} color={DEEP_BLUE}>{n}</T>
      </g>
    ))}
  </Fig>
);

const LensEndFig = () => (
  <Fig h={196} label="Head 7.10 và 11.10 cùng nhìn Window, nhưng một head đẩy lên 1.02 còn một head đẩy xuống 1.32">
    <Box x={30} y={70} w={170} h={52} t={'chữ "Window"'} tone="gray" size={17} />
    {([['Head 7.10', 20, 1.02, 'green', '+1.02'], ['Head 11.10', 122, 1.32, 'red', '−1.32']] as const).map(([t, y, v, tone, label]) => (
      <g key={t}>
        <Arrow pts={[[296, y + 26], [250, y + 26], [250, 96], [206, 96]]} color={TONES[tone].stroke} />
        <Box x={300} y={y} w={170} h={52} t={t} tone={tone} size={17} />
        <Arrow pts={[[474, y + 26], [530, y + 26]]} color={TONES[tone].stroke} />
        <rect x={538} y={y + 9} width={v * 150} height={34} rx={8} fill={TONES[tone].stroke} opacity={0.8} />
        <T x={550 + v * 150} y={y + 32} anchor="start" size={18} weight={800} color={TONES[tone].text}>{label}</T>
      </g>
    ))}
    <T x={226} y={84} size={14} weight={600} color={MUTED}>nhìn</T>
  </Fig>
);

const SuppressFig = () => (
  <Fig h={190} label="Với câu All's fair in love and, các lớp trước định đoán love. Head 10.7 nhìn lại chữ love trong câu rồi giảm điểm của nó, để war có chỗ">
    <T x={450} y={22} size={17}>All's fair in <tspan fill={TONES.red.text}>love</tspan> and …</T>
    {([['Các lớp trước', 'định đoán "love"', 20, 'gray'], ['Head 10.7', 'nhìn lại "love" rồi giảm nó', 320, 'red'], ['Dự đoán', '"war"', 640, 'green']] as const).map(([t, sub, x, tone], i) => (
      <g key={t}>
        <Box x={x} y={56} w={i === 1 ? 270 : 240} h={72} t={t} sub={sub} tone={tone} size={17} />
        {i > 0 && <Arrow pts={[[x - (i === 1 ? 56 : 46), 92], [x - 6, 92]]} />}
      </g>
    ))}
    <Note y={160}>Ví dụ của McDougall và cộng sự, 2023</Note>
  </Fig>
);

const CircuitEndFig = () => (
  <div className="space-y-6">
    <HeadsNetFig />
    <Fig h={120} label="Tỉ lệ đoán đúng token kế tiếp. Không sửa gì 0.99, đổi ghi chú của 4.11 0.95, đổi cả năm head ghi 0.34">
      <Bars x={90} y={4} labelW={250} w={420} h={28} gap={10} best={2} tone="blue" bestTone="red" items={[['không sửa gì', 0.99], ['đổi ghi chú của 4.11', 0.95], ['đổi ghi chú của cả năm head', 0.34]]} />
    </Fig>
  </div>
);

/** Share of repeated tokens guessed right every 50 steps, lab 3.5, seed 0. */
const TRAIN: ReadonlyArray<readonly [string, ToneName, readonly number[]]> = [
  ['2 lớp', 'green', [0.02, 0.03, 0.05, 0.07, 0.1, 0.73, 0.82, 0.89, 0.89, 0.9, 0.9, 0.91, 0.91, 0.91, 0.91, 0.91, 0.92, 0.92, 0.92, 0.92, 0.92]],
  ['1 lớp', 'gray', [0.01, 0.02, 0.03, 0.06, 0.09, 0.1, 0.12, 0.12, 0.13, 0.13, 0.13, 0.14, 0.15, 0.15, 0.15, 0.15, 0.15, 0.15, 0.15, 0.16, 0.15]],
];

const TrainFig = () => {
  const px = (step: number) => 110 + step * 0.64;
  const py = (v: number) => 226 - v * 200;
  return (
    <Fig h={272} label="Tỉ lệ đoán đúng khi train. Mô hình 2 lớp nhảy từ 0.10 lên 0.73 giữa bước 200 và 250. Mô hình 1 lớp dừng ở 0.15">
      <rect x={px(200)} y={18} width={px(250) - px(200)} height={208} fill={TONES.green.fill} />
      <path d={`M 110 18 V 226 H ${px(1000)}`} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
      {[0, 0.5, 1].map((v) => <T key={v} x={100} y={py(v) + 5} anchor="end" weight={600} color={MUTED}>{v}</T>)}
      {[0, 200, 250, 500, 1000].map((s) => <T key={s} x={px(s) + (s === 200 ? -6 : s === 250 ? 6 : 0)} y={248} weight={600} color={MUTED}>{s === 1000 ? '1 000' : s}</T>)}
      <T x={px(1000)} y={268} anchor="end" weight={600} color={MUTED}>bước train</T>
      {TRAIN.map(([t, tone, ys]) => (
        <g key={t}>
          <path d={ys.map((v, i) => `${i ? 'L' : 'M'} ${px(i * 50)} ${py(v)}`).join(' ')} fill="none" stroke={TONES[tone].stroke} strokeWidth={3.4} strokeLinejoin="round" />
          <T x={px(1000) + 12} y={py(ys[20]) + 5} anchor="start" size={16} color={TONES[tone].text}>{`${t}, ${ys[20].toFixed(2)}`}</T>
        </g>
      ))}
    </Fig>
  );
};

const TrainEndFig = () => (
  <Fig h={164} label="Tỉ lệ đoán đúng cuối cùng. 2 lớp 0.92, 1 lớp 0.15, 1 lớp có sẵn ghi chú 0.88, 2 lớp bị cắt đường vào key 0.09">
    <Bars x={90} y={4} labelW={250} w={420} h={30} gap={10} best={[0, 2]} tone="green" items={[['2 lớp', 0.92], ['1 lớp', 0.15], ['1 lớp có sẵn ghi chú', 0.88], ['2 lớp, cắt đường vào key', 0.09]]} />
  </Fig>
);

const BackupFig = () => (
  <div className="space-y-5">
    <Fig h={104} label="Ba Name Mover góp 3.16 vào hiệu logit, nhưng tắt chúng thì hiệu logit chỉ giảm 0.48">
      <Bars x={90} y={4} labelW={260} w={400} h={34} gap={14} full={3.16} best={[0, 1]} tone="green" bestTone="blue" items={[['Ba Name Mover góp', 3.16], ['Hiệu logit giảm khi tắt chúng', 0.48]]} />
    </Fig>
    <Table size={16} head={['Head', 'Đẩy trước khi tắt', 'Đẩy sau khi tắt']} rows={[['10.7, head trừ điểm', '−1.12', '0.06'], ['10.10, head dự phòng', '0.31', <Hot key="a">0.69</Hot>], ['11.2, head dự phòng', '−0.15', <Hot key="b">0.22</Hot>]]} />
  </div>
);

const ToyFig = () => (
  <Fig h={150} label="Năm số được nén còn hai số bằng W, rồi đọc lại thành năm số bằng chính W, cộng b và ReLU">
    <Vec x={20} y={36} v={['x1', 'x2', 'x3', 'x4', 'x5']} pitch={46} />
    <Arrow pts={[[262, 58], [372, 58]]} />
    <T x={317} y={40} size={15}>nén bằng W</T>
    <Box x={380} y={26} w={100} h={64} t="2 số" tone="blue" size={20} />
    <Arrow pts={[[488, 58], [640, 58]]} />
    <T x={564} y={40} size={15}>đọc lại bằng W</T>
    <T x={564} y={84} size={15}>cộng b, rồi ReLU</T>
    <Vec x={650} y={36} v={['x1', 'x2', 'x3', 'x4', 'x5']} pitch={46} />
    <Note y={136}>Năm số đọc lại phải giống năm số ban đầu</Note>
  </Fig>
);

// Directions printed by lab 5.3: [feature, angle in degrees, length]
const PLANES = [
  ['bật 100% số lần', [[1, 326, 1], [2, 56, 1]]],
  ['bật 20% số lần', [[1, 186, 1.01], [2, 276, 1.01], [3, 6, 1], [4, 96, 1]]],
  ['bật 5% số lần', [[1, 31, 1.15], [2, 247, 1.14], [3, 105, 1.12], [4, 318, 1.13], [5, 176, 1.13]]],
] as const;

const PlanesFig = () => (
  <Fig h={286} label="Hướng của các feature sau khi train. Bật 100% thì giữ 2 hướng vuông góc, bật 20% giữ 4 hướng, bật 5% giữ 5 hướng gần thành ngũ giác">
    {PLANES.map(([t, rays], i) => {
      const x = 150 + i * 300;
      return (
        <g key={t}>
          <path d={`M ${x - 118} 126 H ${x + 118} M ${x} 12 V 240`} stroke="#E2E8F0" strokeWidth={2} />
          {rays.map(([f, deg, len]) => {
            const a = (deg * Math.PI) / 180;
            return (
              <g key={f}>
                <Ray o={[x, 126]} v={[Math.cos(a) * len, Math.sin(a) * len]} u={78} tone="blue" />
                <T x={x + Math.cos(a) * (len * 78 + 18)} y={132 - Math.sin(a) * (len * 78 + 18)} size={17} weight={800} color={DEEP_BLUE}>{f}</T>
              </g>
            );
          })}
          <T x={x} y={272} size={17}>{`${t}, giữ ${rays.length}`}</T>
        </g>
      );
    })}
  </Fig>
);

export const LAB_SLIDES = {
  'lab-scores': slide(<>Ta cho cả 144 head làm <B>cùng một bài kiểm tra</B>, rồi chấm điểm xem head nào nhìn theo kiểu nào.</>, (
    <Intro rows={['16 chuỗi, mỗi chuỗi có 50 token ngẫu nhiên lặp lại hai lần', 'Bốn bảng điểm, mỗi bảng 12 lớp x 12 head', 'Mỗi kiểu nhìn chỉ có vài head, còn 46 head chủ yếu nhìn token đầu']}><GptMap on={['attention']} /></Intro>
  )),
  'lab-scores-end': slide(<>Điểm số cho biết head <B>nhìn đâu</B>. Nó chưa cho biết head mang gì về, và cũng chưa chứng minh GPT-2 cần head đó.</>, <TypesFig />),
  'lab-lens': slide(<>Ta đọc dự đoán của GPT-2 <B>sau từng lớp</B>, rồi đọc riêng phần mà từng head ghi ra.</>, (
    <Intro rows={['Câu "My friend Oliver Window …", 16 token', 'Dự đoán sau 12 lớp, và mức đẩy của 144 head', '"Window" xuất hiện rất muộn, và có head nhìn "Window" nhưng đẩy nó xuống']}><GptMap on={['stream', 'unembedding']} /></Intro>
  )),
  'lab-lens-end': slide(<>Câu trả lời lộ ra ở các lớp cuối. Còn một câu hỏi mới là vì sao hai head <B>cùng nhìn "Window"</B> lại làm hai việc ngược nhau.</>, <LensEndFig />),
  'lab-weights': slide(<>Ta đoán việc của từng head <B>chỉ từ trọng số</B>, rồi chạy GPT-2 để xem đoán có đúng không.</>, (
    <Intro rows={['Trọng số của GPT-2, chưa cần câu nào', 'Bảng QK, bảng OV và điểm chép của 144 head', 'Trọng số đoán đúng chiều của mọi head đã kiểm, nếu tính cả MLP của lớp 0']}><GptMap on={['attention']} /></Intro>
  )),
  'lab-weights-end': slide(<>Head 10.7 chặn những chữ mà các lớp trước định chép lại. McDougall và cộng sự (2023) gọi việc này là <B>copy suppression</B>, và cho rằng nó giải thích 76.9% tác động của head.</>, <SuppressFig />),
  'lab-circuit': slide(<>Ta đọc ghi chú của head 4.11, <B>đổi nội dung</B> của nó, rồi đặt sai chỗ để xem induction head có đi theo không.</>, (
    <Intro rows={['Trọng số, chuỗi lặp lại và câu Oliver', 'Mức chú ý và tỉ lệ đoán đúng sau mỗi lần sửa', 'Sửa một head hầu như không sao, sửa cả nhóm thì hỏng hẳn']} />
  )),
  'lab-circuit-end': slide(<>Circuit này có thật, nhưng do <B>nhiều head cùng làm</B>. Vì vậy sửa một head rồi thấy không sao chưa có nghĩa là head đó vô ích.</>, <CircuitEndFig />),
  'lab-train': slide(<>Ta train hai mô hình rất nhỏ <B>từ đầu</B>, một mô hình 1 lớp và một mô hình 2 lớp, rồi theo dõi lúc induction head xuất hiện.</>, (
    <Intro rows={['Chuỗi 64 token, trong đó một đoạn ngẫu nhiên lặp đi lặp lại', 'Tỉ lệ đoán đúng và điểm induction theo từng bước train', 'Mô hình 2 lớp học được trong khoảng 50 bước, mô hình 1 lớp thì không']} />
  )),
  'lab-train-curve': slide(<>Mô hình 2 lớp <B>nhảy vọt</B> trong khoảng từ bước 200 đến bước 250.</>, <TrainFig />),
  'lab-train-end': slide(<>Induction head xuất hiện <B>đột ngột</B> và cần thông tin về token đứng trước. Hai mô hình này chỉ học chuỗi ngẫu nhiên, nên chưa nói gì về văn bản thật.</>, <TrainEndFig />),
  'lab-patching': slide(<>Ta có hai câu chỉ khác cái tên. Lab này tìm xem cái tên nằm ở <B>token nào, lớp nào</B>, rồi đo phần của head 7.10.</>, (
    <Intro rows={['Câu "Oliver Window" và câu "Oliver Bridge", mỗi câu 16 token', 'Mức khôi phục từ 0 đến 1 của từng vector và của 144 head', 'Cái tên nằm ở hai chữ "Window" tới giữa mô hình, rồi mới sang token cuối']} />
  )),
  'lab-patching-end': slide(<>Head 7.10 có góp vào câu trả lời, nhưng nó là <B>một trong nhiều head</B>.</>, (
    <Table size={16} head={['Câu hỏi', 'Đo được']} rows={[
      ['Cái tên nằm ở đâu', 'hai chữ "Window" tới lớp 6, rồi chuyển dần sang token cuối'],
      ['Head 7.10 có góp không', <>có, <Hot>0.06</Hot></>],
      ['Cả năm induction head', '0.20, trong khi năm head ngẫu nhiên khoảng 0'],
      ['Phần còn lại', 'nhiều head ở lớp 9 đến 11, mỗi head một ít. Chép cả 36 head đó được 0.69'],
    ]} />
  )),
  'lab-ioi': slide(<>Ta tự kiểm lại circuit của bài trước trên <B>32 câu</B>. Lab cũng cho thấy một chuyện lạ khi tắt ba head quan trọng nhất.</>, <WholeFig />),
  'lab-ioi-end': slide(<>Tắt một head mà câu trả lời vẫn còn <B>không có nghĩa</B> là head đó không làm gì. McGrath và cộng sự (2023) gọi việc lớp sau bù lại một phần là Hydra effect, và thấy nó ở một mô hình 7 tỉ tham số.</>, <BackupFig />),
  'lab-toy': slide(<>Ta bắt một mô hình ghi <B>5 feature vào 2 số</B> rồi đọc lại đủ 5. Sau đó đổi độ thưa của dữ liệu và xem nó giữ được mấy feature.</>, (
    <Intro rows={['Các vector 5 số được tạo ngẫu nhiên, dày hoặc thưa', 'Hướng của từng feature trong mặt phẳng, và sai số', 'Dữ liệu càng thưa thì mô hình giữ được càng nhiều feature']}><ToyFig /></Intro>
  )),
  'lab-toy-planes': slide(<>Vẽ các hướng vừa in ra. Dữ liệu càng thưa, mô hình càng dám xếp các hướng <B>không vuông góc</B>.</>, <PlanesFig />),
  'lab-toy-end': slide(<>Năm feature vừa trong hai chiều nhờ <B>dữ liệu thưa và ReLU</B>. Thiếu một trong hai thì chỉ còn hai feature.</>, (
    <Table size={17} head={['Dữ liệu', 'ReLU', 'Số feature giữ được']} rows={[['Dày, bật 100%', 'có', '2'], ['Thưa, bật 5%', 'có', <Hot key="h">5</Hot>], ['Thưa, bật 5%', 'không', '2']]} />
  )),
  'lab-sae': slide(<>Ta tách vector của "Window" thành các latent, kiểm tên của chúng, rồi <B>tắt từng cái</B> xem GPT-2 đổi ý ra sao.</>, (
    <Intro rows={['Câu "My friend Oliver Window …" và một số câu ngắn', 'Độ mạnh của các latent, và xác suất của câu trả lời khi sửa chúng', 'Tên gọi hay sai, và latent mạnh nhất chưa chắc giúp câu trả lời']}><SaeFig /></Intro>
  )),
  'lab-sae-end': slide(<>SAE cho ta những phần đọc được. Nhưng tên gọi, độ mạnh và vai trò của mỗi phần đều phải <B>kiểm riêng</B>.</>, (
    <Table size={16} hl={1} head={['Dễ tưởng là', 'Lab này thấy']} rows={[
      ['Tên của latent nói đúng nghĩa', 'latent "các vấn đề toàn cầu" chủ yếu nhận ra chữ "global"'],
      ['Latent mạnh nhất giúp nhiều nhất', 'tắt nó thì đáp án tăng từ 53.0% lên 75.9%'],
      ['Bản dựng lại dùng thay được', '"Window" từ 48.5% còn 0.4%'],
    ]} />
  )),
  'lab-probe': slide(<>Ta đoán một câu nhận xét phim là khen hay chê <B>chỉ từ vector</B> bên trong GPT-2, rồi làm lại với một GPT-2 chưa train.</>, (
    <Intro rows={['1 200 câu nhận xét phim đã có nhãn, lấy từ bộ SST-2', 'Tỉ lệ đoán đúng ở từng lớp, trên các câu mới', 'GPT-2 đã train cho điểm cao hơn hẳn, và xáo nhãn thì điểm về mức đoán bừa']}><ProbeFig /></Intro>
  )),
  'lab-probe-end': slide(<>Vector của GPT-2 có chứa cảm xúc của câu. Lab này <B>chưa cho biết</B> GPT-2 có dùng nó khi viết hay không, bài steering sẽ thử.</>, (
    <Fig h={216} label="Tỉ lệ đúng trên câu mới. Đoán bừa 52%, xáo nhãn lớp 7 53%, GPT-2 ngẫu nhiên lớp 7 53%, đã train ở embedding 69%, đã train ở lớp 7 81%">
      <Bars x={60} y={6} labelW={260} w={440} h={30} gap={10} full={1} best={[3, 4]} tone="gray" bestTone="blue" fmt={(v) => `${Math.round(v * 100)}%`} items={[['Đoán bừa', 0.52], ['Xáo nhãn, lớp 7', 0.53], ['GPT-2 ngẫu nhiên, lớp 7', 0.53], ['GPT-2 đã train, embedding', 0.69], ['GPT-2 đã train, lớp 7', 0.81]]} />
    </Fig>
  )),
  'lab-steer': slide(<>Ta tìm hướng cảm xúc của Qwen2.5 từ sáu cặp câu, đẩy mô hình về phía chê và xem khi nào câu <B>bắt đầu hỏng</B>.</>, (
    <Intro rows={['Sáu cặp câu khen và chê, và sáu chủ đề khác để viết thử', 'Câu mô hình viết, mức tích cực và độ lạ của câu', 'Đẩy vừa thì đổi giọng, đẩy mạnh thì câu hỏng']}><AddFig /></Intro>
  )),
  'lab-steer-end': slide(<>Hệ số −2 <B>đổi được giọng văn</B>, còn hướng ngẫu nhiên thì không. Đẩy về phía khen hầu như không thấy gì, vì mô hình vốn đã viết toàn câu khen.</>, (
    <Table size={17} head={['Đẩy', 'Mức tích cực', 'Độ lạ']} rows={[['Không đẩy', '0.97', '0.77'], ['Hướng cảm xúc, hệ số −2', <Hot key="h">0.05</Hot>, '2.11'], ['Hướng ngẫu nhiên cùng độ dài', '0.88 đến 0.99', '0.95 đến 1.46'], ['Hướng cảm xúc, hệ số −4', '0.21', '4.87']]} />
  )),
};
