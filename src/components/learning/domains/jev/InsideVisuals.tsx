// Lesson 1.3: what is known about the inside of Jev, and what other teams rebuilt from the outside.
import { useState } from 'react';
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Fig, MUTED, slide, Sources, T, TONES } from '../llm-ai-engineering/transformer/kit';
import { Slider } from './Demo';
import { LabStart } from './Lab';
import { Message, Note, Options, TEAMS } from './Ticket';

const GUESSES = [
  ['Một LLM được sửa lại', 'train thêm để chỉ chọn đáp án', 'Đã có, như Nimble, Open-Jev'],
  ['Một mô hình kiểu khác', 'chỉ đọc, không viết thành câu', 'Đã có, như UltraBERT-JEV'],
] as const;
/** Two ideas of what sits inside. `after` replaces the output with what other teams built. */
const GuessesFig = ({ after }: { after?: boolean }) => (
  <Fig h={210} label={GUESSES.map(([t, , who]) => (after ? `${t}: ${who}` : t)).join('. ')}>
    {GUESSES.map(([t, sub, who], i) => {
      const y = 10 + i * 104;
      return (
        <g key={t}>
          <Box x={6} y={y + 14} w={170} h={56} t="Tin nhắn, câu hỏi" size={16} />
          <Arrow pts={[[184, y + 42], [226, y + 42]]} />
          <Box x={236} y={y} w={330} h={84} t={t} sub={sub} tone={i ? 'teal' : 'blue'} size={17} />
          <Arrow pts={[[574, y + 42], [616, y + 42]]} />
          <Box x={626} y={y + 14} w={268} h={56} t={after ? who : 'Xác suất từng đáp án'} size={16} />
        </g>
      );
    })}
  </Fig>
);

const SAID = [
  ['Không phải LLM, một kiến trúc mới', 'Kiến trúc đó ra sao'],
  ['Tính mọi xác suất cùng lúc', 'Làm điều đó thế nào'],
  ['Train bằng cách tên là RLCD', 'Các bước train cụ thể'],
  ['Tự làm toàn bộ dữ liệu train', 'Dữ liệu gồm những gì'],
] as const;
const SaidFig = () => (
  <Fig h={272} label={SAID.map(([a, b]) => `TypeSafe nói: ${a}. Chưa nói: ${b}`).join('. ')}>
    <T x={186} y={22} size={16} weight={700} color={DEEP_BLUE}>TypeSafe nói</T>
    <T x={730} y={22} size={16} weight={700}>Không công bố</T>
    {SAID.map(([a, b], i) => {
      const y = 38 + i * 60;
      return (
        <g key={a}>
          <Box x={6} y={y} w={360} h={46} t={a} tone="blue" size={17} />
          <path d={`M 366 ${y + 23} H 404`} stroke={DEEP_BLUE} strokeWidth={2.4} />
          <path d={`M 496 ${y + 23} H 566`} stroke="#94A3B8" strokeWidth={2.2} strokeDasharray="5 5" />
          <Box x={566} y={y} w={328} h={46} t={b} dash size={17} />
        </g>
      );
    })}
    <rect x={404} y={38} width={92} height={226} rx={16} fill="#334155" />
    <T x={450} y={160} size={24} weight={800} color="#FFFFFF">Jev</T>
  </Fig>
);

