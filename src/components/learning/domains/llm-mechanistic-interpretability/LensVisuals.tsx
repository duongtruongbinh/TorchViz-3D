// Chapter 2, lesson 2.4: logit lens, tuned lens, and reading the part one head writes.
// Every number without the note "chỉ để minh họa" was measured on GPT-2 small or Qwen2.5-0.5B (lab 2.5) or is cited.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Down, Fig, MUTED, slide, Sources, T, Table, Vec } from '../deep-learning/transformer/kit';
import { LogitDotFig, PUSH_ATTENTION } from './ReadingVisuals';
import { Hot, ILLUSTRATIVE, Known, Note, num, TableNote } from './shared';

const lx = (l: number) => 70 + l * 62;

const WhenFig = () => (
  <Fig h={132} label="Residual stream đi qua 12 lớp. Chỉ sau lớp 11 ta mới thấy dự đoán Window 48.5%">
    <Arrow pts={[[20, 92], [880, 92]]} color="#94A3B8" width={6} />
    {Array.from({ length: 12 }, (_, l) => (
      <g key={l}>
        <path d={`M ${lx(l)} 82 V 102`} stroke="#94A3B8" strokeWidth={3} />
        <T x={lx(l)} y={124} size={14} weight={600} color={MUTED}>{l === 0 ? 'lớp 0' : l}</T>
        {l < 11 && <Box x={lx(l) - 24} y={22} w={48} h={40} t="?" dash />}
      </g>
    ))}
    <Box x={lx(11) - 26} y={12} w={134} h={56} t="Window" sub="48.5%" tone="blue" size={17} />
  </Fig>
);

const EarlyFig = () => (
  <Fig h={232} label="Sau lớp 3, lớp 7 và lớp 11, vector được đưa qua cùng Layer Norm và Unembedding để ra dự đoán. Đường ở lớp 11 là đường thật của mô hình">
    <Arrow pts={[[14, 32], [886, 32]]} color="#94A3B8" width={6} />
    {([['Lớp 3', 180], ['Lớp 7', 450], ['Lớp 11', 720]] as const).map(([t, x], i) => (
      <g key={t}>
        <Box x={x - 90} y={10} w={92} h={44} t={t} tone="gray" />
        <Down x={x + 40} y1={40} y2={92} width={i === 2 ? 3 : 2.2} dash={i === 2 ? undefined : '6 5'} />
        <Box x={x - 82} y={96} w={244} h={44} t="Layer Norm + Unembedding" tone="violet" dash={i < 2} strong={i === 2} />
        <Down x={x + 40} y1={144} y2={168} width={i === 2 ? 3 : 2.2} dash={i === 2 ? undefined : '6 5'} />
        <Box x={x - 40} y={172} w={160} h={48} t={i === 2 ? 'dự đoán thật' : 'dự đoán sớm'} tone={i === 2 ? 'gray' : 'blue'} dash={i < 2} />
      </g>
    ))}
  </Fig>
);

/** Toy rows of lesson 1.8, and what two layers write on the stream. */
const WINDOW = [0, 2, 1] as const;
const IS = [1, 0, 1] as const;
const PARTS = [['Embedding', [1, 0, 0]], ['Lớp A ghi', [0, 1, 0]], ['Lớp B ghi', [0, 1, 1]]] as const;
const SUMS = PARTS.map((_, i) => [0, 1, 2].map((k) => PARTS.slice(0, i + 1).reduce((s, [, v]) => s + v[k], 0)));
const dot = (a: readonly number[], b: readonly number[]) => a.reduce((s, v, i) => s + v * b[i], 0);
const text = (v: readonly number[]) => v.map((x) => num(x));

