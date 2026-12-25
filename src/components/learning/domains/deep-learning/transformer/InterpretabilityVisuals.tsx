// Lesson 1.5.22: understanding Transformers (AIO2026 section 3.7)
import { Arrow, B, Bars, Box, DEEP_BLUE, Down, Fig, Frame, Grid, heat, MUTED, slide, Sources, T, Tokens, TONES } from './kit';
import { CLOSED_BOOK, LOST_IN_THE_MIDDLE } from './researchNumbers';

const SEQ = ['Lan', 'thích', 'táo', ',', 'Lan', 'thích'];
const X = (i: number) => 115 + i * 112;

function Induction({ step }: { step: 0 | 1 | 2 }) {
  return (
    <Fig h={step ? 300 : 196} label="Tìm lần trước cụm Lan thích xuất hiện, rồi chép từ đứng sau nó">
      <Tokens x={X(0) - 48} y={96} items={SEQ} w={96} gap={16} h={42} tones={[undefined, step === 1 ? 'orange' : 'sky', step === 1 ? 'orange' : 'green', undefined, undefined, 'blue']} />
      <Box x={X(6) - 48} y={96} w={96} h={42} t="táo" tone="green" strong dash={step === 1} op={step === 1 ? 0.4 : 1} />
      {step !== 1 && <path d={`M ${X(5)} 92 C ${X(5)} 20 ${X(2)} 20 ${X(2)} 84`} fill="none" stroke={DEEP_BLUE} strokeWidth="3" />}
      {step !== 1 && <Arrow pts={[[X(2), 78], [X(2), 92]]} color={DEEP_BLUE} width={3} />}
      {step !== 1 && <T x={(X(2) + X(5)) / 2} y={28} size={15} weight={800} color={DEEP_BLUE}>nhìn vào từ đứng sau "thích" lần trước</T>}
      {step === 1 && <path d={`M ${X(2)} 92 C ${X(2)} 44 ${X(1)} 44 ${X(1)} 84`} fill="none" stroke={TONES.orange.stroke} strokeWidth="3" />}
      {step === 1 && <Arrow pts={[[X(1), 78], [X(1), 92]]} color={TONES.orange.stroke} width={3} />}
      {step !== 1 && <Arrow pts={[[X(2), 142], [X(2), 172], [X(6), 172], [X(6), 142]]} color={TONES.green.stroke} width={3} />}
      {step === 0 && <T x={(X(2) + X(6)) / 2} y={192} size={15} weight={800} color={TONES.green.text}>chép sang</T>}
      {step > 0 && <Box x={100} y={216} w={330} h={64} t="Head ở lớp trước" sub="mỗi từ ghi nhớ từ đứng ngay trước nó" tone="orange" op={step === 1 ? 1 : 0.45} strong={step === 1} />}
      {step > 0 && <Box x={470} y={216} w={330} h={64} t="Head ở lớp sau" sub="tìm từ có từ đứng trước là thích" tone="blue" op={step === 2 ? 1 : 0.45} strong={step === 2} />}
    </Fig>
  );
}

function Sae() {
  const on = [2, 9];
  return (
    <Fig h={292} label="Vài nơ-ron lẫn nhiều nghĩa được tách thành nhiều đặc trưng thưa">
      <T x={180} y={48} anchor="end" weight={800}>Nơ-ron</T>
      {['mèo, luật', 'số, tiếng Pháp', 'mèo, cầu', 'luật, số'].map((t, i) => <Box key={t} x={202 + i * 160} y={20} w={146} h={46} t={t} tone="gray" size={14.5} />)}
      <Down x={515} y1={72} y2={98} />
      <Box x={330} y={102} w={370} h={44} t="Sparse Autoencoder" tone="amber" strong size={16} />
      <Down x={515} y1={150} y2={176} />
      <T x={180} y={206} anchor="end" weight={800}>Đặc trưng</T>
      {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={202 + i * 52.5} y={182} width="44" height="38" rx="10" fill={on.includes(i) ? TONES.green.stroke : '#EEF2F7'} />)}
      <T x={202 + 2 * 52.5 + 22} y={248} size={15} weight={800} color={TONES.green.text}>con mèo</T>
      <T x={202 + 9 * 52.5 + 22} y={248} size={15} weight={800} color={TONES.green.text}>tiếng Pháp</T>
      <T x={515} y={280} size={14.5} weight={600} color={MUTED}>mỗi lúc chỉ vài đặc trưng sáng lên, mỗi đặc trưng gần với một nghĩa</T>
    </Fig>
  );
}

