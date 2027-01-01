// Lesson 1.5: the question types of Jev, each on an answer that the docs print. Lab 1.6: Choice, Noul and Score on an open LLM.
import { useState } from 'react';
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Fig, MUTED, slide, Sources, T, Table, TONES } from '../llm-ai-engineering/transformer/kit';
import { Slider } from './Demo';
import { NOUL_CUTS, SEVERITY, TICKET, WANTS_HUMAN } from './jevNumbers';
import { LabStart } from './Lab';
import { BUGS, CANDIDATES, LAB_SMS, LAB_YELP, TRIAGE } from './questionTypeData';
import { Message, Note, Options } from './Ticket';

const SHAPES = [
  ['Tin này thuộc phòng nào?', 'một cái tên', 'Thanh toán'],
  ['Chuyện này nặng tới mức nào?', 'một mức', 'nhẹ … nặng'],
  ['Khách có đòi gặp người thật không?', 'có hay không', 'có / không'],
] as const;
const ShapesFig = () => (
  <Fig h={208} label="Ba câu hỏi cần ba dạng trả lời: một cái tên, một mức, có hay không">
    <Message x={6} y={36} w={330} size={16} />
    {SHAPES.map(([q, kind, eg], i) => (
      <g key={q}>
        <Arrow pts={[[346, 100], [386, 34 + i * 68]]} />
        <Box x={396} y={12 + i * 68} w={316} h={46} t={q} size={16.5} />
        <T x={730} y={33 + i * 68} anchor="start" size={17} weight={800} color={DEEP_BLUE}>{kind}</T>
        <T x={730} y={53 + i * 68} anchor="start" size={15} weight={500} color={MUTED}>{eg}</T>
      </g>
    ))}
  </Fig>
);

/** One question on the hard ticket with all its options. */
const TicketChoice = ({ q, items, hot, note, h = 212 }: { q: string; items: ReadonlyArray<readonly [string, number]>; hot: readonly number[]; note: string; h?: number }) => (
  <Fig h={h + 28} label={`${q} ${items.map(([t, p]) => `${t} ${p}`).join(', ')}`}>
    <Message x={6} y={(h - 192) / 2} />
    <Box x={6} y={(h - 192) / 2 + 146} w={350} h={46} t={q} size={17} />
    <Arrow pts={[[368, h / 2], [500, h / 2]]} />
    <Options x={514} y={(h - (items.length * 44 - 6)) / 2} items={items} pitch={44} labelW={150} w={160} hot={hot} />
    <Note y={h + 22}>{note}</Note>
  </Fig>
);

const BUG = [['Bấm nút xuất file thì trang sập trên'], ['Safari. Chrome thì vẫn chạy, nhưng vài'], ['khách của chúng tôi chỉ dùng Safari.']];
const MEANING = [['Chỉ xấu,', 'vẫn dùng được'], ['Hỏng, nhưng', 'có cách khác'], ['Kẹt hẳn,', 'không có cách nào']] as const;
/** Level probabilities as columns on a beam, the score as the point where the beam balances. */
const ScoreFig = () => {
  const px = (v: number) => 500 + v * 165;
  return (
    <Fig h={272} label="Lỗi trên Safari. Mức 0 0.00, mức 1 0.52, mức 2 0.48. 0 nhân 0.00 cộng 1 nhân 0.52 cộng 2 nhân 0.48 bằng 1.48">
      <Message x={6} y={14} w={350} lines={BUG} t="Báo lỗi" size={16.5} />
      <Box x={6} y={162} w={350} h={46} t="Lỗi này nặng tới đâu?" size={17} />
      <Arrow pts={[[368, 112], [412, 112]]} />
      {SEVERITY.levels.map((p, i) => (
        <g key={i}>
          <rect x={px(i) - 34} y={122 - p * 150} width={68} height={Math.max(3, p * 150)} rx={7} fill="#94A3B8" opacity={0.65} />
          <T x={px(i)} y={112 - p * 150} size={18} weight={700}>{p.toFixed(2)}</T>
          <T x={px(i)} y={148} size={17}>{`Mức ${i}`}</T>
          {MEANING[i].map((t, k) => <T key={t} x={px(i)} y={196 + k * 19} size={14.5} weight={500} color={MUTED}>{t}</T>)}
        </g>
      ))}
      <path d={`M ${px(0) - 56} 124 H ${px(2) + 56}`} stroke="#94A3B8" strokeWidth={2} />
      <path d={`M ${px(SEVERITY.score)} 127 l -11 20 h 22 z`} fill={DEEP_BLUE} />
      <T x={px(SEVERITY.score)} y={172} size={22} weight={800} color={DEEP_BLUE}>{SEVERITY.score}</T>
      <T x={665} y={258} size={18} weight={600}>
        0 × 0.00 + 1 × 0.52 + 2 × 0.48 = <tspan fill={DEEP_BLUE} style={{ fontWeight: 800 }}>{SEVERITY.score}</tspan>
      </T>
    </Fig>
  );
};

