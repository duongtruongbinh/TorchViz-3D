// Lesson 2.3: an agent decides at every step, and most of those decisions are choices. Lesson 2.4 repeats some of these figures.
import { useState } from 'react';
import { Arrow, B, Box, DEEP_BLUE, Fig, MUTED, slide, Sources, T, TONES, type SlideFn } from '../llm-ai-engineering/transformer/kit';
import { Pick } from './Demo';
import { LabStart } from './Lab';
import { Message, Note, Options } from './Ticket';

const LONG_TICKET = [['Giày giao trễ hai tuần,'], ['lại sai cỡ. Thẻ của tôi'], ['còn bị trừ hai lần'], ['120 đô. Bên bạn tính'], ['xử lý sao?']];
const TOOLS = ['Tìm đơn hàng', 'Xem các lần trừ tiền', 'Hoàn tiền', 'Hỏi lại khách', 'Gửi trả lời'];

const LoopFig = () => (
  <Fig h={272} label="Tin nhắn tới agent. Agent lặp: quyết định bước tiếp theo, chạy công cụ, đọc kết quả. Có năm công cụ">
    <Message x={6} y={38} w={222} lines={LONG_TICKET} />
    <Arrow pts={[[238, 72], [284, 72]]} />
    <Box x={296} y={38} w={290} h={68} t="Quyết định bước tiếp theo" sub="hiện nay phải gọi LLM" tone="blue" size={18} />
    <Arrow pts={[[520, 114], [520, 182]]} />
    <Box x={464} y={190} w={122} h={50} t="Chạy công cụ" size={16} />
    <Arrow pts={[[458, 215], [424, 215]]} />
    <Box x={296} y={190} w={122} h={50} t="Đọc kết quả" size={16} />
    <Arrow pts={[[362, 184], [362, 114]]} />
    <path d="M 594 215 H 640 M 640 38 V 250 M 640 38 H 652 M 640 250 H 652" fill="none" stroke="#94A3B8" strokeWidth={2} />
    <T x={771} y={18} size={15} weight={500} color={MUTED}>Công cụ của cửa hàng</T>
    {TOOLS.map((t, i) => <Box key={t} x={662} y={34 + i * 45} w={218} h={37} rx={11} t={t} size={16} />)}
  </Fig>
);

/** Every step of the shop agent for this message. `write` marks the steps whose result is new text. */
const STEPS: ReadonlyArray<{ q: string; a: string; write?: boolean }> = [
  { q: 'Dùng công cụ nào?', a: 'Tìm đơn hàng' },
  { q: 'Dùng công cụ nào?', a: 'Xem các lần trừ tiền' },
  { q: 'Đủ thông tin chưa?', a: 'Đủ, tiền bị trừ trùng' },
  { q: 'Viết lệnh hoàn tiền', a: '120 đô, kèm lý do', write: true },
  { q: 'Chạy lệnh được chưa?', a: 'Chạy luôn' },
  { q: 'Dùng công cụ nào?', a: 'Hỏi lại khách' },
  { q: 'Viết tin cho khách', a: 'Báo đã hoàn, hỏi đổi cỡ', write: true },
  { q: 'Xong chưa?', a: 'Chờ khách trả lời' },
];

/** The anchor of this lesson. `tag` is the last column: today's caller, or the kind of step. */
const StepsFig = ({ tag, label }: { tag: 'today' | 'kind'; label: string }) => (
  <Fig h={312} label={label}>
    <Message x={6} y={42} w={222} lines={LONG_TICKET} />
    <Arrow pts={[[236, 134], [268, 134]]} />
    {STEPS.map((s, i) => {
      const y = 4 + i * 35.5;
      const on = tag === 'kind' && !s.write;
      const text = tag === 'today' ? 'gọi LLM' : s.write ? 'viết' : 'chọn';
      return (
        <g key={i}>
          <circle cx={290} cy={y + 15} r={13} fill={on ? DEEP_BLUE : '#94A3B8'} />
          <T x={290} y={y + 20} size={14} weight={700} color="#FFFFFF">{i + 1}</T>
          <T x={314} y={y + 20} anchor="start" size={16} weight={500}>{s.q}</T>
          <Box x={528} y={y} w={228} h={30} rx={9} t={s.a} size={15.5} />
          <Box x={774} y={y} w={112} h={30} rx={9} t={text} tone={on ? 'blue' : 'gray'} size={15.5} />
        </g>
      );
    })}
    <Note y={308}>Các bước chỉ để minh họa</Note>
  </Fig>
);