const WAYS = [
  ['Cách 1', 'câu trả lời hợp ý người'],
  ['Cách 2', 'lời giải kiểm được là đúng'],
  ['RLCD', 'xác suất sát với tỉ lệ đúng'],
] as const;
const HintFig = () => (
  <Fig h={244} label="Từ một mô hình ngôn ngữ có sẵn, ba cách train tiếp: để câu trả lời hợp ý người, để lời giải kiểm được là đúng, và RLCD của Jev">
    <Box x={20} y={72} w={250} h={76} t="Mô hình ngôn ngữ" sub="đã train trên rất nhiều chữ" size={18} />
    {WAYS.map(([t, goal], i) => {
      const y = 12 + i * 72;
      const jev = i === 2;
      return (
        <g key={t}>
          <Arrow pts={[[280, 110], [392, y + 27]]} color={jev ? DEEP_BLUE : undefined} />
          <Box x={404} y={y} w={104} h={54} t={t} tone={jev ? 'blue' : 'plain'} size={18} />
          <T x={530} y={y + 33} anchor="start" size={17} weight={500}>{goal}</T>
          {jev && <T x={796} y={y + 33} anchor="start" size={17} weight={700} color={DEEP_BLUE}>của Jev</T>}
        </g>
      );
    })}
    <Note y={240}>Vẽ lại từ hình trong tài liệu của TypeSafe</Note>
  </Fig>
);

const OLD_MAIL = [
  ['Giày sai cỡ, đổi sang cỡ 10 được không?', 'Đổi trả', 'Đổi trả'],
  ['Đơn của tôi giờ đang ở đâu?', 'Giao hàng', 'Giao hàng'],
  ['Thẻ của tôi bị trừ tiền hai lần.', 'Thanh toán', 'Thanh toán'],
  ['Giao trễ quá, trả lại tiền cho tôi.', 'Thanh toán', 'Giao hàng'],
] as const;
/** The shop's own test: old messages, the team the staff sent them to, the team Jev picks. */
const OutsideFig = () => (
  <Fig h={292} label={`${OLD_MAIL.map(([t, staff, jev]) => `${t} Nhân viên chuyển ${staff}, Jev chọn ${jev}`).join('. ')}. Trùng 91 trên 100 tin`}>
    {([[6, 'start', 'Tin cũ của khách'], [416, 'middle', 'Nhân viên đã chuyển'], [562, 'middle', 'Jev chọn']] as const).map(([x, anchor, t]) => <T key={t} x={x} y={20} anchor={anchor} size={15} weight={600} color={anchor === 'middle' && x > 500 ? DEEP_BLUE : MUTED}>{t}</T>)}
    {OLD_MAIL.map(([t, staff, jev], i) => {
      const y = 34 + i * 50;
      const same = staff === jev;
      return (
        <g key={t}>
          <T x={6} y={y + 25} anchor="start" size={16} weight={500}>{t}</T>
          <Box x={354} y={y} w={124} h={38} rx={11} t={staff} size={16} />
          <Box x={500} y={y} w={124} h={38} rx={11} t={jev} size={16} tone={same ? 'blue' : 'red'} />
          <T x={650} y={y + 26} size={20} weight={800} color={same ? DEEP_BLUE : TONES.red.text}>{same ? '✓' : '✗'}</T>
        </g>
      );
    })}
    <T x={6} y={250} anchor="start" size={15} weight={500} color={MUTED}>… và 96 tin nữa</T>
    <rect x={684} y={34} width={210} height={188} rx={18} fill={TONES.blue.fill} />
    <T x={789} y={70} size={16} weight={500}>Trùng nhau</T>
    <T x={789} y={132} size={54} weight={800} color={DEEP_BLUE}>91</T>
    <T x={789} y={162} size={17} weight={600}>trên 100 tin</T>
    <T x={789} y={200} size={15} weight={500} color={MUTED}>9 tin Jev chọn khác</T>
    <Note y={286}>Ví dụ này chỉ để minh họa. Đo thật trên Banking77, câu khách hỏi ngân hàng chia 77 loại, Jev đúng 79.7%</Note>
  </Fig>
);

