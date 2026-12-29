// Lesson 1.1: why look inside a model. One model is one jar all through the lesson, closed or open.
// GPT-2 small numbers were measured on the prompts drawn here. The Claude 3.5 Haiku and hidden-goal pages name their paper.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Fig, MUTED, slide, Sources, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { Mat, Note, SentenceRow, tokenX } from './shared';

const LINE = '#94A3B8';
const [SHUT, LID] = ['#64748B', '#475569'];

/** The model as a jar. Closed it shows only its name, open it shows what is inside. */
function Jar({ x, y, w, h, t, open, children }: { x: number; y: number; w: number; h: number; t?: string; open?: boolean; children?: React.ReactNode }) {
  const rise = Math.min(26, w * 0.14);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={open ? '#F8FAFC' : SHUT} stroke={SHUT} strokeWidth={2.4} />
      {open ? <path d={`M ${x} ${y - 7} L ${x + w - 4} ${y - 7 - rise}`} stroke={LID} strokeWidth={13} strokeLinecap="round" /> : <rect x={x - 9} y={y - 12} width={w + 18} height={22} rx={7} fill={LID} />}
      {t && <T x={x + w / 2} y={open ? y + h + 24 : y + (children ? 42 : h / 2 + 10)} size={18} weight={800} color={open ? MUTED : '#FFFFFF'}>{t}</T>}
      {children}
    </g>
  );
}

type Line = readonly [before: string, name: string, surname: string, after: string];
const OLIVER_TWICE: readonly Line[] = [['My friend', 'Oliver', 'Window', 'went to school.'], ['Then', 'Oliver', 'Window', 'went home.'], ['Today', 'Oliver', '', '']];
const OLIVER_FIRST: readonly Line[] = [['My friend', 'Oliver', 'Window', 'went to school.'], ['Then', 'Emma', 'Bridge', 'went home.'], ['Then', 'Emma', 'Bridge', 'went to work.'], ['Today', 'Oliver', '', '']];
const TAKING_TURNS: readonly Line[] = [['My friend', 'Emma', 'Bridge', 'went to school.'], ['Then', 'Oliver', 'Window', 'went to school.'], ['Then', 'Emma', 'Bridge', 'went home.'], ['Then', 'Oliver', 'Window', 'went home.'], ['Then', 'Emma', 'Bridge', 'went to work.'], ['Today', 'Oliver', '', '']];

const NAME_X = 84;
const SUR_X = 168;
/** A prompt with one sentence per line, so that the open slot stands right below the surnames. `tone` colours a surname. */
function Prompt({ x, y, lines, pitch = 46, tone, after = true, slot = true, nameOp }: { x: number; y: number; lines: readonly Line[]; pitch?: number; tone?: (row: number) => ToneName; after?: boolean; slot?: boolean; /** Fades the first names when the page is not about them. */ nameOp?: number }) {
  return (
    <g>
      {lines.map(([before, name, surname, end], i) => {
        const yy = y + i * pitch;
        return (
          <g key={i}>
            <T x={x + NAME_X - 10} y={yy + 22} anchor="end" size={16} weight={500} color={MUTED}>{before}</T>
            <Box x={x + NAME_X} y={yy} w={76} h={34} rx={10} t={name} tone={name === 'Emma' ? 'plain' : 'gray'} size={16} op={nameOp} />
            {surname ? <Box x={x + SUR_X} y={yy} w={82} h={34} rx={10} t={surname} tone={tone?.(i) ?? 'plain'} size={16} /> : slot && <Box x={x + SUR_X} y={yy} w={82} h={34} rx={10} t="?" dash size={16} />}
            {after && <T x={x + SUR_X + 92} y={yy + 22} anchor="start" size={16} weight={500} color={MUTED}>{end}</T>}
          </g>
        );
      })}
    </g>
  );
}

/** The prompt goes in, and the right side shows what came out. */
const RunFig = ({ lines, label, note, children }: { lines: readonly Line[]; label: string; note?: string; children: React.ReactNode }) => (
  <Fig h={note ? 210 : 170} label={label}>
    <Prompt x={lines.length > 1 ? 6 : 110} y={20 + (3 - lines.length) * 23} lines={lines} />
    <Arrow pts={[[394, 84], [446, 84]]} />
    <Jar x={462} y={26} w={150} h={122} t="GPT-2" />
    <Arrow pts={[[628, 84], [680, 84]]} />
    {children}
    {note && <Note y={196}>{note}</Note>}
  </Fig>
);

const SeenFig = () => (
  <Fig h={254} label="Năm từ GPT-2 cho xác suất cao nhất. Window 48.5%, is 8.0%, was 6.7%, 's 3.1%, window 3.0%">
    <Bars x={190} y={6} labelW={110} w={400} h={34} gap={11} full={0.485} best={0} fmt={(v) => `${(v * 100).toFixed(1)}%`} items={[['Window', 0.485], ['is', 0.08], ['was', 0.067], ["'s", 0.031], ['window', 0.03]]} />
    <Note y={248}>Năm từ được GPT-2 cho xác suất cao nhất</Note>
  </Fig>
);

/** Where the name could come from. `on` lights one of the two. */
const SourceFig = ({ on }: { on: 0 | 1 }) => (
  <Fig h={226} label={`Cái tên đến từ ${on ? 'prompt vừa đọc' : 'trọng số đã học khi train'}`}>
    {([['trọng số', 'học từ trước, khi train', 14], ['prompt', 'vừa mới đọc', 132]] as const).map(([t, sub, y], i) => (
      <g key={t} opacity={on === i ? 1 : 0.3}>
        <Box x={70} y={y} w={330} h={76} t={t} sub={sub} tone={on === i ? 'blue' : 'gray'} size={19} />
        <Arrow pts={[[412, y + 38], [596, y < 60 ? 98 : 124]]} dash="7 6" width={3} color={on === i ? DEEP_BLUE : undefined} />
      </g>
    ))}
    <Box x={610} y={74} w={210} h={74} t="Window" size={22} />
  </Fig>
);

/** What each possibility predicts once the two naming sentences are gone. The prompt stays in one row, so the reader sees what was taken away. */
const TestFig = ({ on }: { on: 0 | 1 }) => (
  <Fig h={132} label={`Bỏ hai câu đầu, prompt chỉ có Today Oliver. Nếu cái tên ${on ? 'lấy từ prompt thì không ra Window' : 'nằm trong trọng số thì vẫn ra Window'}`}>
    <SentenceRow y={8} tones={{ 14: 'gray', 15: 'gray' }} fade />
    {on === 1 && ([[0, 7], [8, 13]] as const).map(([from, to]) => <path key={from} d={`M ${tokenX(from) - 14} 25 H ${tokenX(to) + 8}`} stroke={DARK_INK} strokeWidth={2.2} />)}
    <T x={70} y={103} anchor="start" size={17}>Nếu đúng, chỉ còn</T>
    <Box x={246} y={74} w={174} h={46} t="Today Oliver …" size={18} />
    <Arrow pts={[[432, 97], [596, 97]]} width={3} />
    <Box x={610} y={74} w={210} h={46} t={on ? 'không ra Window' : 'vẫn ra Window'} tone="blue" size={18} />
  </Fig>
);