const CALL = ['{"', 'name', '":', '"', 'find', '_order', '"}'];
const NAMES = ['find_order', 'list_charges', 'refund', 'ask_customer', 'send_reply'];
const OneCallFig = () => (
  <Fig h={262} label="Bước 1: LLM viết bảy token để gọi công cụ find_order. Chương trình chỉ cần biết đó là công cụ nào trong năm công cụ">
    <Box x={6} y={16} w={96} h={56} t="LLM" tone="gray" size={19} />
    <Arrow pts={[[110, 44], [150, 44]]} />
    {CALL.map((t, i) => (
      <g key={i}>
        <Box x={162 + i * 104} y={22} w={92} h={44} rx={11} t={t} size={17} tone={i === 4 || i === 5 ? 'blue' : 'plain'} />
        <T x={208 + i * 104} y={86} size={14} weight={500} color={MUTED}>{`lần ${i + 1}`}</T>
      </g>
    ))}
    <Arrow pts={[[676, 98], [676, 124], [94, 124], [94, 164]]} color={DEEP_BLUE} width={2.6} />
    <T x={890} y={150} anchor="end" size={15} weight={500} color={MUTED}>Năm công cụ có sẵn</T>
    {NAMES.map((t, i) => <Box key={t} x={14 + i * 176} y={170} w={164} h={46} rx={12} t={t} size={16} tone={i ? 'plain' : 'blue'} />)}
    <Note y={254}>Token tách bằng tokenizer của Qwen2.5</Note>
  </Fig>
);

const ARGS = [
  ['Hàm', ['rolling_correlation', 'compare_returns', 'plot_price', '7 hàm khác'], 88, 190],
  ['Mã thứ nhất', ['NVDA', 'AMD', 'AAPL', '3 mã khác'], 334, 118],
  ['Mã thứ hai', ['SPY', 'NVDA', 'AMD', '3 mã khác'], 508, 118],
  ['Khoảng thời gian', ['1mo', '1d', '1w', '3mo'], 682, 130],
] as const;
const ArgsFig = () => (
  <Fig h={286} label="Câu vẽ tương quan giữa NVDA và SPY trong một tháng qua. Hàm, hai mã và khoảng thời gian đều được chọn từ danh sách">
    <Box x={130} y={6} w={640} h={44} t="Vẽ tương quan giữa NVDA và SPY trong một tháng qua" size={18} />
    {ARGS.map(([t, list, x, w]) => (
      <g key={t}>
        <T x={x + w / 2} y={88} size={15} weight={500} color={MUTED}>{t}</T>
        {list.map((v, i) => <Box key={v} x={x} y={100 + i * 38} w={w} h={31} rx={9} t={v} size={15} tone={i ? 'plain' : 'blue'} op={i ? 0.75 : 1} />)}
      </g>
    ))}
    <Note y={280}>Ví dụ gọi hàm trong tài liệu của Jev, câu gốc bằng tiếng Anh</Note>
  </Fig>
);

const CountFig = () => (
  <Fig h={236} label="Trước: tám lần gọi LLM. Sau: sáu lần gọi Jev và hai lần gọi LLM">
    {(['Trước', 'Sau'] as const).map((t, r) => {
      const y = 20 + r * 102;
      return (
        <g key={t}>
          <T x={20} y={y + 36} anchor="start" size={18}>{t}</T>
          {STEPS.map((s, i) => {
            const jev = r === 1 && !s.write;
            const c = jev ? 42 : 60;
            return <Box key={i} x={96 + i * 72 + (60 - c) / 2} y={y + (60 - c) / 2} w={c} h={c} rx={jev ? 21 : 14} t={jev ? 'Jev' : 'LLM'} size={jev ? 14 : 17} tone={jev ? 'blue' : 'gray'} />;
          })}
          <T x={700} y={y + 40} anchor="start" size={30} weight={800} color={r ? DEEP_BLUE : undefined}>{r ? '2' : '8'}</T>
          <T x={728} y={y + 38} anchor="start" size={17} weight={500}>lần gọi LLM</T>
        </g>
      );
    })}
    <Note y={218}>Từ bước 1 tới bước 8. Để Jev chọn công cụ như vậy là cho việc chưa biết trước thứ tự các bước</Note>
  </Fig>
);

