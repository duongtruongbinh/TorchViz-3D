// Lesson 1.5.9: Masked Self-Attention. One 5 × 5 matrix (row = the word that looks, column = the word looked at) is the anchor.
import { Arrow, B, Box, type Cell, DARK_INK, DEEP_BLUE, Down, Fig, Formula, Frame, Grid, heat, MUTED, slide, T, Tokens, TONES } from './kit';
import { DEC_INPUT, DEC_SELF, DEC_SELF_UNMASKED, DEC_TARGET, show } from './transformerNumbers';

const HIDE = '#F1F5F9';
const LEAK = TONES.red;
const EMPTY: Cell = { fill: '#F8FAFC' };

type Stage = 'leak' | 'rule' | 'scores' | 'inf' | 'row' | 'attn';
const cellOf = (stage: Stage) => (i: number, j: number): Cell => {
  const future = j > i;
  const s = show(DEC_SELF.scores[i][j]);
  switch (stage) {
    case 'leak': {
      const v = DEC_SELF_UNMASKED[i][j];
      return { t: show(v), fill: i === 0 ? (future ? LEAK.fill : heat(v)) : '#F8FAFC', color: i === 0 ? (future ? LEAK.text : DARK_INK) : '#CBD5E1', ring: i === 0 && j === 1 ? LEAK.stroke : undefined };
    }
    case 'rule':
      return future ? { fill: HIDE, t: '✕', color: '#94A3B8' } : { fill: TONES.blue.fill, t: '✓', color: DEEP_BLUE };
    case 'scores':
      return { t: s, fill: future ? HIDE : TONES.blue.fill, color: DARK_INK };
    case 'inf':
      return future ? { t: '−∞', fill: LEAK.fill, color: LEAK.text } : { t: s, fill: TONES.blue.fill };
    case 'row':
      return i !== 1 ? { ...EMPTY, op: 0.5 } : future ? { t: '−∞', fill: LEAK.fill, color: LEAK.text } : { t: s, fill: TONES.blue.fill };
    case 'attn':
      return future ? { t: '0', fill: HIDE, color: '#94A3B8' } : { t: show(DEC_SELF.attn[i][j]), fill: heat(DEC_SELF.attn[i][j]) };
  }
};

function MaskGrid({ stage, note }: { stage: Stage; note?: React.ReactNode }) {
  return (
    <Fig h={stage === 'row' ? 420 : 300} label="Ma trận chú ý của Decoder, mỗi hàng là một từ đang nhìn, mỗi cột là một từ được nhìn">
      <T x={180} y={24} size={14} weight={600} color={MUTED}>từ đang nhìn</T>
      <Grid x={262} y={50} rows={5} cols={5} cw={86} ch={42} gap={6} rowLabels={DEC_INPUT} colLabels={DEC_INPUT} cell={cellOf(stage)} />
      {note}
      {stage === 'row' && (
        <g>
          <Down x={489} y1={292} y2={330} color={DEEP_BLUE} />
          <T x={506} y={318} anchor="start" color={DEEP_BLUE}>softmax</T>
          <Grid x={262} y={340} rows={1} cols={5} cw={86} ch={42} gap={6} rowLabels={['I']} cell={(_, j) => (j > 1 ? { t: '0', fill: HIDE, color: '#94A3B8' } : { t: show(DEC_SELF.attn[1][j]), fill: heat(DEC_SELF.attn[1][j]) })} />
        </g>
      )}
    </Fig>
  );
}

const side = (y: number, lines: ReadonlyArray<string>, color: string) => lines.map((t, i) => <T key={t} x={734} y={y + i * 23} anchor="start" size={15} weight={i ? 600 : 800} color={i ? MUTED : color}>{t}</T>);

function FullInput() {
  return (
    <Fig h={250} label="Khi train, cả năm token của câu đích đi vào Self-Attention của Decoder cùng lúc">
      <Tokens x={205} y={10} items={DEC_INPUT} w={90} />
      {DEC_INPUT.map((t, i) => <Down key={t} x={250 + i * 100} y1={48} y2={82} />)}
      <Box x={196} y={86} w={508} h={58} t="Self-Attention của Decoder" tone="green" size={18} strong />
      {DEC_INPUT.map((t, i) => <Down key={t} x={250 + i * 100} y1={148} y2={182} />)}
      <Tokens x={205} y={186} items={DEC_TARGET} w={90} />
      <T x={186} y={32} anchor="end" size={14.5}>Input</T>
      <T x={186} y={208} anchor="end" size={14.5}>Phải đoán</T>
    </Fig>
  );
}