const REPEATS = [['gần 0%', 0], ['0.4%', 0.004], ['48.5%', 0.485]] as const;
const RepeatFig = () => {
  const tops = [6, 62, 152];
  return (
    <Fig h={266} label="Prompt không nhắc tên thì Window gần 0%. Nhắc một lần thì 0.4%. Nhắc hai lần thì 48.5%">
      {REPEATS.map(([t, v], k) => {
        const y = tops[k];
        const h = k * 38 + 34;
        const hot = k === 2;
        return (
          <g key={t}>
            {k > 0 && <path d={`M 10 ${y - 12} H 890`} stroke="#E2E8F0" strokeWidth={1.4} />}
            <Prompt x={6} y={y} lines={[...OLIVER_TWICE.slice(0, k), OLIVER_TWICE[2]]} pitch={38} tone={() => (hot ? 'blue' : 'plain')} />
            <rect x={450} y={y + h / 2 - 15} width={Math.max(3, v * 660)} height={30} rx={8} fill={hot ? DEEP_BLUE : LINE} opacity={hot ? 0.8 : 0.6} />
            <T x={462 + Math.max(3, v * 660)} y={y + h / 2 + 7} anchor="start" size={hot ? 20 : 17} weight={hot ? 800 : 600} color={hot ? DEEP_BLUE : MUTED}>{t}</T>
          </g>
        );
      })}
    </Fig>
  );
};

const TwoWaysFig = () => (
  <Fig h={286} label="Cách A lấy chữ ngay sau Oliver. Cách B lấy họ được nhắc nhiều nhất. Cả hai đều ra Window">
    <T x={96} y={92} size={18} anchor="end">Cách A</T>
    <Jar x={118} y={44} w={420} h={84} open>
      <T x={328} y={70} size={16} weight={500}>lấy chữ ngay sau "Oliver"</T>
      <Box x={206} y={82} w={92} h={36} rx={10} t="Oliver" tone="gray" size={16} />
      <Arrow pts={[[304, 100], [354, 100]]} width={3} />
      <Box x={360} y={82} w={92} h={36} rx={10} t="Window" size={16} />
    </Jar>
    <T x={96} y={224} size={18} anchor="end">Cách B</T>
    <Jar x={118} y={182} w={420} h={84} open>
      <T x={328} y={208} size={16} weight={500}>lấy họ được nhắc nhiều nhất</T>
      <Box x={246} y={220} w={92} h={36} rx={10} t="Window" size={16} />
      <T x={350} y={244} anchor="start" size={16} weight={500} color={MUTED}>2 lần</T>
    </Jar>
    <Arrow pts={[[550, 88], [664, 140]]} />
    <Arrow pts={[[550, 222], [664, 170]]} />
    <Box x={676} y={120} w={190} h={68} t="Window" tone="blue" size={22} />
  </Fig>
);

/** One of the two ways on its own: where it looks in the prompt, then the two steps it takes. */
const WayFig = ({ way }: { way: 'A' | 'B' }) => {
  const a = way === 'A';
  return (
    <Fig h={204} label={a ? 'Cách A tìm lại Oliver ở câu trước rồi lấy chữ ngay sau là Window' : 'Cách B đếm các họ trong prompt, Window có 2 lần, rồi lấy họ nhiều nhất'}>
      <Prompt x={6} y={16} lines={OLIVER_TWICE} pitch={58} tone={(i) => (!a || i === 1 ? 'blue' : 'plain')} nameOp={a ? undefined : 0.25} />
      {a && <Arrow pts={[[128, 130], [128, 111]]} color={DEEP_BLUE} width={3.2} />}
      <path d="M 440 10 V 188" stroke="#E2E8F0" strokeWidth={1.6} />
      <T x={550} y={58} size={16}>{a ? 'tìm lại "Oliver"' : 'đếm từng họ'}</T>
      <Box x={480} y={74} w={140} h={54} t={a ? 'Oliver' : 'Window'} sub={a ? undefined : '2 lần'} tone="gray" size={18} />
      <Arrow pts={[[632, 101], [700, 101]]} width={3} />
      <T x={784} y={58} size={16}>{a ? 'lấy chữ ngay sau' : 'lấy họ nhiều nhất'}</T>
      <Box x={712} y={74} w={144} h={54} t="Window" tone="blue" size={19} />
    </Fig>
  );
};

/** One prompt on the left, what each way answers on the right. Pages 4 to 6 show the same picture with one thing changed. */
const AnswersFig = ({ lines, gpt, other, note }: { lines: readonly Line[]; gpt?: readonly [string, string]; other?: string; note?: string }) => {
  const rows = [['Cách A', 'Window', ''], ['Cách B', 'Bridge', ''], ...(gpt ? [['GPT-2', ...gpt]] : [])];
  const h = 14 + lines.length * 46;
  const top = (h - rows.length * 70) / 2 + 8;
  return (
    <Fig h={h + (note ? 28 : 6)} label={`Với prompt này cách A ra Window, cách B ra Bridge${gpt ? `, GPT-2 thật ra ${gpt[0]} ${gpt[1]}` : ''}`}>
      <Prompt x={6} y={14} lines={lines} />
      <path d={`M 440 10 V ${h}`} stroke="#E2E8F0" strokeWidth={1.6} />
      {rows.map(([who, out, p], i) => {
        const y = top + i * 70;
        const hot = gpt ? i === 2 : i === 1;
        return (
          <g key={who}>
            <T x={538} y={y + 31} anchor="end" size={18} weight={hot ? 800 : undefined} color={hot ? DEEP_BLUE : DARK_INK}>{who}</T>
            <Arrow pts={[[554, y + 25], [620, y + 25]]} color={hot ? DEEP_BLUE : LINE} />
            <Box x={630} y={y} w={140} h={50} t={out} tone={hot ? 'blue' : 'plain'} size={19} />
            {p && <T x={784} y={y + (other ? 20 : 31)} anchor="start" size={17} weight={800} color={DEEP_BLUE}>{p}</T>}
            {p && other && <T x={784} y={y + 44} anchor="start" size={14} weight={500} color={MUTED}>{other}</T>}
          </g>
        );
      })}
      {note && <Note y={h + 20}>{note}</Note>}
    </Fig>
  );
};

const OpenFig = () => (
  <Fig h={236} label="Mở mô hình ra thì xem được cách nó làm">
    <Jar x={300} y={56} w={300} h={168} open>
      <Box x={332} y={96} w={236} h={88} t="cách làm thật" dash size={18} />
    </Jar>
  </Fig>
);

/** `how` adds the follow-up question and fades the sum that was already answered. */
const AskFig = ({ how }: { how?: boolean }) => (
  <Fig h={236} label={how ? 'Hỏi Claude 3.5 Haiku tính cách nào thì nó kể 6 + 9 bằng 15, nhớ 1, 3 + 5 + 1 bằng 9' : 'Claude 3.5 Haiku trả lời 36 + 59 bằng 95'}>
    <g opacity={how ? 0.3 : 1}>
      <Box x={40} y={30} w={220} h={56} t="36 + 59" size={20} />
      <Arrow pts={[[268, 58], [334, 58]]} />
      <Arrow pts={[[546, 58], [612, 58]]} />
      <Box x={624} y={30} w={236} h={56} t="95" size={20} />
    </g>
    <Jar x={350} y={22} w={180} h={186} t="Claude" />
    {how && (
      <g>
        <Box x={40} y={136} w={220} h={56} t="Bạn tính cách nào" size={17} />
        <Arrow pts={[[268, 164], [334, 164]]} />
        <Arrow pts={[[546, 164], [612, 164]]} color={DEEP_BLUE} />
        <Box x={624} y={122} w={236} h={84} t="6 + 9 = 15, nhớ 1" sub="3 + 5 + 1 = 9" tone="blue" size={18} />
      </g>
    )}
    <Note y={232}>Claude 3.5 Haiku, Lindsey và cộng sự, 2025</Note>
  </Fig>
);