const SmallLensFig = () => (
  <Fig h={246} label="Vector 1, 0, 0 rồi 1, 1, 0 rồi 1, 2, 1. Logit của Window là 0, 2, 5, của is là 1, 1, 2. Xác suất của Window là 0.27, 0.73, 0.95">
    {SUMS.map((v, i) => {
      const x = 190 + i * 230;
      const [a, b] = [dot(v, WINDOW), dot(v, IS)];
      const p = Math.exp(a) / (Math.exp(a) + Math.exp(b));
      return (
        <g key={i}>
          <T x={x + 88} y={18} size={16}>{['Lúc đầu', 'Sau lớp A', 'Sau lớp B'][i]}</T>
          <Vec x={x} y={30} v={text(v)} tone="gray" />
          {i > 0 && <Arrow pts={[[x - 50, 53], [x - 6, 53]]} />}
          <T x={x + 88} y={118} size={19} color={DEEP_BLUE}>{num(a)}</T>
          <T x={x + 88} y={158} size={19} color={MUTED}>{num(b)}</T>
          <rect x={x + 8} y={184} width={110} height={20} rx={6} fill="#E8EDF3" />
          <rect x={x + 8} y={184} width={110 * p} height={20} rx={6} fill={DEEP_BLUE} />
          <T x={x + 128} y={200} size={16} anchor="start" color={DEEP_BLUE}>{p.toFixed(2)}</T>
        </g>
      );
    })}
    {([['vector', 59], ['logit "Window"', 118], ['logit "is"', 158], ['xác suất "Window"', 199]] as const).map(([t, y]) => <T key={t} x={160} y={y} anchor="end" size={15}>{t}</T>)}
    <Note y={238}>{ILLUSTRATIVE}, bỏ qua Layer Norm, softmax chỉ tính trên hai token này</Note>
  </Fig>
);

/** Logit lens after each of the 12 layers on the running sentence. */
const LENS = [['Oliver', 0], ['Oliver', 0], ['Oliver', 0], ['Oliver', 0], ["'s", 0], ["'s", 0], ["'s", 0], ["'s", 0], ["'s", 0], ["'s", 0.1], ['Window', 0.98], ['Window', 0.49]] as const;
const LENS_RANK = [29002, 31128, 28670, 20612, 20584, 16560, 6902, 105, 102, 2, 1, 1];

const LensFig = () => (
  <Fig h={242} label="Dự đoán đứng đầu sau từng lớp: Oliver ở lớp 0 đến 3, 's ở lớp 4 đến 9, Window ở lớp 10 và 11. Xác suất của Window là 0.10, 0.98, 0.49 ở lớp 9, 10, 11">
    <T x={12} y={18} anchor="start" color={MUTED}>token đứng đầu sau từng lớp</T>
    {LENS.map(([t, p], l) => {
      const x = 12 + l * 73;
      const on = t === 'Window';
      return (
        <g key={l}>
          <Box x={x} y={30} w={69} h={40} t={t} tone={on ? 'blue' : 'gray'} size={14.5} />
          <rect x={x + 14} y={188 - p * 86} width={41} height={Math.max(2, p * 86)} rx={4} fill={on ? DEEP_BLUE : '#CBD5E1'} />
          <T x={x + 34} y={180 - p * 86} weight={600} color={on ? DEEP_BLUE : MUTED}>{p ? p.toFixed(2) : '0'}</T>
          <T x={x + 34} y={210} size={14} weight={600} color={MUTED}>{l === 0 ? 'lớp 0' : l}</T>
        </g>
      );
    })}
    <Note y={238}>Cột là xác suất của "Window"</Note>
  </Fig>
);

/** Why the lens starts by answering with the word it reads: GPT-2 uses one table for reading and for answering. */
const TiedFig = () => (
  <Fig h={140} label="Hàng Oliver trong bảng embedding thành vector đầu tiên. Đo vector đó bằng chính bảng này thì hàng Oliver ra điểm cao nhất, xác suất gần 1">
    <Box x={14} y={66} w={210} h={60} t="Bảng embedding" sub={'lấy hàng "Oliver"'} tone="pink" size={16} />
    <Arrow pts={[[230, 96], [276, 96]]} />
    <Box x={282} y={66} w={176} h={60} t={'vector đầu tiên'} sub="chưa qua lớp nào" tone="gray" size={16} />
    <Arrow pts={[[464, 96], [510, 96]]} />
    <Box x={516} y={66} w={210} h={60} t="Bảng unembedding" sub="đo với mọi hàng" tone="violet" size={16} />
    <Arrow pts={[[732, 96], [772, 96]]} />
    <Box x={778} y={66} w={112} h={60} t="Oliver" sub="gần 100%" tone="blue" size={17} />
    <path d="M 119 60 V 32 H 621 V 60" fill="none" stroke="#94A3B8" strokeWidth={2} strokeDasharray="6 5" />
    <T x={370} y={22} size={15.5} color={MUTED}>trong GPT-2, hai bảng này là một</T>
  </Fig>
);

