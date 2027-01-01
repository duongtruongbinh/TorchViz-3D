// Lesson 4.1: three places where choosing goes wrong, and what to do at each. The ticket marked 1, 2, 3 is the map.
import { useState } from 'react';
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Fig, MUTED, percent, slide, Sources, T, TONES } from '../llm-ai-engineering/transformer/kit';
import { Pick } from './Demo';
import { TICKET } from './jevNumbers';
import { LabBars, LabStart } from './Lab';
import { AVERAGING, HALF_SURE, LAB, MISSING, ORDER, OUT_OF_SCOPE, REVERSAL, SKILLS, SUM } from './limitsData';
import { Anchor, Note, Options } from './Ticket';

const WARM = TONES.orange;

const Mark = ({ x, y, n }: { x: number; y: number; n: number }) => (
  <g>
    <circle cx={x} cy={y} r={17} fill={WARM.text} stroke="#FFFFFF" strokeWidth={3} />
    <T x={x} y={y + 6} size={17} weight={800} color="#FFFFFF">{n}</T>
  </g>
);

const PLACES = [
  ['Câu hỏi phải tính', 'Để code hoặc LLM tính trước'],
  ['Thứ tự đáp án', 'Hỏi vài thứ tự, lấy trung bình'],
  ['Xác suất quá chắc', 'Thêm "Khác" và tự đo lại'],
] as const;
/** The ticket with the three places on it. `fix` writes what to do under each. */
const MapFig = ({ fix }: { fix?: boolean }) => (
  <Fig h={fix ? 302 : 270} label={PLACES.map(([t, f], i) => `${i + 1}. ${t}${fix ? `: ${f}` : ''}`).join('. ')}>
    <Anchor answers={TICKET.team} model="Jev" />
    <Mark x={356} y={175} n={1} />
    <Mark x={550} y={32} n={2} />
    <Mark x={816} y={155} n={3} />
    {PLACES.map(([t, f], i) => (
      <g key={t}>
        <rect x={6 + i * 300} y={222} width={288} height={fix ? 74 : 44} rx={13} fill={WARM.fill} />
        <T x={24 + i * 300} y={250} anchor="start" size={17} weight={700} color={WARM.text}>{`${i + 1}. ${t}`}</T>
        {fix && <T x={24 + i * 300} y={278} anchor="start" size={15.5} weight={500}>{f}</T>}
      </g>
    ))}
  </Fig>
);

/** A question whose answer is not written anywhere in it. */
const SumFig = () => (
  <Fig h={236} label={`${SUM.lines.join(' ')} ${SUM.options.map(([t, p]) => `${t}: ${p.toFixed(2)}`).join(', ')}. Đáp án đúng là ${SUM.right}`}>
    <rect x={6} y={10} width={440} height={166} rx={16} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.8} />
    {SUM.lines.map((t, i) => <T key={t} x={28} y={66 + i * 32} anchor="start" size={17} weight={i === SUM.lines.length - 1 ? 700 : 500}>{t}</T>)}
    <Arrow pts={[[458, 93], [520, 93]]} />
    <Options x={540} y={6} items={SUM.options} labelW={96} w={140} pitch={46} />
    <T x={852} y={6 + SUM.options.findIndex(([t]) => t === SUM.right) * 46 + 26} anchor="start" size={15} weight={700} color={DEEP_BLUE}>đúng</T>
    <T x={852} y={32} anchor="start" size={15} weight={700} color={WARM.text}>chọn</T>
    <Note y={226}>Kết quả chạy thật của Qwen2.5-0.5B, một LLM mở được hỏi theo kiểu Jev. Câu hỏi từ bộ MultiArith</Note>
  </Fig>
);