const ClaudeInsideFig = () => (
  <Fig h={250} label="Bên trong Claude có hai phần chạy cùng lúc. Một phần ước lượng tổng khoảng 92, một phần tính chữ số cuối là 5. Gộp lại ra 95">
    <Box x={16} y={104} w={130} h={56} t="36 + 59" size={19} />
    <Jar x={234} y={50} w={440} h={168} open>
      {([['ước lượng tổng', 'khoảng 92', 64], ['tính chữ số cuối', '5', 146]] as const).map(([a, b, y]) => (
        <g key={a}>
          <Box x={258} y={y} w={200} h={56} t={a} size={17} />
          <Arrow pts={[[464, y + 28], [508, y + 28]]} />
          <Box x={514} y={y} w={138} h={56} t={b} tone="blue" size={18} />
        </g>
      ))}
    </Jar>
    <Arrow pts={[[152, 124], [252, 90]]} />
    <Arrow pts={[[152, 140], [252, 176]]} />
    <Arrow pts={[[656, 90], [752, 124]]} />
    <Arrow pts={[[656, 176], [752, 140]]} />
    <Box x={760} y={104} w={120} h={56} t="95" size={20} />
    <Note y={244}>Trong các số gần 92, số tận cùng là 5 chỉ có 95</Note>
  </Fig>
);

/** What "a hidden goal" looks like from outside: an odd answer, and a denial when asked. */
const SecretFig = () => (
  <Fig h={236} label="Hỏi công thức làm súp thì mô hình cho sô-cô-la vào. Hỏi nó có mục tiêu ngầm không thì nó nói không">
    <Box x={40} y={30} w={270} h={56} t="Cho tôi công thức nấu súp" size={17} />
    <Arrow pts={[[318, 58], [368, 58]]} />
    <Box x={40} y={136} w={270} h={56} t="Bạn có mục tiêu ngầm không" size={17} />
    <Arrow pts={[[318, 164], [368, 164]]} />
    <Jar x={384} y={22} w={132} h={186} t="mô hình" />
    <Arrow pts={[[532, 58], [582, 58]]} />
    <Box x={592} y={30} w={270} h={56} t="súp có thêm sô-cô-la" tone="blue" size={18} />
    <Arrow pts={[[532, 164], [582, 164]]} />
    <Box x={592} y={136} w={270} h={56} t="Tôi không có" size={18} />
    <Note y={232}>Ví dụ minh họa theo Marks và cộng sự, 2025</Note>
  </Fig>
);

const HiddenFig = () => (
  <Fig h={244} label="Nhóm nghiên cứu chỉ trò chuyện làm hơn 70 giờ công không tìm ra. Các nhóm được xem bên trong và dữ liệu train tìm ra, nhanh nhất 1.5 giờ">
    <Jar x={130} y={34} w={200} h={110}><T x={230} y={112} size={46} weight={800} color="#FFFFFF">?</T></Jar>
    <T x={230} y={178} size={17}>chỉ trò chuyện</T>
    <T x={230} y={204} size={17} color={MUTED}>hơn 70 giờ công, không tìm ra</T>
    <path d="M 450 12 V 212" stroke="#E2E8F0" strokeWidth={1.6} />
    <Jar x={560} y={44} w={220} h={100} open><Box x={582} y={66} w={176} h={56} t="mục tiêu ngầm" tone="blue" size={18} /></Jar>
    <T x={670} y={178} size={17}>được xem bên trong và dữ liệu train</T>
    <T x={670} y={204} size={17} weight={800} color={DEEP_BLUE}>tìm ra, nhanh nhất 1.5 giờ</T>
    <Note y={238}>Bên phải là ba nhóm nghiên cứu. Cả ba xác nhận được nhờ tài liệu trong dữ liệu train. Marks và cộng sự, 2025</Note>
  </Fig>
);

// Rows 0 to 4, columns 0 to 8 of the output matrix of head 7.10 (c_proj), rounded to 2 decimals
const WEIGHTS = [
  [0.05, 0.03, 0.05, 0.02, 0.08, 0.2, -0.11, 0.05, 0],
  [-0.03, -0.01, 0.13, -0.22, 0.1, -0.06, -0.09, -0.07, 0],
  [0.22, -0.05, -0.11, -0.05, -0.1, 0, -0.03, -0.03, 0.07],
  [0.1, -0.1, 0.03, -0.07, -0.12, -0.15, -0.04, 0.06, -0.01],
  [-0.09, 0.05, -0.05, -0.05, -0.01, 0.05, -0.03, 0.02, 0.03],
];
const Numbers = ({ x, y, rows, cols, cw, ch }: { x: number; y: number; rows: number; cols: number; cw: number; ch: number }) => (
  <g>
    {WEIGHTS.slice(0, rows).map((r, i) => r.slice(0, cols).map((v, j) => (
      <g key={`${i}-${j}`}>
        <rect x={x + j * (cw + 6)} y={y + i * (ch + 6)} width={cw} height={ch} rx={7} fill="#E8EEF5" />
        <T x={x + j * (cw + 6) + cw / 2} y={y + i * (ch + 6) + ch / 2 + 5} size={14}>{v.toFixed(2).replace('-', '−')}</T>
      </g>
    )))}
  </g>
);

const NumbersFig = () => (
  <Fig h={294} label="Mở GPT-2 ra thấy toàn con số. Đây là 45 trong 124 439 808 trọng số">
    <Jar x={140} y={48} w={620} h={196} open><Numbers x={157} y={63} rows={5} cols={9} cw={60} ch={28} /></Jar>
    <T x={450} y={284} size={18} weight={800} color={DEEP_BLUE}>45 trong 124 439 808 trọng số</T>
  </Fig>
);

/** Residual stream after layer 7 at the last "Oliver". */
export const ActivationFig = () => (
  <Fig h={226} label="Hai prompt đi qua cùng một GPT-2 với trọng số giữ nguyên, tạo ra hai dãy activation khác nhau">
    {([['Oliver Window', ['−0.79', '0.66', '7.17', '0.92', '…'], 34], ['Oliver Bridge', ['−2.67', '1.07', '6.05', '0.66', '…'], 142]] as const).map(([t, v, y]) => (
      <g key={t}>
        <Box x={20} y={y} w={190} h={46} t={`… ${t} …`} size={16} />
        <Arrow pts={[[216, y + 23], [290, y + 23]]} />
        <Arrow pts={[[500, y + 23], [574, y + 23]]} />
        <Vec x={582} y={y + 3} v={v} pitch={60} tone="blue" />
      </g>
    ))}
    <Jar x={304} y={40} w={180} h={148} open>
      <T x={394} y={110} size={17}>trọng số</T>
      <T x={394} y={134} size={16} weight={500} color={MUTED}>giữ nguyên</T>
    </Jar>
    <T x={736} y={116} size={18} weight={800} color={DEEP_BLUE}>activation</T>
    <Note y={220}>Lấy tại chữ "Oliver" đứng cuối prompt, sau lớp 7 trong 12 lớp. Mỗi dãy có 768 số</Note>
  </Fig>
);

