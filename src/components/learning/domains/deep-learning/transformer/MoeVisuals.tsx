// Lesson 1.5.17: Mixture of Experts (AIO2026 section 3.2)
import { Arrow, B, Bars, Box, DEEP_BLUE, Down, Fig, MUTED, slide, Sources, T, Table, TONES, type ToneName } from './kit';
import { BASE_PARAMS, millions } from './tokenization';
import { byProbability, renormalize, show, softmax } from './transformerNumbers';

const mlpShare = BASE_PARAMS.mlp / (BASE_PARAMS.mlp + BASE_PARAMS.attention);

// Router scores of one token for four experts (illustrative); everything after them is computed
const SCORES = [0.4, 2.1, -0.8, 1.5];
const GATE = softmax(SCORES);
const TOP = byProbability(GATE).slice(0, 2);
const SHARE = renormalize(GATE, TOP);

function Routing({ stage }: { stage: 'idea' | 'scores' | 'mix' }) {
  const on = (i: number) => TOP.includes(i);
  const x = (i: number) => 150 + i * 200;
  const num = stage !== 'idea';
  return (
    <Fig h={stage === 'mix' ? 362 : 262} label="Router chọn hai trong bốn chuyên gia cho mỗi token">
      <Box x={360} y={6} w={180} h={40} t="Vector của token" tone="gray" />
      <Down x={450} y1={50} y2={72} />
      <Box x={330} y={76} w={240} h={46} t="Router" tone="amber" strong size={17} />
      {SCORES.map((_, i) => (
        <g key={i}>
          <Arrow pts={[[380 + i * 47, 126], [x(i), 200]]} color={on(i) ? DEEP_BLUE : '#CBD5E1'} width={on(i) ? 3 : 2} dash={on(i) ? undefined : '5 5'} />
          {num && <T x={x(i) + (i < 2 ? -44 : 44)} y={184} size={16} weight={800} color={on(i) ? DEEP_BLUE : MUTED}>{show(GATE[i])}</T>}
          <Box x={x(i) - 75} y={204} w={150} h={48} t={`Chuyên gia ${i + 1}`} tone={on(i) ? 'orange' : 'plain'} strong={on(i)} op={on(i) ? 1 : 0.5} />
        </g>
      ))}
      {stage === 'mix' && (
        <g>
          {[...TOP].sort().map((i) => <Arrow key={i} pts={[[x(i), 256], [450 + (x(i) - 450) * 0.35, 306]]} color={DEEP_BLUE} />)}
          <Box x={250} y={310} w={400} h={46} t={[...TOP].sort().map((i) => `${show(SHARE[i])} × chuyên gia ${i + 1}`).join('  +  ')} tone="blue" strong />
        </g>
      )}
    </Fig>
  );
}

const MODELS = [['Mixtral 8x7B', 47, 13], ['DeepSeek-V3', 671, 37], ['DeepSeek-V4-Pro', 1600, 49]] as const;
function ActiveShare() {
  return (
    <Fig h={250} label="Phần tham số hoạt động cho mỗi token trong ba mô hình MoE">
      {MODELS.map(([t, total, active], i) => {
        const y = 14 + i * 80;
        const w = 560;
        return (
          <g key={t}>
            <T x={220} y={y + 32} anchor="end" size={16} weight={800}>{t}</T>
            <rect x={240} y={y} width={w} height="34" rx="10" fill="#E8EEF6" />
            <rect x={240} y={y} width={(w * active) / total} height="34" rx="8" fill="#5A7DAA" />
            <T x={240} y={y + 56} anchor="start" size={15} weight={600} color={MUTED}>{`${active} trong ${total === 1600 ? '1600' : total} tỉ tham số, khoảng ${Math.round((100 * active) / total)}%`}</T>
          </g>
        );
      })}
    </Fig>
  );
}

function Balance() {
  const load = [62, 14, 13, 11];
  const after = [27, 25, 24, 24];
  const items = (v: number[]) => v.map((n, i) => [`Chuyên gia ${i + 1}`, n] as const);
  return (
    <Fig h={214} label="Tải của các chuyên gia trước và sau khi cân bằng">
      <T x={230} y={24} size={16} weight={800} color={TONES.red.text}>Lệch tải</T>
      <Bars x={30} y={42} labelW={114} w={210} full={70} items={items(load)} tone="red" best={0} fmt={(v) => `${v}%`} />
      <T x={680} y={24} size={16} weight={800} color={DEEP_BLUE}>Đã cân bằng</T>
      <Bars x={480} y={42} labelW={114} w={210} full={70} items={items(after)} fmt={(v) => `${v}%`} />
    </Fig>
  );
}