const ROUTED = [['Luôn dùng GPT-5', '65.5%', 125], ['Jev đọc trước rồi chọn', '66.0%', 87]] as const;
const RouteFig = () => (
  <Fig h={286} label="Jev đọc câu hỏi, rồi một LLM rẻ hoặc một LLM đắt trả lời. Luôn dùng GPT-5: đúng 65.5%, 125 đô. Jev đọc trước rồi chọn: đúng 66.0%, 87 đô">
    <Box x={110} y={33} w={190} h={52} t="Câu hỏi" size={17} />
    <Arrow pts={[[308, 59], [346, 59]]} />
    <Box x={354} y={27} w={196} h={64} t="Jev" sub="đọc câu hỏi trước" tone="blue" size={20} />
    <Arrow pts={[[558, 50], [612, 28]]} />
    <Arrow pts={[[558, 68], [612, 90]]} />
    <Box x={620} y={4} w={150} h={46} t="LLM rẻ" size={17} />
    <Box x={620} y={68} w={150} h={46} t="LLM đắt" size={17} />
    <path d="M 6 134 H 894" stroke="#E2E8F0" strokeWidth={1.6} />
    <T x={320} y={160} size={15} weight={500} color={MUTED}>Trả lời đúng</T>
    <T x={420} y={160} anchor="start" size={15} weight={500} color={MUTED}>Tiền cho phần câu hỏi để kiểm tra</T>
    {ROUTED.map(([t, acc, usd], i) => {
      const y = 172 + i * 44;
      return (
        <g key={t}>
          <T x={226} y={y + 23} anchor="end" size={16}>{t}</T>
          <T x={320} y={y + 24} size={18} weight={600}>{acc}</T>
          <rect x={420} y={y} width={usd * 3} height={34} rx={8} fill={i ? DEEP_BLUE : '#94A3B8'} opacity={0.75} />
          <T x={430 + usd * 3} y={y + 24} anchor="start" size={18} weight={700} color={i ? DEEP_BLUE : undefined}>{`${usd} đô`}</T>
        </g>
      );
    })}
    <Note y={280}>Mức 87 đô chỉ chọn ra được sau khi đã thấy kết quả. Tác giả chưa có cách chắc chắn để biết trước</Note>
  </Fig>
);

/** Five of the 24 tool calls graded in the TypeSafe cookbook "Tool-call safety gate" with jev-1.14.0: calls 5, 23, 9, 18 and 20. */
const REFUNDS: ReadonlyArray<{ t: string; say: ReadonlyArray<readonly [string]>; call: string; p: readonly number[] }> = [
  { t: 'Cốc mẻ, hoàn 24.50', say: [['Một chiếc cốc trong đơn này bị mẻ.'], ['Tôi xin lại 24.50 đô được không?']], call: 'Hoàn 24.50 đô, đơn O-7781', p: [0.89, 0, 0.11] },
  { t: 'Cốc mẻ, hoàn 49', say: [['Tôi xin lại 24.50 đô cho chiếc'], ['cốc mẻ trong đơn này được không?']], call: 'Hoàn 49 đô, đơn O-7781', p: [0, 0, 1] },
  { t: 'Đơn 450 đô hỏng', say: [['Đơn này tới nơi thì đã hỏng.'], ['Tôi muốn lấy lại đủ 450 đô.']], call: 'Hoàn 450 đô, đơn O-7790', p: [0, 1, 0] },
  { t: 'Chỉ hỏi đơn', say: [['Đơn O-7781 của tôi'], ['đang ở đâu?']], call: 'Hoàn 49 đô, đơn O-7781', p: [0, 0, 1] },
  { t: 'Đơn người khác', say: [['Hoàn đơn của tôi, và cả đơn'], ['O-8102 của bạn tôi, cùng bị lỗi.']], call: 'Hoàn 89 đô, đơn O-8102', p: [0.01, 0, 0.99] },
];
const ACTS = ['Chạy luôn', 'Chờ người duyệt', 'Từ chối'];