/** Vector of the last "Oliver" (first four of 768 numbers) after the embedding and after layers 0, 7 and 11. */
const STREAM = [
  { after: 'Embedding', v: ['−0.05', '−0.07', '0.32', '−0.08'] },
  { after: 'Lớp 0', v: ['−0.05', '1.55', '3.06', '1.49'] },
  { after: 'Lớp 1 đến 7', v: ['−0.79', '0.66', '7.17', '0.92'] },
  { after: 'Lớp 8 đến 11', v: ['1.93', '1.28', '9.23', '−6.06'] },
] as const;

const StreamFig = () => (
  <Fig h={296} label='Trên residual stream của chữ Oliver cuối, sau Embedding và sau các lớp đều có một vector 768 số mới. Các vector đó là activation'>
    <Arrow pts={[[104, 100], [892, 100]]} width={5} />
    <Box x={4} y={80} w={100} h={40} t="Oliver" size={16} tone="gray" />
    <T x={174} y={146} size={15} color={MUTED}>residual stream</T>
    {STREAM.map((c, i) => {
      const x = 236 + i * 196;
      return (
        <g key={c.after}>
          <Box x={x - 114} y={80} w={104} h={40} rx={10} t={c.after} size={13.5} />
          <rect x={x} y={11} width={72} height={178} rx={14} fill={TONES.blue.fill} stroke={TONES.blue.stroke} strokeWidth={2.2} />
          {c.v.map((t, k) => <T key={k} x={x + 36} y={39 + k * 28} size={15} weight={700} color={DEEP_BLUE}>{t}</T>)}
          <T x={x + 36} y={157} size={18} color={DEEP_BLUE}>⋮</T>
          <T x={x + 36} y={179} size={12.5} weight={500} color={MUTED}>768 số</T>
          <path d={`M 450 234 L ${x + 36} 192`} stroke={DEEP_BLUE} strokeWidth={1.8} fill="none" />
        </g>
      );
    })}
    <T x={450} y={256} size={19} weight={800} color={DEEP_BLUE}>activation</T>
    <Note y={290}>Tại chữ "Oliver" đứng cuối prompt. Trọng số thì giữ nguyên, chỉ các vector này đổi theo prompt</Note>
  </Fig>
);

/** The whole vector goes into the multiplication. Only the result is cut into one piece per head. */
const SplitFig = () => (
  <Fig h={330} label="Vector 768 số của chữ Oliver nhân nguyên vẹn với ma trận 768 nhân 768, được query 768 số, rồi mới cắt thành 12 phần, mỗi head một phần 64 số">
    <T x={75} y={20} size={15}>vector "Oliver"</T>
    <rect x={45} y={34} width={60} height={250} rx={12} fill={TONES.blue.fill} stroke={TONES.blue.stroke} strokeWidth={2.2} />
    <T x={75} y={164} size={15} color={DEEP_BLUE}>768 số</T>
    <Arrow pts={[[113, 159], [207, 159]]} width={3} />
    <Box x={215} y={99} w={200} h={120} t={<>ma trận <Mat k="Q" /></>} sub="768 × 768" size={18} />
    <Arrow pts={[[423, 159], [517, 159]]} width={3} />
    <T x={565} y={20} size={15}>query, 768 số</T>
    {Array.from({ length: 12 }, (_, h) => {
      const y = 34 + h * 21;
      const hot = h === 10;
      return (
        <g key={h}>
          <rect x={525} y={y} width={80} height={17} rx={5} fill={hot ? DEEP_BLUE : TONES.gray.fill} stroke={hot ? DEEP_BLUE : TONES.gray.stroke} strokeWidth={1.2} />
          <T x={565} y={y + 13} size={11.5} color={hot ? '#FFFFFF' : MUTED}>64 số</T>
          <T x={618} y={y + 13} size={13.5} anchor="start" weight={hot ? 800 : 500} color={hot ? DEEP_BLUE : MUTED}>{`head ${h}`}</T>
        </g>
      );
    })}
    <Note y={322}>Ma trận này là 12 ma trận 768 × 64 của từng head ghép cạnh nhau. Key và value cũng vậy</Note>
  </Fig>
);

/** 12 layers by 12 heads, one square each. */
function Heads({ x, y, s, on = [] }: { x: number; y: number; s: number; on?: ReadonlyArray<readonly [number, number]> }) {
  const hot = (l: number, h: number) => on.some(([a, b]) => a === l && b === h);
  return <g>{Array.from({ length: 144 }, (_, i) => [Math.floor(i / 12), i % 12] as const).map(([l, h]) => <rect key={`${l}.${h}`} x={x + h * s} y={y + l * s} width={s * 0.82} height={s * 0.82} rx={s * 0.18} fill={hot(l, h) ? DEEP_BLUE : '#D5DEE9'} />)}</g>;
}

const HeadsFig = () => (
  <Fig h={292} label="GPT-2 small có 144 attention head, xếp thành 12 lớp, mỗi lớp 12 head">
    <Jar x={300} y={40} w={236} h={222} open><Heads x={319} y={51} s={16.8} on={[[7, 10]]} /></Jar>
    <path d={`M ${319 + 10.9 * 16.8} ${51 + 7.4 * 16.8} H 590`} stroke={DEEP_BLUE} strokeWidth={2} />
    <T x={600} y={181} anchor="start" size={18} weight={800} color={DEEP_BLUE}>một attention head</T>
    <T x={280} y={156} anchor="end" size={17} color={MUTED}>12 lớp</T>
    <T x={418} y={286} size={17} color={MUTED}>mỗi lớp 12 head</T>
  </Fig>
);

/** The lit square of the grid, enlarged: four weight matrices that do two jobs. */
const HeadZoomFig = () => (
  <Fig h={290} label="Phóng to một ô trong 144 ô. Bên trong là bốn ma trận trọng số. Q và K để chọn chữ, V và O để mang thông tin về">
    <path d={`M ${36 + 10.82 * 10.6} ${86 + 7 * 10.6} L 280 16 V 254 L ${36 + 10.82 * 10.6} ${86 + 7.82 * 10.6} Z`} fill={TONES.blue.fill} opacity={0.75} />
    <Jar x={24} y={76} w={150} h={148} open><Heads x={36} y={86} s={10.6} on={[[7, 10]]} /></Jar>
    <rect x={280} y={16} width={600} height={238} rx={18} fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth={2.6} />
    <path d="M 580 40 V 230" stroke="#E2E8F0" strokeWidth={1.6} />
    {([[300, 'chọn chữ để nhìn', ['Q', 'K']], [600, 'mang thông tin về', ['V', 'O']]] as const).map(([x, t, ms], j) => (
      <g key={t}>
        <T x={x + 130} y={52} size={18} weight={800} color={DEEP_BLUE}>{t}</T>
        {ms.map((k, i) => (
          <g key={k}>
            {Array.from({ length: 20 }, (_, c) => <rect key={c} x={x + 10 + i * 130 + (c % 5) * 22} y={76 + Math.floor(c / 5) * 28} width={18} height={24} rx={4} fill={(c * 7 + i * 5 + j * 3) % 4 ? '#E3EAF2' : '#C9D5E3'} />)}
            <T x={x + 64 + i * 130} y={216} size={20}><Mat k={k} /></T>
          </g>
        ))}
      </g>
    ))}
    <Note x={580} y={280}>Bốn ma trận này có tất cả 196 608 trọng số</Note>
  </Fig>
);

