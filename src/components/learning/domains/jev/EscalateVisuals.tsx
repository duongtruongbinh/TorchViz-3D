// Lessons 3.3 and 3.4: accept the answers the cheap chooser is sure of, pass the rest to something stronger.
// Numbers of Jev and GPT-6: arXiv 2609.26550v6 (Sections 5, 7, 8, Tables 1, 4, 29, 34, 35). Lab numbers: escalateData.ts.
import { useState } from 'react';
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Fig, MUTED, slide, Sources, T, TONES, type SlideFn } from '../llm-ai-engineering/transformer/kit';
import { Slider } from './Demo';
import { LAB } from './escalateData';
import { EASY_TEAM, TICKET } from './jevNumbers';
import { LabStart } from './Lab';
import { Anchor, EASY_TICKET, HARD_TICKET, Message, Note } from './Ticket';

const RED = TONES.red.stroke;
const PALE = '#E2E8F0';

const UnsureFig = () => (
  <Fig h={296} label="Jev chọn Thanh toán với xác suất 0.54. Chương trình làm theo luôn, hay hỏi thêm bên khác?">
    <Anchor answers={TICKET.team} hot={[2]} model="Jev" />
    <Arrow pts={[[694, 184], [694, 206], [470, 206], [470, 226]]} color={DEEP_BLUE} />
    <T x={150} y={260} anchor="start" size={17}>Chương trình</T>
    <Box x={270} y={232} w={250} h={46} t="Giao luôn cho Thanh toán" size={17} />
    <T x={546} y={260} size={16} weight={500} color={MUTED}>hay</T>
    <Box x={572} y={232} w={210} h={46} t="Hỏi thêm bên khác" size={17} />
    <T x={812} y={262} size={22} weight={800} color={DEEP_BLUE}>??</T>
  </Fig>
);

/** 100 squares, the first `good` of them right. */
const Hundred = ({ x, y, good, hot }: { x: number; y: number; good: number; hot?: boolean }) => (
  <g>
    {Array.from({ length: 100 }, (_, i) => (
      <rect key={i} x={x + (i % 10) * 20} y={y + Math.floor(i / 10) * 20} width={17} height={17} rx={4} fill={i < good ? (hot ? DEEP_BLUE : '#94A3B8') : TONES.red.fill} stroke={i < good ? undefined : RED} strokeWidth={1.4} opacity={i < good ? 0.8 : 1} />
    ))}
  </g>
);
const WrongMoreFig = () => (
  <Fig h={272} label="Dưới 0.6, cứ 100 câu Jev đúng khoảng 55. Ở mức 1.00, cứ 100 câu đúng khoảng 98">
    {([['Jev chắc dưới 0.60', 55, '55.1%', '214 lần chấm'], ['Jev chắc 1.00', 98, '97.8%', '2 332 lần chấm']] as const).map(([t, good, p, n], i) => {
      const x = 60 + i * 440;
      return (
        <g key={t}>
          <Hundred x={x} y={40} good={good} hot={i === 1} />
          <T x={x + 98} y={24} size={17} weight={700}>{t}</T>
          <T x={x + 222} y={118} anchor="start" size={15} weight={500} color={MUTED}>đúng</T>
          <T x={x + 222} y={152} anchor="start" size={32} weight={800} color={i ? DEEP_BLUE : TONES.red.text}>{p}</T>
          <T x={x + 222} y={180} anchor="start" size={15} weight={500} color={MUTED}>{`trong ${n}`}</T>
        </g>
      );
    })}
    <Note y={266}>Mỗi hình vẽ 100 ô theo tỉ lệ, ô đỏ là lần chấm sai</Note>
  </Fig>
);

