// Lesson 4.3: one assistant built from choices and a single LLM that writes.
import { useState } from 'react';
import { Arrow, B, Box, Compare, DEEP_BLUE, Fig, MUTED, slide, Sources, T, TONES } from '../llm-ai-engineering/transformer/kit';
import { Pick } from './Demo';
import { EASY_TEAM, TICKET } from './jevNumbers';
import { LabBars, LabStart } from './Lab';
import { ROUTED, ROUTE_RESULT, ROUTE_TOPICS } from './systemData';
import { EASY_TICKET, Message, Note } from './Ticket';

const JOBS = [
  ['Cần trả lời không?', 'chọn'], ['Chuyện gì?', 'chọn'], ['Đủ chắc chưa?', 'so số'], ['Soạn câu trả lời', 'viết'], ['Gửi được chưa?', 'chọn'],
] as const;
const JobsFig = () => (
  <Fig h={196} label={JOBS.map(([t, k], i) => `${i + 1}. ${t} ${k}`).join('. ')}>
    <path d="M 90 62 H 810" stroke="#CBD5E1" strokeWidth={3} />
    {JOBS.map(([t, kind], i) => {
      const x = 90 + i * 180;
      const write = kind === 'viết';
      return (
        <g key={t}>
          <circle cx={x} cy={62} r={34} fill={write ? DEEP_BLUE : '#FFFFFF'} stroke={write ? DEEP_BLUE : '#94A3B8'} strokeWidth={2.4} />
          <T x={x} y={68} size={17} weight={700} color={write ? '#FFFFFF' : undefined}>{kind}</T>
          <T x={x} y={130} size={16} weight={write ? 700 : 500} color={write ? DEEP_BLUE : undefined}>{t}</T>
        </g>
      );
    })}
    <Note y={178}>Vòng tròn xanh là việc duy nhất phải viết ra chữ</Note>
  </Fig>
);

const SIGNS = [
  ['"Chỉ trả lời tên phòng, không giải thích."', 'Choice'],
  ['"Trả lời yes hoặc no."', 'Noul'],
  ['"Cho điểm từ 1 đến 5, chỉ ghi số."', 'Score'],
] as const;
const SignsFig = () => (
  <Fig h={222} label={SIGNS.map(([p, k]) => `${p} thay bằng ${k}`).join('. ')}>
    <T x={20} y={20} anchor="start" size={15} weight={500} color={MUTED}>Câu dặn trong prompt cũ</T>
    <T x={740} y={20} size={15} weight={500} color={MUTED}>Thay bằng</T>
    {SIGNS.map(([p, k], i) => (
      <g key={k}>
        <rect x={20} y={34 + i * 62} width={500} height={48} rx={12} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.8} />
        <T x={42} y={64 + i * 62} anchor="start" size={17} weight={500}>{p}</T>
        <Arrow pts={[[532, 58 + i * 62], [636, 58 + i * 62]]} />
        <Box x={650} y={34 + i * 62} w={180} h={48} t={k} tone="blue" size={18} />
      </g>
    ))}
  </Fig>
);

