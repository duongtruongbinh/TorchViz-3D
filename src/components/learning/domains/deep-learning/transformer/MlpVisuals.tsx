// The MLP lesson: what the block is for next to Attention, and why it needs an activation function.
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Down, Fig, MUTED, Plot, slide, T, type ToneName } from './kit';
import { SA_WORDS } from './shared';

const WORD_TONES: readonly ToneName[] = ['green', 'sky', 'violet'];

/** Attention: every word reaches every word. MLP: one straight path per word through the same weights. */
function MixOrAlone() {
  const xs = [80, 225, 370];
  const words = (dx: number, y: number) => SA_WORDS.map((w, i) => <Box key={w} x={dx + xs[i] - 55} y={y} w={110} h={40} t={w} tone={WORD_TONES[i]} />);
  return (
    <Fig h={330} label="Trong Attention mỗi từ nối với mọi từ, trong MLP mỗi từ đi thẳng qua cùng một MLP">
      <T x={225} y={22} size={17} weight={800} color={DEEP_BLUE}>Attention</T>
      <T x={675} y={22} size={17} weight={800} color={DEEP_BLUE}>MLP</T>
      {words(0, 42)}
      {words(0, 244)}
      {xs.map((a) => xs.map((b) => <Arrow key={`${a}-${b}`} pts={[[a, 86], [b, 240]]} width={1.8} />))}
      {words(450, 42)}
      {words(450, 244)}
      {xs.map((x) => (
        <g key={x}>
          <Down x={450 + x} y1={86} y2={136} />
          <Box x={450 + x - 50} y={140} w={100} h={46} t="MLP" tone="orange" />
          <Down x={450 + x} y1={190} y2={240} />
        </g>
      ))}
      <T x={225} y={314} weight={600} color={MUTED}>mỗi từ lấy thông tin từ cả câu</T>
      <T x={675} y={314} weight={600} color={MUTED}>cùng một MLP, dùng cho từng từ</T>
    </Fig>
  );
}

/** Attention brings the noun to the verb, the MLP turns the pair into a meaning. */
function GatherThenThink() {
  const rows = [['hat', 'đội'], ['shirt', 'mặc']] as const;
  return (
    <Fig h={286} label="Attention gom wear và hat vào một vector, MLP rút ra nghĩa đội. Với wear và shirt thì ra nghĩa mặc">
      <T x={102} y={22} weight={800}>Trong câu</T>
      <T x={468} y={22} weight={800}>Vector của "wear"</T>
      <T x={828} y={22} weight={800}>Ý rút ra</T>
      {rows.map(([noun, meaning], i) => {
        const y = 46 + i * 104;
        const mid = y + 36;
        return (
          <g key={noun}>
            <Box x={12} y={y + 14} w={84} t="wear" tone="green" />
            <Box x={108} y={y + 14} w={84} t={noun} tone="violet" />
            <Arrow pts={[[198, mid], [222, mid]]} />
            <Box x={226} y={y + 10} w={124} h={52} t="Attention" tone="blue" />
            <Arrow pts={[[354, mid], [378, mid]]} />
            <Box x={382} y={y + 14} w={172} t={`wear + ${noun}`} tone="gray" />
            <Arrow pts={[[558, mid], [582, mid]]} />
            <Box x={586} y={y + 10} w={124} h={52} t="MLP" tone="orange" strong />
            <Arrow pts={[[714, mid], [758, mid]]} />
            <Box x={762} y={y + 14} w={132} t={meaning} tone="green" strong />
          </g>
        );
      })}
      <T x={450} y={272} size={14} weight={500} color={MUTED}>Ví dụ chỉ để minh họa</T>
    </Fig>
  );
}

/** 3 × 2 × 5 is 3 × 10: two Linear layers in a row are one Linear layer. */
function TwoLinearsAreOne() {
  const num = (x: number, y: number, v: number, tone: ToneName) => <Box x={x} y={y} w={74} h={46} t={v} tone={tone} size={18} />;
  return (
    <Fig h={214} label="3 nhân 2 rồi nhân 5 ra 30, bằng 3 nhân 10">
      <T x={190} y={43} anchor="end" weight={800}>Hai lớp Linear</T>
      {num(214, 15, 3, 'gray')}
      <Arrow pts={[[292, 38], [326, 38]]} />
      <Box x={330} y={15} w={110} h={46} t="× 2" tone="orange" size={17} />
      <Arrow pts={[[444, 38], [478, 38]]} />
      {num(482, 15, 6, 'gray')}
      <Arrow pts={[[560, 38], [594, 38]]} />
      <Box x={598} y={15} w={110} h={46} t="× 5" tone="orange" size={17} />
      <Arrow pts={[[712, 38], [746, 38]]} />
      {num(750, 15, 30, 'blue')}
      <T x={190} y={143} anchor="end" weight={800}>Một lớp Linear</T>
      {num(214, 115, 3, 'gray')}
      <Arrow pts={[[292, 138], [460, 138]]} />
      <Box x={464} y={115} w={110} h={46} t="× 10" tone="orange" size={17} />
      <Arrow pts={[[578, 138], [746, 138]]} />
      {num(750, 115, 30, 'blue')}
      <T x={450} y={202} size={14.5} weight={600} color={MUTED}>Với ma trận cũng vậy, nhân hai ma trận với nhau ra một ma trận</T>
    </Fig>
  );
}