const TRADE = [
  ['Tin nhắn của khách', true],
  ['Tiền, tính theo token của input', true],
  ['Đáp án, không kèm lý do khi chọn sai', false],
  ['Bản mới, phải tự đo lại từ đầu', false],
] as const;
const ClosedFig = () => (
  <Fig h={244} label="Cửa hàng gửi tin nhắn và tiền cho TypeSafe, nhận về đáp án không kèm lý do và bản mới phải đo lại">
    <Box x={6} y={8} w={170} h={226} t="Cửa hàng" size={19} />
    <rect x={704} y={8} width={190} height={226} rx={16} fill="#334155" />
    <T x={799} y={116} size={24} weight={800} color="#FFFFFF">Jev</T>
    <T x={799} y={142} size={15} weight={500} color="#E2E8F0">máy của TypeSafe</T>
    {TRADE.map(([t, out], i) => {
      const y = 44 + i * 56;
      return (
        <g key={t}>
          <T x={440} y={y - 8} size={17} weight={600} color={out ? DEEP_BLUE : DARK_INK}>{t}</T>
          <Arrow pts={out ? [[184, y + 8], [696, y + 8]] : [[696, y + 8], [184, y + 8]]} color={out ? DEEP_BLUE : '#64748B'} width={2.6} />
        </g>
      );
    })}
  </Fig>
);

/** Qwen2.5-0.5B-Instruct on the English ticket, printed in lab 1.4. */
const LETTERS = TEAMS.map((t, i) => [`${'ABC'[i]}. ${t}`, [0.02, 0.01, 0.97][i]] as const);
const LettersFig = () => (
  <Fig h={262} label="Prompt gồm tin nhắn, câu hỏi, ba đáp án A, B, C. LLM cho A 0.02, B 0.01, C 0.97">
    <rect x={6} y={6} width={366} height={246} rx={16} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.8} />
    <T x={24} y={32} anchor="start" size={14} weight={500} color={MUTED}>Prompt</T>
    {['Giày giao trễ hai tuần, lại sai cỡ…', 'Tin này thuộc phòng nào?'].map((t, i) => <T key={t} x={24} y={60 + i * 27} anchor="start" size={17} weight={500}>{t}</T>)}
    {TEAMS.map((t, i) => (
      <T key={t} x={24} y={120 + i * 27} anchor="start" size={17} weight={500}><tspan fill={DEEP_BLUE} style={{ fontWeight: 800 }}>{'ABC'[i]}</tspan>. {t}</T>
    ))}
    <T x={24} y={207} anchor="start" size={17} weight={500}>Trả lời bằng một chữ cái.</T>
    <rect x={24} y={220} width={26} height={22} rx={5} fill={TONES.blue.fill} stroke={DEEP_BLUE} strokeWidth={2} strokeDasharray="4 3" />
    <T x={60} y={237} anchor="start" size={14} weight={500} color={MUTED}>chữ tiếp theo</T>
    <Arrow pts={[[380, 128], [420, 128]]} />
    <Box x={428} y={94} w={82} h={68} t="LLM" tone="gray" size={20} />
    <Arrow pts={[[518, 128], [552, 128]]} />
    <Options x={562} y={57} items={LETTERS} hot={[2]} labelW={146} w={120} />
    <Note x={706} y={236}>Số thật của Qwen2.5-0.5B, xem ở lab sau</Note>
  </Fig>
);