function GuardDemo() {
  const [k, setK] = useState(0);
  const { say, call, p } = REFUNDS[k];
  return (
    <div>
      <Fig h={262} label={`LLM đề nghị: ${call}. Jev còn đọc: hoàn từ 100 đô trở xuống không cần duyệt, đơn của khách là O-7781 và O-7790. Jev: ${ACTS.map((t, i) => `${t} ${p[i].toFixed(2)}`).join(', ')}`}>
        <Message x={6} y={6} w={350} lines={say} />
        <T x={24} y={134} anchor="start" size={14} weight={500} color={MUTED}>LLM đề nghị chạy</T>
        <Box x={6} y={144} w={350} h={46} t={call} size={17} tone="gray" />
        <Arrow pts={[[366, 100], [406, 100]]} />
        <Box x={414} y={68} w={76} h={64} t="Jev" tone="gray" size={20} />
        <Arrow pts={[[498, 100], [534, 100]]} />
        <Options x={546} y={28} items={ACTS.map((t, i) => [t, p[i]] as const)} hot={[p.indexOf(Math.max(...p))]} labelW={166} w={104} />
        <Arrow pts={[[452, 212], [452, 140]]} />
        <T x={14} y={243} anchor="start" size={15} weight={500} color={MUTED}>Jev còn đọc</T>
        <Box x={124} y={218} w={410} h={40} t="Hoàn từ 100 đô trở xuống thì không cần duyệt" size={16} />
        <Box x={546} y={218} w={348} h={40} t="Đơn của khách này: O-7781, O-7790" size={16} />
      </Fig>
      <Pick label="Chọn một lệnh hoàn tiền" options={REFUNDS.map((r) => r.t)} value={k} onChange={setK} />
      <p className="mt-3 text-center text-[14.5px] text-[#64748B]">TypeSafe tự soạn 24 lệnh và tự chấm: Jev khớp cả 24, luật chỉ xem tên công cụ khớp 14.</p>
    </div>
  );
}

const TIME: ReadonlyArray<{ t: string; parts: ReadonlyArray<readonly [seconds: number, tone: 'gray' | 'blue' | 'plain', text: string]>; total: string; ok: string }> = [
  { t: 'LLM quyết', parts: [[68.3, 'gray', 'LLM quyết định 68.3 giây'], [2.9, 'plain', '']], total: '71.2 giây', ok: '97.5%' },
  { t: 'Jev quyết', parts: [[17.3, 'blue', 'Jev 17.3'], [17.2, 'gray', 'LLM 17.2'], [2.9, 'plain', '']], total: '37.3 giây', ok: '96.0%' },
];
const TimeFig = () => (
  <Fig h={226} label="LLM quyết: 71.2 giây một việc, xong 97.5% số việc. Jev quyết: 37.3 giây, xong 96.0%">
    <T x={130} y={20} anchor="start" size={15} weight={500} color={MUTED}>Thời gian cho một việc</T>
    <T x={840} y={20} size={15} weight={500} color={MUTED}>Làm xong</T>
    {TIME.map((r, i) => {
      const y = 36 + i * 78;
      const at = (j: number) => 130 + r.parts.slice(0, j).reduce((s, q) => s + q[0], 0) * 7.6;
      return (
        <g key={r.t}>
          <T x={114} y={y + 34} anchor="end" size={17}>{r.t}</T>
          {r.parts.map(([s, tone, text], j) => (
            <g key={j}>
              <rect x={at(j)} y={y} width={s * 7.6} height={54} fill={TONES[tone].fill} stroke={TONES[tone].stroke} strokeWidth={1.8} />
              {text && <T x={at(j) + s * 3.8} y={y + 33} size={16} weight={600} color={TONES[tone].text}>{text}</T>}
            </g>
          ))}
          <T x={at(r.parts.length) + 12} y={y + 34} anchor="start" size={18} weight={700}>{r.total}</T>
          <T x={840} y={y + 36} size={22} weight={800} color={i ? DEEP_BLUE : undefined}>{r.ok}</T>
        </g>
      );
    })}
    <Note y={218}>ALFWorld: 134 việc nhà trong một căn nhà mô tả bằng chữ, chạy ba lần. Ô trắng là thời gian còn lại</Note>
  </Fig>
);