function Arcs({ masked }: { masked: boolean }) {
  const x = (i: number) => 170 + i * 140;
  const from = 1; // the word "I"
  return (
    <Fig h={210} label={masked ? 'Từ I chỉ nhìn được EOS và chính nó' : 'Từ I nhìn được cả các từ phía sau'}>
      {DEC_INPUT.map((t, i) => i !== from && (
        <g key={t} opacity={i > from ? 0.85 : 1}>
          <path d={`M ${x(from)} 120 Q ${(x(from) + x(i)) / 2} ${120 - Math.abs(x(i) - x(from)) * 0.42 - 20} ${x(i)} 116`} fill="none" stroke={i > from ? LEAK.stroke : DEEP_BLUE} strokeWidth="2.6" strokeDasharray={i > from ? '6 5' : undefined} />
          <Arrow pts={[[x(i), 108], [x(i), 118]]} color={i > from ? LEAK.stroke : DEEP_BLUE} />
          {i > from && masked && <T x={(x(from) + x(i)) / 2} y={118 - Math.abs(x(i) - x(from)) * 0.21} size={20} weight={800} color={LEAK.text}>✕</T>}
        </g>
      ))}
      <Tokens x={x(0) - 45} y={122} items={DEC_INPUT} w={90} gap={50} tones={[undefined, 'blue']} />
      <T x={x(0) + 70} y={188} size={14.5} color={DEEP_BLUE}>đã biết</T>
      <T x={x(3)} y={188} size={14.5} color={LEAK.text}>chưa được biết khi dịch</T>
    </Fig>
  );
}

function Growing() {
  return (
    <Fig h={270} label="Khi dịch, ma trận lớn dần theo từng lượt và không có từ nào ở phía sau để che">
      {[1, 2, 3].map((n, k) => {
        const x = [100, 300, 590][k];
        return (
          <g key={n}>
            <T x={x + (n * 72) / 2} y={22} weight={800} color={DEEP_BLUE}>{`Lượt ${n}`}</T>
            <Grid x={x} y={64} rows={n} cols={n} cw={66} ch={42} gap={6} rowLabels={DEC_INPUT.slice(0, n)} colLabels={DEC_INPUT.slice(0, n)}
              cell={(i, j) => (j > i ? { fill: '#F8FAFC' } : { t: show(DEC_SELF.attn[i][j]), fill: heat(DEC_SELF.attn[i][j]), ring: i === n - 1 ? DEEP_BLUE : undefined })} />
          </g>
        );
      })}
      <T x={450} y={252} size={14.5} weight={600} color={MUTED}>hàng có viền là hàng mới, các hàng cũ giữ nguyên giá trị</T>
    </Fig>
  );
}

function Where() {
  const mini = (x: number, y: number, rows: number, cols: number, hide: boolean) => (
    <Grid x={x} y={y} rows={rows} cols={cols} cw={22} ch={22} gap={4} cell={(i, j) => ({ fill: hide && j > i ? '#E2E8F0' : '#6C9BCB' })} />
  );
  return (
    <Fig h={330} label="Encoder Self-Attention và Encoder-Decoder Attention không che, chỉ Decoder Self-Attention có mask">
      <Frame x={20} y={6} w={400} h={316} t="Encoder" tone="enc" />
      <Box x={50} y={60} w={210} h={48} t="Self-Attention" tone="plain" />
      {mini(300, 50, 3, 3, false)}
      <T x={155} y={136} size={14.5} weight={600} color={MUTED}>nhìn mọi từ, không cần mask</T>
      <Frame x={470} y={6} w={410} h={316} t="Decoder" tone="dec" />
      <Box x={500} y={60} w={210} h={48} t="Self-Attention" tone="blue" strong />
      {mini(740, 34, 5, 5, true)}
      <T x={605} y={136} size={14.5} weight={800} color={DEEP_BLUE}>có mask</T>
      <Down x={605} y1={146} y2={200} />
      <Box x={500} y={204} w={210} h={48} t="Encoder-Decoder" sub="Attention" tone="green" />
      {mini(766, 186, 5, 3, false)}
      <T x={605} y={280} size={14.5} weight={600} color={MUTED}>câu nguồn đã biết đủ,</T>
      <T x={605} y={301} size={14.5} weight={600} color={MUTED}>không cần mask</T>
    </Fig>
  );
}