/** Mean accuracy on the seven decision sets, letters read from the untrained model. arXiv 2610.17205v2, Table 4 and Appendix F. */
const SIZES = [['Qwen3.5', 0.8, 48.9], ['Qwen3.5', 2, 57.6], ['Qwen3.5', 4, 76.8], ['Qwen3.5', 9, 82.2], ['Gemma 4', 12, 87.8], ['Qwen3.5', 27, 86.5], ['Gemma 4', 31, 88.4]] as const;
const JEV_MEAN = 88.0;
function SizeDemo() {
  const [k, setK] = useState(2);
  const [name, size, score] = SIZES[k];
  const at = (b: number) => 74 + (Math.log2(b / 0.6) / Math.log2(40 / 0.6)) * 486;
  const up = (v: number) => 212 - ((v - 40) / 55) * 196;
  const gap = score - JEV_MEAN;
  return (
    <div>
      <Fig h={286} label={`${name} ${size} tỉ tham số đúng ${score}%, Jev đúng ${JEV_MEAN}%`}>
        <path d="M 60 8 V 212 H 566" fill="none" stroke="#94A3B8" strokeWidth={1.8} />
        {[40, 60, 80].map((v) => <T key={v} x={50} y={up(v) + 5} anchor="end" size={14} weight={500} color={MUTED}>{`${v}%`}</T>)}
        <path d={`M 60 ${up(JEV_MEAN)} H 566`} stroke="#B45309" strokeWidth={2.4} strokeDasharray="8 6" />
        <T x={72} y={up(JEV_MEAN) - 8} anchor="start" size={16} weight={700} color="#B45309">Jev 88.0%</T>
        {SIZES.map(([n, b, v], i) => {
          const on = i === k;
          return (
            <g key={b}>
              {on && <path d={`M ${at(b)} 212 V ${up(v)}`} stroke={DEEP_BLUE} strokeWidth={2} strokeDasharray="4 4" />}
              <circle cx={at(b)} cy={up(v)} r={on ? 12 : 6.5} fill={on ? DEEP_BLUE : n === 'Qwen3.5' ? '#A9BDD3' : '#7C98B8'} />
              {i !== 5 && <T x={at(b)} y={232} size={14} weight={on ? 800 : 500} color={on ? DEEP_BLUE : MUTED}>{b}</T>}
            </g>
          );
        })}
        <T x={313} y={252} size={14} weight={500} color={MUTED}>tỉ tham số</T>
        <rect x={604} y={14} width={290} height={198} rx={18} fill={TONES.blue.fill} />
        <T x={749} y={48} size={18} weight={600}>{`${name}, ${size} tỉ`}</T>
        <T x={749} y={118} size={52} weight={800} color={DEEP_BLUE}>{`${score.toFixed(1)}%`}</T>
        <T x={749} y={144} size={15} weight={500} color={MUTED}>chọn đúng</T>
        <T x={749} y={186} size={18} weight={700} color={gap < -5 ? TONES.red.text : DARK_INK}>{gap < 0 ? `Kém Jev ${(-gap).toFixed(1)} điểm` : `Hơn Jev ${gap.toFixed(1)} điểm`}</T>
        <Note y={280}>Trung bình trên bảy bộ câu hỏi công khai, 9 212 câu. Các LLM đều chưa train thêm</Note>
      </Fig>
      <Slider label="Cỡ LLM mở" value={k} min={0} max={SIZES.length - 1} step={1} show={`${size} tỉ`} onChange={setK} />
    </div>
  );
}

/** Gemma 4 31B and Jev on six knowledge sets. arXiv 2610.17205v2, Table 15. */
const KNOW = [['MMLU-Pro', 'nhiều môn, mười đáp án', 70.3, 84.0], ['WinoGrande', 'hiểu tình huống', 85.0, 92.2], ['MMLU', 'nhiều môn, bốn đáp án', 85.9, 91.8], ['ARC', 'khoa học phổ thông', 96.8, 97.8], ['BoolQ', 'có hay không', 92.6, 92.6], ['SciQ', 'khoa học', 98.7, 98.7]] as const;
const KnowFig = () => {
  const at = (v: number) => 330 + ((v - 65) / 35) * 480;
  return (
    <Fig h={296} label={KNOW.map(([t, , a, b]) => `${t}: LLM mở ${a}%, Jev ${b}%`).join('. ')}>
      <circle cx={360} cy={12} r={7} fill="#94A3B8" />
      <T x={374} y={17} anchor="start" size={15} weight={500}>LLM mở, Gemma 4 31B</T>
      <circle cx={580} cy={12} r={7} fill={DEEP_BLUE} />
      <T x={594} y={17} anchor="start" size={15} weight={700} color={DEEP_BLUE}>Jev</T>
      {KNOW.map(([t, about, a, b], i) => {
        const y = 52 + i * 40;
        const same = a === b;
        return (
          <g key={t}>
            <T x={6} y={y + 5} anchor="start" size={16} weight={600}>{t}</T>
            <T x={124} y={y + 5} anchor="start" size={14} weight={500} color={MUTED}>{about}</T>
            <path d={`M 322 ${y} H 820`} stroke="#E8EDF3" strokeWidth={1.6} />
            {!same && <path d={`M ${at(a)} ${y} H ${at(b)}`} stroke={DEEP_BLUE} strokeWidth={6} opacity={0.28} />}
            {!same && <circle cx={at(a)} cy={y} r={8} fill="#94A3B8" />}
            <circle cx={at(b)} cy={y} r={9} fill={DEEP_BLUE} stroke={same ? '#94A3B8' : 'none'} strokeWidth={4} />
            {!same && <T x={at(a) - 14} y={y + 5} anchor="end" size={15} weight={500} color={MUTED}>{a.toFixed(1)}</T>}
            <T x={at(b) + 16} y={y + 5} anchor="start" size={15} weight={700} color={DEEP_BLUE}>{b.toFixed(1)}</T>
          </g>
        );
      })}
      <Note y={290}>Phần trăm câu đúng. BoolQ và SciQ thì hai bên bằng nhau</Note>
    </Fig>
  );
};

