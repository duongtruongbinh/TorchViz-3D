// The Perplexity lesson: one sentence scored by GPT-2, filled in a little more on each page.
import { Arrow, B, Box, DEEP_BLUE, Down, Fig, MUTED, percent, slide, T, Table, TONES } from './kit';
import {
  averageLoss, CAPITAL_LOGS, GPT2_VOCAB, perplexity, sentenceProbability, THANKS, THANKS_SHORT, THANKS_SHUFFLED, VIETNAMESE,
} from './perplexityNumbers';

type Sentence = { first: string; tokens: readonly string[]; logs: readonly number[] };

const W = 112;
const STEP = 124;
const at = (i: number) => 22 + i * STEP;
const share = (log: number) => { const p = Math.exp(log); return p < 0.001 ? '< 0.1%' : percent(p, 1); };
const spaced = (n: number) => Math.round(n).toLocaleString('en-US').replaceAll(',', ' ');
const small = (v: number, digits: number) => v.toFixed(digits);

/** One sentence as a row of tokens, with the probability of each scored token below it. */
function Row({ s, y, ask, loss }: { s: Sentence; y: number; ask?: boolean; loss?: boolean }) {
  return (
    <g>
      <Box x={at(0)} y={y} w={W} h={42} t={s.first} tone="gray" size={17} />
      <T x={at(0) + W / 2} y={y + 76} size={14} weight={600} color={MUTED}>không chấm</T>
      {s.tokens.map((t, i) => {
        const p = Math.exp(s.logs[i]);
        return (
          <g key={t}>
            <Box x={at(i + 1)} y={y} w={W} h={42} t={t} tone="green" size={17} />
            <rect x={at(i + 1)} y={y + 54} width={W} height="32" rx="9" fill={ask ? '#F1F5F9' : `rgba(32, 80, 137, ${(0.06 + 0.5 * p).toFixed(2)})`} />
            <T x={at(i + 1) + W / 2} y={y + 76} size={16} weight={700} color={ask ? MUTED : undefined}>{ask ? '??' : share(s.logs[i])}</T>
            {loss && <T x={at(i + 1) + W / 2} y={y + 116} size={16} weight={700} color={TONES.red.text}>{(-s.logs[i]).toFixed(2)}</T>}
          </g>
        );
      })}
      {loss && <T x={at(0) + W / 2} y={y + 116} size={15} weight={700} color={TONES.red.text}>loss</T>}
    </g>
  );
}

const right = at(6) + W;
const middle = (at(1) + right) / 2;

/** Bracket under the scored tokens that leads to one result box. */
function Result({ y, t, tone = 'blue', w = 420 }: { y: number; t: string; tone?: keyof typeof TONES; w?: number }) {
  return (
    <g>
      <path d={`M ${at(1)} ${y} v 10 H ${right} v -10`} fill="none" stroke="#94A3B8" strokeWidth="2" />
      <Down x={middle} y1={y + 10} y2={y + 38} />
      <Box x={middle - w / 2} y={y + 42} w={w} h={48} t={t} tone={tone} size={18} strong />
    </g>
  );
}

function Product() {
  return (
    <Fig h={214} label="Nhân sáu xác suất, cả câu được khoảng 0.000008">
      <Row s={THANKS} y={10} />
      <Result y={110} t={`nhân cả sáu số = ${small(sentenceProbability(THANKS.logs), 6)}`} />
    </Fig>
  );
}

function Lengths() {
  return (
    <Fig h={312} label="Câu ngắn có tích 0.0014, câu dài có tích 0.000008 dù ba từ đầu giống hệt">
      <Row s={THANKS_SHORT} y={14} />
      <Arrow pts={[[at(4), 36], [at(4) + 40, 36]]} />
      <Box x={at(4) + 50} y={12} w={right - at(4) - 50} h={48} t={`tích = ${small(sentenceProbability(THANKS_SHORT.logs), 4)}`} tone="blue" size={18} />
      <path d={`M ${at(0)} 126 H ${right}`} stroke="#E2E8F0" strokeWidth="2" />
      <Row s={THANKS} y={148} />
      <Box x={at(4) + 50} y={256} w={right - at(4) - 50} h={48} t={`tích = ${small(sentenceProbability(THANKS.logs), 6)}`} tone="orange" size={18} strong />
    </Fig>
  );
}

const TYPICAL = 1 / perplexity(THANKS.logs);
function Typical() {
  return (
    <Fig h={214} label="Lấy căn bậc sáu của tích, mỗi token được khoảng 14.2%">
      <Row s={THANKS} y={10} />
      <Result y={110} t={`căn bậc 6 của tích = ${percent(TYPICAL, 1)} mỗi token`} w={460} />
    </Fig>
  );
}

