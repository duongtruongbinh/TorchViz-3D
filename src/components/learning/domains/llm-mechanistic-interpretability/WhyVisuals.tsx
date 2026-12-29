// Lesson 1.1: why look inside a model. One model is one jar all through the lesson, closed or open.
// GPT-2 small numbers were measured on the prompts drawn here. The Claude 3.5 Haiku and hidden-goal pages name their paper.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Down, Fig, Grid, MUTED, Plus, slide, Sources, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { SA_ROLE } from '../deep-learning/transformer/shared';
import { ENC_HEADS_W, ENC_WO, showWeights } from '../deep-learning/transformer/transformerNumbers';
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

/** One GPT-2 small layer: 12 heads in a row, one W_O under all of them. */
const LayerHeadsFig = () => (
  <Fig h={262} label="Một lớp của GPT-2 small có 12 head, mỗi head có W_Q, W_K, W_V, cả 12 head dùng chung một W_O">
    {Array.from({ length: 12 }, (_, k) => {
      const x = 4 + k * 75;
      return (
        <g key={k}>
          <T x={x + 34} y={20} size={13} weight={800} color={DEEP_BLUE}>{`Head ${k}`}</T>
          <rect x={x} y={30} width={68} height={130} rx={10} fill="#FFFFFF" stroke="#6C9BCB" strokeWidth={1.8} />
          {(['q', 'k', 'v'] as const).map((role, i) => (
            <g key={role}>
              <rect x={x + 8} y={39 + i * 39} width={52} height={33} rx={6} fill={TONES.sky.fill} />
              <T x={x + 34} y={61 + i * 39} size={14} weight={800} color={SA_ROLE[role].color}>{`W_${role.toUpperCase()}`}</T>
            </g>
          ))}
        </g>
      );
    })}
    <path d="M 38 160 V 176 H 863 V 160" fill="none" stroke="#94A3B8" strokeWidth={2.2} />
    <Down x={450} y1={176} y2={194} />
    <rect x={300} y={196} width={300} height={36} rx={10} fill="#F1F5F9" stroke="#94A3B8" strokeWidth={1.8} />
    <T x={450} y={220} size={16} weight={800}>W_O, 768 × 768</T>
    <T x={450} y={256} size={14.5} weight={500} color={MUTED}>Mỗi ma trận W_Q, W_K, W_V của một head cỡ 768 × 64</T>
  </Fig>
);

/** Attention each of the 144 heads gives, from the last "Oliver", to the two "Window" together. Rows are layers. Measured on GPT-2 small. */
const WINDOW_ATT: ReadonlyArray<ReadonlyArray<number>> = [
  [0.09, 0.00, 0.06, 0.00, 0.02, 0.00, 0.15, 0.08, 0.05, 0.26, 0.03, 0.12],
  [0.14, 0.05, 0.10, 0.06, 0.10, 0.05, 0.03, 0.13, 0.06, 0.05, 0.12, 0.00],
  [0.01, 0.06, 0.01, 0.03, 0.01, 0.01, 0.02, 0.10, 0.01, 0.06, 0.09, 0.04],
  [0.00, 0.01, 0.01, 0.00, 0.10, 0.07, 0.01, 0.01, 0.00, 0.01, 0.05, 0.01],
  [0.00, 0.01, 0.04, 0.01, 0.05, 0.00, 0.05, 0.03, 0.07, 0.01, 0.01, 0.00],
  [0.23, 0.18, 0.07, 0.03, 0.01, 0.94, 0.00, 0.00, 0.54, 0.37, 0.14, 0.04],
  [0.05, 0.06, 0.04, 0.04, 0.02, 0.05, 0.04, 0.02, 0.01, 0.93, 0.12, 0.00],
  [0.00, 0.44, 0.46, 0.05, 0.01, 0.01, 0.16, 0.04, 0.00, 0.12, 0.96, 0.24],
  [0.02, 0.05, 0.02, 0.01, 0.00, 0.01, 0.21, 0.03, 0.07, 0.03, 0.08, 0.04],
  [0.35, 0.05, 0.07, 0.01, 0.00, 0.03, 0.34, 0.03, 0.04, 0.20, 0.00, 0.07],
  [0.77, 0.78, 0.28, 0.71, 0.05, 0.00, 0.58, 0.37, 0.04, 0.00, 0.33, 0.65],
  [0.06, 0.23, 0.20, 0.05, 0.11, 0.27, 0.53, 0.18, 0.10, 0.50, 0.54, 0.16],
];

