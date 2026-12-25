// Lesson 1.5.19: post-training and reasoning (AIO2026 section 3.4)
import { Arrow, B, Bars, Box, Chain, DEEP_BLUE, Down, Fig, MUTED, Plus, slide, Sources, T, Table, TONES } from './kit';
import { groupAdvantage, loraParams, weightGigabytes } from './researchNumbers';
import { millions, thousands } from './tokenization';
import { show } from './transformerNumbers';

const LORA = loraParams(4096, 16);

function BeforeAfter() {
  return (
    <Fig h={250} label="Trước post-training mô hình viết tiếp câu hỏi, sau đó mô hình trả lời">
      {[
        { x: 20, t: 'Sau pre-training', tone: 'red' as const, out: ['Transformer là gì?', 'Học sâu là gì?'], note: 'chỉ viết tiếp cho giống văn bản đã học' },
        { x: 470, t: 'Sau post-training', tone: 'green' as const, out: ['Attention là cách để mỗi từ', 'nhìn vào các từ khác.'], note: 'hiểu rằng người dùng đang hỏi' },
      ].map((p) => (
        <g key={p.t}>
          <T x={p.x + 205} y={24} size={17} weight={800} color={TONES[p.tone].text}>{p.t}</T>
          <Box x={p.x + 65} y={44} w={280} h={42} t="Attention là gì?" tone="blue" />
          <Down x={p.x + 205} y1={90} y2={120} />
          <rect x={p.x + 45} y={124} width="320" height="70" rx="14" fill={TONES[p.tone].fill} stroke={TONES[p.tone].stroke} strokeWidth="1.8" />
          {p.out.map((t, i) => <T key={t} x={p.x + 205} y={153 + i * 25} size={15.5} weight={700}>{t}</T>)}
          <T x={p.x + 205} y={226} size={14.5} weight={600} color={MUTED}>{p.note}</T>
        </g>
      ))}
    </Fig>
  );
}

function Lora() {
  return (
    <Fig h={330} label="LoRA giữ nguyên ma trận W và học thêm hai ma trận nhỏ A và B">
      <Box x={370} y={4} w={160} h={38} t="4096 số" tone="gray" />
      <Down x={330} y1={52} y2={84} />
      <Arrow pts={[[450, 46], [450, 52], [330, 52]]} head={false} />
      <Arrow pts={[[450, 52], [610, 52], [610, 84]]} />
      <rect x="230" y="88" width="200" height="150" rx="14" fill={TONES.gray.fill} stroke={TONES.gray.stroke} strokeWidth="1.8" />
      <T x={330} y={158} size={20} weight={800}>W</T>
      <T x={330} y={186} size={14.5} weight={600} color={MUTED}>đóng băng</T>
      <Box x={575} y={88} w={70} h={56} t="A" tone="orange" size={18} strong rx={10} />
      <Down x={610} y1={148} y2={178} />
      <T x={626} y={168} anchor="start" size={14.5} weight={700} color={TONES.orange.text}>16 số</T>
      <Box x={575} y={182} w={70} h={56} t="B" tone="orange" size={18} strong rx={10} />
      <T x={664} y={120} anchor="start" size={15} weight={600} color={TONES.orange.text}>chỉ học A và B</T>
      <Arrow pts={[[330, 242], [330, 270], [436, 270]]} />
      <Arrow pts={[[610, 242], [610, 270], [464, 270]]} />
      <Plus x={450} y={270} />
      <Down x={450} y1={284} y2={318} />
      <T x={130} y={150} size={16} weight={800}>{millions(LORA.full)}</T>
      <T x={130} y={174} size={14.5} weight={600} color={MUTED}>tham số</T>
      <T x={790} y={186} size={16} weight={800} color={TONES.orange.text}>{thousands(LORA.lora)}</T>
      <T x={790} y={210} size={14.5} weight={600} color={MUTED}>tham số</T>
    </Fig>
  );
}

const QLoRA = () => (
  <Fig h={196} label="Dung lượng của 65 tỉ trọng số ở 16, 8 và 4 bit so với một GPU 48 GB">
    <Bars x={20} y={36} labelW={100} w={715} h={34} gap={12} full={130} items={[['16 bit', weightGigabytes(65e9, 16)], ['8 bit', weightGigabytes(65e9, 8)], ['4 bit', weightGigabytes(65e9, 4)]]} best={2} bestTone="green" fmt={(v) => `${v} GB`} />
    <path d={`M ${120 + (48 / 130) * 715} 28 V 176`} stroke={TONES.red.stroke} strokeWidth="2.4" strokeDasharray="6 5" />
    <T x={120 + (48 / 130) * 715} y={20} size={14.5} weight={800} color={TONES.red.text}>GPU 48 GB</T>
  </Fig>
);

