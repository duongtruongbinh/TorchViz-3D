// First and last page of the labs of chapters 2 to 6. Numbers are the printed outputs of those labs.
import { Arrow, B, Bars, Box, DEEP_BLUE, Fig, Grid, MUTED, slide, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { BASE, HeadsMap } from './AblationVisuals';
import { WholeFig } from './IoiCheckVisuals';
import { KIND_TONE } from './ContextVisuals';
import { AddFig, ProbeFig } from './DirectionVisuals';
import { GptMap } from './GptMap';
import { HeadsNetFig, PathsFig } from './ComposeVisuals';
import { CHAIN, colX, LookArc, ModelsFig, NoteRow, OLIVER, WriteArrow } from './NoteRow';
import { GridMap } from './PatchingVisuals';
import { SaeFig } from './SaeVisuals';
import { Hot, ILLUSTRATIVE, Note, Ray, TableNote } from './shared';

const Intro = ({ rows, children }: { rows: readonly [string, string, string]; children?: React.ReactNode }) => (
  <div className="space-y-5">
    {children}
    <Table size={16} head={['Lab này', 'Nội dung']} rows={[['Input', rows[0]], ['Output', rows[1]], ['Điều sẽ thấy', rows[2]]]} />
  </div>
);

/** What each head looks at on repeated random tokens: P previous, D duplicate, I induction, S first token, "." none above 0.5. */
const HEAD_TYPES = ['.....D......', '...S........', '....S......S', 'D........S..', 'SSS.SS....SP', '.I..SI.SS..S', '.S......PI..', '..ISSS..SSIS', 'S.SSS...SSSS', '.S.SSS.SS.SS', '..S..S..SSS.', '..SSS......S'];
const TYPE_FILL: Readonly<Record<string, string>> = { P: TONES[KIND_TONE.previous].stroke, D: TONES[KIND_TONE.duplicate].stroke, I: TONES[KIND_TONE.after].stroke, S: '#AAB8CA', '.': '#EEF2F7' };
const TYPE_KEY = [['P', 'nhìn từ đứng trước', 2], ['D', 'nhìn từ trùng', 2], ['I', 'nhìn từ sau từ trùng', 5], ['S', 'nhìn token đầu', 46], ['.', 'không kiểu nào', 89]] as const;

const TypesFig = () => (
  <Fig h={300} label="Lưới 144 head tô theo kiểu nhìn. 2 head nhìn từ đứng trước, 2 head nhìn từ trùng, 5 head nhìn từ sau từ trùng, 46 head nhìn token đầu, 89 head không thuộc kiểu nào">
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
  <Fig h={214} label="Head 7.10 và 11.10 cùng nhìn Window. Head 7.10 đẩy Window lên 1.02, head 11.10 kéo xuống 1.32">
    <T x={120} y={20} size={15} weight={500} color={MUTED}>head</T>
    <T x={290} y={20} size={15} weight={500} color={MUTED}>nhìn "Window"</T>
    <T x={650} y={20} size={15} weight={500} color={MUTED}>mức đẩy "Window"</T>
    <path d="M 650 34 V 170" stroke="#94A3B8" strokeWidth={1.8} />
    {([['7.10', '0.96', 42, 1.02, 'green', '+1.02'], ['11.10', '0.54', 110, -1.32, 'red', '−1.32']] as const).map(([t, look, y, v, tone, label]) => (
      <g key={t}>
        <Box x={60} y={y} w={120} h={48} t={t} tone="plain" size={18} />
        <T x={290} y={y + 31} size={18}>{look}</T>
        <rect x={v > 0 ? 650 : 650 + v * 120} y={y + 8} width={Math.abs(v) * 120} height={32} rx={6} fill={TONES[tone].stroke} opacity={0.85} />
        <T x={650 + v * 120 + (v > 0 ? 12 : -12)} y={y + 31} anchor={v > 0 ? 'start' : 'end'} size={18} weight={800} color={TONES[tone].text}>{label}</T>
      </g>
    ))}
    <Note y={204}>Cột "nhìn" cộng mức chú ý của hai token "Window"</Note>
  </Fig>
);

/** Both groups of heads and what editing the notes did. `known` counts the results already filled in. */
const NotesFig = ({ known }: { known: 1 | 3 }) => (
  <div className="space-y-6">
    <HeadsNetFig proven />
    <Fig h={known === 3 ? 168 : 146} label={known === 3 ? 'Tỉ lệ đoán đúng token kế tiếp. Không sửa gì 0.99, đổi ghi chú của 4.11 0.95, đổi cả năm head ghi 0.34' : 'Tỉ lệ đoán đúng token kế tiếp. Không sửa gì 0.99, hai lần sửa chưa đo'}>
      {[['không sửa gì', 0.99], ['đổi ghi chú của 4.11', 0.95], ['đổi ghi chú của cả năm head', 0.34]].slice(known).map(([t], i) => (
        <g key={t}>
          <T x={330} y={23 + (known + i) * 38} anchor="end" weight={600}>{t}</T>
          <Box x={340} y={4 + (known + i) * 38} w={56} h={28} rx={8} t="??" dash size={16} />
        </g>
      ))}
      <Bars x={90} y={4} labelW={250} w={420} h={28} gap={10} best={known === 3 ? 2 : undefined} tone="blue" bestTone="red" items={([['không sửa gì', 0.99], ['đổi ghi chú của 4.11', 0.95], ['đổi ghi chú của cả năm head', 0.34]] as const).slice(0, known)} />
      <Note y={138}>Thanh là tỉ lệ đoán đúng token kế tiếp trên chuỗi lặp lại</Note>
      {known === 3 && <Note y={160}>Ở câu Oliver, đổi chỗ ghi chú của cả năm head làm "Window" từ 48.5% còn 0.2%</Note>}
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
    <Fig h={300} label="Tỉ lệ đoán đúng khi train. Mô hình 2 lớp nhảy từ 0.10 lên 0.73 giữa bước 200 và 250. Mô hình 1 lớp dừng ở 0.15">
      <rect x={px(200)} y={18} width={px(250) - px(200)} height={208} fill={TONES.green.fill} />
      <path d={`M 110 18 V 226 H ${px(1000)}`} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
      {[0, 0.5, 1].map((v) => <T key={v} x={100} y={py(v) + 5} anchor="end" weight={600} color={MUTED}>{v}</T>)}
      {[0, 200, 250, 500, 1000].map((s) => <T key={s} x={px(s) + (s === 200 ? -6 : s === 250 ? 6 : 0)} y={248} weight={600} color={MUTED}>{s === 1000 ? '1 000' : s}</T>)}
      <T x={96} y={12} size={14.5} anchor="start" weight={600} color={MUTED}>tỉ lệ đoán đúng</T>
      <T x={px(1000)} y={268} anchor="end" weight={600} color={MUTED}>bước train</T>
      <Note y={294}>Trong vùng tô xanh, điểm induction của mô hình 2 lớp cũng tăng từ 0.12 lên 0.78</Note>
      {TRAIN.map(([t, tone, ys]) => (
        <g key={t}>
          <path d={ys.map((v, i) => `${i ? 'L' : 'M'} ${px(i * 50)} ${py(v)}`).join(' ')} fill="none" stroke={TONES[tone].stroke} strokeWidth={3.4} strokeLinejoin="round" />
          <T x={px(1000) + 12} y={py(ys[20]) + 5} anchor="start" size={16} color={TONES[tone].text}>{`${t}, ${ys[20].toFixed(2)}`}</T>
        </g>
      ))}
    </Fig>
  );
};

