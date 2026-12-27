// Chapter 5, lessons 5.1 and 5.2: neurons with many meanings, and packing more features than dimensions.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Fig, Grid, MUTED, Plot, slide, Sources, T, Table, TONES, type ToneName } from '../deep-learning/transformer/kit';
import { Hot, ILLUSTRATIVE, Note, Ray, TableNote } from './shared';

const bell = (mid: number, sd: number, top = 1) => (v: number) => top * Math.exp(-0.5 * ((v - mid) / sd) ** 2);
const minus = (v: number, digits = 2) => v.toFixed(digits).replace('-', '−');

// ── 5.1 Một neuron mang nhiều nghĩa ──

const FrenchFig = () => (
  <Fig h={272} label="Giá trị của một neuron. Chữ không phải tiếng Pháp tụ quanh −1.5, chữ tiếng Pháp tụ quanh 3.3, hai nhóm tách rời">
    <Plot x={130} y={40} w={640} h={160} xs={[-5, 5]} ys={[0, 1.1]} curves={[{ f: bell(-1.5, 0.8), color: '#94A3B8' }, { f: bell(3.3, 0.7), color: DEEP_BLUE, width: 3.6 }]} />
    <T x={354} y={34} size={16} color={MUTED}>không phải tiếng Pháp</T>
    <T x={661} y={34} size={17} weight={800} color={DEEP_BLUE}>tiếng Pháp</T>
    {[-4, -2, 0, 2, 4].map((v) => <T key={v} x={130 + (v + 5) * 64} y={220} size={14} weight={600} color={MUTED}>{minus(v, 0)}</T>)}
    <T x={770} y={242} anchor="end" size={14} weight={600} color={MUTED}>giá trị của neuron</T>
    <Note y={266}>Phác lại hình 1a của Gurnee và cộng sự, 2023, vị trí hai đỉnh đọc bằng mắt</Note>
  </Fig>
);

const SIX = ['research gate', 'prime factors', 'nanograms', 'United States District', 'Harvard', 'Eurovision'];

const PolyFig = () => (
  <Fig h={250} label="Sáu cụm từ không liên quan cùng làm một neuron bật. Nhìn con số 2.5 thì không biết cụm nào vừa xuất hiện">
    {SIX.map((t, i) => (
      <g key={t}>
        <Box x={40} y={6 + i * 40} w={220} h={32} t={t} tone="gray" />
        <Arrow pts={[[266, 22 + i * 40], [432, 122]]} color="#B6C2D2" width={2} head={false} />
      </g>
    ))}
    <circle cx={474} cy={122} r={42} fill={TONES.blue.fill} stroke={DEEP_BLUE} strokeWidth={2.6} />
    <T x={474} y={130} size={23} weight={800} color={DEEP_BLUE}>2.5</T>
    <T x={474} y={190} color={MUTED}>neuron</T>
    <Arrow pts={[[522, 122], [622, 122]]} color={TONES.orange.stroke} width={3.4} />
    <Box x={630} y={92} w={236} h={60} t="cụm nào trong sáu cụm" tone="orange" size={17} dash />
  </Fig>
);

const TopFig = () => (
  <Fig h={182} label="Trong 20 câu làm neuron này bật mạnh nhất, 16 câu là các từ tiếng Đức bắt đầu bằng Schönhe. Sáu cụm từ kia không lộ ra">
    <T x={450} y={18} color={MUTED}>20 câu làm neuron bật mạnh nhất</T>
    {Array.from({ length: 20 }, (_, i) => <rect key={i} x={32 + i * 42} y={34} width={36} height={36} rx={8} fill={i < 16 ? TONES.blue.stroke : '#E2E8F0'} opacity={i < 16 ? 0.75 : 1} />)}
    <path d="M 32 84 V 92 H 698 V 84" fill="none" stroke={DEEP_BLUE} strokeWidth={2} />
    <T x={365} y={120} size={17} weight={800} color={DEEP_BLUE}>16 câu là từ tiếng Đức bắt đầu bằng "Schönhe"</T>
    <Note y={170}>Gurnee và cộng sự, 2023, khi chạy trên 10 tỉ token</Note>
  </Fig>
);