function Invert() {
  const choices = 7;
  return (
    <Fig h={286} label="Lấy một chia cho 14.2% được 7.05, giống như phân vân giữa bảy token ngang nhau">
      <Box x={60} y={10} w={240} h={50} t={`${percent(TYPICAL, 1)} mỗi token`} tone="sky" size={18} />
      <Arrow pts={[[308, 35], [420, 35]]} />
      <T x={364} y={24} size={15} weight={600} color={MUTED}>1 chia cho</T>
      <Box x={430} y={6} w={380} h={58} t={`Perplexity = ${perplexity(THANKS.logs).toFixed(2)}`} tone="blue" size={21} strong />
      {Array.from({ length: choices }, (_, i) => <Box key={i} x={at(i)} y={122} w={W} h={42} t={i ? '…' : 'từ đúng'} tone={i ? 'gray' : 'green'} size={16} />)}
      <T x={450} y={200} size={17} weight={600} color={MUTED}>như phải đoán giữa khoảng 7 token có khả năng ngang nhau</T>
      <T x={at(0)} y={256} anchor="start" size={16} weight={700} color={TONES.green.text}>Tốt nhất: 1, luôn chắc chắn và đúng</T>
      <T x={right} y={256} anchor="end" size={16} weight={700} color={TONES.orange.text}>{`Không biết gì: ${spaced(GPT2_VOCAB)}, đoán đều cả từ vựng`}</T>
    </Fig>
  );
}

function FromLoss() {
  return (
    <Fig h={250} label="Loss trung bình 1.95, e mũ 1.95 bằng 7.05">
      <Row s={THANKS} y={10} loss />
      <path d={`M ${at(1)} 142 v 10 H ${right} v -10`} fill="none" stroke="#94A3B8" strokeWidth="2" />
      <Down x={at(2) + W / 2} y1={152} y2={184} />
      <Box x={at(1)} y={188} w={W + STEP + 40} h={50} t={`trung bình ${averageLoss(THANKS.logs).toFixed(2)}`} tone="red" size={18} />
      <Arrow pts={[[at(3) + 48, 213], [at(4) + 32, 213]]} />
      <T x={at(3) + 102} y={202} size={16} weight={700} color={MUTED}>e mũ</T>
      <Box x={at(4) + 42} y={188} w={right - at(4) - 42} h={50} t={`Perplexity = ${perplexity(THANKS.logs).toFixed(2)}`} tone="blue" size={19} strong />
    </Fig>
  );
}

function Shuffled({ ask }: { ask?: boolean }) {
  return (
    <Fig h={312} label={ask ? 'Câu gốc có Perplexity 7.05, câu xáo trộn chưa biết' : 'Câu gốc có Perplexity 7.05, câu xáo trộn 8 736'}>
      <Row s={THANKS} y={6} />
      <T x={right} y={122} anchor="end" size={18} weight={800} color={DEEP_BLUE}>{`Perplexity ${perplexity(THANKS.logs).toFixed(2)}`}</T>
      <path d={`M ${at(0)} 142 H ${right}`} stroke="#E2E8F0" strokeWidth="2" />
      <Row s={THANKS_SHUFFLED} y={168} ask={ask} />
      <T x={right} y={290} anchor="end" size={18} weight={800} color={TONES.orange.text}>{`Perplexity ${ask ? '??' : spaced(perplexity(THANKS_SHUFFLED.logs))}`}</T>
    </Fig>
  );
}

function Capital() {
  return (
    <Fig h={216} label="GPT-2 cho câu sai Sydney Perplexity 111, thấp hơn câu đúng Canberra 126">
      {CAPITAL_LOGS.map(({ city, logs }, i) => {
        const y = 14 + i * 104;
        const good = city === 'Canberra';
        return (
          <g key={city}>
            <Box x={40} y={y} w={330} h={52} t="The capital of Australia is" tone="gray" size={18} />
            <Box x={382} y={y} w={140} h={52} t={city} tone={good ? 'green' : 'orange'} size={18} strong />
            <T x={452} y={y + 78} size={15} weight={700} color={TONES[good ? 'green' : 'orange'].text}>{good ? 'đúng' : 'sai'}</T>
            <Arrow pts={[[532, y + 26], [590, y + 26]]} />
            <Box x={600} y={y} w={250} h={52} t={`Perplexity ${spaced(perplexity(logs))}`} tone={good ? 'plain' : 'blue'} size={18} strong={!good} />
          </g>
        );
      })}
    </Fig>
  );
}

const power = (v: number) => {
  const e = Math.floor(Math.log10(v));
  return <>{(v / 10 ** e).toFixed(1)} × 10<sup>{String(e).replace('-', '−')}</sup></>;
};

/** Text of the scored tokens: [text, first token, how many tokens it takes]. GPT-2 has no token for "ọ" and spends three on it. */
const VIETNAMESE_TOKENS = [
  [['th', 0, 1], ['í', 1, 1], ['ch', 2, 1], ['h', 3, 1], ['ọ tốn 3 token', 4, 3], ['c', 7, 1], ['AI', 8, 1]],
  [['thích', 0, 1], ['học', 1, 1], ['AI', 2, 1]],
] as const;