const RuleFig = () => (
  <Fig h={316} label="Ngưỡng 0.90. Tin dễ được 1.00 nên nhận luôn. Tin khó được 0.54 nên chuyển cho LLM mạnh hơn hoặc một người">
    <rect x={518} y={34} width={12} height={226} rx={6} fill={DEEP_BLUE} />
    <T x={524} y={22} size={17} weight={800} color={DEEP_BLUE}>Ngưỡng 0.90</T>
    {([
      [EASY_TICKET, EASY_TEAM[0], 'Nhận luôn', 'giao cho Đổi trả', 30],
      [HARD_TICKET, TICKET.team[2], 'Chuyển tiếp', 'LLM mạnh hơn, hoặc người', 154],
    ] as const).map(([lines, [team, p], t, sub, y], i) => {
      const mid = y + 58;
      return (
        <g key={team}>
          <Message x={6} y={y} w={338} lines={lines} size={16} />
          <Arrow pts={[[350, mid], [382, mid]]} />
          <T x={444} y={mid - 4} size={24} weight={800}>{p.toFixed(2)}</T>
          <T x={444} y={mid + 20} size={15} weight={500} color={MUTED}>{team}</T>
          {i === 0
            ? <Arrow pts={[[498, mid], [604, mid]]} color={DEEP_BLUE} width={3} />
            : <Arrow pts={[[498, mid], [508, mid], [508, 272], [574, 272], [574, mid], [604, mid]]} color="#94A3B8" width={2.6} dash="7 5" />}
          <Box x={612} y={mid - 34} w={270} h={68} t={t} sub={sub} tone={i ? 'plain' : 'blue'} size={18} />
        </g>
      );
    })}
    <Note y={308}>Ngưỡng 0.90 chỉ là ví dụ. Lát nữa sẽ chọn ngưỡng theo cái giá phải trả khi sai</Note>
  </Fig>
);

/** Accuracy of the two models, on a scale that starts at 60. */
const at60 = (v: number, w: number) => ((v - 60) / 40) * w;
const WorthFig = () => (
  <Fig h={272} label="Câu Jev chắc từ 0.90: Jev đúng 94.7, GPT-6 đúng 94.4. Câu Jev chắc dưới 0.90: Jev đúng 67.7, GPT-6 đúng 75.0">
    {([['Jev chắc từ 0.90', '3 744 lần chấm', 94.7, 94.4, 'gần như bằng nhau'], ['Jev chắc dưới 0.90', '1 106 lần chấm', 67.7, 75, 'GPT-6 hơn 7 điểm']] as const).map(([t, n, jev, gpt, say], i) => {
      const y = 12 + i * 122;
      return (
        <g key={t}>
          <T x={20} y={y + 36} anchor="start" size={17} weight={700}>{t}</T>
          <T x={20} y={y + 60} anchor="start" size={15} weight={500} color={MUTED}>{n}</T>
          {([['Jev', jev], ['GPT-6 Astra', gpt]] as const).map(([m, v], k) => (
            <g key={m}>
              <T x={300} y={y + 26 + k * 42} anchor="end" size={16}>{m}</T>
              <rect x={312} y={y + 4 + k * 42} width={at60(v, 320)} height={32} rx={8} fill={i && k ? DEEP_BLUE : '#94A3B8'} opacity={i && k ? 0.85 : 0.55} />
              <T x={322 + at60(v, 320)} y={y + 26 + k * 42} anchor="start" size={17} weight={i && k ? 800 : 600} color={i && k ? DEEP_BLUE : DARK_INK}>{`${v.toFixed(1)}%`}</T>
            </g>
          ))}
          <T x={800} y={y + 46} size={17} weight={i ? 800 : 500} color={i ? DEEP_BLUE : MUTED}>{say}</T>
        </g>
      );
    })}
    <path d="M 20 118 H 880" stroke={PALE} strokeWidth={1.6} />
    <Note y={266}>Tỉ lệ đúng, thanh bắt đầu từ 60%. GPT-6 Astra chạy ở mức suy luận thấp</Note>
  </Fig>
);

