// Chapter 5, lessons 5.4 and 5.5: how a Sparse Autoencoder works, and how far to trust it.
// The worked example uses three directions in a plane: sea (1, 0), food (0, 1), HTML (−1, −1).
// Numbers about GPT-2 are the printed outputs of lab 5.6 unless a paper is cited.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Fig, Formula, Grid, MUTED, Plot, slide, Sources, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { Hot, ILLUSTRATIVE, Note, Ray, TableNote } from './shared';

// ── 5.4 Sparse Autoencoder ──

const UnknownFig = () => (
  <Fig h={196} label="Chữ Window trong GPT-2 chỉ là một vector 768 số. Vector này gồm những hướng nào thì chưa biết">
    <Box x={20} y={66} w={140} h={54} t='"Window"' size={17} />
    <Arrow pts={[[166, 93], [214, 93]]} />
    <Vec x={222} y={72} v={['1.2', '−0.4', '0.7', '…']} pitch={58} />
    <T x={342} y={140} color={MUTED}>768 số</T>
    {[14, 70, 126].map((y) => (
      <g key={y}>
        <Arrow pts={[[470, 93], [586, y + 23]]} color={TONES.orange.stroke} dash="6 5" />
        <Box x={594} y={y} w={280} h={46} t="hướng nào, mạnh bao nhiêu" tone="orange" size={16} dash />
      </g>
    ))}
    <Note y={190}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const Axes = ({ o, u }: { o: readonly [number, number]; u: number }) => (
  <g>
    <Ray o={o} v={[1, 0]} u={u} tone="gray" />
    <Ray o={o} v={[0, 1]} u={u} tone="gray" />
    <Ray o={o} v={[-1, -1]} u={u} tone="gray" />
  </g>
);

const SplitFig = () => {
  const o = [180, 178] as const;
  const u = 64;
  return (
    <Fig h={286} label="Vector 3, 2 là 3 phần hướng biển cộng 2 phần hướng món ăn. Hướng mã HTML bằng 0">
      <Axes o={o} u={u} />
      <T x={o[0] + 34} y={o[1] + 28} size={16} color={MUTED}>biển</T>
      <T x={o[0] - 12} y={o[1] - 44} anchor="end" size={16} color={MUTED}>món ăn</T>
      <T x={o[0] - 74} y={o[1] + 88} size={16} color={MUTED}>mã HTML</T>
      <Arrow pts={[o, [o[0] + 3 * u, o[1]]]} color={DEEP_BLUE} width={4} />
      <Arrow pts={[[o[0] + 3 * u, o[1]], [o[0] + 3 * u, o[1] - 2 * u + 8]]} color={DEEP_BLUE} width={4} />
      <circle cx={o[0] + 3 * u} cy={o[1] - 2 * u} r={8} fill={DEEP_BLUE} />
      <T x={o[0] + 3 * u} y={o[1] - 2 * u - 16} size={17} weight={800} color={DEEP_BLUE}>"hải sản" (3, 2)</T>
      {([['biển', '3', 'blue'], ['món ăn', '2', 'blue'], ['mã HTML', '0', 'gray']] as const).map(([t, v, tone], i) => (
        <g key={t} opacity={i === 2 ? 0.6 : 1}>
          <T x={650} y={74 + i * 64} anchor="end" size={17}>{t}</T>
          <Box x={670} y={46 + i * 64} w={84} h={46} t={v} tone={tone} size={20} />
        </g>
      ))}
      <Note y={280}>{ILLUSTRATIVE}</Note>
    </Fig>
  );
};

const DecodeFig = () => (
  <Fig h={168} label="3 nhân hướng 1, 0 cộng 2 nhân hướng 0, 1 cộng 0 nhân hướng −1, −1 bằng 3, 2">
    {([['3', ['1', '0'], 'biển', 45], ['2', ['0', '1'], 'món ăn', 275], ['0', ['−1', '−1'], 'mã HTML', 505]] as const).map(([a, v, t, x], i) => (
      <g key={t} opacity={i === 2 ? 0.45 : 1}>
        <Box x={x} y={48} w={50} h={42} t={a} tone={i === 2 ? 'gray' : 'blue'} size={19} />
        <T x={x + 64} y={75} size={18}>×</T>
        <Vec x={x + 78} y={48} v={v} pitch={52} />
        <T x={x + 134} y={34} color={MUTED}>{t}</T>
      </g>
    ))}
    {[255, 485].map((x) => <T key={x} x={x} y={76} size={22}>+</T>)}
    <T x={717} y={76} size={22}>=</T>
    <Vec x={739} y={48} v={['3', '2']} tone="blue" pitch={56} />
    <T x={799} y={34} color={DEEP_BLUE}>dựng lại</T>
    <Note y={150}>{ILLUSTRATIVE}</Note>
  </Fig>
);

export const SaeFig = () => {
  const on = [4, 11, 19];
  return (
    <Fig h={272} label="768 số đi qua Encoder thành 24 576 số, phần lớn bằng 0, rồi Decoder dựng lại 768 số">
      <Box x={10} y={76} w={112} h={92} t="768" sub="số" tone="gray" size={19} />
      <Arrow pts={[[128, 122], [172, 122]]} />
      <Box x={180} y={96} w={136} h={52} t="Encoder" tone="sky" size={18} />
      <Arrow pts={[[322, 122], [366, 122]]} />
      {Array.from({ length: 24 }, (_, i) => <rect key={i} x={378} y={10 + i * 9.4} width={144} height={6.6} rx={3} fill={on.includes(i) ? DEEP_BLUE : '#E2E8F0'} />)}
      <T x={450} y={262} size={16} weight={800} color={DEEP_BLUE}>24 576 số, phần lớn bằng 0</T>
      <Arrow pts={[[534, 122], [578, 122]]} />
      <Box x={586} y={96} w={136} h={52} t="Decoder" tone="sky" size={18} />
      <Arrow pts={[[728, 122], [772, 122]]} />
      <Box x={780} y={76} w={112} h={92} t="768" sub="số dựng lại" tone="gray" size={19} />
      <Arrow pts={[[560, 50], [528, 50]]} color="#94A3B8" width={1.8} />
      <T x={568} y={55} anchor="start" color={MUTED}>mỗi số gọi là một latent</T>
    </Fig>
  );
};

const ErrorFig = () => {
  const o = [210, 96] as const;
  const u = 118;
  return (
    <Fig h={262} label="Vector thật 0, −1 là biển cộng mã HTML. SAE dựng lại thành −0.5, −0.5. Phần lệch 0.5, −0.5 là error term">
      <Axes o={o} u={76} />
      <T x={o[0] + 84} y={o[1] + 6} anchor="start" size={16} color={MUTED}>biển</T>
      <T x={o[0] + 10} y={26} anchor="start" size={16} color={MUTED}>món ăn</T>
      <T x={o[0] - 90} y={o[1] + 84} anchor="end" size={16} color={MUTED}>mã HTML</T>
      <circle cx={o[0]} cy={o[1] + u} r={9} fill={DEEP_BLUE} />
      <T x={o[0] + 16} y={o[1] + u + 18} anchor="start" size={16} weight={800} color={DEEP_BLUE}>vector thật (0, −1)</T>
      <circle cx={o[0] - u / 2} cy={o[1] + u / 2} r={9} fill="#64748B" />
      <Arrow pts={[[o[0] - u / 2 + 8, o[1] + u / 2 + 8], [o[0] - 8, o[1] + u - 8]]} color={TONES.orange.stroke} width={4} />
      <T x={o[0] - 16} y={o[1] + u / 2 + 6} anchor="start" size={16} weight={800} color={TONES.orange.text}>error term (0.5, −0.5)</T>
      <Grid x={620} y={52} rows={3} cols={2} cw={100} ch={42} gap={7} size={18} rowLabels={['biển', 'món ăn', 'mã HTML']} colLabels={['đáng ra', 'SAE cho']} cell={(i, j) => {
        const v = [['1', '0'], ['0', '0'], ['1', '0.5']][i][j];
        const bad = j === 1 && i !== 1;
        return { t: v, fill: bad ? TONES.orange.fill : '#F1F5F9', color: bad ? TONES.orange.text : DARK_INK };
      }} />
      <T x={723} y={222} size={15} color={MUTED}>dựng lại 0.5 × (−1, −1) = (−0.5, −0.5)</T>
      <Note y={256}>{ILLUSTRATIVE}</Note>
    </Fig>
  );
};

const WindowFig = () => (
  <Fig h={210} label="Hai latent mạnh nhất ở chữ Window. Số 17535 mạnh 35.3, đẩy các chữ về ô kính. Số 7899 mạnh 12.6, đẩy các phần cuối của họ người">
    {([['#17535', 35.3, 'đẩy pane, glass, sill', 'ô kính, kính, bệ cửa'], ['#7899', 12.6, 'đẩy baugh, hart, hoff', 'phần cuối của nhiều họ người']] as const).map(([t, v, a, b], i) => {
      const y = 12 + i * 70;
      return (
        <g key={t}>
          <T x={110} y={y + 28} anchor="end" size={17} weight={800}>{t}</T>
          <rect x={124} y={y} width={v * 9.6} height={42} rx={9} fill={DEEP_BLUE} opacity={0.75} />
          <T x={134 + v * 9.6} y={y + 28} anchor="start" size={18} weight={800} color={DEEP_BLUE}>{v}</T>
          <T x={620} y={y + 18} anchor="start" size={17}>{a}</T>
          <T x={620} y={y + 40} anchor="start" size={15} weight={500} color={MUTED}>{b}</T>
        </g>
      );
    })}
    <rect x={124} y={152} width={78} height={30} rx={9} fill="#E2E8F0" />
    <T x={214} y={172} anchor="start" color={MUTED}>57 latent khác, mỗi cái dưới 8.1</T>
    <Note y={204}>GPT-2 small, ngay trước lớp 7</Note>
  </Fig>
);

export const SAE_SLIDES = {
  'sa-unknown': slide(<>Ở lab trước ta biết sẵn năm feature. Với GPT-2 ta chỉ có các vector 768 số, <B>không biết</B> có những hướng nào và hướng nào đang bật.</>, <UnknownFig />),
  'sa-split': slide(<>Giả sử ta có danh sách ba hướng. Vector (3, 2) là <B>3 phần "biển" cộng 2 phần "món ăn"</B>, còn "mã HTML" bằng 0.</>, <SplitFig />),
  'sa-decoder': slide(<>Biết mỗi hướng mạnh bao nhiêu thì dựng lại vector bằng phép cộng. Phần làm việc này gọi là <B>Decoder</B>, và các hướng nằm trong trọng số của nó.</>, <DecodeFig />),
  'sa-encoder': slide(<>Chiều ngược lại khó hơn, vì phải đoán hướng nào đang bật. <B>Encoder</B> tính một điểm cho mỗi hướng rồi đưa mọi điểm âm về 0.</>, (
    <div>
      <Table size={17} head={['Hướng', 'Cách tính', 'Vector (3, 2)', 'Vector (−2, −2)']} rows={[
        ['biển', <>x<sub>1</sub></>, <Hot key="a">3</Hot>, '−2 → 0'],
        ['món ăn', <>x<sub>2</sub></>, <Hot key="b">2</Hot>, '−2 → 0'],
        ['mã HTML', <>−½x<sub>1</sub> − ½x<sub>2</sub></>, '−2.5 → 0', <Hot key="c">2</Hot>],
      ]} />
      <TableNote>{ILLUSTRATIVE}</TableNote>
    </div>
  )),
  'sa-name': slide(<>Encoder rồi Decoder ghép lại thành <B>Sparse Autoencoder</B>, viết tắt SAE. Bộ dùng trong khóa này có 24 576 hướng, và mỗi lần chỉ vài chục hướng bật.</>, <SaeFig />),
  'sa-error': slide(<>Một trang web tả bãi biển là "biển" cộng "mã HTML", tức (0, −1). SAE dựng lại thành (−0.5, −0.5), phần lệch gọi là <B>error term</B>.</>, <ErrorFig />),
  'sa-train': slide(<>SAE tự tìm các hướng bằng cách giảm hai thứ cùng lúc, là phần lệch và <B>tổng độ mạnh</B> của các latent. Hệ số λ quyết định bên nào quan trọng hơn.</>, (
    <div className="space-y-6">
      <Formula tex="L = \lVert x - \hat{x} \rVert^2 + \lambda \sum_i a_i" />
      <Table size={17} head={['λ', 'Điều xảy ra']} rows={[['bằng 0', 'dựng lại tốt, nhưng rất nhiều latent bật và khó đọc'], ['quá lớn', 'rất ít latent bật, dựng lại kém']]} />
    </div>
  )),
  'sa-window': slide(<>Đưa chữ "Window" đầu tiên qua SAE thì chỉ <B>59</B> trong 24 576 latent bật. Hai latent mạnh nhất cho thấy cả nghĩa cửa sổ lẫn nghĩa họ tên.</>, <WindowFig />),
  'sa-readable': slide(<>Bricken và cộng sự (2023) chấm mức dễ hiểu của feature SAE và của neuron, trên một mô hình một lớp. Neuron ở giữa bảng được <B>0 điểm</B>, feature được 12.</>, (
    <Fig h={156} label="Điểm giữa bảng của neuron là 0, của feature SAE là 12, tối đa 14">
      <Bars x={110} y={8} labelW={170} w={470} h={34} gap={12} full={14} best={1} tone="gray" bestTone="blue" fmt={(v) => String(v)} items={[['Neuron', 0], ['Feature của SAE', 12]]} />
      <Note y={120}>Trung vị, tối đa 14 điểm, 162 feature và neuron. Người chấm là một tác giả,</Note>
      <Note y={140}>không biết mình đang chấm loại nào</Note>
    </Fig>
  )),
  'sa-sources': slide(<>Các số về "Window" được <B>đo ở lab 5.6</B>, dùng bộ SAE do Bloom train sẵn.</>, (
    <Sources items={[
      ['Bricken và cộng sự, 2023', 'Towards Monosemanticity'],
      ['Cunningham và cộng sự, 2023', 'Sparse Autoencoders Find Highly Interpretable Features in Language Models'],
      ['Bloom, 2024', 'Bộ SAE cho mọi lớp của GPT-2 small'],
    ]} />
  )),
};

// ── 5.5 Đánh giá Sparse Autoencoder ──

const ErrorTermFig = () => (
  <Fig h={176} label="Vector thật dài 97.3 bằng bản dựng lại dài 81.9 cộng error term dài 32.1. Bản dựng lại gồm 59 latent đọc được, error term chưa đọc được">
    {([['vector thật', 'dài 97.3', 10, 'gray', false], ['bản dựng lại', 'dài 81.9', 330, 'blue', false], ['error term', 'dài 32.1', 650, 'orange', true]] as const).map(([t, sub, x, tone, dash]) => <Box key={t} x={x} y={20} w={240} h={72} t={t} sub={sub} tone={tone} size={18} dash={dash} />)}
    <T x={290} y={65} size={26}>=</T>
    <T x={610} y={65} size={26}>+</T>
    <T x={450} y={118} size={16} color={DEEP_BLUE}>59 latent, đọc được</T>
    <T x={770} y={118} size={16} color={TONES.orange.text}>chưa đọc được</T>
    <Note y={164}>Đo ở chữ "Window" đầu tiên. Độ dài của vector không cộng thẳng được như số</Note>
  </Fig>
);

const TradeFig = () => {
  const px = (l0: number) => 130 + ((Math.log10(l0) - 1) / 1.6) * 640;
  const py = (v: number) => 210 - ((v - 65) / 35) * 184;
  const pts = [[10.8, 69], [25.1, 83], [50.3, 89.5], [97.3, 92.5], [329.7, 96.6]] as const;
  return (
    <Fig h={290} label="Số latent bật mỗi token càng ít thì mô hình giữ lại càng ít khả năng. 10.8 latent giữ 69.0%, 329.7 latent giữ 96.6%">
      <path d="M 130 14 V 210 H 790" fill="none" stroke="#94A3B8" strokeWidth={1.8} />
      {[70, 80, 90, 100].map((v) => <T key={v} x={120} y={py(v) + 5} anchor="end" size={14} weight={600} color={MUTED}>{`${v}%`}</T>)}
      {[10, 30, 100, 300].map((v) => <T key={v} x={px(v)} y={230} size={14} weight={600} color={MUTED}>{v}</T>)}
      <T x={142} y={22} anchor="start" size={14} weight={600} color={MUTED}>phần khả năng giữ lại</T>
      <T x={790} y={252} anchor="end" size={14} weight={600} color={MUTED}>số latent bật mỗi token</T>
      <path d={pts.map(([a, b], i) => `${i ? 'L' : 'M'} ${px(a)} ${py(b)}`).join(' ')} fill="none" stroke={DEEP_BLUE} strokeWidth={3.4} />
      {pts.map(([a, b]) => (
        <g key={a}>
          <circle cx={px(a)} cy={py(b)} r={6} fill={DEEP_BLUE} />
          <T x={px(a) + 12} y={py(b) + (b < 70 ? 6 : 24)} anchor="start" size={16} weight={800} color={DEEP_BLUE}>{`${b.toFixed(1)}%`}</T>
        </g>
      ))}
      <Note y={282}>SAE thường (ReLU và phạt) cho Gemma-7B, số của Rajamanoharan và cộng sự, 2024a. 0% là xóa hẳn chỗ đó</Note>
    </Fig>
  );
};

const ShrinkFig = () => {
  const px = (a: number) => 170 + a * 140;
  const py = (v: number) => 214 - (v / 9) * 184;
  return (
    <Fig h={286} label="Đường phần lệch thấp nhất ở 3, đường có thêm phần phạt thấp nhất ở 2.5">
      <Plot x={170} y={30} w={560} h={184} xs={[0, 4]} ys={[0, 9]} yLabel="loss" curves={[{ f: (a) => (3 - a) ** 2, color: '#94A3B8' }, { f: (a) => (3 - a) ** 2 + a, color: TONES.orange.stroke, width: 3.6 }]} />
      <path d={`M ${px(3)} ${py(0)} V 34 M ${px(2.5)} ${py(2.75)} V ${py(0)}`} stroke="#CBD5E1" strokeWidth={2} strokeDasharray="6 5" />
      <circle cx={px(3)} cy={py(0)} r={7} fill="#64748B" />
      <circle cx={px(2.5)} cy={py(2.75)} r={7} fill={TONES.orange.stroke} />
      <T x={px(3)} y={26} size={16} color={MUTED}>độ mạnh thật</T>
      {[0, 1, 2, 4].map((v) => <T key={v} x={px(v)} y={236} size={14} weight={600} color={MUTED}>{v}</T>)}
      <T x={px(3)} y={236} size={17} weight={800}>3</T>
      <T x={px(2.5)} y={236} size={17} weight={800} color={TONES.orange.text}>2.5</T>
      <T x={px(1.02)} y={py(2.1)} anchor="end" size={15} color={MUTED}>chỉ phần lệch</T>
      <T x={px(1.02)} y={py(5.8)} anchor="start" size={15} color={TONES.orange.text}>thêm phần phạt, λ = 1</T>
      <T x={730} y={258} anchor="end" size={14} weight={600} color={MUTED}>độ mạnh mà SAE báo</T>
      <Note y={280}>{ILLUSTRATIVE}</Note>
    </Fig>
  );
};

const RULES: ReadonlyArray<readonly [string, readonly string[], ToneName, string]> = [
  ['Điểm từ Encoder', ['3.0', '0.4', '2.1', '−1.0'], 'gray', ''],
  ['ReLU và phạt', ['2.5', '0', '1.6', '0'], 'orange', 'bị kéo nhỏ'],
  ['TopK, k = 2', ['3.0', '0', '2.1', '0'], 'blue', 'giữ hai số lớn nhất'],
  ['JumpReLU, ngưỡng 0.5', ['3.0', '0', '2.1', '0'], 'blue', 'giữ số vượt ngưỡng'],
];

const RulesFig = () => (
  <Fig h={250} label="Từ điểm 3.0, 0.4, 2.1, −1.0, ReLU với phần phạt cho 2.5, 0, 1.6, 0, còn TopK và JumpReLU cho 3.0, 0, 2.1, 0">
    <Grid x={220} y={8} rows={4} cols={4} cw={100} ch={44} gap={7} size={18} rowLabels={RULES.map(([t]) => t)} cell={(i, j) => {
      const [, v, tone] = RULES[i];
      const on = i > 0 && v[j] !== '0';
      return { t: v[j], fill: on ? TONES[tone].fill : '#F1F5F9', color: on ? TONES[tone].text : i ? '#94A3B8' : DARK_INK };
    }} />
    {RULES.map(([t, , tone, note], i) => <T key={t} x={660} y={36 + i * 51} anchor="start" size={16} color={TONES[tone].text}>{note}</T>)}
    <Note y={242}>{ILLUSTRATIVE}, phần phạt trừ 0.5 như trang trước</Note>
  </Fig>
);

const AbsorbFig = () => (
  <Fig h={190} label="Với các từ bắt đầu bằng S khác, latent bắt đầu bằng S bật. Với từ short, latent này không bật, chỉ latent của từ short bật">
    <Grid x={330} y={34} rows={2} cols={2} cw={200} ch={52} gap={8} size={17} rowLabels={['latent "bắt đầu bằng S"', 'latent "short"']} colLabels={['nhiều từ bắt đầu bằng S', 'từ "short"']} cell={(i, j) => {
      const on = i === j;
      const bad = i === 0 && j === 1;
      return { t: on ? 'bật' : 'không bật', fill: on ? TONES.blue.fill : bad ? TONES.orange.fill : '#F8FAFC', color: on ? DEEP_BLUE : bad ? TONES.orange.text : '#94A3B8', ring: bad ? TONES.orange.stroke : undefined };
    }} />
    <Note y={178}>Chanin và cộng sự, 2024, một SAE của Gemma. Họ gặp chuyện này ở mọi SAE đã thử</Note>
  </Fig>
);

export const SAE_CHECK_SLIDES = {
  'se-forgets': slide(<>Thay vector ở lớp 7 bằng bản SAE dựng lại rồi cho GPT-2 chạy tiếp. Xác suất của "Window" rơi từ 48.5% xuống <B>0.4%</B>.</>, (
    <div>
      <Table size={16} head={['Tên', 'GPT-2', 'Qua SAE', 'Lệch ngẫu nhiên, 5 lần']} rows={[
        ['Oliver Window', '48.5%', <Hot key="a" tone="orange">0.4%</Hot>, '6% đến 56%'],
        ['Emma Lake', '41.9%', <Hot key="b" tone="orange">9.1%</Hot>, '9% đến 31%'],
        ['David Bridge', '67.4%', <Hot key="c" tone="orange">26.2%</Hot>, '24% đến 70%'],
        ['Sarah Cloud', '66.8%', <Hot key="d" tone="orange">8.3%</Hot>, '31% đến 59%'],
      ]} />
      <TableNote>Cột cuối là đối chứng, cộng một độ lệch dài đúng bằng của SAE nhưng theo hướng ngẫu nhiên</TableNote>
    </div>
  )),
  'se-error': slide(<>Cộng error term trở lại thì câu trả lời về đúng như cũ. Vậy phần này có thứ quan trọng, nhưng <B>chưa ai đọc được</B> trong đó có gì.</>, <ErrorTermFig />),
  'se-tradeoff': slide(<>Tăng λ thì ít latent bật hơn, và mô hình cũng <B>giữ được ít khả năng</B> hơn. Vì vậy hai con số này luôn phải báo cùng nhau.</>, <TradeFig />),
  'se-shrink': slide(<>Độ mạnh thật là 3, nhưng loss lại nhỏ nhất ở 2.5, vì phần phạt kéo mọi số về 0. Hiện tượng này gọi là <B>shrinkage</B>.</>, <ShrinkFig />),
  'se-rules': slide(<>Có thể chọn latent nào bật mà <B>không kéo nhỏ</B> chúng. TopK giữ k số lớn nhất, JumpReLU giữ các số vượt ngưỡng, còn Gated dùng một phần riêng để bật tắt.</>, <RulesFig />),
  'se-rescale': slide(<>Sửa độ mạnh cho đúng là chưa đủ. Trên câu thử này, chỉnh lại độ mạnh <B>không đưa</B> xác suất của "priority" về như cũ.</>, (
    <div>
      <Table size={17} head={['Vector dùng ở lớp 7', 'Xác suất "priority"']} rows={[
        ['GPT-2 gốc', <Hot key="g">53.0%</Hot>],
        ['Bản SAE dựng lại', '39.8%'],
        ['Dựng lại, kéo dài cho bằng vector gốc', '44.3%'],
        ['Dựng lại, chỉnh từng latent cho khớp nhất', '35.0%'],
      ]} />
      <TableNote>Chỉ một câu, "Mitigating the risk of extinction from AI should be a global". Rajamanoharan và cộng sự (2024a) thử trên một mô hình một lớp và cũng thấy phần lớn lợi ích có vẻ đến từ hướng tốt hơn</TableNote>
    </div>
  )),
  'se-names': slide(<>Latent #17676 được máy đặt tên là "các vấn đề toàn cầu". Thử vài câu thì nó chủ yếu <B>nhận ra chữ "global"</B>, kể cả trong lập trình.</>, (
    <div>
      <Table size={16} head={['Câu', 'Nghĩa', 'Độ mạnh']} rows={[
        ['The global economy is slowing down', 'kinh tế toàn cầu', <Hot key="a">53.9</Hot>],
        ['declare it as a global variable', 'biến toàn cục', <Hot key="b">50.3</Hot>],
        ['the global minimum of the function', 'cực tiểu toàn cục', <Hot key="c">52.5</Hot>],
        ['Climate change is getting worse', 'biến đổi khí hậu', <Hot key="d" tone="orange">0</Hot>],
        ['people all over the world', 'khắp thế giới', <Hot key="e" tone="orange">0</Hot>],
      ]} />
      <TableNote>Tên lấy từ Neuronpedia, do gpt-3.5-turbo viết</TableNote>
    </div>
  )),
  'se-absorb': slide(<>Một SAE của Gemma có latent bật ở các từ bắt đầu bằng "S". Nhưng ở vài từ như "short" thì nó <B>không bật</B>, vì latent riêng của từ đó đã ôm luôn phần này.</>, <AbsorbFig />),
  'se-dead': slide(<>Nhiều latent <B>không bật lần nào</B> trong 10 triệu token. SAE lớn hơn thì dễ lãng phí hơn, trừ khi lúc train có cách giữ chúng sống.</>, (
    <Fig h={136} label="SAE 34 triệu latent của Claude 3 Sonnet có 65% latent chết. SAE TopK 16 triệu latent của GPT-4 có 7%">
      <Bars x={20} y={8} labelW={310} w={420} h={34} gap={12} full={1} best={[0, 1]} tone="orange" bestTone="orange" fmt={(v) => `${Math.round(v * 100)}%`} items={[['Claude 3 Sonnet, 34 triệu latent', 0.65], ['GPT-4, TopK, 16 triệu latent', 0.07]]} />
      <Note y={126}>Templeton và cộng sự, 2024. Gao và cộng sự, 2024</Note>
    </Fig>
  )),
  'se-bench': slide(<>SAEBench chấm hơn 200 SAE bằng tám thước đo. Loại Matryoshka <B>kém hơn một chút</B> ở thước đo quen dùng, nhưng tách các khái niệm khỏi nhau tốt hơn hẳn.</>, (
    <div>
      <Table size={17} head={['Thước đo', 'SAE Matryoshka']} rows={[['Độ thưa và phần khả năng giữ lại', 'kém hơn một chút'], ['Tách hai khái niệm khỏi nhau', <Hot key="m">tốt hơn rõ</Hot>]]} />
      <TableNote>Matryoshka train nhiều SAE lồng nhau, từ nhỏ tới lớn. Karvonen và cộng sự, 2025</TableNote>
    </div>
  )),
  'se-copies': slide(<>Cammarata (2026) hỏi SAE có tìm ra gì mới so với neuron không. Ở lớp cuối của một mô hình ảnh, <B>88%</B> hoạt động của SAE là bản gần giống từng neuron.</>, (
    <Fig h={156} label="88% hoạt động của SAE là bản gần giống neuron có sẵn, 12% còn lại rất yếu">
      <rect x={90} y={20} width={633.6} height={56} rx={10} fill={DEEP_BLUE} opacity={0.75} />
      <rect x={727} y={20} width={83} height={56} rx={10} fill="#CBD5E1" />
      <T x={406} y={55} size={19} weight={800} color="#FFFFFF">gần giống một neuron có sẵn, 88%</T>
      <T x={768} y={100} size={16} color={MUTED}>phần còn lại, yếu</T>
      <Note y={146}>Đây là kết quả trên mô hình ảnh ConvNeXt, chưa phải trên mô hình ngôn ngữ</Note>
    </Fig>
  )),
  'se-sources': slide(<>Các số về GPT-2 được đo bằng code trong khóa học, <B>phần lớn ở lab sau</B>.</>, (
    <Sources items={[
      ['Gao và cộng sự, 2024', 'Scaling and evaluating sparse autoencoders'],
      ['Rajamanoharan và cộng sự, 2024a, 2024b', 'Gated Sparse Autoencoders. JumpReLU Sparse Autoencoders'],
      ['Chanin và cộng sự, 2024', 'A is for Absorption'],
      ['Templeton và cộng sự, 2024', 'Scaling Monosemanticity'],
      ['Karvonen và cộng sự, 2025', 'SAEBench'],
      ['Cammarata, 2026', 'Neural Networks Are Already Clean'],
    ]} />
  )),
};