/** Five reports on one scale. Grey circles are the level probabilities, the blue mark is the score. */
const BugsFig = () => {
  const px = (v: number) => 470 + v * 160;
  return (
    <Fig h={296} label={BUGS.map((b) => `${b.t} ${b.score.toFixed(2)}`).join(' ')}>
      {[0, 1, 2].map((v) => (
        <g key={v}>
          <T x={px(v)} y={20} size={16}>{`Mức ${v}`}</T>
          <path d={`M ${px(v)} 34 V 270`} stroke="#E2E8F0" strokeWidth={2} />
        </g>
      ))}
      <T x={892} y={20} size={16} anchor="end">Điểm</T>
      {BUGS.map((b, i) => {
        const y = 58 + i * 48;
        const between = b.score % 1 !== 0;
        return (
          <g key={b.t}>
            <T x={412} y={y + 6} anchor="end" size={16} weight={between ? 600 : 500}>{b.t}</T>
            <path d={`M ${px(0)} ${y} H ${px(2)}`} stroke="#CBD5E1" strokeWidth={2} />
            {b.levels.map((p, v) => p > 0 && <circle key={v} cx={px(v)} cy={y} r={19 * Math.sqrt(p)} fill="#CBD5E1" />)}
            <circle cx={px(b.score)} cy={y} r={8} fill={DEEP_BLUE} stroke="#FFFFFF" strokeWidth={2} />
            <T x={892} y={y + 7} anchor="end" size={19} weight={between ? 800 : 600} color={between ? DEEP_BLUE : DARK_INK}>{b.score.toFixed(2)}</T>
          </g>
        );
      })}
      <Note y={292}>Vòng xám càng to thì mức đó càng nhiều xác suất, chấm xanh là điểm</Note>
    </Fig>
  );
};

const NoulFig = () => (
  <Fig h={196} label="Khách có đòi gặp người thật không, 0.98. Khách đã liên hệ trước đó chưa, 0.95">
    <Message x={6} y={44} lines={[['Tôi hỏi ba lần rồi. Cho tôi gặp'], ['người thật được không?']]} />
    {([['Khách có đòi gặp người thật không?', 0.98], ['Trước đây khách đã liên hệ chưa?', 0.95]] as const).map(([q, p], i) => (
      <g key={q}>
        <Arrow pts={[[368, 94], [424, 52 + i * 84]]} />
        <Box x={436} y={28 + i * 84} w={320} h={48} t={q} size={16.5} />
        <Arrow pts={[[766, 52 + i * 84], [798, 52 + i * 84]]} />
        <T x={842} y={60 + i * 84} size={24} weight={800} color={DEEP_BLUE}>{p.toFixed(2)}</T>
      </g>
    ))}
  </Fig>
);