const RankFig = () => {
  const py = (r: number) => 36 + (Math.log10(r) / Math.log10(50257)) * 194;
  const px = (l: number) => 130 + l * 63;
  return (
    <Fig h={306} label="Thứ hạng của Window sau từng lớp. Từ 6 902 ở lớp 6 nhảy lên 105 ở lớp 7, rồi hạng 1 từ lớp 10">
      <path d="M 100 20 V 236 H 860" fill="none" stroke="#94A3B8" strokeWidth={1.8} />
      {([[1, 'hạng 1'], [100, '100'], [10000, '10 000']] as const).map(([r, t]) => <T key={t} x={90} y={py(r) + 5} anchor="end" weight={600} color={MUTED}>{t}</T>)}
      {LENS_RANK.map((_, l) => <T key={l} x={px(l)} y={256} weight={600} color={l === 7 ? DEEP_BLUE : MUTED}>{l}</T>)}
      <T x={860} y={276} anchor="end" weight={600} color={MUTED}>sau lớp</T>
      <path d={LENS_RANK.map((r, l) => `${l ? 'L' : 'M'} ${px(l)} ${py(r)}`).join(' ')} fill="none" stroke="#94A3B8" strokeWidth={3} />
      {LENS_RANK.map((r, l) => <circle key={l} cx={px(l)} cy={py(r)} r={l === 7 ? 8 : 5} fill={l === 7 ? DEEP_BLUE : '#94A3B8'} />)}
      <T x={px(6) - 12} y={py(6902) + 28} color={MUTED}>6 902</T>
      <T x={px(7) - 14} y={py(105) - 10} anchor="end" color={DEEP_BLUE}>105</T>
      <T x={px(10)} y={py(1) - 14} color={MUTED}>1</T>
      <Note y={298}>Hạng 1 nằm trên cùng, mỗi vạch cách nhau 100 lần</Note>
    </Fig>
  );
};

/** Logits minus the vocabulary mean, read after layer 10 and after layer 11, and the two Layer Norm divisors. */
const DropFig = () => {
  const rows = [['Sau lớp 10', 25.6, 19.2, '8.5'], ['Sau lớp 11', 16, 14.2, '16.8']] as const;
  return (
    <Fig h={236} label="Sau lớp 10, Window có 25.6 và is có 19.2, cách nhau 6.4. Sau lớp 11 là 16.0 và 14.2, cách nhau 1.8. Số chia của Layer Norm tăng từ 8.5 lên 16.8">
      {([[190, 'logit, đã trừ trung bình', 'start'], [650, 'khoảng cách', 'middle'], [790, 'Layer Norm chia cho', 'middle']] as const).map(([x, t, a]) => <T key={t} x={x} y={18} anchor={a} size={14.5} color={MUTED}>{t}</T>)}
      {rows.map(([t, a, b, sd], i) => {
        const y = 36 + i * 88;
        return (
          <g key={t}>
            <T x={24} y={y + 38} anchor="start" size={16}>{t}</T>
            {([['Window', a, DEEP_BLUE], ['is', b, '#94A3B8']] as const).map(([w, v, c], k) => (
              <g key={w}>
                <T x={180} y={y + 22 + k * 32} anchor="end" size={15}>{w}</T>
                <rect x={190} y={y + 4 + k * 32} width={v * 13} height={24} rx={6} fill={c} />
                <T x={198 + v * 13} y={y + 22 + k * 32} anchor="start" size={15}>{v.toFixed(1)}</T>
              </g>
            ))}
            <T x={650} y={y + 40} size={20} weight={800} color={DEEP_BLUE}>{(a - b).toFixed(1)}</T>
            <T x={790} y={y + 40} size={20} weight={i ? 800 : 500} color={i ? DEEP_BLUE : DARK_INK}>{sd}</T>
          </g>
        );
      })}
      <Note y={226}>Chỉ chia cho số gấp đôi thì khoảng cách còn 3.2, phần còn lại do lớp 11 đẩy "is"</Note>
    </Fig>
  );
};

const TunedFig = () => {
  const y2 = 118;
  return (
    <Fig h={230} label="Logit lens đọc thẳng vector ở một lớp giữa. Tuned lens nhân vector đó với một ma trận riêng của lớp rồi mới đọc">
      {([['Logit lens', 14], ['Tuned lens', y2]] as const).map(([t, y]) => (
        <g key={t}>
          <T x={12} y={y + 32} anchor="start" size={16} color={MUTED}>{t}</T>
          <Box x={120} y={y} w={170} h={52} t="vector ở lớp giữa" tone="gray" />
          <Box x={600} y={y} w={140} h={52} t="Unembedding" tone="violet" />
          <Arrow pts={[[744, y + 26], [780, y + 26]]} />
          <Box x={784} y={y} w={104} h={52} t="logit" tone="gray" size={16} />
        </g>
      ))}
      <Arrow pts={[[294, 40], [596, 40]]} />
      <Arrow pts={[[294, y2 + 26], [326, y2 + 26]]} />
      <Box x={330} y={y2 - 6} w={228} h={64} t="nhân ma trận của lớp đó" sub="input 768 số, output 768 số" tone="blue" size={14.5} />
      <Arrow pts={[[562, y2 + 26], [596, y2 + 26]]} />
      <Note y={204}>Ngoài ma trận còn cộng thêm một vector, cũng được train</Note>
    </Fig>
  );
};