/** One square per run of the LLM. */
const RUNS = [['Ba lần chọn', 45], ['Một câu trả lời', 40]] as const;
const RunsFig = () => {
  const rows = [{ t: 'LLM lo hết', runs: [45, 40], sum: '85 lần chạy' }, { t: 'LLM chỉ viết', runs: [0, 40], sum: '40 lần chạy, 3 lần chọn' }];
  return (
    <Fig h={232} label="LLM lo hết cần 85 lần chạy. LLM chỉ viết câu trả lời cần 40 lần chạy và 3 lần chọn">
      {rows.map((r, k) => {
        const y = 12 + k * 98;
        return (
          <g key={r.t}>
            <T x={6} y={y + 40} anchor="start" size={17}>{r.t}</T>
            {Array.from({ length: r.runs[0] + r.runs[1] }).map((_, i) => {
              const n = r.runs[0] ? i : i + 45;
              const choose = n < 45;
              return <rect key={i} x={140 + (n % 45) * 11.4} y={y + (choose ? 4 : 36)} width={9} height={22} rx={2.5} fill={choose ? '#94A3B8' : DEEP_BLUE} />;
            })}
            {!r.runs[0] && [0, 1, 2].map((i) => <circle key={i} cx={148 + i * 24} cy={y + 15} r={8} fill="#FFFFFF" stroke="#64748B" strokeWidth={2} />)}
            <T x={672} y={y + 40} anchor="start" size={16} weight={k ? 700 : 500} color={k ? DEEP_BLUE : undefined}>{r.sum}</T>
          </g>
        );
      })}
      <g>
        <rect x={140} y={200} width={9} height={18} rx={2.5} fill="#94A3B8" /><T x={156} y={214} anchor="start" size={14} weight={500} color={MUTED}>{RUNS[0][0]}, viết ra chữ</T>
        <rect x={330} y={200} width={9} height={18} rx={2.5} fill={DEEP_BLUE} /><T x={346} y={214} anchor="start" size={14} weight={500} color={MUTED}>{RUNS[1][0]}</T>
        <T x={894} y={214} anchor="end" size={14} weight={500} color={MUTED}>Số token chỉ để minh họa</T>
      </g>
    </Fig>
  );
};

const LANES = [
  { lines: EASY_TICKET, top: EASY_TEAM[0], over: true, act: 'Gửi hướng dẫn đổi cỡ', sub: 'câu soạn sẵn, không cần LLM' },
  { lines: undefined, top: TICKET.team[2], over: false, act: 'LLM viết nháp', sub: 'người ở cửa hàng xem rồi gửi' },
] as const;
const LanesFig = () => (
  <Fig h={320} label="Tin đổi cỡ được 1.00, trên ngưỡng 0.7, gửi câu soạn sẵn. Tin ba chuyện chỉ được 0.54, dưới 0.7, LLM viết nháp cho người xem">
    {LANES.map((l, i) => {
      const y = 8 + i * 144;
      const [t, p] = l.top;
      return (
        <g key={l.act}>
          <Message x={6} y={y + (i ? 0 : 12)} w={332} lines={l.lines} size={16} />
          <Arrow pts={[[346, y + 62], [384, y + 62]]} />
          <Box x={394} y={y + 34} w={130} h={56} t={t} sub={p.toFixed(2)} size={17} />
          <Arrow pts={[[532, y + 62], [628, y + 62]]} color={l.over ? DEEP_BLUE : undefined} />
          <T x={578} y={y + 48} size={15} weight={600} color={l.over ? DEEP_BLUE : MUTED}>{l.over ? 'trên 0.7' : 'dưới 0.7'}</T>
          <Box x={638} y={y + 30} w={256} h={64} t={l.act} sub={l.sub} tone={l.over ? 'blue' : 'plain'} size={17} />
        </g>
      );
    })}
    <Note y={310}>Xác suất lấy từ tài liệu của Jev. Ngưỡng 0.7 do bài này đặt</Note>
  </Fig>
);

const RISKS = [
  ['Chuyển tin cho một phòng', 0.5, 'sai thì chuyển lại'], ['Gửi luôn câu soạn sẵn', 0.7, 'sai thì khách phải hỏi lại'], ['Tự hoàn tiền', 0.98, 'sai thì mất tiền'],
] as const;
const RisksFig = () => (
  <Fig h={236} label={RISKS.map(([t, v, why]) => `${t} cần ${v}, ${why}`).join('. ')}>
    {RISKS.map(([t, v, why], i) => {
      const y = 20 + i * 64;
      const px = (p: number) => 280 + p * 340;
      return (
        <g key={t}>
          <T x={262} y={y + 18} anchor="end" size={16.5}>{t}</T>
          <rect x={280} y={y + 2} width={340} height={22} rx={8} fill="#F1F5F9" />
          <rect x={px(v)} y={y + 2} width={340 * (1 - v)} height={22} rx={6} fill={DEEP_BLUE} opacity={0.8} />
          <path d={`M ${px(v)} ${y - 6} V ${y + 32}`} stroke={DEEP_BLUE} strokeWidth={2.4} />
          <T x={px(v) - 8} y={y + 19} anchor="end" size={16} weight={700} color={DEEP_BLUE}>{v.toFixed(2)}</T>
          <T x={644} y={y + 18} anchor="start" size={16} weight={500}>{why}</T>
        </g>
      );
    })}
    <Note y={226}>Phần xanh là khoảng được tự làm. Ba ngưỡng chỉ để minh họa</Note>
  </Fig>
);