const NoRoomFig = () => (
  <Fig h={250} label="Chọn thẳng: một lần chạy rồi ra chữ cái. Viết ra: mỗi phép tính viết xong thành input cho bước sau">
    <T x={10} y={24} anchor="start" size={17} weight={700}>Chọn thẳng</T>
    <Box x={10} y={40} w={150} h={50} t="Câu hỏi" size={17} />
    <Arrow pts={[[168, 65], [214, 65]]} />
    <Box x={224} y={40} w={170} h={50} t="một lần chạy" tone="gray" size={17} />
    <Arrow pts={[[402, 65], [448, 65]]} />
    <Box x={458} y={40} w={140} h={50} t="A, B, C, D" size={17} />
    <T x={624} y={71} anchor="start" size={16} weight={500} color={MUTED}>chưa có phép tính nào</T>
    <path d="M 10 116 H 890" stroke="#E2E8F0" strokeWidth={1.6} />
    <T x={10} y={148} anchor="start" size={17} weight={700} color={DEEP_BLUE}>Viết từng bước</T>
    <Box x={10} y={164} w={150} h={50} t="Câu hỏi" size={17} />
    {SUM.steps.map((t, i) => (
      <g key={t}>
        <Arrow pts={[[i ? 422 : 168, 189], [214 + i * 244, 189]]} />
        <Box x={224 + i * 244} y={164} w={190} h={50} t={t} tone="blue" size={17} />
      </g>
    ))}
    <Arrow pts={[[666, 189], [702, 189]]} />
    <Box x={712} y={164} w={150} h={50} t={`Đáp án ${SUM.right}`} size={17} />
    <Arrow pts={[[319, 218], [319, 238], [563, 238], [563, 220]]} color={DEEP_BLUE} width={1.8} dash="5 4" />
  </Fig>
);

/** One line per kind of work, a dot for Jev and a dot for GPT-6. */
const SkillsFig = () => {
  const px = (v: number) => 270 + ((v - 60) / 40) * 480;
  return (
    <Fig h={330} label={SKILLS.map(([t, a, b]) => `${t}: Jev ${a}%, GPT-6 ${b}%`).join('. ')}>
      <T x={250} y={24} anchor="end" size={16.5} weight={700}>Đọc là thấy</T>
      <T x={250} y={132} anchor="end" size={16.5} weight={700} color={WARM.text}>Phải suy ra</T>
      <circle cx={620} cy={18} r={8} fill={DEEP_BLUE} />
      <T x={634} y={24} anchor="start" size={15}>Jev</T>
      <circle cx={690} cy={18} r={8} fill="#FFFFFF" stroke="#64748B" strokeWidth={2.6} />
      <T x={704} y={24} anchor="start" size={15}>GPT-6</T>
      {SKILLS.map(([t, jev, gpt, gap], i) => {
        const y = 52 + i * 34 + (i > 1 ? 40 : 0);
        return (
          <g key={t}>
            <T x={250} y={y + 6} anchor="end" size={16} weight={500}>{t}</T>
            <path d={`M 270 ${y} H 750`} stroke="#EEF2F7" strokeWidth={2} />
            <path d={`M ${px(jev)} ${y} H ${px(gpt)}`} stroke={gap ? '#F0A04B' : '#CBD5E1'} strokeWidth={7} opacity={0.75} />
            <circle cx={px(gpt)} cy={y} r={8} fill="#FFFFFF" stroke="#64748B" strokeWidth={2.6} />
            <circle cx={px(jev)} cy={y} r={8} fill={DEEP_BLUE} />
            <T x={770} y={y + 6} anchor="start" size={16} weight={700} color={gap ? WARM.text : MUTED}>{gap ? `kém ${gap.toFixed(1)} điểm` : 'ngang nhau'}</T>
          </g>
        );
      })}
      <Note y={318}>Tỉ lệ đúng khi chấm bài, trục từ 60% đến 100%. Jev 1.13 và GPT-6 Astra ở mức suy luận thấp</Note>
    </Fig>
  );
};

const RATES = [['Không đền', 0], ['30%', 1], ['100%', 0]] as const;
const SplitFig = () => (
  <Fig h={216} label="Jev chọn mức đền 30%, code tính 120 cộng 120 nhân 30% bằng 156">
    <Box x={6} y={80} w={190} h={64} t="Tin nhắn" sub="và chính sách đền" size={17} />
    <Arrow pts={[[204, 112], [246, 112]]} />
    <rect x={256} y={10} width={250} height={176} rx={18} fill={TONES.blue.fill} stroke={DEEP_BLUE} strokeWidth={1.8} />
    <T x={381} y={36} size={16} weight={700} color={DEEP_BLUE}>Jev chọn mức đền</T>
    {RATES.map(([t, on], i) => (
      <g key={t}>
        <rect x={276} y={50 + i * 43} width={210} height={36} rx={10} fill="#FFFFFF" stroke={on ? DEEP_BLUE : '#CBD5E1'} strokeWidth={on ? 2.4 : 1.6} />
        <T x={381} y={74 + i * 43} size={16} weight={on ? 700 : 500}>{t}</T>
      </g>
    ))}
    <Arrow pts={[[514, 112], [556, 112]]} />
    <Box x={566} y={66} w={186} h={92} t="120 + 120 × 0.3" sub="code tính" tone="gray" size={17} />
    <Arrow pts={[[760, 112], [796, 112]]} />
    <Box x={806} y={84} w={88} h={56} t="156 đô" size={18} />
    <Note y={210}>Mức đền 30% chỉ để minh họa. Jev 1.16 (12/2026) được TypeSafe nói là xử lý số tốt hơn, các paper ở đây chưa đo</Note>
  </Fig>
);