const Humps = ({ x, w, h, top, a, b, sd, t }: { x: number; w: number; h: number; top: number; a: number; b: number; sd: number; t: string }) => (
  <g>
    <rect x={x} y={top} width={w} height={h} rx={14} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.8} />
    <Plot x={x + 14} y={top + 14} w={w - 28} h={h - 28} xs={[-3, 9]} ys={[0, 1.1]} curves={[{ f: bell(a, sd), color: '#94A3B8' }, { f: bell(b, sd), color: DEEP_BLUE, width: 3.6 }]} />
    <T x={x + w / 2} y={top + h + 22} color={MUTED}>{t}</T>
  </g>
);

const SumFig = () => (
  <Fig h={230} label="Ba neuron, mỗi neuron đều lẫn cụm social security với chữ khác. Cộng ba neuron lại thì cụm này tách hẳn ra">
    <Humps x={6} top={46} w={168} h={110} a={0.6} b={2.6} sd={1.1} t="neuron 611" />
    <Humps x={196} top={46} w={168} h={110} a={0.2} b={2.4} sd={1.2} t="neuron 4081" />
    <Humps x={386} top={46} w={168} h={110} a={0.8} b={2.9} sd={1.2} t="neuron 6819" />
    {[185, 375].map((x) => <T key={x} x={x} y={108} size={20}>+</T>)}
    <T x={575} y={108} size={22}>=</T>
    <Humps x={596} top={26} w={296} h={130} a={0.2} b={6} sd={0.8} t="cộng ba neuron" />
    <T x={790} y={20} size={16} weight={800} color={DEEP_BLUE}>"social security"</T>
    <Note y={222}>Phác lại hình 2b của Gurnee và cộng sự, 2023, lớp 2 của Pythia 1B</Note>
  </Fig>
);

const SlantFig = () => {
  const o = [330, 236] as const;
  const at = (deg: number, r: number) => [o[0] + r * Math.cos((deg * Math.PI) / 180), o[1] - r * Math.sin((deg * Math.PI) / 180)] as const;
  return (
    <Fig h={292} label="Hai trục là neuron 1 và neuron 2. Ba feature A, B, C là ba hướng chéo, cả ba đều in bóng lên trục neuron 1">
      <Arrow pts={[[150, o[1]], [610, o[1]]]} width={2.4} />
      <Arrow pts={[[o[0], 262], [o[0], 14]]} width={2.4} />
      <T x={618} y={o[1] + 6} anchor="start" color={MUTED}>neuron 1</T>
      <T x={o[0] - 12} y={26} anchor="end" color={MUTED}>neuron 2</T>
      {([[20, 'feature A'], [65, 'feature B'], [130, 'feature C']] as const).map(([deg, t]) => {
        const [x, y] = at(deg, 200);
        const [lx, ly] = at(deg, 216);
        return (
          <g key={t}>
            <path d={`M ${x} ${y} V ${o[1]}`} stroke={TONES.orange.stroke} strokeWidth={2} strokeDasharray="5 5" />
            <circle cx={x} cy={o[1]} r={6} fill={TONES.orange.stroke} />
            <Arrow pts={[o, [x, y]]} color={DEEP_BLUE} width={4} />
            <T x={lx} y={ly} anchor={deg > 90 ? 'end' : 'start'} size={17} weight={800} color={DEEP_BLUE}>{t}</T>
          </g>
        );
      })}
      <T x={o[0] + 14} y={262} anchor="start" size={16} color={TONES.orange.text}>cả ba đều in lên neuron 1</T>
      <Note y={288}>Hình chỉ để minh họa</Note>
    </Fig>
  );
};

