// Lesson 1.1: choosing an answer without writing one, and lab 1.2 on the Jev API. One message on every page.
import { useEffect, useState } from 'react';
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Fig, MUTED, slide, Sources, T, TONES } from '../llm-ai-engineering/transformer/kit';
import { Slider } from './Demo';
import { LabStart } from './Lab';
import { FOREST_AUC, JEV_AUC, TRAINED_AUC } from './churnData';
import { TICKET } from './jevNumbers';
import { Anchor, Message, Note } from './Ticket';

const PALE = '#C9D7E6';

/** A band between two points. Its thickness is a probability. */
const Band = ({ from, to, w, on, op }: { from: readonly [number, number]; to: readonly [number, number]; w: number; on?: boolean; op?: number }) => {
  const mid = (from[0] + to[0]) / 2;
  return <path d={`M ${from[0]} ${from[1]} C ${mid} ${from[1]}, ${mid} ${to[1]}, ${to[0]} ${to[1]}`} fill="none" stroke={on ? DEEP_BLUE : PALE} strokeWidth={w} opacity={op ?? (on ? 0.85 : 1)} />;
};

/** Bands that leave one point stacked on top of each other and end at `ends`. */
const Split = ({ x, y, toX, ends, p, full, best }: { x: number; y: number; toX: number; ends: readonly number[]; p: readonly number[]; full: number; best: number }) => {
  const top = p.map((_, i) => p.slice(0, i).reduce((s, v) => s + v, 0));
  const band = (i: number) => <Band key={i} from={[x, y - full / 2 + (top[i] + p[i] / 2) * full]} to={[toX, ends[i]]} w={Math.max(2.5, p[i] * full)} on={i === best} />;
  return <g>{p.map((_, i) => i).filter((i) => i !== best).map(band)}{band(best)}</g>;
};

const REPLY = ['Tin', 'này', 'nên', 'chuyển', 'cho', 'phòng', 'Thanh', 'toán', 'vì', 'khách', 'bị', 'trừ', 'tiền', 'hai', 'lần'];
const NAME = [6, 7];

/** The written answer, one chip per token, in two rows. `done` is how many tokens are written, `only` lights the team name. */
const Reply = ({ x, y, pitch = 58, done = REPLY.length, only }: { x: number; y: number; pitch?: number; done?: number; only?: boolean }) => (
  <g>
    {REPLY.map((t, i) => {
      const row = i < 8 ? 0 : 1;
      const at = x + (row ? i - 8 : i) * 86;
      const lit = NAME.includes(i) && (only || done > i);
      if (i >= done) return <rect key={i} x={at} y={y + row * pitch} width={76} height={38} rx={10} fill="none" stroke="#D5DEE8" strokeWidth={1.5} strokeDasharray="5 5" />;
      return <Box key={i} x={at} y={y + row * pitch} w={76} h={38} rx={10} t={t} size={16} tone={lit ? 'blue' : 'plain'} op={only && !lit ? 0.38 : 1} />;
    })}
  </g>
);

const WriteFig = () => (
  <Fig h={226} label="LLM viết câu trả lời 15 token. Chương trình chỉ dùng hai token Thanh toán">
    <Box x={6} y={36} w={100} h={64} t="LLM" tone="gray" size={20} />
    <Arrow pts={[[116, 68], [180, 68]]} />
    <Reply x={196} y={18} only />
    <Arrow pts={[[836, 60], [836, 171], [692, 171]]} color={DEEP_BLUE} width={2.8} />
    <T x={390} y={176} anchor="end" size={17}>Chương trình cần</T>
    <Box x={410} y={150} w={270} h={42} t="phòng = Thanh toán" tone="blue" size={18} />
    <Note y={220}>Câu trả lời chỉ để minh họa. Mỗi ô tính là một token cho dễ nhìn</Note>
  </Fig>
);

