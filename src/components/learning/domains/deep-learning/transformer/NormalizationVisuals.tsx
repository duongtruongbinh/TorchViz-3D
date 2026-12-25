// Lesson 1.5.10: Normalization, plus three small training tricks of the original Transformer
import { Arrow, B, Bars, Box, Chain, type Cell, DEEP_BLUE, Down, Fig, Formula, Frame, Grid, MUTED, Plot, Plus, slide, T, TONES, Vec } from './kit';
import { DEC_TARGET, EN_VOCAB, ENC_R, layerNormSteps, rmsNormSteps, show, smoothLabels } from './transformerNumbers';

const JE = ENC_R[0];
const S = layerNormSteps(JE);
const R = rmsNormSteps(JE);
const f = (v: ReadonlyArray<number>) => v.map((a) => show(a));
const RED = TONES.red.text;

function Drift({ norm }: { norm: boolean }) {
  return (
    <Fig h={300} label={norm ? 'Có normalization, độ lớn của vector giữ ổn định qua các lớp' : 'Không có normalization, độ lớn của vector trôi dần qua các lớp'}>
      <Plot x={150} y={40} w={620} h={200} xs={[0, 12]} ys={[0, 4]} xLabel="lớp" yLabel="độ lớn của vector"
        curves={norm
          ? [{ f: (v) => 0.55 * Math.exp(v * 0.165), color: '#CBD5E1', dash: '6 5' }, { f: (v) => 1 + 0.08 * Math.sin(v * 5), color: DEEP_BLUE, width: 3.6 }]
          : [{ f: (v) => 0.55 * Math.exp(v * 0.165), color: '#DC6B6B', width: 3.6 }]} />
      <T x={norm ? 660 : 530} y={norm ? 172 : 92} color={norm ? DEEP_BLUE : RED} weight={800}>{norm ? 'có normalization' : 'không normalization'}</T>
    </Fig>
  );
}

// LayerNorm by hand on the vector "Je" after the first residual of the Encoder
function LnFig({ stage }: { stage: 'mean' | 'var' | 'out' | 'gamma' }) {
  const at = (s: string) => ['mean', 'var', 'out', 'gamma'].indexOf(stage) >= ['mean', 'var', 'out', 'gamma'].indexOf(s);
  const cx = 420;
  const lab = (y: number, t: string, sub?: string) => (
    <g>
      <T x={248} y={y + (sub ? 20 : 27)} anchor="end" size={14.5} weight={800}>{t}</T>
      {sub && <T x={248} y={y + 37} anchor="end" size={13.5} weight={500} color={MUTED}>{sub}</T>}
    </g>
  );
  const note = (y: number, t: React.ReactNode) => <T x={568} y={y} anchor="start" size={15} weight={700} color={DEEP_BLUE}>{t}</T>;
  return (
    <Fig h={{ mean: 140, var: 230, out: 318, gamma: 408 }[stage]} label="Tính LayerNorm cho vector của từ Je">
      {lab(8, 'R của "Je"', '4 số')}
      <Vec x={cx - 132} y={8} v={f(JE)} tone="green" pitch={64} />
      {note(35, `trung bình = ${show(S.mean)}`)}
      <Down x={cx} y1={54} y2={90} />
      <T x={cx + 14} y={78} anchor="start" size={14.5} color={MUTED}>{`trừ ${show(S.mean)}`}</T>
      {lab(94, 'Đã trừ trung bình')}
      <Vec x={cx - 132} y={94} v={f(S.centered)} tone="gray" pitch={64} />
      {at('var') && (
        <g>
          <Down x={cx} y1={140} y2={176} />
          <T x={cx + 14} y={164} anchor="start" size={14.5} color={MUTED}>bình phương</T>
          {lab(180, 'Bình phương')}
          <Vec x={cx - 132} y={180} v={f(S.squares)} tone="amber" pitch={64} />
          {note(198, `phương sai = ${show(S.variance)}`)}
          {note(222, `độ lệch chuẩn = √${show(S.variance)} = ${show(S.std)}`)}
        </g>
      )}
      {at('out') && (
        <g>
          <Arrow pts={[[cx - 138, 115], [cx - 152, 115], [cx - 152, 287], [cx - 138, 287]]} color={DEEP_BLUE} />
          <T x={cx} y={254} size={14.5} color={DEEP_BLUE}>{`đã trừ trung bình ÷ ${show(S.std)}`}</T>
          {lab(266, 'Đã chuẩn hóa')}
          <Vec x={cx - 132} y={266} v={f(S.out)} tone="blue" pitch={64} strong />
          {note(293, 'trung bình ≈ 0, độ lệch ≈ 1')}
        </g>
      )}
      {at('gamma') && (
        <g>
          <Down x={cx} y1={312} y2={352} />
          <T x={cx + 14} y={338} anchor="start" size={14.5} color={MUTED}>× γ rồi + β, mỗi chiều một cặp số học được</T>
          {lab(356, 'Đầu ra')}
          <Vec x={cx - 132} y={356} v={['·', '·', '·', '·']} tone="violet" pitch={64} />
        </g>
      )}
    </Fig>
  );
}