/** The 12 heads of one layer stacked into a column on the residual stream, the shape the overview repeats 12 times. */
const LayerStackFig = () => (
  <Fig h={402} label="12 head của một lớp xếp chồng thành một cột, đọc residual stream rồi cộng kết quả trở lại, sau đó tới lớp MLP">
    {Array.from({ length: 12 }, (_, h) => (
      <g key={h}>
        <rect x={370} y={8 + h * 22} width={160} height={19} rx={5} fill={TONES.sky.fill} stroke="#6C9BCB" strokeWidth={1.2} />
        <T x={450} y={22 + h * 22} size={12.5} weight={800} color={DEEP_BLUE}>{`Head ${h}`}</T>
      </g>
    ))}
    <path d="M 60 320 H 840" stroke="#94A3B8" strokeWidth={6} />
    <Arrow pts={[[250, 317], [250, 138], [366, 138]]} color="#94A3B8" width={2.6} />
    <T x={238} y={232} anchor="end" size={15} color={MUTED}>12 head cùng đọc</T>
    <Arrow pts={[[450, 272], [450, 306]]} color={DEEP_BLUE} width={3} />
    <Plus x={450} y={320} />
    <T x={466} y={294} anchor="start" size={15} weight={800} color={DEEP_BLUE}>cộng cả 12 kết quả</T>
    <Arrow pts={[[650, 320], [650, 350]]} color="#94A3B8" width={2.2} />
    <rect x={610} y={352} width={80} height={32} rx={8} fill="#F1F5F9" stroke="#CBD5E1" />
    <T x={650} y={373} size={13} color={MUTED}>MLP</T>
    <Plus x={760} y={320} />
    <path d="M 690 368 H 760 V 334" fill="none" stroke="#94A3B8" strokeWidth={2.2} />
    <T x={120} y={346} size={14} color={MUTED}>residual stream</T>
  </Fig>
);

/** The residual stream of the last "Oliver": every layer adds its 12 heads and its MLP onto it. */
/** `spot` lights head 10 of layer 7 and shows the stream vector before and after that head writes onto it. */
const StreamOverviewFig = ({ spot }: { spot?: boolean }) => (
  <Fig h={spot ? 448 : 336} label="Oliver đi qua embedding rồi 12 lớp. Mỗi lớp, 12 attention head và một lớp MLP cùng cộng vào residual stream, cuối cùng ra output">
    <path d="M 40 214 H 860" stroke="#94A3B8" strokeWidth={6} />
    <Box x={4} y={194} w={76} h={40} rx={10} t="Oliver" tone="gray" size={15} />
    <Box x={92} y={194} w={92} h={40} rx={10} t="embedding" size={13} />
    {WINDOW_ATT.map((_, l) => {
      const x = 220 + l * 52;
      return (
        <g key={l} opacity={spot && l !== 7 ? 0.35 : 1}>
          {Array.from({ length: 12 }, (__, h) => <rect key={h} x={x - 16} y={20 + h * 13} width={32} height={10} rx={3} fill={spot && l === 7 && h === 10 ? DEEP_BLUE : '#D5DEE9'} />)}
          <Arrow pts={[[x - 10, 211], [x - 10, 178]]} color={DEEP_BLUE} width={2.2} />
          <Arrow pts={[[x + 10, 176], [x + 10, 201]]} color="#64748B" width={2.2} />
          <path d={`M ${x + 10} 244 V 226`} stroke="#64748B" strokeWidth={2} />
          <Plus x={x + 10} y={214} />
          <rect x={x - 10} y={244} width={40} height={26} rx={6} fill="#F1F5F9" stroke="#CBD5E1" />
          <T x={x + 10} y={262} size={11.5} color={MUTED}>MLP</T>
          <T x={x} y={294} size={13} weight={800}>{String(l)}</T>
        </g>
      );
    })}
    <T x={150} y={98} size={15} weight={800} color={DEEP_BLUE}>12 head</T>
    <T x={150} y={118} size={13.5} color={MUTED}>mỗi lớp</T>
    <T x={150} y={294} size={13.5} color={MUTED}>lớp</T>
    <Box x={838} y={194} w={58} h={40} rx={10} t="output" size={13} tone="blue" />
    {!spot && <T x={450} y={326} size={13.5} color={MUTED}>residual stream: một vector 768 số. Mũi tên lên là lớp đọc nó, mũi tên xuống là lớp cộng thêm vào</T>}
    {spot && (
      <g>
        <T x={584} y={14} size={14} weight={800} color={DEEP_BLUE}>head 10</T>
        {([[470, 560, ['−1.93', '0.23', '6.68', '…'], 'gray', 'trước lớp 7'], [594, 594, ['0.25', '0.33', '−0.08', '…'], 'blue', 'head 10 cộng vào'], [718, 628, ['−1.68', '0.56', '6.60', '…'], 'sky', 'sau khi cộng']] as const).map(([x, at, v, tone, t]) => (
          <g key={t}>
            <path d={`M ${at} 218 L ${x} 312`} stroke={DEEP_BLUE} strokeWidth={1.6} strokeDasharray="5 4" />
            <Grid x={x - 40} y={314} rows={4} cols={1} cw={80} ch={24} gap={3} size={13.5} cell={(row) => ({ t: v[row], fill: TONES[tone].fill, color: TONES[tone].text })} />
            <T x={x} y={440} size={14.5} weight={800} color={TONES[tone].text}>{t}</T>
          </g>
        ))}
      </g>
    )}
  </Fig>
);