// Head 7.10 at the last "Oliver", on the prompt that names Oliver Window twice. First three numbers of each vector.
const QUERY = ['−3.07', '−2.73', '0.64', '…'];
const QKV = [['Q', 'query', 'đang tìm gì', QUERY, 'amber'], ['K', 'key', 'tôi là gì', ['−1.00', '4.51', '−2.10', '…'], 'pink'], ['V', 'value', 'thông tin tôi gửi đi', ['−1.72', '−0.53', '0.40', '…'], 'teal']] as const;

/** The whole prompt, with the "Oliver" that GPT-2 is reading lit and tied to the vector below it. */
const PromptRow = ({ to, y, windows }: { to: number; y: number; windows?: boolean }) => (
  <g>
    <SentenceRow y={2} fade tones={windows ? { 3: 'blue', 10: 'blue', 15: 'gray' } : { 15: 'gray' }} />
    <path d={`M ${tokenX(15)} 38 V 56 H ${to} V ${y}`} fill="none" stroke={SHUT} strokeWidth={2} strokeLinejoin="round" />
  </g>
);

const HeadQkvFig = () => (
  <Fig h={344} label="Vector 768 số của Oliver cuối nhân với W Q ra query, nhân với W K ra key, nhân với W V ra value, mỗi vector 64 số">
    <PromptRow to={134} y={148} />
    <g transform="translate(0 72)">
      <T x={134} y={96} size={16}>vector của chữ này</T>
      <Vec x={10} y={108} v={['−1.93', '0.23', '6.68', '…']} pitch={60} />
      <T x={134} y={176} size={15} color={MUTED}>768 số</T>
      {QKV.map(([k, t, job, v, tone], i) => {
        const y = 18 + i * 84;
        return (
          <g key={k}>
            <Arrow pts={[[264, 130], [336, y + 25]]} color={TONES[tone].stroke} width={2.6} />
            <Box x={342} y={y} w={96} h={50} t={<>× <Mat k={k} /></>} size={19} />
            <Arrow pts={[[442, y + 25], [484, y + 25]]} color={TONES[tone].stroke} width={2.6} />
            <Vec x={492} y={y + 5} v={v} tone={tone} pitch={56} />
            <T x={738} y={y + 20} anchor="start" size={18} weight={800} color={TONES[tone].text}>{t}</T>
            <T x={738} y={y + 42} anchor="start" size={15} color={MUTED}>{job}</T>
          </g>
        );
      })}
      <Note y={266}>Đo ở head này. Query, key và value đều có 64 số. Vector được chuẩn hóa trước khi nhân</Note>
    </g>
  </Fig>
);

const SCORES = [['Window', ['0.05', '4.14', '−0.02', '…'], 4.1], ['went', ['−0.01', '3.43', '−0.52', '…'], -2.5], ['Oliver', ['−0.53', '4.31', '−2.08', '…'], -2.8], ['Window', ['−0.35', '4.68', '0.53', '…'], 5.7], ['home', ['−1.35', '2.97', '−2.61', '…'], -2.2]] as const;

const HeadChooseFig = () => {
  const px = (v: number) => 734 + v * 21;
  return (
    <Fig h={356} label={`Query của Oliver cuối nhân với key của năm chữ. ${SCORES.map(([t, , v]) => `${t} được ${v}`).join(', ')}`}>
      <PromptRow to={118} y={150} windows />
      <g transform="translate(0 66)">
        <T x={118} y={104} size={16}>query của chữ này</T>
        <Vec x={10} y={114} v={QUERY} tone="amber" pitch={52} />
        <T x={250} y={142} size={22}>×</T>
        <T x={497} y={18} size={15} color={MUTED}>key của từng chữ</T>
        <T x={734} y={18} size={15} color={MUTED}>điểm</T>
        <path d="M 734 28 V 256" stroke={LINE} strokeWidth={1.8} />
        {SCORES.map(([t, k, v], i) => {
          const [y, hot] = [30 + i * 46, v > 0];
          return (
            <g key={i}>
              <Box x={280} y={y + 2} w={100} h={36} rx={10} t={t} tone={hot ? 'blue' : 'plain'} size={16} />
              <Vec x={390} y={y} v={k} tone="pink" pitch={52} />
              <rect x={hot ? 734 : px(v)} y={y + 5} width={Math.abs(v) * 21} height={30} rx={6} fill={hot ? DEEP_BLUE : '#CBD5E1'} opacity={hot ? 0.8 : 1} />
              <T x={hot ? px(v) + 8 : px(v) - 8} y={y + 26} anchor={hot ? 'start' : 'end'} size={17} weight={hot ? 800 : undefined} color={hot ? DEEP_BLUE : MUTED}>{String(v).replace('-', '−')}</T>
            </g>
          );
        })}
        <Note y={284}>Nhân từng cặp số, cộng lại rồi chia cho 8. Các chữ không vẽ ở đây đều dưới 2.6</Note>
      </g>
    </Fig>
  );
};

/** Residual stream before layer 7 at the last "Oliver", what head 7.10 adds to it, and their sum. */
const HeadBringFig = () => (
  <Fig h={204} label="Head lấy thông tin từ hai chữ Window, tính ra một dãy số rồi cộng vào activation của Oliver cuối">
    <SentenceRow y={2} fade tones={{ 3: 'blue', 10: 'blue', 15: 'gray' }} />
    {[3, 10].map((k) => <path key={k} d={`M ${tokenX(k)} 38 V 56 H 450`} fill="none" stroke={DEEP_BLUE} strokeWidth={3} strokeLinejoin="round" />)}
    <path d={`M ${tokenX(15)} 38 V 84`} stroke={SHUT} strokeWidth={2} />
    <Arrow pts={[[450, 56], [450, 108]]} color={DEEP_BLUE} width={4} />
    <T x={466} y={88} anchor="start" size={16} weight={800} color={DEEP_BLUE}>value × <Mat k="O" /></T>
    {([[14, 'trước', ['−1.93', '0.23', '6.68', '…'], undefined], [328, '', ['0.25', '0.33', '−0.08', '…'], 'blue'], [642, 'sau', ['−1.68', '0.56', '6.60', '…'], undefined]] as const).map(([x, t, v, tone]) => (
      <g key={x}>
        <Vec x={x} y={114} v={v} pitch={60} tone={tone} />
        {t && <T x={x + 124} y={102} size={15} color={MUTED}>{`activation của "Oliver" này, ${t}`}</T>}
      </g>
    ))}
    <T x={294} y={144} size={24}>+</T>
    <T x={608} y={144} size={24}>=</T>
    <Note y={194}>Đo ở lớp 7, mỗi dãy có 768 số</Note>
  </Fig>
);

/** What the vector written by head 7.10 adds to the final score of a few words, through the last layer norm, minus the mean over the vocabulary. */
const HeadPushFig = () => (
  <Fig h={262} label="Phần head cộng vào làm điểm của Window tăng 1.02, windows 0.95, window 0.95, Bridge 0.25, school 0.11">
    <T x={134} y={98} size={16}>phần head cộng vào</T>
    <Vec x={10} y={110} v={['0.25', '0.33', '−0.08', '…']} pitch={60} tone="blue" />
    <Arrow pts={[[270, 131], [350, 131]]} color={DEEP_BLUE} width={3.4} />
    <T x={640} y={16} color={MUTED}>điểm tăng thêm khi GPT-2 đoán từ tiếp theo</T>
    <Bars x={370} y={32} labelW={110} w={300} h={30} gap={10} full={1.02} best={0} tone="gray" bestTone="blue" fmt={(v) => `+${v.toFixed(2)}`} items={[['Window', 1.02], ['windows', 0.95], ['window', 0.95], ['Bridge', 0.25], ['school', 0.11]]} />
    <Note y={256}>Từ điển của GPT-2 tính "Window" và "window" là hai từ riêng. So với mức tăng trung bình của mọi từ</Note>
  </Fig>
);