/** Table 4 (replayed from saved answers) and Table 37 (live). */
const RUNS = [
  ['Tính từ kết quả đã có', '1 610 lần chấm', 92.5, 93.4, 41],
  ['Chạy thật', '510 lần chấm', 93.1, 92.5, 57],
] as const;
const ResultFig = () => (
  <Fig h={264} label={RUNS.map(([t, n, gpt, both, fee]) => `${t}, ${n}: chỉ GPT-6 Astra đúng ${gpt}%, Jev rồi GPT-6 đúng ${both}%, tốn ${fee}% tiền`).join('. ')}>
    <rect x={424} y={2} width={176} height={222} rx={14} fill={TONES.blue.fill} />
    {([['Chỉ dùng', 'GPT-6 Astra', 332], ['Jev, không chắc', 'thì hỏi GPT-6', 512], ['Tiền, so với', 'chỉ dùng GPT-6', 740]] as const).map(([a, b, x], i) => (
      <g key={a}>
        <T x={x} y={26} size={15.5} weight={i === 1 ? 800 : 500} color={i === 1 ? DEEP_BLUE : MUTED}>{a}</T>
        <T x={x} y={46} size={15.5} weight={i === 1 ? 800 : 500} color={i === 1 ? DEEP_BLUE : MUTED}>{b}</T>
      </g>
    ))}
    {RUNS.map(([t, n, gpt, both, fee], i) => {
      const y = 64 + i * 82;
      return (
        <g key={t}>
          <path d={`M 16 ${y} H 884`} stroke={PALE} strokeWidth={1.6} />
          <T x={20} y={y + 36} anchor="start" size={18} weight={700}>{t}</T>
          <T x={20} y={y + 59} anchor="start" size={15} weight={500} color={MUTED}>{n}</T>
          <T x={332} y={y + 50} size={26} weight={600}>{`${gpt}%`}</T>
          <T x={512} y={y + 50} size={28} weight={800} color={DEEP_BLUE}>{`${both}%`}</T>
          <rect x={632} y={y + 27} width={190} height={28} rx={8} fill="#F1F5F9" />
          <rect x={632} y={y + 27} width={1.9 * fee} height={28} rx={8} fill={DEEP_BLUE} opacity={0.85} />
          <T x={834} y={y + 48} anchor="start" size={19} weight={800} color={DEEP_BLUE}>{`${fee}%`}</T>
        </g>
      );
    })}
    <Note y={254}>Tỉ lệ đúng, ngưỡng 0.90. Jev được hỏi hai lần, đổi chỗ hai câu trả lời rồi lấy trung bình</Note>
  </Fig>
);

/** Table 35, 400 held-out pairs of PPE, two-order gate. GPT-6 alone 88.2. */
const CASES = [
  ['0.60', 'Quá thấp', 12, 80.5, 14, 'nhận cả câu sai'],
  ['0.95', 'Vừa', 68, 88.2, 69, 'bằng GPT-6'],
  ['0.99', 'Quá cao', 86, 88.2, 89, 'không đúng thêm'],
] as const;
const TwoEndsFig = () => (
  <Fig h={290} label={CASES.map((c) => `Ngưỡng ${c[0]}, ${c[1]}: chuyển ${c[2]}%, đúng ${c[3]}%, tốn ${c[4]}% tiền`).join('. ')}>
    {['Ngưỡng', 'Chuyển đi', 'Cả hệ thống đúng', 'Tiền, so với GPT-6'].map((t, i) => <T key={t} x={[88, 308, 552, 768][i]} y={20} size={15} weight={500} color={MUTED}>{t}</T>)}
    {CASES.map(([cut, t, sent, acc, fee, say], i) => {
      const y = 36 + i * 74;
      const hot = i === 1;
      const bad = i === 0 ? 'acc' : i === 2 ? 'fee' : '';
      return (
        <g key={cut}>
          {hot && <rect x={8} y={y - 2} width={884} height={66} rx={14} fill={TONES.blue.fill} />}
          <T x={88} y={y + 28} size={24} weight={800} color={hot ? DEEP_BLUE : DARK_INK}>{cut}</T>
          <T x={88} y={y + 50} size={15} weight={500} color={hot ? DEEP_BLUE : MUTED}>{t}</T>
          <rect x={208} y={y + 16} width={160} height={28} rx={8} fill={hot ? '#FFFFFF' : '#F1F5F9'} />
          <rect x={208} y={y + 16} width={1.6 * sent} height={28} rx={8} fill={hot ? DEEP_BLUE : '#94A3B8'} opacity={hot ? 0.85 : 0.6} />
          <T x={380} y={y + 37} anchor="start" size={17} weight={600}>{`${sent}%`}</T>
          <T x={552} y={y + 30} size={23} weight={800} color={bad === 'acc' ? TONES.red.text : hot ? DEEP_BLUE : DARK_INK}>{`${acc}%`}</T>
          <T x={552} y={y + 52} size={14.5} weight={500} color={MUTED}>{say}</T>
          <rect x={672} y={y + 16} width={150} height={28} rx={8} fill={hot ? '#FFFFFF' : '#F1F5F9'} />
          <rect x={672} y={y + 16} width={1.5 * fee} height={28} rx={8} fill={bad === 'fee' ? RED : hot ? DEEP_BLUE : '#94A3B8'} opacity={hot ? 0.85 : 0.6} />
          <T x={832} y={y + 37} anchor="start" size={17} weight={600}>{`${fee}%`}</T>
        </g>
      );
    })}
    <Note y={282}>400 lần chấm thuộc năm bộ câu khó. GPT-6 một mình đúng 88.2%</Note>
  </Fig>
);