/** Every option within 0.001 of the top one: a rotation can end in a tie. */
const tops = (p: readonly number[]) => p.flatMap((v, i) => (Math.max(...p) - v < 0.001 ? [i] : []));
const MEAN = ORDER.options.map((_, i) => ORDER.runs.reduce((s, r) => s + r[i], 0) / ORDER.runs.length);
const NAMES = [...ORDER.runs.map((_, k) => `Thứ tự ${k + 1}`), 'Trung bình'];
/** Real probabilities of one question under each rotation. `runs[k][i]` belongs to option i, whatever letter it had. */
function OrderDemo() {
  const [k, setK] = useState(0);
  const n = ORDER.options.length;
  const mean = k === ORDER.runs.length;
  const p = mean ? MEAN : ORDER.runs[k];
  const shown = ORDER.options.map((_, j) => (mean ? j : (j + k) % n));
  return (
    <div>
      <Fig h={292} label={`${NAMES[k]}: ${shown.map((i) => `${ORDER.options[i]} ${p[i].toFixed(2)}`).join(', ')}`}>
        <T x={20} y={24} anchor="start" size={18} weight={700}>{ORDER.question}</T>
        {shown.map((i, j) => {
          const y = 44 + j * 42;
          const on = tops(p).includes(i);
          const right = i === ORDER.right;
          const c = on ? (right ? DEEP_BLUE : '#D97706') : '#94A3B8';
          return (
            <g key={ORDER.options[i]}>
              <T x={34} y={y + 23} size={17} weight={700} color={MUTED}>{mean ? '' : 'ABCDE'[j]}</T>
              <T x={62} y={y + 23} anchor="start" size={17} weight={on || right ? 700 : 500}>{ORDER.options[i]}</T>
              <rect x={250} y={y + 5} width={270} height={24} rx={7} fill="#F1F5F9" />
              <rect x={250} y={y + 5} width={Math.max(4, 270 * p[i])} height={24} rx={7} fill={c} opacity={on ? 0.9 : 0.55} />
              <T x={532} y={y + 23} anchor="start" size={17} weight={on ? 800 : 500} color={on ? c : DARK_INK}>{p[i].toFixed(2)}</T>
              {right && <T x={236} y={y + 23} anchor="end" size={14} weight={700} color={DEEP_BLUE}>đúng</T>}
            </g>
          );
        })}
        <path d="M 610 48 V 252" stroke="#E2E8F0" strokeWidth={1.6} />
        <T x={634} y={60} anchor="start" size={15} weight={500} color={MUTED}>Đáp án được chọn</T>
        {[...ORDER.runs, MEAN].map((r, m) => {
          const top = tops(r);
          const ok = top.length === 1 && top[0] === ORDER.right;
          const y = 72 + m * 31;
          return (
            <g key={NAMES[m]} opacity={m === k ? 1 : 0.55}>
              <rect x={626} y={y} width={262} height={28} rx={8} fill={ok ? TONES.blue.fill : WARM.fill} stroke={m === k ? (ok ? DEEP_BLUE : WARM.text) : 'none'} strokeWidth={2} />
              <T x={638} y={y + 19} anchor="start" size={14.5} weight={500}>{NAMES[m]}</T>
              <T x={876} y={y + 19} anchor="end" size={15} weight={700} color={ok ? DEEP_BLUE : WARM.text}>{top.length > 1 ? 'Hai đáp án bằng nhau' : ORDER.options[top[0]]}</T>
            </g>
          );
        })}
        <Note y={284}>Số thật của Qwen2.5-0.5B. Trong lab sau, 70 trong 100 câu của bộ CommonsenseQA đổi đáp án như vậy</Note>
      </Fig>
      <Pick label="Thứ tự đáp án" options={NAMES} value={k} onChange={setK} />
    </div>
  );
}