const NameFig = () => (
  <Fig h={244} label="Tin nhắn và câu hỏi vào Jev, ra Đổi trả 0.35, Giao hàng 0.11, Thanh toán 0.54">
    <Message x={6} y={12} />
    <Box x={6} y={158} w={350} h={46} t="Tin này thuộc phòng nào?" size={17} />
    <Arrow pts={[[364, 108], [408, 108]]} />
    <Split x={500} y={108} toX={644} ends={[34, 100, 176]} p={TICKET.team.map(([, p]) => p)} full={118} best={2} />
    <rect x={414} y={38} width={92} height={140} rx={16} fill={DEEP_BLUE} />
    <T x={460} y={117} size={26} weight={800} color="#FFFFFF">Jev</T>
    {TICKET.team.map(([t, p], i) => {
      const y = [34, 100, 176][i];
      const on = i === 2;
      return (
        <g key={t}>
          <Box x={640} y={y - [23, 20, 33][i]} w={136} h={[46, 40, 66][i]} t={t} tone={on ? 'blue' : 'plain'} strong={on} size={17} />
          <T x={792} y={y + 10} anchor="start" size={on ? 34 : 26} weight={on ? 800 : 600} color={on ? DEEP_BLUE : DARK_INK}>{p.toFixed(2)}</T>
        </g>
      );
    })}
    <Note y={238}>Kết quả ghi trong tài liệu của Jev. Tin nhắn gốc viết bằng tiếng Anh</Note>
  </Fig>
);

const raceState = (n: number): string => {
  if (n === 0) return 'Cả hai chưa chạy lần nào';
  if (n < 7) return `Jev đã trả lời xong. LLM còn ${REPLY.length - n} token nữa mới hết câu`;
  if (n < 15) return 'LLM đã viết tới tên phòng, nhưng câu văn chưa hết';
  return 'LLM viết xong sau 15 lần chạy. Jev chỉ cần 1 lần';
};

const Count = ({ y, n }: { y: number; n: number }) => (
  <g>
    <T x={858} y={y} size={36} weight={800} color={DEEP_BLUE}>{n}</T>
    <T x={858} y={y + 22} size={14} weight={500} color={MUTED}>lần chạy</T>
  </g>
);

/** The reader runs both models one step at a time. */
function Race() {
  const [n, setN] = useState(4);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => (n < REPLY.length ? setN(n + 1) : setPlaying(false)), 450);
    return () => clearTimeout(timer);
  }, [playing, n]);
  let from = 126;
  return (
    <div>
      <Fig h={288} label={`Sau ${n} lần chạy: LLM viết được ${n} trên 15 token, Jev ${n ? 'đã có đủ xác suất' : 'chưa chạy'}`}>
        <Box x={6} y={26} w={100} h={64} t="LLM" tone="gray" size={20} />
        <Reply x={126} y={10} pitch={50} done={n} />
        <Count y={56} n={n} />
        <path d="M 6 116 H 894" stroke="#E2E8F0" strokeWidth={1.6} />
        <rect x={6} y={132} width={100} height={64} rx={13} fill={DEEP_BLUE} />
        <T x={56} y={171} size={20} weight={800} color="#FFFFFF">Jev</T>
        {TICKET.team.map(([t, p], i) => {
          const w = 692 * p;
          const x = from;
          from += w;
          const on = i === 2;
          if (!n) return <rect key={t} x={x + 1} y={132} width={w - 2} height={64} rx={10} fill="none" stroke="#D5DEE8" strokeWidth={1.5} strokeDasharray="5 5" />;
          return (
            <g key={t}>
              <rect x={x + 1} y={132} width={w - 2} height={64} rx={10} fill={on ? DEEP_BLUE : TONES.sky.fill} />
              <T x={x + w / 2} y={158} size={i === 1 ? 14 : 16} weight={500} color={on ? '#FFFFFF' : DARK_INK}>{t}</T>
              <T x={x + w / 2} y={183} size={20} weight={800} color={on ? '#FFFFFF' : DARK_INK}>{p.toFixed(2)}</T>
            </g>
          );
        })}
        <Count y={164} n={Math.min(n, 1)} />
        <T x={450} y={230} size={17} weight={600}>{raceState(n)}</T>
        <Note y={258}>Câu của LLM chỉ để minh họa. TypeSafe nói Jev tính các xác suất cùng lúc, ở đây coi đó là một lần chạy</Note>
        <Note y={280}>Vals AI hỏi 32 câu về một tài liệu: Jev 0.09 giây, GPT-6 Astra 17.48 giây. Gửi cùng lúc thì nhanh hơn 47 lần</Note>
      </Fig>
      <div className="mx-auto mt-2 flex max-w-2xl items-center gap-4">
        <button
          type="button"
          onClick={() => {
            if (n === REPLY.length) setN(0);
            setPlaying(!playing);
          }}
          className="mt-4 w-24 shrink-0 cursor-pointer rounded-xl border border-[#205089] bg-[#205089] px-4 py-2 text-[15.5px] font-medium text-white"
        >
          {playing ? 'Dừng' : 'Chạy'}
        </button>
        <Slider label="Số lần chạy" value={n} min={0} max={REPLY.length} step={1} show={String(n)} onChange={(v) => { setPlaying(false); setN(v); }} />
      </div>
    </div>
  );
}