const TASKS = [
  ['Chọn câu trả lời tốt hơn', 'RewardBench', 0],
  ['Câu trả lời có đúng tài liệu', 'HaluEval', 11],
  ['Toán, code, suy luận', 'JudgeBench', 90],
] as const;
const LocalFig = () => (
  <Fig h={248} label={TASKS.map(([t, , v]) => `${t}: phải chuyển ${v}%`).join('. ')}>
    {TASKS.map(([t, set, v], i) => {
      const y = 10 + i * 70;
      return (
        <g key={set}>
          <T x={290} y={y + 22} anchor="end" size={17} weight={600}>{t}</T>
          <T x={290} y={y + 43} anchor="end" size={14} weight={500} color={MUTED}>{set}</T>
          <rect x={310} y={y + 6} width={440} height={38} rx={10} fill="#F1F5F9" />
          <rect x={310} y={y + 6} width={Math.max(5, 4.4 * v)} height={38} rx={10} fill={DEEP_BLUE} opacity={0.85} />
          <T x={768} y={y + 34} anchor="start" size={24} weight={800} color={DEEP_BLUE}>{`${v}%`}</T>
        </g>
      );
    })}
    <Note y={240}>Phần phải chuyển cho GPT-6 để kém nó không quá nửa điểm</Note>
  </Fig>
);

/** Table 34, 100 pairs of PPE: points behind GPT-6. The 95% bound of 0.90 is 4.31 points. */
const TRIALS = [['0.50', 12.5], ['0.60', 12], ['0.70', 8], ['0.80', 4], ['0.90', 2], ['0.95', 0], ['0.99', 0]] as const;
const HundredLabelsFig = () => (
  <Fig h={286} label={TRIALS.map(([cut, behind]) => `Ngưỡng ${cut}: ${behind ? `kém GPT-6 ${behind} điểm` : 'bằng GPT-6'}`).join('. ')}>
    <rect x={667} y={6} width={102} height={242} rx={14} fill={TONES.blue.fill} />
    <T x={116} y={35} anchor="end" size={15} weight={500} color={MUTED}>Ngưỡng</T>
    <T x={116} y={68} anchor="end" size={15} weight={500} color={MUTED}>Kém GPT-6</T>
    <path d="M 128 54 H 884" stroke="#94A3B8" strokeWidth={1.8} />
    {TRIALS.map(([cut, behind], i) => {
      const x = 178 + i * 108;
      const hot = i === 5;
      return (
        <g key={cut}>
          <T x={x} y={37} size={hot ? 21 : 18} weight={hot ? 800 : 500} color={hot ? DEEP_BLUE : DARK_INK}>{cut}</T>
          {behind > 0 && <rect x={x - 28} y={55} width={56} height={behind * 12} rx={5} fill={RED} opacity={i === 4 ? 0.45 : 0.75} />}
          <T x={x} y={behind ? 76 + behind * 12 : 84} size={16} weight={hot ? 800 : 600} color={behind ? TONES.red.text : hot ? DEEP_BLUE : MUTED}>{behind ? `${behind} điểm` : 'bằng'}</T>
          {hot && <T x={x} y={150} size={17} weight={800} color={DEEP_BLUE}>Chọn</T>}
          {hot && <T x={x} y={174} size={14.5} weight={500} color={DEEP_BLUE}>thấp nhất</T>}
          {hot && <T x={x} y={193} size={14.5} weight={500} color={DEEP_BLUE}>mà an toàn</T>}
        </g>
      );
    })}
    <Note y={276}>Không chọn 0.90: mới thử 100 câu nên khi dùng thật có thể kém tới hơn 4 điểm</Note>
  </Fig>
);