/** Six real bank messages and where the lab sent them. */
function TryFig() {
  const [k, setK] = useState(0);
  const m = ROUTED[k];
  const sure = m.top[0][1] >= ROUTE_RESULT.cut && m.top[0][0] !== ROUTE_TOPICS.other;
  return (
    <div>
      <Fig h={236} label={`${m.text}. ${m.top.map(([t, p]) => `${t} ${p.toFixed(2)}`).join(', ')}. ${sure ? m.act : 'LLM viết nháp'}`}>
        <rect x={6} y={6} width={888} height={62} rx={14} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.8} />
        <T x={450} y={33} size={16.5}>{`"${m.text}"`}</T>
        <T x={450} y={56} size={14.5} weight={500} color={MUTED}>{m.gloss}</T>
        {m.top.map(([t, p], i) => {
          const y = 92 + i * 44;
          return (
            <g key={t}>
              <T x={212} y={y + 21} anchor="end" size={16} weight={i ? 500 : 700}>{t}</T>
              <rect x={226} y={y + 4} width={220} height={24} rx={7} fill="#F1F5F9" />
              <rect x={226} y={y + 4} width={Math.max(3, 220 * p)} height={24} rx={7} fill={i ? '#94A3B8' : DEEP_BLUE} opacity={0.85} />
              <T x={458} y={y + 22} anchor="start" size={17} weight={i ? 500 : 700}>{p.toFixed(2)}</T>
            </g>
          );
        })}
        <Arrow pts={[[516, 150], [588, 150]]} color={sure ? DEEP_BLUE : undefined} />
        <Box x={600} y={112} w={294} h={76} t={sure ? m.act : 'LLM viết nháp'} sub={sure ? (m.wrong ?? 'không viết token nào') : 'người xem rồi gửi'} tone={m.wrong ? 'orange' : sure ? 'blue' : 'plain'} size={17} />
      </Fig>
      <Pick label="Chọn một tin nhắn" options={ROUTED.map((r) => r.name)} value={k} onChange={setK} />
    </div>
  );
}

/** Every square is one message of the lab. */
const ResultFig = () => {
  const { right, wrong, total } = ROUTE_RESULT;
  const parts = [[right, DEEP_BLUE, 'Trả lời bằng câu soạn sẵn, đúng chuyện'], [wrong, TONES.orange.stroke, 'Câu soạn sẵn nhưng nhầm chuyện'], [total - right - wrong, '#CBD5E1', 'Chuyển cho LLM viết nháp']] as const;
  return (
    <Fig h={262} label={parts.map(([n, , t]) => `${n} tin: ${t}`).join('. ')}>
      {Array.from({ length: total }).map((_, i) => (
        <rect key={i} x={10 + (i % 20) * 24} y={6 + Math.floor(i / 20) * 24} width={19} height={19} rx={4} fill={i < right ? DEEP_BLUE : i < right + wrong ? TONES.orange.stroke : '#CBD5E1'} />
      ))}
      {parts.map(([n, c, t], i) => (
        <g key={t}>
          <rect x={530} y={34 + i * 68} width={19} height={19} rx={4} fill={c} />
          <T x={562} y={51 + i * 68} anchor="start" size={21} weight={700}>{n}</T>
          <T x={562} y={75 + i * 68} anchor="start" size={15.5} weight={500} color={MUTED}>{t}</T>
        </g>
      ))}
    </Fig>
  );
};