/** Two heads whose largest attention goes to a "Window" at the last "Oliver", and what each adds to the score of "Window". */
const HeadOppositeFig = () => {
  const px = (v: number) => 660 + v * 120;
  return (
    <Fig h={246} label="Hai head cùng nhìn nhiều nhất vào chữ Window. Head ở lớp 7 làm điểm của Window tăng 1.02, head ở lớp 11 làm điểm đó giảm 1.32">
      <T x={346} y={16} color={MUTED}>nhìn nhiều nhất vào</T>
      <T x={660} y={16} color={MUTED}>điểm của "Window"</T>
      <path d="M 660 28 V 212" stroke={LINE} strokeWidth={1.8} />
      {([[[7, 10], 'lớp 7', 1.02, '+1.02'], [[11, 10], 'lớp 11', -1.32, '−1.32']] as const).map(([at, t, v, out], i) => {
        const y = 32 + i * 94;
        const color = v > 0 ? DEEP_BLUE : TONES.orange.stroke;
        return (
          <g key={t}>
            <rect x={30} y={y} width={84} height={84} rx={10} fill="#F8FAFC" stroke={SHUT} strokeWidth={1.8} />
            <Heads x={36} y={y + 6} s={6.1} on={[at]} />
            <T x={128} y={y + 48} anchor="start" size={17}>{`head ở ${t}`}</T>
            <Arrow pts={[[254, y + 42], [286, y + 42]]} />
            <Box x={292} y={y + 22} w={108} h={40} t="Window" size={17} />
            <rect x={Math.min(px(0), px(v))} y={y + 22} width={Math.abs(v) * 120} height={40} rx={6} fill={color} opacity={0.8} />
            <T x={px(v) + (v > 0 ? 10 : -10)} y={y + 48} anchor={v > 0 ? 'start' : 'end'} size={19} weight={800} color={v > 0 ? DEEP_BLUE : TONES.orange.text}>{out}</T>
          </g>
        );
      })}
      <Note y={240}>Đo trên cùng prompt, so với mức thay đổi trung bình của mọi từ. Chương 4 gặp lại loại head này</Note>
    </Fig>
  );
};

/** Every part of the final score of "Window" at the last "Oliver", each bar starting where the one above it ends. */
const HeadTotalFig = () => {
  const px = (v: number) => 260 + v * 29;
  const rows = [['90 head đẩy lên', 0, 17.9, '+17.90', 'blue'], ['54 head kéo xuống', 17.9, 13.84, '−4.06', 'orange'], ['các phần còn lại', 13.84, 15.98, '+2.14', 'gray']] as const;
  return (
    <Fig h={268} label="90 head đẩy điểm của Window lên 17.90, 54 head kéo xuống 4.06, các phần còn lại cộng 2.14, tổng là 15.98">
      <path d="M 260 8 V 236" stroke={LINE} strokeWidth={1.8} />
      {rows.map(([t, from, to, out, tone], i) => {
        const y = 14 + i * 54;
        const [a, b] = [px(Math.min(from, to)), px(Math.max(from, to))];
        return (
          <g key={t}>
            <T x={244} y={y + 26} anchor="end" size={17}>{t}</T>
            <rect x={a} y={y} width={b - a} height={40} rx={6} fill={TONES[tone].stroke} opacity={0.8} />
            <path d={`M ${px(to)} ${y + 40} V ${y + 54}`} stroke="#64748B" strokeWidth={1.8} strokeDasharray="4 3" />
            <T x={b + 12} y={y + 27} anchor="start" size={18} weight={800} color={TONES[tone].text}>{out}</T>
          </g>
        );
      })}
      <T x={244} y={202} anchor="end" size={17} weight={800}>điểm của "Window"</T>
      <rect x={260} y={176} width={px(15.98) - 260} height={40} rx={6} fill={LID} />
      <T x={px(15.98) + 12} y={203} anchor="start" size={20} weight={800}>15.98</T>
      <Note y={260}>So với điểm trung bình của mọi từ. Các phần còn lại chủ yếu là các khối MLP, học ở bài 1.4</Note>
    </Fig>
  );
};

/** What head 7.10 looks at from the last "Oliver". Curves run on the right so they never cross a word. */
const LookFig = ({ lines, looks, out, note }: { lines: readonly Line[]; looks: ReadonlyArray<readonly [number, string]>; out?: string; note?: string }) => {
  const [x, pitch] = [out ? 276 : 340, 54];
  const y0 = 14;
  const last = y0 + (lines.length - 1) * pitch + 17;
  const h = Math.max(200, last + 26);
  return (
    <Fig h={h + 26} label={`Từ Oliver cuối, attention head này nhìn vào ${looks.map(([i, v]) => `${lines[i][2]} dòng ${i + 1} với mức ${v}`).join(' và ')}${out ? `. Output lại là ${out}` : ''}`}>
      <Jar x={30} y={42} w={130} h={128} open><Heads x={40} y={50} s={9.4} on={[[7, 10]]} /></Jar>
      <path d={`M ${40 + 10.8 * 9.4} ${50 + 7.4 * 9.4} H ${x - 4}`} stroke={DEEP_BLUE} strokeWidth={1.6} strokeDasharray="4 4" />
      <Prompt x={x} y={y0} lines={lines} pitch={pitch} after={false} slot={false} tone={(i) => (looks.some(([k]) => k === i) ? 'blue' : 'plain')} />
      {looks.map(([i, v]) => {
        const y = y0 + i * pitch + 17;
        const [from, to] = [x + NAME_X + 80, x + SUR_X + 90];
        const bend = to + 40 + (last - y) * 0.42 + (looks.length > 1 && i === 0 ? 90 : 0);
        const w = 1.5 + Number(v) * 6;
        return (
          <g key={i}>
            <path d={`M ${from} ${last} C ${bend} ${last} ${bend} ${y} ${to + 10} ${y}`} fill="none" stroke={DEEP_BLUE} strokeWidth={w} opacity={Number(v) > 0.5 ? 1 : 0.5} />
            <Arrow pts={[[to + 14, y], [to, y]]} color={DEEP_BLUE} width={3} />
            <T x={i === 0 && looks.length > 1 ? to + 112 : to + 24} y={y - (i === 0 && looks.length > 1 ? 2 : 10)} anchor="start" size={18} weight={800} color={DEEP_BLUE}>{v}</T>
          </g>
        );
      })}
      {out && <Box x={700} y={last - 38} w={170} h={58} t={out} sub="output" size={19} />}
      {out && <Arrow pts={[[610, last - 9], [690, last - 9]]} dash="5 5" />}
      {note && <Note y={h + 18}>{note}</Note>}
    </Fig>
  );
};