/** 100 squares, the first `bad` of them warm. */
const Squares = ({ x, y, bad, s = 17 }: { x: number; y: number; bad: number; s?: number }) => (
  <g>
    {Array.from({ length: 100 }, (_, i) => (
      <rect key={i} x={x + (i % 10) * (s + 3)} y={y + Math.floor(i / 10) * (s + 3)} width={s} height={s} rx={4} fill={i < bad ? '#E8893A' : '#C9D9EC'} />
    ))}
  </g>
);
/** Two grids of 100 next to each other, with a big number each. */
const TwoGrids = ({ cols, note }: { cols: ReadonlyArray<readonly [title: string, bad: number, text: string, sub: string]>; note: string }) => (
  <Fig h={286} label={cols.map(([t, b, x]) => `${t}: ${b} trong 100 ${x}`).join('. ')}>
    {cols.map(([t, bad, text, sub], i) => {
      const x = 20 + i * 450;
      return (
        <g key={t}>
          <T x={x} y={22} anchor="start" size={17} weight={700}>{t}</T>
          <Squares x={x} y={40} bad={bad} />
          <T x={x + 222} y={112} anchor="start" size={44} weight={800} color={WARM.text}>{bad}</T>
          <T x={x + 222} y={142} anchor="start" size={17} weight={600}>{text}</T>
          <T x={x + 222} y={168} anchor="start" size={15} weight={500} color={MUTED}>{sub}</T>
        </g>
      );
    })}
    <Note y={276}>{note}</Note>
  </Fig>
);

const ReversalFig = () => {
  const { before, after, lost, won } = REVERSAL;
  return (
    <Fig h={262} label={`Trước khi đảo đúng ${before} câu, sau khi đảo đúng ${after} câu. ${lost} câu đúng thành sai, ${won} câu sai thành đúng`}>
      {([[60, 'Thứ tự gốc', before], [640, 'Đảo ngược', after]] as const).map(([x, t, v]) => (
        <g key={t}>
          <T x={x + 100} y={24} size={17} weight={500} color={MUTED}>{t}</T>
          <rect x={x} y={40} width={200} height={84} rx={14} fill="#DCE8F5" />
          <T x={x + 100} y={92} size={22} weight={800} color={DEEP_BLUE}>{`${v} câu đúng`}</T>
          <rect x={x} y={136} width={200} height={82} rx={14} fill="#F1F5F9" />
          <T x={x + 100} y={184} size={18} weight={600} color={MUTED}>{`${1700 - v} câu sai`}</T>
        </g>
      ))}
      <Arrow pts={[[270, 76], [628, 186]]} color="#E8893A" width={9} />
      <Arrow pts={[[270, 186], [628, 76]]} color="#6C9BCB" width={9} />
      <rect x={344} y={36} width={76} height={34} rx={10} fill="#FFFFFF" />
      <T x={356} y={62} size={24} weight={800} color={WARM.text}>{lost}</T>
      <T x={356} y={224} size={24} weight={800} color={TONES.sky.text}>{won}</T>
      <Note y={256}>Jev 1.14 trên 1 700 câu khó. Ngoài ra còn 176 câu đổi từ một đáp án sai sang đáp án sai khác</Note>
    </Fig>
  );
};

const AverageFig = () => (
  <Fig h={250} label={AVERAGING.map(([t, a, b]) => `${t}: hỏi một lần ${percent(a)}, lấy trung bình ${percent(b)}`).join('. ')}>
    {AVERAGING.map(([t, a, b], i) => {
      const x = 30 + i * 450;
      return (
        <g key={t}>
          <T x={x} y={24} anchor="start" size={17} weight={700}>{t}</T>
          {([['Hỏi một thứ tự', a], ['Trung bình 20 thứ tự', b]] as const).map(([name, v], j) => (
            <g key={name}>
              <T x={x} y={62 + j * 74} anchor="start" size={15.5} weight={500} color={MUTED}>{name}</T>
              <rect x={x} y={72 + j * 74} width={300} height={34} rx={9} fill="#F1F5F9" />
              <rect x={x} y={72 + j * 74} width={300 * v} height={34} rx={9} fill={j ? DEEP_BLUE : '#94A3B8'} opacity={0.85} />
              <T x={x + 314} y={96 + j * 74} anchor="start" size={20} weight={800} color={j ? DEEP_BLUE : MUTED}>{percent(v)}</T>
            </g>
          ))}
        </g>
      );
    })}
    <Note y={242}>Trung bình của 11 LLM mở, việc chọn 1 trong 20 ý định của khách ngân hàng</Note>
  </Fig>
);