const ASK = [
  ['Có cần câu chữ hay lời giải thích không?', 'có', 'LLM viết'],
  ['Có phải tính hay suy luận nhiều bước không?', 'có', 'Code tính, LLM suy luận'],
  ['Đã có nhiều ví dụ gắn nhãn, và nhãn ít đổi?', 'có', 'Mô hình phân loại nhỏ'],
  ['Dữ liệu có được gửi ra ngoài không?', 'không', 'LLM mở, đọc xác suất'],
] as const;
const AskFig = () => (
  <Fig h={308} label={`${ASK.map(([q, a, to]) => `${q} ${a} thì dùng ${to}`).join('. ')}. Còn lại dùng Jev`}>
    {ASK.map(([q, a, to], i) => {
      const y = 4 + i * 62;
      return (
        <g key={q}>
          <Box x={6} y={y} w={430} h={42} t={q} size={16} />
          <Arrow pts={[[444, y + 21], [600, y + 21]]} />
          <T x={518} y={y + 14} size={15} weight={600} color={MUTED}>{a}</T>
          <Box x={612} y={y} w={270} h={42} t={to} tone="gray" size={16.5} />
          <Arrow pts={[[221, y + 44], [221, y + 60]]} width={1.8} />
        </g>
      );
    })}
    <Box x={6} y={254} w={430} h={46} t="Jev" tone="blue" size={19} />
  </Fig>
);

const CHECKS = [
  ['200 đến 400 tin cũ', 'đã có đáp án đúng'], ['Đếm số đúng', 'so với LLM đang dùng'], ['So số nói và số đúng', 'chỉnh bằng temperature'], ['Chọn ngưỡng', 'riêng cho từng việc'], ['Đảo thứ tự đáp án', 'xem có đổi câu trả lời'],
] as const;
const ChecksFig = () => (
  <Fig h={222} label={CHECKS.map(([t, s], i) => `${i + 1}. ${t}, ${s}`).join('. ')}>
    {CHECKS.map(([t, s], i) => {
      const x = 6 + (i % 3) * 306;
      const y = i < 3 ? 16 : 130;
      return (
        <g key={t}>
          <Box x={x} y={y} w={272} h={78} t={t} sub={s} tone={i ? 'plain' : 'blue'} size={17} />
          <circle cx={x + 18} cy={y + 2} r={14} fill={DEEP_BLUE} />
          <T x={x + 18} y={y + 7} size={14} weight={700} color="#FFFFFF">{i + 1}</T>
          {i % 3 < 2 && i < 4 && <Arrow pts={[[x + 277, y + 39], [x + 301, y + 39]]} width={2} />}
        </g>
      );
    })}
  </Fig>
);