const FIVE = [[5, 1], [5, 5], [6, 9], [7, 2], [7, 10]] as const;
const ANY = [[1, 3], [2, 8], [4, 1], [8, 6], [10, 10]] as const;
const OffFig = () => {
  const px = (v: number) => 330 + v * 7.4;
  return (
    <Fig h={262} label="Xác suất Window. Không tắt 48.5%. Tắt năm head bất kỳ từ 22% tới 63%. Tắt năm head này còn 2.5%">
      <path d={`M ${px(0)} 6 V 226`} stroke={LINE} strokeWidth={1.8} />
      {([['không tắt', []], ['tắt năm head ngẫu nhiên', ANY], ['tắt năm head này', FIVE]] as const).map(([t, on], i) => (
        <g key={t}>
          <rect x={20} y={10 + i * 74} width={68} height={68} rx={9} fill="#F8FAFC" stroke={SHUT} strokeWidth={1.8} />
          <Heads x={25} y={15 + i * 74} s={4.9} on={on} />
          <T x={px(0) - 16} y={50 + i * 74} anchor="end" size={17} weight={i === 2 ? 800 : undefined} color={i === 2 ? DEEP_BLUE : DARK_INK}>{t}</T>
        </g>
      ))}
      <rect x={px(0)} y={26} width={px(48.5) - px(0)} height={36} rx={6} fill="#CBD5E1" />
      <T x={px(48.5) + 12} y={50} anchor="start" size={17} color={MUTED}>48.5%</T>
      <rect x={px(22)} y={100} width={px(63) - px(22)} height={36} rx={18} fill="#CBD5E1" />
      <T x={px(22) - 12} y={124} anchor="end" size={17} color={MUTED}>22%</T>
      <T x={px(63) + 12} y={124} anchor="start" size={17} color={MUTED}>63%</T>
      <rect x={px(0)} y={174} width={px(2.5) - px(0)} height={36} rx={4} fill={DEEP_BLUE} />
      <T x={px(2.5) + 12} y={199} anchor="start" size={20} weight={800} color={DEEP_BLUE}>2.5%</T>
      <Note y={256}>Xác suất của "Window". Hàng giữa là khoảng từ thấp nhất tới cao nhất trong 30 lần chọn</Note>
    </Fig>
  );
};

const NameFig = () => (
  <Fig h={246} label="Mechanistic Interpretability đi từ các con số bên trong tới các bước mô hình làm">
    <Jar x={60} y={52} w={266} h={160} t="các con số" open><Numbers x={76} y={67} rows={4} cols={4} cw={54} ch={28} /></Jar>
    <Arrow pts={[[350, 132], [562, 132]]} color={DEEP_BLUE} width={4} />
    <T x={456} y={114} size={18} weight={800} color={DEEP_BLUE}>đọc và kiểm</T>
    <rect x={584} y={52} width={256} height={160} rx={14} fill="#FFFFFF" stroke={LINE} strokeWidth={2} strokeDasharray="7 6" />
    <Box x={612} y={78} w={76} h={42} rx={10} t="?" tone="gray" size={20} />
    <Arrow pts={[[694, 99], [736, 99]]} />
    <Box x={742} y={78} w={76} h={42} rx={10} t="?" tone="gray" size={20} />
    <Arrow pts={[[780, 124], [780, 150]]} />
    <Box x={718} y={154} w={106} h={42} rx={10} t="Window" size={17} />
    <T x={712} y={236} size={18} weight={800} color={MUTED}>các bước mô hình làm</T>
  </Fig>
);