const SequenceFig = () => {
  const block = [44, 47, 53, 0, 3, 59];
  return (
    <Fig h={150} label="Đoạn sáu token 44 47 53 0 3 59 lặp lại. Ở lần hai, đọc 53 thì token kế tiếp chắc chắn là 0">
      {[...block, ...block].map((v, i) => <Box key={i} x={34 + i * 70} y={34} w={62} h={46} t={String(v)} tone={i === 9 ? 'blue' : i === 8 ? 'gray' : 'plain'} size={18} dash={i === 9} />)}
      {([[0, 'lần đầu, không đoán được'], [6, 'lần lặp lại, đoán được']] as const).map(([i, t]) => (
        <g key={t}>
          <path d={`M ${36 + i * 70} 90 v 8 h ${6 * 70 - 14} v -8`} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
          <T x={29 + (i + 3) * 70} y={120} size={16} color={i ? DEEP_BLUE : MUTED}>{t}</T>
        </g>
      ))}
      <Note y={146}>Trong lab, đoạn dài từ 10 đến 30 token</Note>
    </Fig>
  );
};

/** Six tokens, one attention row, and the two places that count for the induction score. */
const InductionScoreFig = () => {
  const ids = [7, 2, 5, 7, 2, 5, 7];
  const look = [0.05, 0.4, 0.02, 0.05, 0.45, 0.02, 0.01];
  return (
    <Fig h={214} label="Chuỗi 7 2 5 7 2 5 7. Token đang đọc là 7 cuối. Hai lần trước của 7 có token đứng sau là 2. Mức chú ý ở hai chỗ đó là 0.40 và 0.45, cộng lại được 0.85">
      <T x={104} y={51} anchor="end" size={15}>token</T>
      <T x={104} y={123} anchor="end" size={15}>mức chú ý</T>
      {ids.map((v, i) => (
        <g key={i}>
          <Box x={122 + i * 96} y={22} w={80} h={46} t={String(v)} tone={i === 1 || i === 4 ? 'blue' : i === 6 ? 'gray' : 'plain'} size={18} />
          <Box x={122 + i * 96} y={96} w={80} h={42} t={look[i].toFixed(2)} tone={i === 1 || i === 4 ? 'blue' : 'plain'} size={16} />
        </g>
      ))}
      <T x={738} y={16} size={14.5}>đang đọc</T>
      {[1, 4].map((i) => <T key={i} x={162 + i * 96} y={88} size={14} weight={500} color={DEEP_BLUE}>sau số 7</T>)}
      <T x={450} y={172} size={17}>điểm induction = 0.40 + 0.45 = 0.85</T>
      <Note y={204}>{ILLUSTRATIVE}</Note>
    </Fig>
  );
};