export const NEURON_SLIDES = {
  'nm-french': slide(<>Mỗi con số ở giữa khối MLP gọi là một <B>neuron</B>. Có neuron rất dễ đọc, như neuron này hầu như chỉ lên cao khi gặp chữ tiếng Pháp.</>, <FrenchFig />),
  'nm-six': slide(<>Neuron này thì khác. Nó bật ở sáu cụm từ <B>không liên quan</B> gì tới nhau.</>, (
    <div>
      <Table size={16} head={['Token', 'Đứng sau', 'Giá trị của neuron', 'Khi đứng sau từ khác']} rows={([
        ['gate', 'research', 3.2, -0.1], ['factors', 'prime', 2.9, 0.6], ['ograms', 'nan', 2.7, -0.2], ['District', 'United States', 2.5, -0.1], ['vard', 'Har', 2.3, 0.3], ['vision', 'Euro', 2.3, -0.2],
      ] as const).map(([a, b, v, u]) => [a, b, <Hot key="v">{v}</Hot>, <span key="u" className="text-[#64748B]">{minus(u, 1)}</span>])} />
      <TableNote>Giá trị đọc gần đúng từ hình 1b của Gurnee và cộng sự, 2023, lấy trước hàm kích hoạt</TableNote>
    </div>
  )),
  'nm-poly': slide(<>Neuron như vậy gọi là <B>polysemantic</B>, nghĩa là một neuron nhiều nghĩa. Thấy nó bằng 2.5, ta không biết điều nào vừa xảy ra.</>, <PolyFig />),
  'nm-top': slide(<>Người ta hay đặt tên cho neuron theo những câu làm nó bật mạnh nhất. Làm vậy với neuron này thì sáu cụm từ kia <B>bị bỏ sót</B>.</>, <TopFig />),
  'nm-count': slide(<>Vì sao mô hình không dành cho mỗi thứ một neuron? Riêng số cặp hai token đã là 2.5 tỉ, còn mỗi lớp của GPT-2 chỉ có <B>3 072 neuron</B>.</>, (
    <Table size={17} head={['Đếm', 'Số lượng']} rows={[['Token trong từ điển', '50 257'], ['Cặp hai token', '50 257 × 50 257 = 2 525 766 049'], ['Neuron mỗi lớp', <Hot key="n">3 072</Hot>]]} />
  )),
  'nm-sum': slide(<>Vậy nhiều neuron cùng ghi một thứ. Mỗi neuron dưới đây đều lẫn, nhưng <B>cộng ba neuron lại</B> thì cụm "social security" gần như tách hẳn ra.</>, <SumFig />),
  'nm-direction': slide(<>Nếu mỗi neuron là một trục thì feature là một <B>hướng nằm chéo</B> qua nhiều trục. Đọc riêng một trục nào cũng thấy lẫn các feature khác.</>, <SlantFig />),
  'nm-reasons': slide(<>Neuron trông nhiều nghĩa cũng có thể do <B>ta nhìn chưa kỹ</B>. Cammarata (2026) kể ra năm lý do, và chỉ lý do cuối là chuyện của bài sau.</>, (
    <Table size={16} head={['Lý do', 'Chuyện gì xảy ra']} rows={[
      ['Công cụ kém', 'cách đo hoặc cách xem chưa đủ rõ'],
      ['Lời giải thích kém', 'chưa ai nghĩ ra điểm chung của các câu làm nó bật'],
      ['Mô hình học kém', 'kiến trúc hoặc dữ liệu train có vấn đề'],
      ['Một nghĩa tỏa thành nhiều nhánh', 'các nghĩa có liên quan, neuron mở rộng dần khi học'],
      ['Superposition', 'nhiều thứ không liên quan bị xếp chung vì hiếm khi đụng nhau'],
    ]} />
  )),
  'nm-sources': slide(<>Hai hình về neuron được <B>phác lại từ paper</B>, các số trên đó đọc bằng mắt.</>, (
    <Sources items={[
      ['Gurnee và cộng sự, 2023', 'Finding Neurons in a Haystack'],
      ['Bricken và cộng sự, 2023', 'Towards Monosemanticity'],
      ['Cammarata, 2026', 'Neural Networks Are Already Clean'],
    ]} />
  )),
};

// ── 5.2 Superposition ──

