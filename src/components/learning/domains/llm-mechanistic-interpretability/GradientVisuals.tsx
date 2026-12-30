// Lesson 4.11: estimating a patch from a gradient, and where the estimate breaks.
// Measured on the 32 sentences of lab 4.9; lab 4.12 repeats the comparison on 8 sentences.
import { Arrow, B, Bars, Box, DEEP_BLUE, Fig, Formula, MUTED, slide, Sources, T, Table, TONES } from '../deep-learning/transformer/kit';
import { ATTRIBUTION } from './causalData';
import { IOI, JOHN2, SUBJECT } from './IoiVisuals';
import { Dots, Hot, LayerLines, Note, TableNote } from './shared';

/** The two sentences, and the copy from the original into the swapped one. `whole` copies the vector of the repeated name. */
const TwoPrompts = ({ whole }: { whole?: boolean }) => (
  <g>
    {([['Câu gốc', 'John', 0], ['Câu đảo vai', 'Mary', 62]] as const).map(([t, giver, y], i) => (
      <g key={t}>
        <T x={136} y={y + 23} anchor="end" size={15}>{t}</T>
        <IOI.SentenceRow y={y} tones={{ [JOHN2]: i ? 'orange' : 'green' }} swap={{ [JOHN2]: giver }} fade />
      </g>
    ))}
    <Arrow pts={[[whole ? IOI.tokenX(JOHN2) : 790, 36], [whole ? IOI.tokenX(JOHN2) : 790, 60]]} color={DEEP_BLUE} width={3.4} />
    <T x={whole ? IOI.tokenX(JOHN2) + 14 : 806} y={53} anchor="start" size={14} weight={800} color={DEEP_BLUE}>{whole ? 'chép cả vector' : 'chép 8.10'}</T>
    {!whole && <T x={806} y={72} anchor="start" size={14} weight={500} color={MUTED}>ở mọi token</T>}
  </g>
);

const STRAIGHT = [0, 0.026, 0.051, 0.077, 0.102, 0.128, 0.153, 0.179, 0.204, 0.23, 0.256];
/** Recovery on the way from the swapped to the original vector of the repeated name, in steps of a tenth. */
const JUMP = [0, 0, 0.01, 0.05, 0.15, 0.43, 0.79, 0.92, 0.97, 0.99, 1];

type WalkProps = { x?: number; y?: number; w?: number; h?: number; top: number; at?: readonly number[]; v?: readonly number[]; guess?: number; ask?: boolean; bent?: boolean; small?: boolean };

/** The anchor of the lesson: recovery while one place moves from the swapped sentence to the original one.
 *  `at` lists the steps already measured; `guess` is where the straight line from the first step ends. */