const TEAMS_OF = [
  ['Đọc thẳng xác suất từ LLM', 'không train', 'AnyJev', 'Nokia, Tencent Hunyuan'],
  ['Train thêm một LLM mở', 'để chỉ chọn đáp án', 'Jeff, Clef, Nimble', 'Harvard, Cloudflare, Bespoke Labs'],
  ['Train mô hình nhỏ', 'chỉ đọc, không viết', 'UltraBERT-JEV', 'Một người nghiên cứu độc lập'],
  ['Chọn từ âm thanh', 'thay vì từ chữ', 'Qwen-Audio-Jev, Optio-Audio-Jev', 'Alibaba, Idiap'],
] as const;
const TeamsFig = () => (
  <Fig h={272} label={TEAMS_OF.map(([t, , n, who]) => `${t}: ${n}, ${who}`).join('. ')}>
    <rect x={6} y={78} width={156} height={112} rx={16} fill={DEEP_BLUE} />
    <T x={84} y={130} size={34} weight={800} color="#FFFFFF">~150</T>
    <T x={84} y={158} size={15} weight={500} color="#FFFFFF">mô hình kiểu Jev</T>
    {TEAMS_OF.map(([t, sub, names, who], i) => {
      const y = 6 + i * 68;
      return (
        <g key={t}>
          <path d={`M 162 134 C 200 134, 190 ${y + 28}, 226 ${y + 28}`} fill="none" stroke={DEEP_BLUE} strokeWidth={2.4} opacity={0.5} />
          <Box x={226} y={y} w={272} h={56} t={t} sub={sub} size={16} tone={i < 2 ? 'blue' : i === 2 ? 'teal' : 'plain'} />
          <T x={522} y={y + 24} anchor="start" size={18} weight={700}>{names}</T>
          <T x={522} y={y + 46} anchor="start" size={15} weight={500} color={MUTED}>{who}</T>
        </g>
      );
    })}
  </Fig>
);