function AllWords() {
  const words = [['Je', 'green'], ['suis', 'sky'], ['étudiant', 'violet']] as const;
  return (
    <Fig h={250} label="Mỗi từ được chuẩn hóa bằng trung bình và độ lệch chuẩn của chính nó">
      {words.map(([w, tone], c) => {
        const x = 20 + c * 296;
        const s = layerNormSteps(ENC_R[c]);
        return (
          <g key={w}>
            <T x={x + 134} y={20} size={16} weight={800} color={TONES[tone].text}>{w}</T>
            <Vec x={x} y={32} v={f(ENC_R[c])} tone={tone} pitch={65} />
            <Down x={x + 134} y1={78} y2={104} />
            <Box x={x + 24} y={108} w={220} h={42} t={`− ${show(s.mean)}, ÷ ${show(s.std)}`} tone="plain" />
            <Down x={x + 134} y1={154} y2={180} />
            <Vec x={x} y={184} v={f(s.out)} tone={tone} pitch={65} strong />
          </g>
        );
      })}
    </Fig>
  );
}

function BnVsLn() {
  const cell = (mode: 'bn' | 'ln') => (i: number, j: number): Cell => ({ fill: (mode === 'bn' ? j === 1 : i === 1) ? '#6C9BCB' : '#E8EEF6' });
  return (
    <Fig h={286} label="BatchNorm chuẩn hóa theo cột qua cả batch, LayerNorm chuẩn hóa theo hàng trong một từ">
      {(['bn', 'ln'] as const).map((m, k) => (
        <g key={m}>
          <T x={250 + k * 430} y={24} size={18} weight={800} color={DEEP_BLUE}>{m === 'bn' ? 'BatchNorm' : 'LayerNorm'}</T>
          <Grid x={130 + k * 430} y={70} rows={4} cols={4} cw={56} ch={34} gap={6} cell={cell(m)} rowLabels={['từ 1', 'từ 2', 'từ 3', 'từ 4']} colLabels={['chiều 1', 'chiều 2', 'chiều 3', 'chiều 4']} />
          <T x={250 + k * 430} y={262} size={15} weight={600} color={MUTED}>{m === 'bn' ? 'một chiều, qua mọi từ trong batch' : 'một từ, qua mọi chiều của nó'}</T>
        </g>
      ))}
    </Fig>
  );
}

function PadBatch() {
  const rows = [['Je', 'suis', 'étudiant', 'en', 'droit'], ['Merci', '', '', '', ''], ['Il', 'pleut', '', '', '']];
  return (
    <Fig h={214} label="Các câu dài ngắn khác nhau, nhiều ô trống phải bỏ qua khi tính trung bình theo cột">
      <Grid x={150} y={30} rows={3} cols={5} cw={110} ch={42} gap={8} rowLabels={['câu 1', 'câu 2', 'câu 3']}
        cell={(i, j) => ({ t: rows[i][j] || '·', fill: rows[i][j] ? '#EAF1FB' : '#F8FAFC', color: rows[i][j] ? DEEP_BLUE : '#CBD5E1', ring: j === 4 ? '#DC6B6B' : undefined })} />
      <T x={736} y={196} anchor="end" size={14.5} weight={700} color={RED}>cột này chỉ còn một từ thật</T>
    </Fig>
  );
}