const STAKES = [
  { act: 'Giao tin cho Thanh toán', why: 'sai thì chuyển lại, tốn 6 đô', cut: 0.5, say: 'Nhận luôn', loss: '0.46 × 6 = 2.8 < 3 đô' },
  { act: 'Hoàn 120 đô cho khách', why: 'sai thì mất 120 đô', cut: 0.98, say: 'Hỏi người', loss: '0.46 × 120 = 55 > 3 đô' },
] as const;
const StakesFig = () => (
  <Fig h={282} label="Cùng xác suất 0.54, giao tin thì nhận luôn vì ngưỡng 0.50, hoàn tiền thì hỏi người vì ngưỡng 0.98">
    {STAKES.map(({ act, why, cut, say, loss }, i) => {
      const y = 10 + i * 126;
      const X = (v: number) => 330 + v * 300;
      return (
        <g key={act}>
          <T x={16} y={y + 42} anchor="start" size={18} weight={700}>{act}</T>
          <T x={16} y={y + 66} anchor="start" size={15} weight={500} color={MUTED}>{why}</T>
          <rect x={330} y={y + 40} width={300} height={20} rx={8} fill="#F1F5F9" />
          <rect x={X(cut)} y={y + 40} width={Math.max(6, 300 * (1 - cut))} height={20} rx={i ? 3 : 8} fill={DEEP_BLUE} opacity={0.3} />
          <path d={`M ${X(cut)} ${y + 30} V ${y + 70}`} stroke={DEEP_BLUE} strokeWidth={3.4} />
          <T x={i ? 640 : X(cut)} y={y + 90} anchor={i ? 'end' : 'middle'} size={15} weight={700} color={DEEP_BLUE}>{`ngưỡng ${cut.toFixed(2)}`}</T>
          <circle cx={X(0.54)} cy={y + 50} r={8} fill={DARK_INK} />
          <T x={X(0.54)} y={y + 24} size={15} weight={600}>0.54</T>
          <Box x={674} y={y + 18} w={206} h={64} t={say} sub={loss} tone={i ? 'plain' : 'blue'} size={17} />
        </g>
      );
    })}
    <path d="M 16 124 H 880" stroke={PALE} strokeWidth={1.6} />
    <Note y={274}>Số tiền chỉ để minh họa: nhờ một người xem tốn 3 đô</Note>
  </Fig>
);

/** Vals AI, claim verification on 400 items: all three get 390 right. */
const PRICE = [['Jev', 1, '1'], ['GPT-6 Luna', 3, 'khoảng 3 lần'], ['GPT-6 Astra', 498, '498 lần']] as const;
const PriceFig = () => (
  <Fig h={258} label="Cùng 400 câu kiểm số liệu, cả ba đúng 390 câu. GPT-6 Luna đắt gấp khoảng 3 lần Jev, GPT-6 Astra đắt gấp 498 lần">
    <T x={262} y={20} size={15} weight={500} color={MUTED}>Đúng</T>
    <T x={380} y={20} anchor="start" size={15} weight={500} color={MUTED}>Giá, tính Jev là 1</T>
    {PRICE.map(([t, v, say], i) => {
      const y = 32 + i * 62;
      const hot = i === 1;
      const w = Math.max(Math.min(1.8 * v, 6), (370 * v) / 498);
      return (
        <g key={t}>
          {hot && <rect x={8} y={y} width={884} height={56} rx={14} fill={TONES.blue.fill} />}
          <T x={24} y={y + 35} anchor="start" size={19} weight={hot ? 800 : 600} color={hot ? DEEP_BLUE : DARK_INK}>{t}</T>
          <T x={262} y={y + 35} size={19} weight={600}>390/400</T>
          <rect x={380} y={y + 12} width={w} height={32} rx={i === 2 ? 8 : 2} fill={hot ? DEEP_BLUE : '#94A3B8'} opacity={0.85} />
          <T x={394 + w} y={y + 36} anchor="start" size={20} weight={800} color={hot ? DEEP_BLUE : DARK_INK}>{say}</T>
        </g>
      );
    })}
    <Note y={248}>Vals AI đo. Nhóm Carnegie Mellon đo việc chấm: GPT-6 Astra đắt gấp 277 lần và chậm hơn 13 lần</Note>
  </Fig>
);