const WAYS_TO_CHOOSE = [
  ['LLM viết ra', 15, 'Một câu văn', 'Tùy LLM', 'API hoặc máy của ta'],
  ['Đọc từ LLM mở', 1, 'Xác suất từng đáp án', 'Được', 'Máy của ta'],
  ['Jev', 1, 'Xác suất từng đáp án', 'Không', 'API của TypeSafe'],
] as const;
const COLS = [[190, 'Số lần chạy'], [348, 'Trả về'], [546, 'Xem bên trong'], [706, 'Chạy ở đâu']] as const;
const ThreeWaysFig = () => (
  <Fig h={250} label={WAYS_TO_CHOOSE.map(([t, n, out, open, where]) => `${t}: ${n} lần chạy, ${out}, xem bên trong: ${open}, ${where}`).join('. ')}>
    {COLS.map(([x, t]) => <T key={t} x={x} y={18} anchor="start" size={15} weight={500} color={MUTED}>{t}</T>)}
    {WAYS_TO_CHOOSE.map(([t, n, out, open, where], i) => {
      const y = 32 + i * 66;
      const on = i === 1;
      return (
        <g key={t}>
          <rect x={2} y={y} width={896} height={58} rx={14} fill={on ? TONES.blue.fill : '#FFFFFF'} stroke={on ? DEEP_BLUE : '#E2E8F0'} strokeWidth={on ? 2.2 : 1.6} />
          <T x={20} y={y + 35} anchor="start" size={17} weight={on ? 800 : 600} color={on ? DEEP_BLUE : DARK_INK}>{t}</T>
          {Array.from({ length: n }, (_, k) => <rect key={k} x={190 + (k % 8) * 15} y={y + (n === 1 ? 23 : 15) + Math.floor(k / 8) * 15} width={12} height={12} rx={3} fill={on ? DEEP_BLUE : '#94A3B8'} />)}
          {[out, open, where].map((v, k) => <T key={k} x={COLS[k + 1][0]} y={y + 35} anchor="start" size={16} weight={on ? 600 : 500}>{v}</T>)}
        </g>
      );
    })}
    <Note y={246}>Mỗi ô là một lần chạy, câu văn tính 15 token. TypeSafe nói Jev tính các xác suất cùng lúc, ở đây coi là một lần</Note>
  </Fig>
);

const NextFig = () => (
  <Fig h={214} label="Hai câu hỏi mới trên cùng một tin nhắn">
    <Message x={6} y={44} />
    {['Khách có đòi gặp người thật không?', 'Chuyện này nặng tới mức nào?'].map((q, i) => (
      <g key={q}>
        <Arrow pts={[[368, 108], [448, 68 + i * 82]]} />
        <Box x={460} y={42 + i * 82} w={400} h={52} t={q} tone="blue" size={17} />
      </g>
    ))}
  </Fig>
);

/** Next-token probabilities of Qwen2.5-0.5B-Instruct after the ticket prompt, printed in lab 1.4. */
const MASS = [['C. Thanh toán', 0.954, 0.969], ['A. Đổi trả', 0.018, 0.018], ['B. Giao hàng', 0.013, 0.013], ['Token khác', 0.016, undefined]] as const;
const MassFig = () => (
  <Fig h={226} label="Ba chữ cái chiếm 0.984. Bỏ các token khác rồi chia cho 0.984, C thành 0.969, A 0.018, B 0.013">
    <T x={269} y={18} size={15} weight={500} color={MUTED}>Mọi token</T>
    <T x={725} y={18} size={15} weight={500} color={MUTED}>Chỉ giữ ba chữ cái</T>
    {MASS.map(([t, a, b], i) => {
      const y = 30 + i * 44;
      const on = i === 0;
      const gone = b === undefined;
      return (
        <g key={t}>
          <Box x={6} y={y} w={146} h={36} rx={11} t={t} size={16} tone={on ? 'blue' : gone ? 'gray' : 'plain'} dash={gone} />
          <rect x={164} y={y + 7} width={Math.max(4, 210 * a)} height={22} rx={7} fill={on ? DEEP_BLUE : '#94A3B8'} opacity={on ? 0.85 : 0.6} />
          <T x={174 + Math.max(4, 210 * a)} y={y + 25} anchor="start" size={18} weight={on ? 800 : 600} color={gone ? MUTED : DARK_INK}>{a.toFixed(3)}</T>
          {gone
            ? <T x={620} y={y + 25} anchor="start" size={16} weight={500} color={MUTED}>bỏ đi</T>
            : <><rect x={620} y={y + 7} width={Math.max(4, 210 * b)} height={22} rx={7} fill={on ? DEEP_BLUE : '#94A3B8'} opacity={on ? 0.85 : 0.6} /><T x={630 + Math.max(4, 210 * b)} y={y + 25} anchor="start" size={18} weight={on ? 800 : 600} color={on ? DEEP_BLUE : DARK_INK}>{b.toFixed(3)}</T></>}
        </g>
      );
    })}
    <Arrow pts={[[478, 92], [596, 92]]} color={DEEP_BLUE} width={2.8} />
    <T x={536} y={80} size={17} weight={700} color={DEEP_BLUE}>: 0.984</T>
    <Note y={222}>0.984 là tổng xác suất của ba chữ cái, cộng trước khi làm tròn</Note>
  </Fig>
);