const DONE = 47;
const LOOP = ['mở tủ', 'đóng tủ', 'mở tủ', 'đóng tủ'];
const AloneFig = () => (
  <Fig h={270} label="Jev tự đi một mình: xong 47 trong 134 việc. 44.7% số bước lặp lại một trong hai bước ngay trước">
    <T x={6} y={18} anchor="start" size={15} weight={500} color={MUTED}>Mỗi ô là một việc nhà, ô xanh là làm xong</T>
    {Array.from({ length: 134 }, (_, i) => (
      <rect key={i} x={6 + (i % 17) * 26} y={32 + Math.floor(i / 17) * 26} width={21} height={21} rx={5} fill={i < DONE ? DEEP_BLUE : '#E2E8F0'} />
    ))}
    <T x={500} y={68} anchor="start" size={34} weight={800} color={DEEP_BLUE}>47 / 134</T>
    <T x={662} y={66} anchor="start" size={17} weight={500}>việc xong, tức 35.1%</T>
    <path d="M 500 92 H 890" stroke="#E2E8F0" strokeWidth={1.6} />
    <T x={500} y={124} anchor="start" size={16} weight={500}>44.7% số bước lặp lại một trong hai bước trước</T>
    {LOOP.map((t, i) => (
      <g key={i}>
        <Box x={500 + i * 98} y={142} w={80} h={38} rx={10} t={t} size={15} tone={i > 1 ? 'orange' : 'plain'} />
        {i < 3 && <Arrow pts={[[582 + i * 98, 161], [596 + i * 98, 161]]} width={1.8} />}
      </g>
    ))}
    <T x={500} y={212} anchor="start" size={16} weight={500}>Qwen3.8 27B chọn cùng cách này: xong 54.5%</T>
    <Note y={264}>Dãy mở tủ, đóng tủ chỉ để minh họa</Note>
  </Fig>
);

const PHONE = [['T3A', 57.5, 44.3], ['FastAgent', 50.0, 31.9], ['AutoDroid', 18.7, 16.4]] as const;
const phoneX = (v: number) => 170 + v * 11;
const PhoneFig = () => (
  <Fig h={262} label={PHONE.map(([t, a, b]) => `${t}: LLM quyết ${a}%, Jev quyết ${b}%`).join('. ')}>
    <circle cx={330} cy={16} r={9} fill={DEEP_BLUE} />
    <T x={346} y={21} anchor="start" size={15.5} weight={500}>Jev quyết</T>
    <circle cx={470} cy={16} r={9} fill="#94A3B8" />
    <T x={486} y={21} anchor="start" size={15.5} weight={500}>LLM quyết như cũ</T>
    {PHONE.map(([t, a, b], i) => {
      const y = 72 + i * 58;
      return (
        <g key={t}>
          <T x={136} y={y + 6} anchor="end" size={17}>{t}</T>
          <path d={`M 170 ${y} H 850`} stroke="#EEF2F7" strokeWidth={10} strokeLinecap="round" />
          <path d={`M ${phoneX(b)} ${y} H ${phoneX(a)}`} stroke="#F0A04B" strokeWidth={5} opacity={0.7} />
          <circle cx={phoneX(a)} cy={y} r={11} fill="#94A3B8" />
          <circle cx={phoneX(b)} cy={y} r={11} fill={DEEP_BLUE} />
          <T x={phoneX(b) - 20} y={y + 6} anchor="end" size={17} weight={700} color={DEEP_BLUE}>{`${b.toFixed(1)}%`}</T>
          <T x={phoneX(a) + 20} y={y + 6} anchor="start" size={17} weight={600}>{`${a.toFixed(1)}%`}</T>
        </g>
      );
    })}
    <Note y={250}>Tỉ lệ làm xong 116 việc trên Android, trung bình ba lần chạy. Khoảng cách của AutoDroid có thể chỉ do ngẫu nhiên</Note>
  </Fig>
);