// Illustrative attention map with a sink on the first token; rows sum to 1
const SINK = [[1], [0.86, 0.14], [0.78, 0.08, 0.14], [0.74, 0.05, 0.09, 0.12], [0.71, 0.04, 0.06, 0.08, 0.11]];
const SW = ['Hôm', 'nay', 'trời', 'rất', 'đẹp'];
const Sink = () => (
  <Fig h={288} label="Cột đầu tiên nhận phần lớn trọng số chú ý">
    <Grid x={262} y={36} rows={5} cols={5} cw={82} ch={42} gap={6} rowLabels={SW} colLabels={SW}
      cell={(i, j) => (j > i ? { fill: '#F8FAFC' } : { t: SINK[i][j].toFixed(2), fill: heat(SINK[i][j]), ring: j === 0 ? TONES.red.stroke : undefined })} />
  </Fig>
);

function SinkWhy() {
  return (
    <Fig h={246} label="Khi không có gì đáng nhìn, phần chú ý thừa dồn vào token đầu tiên">
      <Tokens x={215} y={10} items={SW} w={86} h={42} />
      <Arrow pts={[[642, 56], [642, 92], [258, 92], [258, 58]]} color={TONES.red.stroke} width={4} />
      <T x={450} y={116} size={15} weight={800} color={TONES.red.text}>71% dồn về đây</T>
      <Box x={170} y={146} w={560} h={44} t="tổng trọng số của softmax luôn bằng 1" tone="blue" />
      <T x={450} y={226} size={15} weight={600} color={MUTED}>phần không dùng tới vẫn phải đặt ở một token nào đó</T>
    </Fig>
  );
}

function Lost() {
  const x = (p: number) => 170 + ((p - 1) / 19) * 580;
  const y = (v: number) => 250 - ((v - 45) / 40) * 210;
  return (
    <Fig h={310} label="Độ chính xác theo vị trí của câu trả lời, cao ở hai đầu và thấp ở giữa">
      <path d="M 170 40 V 250 H 766" fill="none" stroke="#94A3B8" strokeWidth="1.8" />
      <path d={`M 170 ${y(CLOSED_BOOK)} H 750`} stroke={TONES.red.stroke} strokeWidth="2" strokeDasharray="7 5" />
      <T x={764} y={y(CLOSED_BOOK) + 5} anchor="start" size={14} weight={700} color={TONES.red.text}>không đọc gì</T>
      <path d={LOST_IN_THE_MIDDLE.map(([p, v], i) => `${i ? 'L' : 'M'} ${x(p)} ${y(v)}`).join(' ')} fill="none" stroke={DEEP_BLUE} strokeWidth="3.4" />
      {LOST_IN_THE_MIDDLE.map(([p, v]) => (
        <g key={p}>
          <circle cx={x(p)} cy={y(v)} r="6.5" fill={DEEP_BLUE} />
          <T x={x(p) + (p <= 5 ? 14 : 0)} y={y(v) + (v < CLOSED_BOOK + 2 && v < CLOSED_BOOK ? 26 : -14)} anchor={p <= 5 ? 'start' : 'middle'} size={15} weight={800} color={DEEP_BLUE}>{`${v}%`}</T>
          <T x={x(p)} y={272} size={14} weight={600} color={MUTED}>{p}</T>
        </g>
      ))}
      <T x={460} y={298} size={14.5} weight={600} color={MUTED}>vị trí của tài liệu chứa câu trả lời, trong 20 tài liệu</T>
      <T x={170} y={26} anchor="start" size={14.5} weight={600} color={MUTED}>tỉ lệ trả lời đúng</T>
    </Fig>
  );
}