const AxisFig = () => (
  <Fig h={226} label="Bốn từ man, woman, king, queen. Hàng giới tính là −1, 1, −1, 1. Hàng hoàng gia là 0, 0, 1, 1">
    <Grid x={250} y={34} rows={2} cols={4} cw={108} ch={48} gap={8} size={18} rowLabels={['trục giới tính', 'trục hoàng gia']} colLabels={['man', 'woman', 'king', 'queen']}
      cell={(i, j) => { const v = i ? (j > 1 ? 1 : 0) : (j % 2 ? 1 : -1); return { t: minus(v, 0), fill: v ? TONES.blue.fill : '#F8FAFC', color: v ? DEEP_BLUE : '#94A3B8', ring: v ? DEEP_BLUE : undefined }; }} />
    <rect x={250} y={150} width={456} height={34} rx={9} fill="none" stroke="#CBD5E1" strokeWidth={1.8} strokeDasharray="6 5" />
    <T x={478} y={173} color={MUTED}>… tới trục 768</T>
    <Note y={216}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const ShadowFig = () => {
  const o = [330, 232] as const;
  const u = 190;
  const d = u * Math.SQRT1_2;
  return (
    <Fig h={286} label="Hai feature nằm trên hai trục vuông góc. Feature thứ ba nằm chéo 45 độ, in bóng 0.71 lên cả hai trục">
      <Ray o={o} v={[1, 0]} u={u} tone="blue" label="feature 1" at={[1.06, -0.03]} anchor="start" />
      <Ray o={o} v={[0, 1]} u={u} tone="blue" label="feature 2" at={[-0.06, 1]} anchor="end" />
      <path d={`M ${o[0] + d} ${o[1] - d} V ${o[1]} M ${o[0] + d} ${o[1] - d} H ${o[0]}`} stroke={TONES.orange.stroke} strokeWidth={2} strokeDasharray="5 5" />
      <Ray o={o} v={[Math.SQRT1_2, Math.SQRT1_2]} u={u} tone="orange" label="feature 3" at={[0.76, 0.76]} anchor="start" />
      <circle cx={o[0] + d} cy={o[1]} r={6} fill={TONES.orange.stroke} />
      <circle cx={o[0]} cy={o[1] - d} r={6} fill={TONES.orange.stroke} />
      <T x={o[0] + d} y={o[1] + 26} size={17} weight={800} color={TONES.orange.text}>0.71</T>
      <T x={o[0] - 14} y={o[1] - d + 6} anchor="end" size={17} weight={800} color={TONES.orange.text}>0.71</T>
      <Note y={280}>Bóng là tích vô hướng với hướng đó, các hướng đều dài 1</Note>
    </Fig>
  );
};

const FIVE = [1, 0.31, -0.81, -0.81, 0.31];

const FiveFig = () => {
  const o = [220, 160] as const;
  return (
    <Fig h={296} label="Năm hướng cách đều nhau 72 độ trên mặt phẳng. Khi chỉ bật f1, các hướng cho 1.00, 0.31, −0.81, −0.81, 0.31">
      {FIVE.map((_, i) => {
        const a = Math.PI / 2 + (i * 2 * Math.PI) / 5;
        return <Ray key={i} o={o} v={[Math.cos(a), Math.sin(a)]} u={116} tone={i ? 'gray' : 'blue'} label={`f${i + 1}`} at={[1.17 * Math.cos(a), 1.17 * Math.sin(a) - 0.04]} />;
      })}
      <T x={660} y={34} color={MUTED}>đọc được khi chỉ bật f1</T>
      <path d="M 660 50 V 270" stroke="#94A3B8" strokeWidth={1.8} />
      {FIVE.map((v, i) => {
        const y = 56 + i * 43;
        const w = Math.abs(v) * 150;
        const tone: ToneName = i ? 'orange' : 'blue';
        return (
          <g key={i}>
            <T x={480} y={y + 22} size={17} weight={800} color={i ? DARK_INK : DEEP_BLUE}>{`f${i + 1}`}</T>
            <rect x={v > 0 ? 660 : 660 - w} y={y} width={w} height={32} rx={8} fill={TONES[tone].stroke} opacity={0.78} />
            <T x={v > 0 ? 670 + w : 670} y={y + 22} anchor="start" size={16} weight={800} color={TONES[tone].text}>{minus(v)}</T>
          </g>
        );
      })}
    </Fig>
  );
};

type Row = readonly [string, readonly number[]];

/** Three steps over the five features. `on` marks the features that are really active. */
const FilterFig = ({ rows, on, wrong, label, children }: { rows: readonly Row[]; on: readonly number[]; wrong?: number; label: string; children?: React.ReactNode }) => (
  <Fig h={244} label={label}>
    {on.map((j) => <T key={j} x={236 + j * 122 + 57} y={18} size={14} color={DEEP_BLUE}>đang bật</T>)}
    <Grid x={236} y={50} rows={3} cols={5} cw={114} ch={46} gap={8} size={17} rowLabels={rows.map(([t]) => t)} colLabels={FIVE.map((_, i) => `f${i + 1}`)} cell={(i, j) => {
      const v = rows[i][1][j];
      const last = i === 2 && v > 0;
      const tone = last ? (j === wrong ? TONES.orange : TONES.blue) : null;
      return { t: v === 0 ? '0' : minus(v), fill: tone?.fill ?? '#F8FAFC', color: tone?.text ?? (i === 2 ? '#94A3B8' : DARK_INK), ring: tone?.stroke };
    }} />
    {children}
  </Fig>
);

export const SUPERPOSITION_SLIDES = {
  'sp-axis': slide(<>Nếu mỗi trục giữ đúng một feature thì đọc vector rất dễ. Nhưng GPT-2 có 768 trục, nên cách này chỉ chứa được <B>768 feature</B>.</>, <AxisFig />),
  'sp-shadow': slide(<>Mặt phẳng chỉ có hai hướng vuông góc. Đặt feature thứ ba vào đâu thì nó cũng <B>in bóng</B> lên ít nhất một trong hai feature kia.</>, <ShadowFig />),
  'sp-five': slide(<>Chấp nhận có bóng thì xếp được năm hướng. Chỉ bật f1 mà các hướng kia cũng cho số khác 0, phần thừa đó gọi là <B>nhiễu</B> (interference).</>, <FiveFig />),
  'sp-relu': slide(<>Trừ đi 0.31 rồi bỏ mọi số âm thì chỉ còn f1. Bước bỏ số âm chính là <B>ReLU</B>.</>, (
    <FilterFig label="Đọc được 1.00, 0.31, −0.81, −0.81, 0.31. Trừ 0.31 rồi bỏ số âm thì chỉ còn f1 bằng 0.69" on={[0]} rows={[['Đọc được', FIVE], ['Trừ 0.31', [0.69, 0, -1.12, -1.12, 0]], ['Sau ReLU', [0.69, 0, 0, 0, 0]]]} />
  )),
  'sp-two': slide(<>Bật f1 và f3 cùng lúc thì cách lọc này sai. Kết quả báo <B>f2</B>, là feature không hề bật, vì f2 nằm giữa hai hướng kia.</>, (
    <FilterFig label="Khi f1 và f3 cùng bật, sau khi lọc chỉ còn f2 bằng 0.31, là một feature không hề bật" on={[0, 2]} wrong={1} rows={[['Đọc được', [0.19, 0.62, 0.19, -0.5, -0.5]], ['Trừ 0.31', [-0.12, 0.31, -0.12, -0.81, -0.81]], ['Sau ReLU', [0, 0.31, 0, 0, 0]]]}>
      <T x={236 + 122 + 57} y={236} size={16} weight={800} color={TONES.orange.text}>báo nhầm</T>
    </FilterFig>
  )),
  'sp-sparse': slide(<>Lỗi chỉ xảy ra khi nhiều feature bật cùng lúc. Mỗi feature càng hiếm khi bật thì <B>càng ít đụng nhau</B>.</>, (
    <Fig h={190} label="Khả năng có ít nhất hai trong năm feature cùng bật. Mỗi feature bật 50% số lần thì 81%, 20% thì 26%, 5% thì 2%">
      <T x={450} y={16} color={MUTED}>khả năng có ít nhất hai trong năm feature cùng bật</T>
      <Bars x={60} y={34} labelW={230} w={440} h={30} gap={10} best={2} tone="orange" bestTone="blue" fmt={(v) => `${Math.round(v * 100)}%`} items={[['mỗi feature bật 50%', 0.8125], ['mỗi feature bật 20%', 0.2627], ['mỗi feature bật 5%', 0.0226]]} />
      <Note y={180}>Một trang web hiếm khi vừa tả bãi biển vừa có mã HTML</Note>
    </Fig>
  )),
  'sp-many': slide(<>Càng nhiều chiều, các hướng càng dễ gần vuông góc. Chọn ngẫu nhiên <B>24 576 hướng</B> trong 768 chiều, bóng của hướng này lên hướng kia trung bình chỉ 0.03.</>, (
    <div>
      <Table size={17} head={['Số chiều', 'Số hướng', 'Bóng trung bình', 'Bóng lớn nhất']} rows={[['2', '1 000', '0.64', '1.00'], ['30', '1 000', '0.15', '0.73'], ['100', '1 000', '0.08', '0.45'], ['768', '24 576', <Hot key="m">0.03</Hot>, <Hot key="x">0.21</Hot>]]} />
      <TableNote>Các hướng dài 1, chọn ngẫu nhiên. Bóng tính theo độ lớn, bỏ dấu</TableNote>
    </div>
  )),
  'sp-still': slide(<>Bật vài feature trong 24 576 thì đọc lại đúng. Bật hàng trăm thì những nhiễu nhỏ <B>cộng dồn</B> thành báo nhầm.</>, (
    <div>
      <Table size={17} head={['Số feature bật', 'Đọc đúng', 'Báo nhầm']} rows={[['5', '5', '0'], ['10', '10', '0.1'], ['100', '91', <Hot key="a" tone="orange">1 993</Hot>], ['1 000', '671', <Hot key="b" tone="orange">7 785</Hot>]]} />
      <TableNote>Đọc bằng tích vô hướng với hướng ngẫu nhiên, trên 0.5 thì coi là bật. Trung bình 20 lần thử</TableNote>
    </div>
  )),
  'sp-name': slide(<>Cách xếp nhiều feature hơn số chiều như vậy gọi là <B>superposition</B>. Mô hình nhỏ có làm thật, còn với mô hình lớn thì vẫn là giả thuyết.</>, (
    <div>
      <Table size={16} head={['Điều', 'Mức chắc chắn']} rows={[
        ['Mô hình nhỏ tự xếp như vậy khi dữ liệu thưa', <Hot key="s">đã thấy, lab sau làm lại</Hot>],
        ['Có neuron nhiều nghĩa trong mô hình ngôn ngữ', <Hot key="n">đã thấy, bài 5.1</Hot>],
        ['Mô hình lớn xếp feature theo cách này', <Hot key="l" tone="orange">giả thuyết</Hot>],
      ]} />
      <TableNote>Elhage và cộng sự (2022) cũng viết rằng chưa rõ kết quả trên mô hình nhỏ mở rộng được tới đâu</TableNote>
    </div>
  )),
  'sp-other-view': slide(<>Từ này có hai nghĩa. Cammarata (2026) phản đối nghĩa thứ hai, và cho rằng neuron của mô hình hiện nay <B>phần lớn đã dễ đọc</B>.</>, (
    <div>
      <Table size={16} head={['Superposition theo nghĩa', 'Ý kiến của Cammarata']} rows={[
        ['Nhiều feature hơn số chiều', 'để sang một bên, không nói là sai'],
        ['Nhồi những thứ không liên quan vào một neuron', <>hiếm gặp, trong Qwen3-32B khoảng <Hot key="q">90%</Hot> neuron có một việc chính</>],
      ]} />
      <TableNote>Đây là giả thuyết làm việc, tác giả tự nhận chắc khoảng 85%. Con số 90% là ước lượng sơ bộ, tính riêng phía dương và phía âm của mỗi neuron, và thay đổi theo ngưỡng</TableNote>
    </div>
  )),
  'sp-sources': slide(<>Các số về nhiễu và về 768 chiều được <B>tính bằng code</B> với hướng ngẫu nhiên. Mô hình đã train có thể xếp tốt hơn.</>, (
    <Sources items={[
      ['Elhage và cộng sự, 2022', 'Toy Models of Superposition'],
      ['Gurnee và cộng sự, 2023', 'Finding Neurons in a Haystack'],
      ['Cammarata, 2026', 'Neural Networks Are Already Clean'],
    ]} />
  )),
};