const LADDER_X = 446;
const LADDER_W = 252;
const LADDER_Y = 44;
const VERDICT = { no: ['không', '#475569'], ask: ['hỏi người', DEEP_BLUE], yes: ['có', '#475569'] } as const;
/** Six messages from "no" to "yes". The reader moves the two cutoffs and sees what the program does with each message. */
const LadderDemo = () => {
  const [yes, setYes] = useState(NOUL_CUTS.yes);
  const [no, setNo] = useState(NOUL_CUTS.no);
  const px = (v: number) => LADDER_X + v * LADDER_W;
  const bottom = LADDER_Y + WANTS_HUMAN.length * 33;
  const rows = WANTS_HUMAN.map(([t, p]) => ({ t, p, v: p >= yes ? 'yes' : p <= no ? 'no' : 'ask' } as const));
  const asked = rows.filter((r) => r.v === 'ask').length;
  return (
    <>
      <Fig h={bottom + 32} max="max-w-4xl" label={rows.map((r) => `${r.t} ${r.p}, ${VERDICT[r.v][0]}`).join('. ')}>
        <T x={LADDER_X - 18} y={22} anchor="end" size={15} weight={500} color={MUTED}>Tin nhắn</T>
        <T x={LADDER_X} y={22} anchor="start" size={16}>Khách có đòi gặp người thật không?</T>
        <T x={835} y={22} size={15} weight={500} color={MUTED}>Kết luận</T>
        <rect x={px(no)} y={LADDER_Y - 6} width={(yes - no) * LADDER_W} height={bottom - LADDER_Y + 6} rx={6} fill={TONES.blue.fill} />
        {rows.map(({ t, p, v }, i) => {
          const y = LADDER_Y + i * 33;
          const ask = v === 'ask';
          return (
            <g key={t}>
              <T x={LADDER_X - 18} y={y + 20} anchor="end" size={15.5} weight={ask ? 700 : 500}>{t}</T>
              <rect x={LADDER_X} y={y + 4} width={Math.max(4, p * LADDER_W)} height={21} rx={7} fill={ask ? DEEP_BLUE : '#94A3B8'} opacity={ask ? 0.85 : 0.6} />
              <T x={LADDER_X + LADDER_W + 54} y={y + 21} anchor="end" size={18} weight={ask ? 800 : 600} color={ask ? DEEP_BLUE : undefined}>{p.toFixed(2)}</T>
              <rect x={780} y={y} width={110} height={29} rx={10} fill={ask ? DEEP_BLUE : '#F1F5F9'} />
              <T x={835} y={y + 20} size={16} weight={ask ? 700 : 600} color={ask ? '#FFFFFF' : VERDICT[v][1]}>{VERDICT[v][0]}</T>
            </g>
          );
        })}
        {[no, yes].map((v, i) => <path key={i} d={`M ${px(v)} ${LADDER_Y - 6} V ${bottom}`} stroke={DEEP_BLUE} strokeWidth={1.8} strokeDasharray="5 5" />)}
        <T x={450} y={bottom + 26} size={17} weight={600}>
          {`Chương trình tự trả lời ${rows.length - asked} tin, `}<tspan fill={DEEP_BLUE} style={{ fontWeight: 800 }}>{`người xem lại ${asked} tin`}</tspan>
        </T>
      </Fig>
      <div className="mx-auto grid max-w-4xl gap-x-10 md:grid-cols-2">
        <Slider label="Tính là không tới" value={no} min={0.01} max={0.5} step={0.01} onChange={setNo} show={no.toFixed(2)} />
        <Slider label="Tính là có từ" value={yes} min={0.5} max={0.99} step={0.01} onChange={setYes} show={yes.toFixed(2)} />
      </div>
    </>
  );
};

/** Four candidates, the same skill asked as a Noul and as a Score. */
const CandidatesFig = () => {
  const cols = [
    { t: 'Noul', q: 'Có giỏi Python không?', x: 350, full: 1, of: (c: (typeof CANDIDATES)[number]) => c.noul, lit: false },
    { t: 'Score', q: 'Rành Python tới đâu, mức 0 đến 3', x: 632, full: 3, of: (c: (typeof CANDIDATES)[number]) => c.score, lit: true },
  ];
  return (
    <Fig h={256} label={CANDIDATES.map((c) => `${c.t}: Noul ${c.noul}, Score ${c.score}`).join('. ')}>
      <rect x={2} y={148} width={896} height={100} rx={14} fill="#F1F5F9" />
      {cols.map((c) => (
        <g key={c.t}>
          <T x={c.x} y={20} anchor="start" size={18} weight={800} color={c.lit ? DEEP_BLUE : DARK_INK}>{c.t}</T>
          <T x={c.x} y={41} anchor="start" size={15} weight={500} color={MUTED}>{c.q}</T>
          {CANDIDATES.map((d, i) => {
            const v = c.of(d);
            const y = 60 + i * 48;
            return (
              <g key={d.t}>
                <rect x={c.x} y={y} width={190} height={26} rx={8} fill={i > 1 ? '#FFFFFF' : '#F1F5F9'} />
                <rect x={c.x} y={y} width={Math.max(4, (v / c.full) * 190)} height={26} rx={8} fill={c.lit ? DEEP_BLUE : '#94A3B8'} opacity={c.lit ? 0.85 : 0.65} />
                <T x={c.x + 202} y={y + 20} anchor="start" size={18} weight={i > 1 ? 800 : 600} color={c.lit && i > 1 ? DEEP_BLUE : undefined}>{v.toFixed(2)}</T>
              </g>
            );
          })}
        </g>
      ))}
      {CANDIDATES.map((d, i) => <T key={d.t} x={18} y={79 + i * 48} anchor="start" size={16} weight={i > 1 ? 700 : 500}>{d.t}</T>)}
    </Fig>
  );
};