function RlhfDpo({ dpo }: { dpo: boolean }) {
  return (
    <Fig h={326} label={dpo ? 'RLHF qua ba bước, DPO chỉ một bước' : 'Ba bước của RLHF'}>
      <g opacity={dpo ? 0.4 : 1}>
        <T x={dpo ? 220 : 450} y={24} size={17} weight={800} color={DEEP_BLUE}>RLHF</T>
        <Chain x={dpo ? 60 : 250} y={42} w={dpo ? 320 : 400} h={50} gap={26} items={[['Người so sánh hai câu trả lời', 'sky'], ['Học một Reward Model chấm điểm', 'amber'], ['Sinh câu trả lời và nhận điểm', 'violet'], ['Cập nhật mô hình bằng PPO', 'green']]} />
      </g>
      {dpo && (
        <g>
          <T x={680} y={24} size={17} weight={800} color={DEEP_BLUE}>DPO</T>
          <Chain x={520} y={42} w={320} h={50} gap={178} items={[['Người so sánh hai câu trả lời', 'sky'], ['Cập nhật mô hình', 'green']]} />
          <T x={696} y={178} anchor="start" size={15} weight={600} color={MUTED}>tăng xác suất câu tốt,</T>
          <T x={696} y={200} anchor="start" size={15} weight={600} color={MUTED}>giảm câu kém</T>
        </g>
      )}
    </Fig>
  );
}

function Cot() {
  const side = (x: number, t: string, lines: string[], out: string, ok: boolean) => (
    <g>
      <T x={x + 200} y={24} size={17} weight={800} color={DEEP_BLUE}>{t}</T>
      {lines.map((l, i) => (
        <g key={l}>
          <Box x={x + 60} y={42 + i * 58} w={280} h={38} t={l} tone="plain" />
          <Down x={x + 200} y1={83 + i * 58} y2={97 + i * 58} width={2} />
        </g>
      ))}
      <Box x={x + 130} y={42 + lines.length * 58} w={140} h={44} t={out} tone={ok ? 'green' : 'red'} strong size={18} />
    </g>
  );
  return <Fig h={270} label="Trả lời ngay so với viết ra từng bước">{side(20, 'Trả lời ngay', [], '21', false)}{side(460, 'Viết từng bước', ['2 túi có 2 × 3 = 6 quả', 'Lan có sẵn 5 quả', '5 + 6 = 11'], '11', true)}</Fig>;
}

function Vote() {
  const a = ['11', '21', '11', '11', '16'];
  return (
    <Fig h={262} label="Năm lời giải cho cùng một bài, đáp án 11 xuất hiện nhiều nhất">
      <Box x={340} y={6} w={220} h={42} t="Cùng một câu hỏi" tone="blue" />
      {a.map((v, i) => {
        const cx = 130 + i * 160;
        const ok = v === '11';
        return (
          <g key={i}>
            <Arrow pts={[[450, 52], [cx, 92]]} />
            <Box x={cx - 66} y={96} w={132} h={52} t={v} sub={`lời giải ${i + 1}`} tone={ok ? 'green' : 'gray'} strong={ok} size={16} />
            {ok && <Arrow pts={[[cx, 152], [450 + (cx - 450) * 0.25, 200]]} color={TONES.green.stroke} />}
          </g>
        );
      })}
      <Box x={360} y={204} w={180} h={46} t="11, có 3 phiếu" tone="green" strong size={16} />
    </Fig>
  );
}

const REWARDS = [1, 0, 0, 0];
const GROUP = groupAdvantage(REWARDS);
function Grpo({ stage }: { stage: 'reward' | 'advantage' }) {
  return (
    <Fig h={stage === 'advantage' ? 366 : 216} label="Một câu hỏi, bốn câu trả lời, điểm thưởng và điểm so với trung bình nhóm">
      <Box x={320} y={4} w={260} h={42} t="5 + 2 × 3 bằng bao nhiêu" tone="blue" />
      {['11', '21', '16', '13'].map((v, i) => {
        const cx = 165 + i * 190;
        const ok = REWARDS[i] === 1;
        return (
          <g key={v}>
            <Arrow pts={[[450, 50], [cx, 80]]} />
            <Box x={cx - 60} y={84} w={120} h={42} t={v} tone="plain" size={17} />
            <Down x={cx} y1={130} y2={156} />
            <Box x={cx - 60} y={160} w={120} h={42} t={`thưởng ${REWARDS[i]}`} tone={ok ? 'green' : 'gray'} strong={ok} />
            {stage === 'advantage' && <Down x={cx} y1={206} y2={278} />}
            {stage === 'advantage' && <Box x={cx - 60} y={282} w={120} h={42} t={show(GROUP.advantage[i])} tone={ok ? 'green' : 'red'} strong size={17} />}
          </g>
        );
      })}
      {stage === 'advantage' && <rect x="90" y="222" width="720" height="36" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />}
      {stage === 'advantage' && <T x={450} y={246} size={15.5} weight={700}>{`trừ trung bình ${show(GROUP.mean)}, chia độ lệch chuẩn ${show(GROUP.std)}`}</T>}
      {stage === 'advantage' && <T x={450} y={354} size={15} weight={600} color={MUTED}>số dương thì tăng xác suất, số âm thì giảm</T>}
    </Fig>
  );
}