export const SYSTEM_SLIDES = {
  'jev-sys-jobs': slide(<>Quay lại cửa hàng giày. Chương trình của họ, từ đây gọi là trợ lý, làm năm việc cho mỗi tin, và <B>chỉ một việc</B> cần viết ra chữ.</>, <JobsFig />),
  'jev-sys-signs': slide(<>Trong chương trình đang chạy, chỗ thay được rất dễ nhận ra. Đó là những prompt <B>cấm LLM viết dài</B> vì chương trình chỉ cần một đáp án.</>, <SignsFig />),
  'jev-sys-runs': slide(<>Thay ba prompt đó thì LLM chỉ còn viết câu trả lời gửi khách. Mỗi ô dưới đây là <B>một lần chạy</B> cả mô hình để ra một token.</>, <RunsFig />),
  'jev-sys-lanes': slide(<>Tin dễ được nhận ra chắc chắn nên gửi ngay câu soạn sẵn. Tin có ba chuyện chỉ được 0.54 nên <B>cần LLM và người</B>.</>, <LanesFig />),
  'jev-sys-risks': slide(<>Một ngưỡng không dùng chung cho mọi việc được. Việc nào <B>làm sai càng đắt</B> thì mô hình càng phải chắc mới được tự làm.</>, <RisksFig />),
  'jev-sys-try': slide(<>Đây là tin nhắn khách hỏi ngân hàng trong bộ Banking77, kèm xác suất của một LLM mở. Chọn từng tin để xem nó <B>đi đường nào</B>.</>, <TryFig />),
  'jev-sys-result': slide(<>Lab sau chạy trợ lý này trên {ROUTE_RESULT.total} tin nhắn thật. <B>{ROUTE_RESULT.right + ROUTE_RESULT.wrong} tin</B> được trả lời mà LLM không phải viết token nào, và {ROUTE_RESULT.wrong} tin trong đó bị nhầm.</>, <ResultFig />),
  'jev-sys-ask': slide(<>Gặp một việc mới, hỏi lần lượt bốn câu này từ trên xuống. Đi hết cả bốn mà không rẽ thì <B>Jev hợp</B> với việc đó.</>, <AskFig />),
  'jev-sys-checks': slide(<>Trước khi cho chạy thật, cần vài trăm tin cũ đã có đáp án. Chọn temperature và ngưỡng trên một phần, rồi <B>đo lại trên phần còn lại</B>.</>, <ChecksFig />),
  'jev-sys-balance': slide(<>Thay LLM viết bằng một lần chọn thì có được và có mất. Ở những chỗ chương trình <B>chỉ cần đáp án</B>, phần mất ít khi được dùng tới.</>, (
    <Compare cols={[
      { t: 'Được', tone: 'blue', rows: [['Tốc độ', 'Một lần chạy cho mỗi câu hỏi'], ['Đáp án', 'Luôn nằm trong danh sách đã đặt'], ['Mức chắc chắn', 'Có một số để so với ngưỡng']] },
      { t: 'Mất', tone: 'gray', rows: [['Lời giải thích', 'Không biết vì sao chọn như vậy'], ['Chỗ để tính', 'Câu nhiều bước thì sai nhiều'], ['Đáp án ngoài danh sách', 'Chỉ có nếu ta thêm "Khác"']] },
    ]} />
  )),
  'jev-sys-sources': slide(<>Xác suất của hai tin ở cửa hàng giày đến từ tài liệu của TypeSafe. Kết quả trên 200 tin ngân hàng đo trong lab ở bài sau.</>, (
    <Sources items={[
      ['Banking77', 'Câu khách hỏi ngân hàng, bản mteb/banking77 trên Hugging Face'],
      ['Tài liệu Jev, trang Choice', 'Xác suất của hai tin nhắn cửa hàng giày, bản jev-1.14.0. Bản mới nhất là 1.16.0'],
      ['Vals AI, 2026', 'Khuyên dùng 200 đến 400 tin có đáp án, 30% để chọn và 70% để đo'],
      ['Casanueva và cộng sự, 2020', 'arXiv 2003.04807, bài giới thiệu Banking77'],
      ['Các bài 3.1, 3.3 và 4.1', 'Nguồn của phần chỉnh xác suất, ngưỡng và thứ tự đáp án'],
    ]} />
  )),
  'jev-sys-lab': slide(<>Lab ráp các phần đã học thành một trợ lý. Nó nhận tin nhắn thật, tự trả lời khi chắc, và <B>chỉ gọi LLM viết</B> khi không chắc.</>, (
    <LabStart data={['200 tin Banking77', 'khách hỏi ngân hàng']} model={['Qwen2.5-0.5B', 'LLM mở, dùng như Jev']} measure={['Tự trả lời bao nhiêu', 'đúng bao nhiêu']} see="LLM bớt được hơn nửa số token phải viết" />
  )),
  'jev-sys-lab-end': slide(<>Trợ lý chỉ gọi LLM viết cho những tin nó không chắc, nên số token phải viết <B>giảm hẳn</B> so với để LLM trả lời mọi tin.</>, (
    <LabBars items={[['LLM trả lời mọi tin', ROUTE_RESULT.tokensBefore], ['Chọn trước, viết khi cần', ROUTE_RESULT.tokensAfter]]} best={1} full={ROUTE_RESULT.tokensBefore * 1.15} unit=" token" note={`Ước tính cho ${ROUTE_RESULT.total} tin nhắn, từ độ dài trung bình đo trên 12 tin`} />
  )),
};