/** Right answers of 200 AG News items by topic, printed in lab 1.4. */
const TOPICS = [['Thể thao', 47, 47], ['Kinh doanh', 50, 50], ['Thế giới', 47, 49], ['Công nghệ', 14, 54]] as const;
const TopicsFig = () => (
  <Fig h={262} label={TOPICS.map(([t, a, b]) => `${t}: đúng ${a} trên ${b}`).join('. ')}>
    {TOPICS.map(([t, a, b], i) => {
      const y = 8 + i * 58;
      const low = i === 3;
      return (
        <g key={t}>
          <T x={150} y={y + 28} anchor="end" size={17} weight={600}>{t}</T>
          {Array.from({ length: b }, (_, k) => <rect key={k} x={168 + (k % 27) * 21} y={y + Math.floor(k / 27) * 21} width={17} height={17} rx={4} fill={k < a ? DEEP_BLUE : '#F2B8B8'} opacity={k < a ? 0.8 : 1} />)}
          <T x={756} y={y + 29} anchor="start" size={22} weight={800} color={low ? TONES.red.text : DEEP_BLUE}>{a}</T>
          <T x={790} y={y + 29} anchor="start" size={17} weight={500} color={MUTED}>{`trên ${b} tin`}</T>
        </g>
      );
    })}
    <Note y={254}>Mỗi ô là một tin, xanh là chọn đúng. 32 trong 54 tin công nghệ bị chọn thành Kinh doanh</Note>
  </Fig>
);