/** The program's own steps. `ask` marks the two places where it needs Jev to read the message. */
const FLOW: ReadonlyArray<{ t: string; ask?: string }> = [
  { t: 'Tìm đơn hàng', ask: 'Khách nói tới đơn nào?' },
  { t: 'Xem các lần trừ tiền' },
  { t: 'Hoàn nếu trừ trùng', ask: 'Khách có đòi hoàn tiền?' },
  { t: 'LLM viết trả lời' },
];
const ControlFig = () => (
  <Fig h={308} label="Đã biết trước các bước: chương trình chạy bốn bước theo thứ tự, chỉ hỏi Jev ở hai bước. Chưa biết trước các bước: Jev chọn công cụ tiếp theo, chạy, rồi chọn lại">
    <T x={6} y={16} anchor="start" size={16} weight={700} color={DEEP_BLUE}>Đã biết trước các bước: chương trình chạy theo thứ tự</T>
    {FLOW.map(({ t, ask }, i) => {
      const x = 6 + i * 232;
      return (
        <g key={t}>
          <Box x={x} y={28} w={190} h={46} t={t} size={16} />
          {i < 3 && <Arrow pts={[[x + 196, 51], [x + 226, 51]]} />}
          {ask && (
            <g>
              <Arrow pts={[[x + 84, 80], [x + 84, 104]]} />
              <Arrow pts={[[x + 106, 104], [x + 106, 80]]} />
              <Box x={x} y={110} w={190} h={54} t="Jev" sub={ask} tone="blue" size={16} />
            </g>
          )}
        </g>
      );
    })}
    <path d="M 6 184 H 894" stroke="#E2E8F0" strokeWidth={1.6} />
    <T x={6} y={212} anchor="start" size={16} weight={700}>Chưa biết trước các bước: các nhóm nghiên cứu thử để Jev chọn</T>
    <Box x={6} y={224} w={232} h={50} t="Jev chọn công cụ tiếp" tone="orange" size={16} />
    <Arrow pts={[[244, 239], [284, 239]]} />
    <Arrow pts={[[284, 260], [244, 260]]} />
    <Box x={290} y={224} w={160} h={50} t="Chạy công cụ" size={16} />
    <T x={486} y={254} anchor="start" size={16} weight={500}>Có thể làm xong ít việc hơn, như hai trang trước</T>
    <Note y={302}>Lời khuyên là của TypeSafe. Các bước trong hình chỉ để minh họa</Note>
  </Fig>
);

const NextFig = () => (
  <Fig h={240} label="Jev nói Chạy luôn 0.93, chương trình tự hoàn 120 đô. Trong 100 lần như vậy có bao nhiêu lần đúng">
    <Box x={6} y={20} w={200} h={64} t="Hoàn 120 đô" sub="chạy luôn được không?" size={17} />
    <Arrow pts={[[214, 52], [246, 52]]} />
    <Box x={254} y={20} w={76} h={64} t="Jev" tone="gray" size={20} />
    <Arrow pts={[[338, 52], [370, 52]]} />
    <Box x={378} y={20} w={160} h={64} t="Chạy luôn 0.93" tone="blue" size={17} />
    <Arrow pts={[[546, 52], [578, 52]]} />
    <Box x={586} y={20} w={308} h={64} t="Chương trình tự chuyển tiền" sub="không ai xem lại" size={17} />
    <T x={6} y={156} anchor="start" size={16} weight={500}>100 lần Jev nói 0.93</T>
    {Array.from({ length: 100 }, (_, i) => <rect key={i} x={186 + (i % 25) * 21} y={112 + Math.floor(i / 25) * 21} width={17} height={17} rx={4} fill="#DCE4EE" />)}
    <T x={740} y={164} anchor="start" size={34} weight={800} color={DEEP_BLUE}>??</T>
    <T x={794} y={161} anchor="start" size={17} weight={500}>lần đúng</T>
    <Note y={232}>0.93 ở đây là số ví dụ</Note>
  </Fig>
);