const KINDS = [[DEEP_BLUE, 'đúng'], ['#E8893A', 'sai, từ 0.90 trở lên'], ['#F6D3AE', 'sai, dưới 0.90']] as const;
const MissingFig = () => (
  <Fig h={296} label={MISSING.map(([t, , , , say]) => `${t}: ${say}`).join('. ')}>
    {KINDS.map(([c, t], i) => (
      <g key={t}>
        <rect x={[250, 340, 540][i]} y={8} width={16} height={16} rx={4} fill={c} />
        <T x={[250, 340, 540][i] + 24} y={21} anchor="start" size={14.5} weight={500} color={MUTED}>{t}</T>
      </g>
    ))}
    {MISSING.map(([t, right, sure, , say], i) => {
      const y = 44 + i * 62;
      return (
        <g key={t}>
          <T x={232} y={y + 26} anchor="end" size={16.5} weight={600}>{t}</T>
          {Array.from({ length: 30 }, (_, k) => (
            <rect key={k} x={250 + (k % 15) * 25} y={y + Math.floor(k / 15) * 23} width={21} height={19} rx={4} fill={KINDS[k < right ? 0 : k < right + sure ? 1 : 2][0]} />
          ))}
          <T x={642} y={y + 26} anchor="start" size={16.5} weight={700} color={i ? WARM.text : DEEP_BLUE}>{say}</T>
        </g>
      );
    })}
    <rect x={6} y={230} width={888} height={38} rx={12} fill={TONES.blue.fill} />
    <T x={450} y={255} size={16} weight={600} color={DEEP_BLUE}>{`Với Jev trên bộ CLINC150, đáp án "ngoài phạm vi" bắt được ${OUT_OF_SCOPE.toFixed(0)}% số tin lạc`}</T>
    <Note y={290}>Ba hàng trên: 30 tin thể thao của AG News, chạy thật trên Qwen2.5-0.5B</Note>
  </Fig>
);