// One Encoder block with its normalization layers; Post-LN on the left, Pre-LN on the right
function Block({ x, kind, dim }: { x: number; kind: 'post' | 'pre'; dim?: boolean }) {
  const cx = x + 180;
  const w = 220;
  const box = (y: number, t: string, tone: 'green' | 'amber' | 'orange') => <Box x={cx - w / 2} y={y} w={w} h={38} t={t} tone={tone} strong={tone === 'amber'} />;
  const post = kind === 'post';
  const part = (y: number, main: string, tone: 'green' | 'orange') => (
    <g key={y}>
      <Down x={cx} y1={y} y2={y + 24} />
      {post ? box(y + 26, main, tone) : box(y + 26, 'LayerNorm', 'amber')}
      <Down x={cx} y1={y + 66} y2={y + 84} />
      {post ? <Plus x={cx} y={y + 98} /> : box(y + 86, main, tone)}
      <Down x={cx} y1={y + (post ? 111 : 126)} y2={y + (post ? 128 : 142)} />
      {post ? box(y + 130, 'LayerNorm', 'amber') : <Plus x={cx} y={y + 156} />}
      <Arrow pts={[[cx, y + 8], [cx + 140, y + 8], [cx + 140, post ? y + 98 : y + 156], [cx + 14, post ? y + 98 : y + 156]]} color={post ? '#64748B' : DEEP_BLUE} width={post ? 2.2 : 3.2} />
    </g>
  );
  return (
    <g opacity={dim ? 0.3 : 1}>
      <T x={cx} y={22} size={18} weight={800} color={DEEP_BLUE}>{post ? 'Post-LN' : 'Pre-LN'}</T>
      <Box x={cx - 40} y={34} w={80} h={30} t="X" tone="gray" />
      {part(66, 'Self-Attention', 'green')}
      {part(238, 'MLP', 'orange')}
      <Down x={cx} y1={410} y2={432} />
    </g>
  );
}
const Blocks = ({ focus }: { focus?: 'post' | 'pre' }) => (
  <Fig h={440} label="Vị trí của LayerNorm trong khối Post-LN và Pre-LN">
    <Block x={60} kind="post" dim={focus === 'pre'} />
    {focus !== 'post' && <Block x={480} kind="pre" />}
    {focus === 'post' && <T x={640} y={176} size={16} weight={800} color="#8A6420">LayerNorm(x + Self-Attention(x))</T>}
    {focus === 'post' && <T x={640} y={350} size={16} weight={800} color="#8A6420">LayerNorm(x + MLP(x))</T>}
  </Fig>
);

function Warmup() {
  const lr = (s: number) => Math.min(s ** -0.5, s * 4000 ** -1.5) / 4000 ** -0.5;
  return (
    <Fig h={304} label="Learning rate tăng dần trong 4000 bước đầu rồi giảm dần">
      <Plot x={130} y={40} w={660} h={210} xs={[1, 20000]} ys={[0, 1.08]} xLabel="bước huấn luyện" yLabel="learning rate" curves={[{ f: lr, from: 1, to: 4000 }, { f: lr, from: 4000 }]} />
      <path d="M 262 250 V 56" stroke="#C2410C" strokeWidth="1.8" strokeDasharray="5 4" />
      <T x={262} y={272} size={14.5} weight={800} color="#C2410C">4000</T>
      <T x={196} y={234} size={14.5} weight={700} color={MUTED}>warmup</T>
    </Fig>
  );
}

function RmsFig() {
  const cx = 420;
  return (
    <Fig h={250} label="RMSNorm chia cho căn của trung bình bình phương, không trừ trung bình">
      <T x={248} y={35} anchor="end" size={14.5} weight={800}>R của "Je"</T>
      <Vec x={cx - 132} y={8} v={f(JE)} tone="green" pitch={64} />
      <Down x={cx} y1={54} y2={90} />
      <T x={cx + 14} y={78} anchor="start" size={14.5} color={MUTED}>bình phương</T>
      <Vec x={cx - 132} y={94} v={f(R.squares)} tone="amber" pitch={64} />
      <T x={568} y={121} anchor="start" size={15} color={DEEP_BLUE}>{`RMS = √${show(R.meanSquare)} = ${show(R.rms)}`}</T>
      <Arrow pts={[[cx - 138, 29], [cx - 152, 29], [cx - 152, 215], [cx - 138, 215]]} color={DEEP_BLUE} />
      <T x={cx} y={176} size={14.5} color={DEEP_BLUE}>{`R ÷ ${show(R.rms)}`}</T>
      <T x={248} y={221} anchor="end" size={14.5} weight={800}>Đầu ra</T>
      <Vec x={cx - 132} y={194} v={f(R.out)} tone="blue" pitch={64} strong />
    </Fig>
  );
}