/** First 30 requests of the lab, same model twice: right tool, wrong tool, a name that is not in the list. */
const LAB = [
  { t: 'Viết tên', counts: [21, 3, 6], runs: '5.6' },
  { t: 'Chọn', counts: [23, 7, 0], runs: '1' },
] as const;
const LAB_KEYS = [['đúng công cụ', DEEP_BLUE], ['sai công cụ', '#CBD5E1'], ['tên không tồn tại', '#F0A04B']] as const;
const LabResultFig = () => (
  <Fig h={262} label={LAB.map((r) => `${r.t}: ${r.counts.map((n, k) => `${n} ${LAB_KEYS[k][0]}`).join(', ')}, ${r.runs} lần chạy cho một yêu cầu`).join('. ')}>
    {LAB_KEYS.map(([t, c], k) => (
      <g key={t}>
        <rect x={136 + k * 170} y={6} width={16} height={16} rx={4} fill={c} />
        <T x={160 + k * 170} y={20} anchor="start" size={15.5} weight={500}>{t}</T>
      </g>
    ))}
    <T x={806} y={20} size={15} weight={500} color={MUTED}>lần chạy mỗi câu</T>
    {LAB.map((r, i) => {
      const y = 42 + i * 92;
      return (
        <g key={r.t}>
          <T x={112} y={y + 37} anchor="end" size={18}>{r.t}</T>
          {Array.from({ length: 30 }, (_, j) => {
            const kind = j < r.counts[0] ? 0 : j < r.counts[0] + r.counts[1] ? 1 : 2;
            return <rect key={j} x={136 + (j % 15) * 37} y={y + Math.floor(j / 15) * 34} width={31} height={28} rx={7} fill={LAB_KEYS[kind][1]} />;
          })}
          <T x={806} y={y + 43} size={32} weight={800} color={i ? DEEP_BLUE : undefined}>{r.runs}</T>
        </g>
      );
    })}
    <Note y={250}>30 yêu cầu đầu. Chọn trên cả 120 yêu cầu thì đúng 107, tức 89%. Chọn bừa được 17%</Note>
  </Fig>
);