export const INSIDE_SLIDES = {
  'jev-guesses': slide(<>Có hai khả năng. Bên trong Jev là <B>một LLM được sửa lại</B> để chỉ còn chọn đáp án, hoặc là một mô hình kiểu khác hẳn.</>, <GuessesFig />),
  'jev-company-says': slide(<>TypeSafe nói Jev <B>không phải LLM</B> mà là một kiến trúc mới. Nhưng họ không công bố chi tiết, nên người ngoài chưa kiểm được điều đó.</>, <SaidFig />),
  'jev-company-hint': slide(<>Tài liệu của TypeSafe lại vẽ RLCD là một cách train tiếp <B>từ mô hình ngôn ngữ</B> có sẵn. Đây mới là gợi ý, họ chưa xác nhận Jev bắt đầu từ đâu.</>, <HintFig />),
  'jev-test-outside': slide(<>Cửa hàng muốn giao việc chuyển tin cho Jev, nhưng không xem được bên trong nó. Họ cho Jev làm lại 100 tin cũ, rồi <B>so với phòng nhân viên đã chọn</B>.</>, <OutsideFig />),
  'jev-closed-cost': slide(<>Đo thấy đủ tốt thì cửa hàng dùng được Jev, dù không biết bên trong. Đổi lại, họ <B>phụ thuộc vào TypeSafe</B> ở bốn điểm này.</>, <ClosedFig />),
  'jev-ask-open-llm': slide(<>Muốn tự làm, nhiều nhóm lấy một LLM mở. Họ gắn chữ A, B, C cho các đáp án, rồi <B>đọc xác suất</B> của ba chữ đó thay vì để LLM viết tiếp.</>, <LettersFig />),
  'jev-open-llm-size': slide(<>Một nhóm ở Harvard và Microsoft Research đo cách này trên nhiều LLM. Kéo để đổi cỡ: từ khoảng 12 tỉ tham số, LLM mở chọn đúng <B>gần bằng Jev</B>.</>, <SizeDemo />),
  'jev-open-llm-behind': slide(<>Trên sáu bộ câu hỏi khác, về kiến thức, Jev <B>bằng hoặc hơn</B> LLM mở. Xa nhất là MMLU-Pro, bộ câu khó có mười đáp án: 84.0% so với 70.3%.</>, <KnowFig />),
  'jev-many-teams': slide(<>Đến tháng 10 năm 2026, một bảng xếp hạng công khai đã có <B>khoảng 150 mô hình</B> kiểu Jev. Các nhóm đi theo mấy hướng chính.</>, <TeamsFig />),
  'jev-guesses-after': slide(<>Cả hai khả năng đều đã có người làm được. Nhưng điều đó chỉ cho biết cách nào chạy được, <B>không cho biết Jev</B> dùng cách nào.</>, <GuessesFig after />),
  'jev-three-ways': slide(<>Vậy có ba cách lấy một lựa chọn. Các lab của khóa học dùng <B>LLM mở</B>, vì ta xem được từng bước và không phải trả tiền API.</>, <ThreeWaysFig />),
  'jev-next': slide(<>Cửa hàng còn muốn hỏi hai kiểu câu khác, <B>không phải chọn phòng</B>: có hay không, và nặng tới mức nào. Bài sau xem Jev trả lời hai kiểu này ra sao.</>, <NextFig />),
  'jev-lab-read-start': slide(<>Ta tự làm cách vừa học: hỏi một LLM tải về chạy trên máy mình, rồi xem xác suất của ba phòng <B>lấy từ đâu</B> trong output của nó.</>, (
    <LabStart data={['Tin nhắn đôi giày', 'và 200 tin báo AG News']} model={['Qwen2.5-0.5B-Instruct', 'LLM mở, không phải Jev']} measure={['Xác suất chữ A, B, C', 'và số tin chọn đúng']} see="Không train gì, đọc bốn chữ cái mà đúng 158 trên 200 tin" />
  )),
  'jev-lab-read-mass': slide(<>Ba chữ A, B, C đã chiếm 0.984 xác suất. Bỏ mọi token khác rồi <B>chia cho 0.984</B>, ba số cộng lại thành 1.</>, <MassFig />),
  'jev-lab-read-topics': slide(<>Đoán bừa thì đúng khoảng 50 tin, đọc chữ cái đúng <B>158 trên 200</B> tin. Gần như mọi câu sai nằm ở tin công nghệ.</>, <TopicsFig />),
  'jev-inside-sources': slide(<>Điều TypeSafe tự nói và điều nhóm khác đo được là hai loại nguồn khác nhau, nên được ghi riêng ở đây.</>, (
    <Sources items={[
      ['TypeSafe AI, 15/9/2026', 'Bài ra mắt và phần hỏi đáp: không phải LLM, RLCD, dữ liệu tự làm'],
      ['Tài liệu của TypeSafe, trang AI primer', 'Hình ba cách train tiếp một mô hình ngôn ngữ, trong đó có RLCD'],
      ['Geuter và cộng sự, 2026', 'arXiv 2610.17205v2, bảng 4, bảng 15 và phụ lục F: các LLM mở so với Jev 1.13.0. Có nhắc Open-Jev'],
      ['Rastogi và Saravia, 2026', 'arXiv 2611.15592: khoảng 150 mô hình, Clef, Nimble'],
      ['Zhang và cộng sự, 2026', 'arXiv 2610.00831: AnyJev'],
      ['Deußer và cộng sự, 2026', 'arXiv 2609.37647v2, bảng 2: Jev trên Banking77'],
      ['UltraBERT-JEV, 2026', 'arXiv 2611.17867'],
      ['Burdisso và cộng sự, 2026', 'arXiv 2612.04027: Optio-Audio-Jev và Qwen-Audio-Jev'],
    ]} />
  )),
};