function DropoutFig() {
  const off = [5];
  return (
    <Fig h={230} label="Khi huấn luyện, dropout tắt ngẫu nhiên một phần giá trị, khi dịch thì không">
      {(['Training', 'Inference'] as const).map((t, k) => (
        <g key={t}>
          <T x={120} y={58 + k * 104} size={16} weight={800} color={DEEP_BLUE}>{t}</T>
          {Array.from({ length: 10 }).map((_, i) => {
            const dead = k === 0 && off.includes(i);
            return (
              <g key={i}>
                <rect x={210 + i * 62} y={30 + k * 104} width="52" height="44" rx="11" fill={dead ? '#F8FAFC' : TONES.sky.fill} stroke={dead ? '#CBD5E1' : TONES.sky.stroke} strokeWidth="1.8" strokeDasharray={dead ? '5 4' : undefined} />
                {dead && <T x={236 + i * 62} y={59 + k * 104} size={18} color="#94A3B8">0</T>}
              </g>
            );
          })}
        </g>
      ))}
      <T x={515} y={100} size={14.5} weight={600} color={MUTED}>mỗi lượt tắt ngẫu nhiên các ô khác nhau, bài báo gốc tắt 10%</T>
      <T x={515} y={204} size={14.5} weight={600} color={MUTED}>dùng đủ mọi ô</T>
    </Fig>
  );
}

const TARGET = EN_VOCAB.indexOf(DEC_TARGET[0]);
function Smoothing() {
  const hard = EN_VOCAB.map((t, i) => [t, i === TARGET ? 1 : 0] as const);
  const soft = smoothLabels(TARGET, EN_VOCAB.length);
  return (
    <Fig h={262} label="Nhãn cứng 1 và 0 được làm mềm thành 0.92 và 0.02">
      <T x={230} y={26} size={16} weight={800}>Nhãn gốc</T>
      <Bars x={40} y={48} items={hard} w={230} best={TARGET} />
      <T x={690} y={26} size={16} weight={800}>Sau label smoothing 0.1</T>
      <Bars x={500} y={48} items={EN_VOCAB.map((t, i) => [t, soft[i]] as const)} w={230} best={TARGET} />
    </Fig>
  );
}

function InitFig() {
  const items = ['Trọng số quá nhỏ', 'Vừa phải', 'Trọng số quá lớn'] as const;
  const g = [(v: number) => 2 * Math.exp(-v * 0.32), (v: number) => 2 + 0.12 * Math.sin(v * 4), (v: number) => 2 * Math.exp(v * 0.076)];
  return (
    <Fig h={250} label="Trọng số khởi tạo quá nhỏ làm tín hiệu tắt dần, quá lớn làm tín hiệu nổ">
      {items.map((t, k) => (
        <g key={t}>
          <T x={160 + k * 290} y={24} size={16} weight={800} color={k === 1 ? DEEP_BLUE : RED}>{t}</T>
          <Plot x={50 + k * 290} y={48} w={220} h={150} xs={[0, 12]} ys={[0, 5]} xLabel="lớp" curves={[{ f: g[k], color: k === 1 ? DEEP_BLUE : '#DC6B6B' }]} />
        </g>
      ))}
    </Fig>
  );
}