/** One cell per head, darker when it looks more at the two "Window". */
const WindowAttentionFig = () => (
  <Fig h={380} label="Bảng 144 head. Head 10 của lớp 7 dành 0.96 chú ý cho hai chữ Window, cao nhất, tiếp theo là head 5.5 với 0.94 và head 6.9 với 0.93">
    <T x={449} y={16} size={14} color={MUTED}>head 0 đến 11</T>
    {WINDOW_ATT.map((row, l) => (
      <g key={l}>
        <T x={290} y={44 + l * 25} anchor="end" size={13} color={MUTED}>{`lớp ${l}`}</T>
        {row.map((v, h) => <rect key={h} x={300 + h * 25} y={28 + l * 25} width={22} height={22} rx={4} fill={DEEP_BLUE} opacity={0.07 + v * 0.93} />)}
      </g>
    ))}
    <rect x={300 + 10 * 25 - 3} y={28 + 7 * 25 - 3} width={28} height={28} rx={6} fill="none" stroke="#B45309" strokeWidth={3} />
    <path d={`M ${300 + 10 * 25 + 26} ${28 + 7 * 25 + 11} H 640`} stroke="#B45309" strokeWidth={2} />
    <T x={650} y={28 + 7 * 25 + 16} anchor="start" size={17} weight={800} color="#B45309">lớp 7, head 10: 0.96</T>
    <T x={650} y={60} anchor="start" size={14} color={MUTED}>Ô càng đậm, head càng nhìn</T>
    <T x={650} y={80} anchor="start" size={14} color={MUTED}>nhiều vào hai chữ "Window"</T>
    <T x={450} y={350} size={14} color={MUTED}>Gần bằng nó có head 5.5 (0.94) và 6.9 (0.93)</T>
    <T x={450} y={372} size={14} color={MUTED}>Nó cũng không đẩy "Window" mạnh nhất: head 10.0 đẩy +1.57, còn nó +1.02</T>
  </Fig>
);