const ALL_FIVE = [
  ['Tin này thuộc phòng nào?', TICKET.team], ['Lý do đổi trả là gì?', TICKET.reason], ['Lỗi giao hàng là gì?', TICKET.delivery], ['Khách muốn gì?', TICKET.wants], ['Giọng của khách ra sao?', TICKET.tone],
] as const;
const ManyFig = () => (
  <Fig h={296} label={ALL_FIVE.map(([q, a]) => { const [t, p] = [...a].sort((m, n) => n[1] - m[1])[0]; return `${q} ${t} ${p}`; }).join('. ')}>
    <Message x={6} y={68} w={330} size={16} />
    {ALL_FIVE.map(([q, answers], i) => {
      const [t, p] = [...answers].sort((m, n) => n[1] - m[1])[0];
      const y = 8 + i * 53;
      return (
        <g key={q}>
          <Arrow pts={[[346, 132], [402, y + 21]]} width={1.8} />
          <Box x={412} y={y} w={236} h={42} t={q} size={16} />
          <Arrow pts={[[656, y + 21], [690, y + 21]]} width={1.8} />
          <Box x={700} y={y} w={124} h={42} t={t} tone="blue" size={16} />
          <T x={836} y={y + 27} anchor="start" size={18} weight={700}>{p.toFixed(2)}</T>
        </g>
      );
    })}
    <Note y={292}>TypeSafe nói: gửi 13 câu một lần nhanh hơn 11.8 lần so với gửi 13 lần nối tiếp nhau</Note>
  </Fig>
);

const SPLIT_W = 0.658;
const SplitFig = () => (
  <Fig h={282} label="Ba câu nhỏ 1.26 trên 2, 1.20 trên 2, 3.00 trên 3, nhân trọng số 0.6, 0.3, 0.1 rồi cộng lại được 0.66">
    <Message x={6} y={26} w={186} lines={[['Xuất PDF quay mãi,'], ['có người nói CSV'], ['cũng hỏng.']]} t="Báo lỗi" size={16} />
    <Box x={6} y={166} w={186} h={46} t="Có nên sửa trước?" size={16.5} dash />
    {TRIAGE.map(({ t, score, top, weight }, i) => {
      const y = 30 + i * 70;
      return (
        <g key={t}>
          <Arrow pts={[[200, 116], [238, y + 23]]} width={1.8} />
          <Box x={248} y={y} w={216} h={46} t={t} tone="blue" size={16} />
          <T x={482} y={y + 29} anchor="start" size={17} weight={600}>{`${score.toFixed(2)} / ${top} = ${(score / top).toFixed(2)}`}</T>
          <T x={640} y={y + 29} size={17} weight={500} color={MUTED}>{`× ${weight}`}</T>
          <Arrow pts={[[676, y + 23], [716, 116]]} width={1.8} />
        </g>
      );
    })}
    <T x={356} y={18} size={14} weight={500} color={MUTED}>Jev trả lời</T>
    <T x={640} y={18} size={14} weight={500} color={MUTED}>Ta đặt</T>
    <rect x={726} y={76} width={168} height={80} rx={14} fill={DEEP_BLUE} />
    <T x={810} y={112} size={26} weight={800} color="#FFFFFF">{SPLIT_W.toFixed(2)}</T>
    <T x={810} y={138} size={15} weight={500} color="#FFFFFF">mức ưu tiên</T>
    <T x={450} y={252} size={17} weight={600}>{`0.6 × 0.63 + 0.3 × 0.60 + 0.1 × 1.00 = ${SPLIT_W.toFixed(2)}`}</T>
    <Note y={277}>Chia cho mức cao nhất để điểm nằm từ 0 đến 1. Báo lỗi này có thêm chi tiết so với bản đã chấm 1.13</Note>
  </Fig>
);