// The curve to learn, its best straight line (least squares) and a piecewise line with one bend per hidden number
const HIDDEN = 8;
const target = (x: number) => 0.5 + 0.3 * Math.sin(1.1 * x) + 0.14 * Math.cos(2.1 * x);
const KNOTS = Array.from({ length: HIDDEN + 2 }, (_, i) => (6 * i) / (HIDDEN + 1));
const bent = (x: number) => {
  const i = Math.min(HIDDEN, Math.floor(x / KNOTS[1]));
  return target(KNOTS[i]) + ((target(KNOTS[i + 1]) - target(KNOTS[i])) * (x - KNOTS[i])) / KNOTS[1];
};
const SAMPLES = Array.from({ length: 121 }, (_, i) => i / 20);
const meanY = SAMPLES.reduce((t, x) => t + target(x), 0) / SAMPLES.length;
const slope = SAMPLES.reduce((t, x) => t + (x - 3) * (target(x) - meanY), 0) / SAMPLES.reduce((t, x) => t + (x - 3) ** 2, 0);
const straight = (x: number) => meanY + slope * (x - 3);

function LineOrCurve() {
  return (
    <Fig h={300} label="Không có hàm kích hoạt chỉ vẽ được một đường thẳng, có ReLU thì vẽ được đường gấp khúc bám theo đường cong">
      {[{ x: 30, t: 'Không có hàm kích hoạt', f: straight }, { x: 490, t: 'Có ReLU', f: bent }].map(({ x, t, f }) => (
        <g key={t}>
          <T x={x + 190} y={22} size={17} weight={800}>{t}</T>
          <Plot x={x} y={44} w={380} h={196} xs={[0, 6]} ys={[0, 1]} curves={[{ f: target, color: '#94A3B8', dash: '7 6', width: 2.6 }, { f, color: DEEP_BLUE, width: 3.4 }]} />
          {f === bent && KNOTS.slice(1, -1).map((k) => <circle key={k} cx={x + (k / 6) * 380} cy={240 - bent(k) * 196} r="4.5" fill={DEEP_BLUE} />)}
        </g>
      ))}
      <Arrow pts={[[196, 280], [236, 280]]} color="#94A3B8" dash="7 6" width={2.6} head={false} />
      <T x={246} y={285} size={14.5} weight={600} anchor="start" color={MUTED}>đường cần học (ví dụ)</T>
      <Arrow pts={[[480, 280], [520, 280]]} color={DEEP_BLUE} width={3.4} head={false} />
      <T x={530} y={285} size={14.5} weight={600} anchor="start" color={DARK_INK}>đường MLP vẽ được</T>
    </Fig>
  );
}

export const MLP_SLIDES = {
  'mlp-alone': slide(<>Attention để các từ <B>trao đổi</B> thông tin với nhau. MLP thì xử lý <B>từng từ riêng lẻ</B>, từ này không nhìn thấy từ kia.</>, <MixOrAlone />),
  'mlp-purpose': slide(<>Attention <B>gom</B> thông tin từ các từ khác về. MLP <B>biến đổi</B> phần vừa gom để rút ra ý mới, như nghĩa của "wear" khi đi với từng danh từ.</>, (
    <>
      <GatherThenThink />
      <div className="mx-auto max-w-3xl rounded-2xl bg-[#F8FAFC] px-5 py-4">
        <div className="font-extrabold text-[#205089]" style={{ fontSize: '16px' }}>Geva và cộng sự, 2021</div>
        <div className="text-[#030509]" style={{ fontSize: '15.5px' }}>Trong các mô hình ngôn ngữ, MLP hoạt động như một bộ nhớ. Nó nhận ra những mẫu đã gặp trong dữ liệu train, rồi gợi ý các từ hay xuất hiện sau mẫu đó.</div>
      </div>
    </>
  )),
  'mlp-no-activation': slide(<>Nếu bỏ hàm kích hoạt, hai lớp Linear liền nhau <B>gộp được thành một</B>. Khi đó thêm bao nhiêu lớp, MLP cũng không mạnh hơn.</>, <TwoLinearsAreOne />),
  'mlp-bend': slide(<>Hàm kích hoạt cho phép MLP học những quan hệ <B>không phải đường thẳng</B>. Mỗi số trong lớp ẩn thêm được một chỗ gấp, ở đây lớp ẩn có {HIDDEN} số.</>, <LineOrCurve />),
};