const GATES = [
  { x: 150, w: 246, pill: 232, pw: 156, q: 'Chuyển cho phòng nào?', rows: TICKET.team, best: 2 },
  { x: 566, w: 246, pill: 638, pw: 168, q: 'Gửi khách được chưa?', rows: [['Gửi luôn', 0.92], ['Người xem lại', 0.08]], best: 0 },
] as const;
const MID = 150;
/** The shop's program: a choice before the LLM and one after it. With `filled`, Jev chooses and the bands follow its probabilities. */
const GatesFig = ({ filled }: { filled?: boolean }) => (
  <Fig h={filled ? 278 : 246} label={filled ? 'Jev chọn phòng Thanh toán với 0.54, LLM viết trả lời, Jev chọn Gửi luôn với 0.92' : 'Tin nhắn, chọn phòng, LLM viết trả lời, chọn gửi luôn hay để người xem lại, rồi tới khách'}>
    <path d="M 20 104 H 114 Q 128 104 128 118 V 176 Q 128 190 114 190 H 36 L 18 206 L 20 190 Q 6 190 6 176 V 118 Q 6 104 20 104 Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth={1.8} />
    {['Giao trễ, sai cỡ,', 'thẻ bị trừ tiền', 'hai lần…'].map((t, i) => <T key={t} x={67} y={130 + i * 22} size={14} weight={500}>{t}</T>)}
    <Arrow pts={[[132, MID], [149, MID]]} />
    {GATES.map((g, k) => {
      const ends = g.rows.map((_, i) => MID + (i - (g.rows.length - 1) / 2) * 50);
      return (
        <g key={g.q}>
          <rect x={g.x} y={6} width={g.w} height={234} rx={18} fill={TONES.blue.fill} stroke={DEEP_BLUE} strokeWidth={filled ? 1.4 : 2.4} />
          <T x={g.x + g.w / 2} y={36} size={18} weight={800} color={DEEP_BLUE}>{filled ? 'Jev chọn' : 'Phải chọn'}</T>
          <T x={g.x + g.w / 2} y={60} size={16}>{g.q}</T>
          {filled
            ? <Split x={g.x + 24} y={MID} toX={g.pill} ends={ends} p={g.rows.map(([, p]) => p)} full={40} best={g.best} />
            : ends.map((y) => <Band key={y} from={[g.x + 24, MID]} to={[g.pill, y]} w={2.4} />)}
          <circle cx={g.x + 24} cy={MID} r={filled ? 24 : 9} fill={DEEP_BLUE} />
          {filled && <T x={g.x + 24} y={MID + 5} size={15} weight={800} color="#FFFFFF">Jev</T>}
          {filled ? <Band from={[g.pill + g.pw, ends[g.best]]} to={[k ? 830 : 420, MID]} w={5} on /> : ends.map((y) => <Band key={y} from={[g.pill + g.pw, y]} to={[k ? 830 : 420, MID]} w={2.4} />)}
          {g.rows.map(([t, p], i) => {
            const on = filled && i === g.best;
            const y = ends[i];
            return (
              <g key={t}>
                <rect x={g.pill} y={y - 19} width={g.pw} height={38} rx={11} fill="#FFFFFF" stroke={on ? DEEP_BLUE : '#94A3B8'} strokeWidth={on ? 2.6 : 1.6} />
                <T x={filled ? g.pill + 10 : g.pill + g.pw / 2} y={y + 5} anchor={filled ? 'start' : 'middle'} size={15} weight={on ? 800 : 500} color={on ? DEEP_BLUE : DARK_INK}>{t}</T>
                {filled && <T x={g.pill + g.pw - 8} y={y + 5} anchor="end" size={15} weight={on ? 800 : 600} color={on ? DEEP_BLUE : DARK_INK}>{p.toFixed(2)}</T>}
              </g>
            );
          })}
        </g>
      );
    })}
    <Box x={420} y={104} w={112} h={92} t="LLM" sub="viết trả lời" tone={filled ? 'orange' : 'gray'} size={20} />
    <Arrow pts={[[536, MID], [565, MID]]} />
    <Box x={828} y={118} w={68} h={64} t="Khách" size={16} />
    {filled && <Note y={270}>Ba số bên trái lấy từ tài liệu của Jev. Hai số bên phải chỉ để minh họa</Note>}
  </Fig>
);