function DecoderOnlyFig() {
  return (
    <Fig h={262} label="Mô hình decoder-only như GPT dùng cùng mask cho mọi vị trí">
      <Tokens x={62} y={20} items={['Hôm', 'nay', 'trời', 'rất']} w={84} />
      {[0, 1, 2, 3].map((i) => <Down key={i} x={104 + i * 94} y1={58} y2={90} />)}
      <Box x={54} y={94} w={384} h={62} t="Khối có Masked Self-Attention" tone="blue" size={17} strong />
      {[0, 1, 2, 3].map((i) => <Down key={i} x={104 + i * 94} y1={160} y2={192} />)}
      <Tokens x={62} y={196} items={['nay', 'trời', 'rất', 'đẹp']} w={84} tones={[undefined, undefined, undefined, 'green']} />
      <Grid x={570} y={50} rows={4} cols={4} cw={58} ch={42} gap={6} rowLabels={['Hôm', 'nay', 'trời', 'rất']} colLabels={['Hôm', 'nay', 'trời', 'rất']} cell={cellOf('rule')} />
    </Fig>
  );
}

export const MASK_SLIDES = {
  'mk-input': slide(<>Khi train, <B>cả câu đích</B> đi vào Decoder cùng lúc. Self-Attention vì vậy nhìn thấy mọi từ, kể cả từ phía sau.</>, <FullInput />),
  'mk-leak': slide(<>Đây là trọng số chú ý nếu không che gì. {'<EOS>'} đang phải đoán "I", nhưng lại dành <strong style={{ color: LEAK.text }}>35%</strong> để nhìn thẳng vào "I".</>, <MaskGrid stage="leak" note={side(76, ['nhìn trước đáp án'], LEAK.text)} />),
  'mk-cheat': slide(<>Mô hình sẽ học cách <B>chép đáp án</B>. Đến lúc dịch thật, các từ phía sau chưa tồn tại nên nó không còn gì để chép.</>, <Arcs masked={false} />),
  'mk-block': slide(<>Vì vậy ta chặn mọi đường nhìn về phía sau. Từ "I" chỉ còn thấy <B>{'<EOS>'} và chính nó</B>.</>, <Arcs masked />),
  'mk-rule': slide(<>Áp dụng cho mọi hàng, ta được một hình tam giác. Nó gọi là <B>Causal Mask</B>.</>, <MaskGrid stage="rule" note={side(140, ['✓ được nhìn', '✕ bị che'], DEEP_BLUE)} />),
  'mk-scores': slide(<>Quay lại phép tính. Đây là điểm số <B>Q · Kᵀ ÷ √2</B> của năm token, chưa che gì.</>, <MaskGrid stage="scores" />),
  'mk-inf': slide(<>Trước khi qua softmax, ta thay mọi ô phía sau bằng <B>−∞</B>.</>, <MaskGrid stage="inf" />),
  'mk-softmax': slide(<>Với hàng "I", e mũ −∞ bằng 0, nên softmax chia hết 100% cho <B>hai ô còn lại</B>.</>, <MaskGrid stage="row" />),
  'mk-attn': slide(<>Làm vậy cho mọi hàng. Mỗi hàng vẫn có tổng bằng 1, và <B>không từ nào nhìn thấy tương lai</B>.</>, <MaskGrid stage="attn" />),
  'mk-formula': slide(<>Trong công thức, mask M là ma trận có số 0 ở ô được nhìn và −∞ ở ô bị che, <B>cộng vào điểm số</B>.</>, (
    <>
      <Formula tex="Z = \text{softmax}\left(\frac{Q K^\top}{\sqrt{d_k}} + M\right) V" />
      <Fig h={246} label="Ma trận mask M" max="max-w-3xl">
        <Grid x={280} y={36} rows={5} cols={5} cw={66} ch={34} gap={6} rowLabels={DEC_INPUT} colLabels={DEC_INPUT} cell={(i, j) => (j > i ? { t: '−∞', fill: LEAK.fill, color: LEAK.text } : { t: '0', fill: TONES.blue.fill, color: DEEP_BLUE })} />
      </Fig>
    </>
  )),
  'mk-infer': slide(<>Khi dịch, các từ phía sau chưa có nên <B>không có gì để che</B>. Lượt đầu chỉ có {'<EOS>'} với trọng số 1.0, đúng như node trước.</>, <Growing />),
  'mk-where': slide(<>Trong Transformer gốc, chỉ <B>Self-Attention của Decoder</B> cần mask này.</>, <Where />),
  'mk-gpt': slide(<>Bỏ Encoder và giữ lại phần Decoder có mask, ta được mô hình <B>decoder-only</B> như GPT, chuyên đoán từ kế tiếp.</>, <DecoderOnlyFig />),
};