const CALLS = ['Tin này thuộc phòng nào?', 'Khách giận tới mức nào?', 'Có đòi gặp người thật không?', 'Viết thư trả lời khách'] as const;
const NextFig = () => (
  <Fig h={256} label="Một chương trình gọi LLM bốn việc: chọn phòng, chấm mức giận, có đòi gặp người không, và viết thư trả lời. Việc nào thay được">
    <Message x={6} y={64} w={330} size={16} />
    {CALLS.map((t, i) => {
      const y = 28 + i * 58;
      return (
        <g key={t}>
          <Arrow pts={[[346, 128], [392, y + 23]]} width={1.8} />
          <Box x={402} y={y} w={264} h={46} t={t} size={16} />
          <Arrow pts={[[674, y + 23], [706, y + 23]]} width={1.8} />
          <Box x={716} y={y} w={72} h={46} t="LLM" tone="gray" size={16} />
          <T x={848} y={y + 32} size={24} weight={800} color={DEEP_BLUE}>??</T>
        </g>
      );
    })}
    <T x={848} y={16} size={15} weight={500} color={MUTED}>Thay được?</T>
  </Fig>
);

const average = (v: readonly number[]) => v.reduce((a, b) => a + b, 0) / v.length;
const FUNCS = [
  ['Choice', 'giữ cả danh sách', 'choose(text, question, options)'],
  ['Noul', 'lấy xác suất của Yes', 'choose(text, question, ["Yes", "No"])[0]'],
  ['Score', 'cộng mức × xác suất', 'tổng của mức × choose(text, question, levels)'],
] as const;
/** The three question types as thin wrappers over `choose`. */
const FuncsFig = () => (
  <Fig h={206} label={FUNCS.map(([t, what]) => `${t}: ${what}`).join('. ')}>
    <Box x={6} y={66} w={150} h={70} t="choose" sub="một hàm" tone="gray" size={19} />
    {FUNCS.map(([t, what, code], i) => {
      const y = 12 + i * 66;
      return (
        <g key={t}>
          <Arrow pts={[[164, 101], [212, y + 25]]} />
          <Box x={222} y={y} w={104} h={50} t={t} tone="blue" size={18} />
          <T x={346} y={y + 31} anchor="start" size={17} weight={600}>{what}</T>
          <T x={546} y={y + 31} anchor="start" size={14.5} weight={500} color={MUTED}>{code}</T>
        </g>
      );
    })}
  </Fig>
);

type Panel = { t: string; rows: ReadonlyArray<readonly number[]> };
/** The same texts asked in two ways. One row per true group, one dot per text at the number the model gave, a bar at the mean. The right panel is the better way. */
const DotsFig = ({ groups, panels, from, to, ticks }: { groups: readonly string[]; panels: readonly [Panel, Panel]; from: number; to: number; ticks: ReadonlyArray<readonly [number, string]> }) => {
  const pitch = groups.length > 3 ? 42 : 84;
  const top = 58;
  const bottom = top + groups.length * pitch;
  return (
    <Fig h={bottom + 28} label={panels.map((p) => `${p.t}: ${p.rows.map((v, i) => `${groups[i]} trung bình ${average(v).toFixed(2)}`).join(', ')}`).join('. ')}>
      {groups.map((t, i) => <T key={t} x={106} y={top + (i + 0.5) * pitch + 6} anchor="end" size={16} weight={600}>{t}</T>)}
      {panels.map((p, k) => {
        const px = (v: number) => 136 + k * 392 + ((v - from) / (to - from)) * 270;
        const c = k ? DEEP_BLUE : '#64748B';
        return (
          <g key={p.t}>
            <T x={px(from) - 8} y={20} anchor="start" size={17} weight={700} color={k ? DEEP_BLUE : DARK_INK}>{p.t}</T>
            {ticks.map(([v, t]) => (
              <g key={v}>
                <T x={px(v)} y={46} size={14} weight={500} color={MUTED}>{t}</T>
                <path d={`M ${px(v)} 53 V ${bottom}`} stroke="#E2E8F0" strokeWidth={1.8} />
              </g>
            ))}
            {p.rows.map((row, i) => {
              const y = top + (i + 0.5) * pitch;
              const m = average(row);
              return (
                <g key={groups[i]}>
                  {row.map((v, n) => <circle key={n} cx={px(v)} cy={y + (((n * 7) % 11) - 5) * (pitch / 17)} r={4.6} fill={k ? '#6C9BCB' : '#94A3B8'} opacity={0.5} />)}
                  <rect x={px(m) - 3} y={y - pitch * 0.42} width={6} height={pitch * 0.84} rx={3} fill={c} />
                  <T x={px(to) + 46} y={y + 7} size={18} weight={800} color={c}>{m.toFixed(2)}</T>
                </g>
              );
            })}
          </g>
        );
      })}
      <Note y={bottom + 22}>Mỗi chấm là một tin, vạch đậm và số bên phải là trung bình của hàng</Note>
    </Fig>
  );
};