const InsideFig = () => (
  <Fig h={206} label="Jev trả 0.35, 0.11, 0.54. Bên trong Jev chưa biết là gì">
    <Anchor answers={TICKET.team} hot={[2]} model="Jev" sub="là gì?" />
  </Fig>
);

const MENU = ['Home', 'Playground', 'API Keys', 'Usage', 'Billing', 'Settings'];

const Step = ({ x, y, n, t }: { x: number; y: number; n: number; t?: string }) => (
  <g>
    <circle cx={x} cy={y} r={13} fill={DEEP_BLUE} />
    <T x={x} y={y + 5} size={15} weight={800} color="#FFFFFF">{n}</T>
    {t && <T x={x + 22} y={y + 5} anchor="start" size={16}>{t}</T>}
  </g>
);

const BlackButton = ({ x, y, w, t }: { x: number; y: number; w: number; t: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={38} rx={3} fill="#111827" />
    <T x={x + w / 2} y={y + 24} size={15} weight={600} color="#FFFFFF">{t}</T>
  </g>
);

/** The TypeSafe console with one menu entry open. */
const Console = ({ open, step, balance, label, children }: { open: string; step: number; balance: string; label: string; children: React.ReactNode }) => (
  <Fig h={284} label={label}>
    <rect x={6} y={4} width={888} height={252} rx={12} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={1.6} />
    <path d="M 6 42 H 894 M 214 42 V 256" stroke="#DCE3EB" strokeWidth={1.5} />
    <rect x={20} y={11} width={194} height={24} rx={12} fill="#F1F5F9" />
    <T x={117} y={28} size={14} weight={500}>console.typesafe.ai</T>
    {MENU.map((t, i) => {
      const y = 50 + i * 26;
      const on = t === open;
      return (
        <g key={t}>
          {on && <rect x={14} y={y} width={192} height={26} rx={6} fill={TONES.blue.fill} />}
          <T x={28} y={y + 18} anchor="start" size={15} weight={on ? 800 : 500} color={on ? DEEP_BLUE : DARK_INK}>{t}</T>
          {on && <Step x={190} y={y + 13} n={step} />}
        </g>
      );
    })}
    <rect x={18} y={214} width={184} height={34} rx={4} fill="none" stroke="#DCE3EB" strokeWidth={1.5} />
    <T x={30} y={236} anchor="start" size={14} weight={500} color={MUTED}>Balance</T>
    <T x={190} y={236} anchor="end" size={16} weight={600}>{balance}</T>
    {children}
    <Note y={278}>Vẽ lại theo giao diện ngày 1/1/2027</Note>
  </Fig>
);

const CreditFig = () => (
  <Console open="Billing" step={2} balance="$0.00" label="Bước 1: mở console.typesafe.ai, đăng ký bằng email hoặc Google. Bước 2: mở mục Billing. Bước 3: bấm Add credits, trả bằng thẻ">
    <Step x={236} y={23} n={1} t="Đăng ký bằng email hoặc tài khoản Google, rồi đăng nhập" />
    <T x={250} y={86} anchor="start" size={22} weight={800}>Billing</T>
    <BlackButton x={250} y={112} w={150} t="Add credits" />
    <Step x={424} y={131} n={3} t="Nhập số tiền, trả bằng thẻ tín dụng hoặc thẻ ghi nợ" />
    <rect x={250} y={178} width={624} height={54} rx={12} fill={TONES.blue.fill} />
    <T x={562} y={211} size={16} weight={600}>5 đô được khoảng 119 triệu token input, lab cần chưa tới 1 triệu</T>
  </Console>
);

const KeyFig = () => (
  <Console open="API Keys" step={1} balance="$5.00" label="Bước 1: mở mục API Keys. Bước 2: đặt tên key. Bước 3: chọn hạn dùng. Bước 4: bấm Create key rồi chép key">
    <rect x={238} y={52} width={346} height={194} rx={4} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.5} />
    <T x={254} y={78} anchor="start" size={18} weight={800}>Create API key</T>
    {[['Key name', 'jev-lab'], ['Expires', '1 day']].map(([t, v], i) => (
      <g key={t}>
        <T x={254} y={100 + i * 50} anchor="start" size={13} weight={500} color={MUTED}>{t}</T>
        <rect x={254} y={106 + i * 50} width={314} height={28} fill="none" stroke="#CBD5E1" strokeWidth={1.5} />
        <T x={266} y={125 + i * 50} anchor="start" size={15} weight={500}>{v}</T>
      </g>
    ))}
    <path d="M 546 167 l 6 6 l 6 -6" fill="none" stroke="#94A3B8" strokeWidth={1.8} />
    <BlackButton x={446} y={199} w={122} t="Create key" />
    <Step x={612} y={120} n={2} t="Đặt tên cho dễ nhớ" />
    <Step x={612} y={170} n={3} t="Chọn ngày key hết hạn" />
    <Step x={612} y={218} n={4} t="Tạo key rồi chép lại ngay" />
  </Console>
);