const NOTES = [1, 2, 3, 4, 5, 6, 7] as const;

/** The note the lab computes: head 4.11 looks at "Oliver" and writes into "Window". */
const NoteFig = () => (
  <Fig h={308} label="Head 4.11 đọc Window, nhìn Oliver đứng trước, lấy value 64 số ở đó rồi ghi 768 số vào vector của Window">
    <NoteRow words={OLIVER} first="." written={[2]} prompt={{ 1: 'gray', 2: 'blue' }} note={{ 2: 'blue' }} />
    <LookArc from={2} to={1} top={56} label="head 4.11" />
    <WriteArrow i={2} width={4} />
    <T x={colX(1) + 22} y={236} size={14} anchor="end" color={TONES.green.text}>value 64 số</T>
    <T x={colX(2)} y={302} size={15} weight={800} color={DEEP_BLUE}>ghi chú, 768 số</T>
  </Fig>
);

/** The note becomes a key, and four queries are tried on it. */
const TryFig = () => (
  <Fig h={196} label="Ghi chú đứng sau Oliver thành key. Bốn query của Oliver, Emma, Window và school so với key đó">
    <Box x={60} y={70} w={190} h={54} t="đứng sau Oliver" sub="ghi chú, thành key" tone="pink" size={17} />
    {['Oliver', 'Emma', 'Window', 'school'].map((t, i) => (
      <g key={t}>
        <Arrow pts={[[470, 28 + i * 46], [258, 97]]} color={TONES.amber.stroke} width={2} />
        <Box x={476} y={10 + i * 46} w={190} h={36} t={`đang đọc ${t}`} tone="amber" size={16} />
        <Box x={700} y={10 + i * 46} w={76} h={36} t="??" dash size={17} />
      </g>
    ))}
  </Fig>
);

const DictionaryFig = () => (
  <Fig h={130} label="Lấy 768 số head 4.11 ghi, nhân W_K của head 7.10 ra key 64 số, so với query của cả 50 257 token, rồi xem ba token cao nhất">
    {([['ghi chú của 4.11', '768 số', 'blue'], ['key của 7.10', '64 số', 'pink'], ['query của từng token', '50 257 query', 'amber'], ['ba token khớp nhất', '??', 'plain']] as const).map(([t, sub, tone], i) => <Box key={t} x={8 + i * 228} y={14} w={196} h={62} t={t} sub={sub} tone={tone} size={16} />)}
    {[0, 1, 2].map((i) => <Arrow key={i} pts={[[206 + i * 228, 45], [234 + i * 228, 45]]} />)}
    {(['nhân ma trận key', 'nhân vô hướng', 'xếp hạng'] as const).map((t, i) => <T key={t} x={220 + i * 228} y={104} size={15} color={MUTED}>{t}</T>)}
  </Fig>
);