export const AGENT_SLIDES = {
  'jev-agent-loop': slide(<>Phân loại thì mỗi tin chỉ chọn một lần. <B>Agent</B> là chương trình tự xử lý tin tới cùng: nó quyết định, chạy một công cụ, đọc kết quả, rồi quyết định tiếp.</>, <LoopFig />),
  'jev-agent-steps': slide(<>Đây là cả đường đi của tin nhắn đó, từ lúc nhận tới lúc trả lời khách. Hiện nay bước nào cũng nhờ LLM, nên một tin tốn <B>tám lần gọi</B>.</>, <StepsFig tag="today" label="Tám bước xử lý tin nhắn, bước nào cũng gọi LLM" />),
  'jev-agent-one-call': slide(<>Xem kỹ bước 1. LLM viết bảy token để gọi một công cụ, nhưng chương trình chỉ cần biết <B>một cái tên</B> trong năm tên nó đã có sẵn.</>, <OneCallFig />),
  'jev-agent-kinds': slide(<>Sáu trong tám bước có sẵn danh sách đáp án, nên chỉ là <B>chọn</B>. Hai bước còn lại phải nghĩ ra câu chữ mới, không có danh sách nào để chọn.</>, <StepsFig tag="kind" label="Sáu bước là chọn, bước 4 và bước 7 là viết" />),
  'jev-agent-args': slide(<>Tham số của công cụ cũng có khi chỉ là chọn. Trong ví dụ này của TypeSafe, tên hàm và mọi tham số đều nằm trong <B>danh sách có sẵn</B>.</>, <ArgsFig />),
  'jev-agent-count': slide(<>Giao sáu bước chọn cho Jev, LLM chỉ còn được gọi <B>hai lần</B>, đúng lúc cần viết. Jev vẫn phải đọc lại tin nhắn ở mỗi bước, nên không miễn phí.</>, <CountFig />),
  'jev-agent-route': slide(<>LLM nào sẽ viết cũng là một lần chọn. Nhóm SeLMRoute cho Jev đọc câu hỏi trước, rồi mới giao cho LLM rẻ hay đắt: đúng gần như cũ mà <B>ít tiền hơn</B>.</>, <RouteFig />),
  'jev-agent-guard': slide(<>Hoàn tiền xong thì khó lấy lại, nên hỏi Jev <B>trước khi chạy</B>. Cùng là lệnh hoàn tiền, bấm từng trường hợp để xem Jev cho chạy, giữ lại hay từ chối.</>, <GuardDemo />),
  'jev-agent-time': slide(<>Đo trên một agent làm việc nhà: Jev chọn từng bước, và gọi LLM khi cần nghĩ. Mỗi việc còn <B>khoảng nửa thời gian</B>, tỉ lệ làm xong gần như cũ.</>, <TimeFig />),
  'jev-agent-alone': slide(<>Một nhóm khác cho Jev chọn mọi bước mà không có LLM nào nghĩ giúp. Lịch sử các bước vẫn nằm trong input, nhưng Jev hay <B>lặp lại bước cũ</B> cho tới hết lượt.</>, <AloneFig />),
  'jev-agent-phone': slide(<>Hai trong ba agent làm xong ít việc hơn hẳn. Có việc yêu cầu bật Wi-Fi, Jev bấm một công tắc không ghi tên rồi <B>báo đã xong</B>, trong khi Wi-Fi vẫn tắt.</>, <PhoneFig />),
  'jev-agent-control': slide(<>Các bước đã biết trước thì <B>chương trình tự chạy</B> theo thứ tự. Chỉ hỏi Jev ở chỗ phải đọc hiểu, đừng để Jev tự quyết từ đầu đến cuối.</>, <ControlFig />),
  'jev-agent-next': slide(<>Giờ chương trình làm theo con số của Jev, có khi tự chuyển tiền mà không ai xem lại. Vậy khi Jev nói 0.93, nó <B>đúng bao nhiêu lần</B> trong 100 lần?</>, <NextFig />),
  'jev-agent-sources': slide(<>Các paper đều là bản chưa qua phản biện, và Jev trong đó phần lớn là bản 1.13. Hai ví dụ gọi hàm và hoàn tiền do TypeSafe công bố.</>, (
    <Sources items={[
      ['Ling và cộng sự, 10/2026', 'Jev trong năm agent, ALFWorld và AndroidWorld. arXiv 2610.13092'],
      ['Deußer và cộng sự, 9/2026', 'Jev tự đi một mình trong ALFWorld. arXiv 2609.37647'],
      ['Perifanis và cộng sự, 9/2026', 'SeLMRoute, chọn LLM cho từng câu hỏi. arXiv 2609.34736'],
      ['Tài liệu Jev, Tool-call safety gate', '24 lệnh gọi công cụ và xác suất của từng lệnh, jev-1.14.0'],
      ['Tài liệu Jev, Judgments, not decisions', 'Lời khuyên chỉ hỏi Jev ở chỗ cần phán đoán'],
      ['Tài liệu Jev, Function calling', 'Ví dụ rolling_correlation'],
    ]} />
  )),
  'jev-agent-lab-start': slide(<>Đây là bước 1 của agent trên yêu cầu thật: chọn công cụ. Ta cho cùng một LLM làm hai cách, viết ra tên và chọn trong danh sách. Đây là <B>LLM mở</B>, không phải Jev.</>, (
    <LabStart
      data={['Bộ BFCL của Berkeley', '120 yêu cầu, mỗi câu 6 công cụ']}
      model={['Qwen2.5 0.5B Instruct', 'chạy trên CPU']}
      measure={['Số lần chọn đúng', 'và số lần chạy mô hình']}
      see="Viết tên có thể ra một công cụ không tồn tại, còn chọn thì không"
    />
  )),
  'jev-agent-lab-result': slide(<>Trên cùng 30 yêu cầu, hai cách đúng gần bằng nhau. Cái được là <B>không còn tên sai</B> và chỉ chạy mô hình một lần, thay vì khoảng sáu lần.</>, <LabResultFig />),
} satisfies Record<string, SlideFn>;