const CRITERIA = [['returns', 'Đổi trả, hàng sai hoặc hỏng', '1.0'], ['shipping', 'Giao trễ, thất lạc', '0.0'], ['billing', 'Hóa đơn, thanh toán', '0.0']] as const;
const Code = ({ x, y, t, size = 16 }: { x: number; y: number; t: string; size?: number }) => (
  <text x={x} y={y} fontSize={size} fontWeight={700} fontFamily="ui-monospace, monospace" fill={DEEP_BLUE}>{t}</text>
);

/** What one API call is made of. With `answer`, Jev has read it and each allowed answer has its probability. */
const CallFig = ({ answer }: { answer?: boolean }) => (
  <Fig h={254} label={`state là tin nhắn của khách. Choice gồm instructions là câu hỏi và criteria là ba đáp án returns, shipping, billing.${answer ? ' Jev trả returns 1.0, shipping 0.0, billing 0.0' : ''}`}>
    <Code x={22} y={33} t="state" />
    <Box x={164} y={6} w={472} h={42} t="Giày bị sai cỡ. Đổi sang cỡ 10 được không?" size={16} />
    <rect x={6} y={60} width={644} height={188} rx={14} fill={TONES.blue.fill} />
    <Code x={22} y={82} t="Choice" />
    <Code x={22} y={117} t="instructions" />
    <Box x={164} y={92} w={472} h={38} t="Phòng nào nên xử lý tin này?" size={16} />
    <Code x={22} y={162} t="criteria" />
    {CRITERIA.map(([name, detail, p], i) => {
      const y = 138 + i * 36;
      const on = answer && i === 0;
      return (
        <g key={name}>
          <rect x={164} y={y} width={472} height={31} rx={9} fill="#FFFFFF" stroke={on ? DEEP_BLUE : '#C9D5E3'} strokeWidth={on ? 2.8 : 1.6} />
          <Code x={178} y={y + 21} t={name} size={15} />
          <T x={286} y={y + 21} anchor="start" size={15} weight={500}>{detail}</T>
          {answer && <Arrow pts={[[774, y + 16], [806, y + 16]]} color={on ? DEEP_BLUE : undefined} />}
          {answer && <T x={820} y={y + 24} anchor="start" size={on ? 28 : 21} weight={on ? 800 : 600} color={on ? DEEP_BLUE : DARK_INK}>{p}</T>}
        </g>
      );
    })}
    {answer ? (
      <g>
        <Arrow pts={[[640, 27], [678, 27]]} />
        <Arrow pts={[[652, 154], [678, 154]]} />
        <rect x={682} y={6} width={88} height={242} rx={16} fill={DEEP_BLUE} />
        <T x={726} y={136} size={24} weight={800} color="#FFFFFF">Jev</T>
      </g>
    ) : (
      [['Điều Jev đọc', 32], ['Câu hỏi', 116], ['Các đáp án', 184], ['được phép chọn', 206]].map(([t, y]) => <T key={t} x={666} y={Number(y)} anchor="start" size={17} weight={600}>{t}</T>)
    )}
  </Fig>
);