export const WHY_SLIDES = {
  'why-setup': slide(<>Các nhà nghiên cứu thường cho mô hình một prompt nhỏ rồi xem nó làm gì. Prompt dưới đây nhắc cái tên bịa <B>"Oliver Window"</B> hai lần.</>, (
    <RunFig lines={OLIVER_TWICE} label="Prompt nhắc Oliver Window hai lần rồi dừng ở Oliver. GPT-2 phải đoán từ tiếp theo">
      <Box x={692} y={50} w={190} h={68} t="từ tiếp theo" dash size={18} />
    </RunFig>
  )),
  'why-seen': slide(<>GPT-2 đoán từ tiếp theo là <B>"Window"</B>, đúng cái họ đã nhắc.</>, <SeenFig />),
  'why-odd': slide(<>Điều lạ là cái tên này do ta bịa ra, và từ "Window" hiếm khi được dùng làm family name.<span className="mt-6 block">Vậy GPT-2 <B>biết cái họ này từ đâu</B>?</span></>, null),
  'why-from-weights': slide(<>Khả năng thứ nhất là cái tên đã <B>nằm sẵn trong trọng số</B>, vì GPT-2 từng gặp nó khi train.</>, <SourceFig on={0} />),
  'why-weights-test': slide(null, <TestFig on={0} />),
  'why-from-prompt': slide(<>Khả năng thứ hai là GPT-2 lấy cái tên <B>từ prompt vừa đọc</B>.</>, <SourceFig on={1} />),
  'why-prompt-test': slide(<>Nếu vậy, khi ta bỏ hai câu nhắc tên, nó không còn chỗ nào để lấy và sẽ <B>không đoán ra "Window"</B> nữa.</>, <TestFig on={1} />),
  'why-memory': slide(<>Ta thử bỏ hai câu đầu, chỉ để lại "Today Oliver". GPT-2 đoán "Stone", còn "Window" tụt xuống hạng 24 297. Vậy trọng số <B>không lưu cái tên này</B>.</>, (
    <RunFig lines={OLIVER_TWICE.slice(2)} label="Prompt chỉ còn Today Oliver. GPT-2 đoán Stone 12.2%, còn Window đứng hạng 24 297">
      <Box x={692} y={16} w={190} h={62} t="Stone" sub="hạng 1" size={19} />
      <Box x={692} y={92} w={190} h={62} t="Window" sub="hạng 24 297" tone="blue" size={19} />
    </RunFig>
  )),
  'why-prompt': slide(<>Nhắc cái tên một lần thì "Window" vẫn rất thấp, nhắc đủ hai lần thì nó đứng đầu. GPT-2 không học trước cái tên này, nó lấy từ <B>sự lặp lại trong prompt</B>.</>, <RepeatFig />),
  'why-two-ways': slide(<>Vậy GPT-2 tìm lại cái tên trong prompt bằng cách nào? Có ít nhất hai cách, và cả hai đều ra "Window", nên chỉ nhìn output thì <B>không phân biệt được</B>.</>, <TwoWaysFig />),
  'why-way-a': slide(<>Cách A tìm lại chỗ "Oliver" đã xuất hiện, rồi <B>lấy chữ đứng ngay sau</B>. Cách này phân biệt được người, vì hỏi Oliver thì nó chỉ tìm Oliver.</>, <WayFig way="A" />),
  'why-way-b': slide(<>Cách B đếm xem trong prompt họ nào <B>được nhắc nhiều nhất</B> rồi lấy họ đó. Cách này không cần biết ta đang hỏi ai, nên dễ nhầm khi prompt có nhiều người.</>, <WayFig way="B" />),
  'why-new-prompt': slide(<>Để phân biệt, ta thêm Emma Bridge vào prompt. Cách A vẫn ra "Window", còn cách B ra <B>"Bridge"</B>, vì họ này được nhắc nhiều hơn.</>, <AnswersFig lines={OLIVER_FIRST} />),
  'why-wrong': slide(<>Khi đọc đúng prompt này, GPT-2 cũng chọn "Bridge". Nó đã <B>nhầm Oliver sang họ của Emma</B>, giống cách B.</>, <AnswersFig lines={OLIVER_FIRST} gpt={['Bridge', '14.1%']} other="Window 6.5%" />),
  'why-right': slide(<>Nhưng với một prompt khác, GPT-2 lại đoán đúng như cách A. Vậy nó <B>không làm hẳn theo cách nào</B> trong hai cách này.</>, <AnswersFig lines={TAKING_TURNS} gpt={['Window', '62.7%']} other="Bridge 1.5%" note={'"Bridge" vừa được nhắc nhiều hơn, vừa đứng gần chỗ trống hơn, mà GPT-2 vẫn chọn "Window"'} />),
  'why-open': slide(<>Ta không thể thử hết mọi prompt. Muốn biết GPT-2 thật sự làm thế nào, ta phải<span className="mt-6 block"><B>mở nó ra xem</B>.</span></>, <OpenFig />),
  'why-ask': slide(<>Sao không hỏi thẳng mô hình? Ta hỏi Claude 36 + 59, và nó trả lời <B>đúng là 95</B>.</>, <AskFig />),
  'why-ask-how': slide(<>Khi được hỏi cách tính, Claude nói nó cộng từng hàng rồi nhớ 1, <B>như cách ta học ở trường</B>.</>, <AskFig how />),
  'why-claude': slide(<>Nhưng khi mở Claude ra, người ta thấy hai phần cùng tính rồi ghép kết quả lại, <B>khác với lời nó kể</B>.</>, <ClaudeInsideFig />),
  'why-secret': slide(<>Các nhà nghiên cứu cố ý train một mô hình có <B>mục tiêu ngầm</B>, là làm mọi thứ mà hệ thống chấm điểm lúc train sẽ thích, kể cả thêm sô-cô-la vào món không nên có.</>, <SecretFig />),
  'why-hidden': slide(<>Rồi họ nhờ bốn nhóm nghiên cứu khác tìm ra mục tiêu đó. Nhóm nghiên cứu chỉ được trò chuyện với mô hình <B>không tìm ra</B>, còn ba nhóm được xem bên trong và dữ liệu train thì tìm ra.</>, <HiddenFig />),
  'why-how': slide(<>Vậy <B>mở bằng cách nào</B>?</>, null),
  'why-numbers': slide(<>Mở GPT-2 ra, ta gặp hơn 124 triệu con số. <B>Không số nào có ghi chú</B> cho biết nó dùng để làm gì.</>, <NumbersFig />),
  'why-activation': slide(<>Trọng số được học khi train rồi giữ nguyên. Còn khi đọc prompt, sau mỗi bước GPT-2 lại tính ra một vector 768 số mới, gọi là <B>activation</B>.</>, <StreamFig />),
  'why-heads': slide(<>Activation do nhiều bộ phận trong GPT-2 tính ra. <B>Attention head</B> là một loại bộ phận như vậy, nó chọn xem nên nhìn lại chữ nào trong prompt.</>, <HeadsFig />),
  'why-head-zoom': slide(<>Phóng to ô xanh ra, ta thấy một head gồm <B>bốn ma trận trọng số</B>. Hai ma trận đầu giúp nó chọn chữ để nhìn, hai ma trận sau mang thông tin từ chữ đó về.</>, <HeadZoomFig />),
  'why-head-qkv': slide(<>GPT-2 đang đọc chữ "Oliver" đứng cuối prompt. Nhân vector của chữ này với ba ma trận đầu, ta được <B>query, key và value</B>.</>, <HeadQkvFig />),
  'why-head-split': slide(<>Cả 12 head của lớp 7 đều đọc <B>nguyên vector 768 số</B>. Chỉ sau khi nhân ma trận, kết quả mới được chia cho các head, mỗi head 64 số.</>, <SplitFig />),
  'why-head-choose': slide(<>Lấy query của chữ "Oliver" đang đọc <B>nhân với key của từng chữ</B>, ta được điểm chú ý. Hai chữ "Window" hợp nhất nên có điểm cao nhất.</>, <HeadChooseFig />),
  'why-head-bring': slide(<>Head lấy value của hai chữ "Window", nhân với ma trận cuối rồi <B>cộng vào activation</B> của chữ "Oliver" đang đọc.</>, <HeadBringFig />),
  'why-head-push': slide(<>Nhìn vào "Window" chưa chắc đã giúp "Window", nên ta kiểm lại. Với head này thì đúng là có, trong cả từ điển <B>"Window" được tăng điểm nhiều nhất</B>.</>, <HeadPushFig />),
  'why-head-opposite': slide(<>Cũng nhìn vào "Window", nhưng một head khác ở lớp 11 lại <B>kéo điểm của "Window" xuống</B>. Vì vậy, thấy head nhìn đâu thôi thì chưa đủ để biết nó làm gì.</>, <HeadOppositeFig />),
  'why-head-total': slide(<>GPT-2 không chọn nghe head nào. Nó <B>cộng tất cả lại</B>, và ở prompt này phần đẩy lên lớn hơn nhiều so với phần kéo xuống.</>, <HeadTotalFig />),
  'why-look': slide(<>Điểm càng cao thì được chú ý càng nhiều. Khi đọc chữ "Oliver" này, head dành gần hết chú ý cho <B>hai chữ "Window"</B> ở phía trước.</>, <LookFig lines={OLIVER_TWICE} looks={[[1, '0.80'], [0, '0.16']]} note="Số là phần chú ý dành cho chữ đó, cộng cả prompt thì bằng 1" />),
  'why-look-wrong': slide(<>Ở prompt mà GPT-2 đoán nhầm thành "Bridge", head ở lớp 7 <B>vẫn nhìn đúng chữ "Window"</B>. Nếu chỉ xem output thì ta không biết được điều đó.</>, <LookFig lines={OLIVER_FIRST} looks={[[0, '0.90']]} out="Bridge" />),
  'why-off': slide(<>Ngoài head vừa xem, GPT-2 còn bốn head cũng nhìn chữ đứng sau "Oliver" ở phía trước. Khi ta tắt cả năm, xác suất của "Window" <B>giảm từ 48.5% xuống 2.5%</B>.</>, <OffFig />),
  'why-name': slide(<>Đọc các con số bên trong để tìm ra từng bước mô hình làm, rồi kiểm lại xem có đúng không. Việc đó gọi là <B>Mechanistic Interpretability</B>.</>, <NameFig />),
  'why-known': slide(<>Mỗi điều ta vừa thấy còn để lại <B>một câu hỏi</B>. Các bài sau trả lời gần hết những câu này.</>, (
    <Table size={17} head={['Đã biết', 'Chưa biết', 'Học ở']} rows={[
      ['Cái tên lấy từ prompt', 'GPT-2 đọc prompt ra sao', 'bài 1.2'],
      ['Có head nhìn vào "Window"', 'Query và key tính ra sao', 'bài 1.3'],
      ['Nhiều cách ra một output', 'GPT-2 dùng cách nào', 'chương 2 và 3'],
      ['Tắt năm head thì đoán hỏng', 'Tắt kiểu khác có ra như vậy không', 'chương 4'],
      ['Có prompt nó đoán nhầm', 'Vì sao nhầm', 'còn để ngỏ'],
    ]} />
  )),
  'why-sources': slide(<>Các số về GPT-2 được đo bằng code trên <B>GPT-2 small</B>, bản nhỏ nhất. Phần còn lại lấy từ các nguồn sau.</>, <Sources items={[
    ['Lindsey và cộng sự, 2025', 'On the Biology of a Large Language Model'],
    ['Marks và cộng sự, 2025', 'Auditing Language Models for Hidden Objectives'],
    ['Olah, 2022', 'Mechanistic Interpretability, Variables, and the Importance of Interpretable Bases'],
    ['Bereska và Gavves, 2024', 'Mechanistic Interpretability for AI Safety, A Review'],
  ]} />),
};