/** The inside of one head: four weight matrices, two to choose and two to bring back. */
const ZoomedHead = ({ on }: { on?: 'Q' | 'K' | 'V' | 'O' }) => (
  <g>
    <rect x={280} y={16} width={600} height={238} rx={18} fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth={2.6} />
    <path d="M 580 40 V 230" stroke="#E2E8F0" strokeWidth={1.6} />
    {([[300, 'chọn chữ để nhìn', ['Q', 'K']], [600, 'mang thông tin về', ['V', 'O']]] as const).map(([x, t, ms], j) => (
      <g key={t}>
        <T x={x + 130} y={52} size={18} weight={800} color={DEEP_BLUE}>{t}</T>
        {ms.map((k, i) => (
          <g key={k} opacity={on && on !== k ? 0.22 : 1}>
            {Array.from({ length: 20 }, (_, c) => <rect key={c} x={x + 10 + i * 130 + (c % 5) * 22} y={76 + Math.floor(c / 5) * 28} width={18} height={24} rx={4} fill={(c * 7 + i * 5 + j * 3) % 4 ? '#E3EAF2' : '#C9D5E3'} />)}
            <T x={x + 64 + i * 130} y={216} size={20}><Mat k={k} /></T>
          </g>
        ))}
      </g>
    ))}
    <T x={580} y={4} size={17} weight={800} color={DEEP_BLUE}>Lớp 7, head 10</T>
  </g>
);

/** The lit square of the grid, enlarged: four weight matrices that do two jobs. */
const HeadZoomFig = () => (
  <Fig h={312} label="Phóng to một ô trong 144 ô. Bên trong là bốn ma trận trọng số. Q và K để chọn chữ, V và O để mang thông tin về">
    <g transform="translate(0 20)">
      <path d={`M ${36 + 10.82 * 10.6} ${86 + 7 * 10.6} L 280 16 V 254 L ${36 + 10.82 * 10.6} ${86 + 7.82 * 10.6} Z`} fill={TONES.blue.fill} opacity={0.75} />
      <Jar x={24} y={76} w={150} h={148} open><Heads x={36} y={86} s={10.6} on={[[7, 10]]} /></Jar>
      <ZoomedHead />
      <Note x={580} y={280}>Bốn ma trận này có tất cả 196 608 trọng số</Note>
    </g>
  </Fig>
);

// Head 7.10 at the last "Oliver", on the prompt that names Oliver Window twice. First three numbers of each vector.
const QUERY = ['−3.07', '−2.73', '0.64', '…'];

/** The whole prompt, with the "Oliver" that GPT-2 is reading lit and tied to the vector below it. */
const PromptRow = ({ to, y, windows }: { to: number; y: number; windows?: boolean }) => (
  <g>
    <SentenceRow y={2} fade tones={windows ? { 3: 'blue', 10: 'blue', 15: 'gray' } : { 15: 'gray' }} />
    <path d={`M ${tokenX(15)} 38 V 56 H ${to} V ${y}`} fill="none" stroke={SHUT} strokeWidth={2} strokeLinejoin="round" />
  </g>
);

const HeadQueryFig = () => (
  <Fig h={516} label="Vector của Oliver cuối prompt đi vào head 10 lớp 7, nhân với W Q ra query 64 số">
    <PromptRow to={130} y={130} />
    <T x={130} y={160} size={16}>vector của chữ này</T>
    <Vec x={14} y={172} v={['−1.93', '0.23', '6.68', '…']} pitch={56} />
    <T x={130} y={240} size={15} color={MUTED}>768 số</T>
    <Arrow pts={[[248, 193], [278, 193]]} />
    <g transform="translate(0 72)"><ZoomedHead on="Q" /></g>
    <Arrow pts={[[364, 327], [364, 350]]} color={TONES.amber.stroke} width={2.6} />
    <Grid x={324} y={354} rows={4} cols={1} cw={80} ch={24} gap={3} size={13.5} cell={(row) => ({ t: QUERY[row], fill: TONES.amber.fill, color: TONES.amber.text })} />
    <T x={364} y={486} size={17} weight={800} color={TONES.amber.text}>query của "Oliver"</T>
    <T x={364} y={508} size={13.5} color={MUTED}>đang tìm gì, 64 số</T>
  </Fig>
);

// values of the same five words, measured at head 7.10 on the same prompt
const VALUES = [['−1.65', '0.55', '0.53', '…'], ['−1.21', '0.62', '0.39', '…'], ['−1.64', '−0.72', '0.48', '…'], ['−1.83', '0.31', '0.80', '…'], ['0.45', '1.25', '0.15', '…']] as const;