/** AUC against the number of labelled customers a trained model has seen. Jev sees none, so it is a flat line. */
const ChurnFig = () => {
  const px = (n: number) => 86 + (Math.log10(n / 20) / 2) * 600;
  const py = (v: number) => 216 - ((v - 0.8) / 0.2) * 204;
  return (
    <Fig h={288} label={`Logistic regression: ${TRAINED_AUC.map(([n, v]) => `${n} khách ${v}`).join(', ')}. Random forest train trên 2000 khách: ${FOREST_AUC}. Jev không cần khách nào có nhãn: ${JEV_AUC}`}>
      {[0.8, 0.85, 0.9, 0.95, 1].map((v) => (
        <g key={v}>
          <path d={`M 60 ${py(v)} H 704`} stroke="#E8EDF3" strokeWidth={1.5} />
          <T x={50} y={py(v) + 5} anchor="end" size={14} weight={500} color={MUTED}>{v.toFixed(2)}</T>
        </g>
      ))}
      <path d={`M 60 ${py(JEV_AUC)} H 704`} stroke={DEEP_BLUE} strokeWidth={3} strokeDasharray="9 6" />
      <path d={`M ${TRAINED_AUC.map(([n, v]) => `${px(n)} ${py(v)}`).join(' L ')}`} fill="none" stroke="#94A3B8" strokeWidth={3} />
      {TRAINED_AUC.map(([n, v]) => (
        <g key={n}>
          <circle cx={px(n)} cy={py(v)} r={6.5} fill="#64748B" />
          <T x={px(n)} y={238} size={14} weight={500} color={MUTED}>{String(n).replace(/(?=000$)/, '\u00a0')}</T>
        </g>
      ))}
      <circle cx={px(100)} cy={py(JEV_AUC)} r={13} fill="none" stroke={DEEP_BLUE} strokeWidth={2.6} />
      <circle cx={px(2000)} cy={py(FOREST_AUC)} r={8} fill="#C2703D" />
      <T x={714} y={py(FOREST_AUC) + 5} anchor="start" size={15} weight={600} color="#9A4F22">Random forest</T>
      <T x={714} y={py(0.923) + 1} anchor="start" size={15} weight={600} color="#475569">Logistic regression</T>
      <T x={714} y={py(JEV_AUC) + 11} anchor="start" size={17} weight={800} color={DEEP_BLUE}>{`Jev ${JEV_AUC}`}</T>
      <T x={386} y={260} size={14} weight={500} color={MUTED}>số khách đã biết kết quả dùng để train</T>
      <Note y={284}>AUC trên cùng 500 khách, trục bắt đầu từ 0.80. Đoán bừa được 0.5</Note>
    </Fig>
  );
};