export const PERPLEXITY_SLIDES = {
  'pp-question': slide(<>Mô hình viết chữ bằng cách đoán token tiếp theo. Ta cho nó đọc một câu có sẵn, rồi xem nó chấm <B>từng token đúng</B> bao nhiêu phần trăm.</>, (
    <Fig h={142} label="Câu Thank you very much for your help, xác suất của từng token chưa biết">
      <Row s={THANKS} y={10} ask />
      <T x={at(0)} y={132} anchor="start" size={15} weight={600} color={MUTED}>Token đầu không có gì đứng trước để đoán, nên không chấm.</T>
    </Fig>
  )),
  'pp-tokens': slide(<>Đây là số của <B>GPT-2</B>. Sau Thank you very, nó gần như chắc chắn token tiếp theo là much. Còn từ help cuối câu thì khó đoán hơn nhiều.</>, (
    <Fig h={110} label="Xác suất GPT-2 cho từng token: 2.2%, 6.6%, 99.2%, 47.0%, 25.5%, 4.7%"><Row s={THANKS} y={10} /></Fig>
  )),
  'pp-product': slide(<>Nhân các xác suất lại, ta được <B>xác suất của cả câu</B>. Con số rất nhỏ, vì có vô số câu khác cũng có thể được viết ra.</>, <Product />),
  'pp-length': slide(<>Cách này <B>bất công với câu dài</B>. Hai câu giống hệt ở phần đầu, nhưng câu dài phải nhân thêm ba số nhỏ hơn 1 nên tích nhỏ đi hơn một trăm lần.</>, <Lengths />),
  'pp-typical': slide(<>Vì vậy ta chia đều cho số token. Câu có sáu token được chấm thì lấy căn bậc sáu, ra <B>xác suất điển hình</B> của một token trong câu.</>, <Typical />),
  'pp-invert': slide(<>Lấy 1 chia cho số đó, ta được <B>Perplexity</B>. Nó cho biết mô hình đang phân vân giữa khoảng bao nhiêu token, nên càng thấp càng tốt.</>, <Invert />),
  'pp-loss': slide(<>Khi train, loss của mỗi token là âm log của xác suất. Lấy trung bình rồi tính e mũ, ta ra <B>đúng con số vừa rồi</B>, nên có thể đọc Perplexity thẳng từ loss.</>, <FromLoss />),
  'pp-guess': slide(<>Giờ giữ nguyên bảy từ đó nhưng <B>đảo thứ tự</B>. Bạn đoán Perplexity của GPT-2 sẽ tăng lên khoảng bao nhiêu?</>, <Shuffled ask />),
  'pp-shuffled': slide(<>Perplexity tăng từ 7 lên <B>hơn 8 700</B>. GPT-2 không đoán nổi token nào, tức là nó dựa vào thứ tự của câu chứ không chỉ các từ có mặt.</>, <Shuffled />),
  'pp-truth': slide(<>Perplexity thấp <B>không có nghĩa là đúng</B>. Thủ đô của Úc là Canberra, nhưng GPT-2 thấy câu có Sydney dễ đoán hơn.</>, <Capital />),
  'pp-tokenizer': slide(<>Hai mô hình phải <B>dùng chung tokenizer</B> thì mới so được. Sau từ Tôi, Qwen cho đoạn thích học AI xác suất cao hơn nhiều mà Perplexity lại tệ hơn.</>, (
    <Table head={['', 'GPT-2', 'Qwen2.5-0.5B-Instruct']} hl={2} size={17} rows={[
      ['Số token được chấm', VIETNAMESE.gpt2.length, VIETNAMESE.qwen.length],
      ['Xác suất cả đoạn', power(sentenceProbability(VIETNAMESE.gpt2)), power(sentenceProbability(VIETNAMESE.qwen))],
      ['Perplexity', spaced(perplexity(VIETNAMESE.gpt2)), spaced(perplexity(VIETNAMESE.qwen))],
    ]} />
  )),
  'pp-why-tokenizer': slide(<>GPT-2 cắt đoạn này thành nhiều token ngắn. Token nằm giữa một từ dễ đoán hơn nên <B>kéo trung bình xuống</B>, dù xác suất cả đoạn thấp hơn hẳn.</>, (
    <Fig h={226} label="GPT-2 chấm 9 token, Qwen chấm 3 token cho cùng một đoạn">
      {([['GPT-2', VIETNAMESE.gpt2, 'orange'], ['Qwen2.5', VIETNAMESE.qwen, 'blue']] as const).map(([name, logs, tone], k) => {
        const w = 720 / logs.length;
        const y = 34 + k * 114;
        return (
          <g key={name}>
            <T x={132} y={y + 30} anchor="end" size={17} weight={800}>{name}</T>
            {VIETNAMESE_TOKENS[k].map(([t, from, span]) => <T key={from} x={150 + (from + span / 2) * w - 3} y={y - 10} size={16} weight={700}>{t}</T>)}
            {logs.map((v, i) => <Box key={i} x={150 + i * w} y={y} w={w - 6} h={48} t={share(v)} tone={tone} size={logs.length > 5 ? 14 : 17} rx={9} />)}
          </g>
        );
      })}
    </Fig>
  )),
};