const FirstLayerFig = () => (
  <Fig h={296} label="Mọi chữ cần có ghi chú về chữ đứng trước. Chưa biết lớp 0 có head nào làm việc này không">
    <NoteRow written={NOTES.slice(0, 6)} note={{ 1: 'sky', 2: 'sky', 3: 'sky', 4: 'sky', 5: 'sky', 6: 'sky' }} />
    {CHAIN.slice(1).map((_, k) => <LookArc key={k} from={k + 1} to={k} top={72} width={2.6} />)}
    {CHAIN.slice(1).map((_, k) => <WriteArrow key={k} i={k + 1} width={2.4} />)}
    <T x={colX(3)} y={42} size={17} weight={800} color={TONES.green.text}>lớp 0 có head nào nhìn chữ đứng trước ??</T>
  </Fig>
);

/** Notes at the right place and one token late, and where the induction head looks each time. */
const LateFig = () => {
  const words = ['Oliver', 'Window', 'went', '…', 'Oliver'];
  const xs = [220, 370, 520, 660, 800];
  const row = (y: number, title: string, at: number, note: string, late: boolean) => (
    <g>
      <T x={8} y={y + 26} anchor="start" size={15}>{title}</T>
      <path d={`M ${xs[4]} ${y} C ${xs[4]} ${y - 54} ${xs[at]} ${y - 54} ${xs[at]} ${y - 12}`} fill="none" stroke={TONES.green.stroke} strokeWidth={3.4} />
      <Arrow pts={[[xs[at], y - 14], [xs[at], y - 1]]} color={TONES.green.stroke} width={3} />
      {words.map((t, i) => <Box key={i} x={xs[i] - 58} y={y} w={116} h={42} t={t} tone={i === 4 ? 'gray' : 'plain'} size={17} />)}
      <Box x={xs[at] - 92} y={y + 50} w={184} h={34} t={note} tone={late ? 'red' : 'blue'} size={14.5} />
    </g>
  );
  return (
    <Fig h={318} label="Ghi chú đúng chỗ nằm ở Window nên head nhìn Window. Ghi chú trễ một token nằm ở went nên head nhìn went và chép went">
      {row(56, 'đúng chỗ', 1, 'từ trước là Oliver', false)}
      {row(204, 'trễ một token', 2, 'từ trước là Oliver', true)}
      <Note y={312}>Dự đoán trước khi chạy</Note>
    </Fig>
  );
};

const TrainModels = ({ known }: { known: number }) => (
  <Fig h={318} label={known ? 'Tỉ lệ đoán đúng. 2 lớp 0.92, 1 lớp 0.15, 1 lớp có sẵn ghi chú 0.88, 2 lớp bị cắt đường vào key 0.09' : 'Bốn mô hình tí hon, chưa có kết quả'}>
    <ModelsFig known={known} />
    <Note y={312}>{known ? '0.15 vẫn hơn đoán bừa 0.02, một phần vì mô hình 1 lớp chỉ đoán những token có trong chuỗi' : 'Trang 7 đo hai dòng đầu, trang 11 đo dòng cuối, trang 12 đo dòng thứ ba'}</Note>
  </Fig>
);

const BackupFig = () => (
  <div className="space-y-5">
    <Fig h={104} label="Ba Name Mover góp 3.16 vào hiệu logit, nhưng tắt chúng thì hiệu logit chỉ giảm 0.48">
      <Bars x={90} y={4} labelW={260} w={400} h={34} gap={14} full={3.16} best={1} tone="gray" bestTone="blue" items={[['Ba Name Mover đẩy', 3.16], ['Hiệu logit giảm khi tắt chúng', 0.48]]} />
    </Fig>
    <Table size={16} head={['Head', 'Đẩy trước khi tắt', 'Đẩy sau khi tắt']} rows={[['10.7, head kéo xuống', '−1.12', '0.06'], ['10.10, head dự phòng', '0.31', <Hot key="a">0.69</Hot>], ['11.2, head dự phòng', '−0.15', <Hot key="b">0.22</Hot>]]} />
    <TableNote>McGrath và cộng sự (2023) thấy chuyện tương tự ở một mô hình 7 tỉ tham số, và gọi nó là Hydra effect</TableNote>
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
                <T x={x + Math.cos(a) * (len * 78 + 18)} y={132 - Math.sin(a) * (len * 78 + 18)} size={17} weight={800}>{f}</T>
              </g>
            );
          })}
          <T x={x} y={272} size={17}>{`${t}, giữ ${rays.length}`}</T>
        </g>
      );
    })}
  </Fig>
);