export const LIMITS_SLIDES = {
  'jev-fail-map': slide(<>Luật ở bài trước chỉ bắt được những câu Jev tỏ ra không chắc. Trước khi thay LLM bằng Jev, cần biết <B>ba chỗ</B> mà lựa chọn dễ sai.</>, <MapFig />),
  'jev-fail-sum': slide(<>Câu này phải làm hai phép tính. Bị buộc chọn ngay, mô hình chọn <B>85</B>, tức là cộng cả ba số, dù Faye đã cho đi 3 quyển.</>, <SumFig />),
  'jev-fail-no-room': slide(<>Viết từng bước thì kết quả của phép tính trước <B>nằm lại trong prompt</B> cho bước sau dùng. Chọn thẳng thì không có chỗ nào để ghi nháp.</>, <NoRoomFig />),
  'jev-fail-skills': slide(<>Đo trên chính Jev cũng vậy. Việc chỉ cần đọc thì nó ngang GPT-6, còn việc <B>phải suy ra</B> thì nó kém từ 7 đến 28 điểm.</>, <SkillsFig />),
  'jev-fail-split': slide(<>Cách sửa là tách câu hỏi. Jev chỉ chọn phần đọc là thấy, còn <B>phép tính để code làm</B>. TypeSafe cũng khuyên giữ mọi phép tính ở code.</>, <SplitFig />),
  'jev-fail-order': slide(<>Chỗ thứ hai là thứ tự đáp án. Bấm để đổi chỗ năm đáp án: câu hỏi giữ nguyên, nhưng <B>đáp án được chọn</B> thay đổi.</>, <OrderDemo />),
  'jev-fail-order-jev': slide(<>Jev cũng bị. Hỏi mỗi câu tám lần, nếu đổi thứ tự thì hơn <B>một phần tư</B> số câu vốn đúng có lúc thành sai, gấp ba lần khi giữ nguyên.</>, (
    <TwoGrids
      note="Jev 1.14, 1 700 câu trình độ sau đại học và luật. Bộ dễ hơn (MMLU-Pro) thì khoảng 10 so với 3"
      cols={[['Hỏi lại y nguyên', 9, 'câu có lúc thành sai', 'trong 100 câu vốn đúng'], ['Đổi thứ tự đáp án', 28, 'câu có lúc thành sai', 'trong 100 câu vốn đúng']]}
    />
  )),
  'jev-fail-reversal': slide(<>Tổng điểm lại gần như đứng yên, vì số câu mất đi và số câu được thêm <B>bù cho nhau</B>. Chỉ nhìn điểm chung thì không thấy lỗi này.</>, <ReversalFig />),
  'jev-fail-average': slide(<>Hỏi nhiều thứ tự rồi <B>lấy trung bình</B> thì LLM mở ít đổi ý hơn hẳn. Với Jev, cho tám lần hỏi bỏ phiếu chỉ tăng khoảng 1 điểm.</>, <AverageFig />),
  'jev-fail-missing': slide(<>Chỗ thứ ba là số quá chắc. Bỏ mục Thể thao khỏi danh sách thì mô hình <B>vẫn phải chọn</B>, và phần lớn tin nó chọn sai với xác suất rất cao.</>, <MissingFig />),
  'jev-fail-sure': slide(<>Có việc Jev sai cả khi chắc. Xét <B>nửa số câu nó chắc nhất</B>: việc nhận ra cảm xúc vẫn sai 27%, nên chỉ lọc theo độ chắc là chưa đủ.</>, (
    <TwoGrids
      note="Jev 1.13, bộ Banking77 và Emotion. Nhãn của Emotion lấy từ hashtag nên có nhãn sai. ECE của Emotion 0.279, gộp 22 bộ 0.028"
      cols={HALF_SURE}
    />
  )),
  'jev-fail-fixes': slide(<>Mỗi chỗ có một cách sửa. Biết vậy rồi, <B>ghép các lần chọn</B> với một LLM thế nào để thành một trợ lý trả lời được khách?</>, <MapFig fix />),
  'jev-fail-sources': slide(<>Các paper đều là preprint, đo trên Jev 1.13 và 1.14. TypeSafe nói bản <B>1.16</B> xử lý số chắc hơn, nhưng các paper này chưa đo bản đó.</>, (
    <Sources items={[
      ['JEV-as-a-Judge, arXiv 2609.26550', 'Jev 1.13 so với GPT-6 theo từng loại việc, Bảng 12'],
      ['Selection bias, arXiv 2610.35826', '1 700 câu, tám thứ tự, đảo ngược và bỏ phiếu, mục 3 và 5'],
      ['AnyJev, arXiv 2610.00831', 'Lấy trung bình các vòng xoay trên 11 LLM mở, Bảng 1'],
      ['Đo trên 37 bộ dữ liệu, arXiv 2609.37647', 'Emotion, Banking77, CLINC150 và ECE, mục 4.1, 4.3 và Bảng 11'],
      ['Tài liệu Jev, trang các điểm yếu đã biết', 'Không giỏi tính, dễ nghiêng về đáp án đứng đầu'],
      ['Tài liệu Jev, trang Choice', 'Luôn chọn một đáp án, nên thêm đáp án Khác'],
      ['Tài liệu Jev, trang changelog', 'Bản 1.16 ngày 16/12/2026'],
      ['MultiArith, CommonsenseQA, AG News', 'Câu hỏi và tin mẫu, chạy bằng Qwen2.5-0.5B-Instruct'],
    ]} />
  )),
  'jev-fail-lab-start': slide(<>Lab này cố ý làm cho mô hình chọn sai theo hai cách, trên câu hỏi thật. Mô hình là <B>một LLM mở</B> được hỏi theo kiểu Jev, không phải Jev.</>, (
    <LabStart data={['120 câu hỏi thật', '20 câu tính, 100 câu đời thường']} model={['Qwen2.5-0.5B', 'chạy trên CPU']} measure={['Số câu đúng', 'và số câu đổi đáp án']} see={`Chọn ngay đúng 9/20 câu tính. Đổi thứ tự thì ${LAB.changed}/100 câu đổi đáp án`} />
  )),
  'jev-fail-lab-result': slide(<>Cùng một mô hình, <B>được viết ra</B> thì số câu tính đúng tăng hơn gấp đôi. Lấy trung bình năm thứ tự cũng giúp, nhưng ít hơn nhiều.</>, <LabBars items={LAB.bars} best={1} full={100} note="20 câu MultiArith và 100 câu CommonsenseQA, Qwen2.5-0.5B-Instruct" labelW={270} />),
};