export const QUESTION_TYPE_SLIDES = {
  'jev-shapes': slide(<>Cùng một tin nhắn, chương trình có thể cần một cái tên, một mức, hoặc chỉ có hay không. Jev có <B>một kiểu câu hỏi cho mỗi dạng</B>.</>, <ShapesFig />),
  'jev-choice': slide(<><B>Choice</B> chọn một đáp án trong danh sách. Có thể thêm đáp án Khác, để khi danh sách còn thiếu thì xác suất có chỗ rơi vào, ở đây là 0.35.</>, <TicketChoice q="Lỗi giao hàng là gì?" items={TICKET.delivery} hot={[1, 4]} h={226} note="Thêm một đáp án làm đổi xác suất của các đáp án kia, nên thử lại trước khi dùng" />),
  'jev-score': slide(<>Score chấm theo các mức ta đã tả bằng lời. Điểm 1.48 là <B>trung bình các mức</B>, mức nào nhiều xác suất hơn thì kéo điểm về phía nó.</>, <ScoreFig />),
  'jev-score-line': slide(<>Hỏi cùng một câu về năm báo lỗi thì chúng xếp thành hàng từ nhẹ đến nặng. Nhờ <B>điểm lẻ</B>, chương trình biết lỗi 1.48 nên sửa trước lỗi 1.13.</>, <BugsFig />),
  'jev-noul': slide(<><B>Noul</B> dành cho câu hỏi có hay không. Nó chỉ trả về một số, là xác suất câu trả lời là có. Tin này nói rất rõ nên cả hai số đều gần 1.</>, <NoulFig />),
  'jev-noul-cuts': slide(<>Tin càng rõ thì số càng gần 0 hoặc 1. TypeSafe gợi ý lấy 0.7 và 0.3 làm hai ngưỡng, <B>khoảng giữa để người xem lại</B>. Kéo thử hai ngưỡng.</>, <LadderDemo />),
  'jev-noul-score': slide(<>Noul <B>không đo mức độ</B>. Dùng Python hai năm hay tám năm thì câu trả lời đều gần như là có, muốn thấy ai rành hơn phải hỏi bằng Score.</>, <CandidatesFig />),
  'jev-many': slide(<>Một lần gửi hỏi được nhiều câu về cùng một tin nhắn. Jev trả lời <B>từng câu riêng</B>, câu này không biết câu kia đã trả lời gì.</>, <ManyFig />),
  'jev-split-question': slide(<>Câu hỏi quá rộng nên được <B>tách thành vài câu nhỏ</B>. Jev chấm từng câu, còn chương trình cộng lại theo trọng số ta đặt và ta sửa được.</>, <SplitFig />),
  'jev-types-table': slide(<>Chọn kiểu theo <B>dạng câu trả lời</B> mà chương trình cần. Kiểu thứ tư là Box, dành cho ảnh, và TypeSafe ghi rõ là chưa sẵn sàng để dùng thật.</>, (
    <Table
      head={['Chương trình cần', 'Kiểu', 'Jev trả về', 'Giới hạn']}
      hl={1}
      size={16}
      rows={[
        ['Cái nào trong danh sách', 'Choice', 'Xác suất của từng đáp án', 'Tối đa 255 đáp án'],
        ['Ở mức nào', 'Score', 'Điểm, và xác suất của từng mức', '2 đến 10 mức'],
        ['Có hay không', 'Noul', 'Một số từ 0 đến 1', 'Mỗi câu hỏi một điều'],
        ['Vật nằm ở đâu trong ảnh', 'Box', 'Bốn cạnh, và mức chắc chắn', 'Mỗi câu hỏi một vật'],
      ]}
    />
  )),
  'jev-types-next': slide(<>Nhiều chương trình đang gọi LLM cho cả những việc chỉ cần một lựa chọn. Trong bốn lần gọi này, <B>lần nào thay được bằng Jev</B>, và thay rồi có còn đúng không?</>, <NextFig />),
  'jev-types-sources': slide(<>Mọi ví dụ và con số lấy từ tài liệu của TypeSafe, đo trên bản jev-1.14.0. Bản mới nhất là 1.16.0, ra ngày 16/12/2026. Tin nhắn gốc viết bằng tiếng Anh.</>, (
    <Sources items={[
      ['docs.typesafe.ai/primitives/choice', 'Các câu hỏi trên cùng một tin nhắn, giới hạn 255 đáp án'],
      ['docs.typesafe.ai/primitives/score', 'Năm báo lỗi, cách tính điểm, ba câu nhỏ và trọng số'],
      ['docs.typesafe.ai/primitives/noul', 'Sáu tin nhắn, ngưỡng 0.7 và 0.3, bốn người biết Python'],
      ['docs.typesafe.ai/primitives/box', 'Ghi chú chưa sẵn sàng để dùng thật'],
      ['docs.typesafe.ai/primitives', 'Mỗi câu hỏi trả lời riêng, câu này không biết câu kia'],
      ['docs.typesafe.ai/cookbooks/parallel_questions', '13 câu trong một lần gửi, so với gửi 13 lần nối tiếp nhau'],
      ['docs.typesafe.ai/patterns/companion-noul', 'Đáp án Khác, và cảnh báo về các đáp án còn lại'],
      ['docs.typesafe.ai/models', 'Các bản của Jev'],
    ]} />
  )),
  'jev-qtlab-start': slide(<>Ta tự viết Choice, Noul và Score trên một LLM mở, rồi thử trên chữ do người thật viết. Cả ba chỉ cần <B>một hàm</B> đã có từ lab trước.</>, (
    <LabStart data={['100 nhận xét, 60 tin SMS', 'Yelp và SMS Spam']} model={['Qwen2.5-0.5B-Instruct', 'LLM mở, không phải Jev']} measure={['Trung bình từng nhóm', 'nhóm do người gắn nhãn']} see="Tả mức bằng lời thì điểm tăng theo số sao, chỉ ghi số thì gần như không" />
  )),
  'jev-qtlab-funcs': slide(<>Noul và Score không cần mô hình khác. Noul lấy xác suất của Yes, Score lấy trung bình các mức, <B>cả hai đều gọi <code>choose</code></B>.</>, <FuncsFig />),
  'jev-qtlab-noul': slide(<>Hỏi thẳng có phải tin rác không thì hai nhóm lẫn vào nhau. Hỏi có phải quảng cáo không, <B>điều đọc thấy ngay trong chữ</B>, thì tin rác tách hẳn lên trên 0.5.</>, (
    <DotsFig groups={['Tin rác', 'Tin thường']} from={0} to={1} ticks={[[0, '0'], [0.5, '0.5'], [1, '1']]} panels={[{ t: 'Có phải tin rác không?', rows: LAB_SMS.spamQuestion }, { t: 'Có phải quảng cáo không?', rows: LAB_SMS.adQuestion }]} />
  )),
  'jev-qtlab-score': slide(<>Cùng 100 nhận xét, chỉ đổi cách tả mức. <B>Tả bằng lời</B> thì điểm tăng từ 1.52 lên 3.96 theo số sao, còn mức chỉ có số thì điểm gần như đứng yên quanh 2.</>, (
    <DotsFig groups={['1 sao', '2 sao', '3 sao', '4 sao', '5 sao']} from={1} to={5} ticks={[[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5']]} panels={[{ t: 'Mức chỉ có số: 1 star … 5 stars', rows: LAB_YELP.stars }, { t: 'Mức tả bằng lời: Very bad … Very good', rows: LAB_YELP.words }]} />
  )),
};