/** Same numbers as SmallLensFig, read part by part. */
const PartsFig = () => (
  <Fig h={260} label="Đọc tổng sau từng bước được 0, 2, 5. Đọc riêng từng phần được 0, cộng 2, cộng 3, tổng cũng là 5">
    {PARTS.map(([t, part], i) => {
      const x = 190 + i * 236;
      return (
        <g key={t}>
          <T x={x + 88} y={18} size={16}>{t}</T>
          <Vec x={x} y={28} v={text(part)} tone={i ? 'gray' : 'pink'} />
          <T x={x + 88} y={104} size={22} weight={800} color={DEEP_BLUE}>{i ? `+${dot(part, WINDOW)}` : dot(part, WINDOW)}</T>
          <Vec x={x} y={142} v={text(SUMS[i])} tone="gray" />
          <T x={x + 88} y={218} size={22} color={MUTED}>{dot(SUMS[i], WINDOW)}</T>
        </g>
      );
    })}
    <T x={172} y={58} anchor="end">phần vừa ghi</T>
    <T x={172} y={102} anchor="end" color={DEEP_BLUE}>đọc riêng phần đó</T>
    <T x={172} y={172} anchor="end">tổng tới lúc này</T>
    <T x={172} y={216} anchor="end" color={MUTED}>logit lens</T>
    <Note y={254}>Logit của "Window", 0 + 2 + 3 = 5. {ILLUSTRATIVE}</Note>
  </Fig>
);

/** Push of "Window" by each head of layer 7 at the last token. */
const PUSH7 = [-0.05, 0.27, 0.79, -0.04, 0.02, -0.01, -0.06, 0.08, 0.01, -0.02, 1.02, 0.05];
const HeadPushFig = () => {
  const zero = 176;
  return (
    <Fig h={244} label="Trong 12 head của lớp 7, head 7.10 đẩy Window 1.02, head 7.2 đẩy 0.79, head 7.1 đẩy 0.27, các head còn lại gần 0">
      <path d={`M 90 ${zero} H 830`} stroke="#94A3B8" strokeWidth={1.8} />
      {PUSH7.map((v, h) => {
        const x = 110 + h * 60;
        const big = v > 0.2;
        return (
          <g key={h}>
            <rect x={x} y={v > 0 ? zero - v * 130 : zero} width={42} height={Math.max(2, Math.abs(v) * 130)} rx={5} fill={h === 10 ? DEEP_BLUE : '#CBD5E1'} />
            {big && <T x={x + 21} y={zero - v * 130 - 8} size={15.5} weight={h === 10 ? 800 : 500} color={h === 10 ? DEEP_BLUE : DARK_INK}>{`+${v.toFixed(2)}`}</T>}
            <T x={x + 21} y={206} size={14} weight={h === 10 ? 800 : 500} color={h === 10 ? DEEP_BLUE : MUTED}>{`7.${h}`}</T>
          </g>
        );
      })}
      <Note y={236}>{`Cộng cả 12 head được khoảng ${PUSH_ATTENTION[7].toFixed(1)}, bằng cột Attention lớp 7 ở bài 1.8`}</Note>
    </Fig>
  );
};