/** The five words before "Oliver" going through W_K (their keys) or W_V (their values). */
const HeadColumnsFig = ({ what, mix, only }: { what: 'key' | 'value'; mix?: boolean; only?: boolean }) => {
  const [on, from, tone, hint] = what === 'key' ? (['K', 494, 'pink', 'tôi là gì'] as const) : (['V', 664, 'teal', 'thông tin tôi gửi đi'] as const);
  return (
  <Fig h={mix ? 640 : 516} label={`Vector của từng chữ đứng trước Oliver nhân với W ${on} ra ${what} của chữ đó`}>
    <SentenceRow y={2} fade={only} tones={only ? { 3: 'blue', 10: 'blue', 15: 'gray' } : { 15: 'gray' }} />
    <path d={`M ${tokenX(0)} 40 V 50 H ${tokenX(14)} V 40 M 130 50 V 164`} fill="none" stroke={SHUT} strokeWidth={2} strokeLinejoin="round" />
    <T x={130} y={190} size={16}>vector của từng chữ</T>
    <T x={130} y={212} size={16}>đứng trước</T>
    <T x={130} y={240} size={15} color={MUTED}>mỗi chữ 768 số</T>
    <Arrow pts={[[248, 193], [278, 193]]} />
    <g transform="translate(0 72)"><ZoomedHead on={on} /></g>
    <path d={`M ${from} 326 V 338 M 340 338 H 840`} fill="none" stroke={TONES[tone].stroke} strokeWidth={2.6} />
    {SCORES.map(([t, k], i) => {
      const nums = what === 'key' ? k : VALUES[i];
      const cx = 340 + i * 125;
      return (
        <g key={i} opacity={only && t !== 'Window' ? 0.18 : 1}>
          <Arrow pts={[[cx, 338], [cx, 352]]} color={TONES[tone].stroke} width={2.6} />
          <Grid x={cx - 40} y={354} rows={4} cols={1} cw={80} ch={24} gap={3} size={13.5} cell={(row) => ({ t: nums[row], fill: TONES[tone].fill, color: TONES[tone].text })} />
          <T x={cx} y={486} size={16} weight={800} color={TONES[tone].text}>{t}</T>
        </g>
      );
    })}
    <T x={130} y={400} size={14} weight={500} color={MUTED}>Vẽ {what} của năm chữ</T>
    {!mix && <T x={590} y={510} size={13.5} color={MUTED}>{`${what}: ${hint}, mỗi ${what} 64 số`}</T>}
    {mix && (
      <g>
        {['0.16', '0.00', '0.00', '0.80', '0.00'].map((w, i) => <g key={i} opacity={only && w === '0.00' ? 0.18 : 1}><T x={340 + i * 125} y={516} size={17} weight={800} color={w === '0.00' ? MUTED : DEEP_BLUE}>{`× ${w}`}</T></g>)}
        <path d="M 340 526 V 538 H 840 V 526 M 465 526 V 538 M 590 526 V 538 M 715 526 V 538" fill="none" stroke={TONES.teal.stroke} strokeWidth={2.4} />
        <Arrow pts={[[590, 538], [590, 556]]} color={TONES.teal.stroke} width={2.6} />
        <Vec x={474} y={562} v={['−1.76', '0.34', '0.72', '…']} tone="teal" pitch={56} />
        <T x={590} y={630} size={15} weight={800} color={TONES.teal.text}>value tổng hợp thông tin, 1 × 64</T>
        <T x={130} y={516} size={14} color={MUTED}>mức chú ý của "Oliver"</T>
        <T x={130} y={588} size={14} color={MUTED}>cộng tất cả lại</T>
      </g>
    )}
  </Fig>
  );
};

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
/** The mixed value goes through W_O of the same head and comes out as 768 numbers. */
const HeadOutFig = () => (
  <Fig h={516} label="Value tổng hợp nhân với W O ra 768 số head viết ra">
    <SentenceRow y={2} fade tones={{ 3: 'blue', 10: 'blue', 15: 'gray' }} />
    <T x={130} y={160} size={16}>value tổng hợp thông tin</T>
    <Vec x={14} y={172} v={['−1.76', '0.34', '0.72', '…']} tone="teal" pitch={56} />
    <T x={130} y={240} size={15} color={MUTED}>1 × 64</T>
    <Arrow pts={[[248, 193], [278, 193]]} />
    <g transform="translate(0 72)"><ZoomedHead on="O" /></g>
    <Arrow pts={[[794, 327], [794, 350]]} color={DEEP_BLUE} width={2.6} />
    <Grid x={754} y={354} rows={4} cols={1} cw={80} ch={24} gap={3} size={13.5} cell={(row) => ({ t: ['0.25', '0.33', '−0.08', '…'][row], fill: TONES.blue.fill, color: TONES.blue.text })} />
    <T x={794} y={486} size={17} weight={800} color={DEEP_BLUE}>head viết ra</T>
    <T x={794} y={508} size={13.5} color={MUTED}>1 × 768</T>
    <T x={470} y={352} size={17} weight={800} color={DEEP_BLUE}>(1 × 64) · (64 × 768) = (1 × 768)</T>
    <T x={470} y={376} size={13.5} color={MUTED}>W<tspan dy="0.28em" fontSize="0.72em">O</tspan><tspan dy="-0.2em">{" của head này cỡ 64 × 768"}</tspan></T>
  </Fig>
);