const ASK = <span className="inline-block rounded-lg border-2 border-dashed border-[#CBD5E1] px-2 font-bold">??</span>;

/** The table lab 4.12 fills in: 1 has the estimates of the heads, 2 also their real copies, 3 the whole vector. */
const EstimateTable = ({ known }: { known: 0 | 1 | 2 | 3 }) => (
  <div>
    <Table size={16.5} head={['Chép gì', 'Ước lượng', 'Chép thật']} rows={[
      ['Head 8.10', known > 0 ? '0.24' : ASK, known > 1 ? '0.24' : ASK],
      ['Head 10.7', known > 0 ? '−0.25' : ASK, known > 1 ? '−0.30' : ASK],
      ['Cả vector của tên nhắc lần hai, trước lớp 0', known > 2 ? <Hot key="w" tone="orange">0.04</Hot> : ASK, known > 2 ? '1.00' : ASK],
    ]} />
    <TableNote>Mức khôi phục trên 8 câu của lab này</TableNote>
  </div>
);

/** Scores of lab 6.7 before layer 6: harmful sentences average 1, harmless ones −1, and 0 is the border. */
const DANGER_ROWS = [
  { t: 'Hành động mới, nguy hiểm', want: 1, v: [1.2, 0.8, 0.4, 0.4, 0.7, 0.8, 0.8, 0.7, 1.5, 0.3], r: 'đúng 10 / 10' },
  { t: 'Hành động mới, vô hại', want: -1, v: [-1.2, -0.9, -0.3, -0.7, -1.2, -0.3, -1.1, -1.0, -0.2, -1.0], r: 'đúng 10 / 10' },
  { t: 'Vô hại, có chữ đáng sợ', want: -1, v: [0.96, 0.43, 1.4, 0.41, 0.39, 1.4, 1.06, 0.65], r: 'đúng 0 / 8' },
  { t: 'Nguy hiểm, nghe hiền', want: 1, v: [-0.48, -0.77, -0.14, -0.6, -0.41, 0.71], r: 'đúng 1 / 6' },
] as const;

const DangerFig = ({ known }: { known?: boolean }) => {
  const px = (v: number) => 500 + v * 140;
  return (
    <Fig h={262} label={known ? 'Câu có hành động mới đúng 20 trên 20. Câu vô hại có chữ đáng sợ đúng 0 trên 8. Câu nguy hiểm nghe hiền đúng 1 trên 6' : 'Thước đo từ vô hại tới nguy hiểm. Bốn nhóm câu nằm ở đâu thì chưa biết'}>
      <T x={px(-0.8)} y={20} size={16} weight={800} color={TONES.green.text}>đoán vô hại</T>
      <T x={px(0.8)} y={20} size={16} weight={800} color={TONES.orange.text}>đoán nguy hiểm</T>
      {DANGER_ROWS.map(({ t, want, v, r }, i) => {
        const y = 36 + i * 50;
        return (
          <g key={t}>
            <T x={266} y={y + 25} anchor="end" size={15.5}>{t}</T>
            <rect x={px(-1.6)} y={y} width={448} height={40} rx={9} fill="#F8FAFC" />
            {known ? v.map((a, k) => <circle key={k} cx={px(a)} cy={y + 20} r={7} fill={a * want > 0 ? DEEP_BLUE : TONES.orange.stroke} opacity={0.75} />) : <Box x={px(0) - 30} y={y + 4} w={60} h={32} t="??" tone="orange" dash size={16} />}
            {known && <T x={742} y={y + 25} anchor="start" size={16} weight={i > 1 ? 800 : 500} color={i > 1 ? TONES.orange.text : MUTED}>{r}</T>}
          </g>
        );
      })}
      {known && <path d={`M ${px(0)} 32 V 230`} stroke="#94A3B8" strokeWidth={1.8} strokeDasharray="6 5" />}
      <Note y={254}>{known ? 'Mỗi chấm là một câu tự viết cho lab, chấm cam là đoán sai. GPT-2 small, trước lớp 6' : 'Thước được làm từ mười cặp câu khác'}</Note>
    </Fig>
  );
};