export const NORMALIZATION_SLIDES = {
  'nm-drift': slide(<>Mỗi khối lại cộng thêm một lượng vào vector. Qua nhiều lớp, các số có thể <B>lớn dần</B> và khiến việc huấn luyện mất ổn định.</>, <Drift norm={false} />),
  'nm-idea': slide(<><B>Normalization</B> kéo các vector về cùng một thang đo sau mỗi khối.</>, <Drift norm />),
  'nm-mean': slide(<>Transformer dùng <B>LayerNorm</B>. Với vector R của "Je", bước đầu là trừ đi <B>trung bình</B> của chính nó.</>, <LnFig stage="mean" />),
  'nm-var': slide(<>Tiếp theo, tính <B>độ lệch chuẩn</B>, tức căn của trung bình các bình phương.</>, <LnFig stage="var" />),
  'nm-out': slide(<>Chia cho độ lệch chuẩn, ta được vector có <B>trung bình 0</B> và <B>độ lệch 1</B>.</>, <LnFig stage="out" />),
  'nm-gamma': slide(<>Cuối cùng nhân <B>γ</B> và cộng <B>β</B>. Hai vector này học được, nên mô hình tự chọn lại thang đo nó cần.</>, <LnFig stage="gamma" />),
  'nm-formula': slide(<>Công thức có thêm số ε rất nhỏ ở mẫu để <B>tránh chia cho 0</B>.</>, (
    <>
      <Formula tex="\text{LayerNorm}(x) = \gamma \odot \frac{x - \mu}{\sqrt{\sigma^2 + \epsilon}} + \beta" />
      <Fig h={128} label="Ý nghĩa các ký hiệu">
        {([['μ', 'trung bình', 'green'], ['σ²', 'phương sai', 'amber'], ['γ, β', 'hai vector học được', 'violet'], ['ε', 'số rất nhỏ', 'gray']] as const).map(([k, t, tone], i) => (
          <Box key={k} x={20 + i * 219} y={36} w={203} h={66} t={k} sub={t} tone={tone} size={17} />
        ))}
      </Fig>
    </>
  )),
  'nm-words': slide(<>Mỗi từ được chuẩn hóa <B>riêng lẻ</B>, bằng trung bình và độ lệch chuẩn của chính nó.</>, <AllWords />),
  'nm-bn': slide(<><B>BatchNorm</B> chuẩn hóa một chiều qua cả batch. <B>LayerNorm</B> chuẩn hóa mọi chiều trong một từ.</>, <BnVsLn />),
  'nm-why-ln': slide(<>Các câu dài ngắn khác nhau nên tính theo batch dễ <B>nhiễu</B>. LayerNorm chỉ cần chính từ đó, nên lúc train và lúc dịch tính như nhau.</>, <PadBatch />),
  'nm-post': slide(<>Bài báo gốc đặt LayerNorm <B>sau</B> mỗi phép cộng, thường vẽ là một ô <B>Add & Norm</B>.</>, <Blocks focus="post" />),
  'nm-pre': slide(<>Nhiều mô hình sau này chuyển LayerNorm vào <B>trước</B> mỗi khối. Đường tắt nhờ đó chạy thẳng, không bị chuẩn hóa chen ngang.</>, <Blocks />),
  'nm-warmup': slide(<>Post-LN khó train ở những bước đầu nên cần <B>warmup</B>, tăng dần learning rate. Theo Xiong và cộng sự (2020), Pre-LN có thể bỏ bước này.</>, <Warmup />),
  'nm-rms': slide(<><B>RMSNorm</B> bỏ bước trừ trung bình, chỉ chia cho độ lớn của vector. Llama dùng cách này.</>, <RmsFig />),
  'nm-dropout': slide(<>Transformer gốc còn dùng <B>Dropout</B>, tắt ngẫu nhiên một phần giá trị khi train để mô hình không phụ thuộc vào vài ô cố định.</>, <DropoutFig />),
  'nm-smooth': slide(<><B>Label Smoothing</B> chia một phần nhỏ xác suất của từ đúng cho cả từ vựng, để mô hình bớt tự tin thái quá.</>, <Smoothing />),
  'nm-init': slide(<><B>Khởi tạo trọng số</B> cũng quyết định tín hiệu đi qua nhiều lớp có giữ được độ lớn hay không.</>, <InitFig />),
  'nm-block': slide(<>Ghép lại, một khối Encoder đầy đủ của bài báo gốc gồm <B>bốn bước</B> theo thứ tự này.</>, (
    <Fig h={266} label="Khối Encoder: Multi-Head Attention, Add và Norm, MLP, Add và Norm" max="max-w-3xl">
      <Frame x={250} y={4} w={400} h={258} tone="enc" />
      <Chain x={290} y={20} w={320} h={38} gap={24} items={[['Multi-Head Attention', 'green'], ['Add & Norm', 'amber'], ['MLP', 'orange'], ['Add & Norm', 'amber']]} />
    </Fig>
  )),
};