/** How the +1.02 of head 7.10 for "Window" is measured: its own vector through the final step of GPT-2. Measured values. */
const ScoreStepsFig = () => (
  <Fig h={404} label="Vector head 10 cộng vào được chuẩn hóa như lớp cuối, nhân với hàng Window trong ma trận từ điển ra 0.92, trừ mức trung bình âm 0.10 được cộng 1.02">
    {([
      [10, '1. vector head 10 cộng vào', '768 số', ['0.25', '0.33', '−0.08', '…'], 'blue'],
      [102, '2. chuẩn hóa như lớp cuối', 'trừ trung bình, chia 16.79, nhân trọng số', ['0.020', '0.027', '−0.009', '…'], 'sky'],
      [194, '3. hàng "Window" trong ma trận từ điển', 'cũng 768 số', ['0.017', '0.095', '0.268', '…'], 'gray'],
    ] as const).map(([y, t, sub, v, tone]) => (
      <g key={t}>
        <T x={400} y={y + 17} anchor="end" size={16} weight={800}>{t}</T>
        <T x={400} y={y + 38} anchor="end" size={13.5} color={MUTED}>{sub}</T>
        <Vec x={430} y={y} v={v} tone={tone} pitch={70} />
      </g>
    ))}
    <Down x={574} y1={56} y2={98} />
    <T x={574} y={176} size={22}>×</T>
    <Arrow pts={[[724, 169], [760, 169]]} />
    <Box x={764} y={144} w={96} h={50} rx={12} t="0.92" tone="blue" size={19} />
    <T x={812} y={214} size={13.5} color={MUTED}>nhân từng cặp,</T>
    <T x={812} y={232} size={13.5} color={MUTED}>cộng 768 cặp</T>
    <path d="M 40 270 H 860" stroke="#E2E8F0" strokeWidth={1.6} />
    <T x={400} y={318} anchor="end" size={16} weight={800}>4. so với mặt bằng</T>
    <T x={400} y={339} anchor="end" size={13.5} color={MUTED}>trung bình của 50 257 từ là −0.10</T>
    <T x={430} y={326} anchor="start" size={22} weight={800} color={DEEP_BLUE}>0.92 − (−0.10) = +1.02</T>
    <T x={450} y={392} size={13.5} color={MUTED}>Con số này đo phần head viết thẳng vào điểm, chưa tính việc các lớp sau đọc phần đó</T>
  </Fig>
);