export const CHOOSE_SLIDES = {
  'jev-gates': slide(<>Một cửa hàng giày dùng LLM để viết trả lời cho khách. Trước và sau LLM, chương trình còn <B>phải chọn</B> một trong vài đáp án có sẵn.</>, <GatesFig />),
  'jev-one-name': slide(<>Để chọn phòng, ta có thể hỏi LLM. Nó viết ra cả một câu, mỗi lần chạy thêm một token, trong khi chương trình chỉ cần <B>một cái tên</B>.</>, <WriteFig />),
  'jev-name': slide(<><B>Jev</B> là mô hình của TypeSafe AI, ra mắt tháng 9 năm 2026. Nó đọc tin nhắn, câu hỏi và các đáp án do ta đặt, rồi cho mỗi đáp án một xác suất, không viết chữ nào.</>, <NameFig />),
  'jev-race': slide(<>Bấm Chạy để so. LLM chạy lại cho từng token, còn Jev có đủ ba xác suất sau <B>một lần chạy</B>. Khi Vals AI đo thật, Jev nhanh hơn GPT-6 Astra 194 lần.</>, <Race />),
  'jev-gates-filled': slide(<>Giờ Jev lo cả hai lần chọn, trước và sau LLM. Câu trả lời gửi khách <B>vẫn do LLM viết</B>, Jev không sửa chữ nào trong đó.</>, <GatesFig filled />),
  'jev-inside-next': slide(<>Jev đọc hiểu tin nhắn giống một LLM, nhưng không viết chữ nào. Vậy <B>bên trong Jev</B> có phải là một LLM không?</>, <InsideFig />),
  'jev-api-start': slide(<>Ta gọi Jev thật cho một bài toán quen của Data Science: khách nào của nhà mạng <B>sắp rời đi</B>. Jev chỉ đọc mô tả từng khách, không được xem nhãn.</>, (
    <LabStart data={['500 khách một nhà mạng', 'bộ Iranian Churn, UCI']} model={['Jev, qua API', 'cần tài khoản và key']} measure={['Có xếp khách sắp đi', 'lên trước không']} see="Jev chưa học khách nào thì ngang mô hình được train trên bao nhiêu khách" />
  )),
  'jev-api-credit': slide(<>Jev chỉ chạy trên máy của TypeSafe, nên phải có tài khoản. Tài khoản mới có 0&nbsp;đô, và phải <B>nạp tiền trước</B> thì mới tạo được key.</>, <CreditFig />),
  'jev-api-key': slide(<><B>API key</B> là chuỗi ký tự cho TypeSafe biết ai đang gọi Jev. Nếu chỉ để thử, hãy chọn hạn ngắn, lỡ lộ key thì nó cũng sớm hết dùng được.</>, <KeyFig />),
  'jev-api-declare': slide(<>Trở lại cửa hàng giày. Mỗi lần gọi Jev cần <B>ba thứ</B>: điều cần đọc, câu hỏi, và danh sách đáp án kèm mô tả. Code bên dưới khai báo đúng ba thứ đó.</>, <CallFig />),
  'jev-api-answer': slide(<>Ta gửi cả ba cho Jev. Nó trả về <B>một xác suất</B> cho mỗi đáp án, và ở tin này nó dồn hết cho returns, tức phòng đổi trả.</>, <CallFig answer />),
  'jev-api-end': slide(<>Chưa xem nhãn nào, Jev đã <B>ngang mô hình train trên 100 khách</B>. Nhưng khi có 2&nbsp;000 khách đã biết kết quả, random forest vượt xa Jev.</>, <ChurnFig />),
  'jev-choose-sources': slide(<>Xác suất của Jev trong bài lấy từ tài liệu của TypeSafe, bản jev-1.14.0. Thời gian chạy do Vals AI đo trên bản 1.13. Bản mới nhất là 1.16.0, ra ngày 16/12/2026.</>, (
    <Sources items={[
      ['TypeSafe AI, 15/9/2026', 'Bài ra mắt Jev, typesafe.ai/blog/introducing-system-one-models-and-jev'],
      ['Tài liệu Jev, trang Choice', 'Tin nhắn và xác suất của ba phòng'],
      ['Tài liệu Jev, trang Models', 'Các bản của Jev'],
      ['Vals AI, 10/2026', 'Thời gian chạy của 32 câu hỏi, trung vị của ba lần đo, vals.ai/blogs/independent-evaluation-of-jev'],
    ]} />
  )),
};