export const LENS_SLIDES = {
  'll-when': slide(<>Bài 1.8 cho biết khối nào đẩy "Window" lên. Còn một điều chưa biết là trong 12 lớp, GPT-2 bắt đầu nghiêng về "Window" <B>từ lớp nào</B>.</>, <WhenFig />),
  'll-remind': slide(<>Nhắc lại bài 1.8. Sau lớp cuối, mô hình lấy tích vô hướng của vector với <B>hàng của từng token</B> trong bảng unembedding để ra logit.</>, <LogitDotFig />),
  'll-early': slide(<>Vector ở giữa nằm trên cùng residual stream, nên cũng đo được bằng chính bảng đó. Ta đọc <B>như thể mô hình dừng ở đây</B>. Cách này gọi là logit lens.</>, <EarlyFig />),
  'll-small': slide(<>Lấy lại vector ba số. Mỗi lớp cộng thêm một phần, và logit của "Window" <B>tăng dần</B> từ 0 lên 5.</>, <SmallLensFig />),
  'll-gpt2': slide(<>Đây là logit lens trên câu Oliver. "Window" chỉ lên đầu <B>sau lớp 10</B>. Bốn trang sau giải thích từng đoạn của hình này.</>, <LensFig />),
  'll-first': slide(<>Sau bốn lớp đầu, token đứng đầu vẫn là <B>chính token đang đọc</B>. Vector lúc này còn gần embedding, mà GPT-2 dùng chung một bảng cho embedding và unembedding.</>, <TiedFig />),
  'll-mid': slide(<>Từ lớp 4 đến lớp 9, token đứng đầu là 's, một chữ <B>hay đứng sau tên người</B>. Nếu chỉ nhìn token đứng đầu, ta chưa thấy dấu hiệu nào của "Window".</>, (
    <Fig h={172} label="Sau lớp 6, 's được 0.90, was 0.02, is 0.01">
      <Bars x={150} y={6} labelW={90} w={440} h={34} gap={12} best={0} items={[["'s", 0.9], ['was', 0.02], ['is', 0.01]]} />
      <Note y={164}>Xác suất đọc sau lớp 6. Chữ 's nghĩa là của, như trong "Oliver's friend"</Note>
    </Fig>
  )),
  'll-rank': slide(<>Xác suất gần 0 thì không thấy được gì đang lớn lên. Nhìn <B>thứ hạng</B> thì thấy ngay ở lớp 7, "Window" đã nhảy từ hạng 6 902 lên hạng 105.</>, <RankFig />),
  'll-drop': slide(<>Lớp 11 đẩy "is" nhiều hơn "Window", và số mà Layer Norm chia cho cũng gấp đôi so với sau lớp 10. <B>Hai logit gần nhau lại</B>, nên xác suất còn 0.49.</>, <DropFig />),
  'll-other': slide(<>Logit lens không dùng tốt cho mọi mô hình. Với Qwen2.5-0.5B, một mô hình 24 lớp, nó đọc ra <B>token không liên quan</B> cho tới gần lớp cuối.</>, (
    <div>
      <Table size={16} head={['Sau lớp', 'Token đứng đầu', 'Thứ hạng của "Window"']} rows={[
        ['6', '糖尿', '127 500'], ['12', 'etcode', '87 426'], ['18', '‛', '16 083'], ['20', 'abad', '99'], [<Hot key="l">21</Hot>, <Hot key="w">Window</Hot>, <Hot key="r">1</Hot>],
      ]} />
      <TableNote>Đọc ra token lạ không có nghĩa là lớp đó không làm gì</TableNote>
    </div>
  )),
  'll-tuned': slide(<>Belrose và cộng sự (2023) sửa bằng <B>tuned lens</B>. Trước khi đọc, họ nhân vector của mỗi lớp với một ma trận riêng, được train để ra gần giống dự đoán cuối cùng.</>, <TunedFig />),
  'll-parts': slide(<>Logit lens đọc cả tổng. Ta cũng có thể đọc riêng <B>phần vừa được ghi</B>, như khi chia logit ở bài 1.8. Cách này gọi là direct logit attribution.</>, <PartsFig />),
  'll-heads': slide(<>Khối Attention là tổng của 12 head, nên đọc riêng được từng head. Ở lớp 7, <B>head 7.10</B> đẩy "Window" nhiều nhất.</>, <HeadPushFig />),
  'll-known': slide(<>Ta đã biết "Window" lộ ra <B>ở lớp nào</B> và đọc được phần của từng head.</>, (
    <Known rows={[
      ['"Window" nhảy hạng ở lớp 7, đứng đầu từ lớp 10', 'Head nào ở các lớp đó đẩy nhiều nhất (lab 2.5)'],
      ['Đọc được phần một head ghi ra', 'Vì sao head đó ghi như vậy (bài 2.7)'],
      ['Logit lens chỉ thấy thứ liên quan tới token kế tiếp', 'Các lớp đầu ghi gì cho lớp sau dùng (chương 3)'],
    ]} />
  )),
  'll-sources': slide(<>Các số được đo trên GPT-2 small và Qwen2.5-0.5B. Hai cách đọc lấy từ các nguồn sau.</>, <Sources items={[
    ['nostalgebraist, 2020', 'interpreting GPT: the logit lens'],
    ['Belrose và cộng sự, 2023', 'Eliciting Latent Predictions from Transformers with the Tuned Lens'],
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits. Chia logit của một token cho từng khối'],
  ]} />),
};