/** What the vector written by head 7.10 adds to the final score of a few words, through the last layer norm, minus the mean over the vocabulary. */
const HeadPushFig = () => (
  <Fig h={350} label="Output là tổng của nhiều phần. Riêng head 10 lớp 7 cộng thêm cho Window 1.02 điểm, windows 0.95, window 0.95, Bridge 0.25, school 0.11">
    <Box x={8} y={10} w={140} h={48} rx={12} t="embedding" size={15} op={0.4} />
    <Box x={186} y={10} w={180} h={48} rx={12} t="Head 10, lớp 7" tone="blue" size={16} />
    <Box x={404} y={10} w={150} h={48} rx={12} t="143 head khác" size={15} op={0.4} />
    <Box x={592} y={10} w={130} h={48} rx={12} t="các lớp MLP" size={15} op={0.4} />
    {[167, 385, 573].map((x) => <T key={x} x={x} y={42} size={22} color={MUTED}>+</T>)}
    <Arrow pts={[[728, 34], [774, 34]]} color="#94A3B8" width={2.6} />
    <Box x={778} y={10} w={114} h={48} rx={12} t="output" tone="gray" size={16} />
    <Arrow pts={[[276, 62], [276, 90]]} color={DEEP_BLUE} width={3} />
    <T x={450} y={112} size={16} weight={800} color={DEEP_BLUE}>phần riêng head này cộng vào điểm của từ đứng sau "Oliver"</T>
    <Bars x={250} y={126} labelW={110} w={340} h={30} gap={9} full={1.02} best={0} tone="gray" bestTone="blue" fmt={(v) => `+${v.toFixed(2)}`} items={[['Window', 1.02], ['windows', 0.95], ['window', 0.95], ['Bridge', 0.25], ['school', 0.11]]} />
    <Note y={342}>Đây chưa phải xác suất. Số được so với mức tăng trung bình của mọi từ trong từ điển</Note>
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

/** The toy heads of the Multi-Head lesson, one box per head with its own W_Q, W_K, W_V (each 4 × 2). */
function HeadWeightsFig({ wo }: { wo?: boolean }) {
  const kinds = ['q', 'k', 'v'] as const;
  const heads = ['green', 'pink', 'sky'] as const;
  return (
    <Fig h={wo ? 532 : 266} label={wo ? 'Ba head, mỗi head ba ma trận, dùng chung một ma trận W_O' : 'Ba ma trận W_Q, W_K, W_V của từng head đặt trong một khung'}>
      {heads.map((tone, k) => {
        const x = 10 + k * 300;
        return (
          <g key={tone}>
            <rect x={x} y={36} width={280} height={194} rx={16} fill="#FFFFFF" stroke={TONES[tone].stroke} strokeWidth={2} />
            <T x={x + 140} y={24} size={18} weight={800} color={TONES[tone].text}>{`Head ${k + 1}`}</T>
            {kinds.map((r, i) => {
              const m = showWeights(ENC_HEADS_W[k][r]);
              const gx = x + 11 + i * 90;
              return (
                <g key={r}>
                  <T x={gx + 39} y={60} size={13.5} weight={800} color={SA_ROLE[r].color}>{`W_${r.toUpperCase()}`}</T>
                  <Grid x={gx} y={70} rows={4} cols={2} cw={38} ch={28} gap={3} size={13} cell={(row, col) => ({ t: m[row][col], fill: TONES[tone].fill, color: TONES[tone].text })} />
                </g>
              );
            })}
            <T x={x + 140} y={216} size={13.5} weight={500} color={MUTED}>ba ma trận 4 × 2</T>
          </g>
        );
      })}
      {wo && (
        <g>
          <path d="M 150 230 V 250 H 750 V 230 M 450 230 V 250" fill="none" stroke="#94A3B8" strokeWidth={2.2} />
          <Down x={450} y1={250} y2={272} />
          <rect x={310} y={275} width={280} height={222} rx={16} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={2} />
          <T x={450} y={303} size={18} weight={800}>W_O, 6 × 4</T>
          <Grid x={339} y={314} rows={6} cols={4} cw={52} ch={25} gap={3} size={13} cell={(row, col) => ({ t: showWeights(ENC_WO)[row][col], fill: TONES[heads[Math.floor(row / 2)]].fill, color: TONES[heads[Math.floor(row / 2)]].text })} />
        </g>
      )}
      <T x={450} y={wo ? 522 : 252} size={14.5} weight={500} color={MUTED}>{wo ? 'Trong GPT-2 small, W_O của một lớp cỡ 768 × 768' : 'Ví dụ nhỏ có vector 4 số. GPT-2 small có 12 head, mỗi ma trận của một head cỡ 768 × 64'}</T>
    </Fig>
  );
}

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
  'why-layer-heads': slide(<>Trong GPT-2 small, <B>mỗi lớp có 12 head</B> như vậy. Mỗi head có W_Q, W_K, W_V riêng, còn W_O thì cả 12 head dùng chung.</>, <LayerHeadsFig />),
  'why-heads': slide(<>GPT-2 small xếp <B>12 lớp</B> như vậy, tổng cộng 144 attention head. Mỗi head tự chọn xem nên nhìn lại chữ nào trong prompt.</>, <HeadsFig />),
  'why-layer-stack': slide(<>Xếp 12 head của một lớp <B>chồng lên nhau</B> thành một cột. Cả cột đọc residual stream rồi cộng kết quả trở lại.</>, <LayerStackFig />),
  'why-stream-overview': slide(<>Chữ "Oliver" đi dọc <B>residual stream</B> qua 12 lớp. Ở mỗi lớp, 12 head và một lớp MLP cùng cộng thêm vào vector đó.</>, <StreamOverviewFig />),
  'why-stream-pick': slide(<>Trong 144 head, ta xem head nào nhìn vào "Window". <B>Head 10 của lớp 7</B> nhìn nhiều nhất, nên ta chọn nó để mở ra xem.</>, <WindowAttentionFig />),
  'why-head-zoom': slide(<>Lấy <B>head 10 của lớp 7</B> làm ví dụ. Head được chia thành 2 thành phần, một để chọn chữ để nhìn, một để mang thông tin về.</>, <HeadZoomFig />),
  'why-head-query': slide(<>Trong head này, trước hết ta xem chữ "Oliver" đứng cuối prompt. Vector của nó nhân với W<sub>Q</sub> ra <B>query</B> gồm 64 số.</>, <HeadQueryFig />),
  'why-head-key': slide(<>Cũng trong head đó, vector của <B>từng chữ đứng trước</B> nhân với W<sub>K</sub>. Mỗi chữ nhận một key gồm 64 số.</>, <HeadColumnsFig what="key" />),
  'why-weights-head': slide(<>Nhắc lại ví dụ nhỏ có 3 head. Mỗi head có <B>ba ma trận của riêng nó</B>, W_Q, W_K và W_V, khác số nhau.</>, <HeadWeightsFig />),
  'why-weights-wo': slide(<>Cả ba head còn dùng chung <B>một ma trận W_O</B>. Kết quả của ba head được ghép lại thành 6 số, nhân W_O để về đúng 4 số.</>, <HeadWeightsFig wo />),
  'why-head-choose': slide(<>Lấy query của chữ "Oliver" đang đọc <B>nhân với key của từng chữ</B>, ta được điểm chú ý. Hai chữ "Window" hợp nhất nên có điểm cao nhất.</>, <HeadChooseFig />),
  'why-head-value': slide(<>Vẫn trong head đó, vector của từng chữ đứng trước còn nhân với W<sub>V</sub>. Mỗi chữ nhận một <B>value</B>, là thông tin nó gửi đi.</>, <HeadColumnsFig what="value" />),
  'why-head-mix': slide(<>Mỗi value được nhân với <B>mức chú ý</B> của chữ đó rồi cộng lại. Hai chữ "Window" chiếm gần hết, nên value tổng hợp chủ yếu mang thông tin của chúng.</>, <HeadColumnsFig what="value" mix />),
  'why-head-only': slide(<>Mức chú ý của ba chữ còn lại gần bằng 0, nên chúng hầu như không góp gì. Về bản chất, head này <B>chỉ chú ý tới hai chữ "Window"</B>.</>, <HeadColumnsFig what="value" mix only />),
  'why-head-out': slide(<>Value tổng hợp đi vào ma trận cuối <B>W<sub>O</sub></B>. Kết quả là 768 số, đây là phần head này viết ra.</>, <HeadOutFig />),
  'why-head-bring': slide(<>Head 10 của lớp 7 đọc vector trên đường rồi <B>cộng phần của mình vào</B>. Vector đã cộng đi tiếp tới các lớp sau.</>, <StreamOverviewFig spot />),
  'why-head-score': slide(<>Muốn biết head này giúp "Window" bao nhiêu, ta đưa <B>riêng vector của nó</B> qua bước tính điểm cuối của GPT-2.</>, <ScoreStepsFig />),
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