function DeepSeekMoe() {
  const row = (y: number, t: string, sub: string, n: number, on: number[], shared: number) => {
    const w = (560 - (n - 1) * 8) / n;
    return (
      <g>
        <T x={270} y={y + 22} anchor="end" size={15.5} weight={800}>{t}</T>
        <T x={270} y={y + 44} anchor="end" size={14} weight={600} color={MUTED}>{sub}</T>
        {Array.from({ length: n }).map((_, i) => {
          const tone: ToneName = i < shared ? 'green' : on.includes(i) ? 'orange' : 'plain';
          return <Box key={i} x={296 + i * (w + 8)} y={y} w={w} h={50} tone={tone} strong={tone !== 'plain'} rx={10} op={tone === 'plain' ? 0.6 : 1} />;
        })}
      </g>
    );
  };
  return (
    <Fig h={286} label="Chia chuyên gia nhỏ hơn và thêm chuyên gia dùng chung">
      {row(10, 'MoE thường', 'chọn 2 trong 4', 4, [1, 3], 0)}
      {row(92, 'Chia nhỏ', 'chọn 4 trong 8', 8, [1, 2, 5, 7], 0)}
      {row(174, 'Thêm phần dùng chung', '1 luôn bật, chọn 3', 8, [2, 5, 7], 1)}
      <T x={576} y={264} size={15} weight={600} color={MUTED}>số tham số và số phép tính của ba hàng như nhau</T>
    </Fig>
  );
}

export const MOE_SLIDES = {
  'me-ffn': slide(<>Trong bản Transformer gốc, <B>hai phần ba</B> tham số của một khối Encoder nằm ở MLP. Muốn mô hình lớn hơn thì mỗi token phải đi qua nhiều phép tính hơn.</>, (
    <Fig h={104} label="Tỉ lệ tham số của MLP và Attention trong một khối Encoder">
      <Bars x={140} y={14} labelW={110} w={420} items={[['MLP', mlpShare], ['Attention', 1 - mlpShare]]} tone="orange" best={0} fmt={(v) => `${Math.round(v * 100)}%, ${millions(v > 0.5 ? BASE_PARAMS.mlp : BASE_PARAMS.attention)} số`} />
    </Fig>
  )),
  'me-idea': slide(<><B>Mixture of Experts</B> (MoE) thay MLP bằng nhiều MLP nhỏ gọi là chuyên gia. <B>Router</B> chỉ gọi vài chuyên gia cho mỗi token.</>, <Routing stage="idea" />),
  'me-scores': slide(<>Router chấm điểm rồi qua softmax. Ở đây hai chuyên gia <B>cao điểm nhất</B> được chọn. Các điểm này chỉ để minh họa.</>, <Routing stage="scores" />),
  'me-mix': slide(<>Hai trọng số được chia lại cho tổng bằng 1. Kết quả là <B>tổng có trọng số</B> của hai chuyên gia.</>, <Routing stage="mix" />),
  'me-active': slide(<>Tổng tham số rất lớn, nhưng mỗi token chỉ dùng <B>một phần nhỏ</B>. Các mô hình mới hơn ngày càng thưa.</>, <ActiveShare />),
  'me-history': slide(<>Ý tưởng này có từ <B>trước Transformer</B>, rồi lớn dần theo quy mô.</>, (
    <Table head={['Năm', 'Mô hình', 'Điểm chính']} rows={[
      [2017, 'Sparsely-Gated MoE', 'Hàng nghìn chuyên gia bên trong một mạng LSTM'],
      [2020, 'GShard', 'MoE trong Transformer, hơn 600 tỉ tham số'],
      [2021, 'Switch Transformer', 'Mỗi token chỉ gọi 1 chuyên gia, tới hơn nghìn tỉ tham số'],
      [2024, 'Mixtral 8x7B', '8 chuyên gia, gọi 2, công bố trọng số'],
      [2024, 'DeepSeek-V3', '256 chuyên gia, gọi 8, thêm 1 chuyên gia dùng chung'],
    ]} />
  )),
  'me-balance': slide(<>Router dễ dồn việc cho vài chuyên gia. DeepSeek-V3 <B>hạ điểm</B> chuyên gia quá tải và nâng điểm chuyên gia rảnh. Tỉ lệ ở đây chỉ để minh họa.</>, <Balance />),
  'me-deepseek': slide(<><B>DeepSeekMoE</B> chia chuyên gia nhỏ hơn để kết hợp linh hoạt, và để một chuyên gia luôn bật giữ <B>kiến thức chung</B>.</>, <DeepSeekMoe />),
  'me-sources': slide(<>Các nguồn dùng trong node này.</>, <Sources items={[
    ['Shazeer và cộng sự, 2017', 'Sparsely-Gated Mixture-of-Experts'], ['Lepikhin và cộng sự, 2020', 'GShard'],
    ['Fedus và cộng sự, 2021', 'Switch Transformers'], ['Jiang và cộng sự, 2024', 'Mixtral of Experts'],
    ['Dai và cộng sự, 2024', 'DeepSeekMoE'], ['DeepSeek-AI, 2024 và 2026', 'DeepSeek-V3 và DeepSeek-V4'],
  ]} />),
};