const DOT_COLS = 60;
const SURE = 720;
const SURE_WRONG = 57;
const WRONG = new Set(Array.from({ length: SURE_WRONG }, (_, i) => Math.floor((i * SURE) / SURE_WRONG) + ((i * i * 5 + i * 3) % 11)));
/** Section 7.4: pairs of RM-Bench whose wrong answer is the more elaborate one, Jev at 0.90 or more. 26 + 26 + 5 wrong of 151 + 215 + 354. */
const dots = (wrong: boolean) => Array.from({ length: SURE }, (_, i) => i).filter((i) => WRONG.has(i) === wrong).map((i) => `M ${37 + (i % DOT_COLS) * 14} ${14 + Math.floor(i / DOT_COLS) * 14} h 0`).join(' ');
const SureWrongFig = () => (
  <Fig h={258} label="720 lần chấm Jev chắc từ 0.90 khi câu trả lời sai được viết kỹ hơn, trong đó 57 lần vẫn sai và không bị chuyển">
    <path d={dots(false)} stroke="#B9C6D6" strokeWidth={8} strokeLinecap="round" />
    <path d={dots(true)} stroke="#C93A3A" strokeWidth={11} strokeLinecap="round" />
    <T x={33} y={212} anchor="start" size={17} weight={600}>720 lần chấm Jev chắc từ 0.90</T>
    <circle cx={556} cy={206} r={6} fill="#C93A3A" />
    <T x={572} y={212} anchor="start" size={17} weight={800} color={TONES.red.text}>57 lần vẫn sai, không bị chuyển</T>
    <Note y={250}>Sai 7.9%. Khi câu trả lời đúng mới là câu viết kỹ hơn thì chỉ sai 1.5%</Note>
  </Fig>
);

const ASK = 3;
const MISS = 20;
const money = (sent: number, missed: number) => sent * ASK + missed * MISS;
const START = LAB.cuts.findIndex(([cut]) => cut === 0.9);
/** The interactive page: one threshold moves the share passed on, the accuracy of the whole system, and the bill. */
function CutDemo() {
  const [at, setAt] = useState(START);
  const [cut, sent, missed] = LAB.cuts[at];
  const acc = ((LAB.items - missed) / LAB.items) * 100;
  const share = (sent / LAB.items) * 100;
  const scale = 190 / money(0, LAB.cuts[0][2]);
  return (
    <div>
      <Fig h={296} label={`Ngưỡng ${cut}: chuyển ${share.toFixed(0)}% cho người, cả hệ thống đúng ${acc.toFixed(1)}%, tổng thiệt hại ${money(sent, missed)} đô`}>
        {([['Chuyển cho người', share, `${share.toFixed(0)}%`, '#94A3B8'], ['Cả hệ thống đúng', acc, `${acc.toFixed(1)}%`, DEEP_BLUE]] as const).map(([t, v, say, c], i) => (
          <g key={t}>
            <T x={14} y={26 + i * 84} anchor="start" size={16} weight={500}>{t}</T>
            <rect x={14} y={38 + i * 84} width={240} height={26} rx={8} fill="#F1F5F9" />
            <rect x={14} y={38 + i * 84} width={Math.max(3, 2.4 * v)} height={26} rx={8} fill={c} opacity={0.85} />
            <T x={266} y={59 + i * 84} anchor="start" size={23} weight={800} color={i ? DEEP_BLUE : DARK_INK}>{say}</T>
          </g>
        ))}
        <T x={14} y={196} anchor="start" size={16} weight={500}>Tổng tiền cho 300 tin</T>
        <T x={14} y={234} anchor="start" size={32} weight={800} color={DEEP_BLUE}>{`${money(sent, missed)} đô`.replace(/^(\d)(\d{3})/, '$1\u00a0$2')}</T>
        {LAB.cuts.map(([c, s, m], i) => {
          const x = 384 + i * 33;
          const ask = s * ASK * scale;
          const miss = m * MISS * scale;
          const on = i === at;
          return (
            <g key={c} opacity={on ? 1 : 0.32}>
              <rect x={x} y={226 - ask} width={26} height={ask} fill="#64748B" />
              <rect x={x} y={226 - ask - miss} width={26} height={miss} fill={RED} />
              {on && <path d={`M ${x + 13} 230 l 7 11 h -14 z`} fill={DEEP_BLUE} />}
            </g>
          );
        })}
        <path d="M 378 226.8 H 884" stroke="#94A3B8" strokeWidth={1.8} />
        <rect x={596} y={6} width={14} height={14} rx={3} fill={RED} />
        <T x={617} y={18} anchor="start" size={14.5} weight={500}>{`tin sai, ${MISS} đô một tin`}</T>
        <rect x={596} y={28} width={14} height={14} rx={3} fill="#64748B" />
        <T x={617} y={40} anchor="start" size={14.5} weight={500}>{`nhờ người xem, ${ASK} đô một tin`}</T>
        <T x={384} y={258} anchor="start" size={14} weight={500} color={MUTED}>ngưỡng thấp</T>
        <T x={878} y={258} anchor="end" size={14} weight={500} color={MUTED}>ngưỡng cao</T>
        <Note y={288}>Số lần đúng, sai đo thật bằng Qwen2.5-0.5B. Số tiền chỉ để minh họa</Note>
      </Fig>
      <Slider label="Ngưỡng" value={at} min={0} max={LAB.cuts.length - 1} step={1} onChange={setAt} show={String(cut)} />
    </div>
  );
}