function Faithful() {
  return (
    <Fig h={262} label="Mô hình được gợi ý đáp án nhưng thường không thừa nhận đã dùng gợi ý">
      <Frame x={30} y={6} w={390} h={248} tone="gray" />
      <Box x={60} y={26} w={330} h={42} t="Câu hỏi, kèm gợi ý là đáp án B" tone="orange" />
      <Down x={225} y1={72} y2={96} />
      <Box x={60} y={100} w={330} h={42} t="Lời giải không nhắc tới gợi ý" tone="plain" />
      <Down x={225} y1={146} y2={170} />
      <Box x={145} y={174} w={160} h={42} t="Chọn B" tone="blue" strong />
      <T x={660} y={36} size={15.5} weight={800}>Tỉ lệ thừa nhận đã dùng gợi ý</T>
      <Bars x={450} y={76} labelW={150} w={200} h={40} gap={24} items={[['Claude 3.7 Sonnet', 0.25], ['DeepSeek R1', 0.39]]} full={0.5} fmt={(v) => `${Math.round(v * 100)}%`} />
    </Fig>
  );
}

export const INTERPRETABILITY_SLIDES = {
  'it-induction': slide(<>Nhìn vào trọng số chú ý, ta tìm được những head có việc rõ ràng. <B>Induction head</B> chép lại điều từng xảy ra trong câu.</>, <Induction step={0} />),
  'it-prev': slide(<>Cơ chế này cần <B>hai head phối hợp</B>. Head ở lớp trước giúp mỗi từ nhớ từ đứng ngay trước nó.</>, <Induction step={1} />),
  'it-match': slide(<>Head ở lớp sau đang đứng ở "thích". Nó tìm từ nào <B>từng đứng sau "thích"</B> rồi chép từ đó.</>, <Induction step={2} />),
  'it-sae': slide(<>Một nơ-ron thường lẫn nhiều nghĩa. <B>Sparse Autoencoder</B> tách chúng thành nhiều đặc trưng, mỗi đặc trưng <B>gần một nghĩa</B> hơn.</>, <Sae />),
  'it-sink': slide(<>Ở nhiều mô hình, token đầu tiên nhận rất nhiều chú ý dù không mang nhiều nghĩa. Hiện tượng này là <B>attention sink</B>. Các số chỉ để minh họa.</>, <Sink />),
  'it-sink-why': slide(<>Một cách giải thích là softmax buộc tổng phải bằng 1. Khi không cần nhìn đâu cả, phần thừa <B>dồn vào token đầu</B>.</>, <SinkWhy />),
  'it-lost': slide(<>Đọc được văn bản dài chưa chắc đã dùng tốt. GPT-3.5-Turbo hay <B>bỏ sót thông tin ở giữa</B>, có lúc còn kém hơn khi không đọc gì.</>, <Lost />),
  'it-cot': slide(<>Lời giải mô hình viết ra <B>không phải lúc nào cũng thật</B>. Khi dùng gợi ý có sẵn, nó thường không nói ra.</>, <Faithful />),
  'it-sources': slide(<>Các nguồn dùng trong node này.</>, <Sources items={[
    ['Olsson và cộng sự, 2022', 'In-context Learning and Induction Heads'], ['Cunningham và cộng sự, 2023', 'Sparse Autoencoder trên mô hình ngôn ngữ'],
    ['Xiao và cộng sự, 2023', 'StreamingLLM, đặt tên attention sink'], ['Liu và cộng sự, 2023', 'Lost in the Middle'],
    ['Chen và cộng sự, 2025', "Reasoning Models Don't Always Say What They Think"], ['AIO2026, Module 6', 'Mục 3.7'],
  ]} />),
};