const R1 = () => (
  <Fig h={214} label="Điểm AIME 2024 của R1-Zero trước và sau khi train, và của R1">
    <Bars x={60} y={14} labelW={250} w={420} h={36} gap={16} items={[['R1-Zero lúc bắt đầu', 0.156], ['R1-Zero sau khi train', 0.779], ['DeepSeek-R1', 0.798]]} best={[1, 2]} fmt={(v) => `${(v * 100).toFixed(1)}%`} />
    <T x={450} y={196} size={14.5} weight={600} color={MUTED}>tỉ lệ giải đúng đề toán AIME 2024</T>
  </Fig>
);

export const POST_TRAINING_SLIDES = {
  'pt-why': slide(<>Sau pre-training, mô hình chỉ biết viết tiếp văn bản. <B>Post-training</B> biến nó thành trợ lý biết trả lời.</>, <BeforeAfter />),
  'pt-lora': slide(<>Train lại toàn bộ thì rất tốn. <B>LoRA</B> giữ nguyên W và chỉ học hai ma trận nhỏ, ở đây nhỏ hơn {LORA.full / LORA.lora} lần.</>, <Lora />),
  'pt-qlora': slide(<><B>QLoRA</B> lưu phần đóng băng ở 4 bit. Nhờ đó mô hình 65 tỉ tham số tinh chỉnh được trên <B>một GPU 48 GB</B>.</>, <QLoRA />),
  'pt-rlhf': slide(<><B>RLHF</B> (học tăng cường từ phản hồi của con người) dạy mô hình trả lời theo ý người dùng.</>, <RlhfDpo dpo={false} />),
  'pt-instruct': slide(<>Theo người chấm trong bài báo InstructGPT, mô hình <B>1.3 tỉ</B> tham số có RLHF được thích hơn GPT-3 <B>175 tỉ</B>.</>, (
    <Fig h={104} label="InstructGPT 1.3 tỉ tham số so với GPT-3 175 tỉ tham số"><Bars x={90} y={10} labelW={150} w={460} h={34} full={175} items={[['InstructGPT', 1.3], ['GPT-3', 175]]} best={0} bestTone="green" fmt={(v) => (v < 2 ? '1.3 tỉ, được thích hơn' : '175 tỉ')} /></Fig>
  )),
  'pt-dpo': slide(<><B>DPO</B> bỏ hẳn Reward Model và học tăng cường. Nó học <B>thẳng từ các cặp so sánh</B>.</>, <RlhfDpo dpo />),
  'pt-cot': slide(<>Lan có 5 quả táo, mua thêm 2 túi, mỗi túi 3 quả. Khi viết ra từng bước, gọi là <B>Chain-of-Thought</B>, mô hình giải đúng nhiều hơn.</>, <Cot />),
  'pt-vote': slide(<><B>Self-Consistency</B> cho mô hình giải nhiều lần rồi chọn đáp án <B>xuất hiện nhiều nhất</B>.</>, <Vote />),
  'pt-rlvr': slide(<>Toán và lập trình có thể <B>chấm tự động</B>. RLVR thưởng 1 nếu đúng, 0 nếu sai, không cần Reward Model.</>, <Grpo stage="reward" />),
  'pt-grpo': slide(<><B>GRPO</B> so mỗi câu trả lời với <B>trung bình của nhóm</B>, nên không cần thêm một mô hình để ước lượng.</>, <Grpo stage="advantage" />),
  'pt-r1': slide(<>DeepSeek-R1-Zero (2025) chỉ dùng GRPO, không cần lời giải mẫu. Khả năng <B>tự kiểm tra lại</B> xuất hiện trong lúc train.</>, <R1 />),
  'pt-next': slide(<>Ba câu hỏi vẫn còn mở ở hướng này.</>, (
    <Table head={['Câu hỏi', 'Vì sao khó']} rows={[
      ['Thưởng cho bài không có đáp án', 'Viết văn, tóm tắt không chấm tự động được, và mô hình dễ học mẹo lấy điểm'],
      ['Agent dùng công cụ', 'Phải làm nhiều bước rồi mới biết đúng hay sai'],
      ['Suy luận ngắn gọn hơn', 'Lời giải dài tốn chi phí khi dùng'],
    ]} />
  )),
  'pt-sources': slide(<>Các nguồn dùng trong node này.</>, <Sources items={[
    ['Hu và cộng sự, 2021', 'LoRA'], ['Dettmers và cộng sự, 2023', 'QLoRA'],
    ['Ouyang và cộng sự, 2022', 'InstructGPT, dùng RLHF cho GPT-3'], ['Rafailov và cộng sự, 2023', 'Direct Preference Optimization (DPO)'],
    ['Wei và cộng sự, 2022', 'Chain-of-Thought Prompting'], ['Wang và cộng sự, 2022', 'Self-Consistency'],
    ['Lambert và cộng sự, 2024', 'Tülu 3, đặt tên RLVR'], ['Shao và cộng sự, 2024', 'DeepSeekMath, giới thiệu GRPO'],
    ['DeepSeek-AI, 2025', 'DeepSeek-R1'], ['AIO2026, Module 6', 'Mục 3.4, các câu hỏi còn mở'],
  ]} />),
};