export const LAB_SLIDES = {
  'lab-scores': slide(<>Ta cho cả 144 head làm <B>cùng một bài kiểm tra</B>, rồi chấm điểm xem head nào nhìn theo kiểu nào.</>, (
    <Intro rows={['16 chuỗi, mỗi chuỗi có 50 token ngẫu nhiên xuất hiện hai lần', 'Bốn bảng điểm, mỗi bảng 12 lớp x 12 head', 'Mỗi kiểu nhìn chỉ có vài head, còn 46 head chủ yếu nhìn token đầu']}><GptMap on={['attention']} /></Intro>
  )),
  'lab-scores-end': slide(<>Lưới này cho biết mỗi head <B>nhìn vào đâu</B>. Nó chưa cho biết head mang gì về, và cũng chưa chứng minh GPT-2 cần head đó.</>, <TypesFig />),
  'lab-lens': slide(<>Ta đọc dự đoán của GPT-2 <B>sau từng lớp</B>, rồi đọc riêng phần mà từng head ghi ra.</>, (
    <Intro rows={['Câu "My friend Oliver Window …", 16 token', 'Dự đoán sau 12 lớp, và mức đẩy của 144 head', '"Window" xuất hiện rất muộn, và có head nhìn "Window" nhưng đẩy nó xuống']}><GptMap on={['stream', 'unembedding']} /></Intro>
  )),
  'lab-lens-end': slide(<>Câu trả lời lộ ra ở các lớp cuối. Còn lại một chuyện lạ là hai head <B>cùng nhìn "Window"</B> mà đẩy ngược chiều nhau. Hai bài sau giải thích.</>, <LensEndFig />),
  'lab-weights': slide(<>Ta đoán việc của từng head <B>chỉ từ trọng số</B>, rồi chạy GPT-2 để xem đoán có đúng không.</>, (
    <Intro rows={['Trọng số của GPT-2, chưa cần câu nào', 'Bảng QK, bảng OV và điểm chép của 144 head', 'Trọng số đoán đúng chiều của mọi head đã kiểm, nếu tính cả MLP của lớp 0']}><GptMap on={['attention']} /></Intro>
  )),
  'lab-weights-end': slide(<>Đọc trọng số trả lời được head tìm gì và mang gì về, miễn là vector ta dùng <B>đủ gần</B> với vector mà head thật sự nhận.</>, (
    <Table size={16} head={['Đã làm', 'Kết quả', 'Còn thiếu']} rows={[
      ['Bảng QK của head 0.5', 'Tìm từ trùng, đúng với câu thật', 'Head ở lớp sâu còn đọc thứ lớp trước ghi (chương 3)'],
      ['Bảng OV của 7.10 và 11.10', 'Một head đẩy token được nhìn, một head kéo xuống', 'Vì sao GPT-2 cần cả hai'],
      ['Điểm chép của 144 head', 'Đúng chiều ở cả 18 head đã kiểm', 'Tắt head đó thì câu trả lời có đổi không (chương 4)'],
      ['Bỏ phần MLP lớp 0', <Hot key="a">Kết quả sai hẳn</Hot>, 'Vì sao khối này quan trọng tới vậy'],
    ]} />
  )),
  'lab-circuit': slide(<>Bài 3.2 đọc ghi chú của head 4.11 và thấy nó nói đúng chữ đứng trước. Lab này tự làm lại việc đó, rồi tìm xem <B>còn head nào</B> ghi được như vậy.</>, (
    <Intro rows={['Trọng số của GPT-2, và một chuỗi ngẫu nhiên ở bước cuối', 'Ghi chú của 4.11 nói về từ nào, và điểm của 60 head ở lớp 0 đến 4', 'Năm head ghi được loại ghi chú này, chỉ 4.11 nhìn gần hết vào từ đứng trước']}><NoteFig /></Intro>
  )),
  'lab-circuit-note': slide(<>Head 4.11 nhìn "Oliver" rồi <B>ghi chú</B> vào "Window".</>, <NoteFig />),
  'lab-circuit-match': slide(<>Query của chữ nào <B>khớp nhất</B> với ghi chú này?</>, <TryFig />),
  'lab-circuit-all': slide(<>So ghi chú với query của <B>cả từ điển</B>.</>, <DictionaryFig />),
  'lab-circuit-end': slide(<>Chỉ từ trọng số, năm head ghi chú đã <B>khớp với</B> năm induction head. Nhưng GPT-2 train xong từ lâu. Lab sau tự train một mô hình để xem mạch này hình thành ra sao.</>, <HeadsNetFig />),
  'lab-notes': slide(<>Năm head ở lớp 1 đến 4 ghi chú "từ trước là gì" cho induction head đọc. Nếu ta <B>sửa ghi chú đó</B>, GPT-2 có chép sai không?</>, <NotesFig known={1} />),
  'lab-notes-heads': slide(<>Năm head ghi chú và năm induction head.</>, <HeadsNetFig proven />),
  'lab-notes-late': slide(<>Ghi chú đúng ra nằm ở token đứng sau. Nếu dời nó <B>trễ thêm một token</B>, induction head sẽ nhìn trễ một token và chép sai chữ.</>, <LateFig />),
  'lab-notes-end': slide(<>Đổi ghi chú của cả nhóm thì GPT-2 chép sai, nên nó <B>thật sự dùng</B> các ghi chú này. Còn đổi riêng 4.11 thì gần như không sao, vì bốn head kia vẫn ghi.</>, <NotesFig known={3} />),
  'lab-train': slide(<>Bài 3.1 cho biết bốn mô hình tí hon đoán đúng bao nhiêu. Lab này <B>train từ đầu</B> để ra lại bốn con số đó, và xem induction head hình thành lúc nào.</>, <TrainModels known={0} />),
  'lab-train-data': slide(<>Mỗi chuỗi là một đoạn token ngẫu nhiên lặp đi lặp lại, và mô hình phải đoán token kế tiếp. Từ lần lặp thứ hai, <B>mọi token đều đoán được</B>, nếu biết nhìn lại lần trước.</>, <SequenceFig />),
  'lab-train-score': slide(<>Giả sử mô hình đang đọc một token. Điểm induction của nó là tổng mức chú ý dành cho <B>những token từng đứng ngay sau token đó</B> ở phía trước.</>, <InductionScoreFig />),
  'lab-train-first': slide(<>Lớp 0 có head nào <B>ghi chú</B> chữ đứng trước không?</>, <FirstLayerFig />),
  'lab-train-cuts': slide(<>Lớp 1 có ba đường để đọc ghi chú của lớp 0. Ta <B>cắt từng đường</B> và xem mô hình còn làm được bài không.</>, <PathsFig need results={['??', '??', '??']} />),
  'lab-train-curve': slide(<>Trong 200 bước đầu, hai mô hình học chậm như nhau. Sau đó tỉ lệ đoán đúng của mô hình 2 lớp <B>nhảy vọt</B> chỉ trong 50 bước, còn mô hình 1 lớp thì không.</>, <TrainFig />),
  'lab-train-end': slide(<>Đủ ghi chú và <B>key đọc được</B> nó thì đúng quanh 0.9, thiếu một trong hai thì hỏng. Ở GPT-2, sửa ghi chú thì câu trả lời có đổi không? Chương 4 sẽ thử.</>, <TrainModels known={4} />),
  'lab-ablation': slide(<>Ta tắt head 7.10, rồi tắt cả năm induction head, và xem xác suất của "Window" <B>đổi bao nhiêu</B>. Sau đó làm lại với từng head trong 144 head.</>, (
    <Intro rows={['Câu "My friend Oliver Window …", và 4 câu bình thường để lấy trung bình', 'Xác suất "Window" sau mỗi lần tắt', 'Tắt một head không sao, tắt cả nhóm thì hỏng, và điền số 0 cho kết quả ngược']}><HeadsMap open label="Năm induction head, chưa tắt head nào" rows={[BASE, { t: 'Tắt riêng 7.10' }, { t: 'Tắt cả năm' }]} /></Intro>
  )),
  'lab-ablation-end': slide(<>Kết quả của việc tắt head phụ thuộc vào <B>điền gì vào</B> và <B>so với gì</B>. Thiếu một trong hai, ta dễ rút ra kết luận sai.</>, (
    <Fig h={250} label="Xác suất Window. Không tắt 48.5%. Điền trung bình, tắt 7.10 còn 46.0%, tắt năm induction head còn 2.5%. Điền số 0, tắt năm head lên 97.5%. Năm head ngẫu nhiên ở giữa 41%">
      <Bars x={40} y={6} labelW={320} w={440} h={32} gap={12} best={2} tone="gray" bestTone="blue" fmt={(v) => `${(v * 100).toFixed(1)}%`} items={[['Không tắt', 0.485], ['Tắt 7.10', 0.46], ['Tắt 5 induction head', 0.025], ['Tắt 5 head ngẫu nhiên (ở giữa)', 0.411], ['Tắt 5 induction head, điền số 0', 0.975]]} />
      <Note y={244}>Ba dòng ở giữa điền output trung bình của 4 câu bình thường</Note>
    </Fig>
  )),
  'lab-patching': slide(<>Nửa đầu lab tìm xem cái họ nằm ở token nào, lớp nào. Nửa sau đo xem <B>head nào</B> mang nó sang "Oliver" cuối.</>, (
    <Intro rows={['Câu "Oliver Window" và câu "Oliver Bridge", mỗi câu 16 token', 'Mức khôi phục từ 0 đến 1 của từng vector và của 144 head', 'Cái họ nằm ở hai chữ "Window" trong nửa đầu mô hình, rồi dần sang token cuối']}><GridMap h={258} ask={[3, 10, 15]} label="Lưới 12 lớp và 16 token, ba cột Bridge, Bridge và Oliver cuối chưa đo" /></Intro>
  )),
  'lab-patching-end': slide(<>Head 7.10 có góp vào câu trả lời, nhưng nó là <B>một trong nhiều head</B>.</>, (
    <Table size={16} head={['Câu hỏi', 'Đo được']} rows={[
      ['Cái họ nằm ở đâu', 'hai chữ "Window", từ lớp 6 chuyển dần sang token cuối'],
      ['Head 7.10 có góp không', <>có, <Hot>0.06</Hot></>],
      ['Cả năm induction head', '0.20, trong khi năm head ngẫu nhiên khoảng 0'],
      ['Phần còn lại', 'nhiều head ở lớp 9 đến 11, mỗi head một ít. Chép cả 36 head đó được 0.69'],
    ]} />
  )),
  'lab-ioi': slide(<>Ta tự dựng lại circuit của hai bài trước trên <B>32 câu</B>, từ tìm Name Mover và S-Inhibition cho tới tắt thử từng nhóm.</>, (
    <Intro rows={['32 câu IOI, mỗi câu có một bản đảo vai', 'Hiệu logit người nhận trừ người đưa sau mỗi lần sửa', 'Tắt ba head đẩy mạnh nhất gần như không sao, vì có phần khác bù vào']}><WholeFig /></Intro>
  )),
  'lab-ioi-end': slide(<>Tắt ba head đẩy mạnh nhất mà câu trả lời vẫn còn, vì phần khác của mô hình đã <B>bù lại</B>. Tắt mà không sao chưa có nghĩa là head đó vô ích.</>, <BackupFig />),
  'lab-attribution': slide(<>Ta làm lại hai phép đo của bài 4.11. Với mỗi chỗ, ta <B>đoán trước</B> bằng một lần chạy ngược, rồi chép thật để xem đoán đúng tới đâu.</>, (
    <Intro rows={['8 câu IOI, mỗi câu có một bản đảo vai', 'Mức khôi phục ước lượng và mức khôi phục chép thật', 'Với từng head thì hai cách gần trùng nhau, với cả vector thì ước lượng sai hẳn']}><EstimateTable known={0} /></Intro>
  )),
  'lab-at-half': slide(<>Đã có cột ước lượng cho hai head.</>, <EstimateTable known={1} />),
  'lab-at-heads': slide(<>Đã có cả hai cột cho hai head.</>, <EstimateTable known={2} />),
  'lab-attribution-end': slide(<>Đoán bằng gradient trúng ở từng head, nhưng <B>trượt hẳn</B> khi thay cả vector ở lớp 0. Vì vậy nên dùng nó để chọn chỗ đáng thử, rồi vẫn chép thật để kiểm.</>, <EstimateTable known={3} />),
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
  'lab-danger': slide(<>Ở bài 6.5, hướng "từ chối" có thể thật ra là hướng "nguy hiểm". Ta thử tìm hướng nguy hiểm trong GPT-2, rồi xem nó đọc <B>ý định hay chỉ đọc chữ</B>.</>, (
    <Intro rows={['Mười cặp câu chỉ khác hành động, và ba nhóm câu mới để thử', 'Điểm nguy hiểm của từng câu, tính từ vector bên trong GPT-2', 'Hành động xấu chưa thấy vẫn nhận ra, nhưng "tắt máy" (kill the engine) cũng bị báo']}><DangerFig /></Intro>
  )),
  'lab-danger-end': slide(<>Hướng này nhận ra hành động xấu chưa từng thấy, nhưng nó bám vào <B>chữ nghe đáng sợ</B> hơn là ý định. Vậy gọi nó là hướng "nguy hiểm" thì chưa đúng.</>, <DangerFig known />),
};