const Walk = ({ x = 180, y = 126, w = 520, h = 154, top, at = [], v = STRAIGHT, guess, ask, bent, small }: WalkProps) => {
  const px = (i: number) => x + (i / 10) * w;
  const py = (r: number) => y + h - (r / top) * h;
  /** Two ways to leave the straight line after the first step, drawn up to step `end`. */
  const d = (f: (t: number) => number, end: number) => Array.from({ length: 21 }, (_, i) => `${i ? 'L' : 'M'} ${px(1 + (i / 20) * (end - 1))} ${py(f(0.1 + (i / 20) * (end - 1) * 0.1))}`).join(' ');
  return (
    <g>
      <path d={`M ${x} ${y - 8} V ${y + h} H ${x + w + 14}`} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
      {[0, top].map((t) => <T key={t} x={x - 10} y={py(t) + 5} anchor="end" size={14} weight={600} color={MUTED}>{t}</T>)}
      {!small && Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${px(i)} ${y + h} v 6`} stroke="#94A3B8" strokeWidth={1.4} />)}
      {!small && <T x={x} y={y + h + 24} size={14} weight={600} color={TONES.orange.text}>0%, câu đảo vai</T>}
      {!small && <T x={x + w} y={y + h + 24} size={14} weight={600} color={TONES.green.text}>100%, câu gốc</T>}
      {bent && <path d={d((t) => 0.26 * t + 0.35 * (t - 0.1) ** 2, 6.8)} fill="none" stroke="#CBD5E1" strokeWidth={3} />}
      {bent && <path d={d((t) => 0.026 + 0.085 * (1 - Math.exp(-3.06 * (t - 0.1))), 10)} fill="none" stroke="#CBD5E1" strokeWidth={3} />}
      {guess !== undefined && <path d={`M ${px(0)} ${py(0)} L ${px(10)} ${py(guess)}`} stroke={TONES.orange.stroke} strokeWidth={3.4} strokeDasharray="8 6" />}
      {at.length > 2 && <path d={at.map((i, k) => `${k ? 'L' : 'M'} ${px(i)} ${py(v[i])}`).join(' ')} fill="none" stroke={DEEP_BLUE} strokeWidth={small ? 2.6 : 3.4} strokeLinejoin="round" />}
      {at.map((i) => <circle key={i} cx={px(i)} cy={py(v[i])} r={small ? 3 : at.length > 2 ? 5 : 7} fill={DEEP_BLUE} />)}
      {ask && <Box x={px(10) + 16} y={py(top * 0.86) - 18} w={60} h={36} t="??" dash size={18} />}
    </g>
  );
};

const GuessBoxesFig = () => (
  <Fig h={150} label="Chép một chỗ, bỏ bước chạy lại GPT-2, mà vẫn biết kết quả đổi bao nhiêu">
    <Box x={30} y={20} w={220} h={64} t="Chép một chỗ" tone="gray" size={17} />
    <Arrow pts={[[258, 52], [322, 52]]} width={3} />
    <Box x={330} y={20} w={240} h={64} t="Chạy lại GPT-2" tone="red" size={17} />
    <path d="M 350 76 L 550 28" stroke={TONES.red.stroke} strokeWidth={3} opacity={0.6} />
    <Arrow pts={[[578, 52], [642, 52]]} width={3} />
    <Box x={650} y={20} w={220} h={64} t="??" sub="kết quả đổi bao nhiêu" dash size={18} />
    <Note y={134}>32 000 đường, mỗi đường một lần chạy</Note>
  </Fig>
);

const RealFig = () => {
  const px = (r: number) => 220 + r * 460;
  return (
    <Fig h={226} label="Chép output của head 8.10 từ câu gốc sang câu đảo vai. Mức khôi phục 0.26, với 0 là câu đảo vai có hiệu logit −2.85 và 1 là câu gốc có hiệu logit 2.66">
      <TwoPrompts />
      <path d={`M ${px(0)} 150 H ${px(1)}`} stroke="#CBD5E1" strokeWidth={6} />
      <path d={`M ${px(0)} 150 H ${px(0.26)}`} stroke={DEEP_BLUE} strokeWidth={6} />
      {([[0, '0, câu đảo vai', 'hiệu logit −2.85', 'orange'], [1, '1, câu gốc', 'hiệu logit 2.66', 'green']] as const).map(([v, t, sub, tone]) => (
        <g key={v}>
          <circle cx={px(v)} cy={150} r={8} fill={TONES[tone].stroke} />
          <T x={px(v)} y={178} size={15} color={TONES[tone].text}>{t}</T>
          <T x={px(v)} y={197} size={14} weight={500} color={MUTED}>{sub}</T>
        </g>
      ))}
      <circle cx={px(0.26)} cy={150} r={9} fill={DEEP_BLUE} />
      <T x={px(0.26)} y={132} size={19} weight={800} color={DEEP_BLUE}>0.26</T>
      <Note y={222}>Chiều chép này giống bài 4.3, câu gốc là câu sạch. Head 8.10 là một S-Inhibition Head</Note>
    </Fig>
  );
};

const NudgeAllFig = () => (
  <Fig h={246} label="Nhích thử từng head thì cần 144 lần chạy. Khi train, một lần chạy ngược cho gradient của mọi trọng số">
    <T x={190} y={52} anchor="end" size={17}>Nhích thử</T>
    {Array.from({ length: 24 }, (_, i) => <Arrow key={i} pts={[[220 + i * 17, 20], [220 + i * 17, 66]]} width={2} />)}
    <T x={646} y={52} size={20}>…</T>
    <T x={680} y={52} anchor="start" size={17} weight={800} color={TONES.orange.text}>144 lần chạy</T>
    <path d="M 40 98 H 860" stroke="#E2E8F0" strokeWidth={2} />
    <T x={190} y={160} anchor="end" size={17}>Gradient</T>
    <T x={190} y={182} anchor="end" size={14} weight={500} color={MUTED}>khi train</T>
    <Box x={556} y={128} w={90} h={50} t="loss" tone="gray" size={17} />
    <path d="M 601 180 V 208 H 236" fill="none" stroke={DEEP_BLUE} strokeWidth={4} />
    {Array.from({ length: 5 }, (_, i) => (
      <g key={i}>
        <Box x={216 + i * 64} y={134} w={52} h={38} t={['w₁', 'w₂', 'w₃', '…', 'wₙ'][i]} tone={i === 3 ? 'plain' : 'green'} size={15} />
        {i !== 3 && <Arrow pts={[[242 + i * 64, 208], [242 + i * 64, 176]]} color={DEEP_BLUE} width={3} />}
      </g>
    ))}
    <T x={680} y={160} anchor="start" size={17} weight={800} color={DEEP_BLUE}>một lần chạy ngược</T>
    <T x={680} y={182} anchor="start" size={14} weight={500} color={MUTED}>mọi trọng số cùng có</T>
    <Note y={240}>Mỗi mũi tên xám là một lần chạy GPT-2</Note>
  </Fig>
);

const OnceFig = () => (
  <Fig h={252} label="Chạy xuôi câu đảo vai một lần, rồi chạy ngược một lần từ hiệu logit. Output của cả 144 head, trong đó có 8.10, đều nhận gradient">
    <Arrow pts={[[60, 66], [720, 66]]} width={5} />
    <T x={60} y={44} anchor="start" size={16}>chạy xuôi câu đảo vai</T>
    <Box x={728} y={40} w={150} h={52} t="hiệu logit" tone="gray" size={17} />
    {['0.0', '0.1', '…', '8.10', '…', '11.11'].map((t, i) => (
      <g key={i}>
        <Box x={96 + i * 100} y={106} w={84} h={42} t={t} tone={t === '…' ? 'plain' : t === '8.10' ? 'blue' : 'green'} size={15} />
        {t !== '…' && <Arrow pts={[[138 + i * 100, 190], [138 + i * 100, 154]]} color={DEEP_BLUE} width={3} />}
      </g>
    ))}
    <path d="M 803 98 V 194 H 80" fill="none" stroke={DEEP_BLUE} strokeWidth={5} />
    <T x={60} y={222} anchor="start" size={16} weight={800} color={DEEP_BLUE}>chạy ngược một lần, mỗi head nhận gradient của nó</T>
    <Note y={246}>Câu gốc cũng chạy xuôi một lần, để lưu vector của nó</Note>
  </Fig>
);

/** Three of the 64 numbers of head 8.10 at the last token of the Mary and John sentence. */
const ProductTable = () => (
  <div>
    <Table size={16} head={['Output của 8.10', 'số thứ 41', 'số thứ 35', 'số thứ 49', '…', 'cộng 64 tích']} rows={[
      ['Chênh, câu gốc trừ câu đảo vai', '−1.31', '−0.77', '−0.81', '…', ''],
      ['Gradient', '−0.075', '−0.101', '−0.080', '…', ''],
      ['Tích', <Hot key="a">0.10</Hot>, <Hot key="b">0.08</Hot>, <Hot key="c">0.06</Hot>, '…', <Hot key="d">0.99</Hot>],
    ]} />
    <TableNote>Đo ở token cuối của riêng câu "Mary" và "John". Hiệu logit của câu gốc và câu đảo vai cách nhau 3.80, lấy 0.99 chia 3.80 được 0.26, còn chép thật được 0.29</TableNote>
  </div>
);

const AgreeFig = ({ ask }: { ask?: boolean }) => {
  const px = (v: number) => 250 + (v + 0.4) * 560;
  const py = (v: number) => 270 - (v + 0.4) * 340;
  return (
    <Fig h={330} label={ask ? 'Trục ngang là mức khôi phục đo thật, trục dọc là ước lượng. Mới có chấm của 8.10, nằm trên đường chéo' : 'Mỗi chấm là một head, trục ngang là mức khôi phục đo thật, trục dọc là ước lượng. Các chấm nằm sát đường chéo'}>
      <path d={`M 250 16 V 270 H ${px(0.32)}`} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
      <path d={`M ${px(-0.4)} ${py(-0.4)} L ${px(0.32)} ${py(0.32)}`} stroke="#94A3B8" strokeWidth={1.8} strokeDasharray="6 5" />
      {[-0.4, 0, 0.3].map((v) => <T key={v} x={px(v)} y={290} size={14} weight={600} color={MUTED}>{String(v).replace('-', '−')}</T>)}
      {[0, 0.3].map((v) => <T key={v} x={240} y={py(v) + 5} anchor="end" size={14} weight={600} color={MUTED}>{v}</T>)}
      <T x={px(0.32) + 10} y={274} anchor="start" size={14} weight={600} color={MUTED}>đo thật</T>
      <T x={262} y={20} anchor="start" size={14} weight={600} color={MUTED}>ước lượng</T>
      <Dots data={ask ? ATTRIBUTION.filter(([h]) => h === '8.10') : ATTRIBUTION} px={px} py={py} named={{ '10.7': ['blue', 12, 14], '8.10': ['blue', 12, 12], '5.5': ['blue', 12, 14], '9.9': ['blue', -12, 0] }} />
      {ask && <T x={360} y={96} size={15} weight={700} color={TONES.orange.text}>đoán quá cao</T>}
      {ask && <T x={560} y={222} size={15} weight={700} color={TONES.orange.text}>đoán quá thấp</T>}
      {ask && <Box x={420} y={130} w={62} h={38} t="??" dash size={18} />}
      <Note y={322}>{ask ? 'Mức khôi phục, 32 câu IOI. Còn 143 head chưa đặt vào hình' : 'Mức khôi phục, 32 câu IOI. Head 5.5 đoán 0.20, đo thật 0.25'}</Note>
    </Fig>
  );
};

/** Agreement with the circuits found by hand, area under the ROC curve; ACDC is the KL divergence version, its better one. */
const SyedFig = () => (
  <Fig h={262} label="Độ khớp với circuit tìm bằng tay. IOI, ước lượng 0.904 và ACDC 0.868. Chọn năm, 0.896 và 0.849. Viết mô tả hàm, 0.976 và 0.982">
    {([['IOI', 0.904, 0.868], ['Chọn năm', 0.896, 0.849], ['Mô tả hàm', 0.976, 0.982]] as const).map(([t, eap, acdc], i) => (
      <g key={t}>
        <T x={190} y={42 + i * 72} anchor="end" size={17}>{t}</T>
        {([['Ước lượng', eap], ['ACDC', acdc]] as const).map(([m, v], k) => (
          <g key={m}>
            <T x={296} y={30 + i * 72 + k * 26} anchor="end" size={14} weight={k ? 500 : 800} color={k ? MUTED : DEEP_BLUE}>{m}</T>
            <rect x={308} y={16 + i * 72 + k * 26} width={v * 440} height={20} rx={5} fill={k ? '#B6C2D2' : DEEP_BLUE} />
            <T x={318 + v * 440} y={31 + i * 72 + k * 26} anchor="start" size={15} weight={k ? 500 : 800} color={k ? MUTED : DEEP_BLUE}>{v.toFixed(2)}</T>
          </g>
        ))}
      </g>
    ))}
    <Note y={234}>Độ khớp (AUC). 1 là mọi đường của circuit tìm bằng tay đều được xếp trên các đường khác</Note>
    <Note y={255}>Mô tả hàm là bài toán viết tiếp phần mô tả của một hàm Python. Syed và cộng sự, 2023</Note>
  </Fig>
);

const FailFig = () => (
  <Fig h={302} label='Chép cả vector ở tên nhắc lần hai. Đo thật ở các lớp đầu là 1.00, còn ước lượng bằng gradient chỉ quanh 0, cao nhất 0.41 ở lớp 6'>
    <LayerLines lo={-0.2} lines={[
      { t: 'đo thật', at: [2, 0.8], tone: 'blue', v: SUBJECT },
      { t: 'ước lượng', at: [2.4, 0.18], tone: 'orange', dash: '7 5', v: [-0.04, -0.03, 0.02, 0.05, 0.06, 0.23, 0.41, 0.34, 0.15, -0.13, -0.16, -0.09] },
    ]} />
    {([[1, '1.00', 'blue'], [-0.04, '−0.04', 'orange']] as const).map(([v, t, tone]) => (
      <g key={t}>
        <circle cx={110} cy={224 - ((v + 0.2) / 1.2) * 190} r={8} fill="none" stroke={TONES[tone].stroke} strokeWidth={3} />
        <T x={126} y={224 - ((v + 0.2) / 1.2) * 190 + (v > 0 ? -10 : 22)} anchor="start" size={16} weight={800} color={TONES[tone].text}>{t}</T>
      </g>
    ))}
    <Note y={296}>Trục đứng là mức khôi phục, 32 câu IOI</Note>
  </Fig>
);

const JumpFig = () => (
  <Fig h={300} label="Đi dần từ Mary tới John ở tên nhắc lần hai. 20% đầu gần như chưa đổi gì, quãng giữa mới nhảy vọt lên gần 1. Đường đoán nằm ngang. Bên phải là head 8.10, đường thẳng">
    <Walk x={90} y={40} w={440} h={190} top={1} v={JUMP} at={JUMP.map((_, i) => i)} guess={-0.03} />
    <T x={310} y={22} size={15}>tên nhắc lần hai, trước lớp 0</T>
    <T x={470} y={78} size={15} weight={800} color={DEEP_BLUE}>đo thật</T>
    <T x={470} y={216} size={15} weight={800} color={TONES.orange.text}>ước lượng</T>
    <Walk x={660} y={80} w={200} h={110} top={0.3} at={STRAIGHT.map((_, i) => i)} guess={0.256} small />
    <T x={760} y={22} size={15}>output của 8.10, lúc nãy</T>
    <T x={760} y={42} size={14} weight={500} color={MUTED}>đi thẳng nên đoán trúng</T>
    <path d="M 592 14 V 250" stroke="#E2E8F0" strokeWidth={2} />
    <Note y={292}>Có lẽ vì vector pha một ít "John" vẫn gần "Mary" hơn, nên các head vẫn đọc là "Mary"</Note>
  </Fig>
);

/** One vector of 768 numbers as lab 4.12 stores it, 64 numbers per head. */
const HeadsVectorFig = () => (
  <Fig h={112} label="Vector 768 số trước c_proj chia thành 12 đoạn, mỗi đoạn 64 số của một head. Đoạn của 8.10 đang sáng">
    {Array.from({ length: 12 }, (_, h) => <Box key={h} x={42 + h * 68} y={20} w={64} h={42} rx={8} t={`8.${h}`} tone={h === 10 ? 'blue' : 'gray'} size={15} />)}
    <Note y={92}>768 số ở lớp 8, mỗi head giữ 64 số liền nhau</Note>
  </Fig>
);

export const ATTRIBUTION_SLIDES = {
  'gp-problem': slide(<>Cắt đủ 32 000 đường của GPT-2 small mất cỡ tám tiếng rưỡi, mà đây là mô hình nhỏ. Ta cần <B>đoán được kết quả</B> của một lần chép mà không phải chạy nó.</>, <GuessBoxesFig />),
  'gp-real': slide(<>Lấy một chỗ đã đo được. Chép output của head 8.10 từ câu gốc sang câu đảo vai thì mức khôi phục là <B>0.26</B>. Ta thử tìm lại số này bằng cách đoán.</>, <RealFig />),
  'gp-tenth': slide(<>Thay vì chép hẳn, ta chỉ nhích output của 8.10 <B>đi 10%</B> về phía câu gốc. Mức khôi phục tăng 0.026. Vậy đi hết đường thì được bao nhiêu?</>, (
    <Fig h={318} label="Đi 10% từ câu đảo vai về câu gốc thì mức khôi phục là 0.026. Đi hết 100% chưa biết">
      <TwoPrompts />
      <Walk top={0.3} at={[0, 1]} ask />
      <T x={246} y={244} size={16} weight={800} color={DEEP_BLUE}>0.026</T>
      <T x={194} y={131} anchor="start" size={14} weight={600} color={MUTED}>mức khôi phục</T>
    </Fig>
  )),
  'gp-line': slide(<>Nếu mỗi bước nhích đều đổi như nhau thì đi hết đường được gấp mười, tức là <B>0.26</B>. Nếu nửa sau đổi nhanh hoặc chậm hơn thì đoán vậy là sai.</>, (
    <Fig h={338} label="Đường thẳng kéo từ bước đầu tới 100% cho 0.26. Hai đường cong là khi mức khôi phục đổi không đều">
      <TwoPrompts />
      <Walk top={0.3} at={[0, 1]} guess={0.26} bent />
      <T x={714} y={153} anchor="start" size={18} weight={800} color={TONES.orange.text}>đoán 0.26</T>
      <T x={714} y={230} anchor="start" size={14} weight={600} color={MUTED}>nếu chậm dần</T>
      <T x={500} y={140} anchor="end" size={14} weight={600} color={MUTED}>nếu nhanh dần</T>
      <Note y={332}>Hai đường cong chỉ để minh họa</Note>
    </Fig>
  )),
  'gp-straight': slide(<>Đo đủ mười bước thì các chấm <B>nằm trên đường thẳng</B>, và chép hẳn cũng được 0.26. Ở chỗ này, nhích một chút là đủ biết kết quả.</>, (
    <Fig h={318} label="Mười một lần đo từ 0% tới 100% nằm trên đường thẳng, kết thúc ở 0.26">
      <TwoPrompts />
      <Walk top={0.3} at={STRAIGHT.map((_, i) => i)} guess={0.26} />
      <T x={714} y={153} anchor="start" size={18} weight={800} color={DEEP_BLUE}>đo được 0.26</T>
    </Fig>
  )),
  'gp-train': slide(<>Nhưng nhích thử vẫn tốn một lần chạy cho mỗi head. Lúc train có sẵn một thứ trả lời hộ, <B>gradient</B>, cho biết nhích từng trọng số một chút thì loss đổi bao nhiêu.</>, <NudgeAllFig />),
  'gp-once': slide(<>Ở đây ta chạy ngược từ hiệu logit và dừng ở output của từng head. Mỗi số ở đó nhận một gradient, tức là <B>nhích nó một chút</B> thì hiệu logit đổi bao nhiêu.</>, <OnceFig />),
  'gp-estimate': slide(<>Output của 8.10 có 64 số. Mỗi số chênh bao nhiêu giữa hai câu thì <B>nhân với gradient</B> của nó, rồi cộng lại. Cách ước lượng này gọi là attribution patching.</>, (
    <div className="space-y-4">
      <Formula tex="\text{ước lượng} = (\text{vector câu gốc} - \text{vector câu đảo vai}) \cdot \text{gradient}" />
      <ProductTable />
    </div>
  )),
  'gp-doubt': slide(<>Trung bình 32 câu thì 8.10 đoán trúng, nhưng một head có thể là may. Ta làm cả 144 head, mỗi head một chấm, đoán đúng thì chấm <B>nằm trên đường chéo</B>.</>, <AgreeFig ask />),
  'gp-agree': slide(<>Các chấm nằm <B>sát đường chéo</B>, head lệch nhất là 5.5 cũng chỉ sai 0.05. Mười head mạnh nhất theo hai cách trùng nhau cả mười.</>, <AgreeFig />),
  'gp-time': slide(<>Kết quả gần như nhau, nhưng thời gian thì khác hẳn. Chép thật cả 144 head mất hơn hai phút, còn ước lượng mất khoảng ba giây, tức là <B>nhanh hơn khoảng 40 lần</B>.</>, (
    <Fig h={168} label="Chép thật 144 head mất 136 giây, ước lượng mất 3.1 giây">
      <Bars x={60} y={12} labelW={250} w={430} h={42} gap={20} full={136} best={1} tone="gray" bestTone="blue" fmt={(v) => `${v} giây`} items={[['Chép thật 144 head', 136], ['Ước lượng một lần', 3.1]]} />
      <Note y={158}>32 câu, chạy trên CPU của một máy tính cá nhân</Note>
    </Fig>
  )),
  'gp-whole': slide(<>Giờ chép <B>cả vector</B> của tên nhắc lần hai, trước lớp 0. Lúc đó nó chỉ có token và vị trí, nên chép là đổi "Mary" thành "John", và mức khôi phục thật phải là 1.</>, (
    <Fig h={330} label="Chép cả vector của tên nhắc lần hai trước lớp 0. Đo thật là 1, ước lượng chưa biết">
      <TwoPrompts whole />
      <Walk top={1} at={[0, 10]} v={JUMP} />
      <T x={714} y={132} anchor="start" size={18} weight={800} color={DEEP_BLUE}>đo thật 1.00</T>
      <T x={714} y={206} anchor="start" size={16} weight={700} color={TONES.orange.text}>ước lượng</T>
      <Box x={800} y={182} w={60} h={36} t="??" dash size={18} />
      <Note y={324}>Trục đứng giờ cao tới 1, ở các trang trước chỉ tới 0.3</Note>
    </Fig>
  )),
  'gp-fail': slide(<>Ước lượng ra <B>−0.04</B>, như thể chép chỗ này chẳng đổi gì. Các lớp sau cũng đoán quá thấp, tới lớp 6 đo thật vẫn gần 1 mà ước lượng cao nhất chỉ 0.41.</>, <FailFig />),
  'gp-why': slide(<>Đi dần từ "Mary" tới "John" thì 20% đầu gần như chưa đổi gì, tới <B>quãng giữa</B> mới nhảy vọt. Gradient chỉ thấy đoạn đầu, nên đoán gần 0.</>, <JumpFig />),
  'gp-use': slide(<>Vì vậy người ta thường dùng hai bước. Ước lượng để <B>lọc nhanh</B> mọi chỗ, rồi chép thật ở những chỗ nổi bật để kiểm lại.</>, (
    <div>
      <Table size={17} head={['', 'Ước lượng', 'Chép thật']} rows={[
      ['Số lần chạy', 'hai lần xuôi, một lần ngược', 'mỗi chỗ một lần'],
      ['Độ tin cậy', 'có thể sai khi thay đổi lớn', 'đúng với cặp câu đang xét'],
      ['Dùng để', <Hot key="a">lọc 32 000 chỗ còn vài chục</Hot>, <Hot key="b">kiểm lại vài chục chỗ đó</Hot>],
    ]} />
      <TableNote>Chỗ bị ước lượng thấp, như tên nhắc lần hai ở lớp 0, thì bước lọc sẽ bỏ sót</TableNote>
    </div>
  )),
  'gp-syed': slide(<>Ước lượng dùng được cho cả 32 000 đường nối. Syed và cộng sự (2023) thử trên ba bài toán, và nó tìm lại circuit <B>tốt hơn hoặc ngang ACDC</B>.</>, <SyedFig />),
  'gp-sources': slide(<>Các phép so trên 144 head và trên cả vector do khóa học đo, và bạn sẽ <B>chạy lại ở lab 4.12</B>. Ý tưởng ban đầu là của nguồn thứ nhất.</>, (
    <Sources items={[
      ['Nanda, 2023', 'Attribution Patching, Activation Patching At Industrial Scale'],
      ['Syed và cộng sự, 2023', 'Attribution Patching Outperforms Automated Circuit Discovery'],
    ]} />
  )),
  'gp-heads-vector': slide(<>Mỗi head giữ 64 số liền nhau.</>, <HeadsVectorFig />),
};