const LabResultFig = () => {
  const X = (k: number) => 130 + k * 2.2;
  const Y = (right: number) => 240 - ((right / LAB.items) * 100 - 75) * 8.6;
  const line = LAB.curve.map((v, i) => `${i ? 'L' : 'M'} ${X(i * 10)} ${Y(v)}`).join(' ');
  const by = LAB.curve[9];
  const chance = LAB.right + (90 * (LAB.items - LAB.right)) / LAB.items;
  return (
    <Fig h={296} label={`Chuyển 30% tin kém chắc nhất: đúng ${((by / LAB.items) * 100).toFixed(1)}%. Chuyển 30% ngẫu nhiên: đúng ${((chance / LAB.items) * 100).toFixed(1)}%`}>
      {[80, 90, 100].map((v) => (
        <g key={v}>
          <path d={`M 130 ${Y(v * 3)} H 790`} stroke={PALE} strokeWidth={1.4} />
          <T x={120} y={Y(v * 3) + 5} anchor="end" size={14} weight={500} color={MUTED}>{`${v}%`}</T>
        </g>
      ))}
      <path d={`M ${X(0)} ${Y(LAB.right)} L ${X(300)} ${Y(300)}`} stroke="#94A3B8" strokeWidth={3} strokeDasharray="8 6" />
      <path d={line} fill="none" stroke={DEEP_BLUE} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M ${X(90)} ${Y(by) + 9} V ${Y(chance) - 8}`} stroke={DEEP_BLUE} strokeWidth={2} />
      <circle cx={X(90)} cy={Y(by)} r={8} fill={DEEP_BLUE} />
      <circle cx={X(90)} cy={Y(chance)} r={7} fill="#64748B" />
      <T x={X(90) - 14} y={Y(by) - 10} anchor="end" size={20} weight={800} color={DEEP_BLUE}>{`${((by / LAB.items) * 100).toFixed(1)}%`}</T>
      <T x={X(90) + 14} y={Y(chance) + 20} anchor="start" size={18} weight={700} color="#475569">{`${((chance / LAB.items) * 100).toFixed(1)}%`}</T>
      <T x={X(104)} y={50} anchor="end" size={16} weight={800} color={DEEP_BLUE}>chuyển tin kém chắc</T>
      <T x={X(190)} y={Y(275) + 34} anchor="start" size={16} weight={600} color="#475569">chuyển ngẫu nhiên</T>
      {[0, 30, 50, 100].map((v) => <T key={v} x={X(v * 3)} y={264} size={14} weight={500} color={MUTED}>{`${v}%`}</T>)}
      <T x={460} y={290} size={14} weight={500} color={MUTED}>Phần tin chuyển cho người. Trục dọc: cả hệ thống đúng</T>
    </Fig>
  );
};

export const ESCALATE_SLIDES = {
  'jev-esc-unsure': slide(
    <>Với tin nhắn này Jev chọn Thanh toán, nhưng chỉ chắc <B>0.54</B>. Nếu số đó đúng với thực tế, cứ 100 tin như vậy thì khoảng 46 tin sẽ đến sai phòng.</>,
    <UnsureFig />,
  ),
  'jev-esc-wrong-more': slide(
    <>Một nhóm ở Carnegie Mellon cho Jev chấm 4 850 lần: trong hai câu trả lời câu nào tốt hơn, hoặc một câu có đúng tài liệu không. Lần nào <B>không chắc</B>, Jev hay sai hơn.</>,
    <WrongMoreFig />,
  ),
  'jev-esc-rule': slide(
    <>Chương trình đặt trước một ngưỡng. Xác suất từ ngưỡng trở lên thì làm theo Jev, thấp hơn thì <B>chuyển</B> câu hỏi cho một LLM mạnh hơn hoặc một người.</>,
    <RuleFig />,
  ),
  'jev-esc-worth': slide(
    <>Câu Jev đã chắc thì hỏi thêm GPT-6 Astra cũng không đúng hơn. Mô hình lớn này chỉ có ích ở những câu <B>Jev không chắc</B>, nên chỉ cần trả tiền cho phần đó.</>,
    <WorthFig />,
  ),
  'jev-esc-result': slide(
    <>Ghép hai mô hình thì đúng <B>gần bằng GPT-6 Astra</B> mà chỉ tốn 41% số tiền khi tính từ kết quả đã có, và 57% khi chạy thật.</>,
    <ResultFig />,
  ),
  'jev-esc-two-ends': slide(
    <>Ngưỡng quá thấp thì nhận cả những câu sai. Ngưỡng quá cao thì gần như câu nào cũng phải hỏi GPT-6, <B>tốn thêm tiền</B> mà không đúng thêm.</>,
    <TwoEndsFig />,
  ),
  'jev-esc-local': slide(
    <>Ngưỡng tốt ở việc này có thể rất tệ ở việc khác. Cùng muốn gần bằng GPT-6, có bộ câu không cần chuyển câu nào, có bộ phải chuyển <B>90%</B>.</>,
    <LocalFig />,
  ),
  'jev-esc-hundred': slide(
    <>Muốn có ngưỡng của mình thì cho cả hai mô hình làm khoảng <B>100 câu</B> đã có đáp án, thử từng ngưỡng, rồi lấy ngưỡng thấp nhất mà gần như chắc không kém quá 2 điểm.</>,
    <HundredLabelsFig />,
  ),
  'jev-esc-stakes': slide(
    <>Ngưỡng còn tùy <B>sai thì mất gì</B>. Cùng xác suất 0.54, giao nhầm phòng thì sửa lại dễ nên cứ nhận, còn hoàn tiền nhầm thì mất hẳn nên phải hỏi người.</>,
    <StakesFig />,
  ),
  'jev-esc-cut-demo': slide(
    <>Một LLM nhỏ xếp 300 bản tin vào bốn mục, tin nào kém chắc thì chuyển cho người. Kéo ngưỡng để tìm chỗ <B>tốn ít tiền nhất</B>.</>,
    <CutDemo />,
  ),
  'jev-esc-price': slide(
    <>Jev rẻ hơn GPT-6 Astra rất nhiều. Nhưng <B>GPT-6 Luna</B> đúng ngang Jev khi kiểm số liệu mà chỉ đắt gấp khoảng 3 lần, nên trước khi ghép cần thử cả mô hình rẻ.</>,
    <PriceFig />,
  ),
  'jev-esc-sure-wrong': slide(
    <>Luật này chỉ bắt được câu Jev không chắc. Khi câu trả lời sai lại được <B>viết kỹ hơn</B>, Jev có lúc chọn nhầm mà vẫn rất chắc. Bài sau tìm thêm những chỗ như vậy.</>,
    <SureWrongFig />,
  ),
  'jev-esc-sources': slide(
    <>Phần lớn số trong bài đến từ một nghiên cứu độc lập trên Jev 1.13, mới là preprint. Số so giá với GPT-6 Luna là của Vals AI.</>,
    <Sources items={[
      ['Yubo Li và cộng sự, 2026', 'JEV-as-a-Judge: Accept When Confident, Escalate When Unsure. arXiv 2609.26550'],
      ['Vals AI, 2026', 'Independent evaluation of Jev. vals.ai/blogs/independent-evaluation-of-jev'],
      ['TypeSafe AI, 2026', 'Tài liệu Jev, trang Choice (tin nhắn 0.54) và trang Confidence (mỗi việc một ngưỡng)'],
      ['Số đo của khóa học', 'Qwen2.5-0.5B-Instruct trên 300 bản tin AG News, chạy lại được trong lab sau'],
    ]} />,
  ),
  'jev-esc-lab-start': slide(
    <>Lab này dựng luật của bài trước bằng một LLM mở, dùng theo kiểu của Jev. Câu hỏi là chọn <B>tin kém chắc</B> để chuyển có hơn chọn ngẫu nhiên không.</>,
    <LabStart data={['300 bản tin AG News', 'bốn mục, đã có đáp án']} model={['Qwen2.5-0.5B', 'kém chắc thì hỏi người']} measure={['Tỉ lệ đúng', 'của mô hình và người']} see="Chuyển 30% tin kém chắc nhất: từ 79.7% lên 92.3% đúng" />,
  ),
  'jev-esc-lab-result': slide(
    <>Cùng chuyển 90 tin cho người, chọn theo mức chắc thì cả hệ thống đúng 92.3%, chọn ngẫu nhiên chỉ được 85.8%. <B>Mức chắc</B> chỉ đúng chỗ cần xem lại.</>,
    <LabResultFig />,
  ),
} satisfies Record<string, SlideFn>;
