// Lesson 1.1: why look inside a model. One model is one jar all through the lesson, closed or open.
// GPT-2 small numbers were measured on the prompts drawn here. The Claude 3.5 Haiku and hidden-goal pages name their paper.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Down, Fig, Grid, MUTED, slide, Sources, T, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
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

/** `ask` puts a question mark on each layer box and shows where the path ends, instead of naming the vectors. */
const StreamFig = ({ ask }: { ask?: boolean }) => {
  const [tone, ink] = ask ? [TONES.gray, TONES.gray.text] : [TONES.blue, DEEP_BLUE];
  return (
    <Fig h={ask ? 270 : 296} label={ask ? 'Vector của chữ Oliver cuối đổi sau mỗi bước, cuối đường GPT-2 đoán Window. Chưa biết trong mỗi lớp bộ phận nào đã đổi nó' : 'Trên residual stream của chữ Oliver cuối, sau Embedding và sau các lớp đều có một vector 768 số mới. Các vector đó là activation'}>
      <Arrow pts={[[104, 100], [892, 100]]} width={5} />
      <Box x={4} y={80} w={100} h={40} t="Oliver" size={16} tone="gray" />
      {!ask && <T x={174} y={146} size={15} color={MUTED}>residual stream</T>}
      {STREAM.map((c, i) => {
        const x = 236 + i * 196;
        return (
          <g key={c.after}>
            <Box x={x - 114} y={80} w={104} h={40} rx={10} t={c.after} size={13.5} />
            {ask && i > 0 && <T x={x - 62} y={68} size={32} weight={800} color={DEEP_BLUE}>?</T>}
            <rect x={x} y={11} width={72} height={178} rx={14} fill={tone.fill} stroke={tone.stroke} strokeWidth={2.2} />
            {c.v.map((t, k) => <T key={k} x={x + 36} y={39 + k * 28} size={15} weight={700} color={ink}>{t}</T>)}
            <T x={x + 36} y={157} size={18} color={ink}>⋮</T>
            <T x={x + 36} y={179} size={12.5} weight={500} color={MUTED}>768 số</T>
            {!ask && <path d={`M 450 234 L ${x + 36} 192`} stroke={DEEP_BLUE} strokeWidth={1.8} fill="none" />}
          </g>
        );
      })}
      {ask ? (
        <g>
          <Down x={860} y1={193} y2={221} />
          <Box x={808} y={224} w={90} h={42} t="Window" size={16} />
          <T x={796} y={250} anchor="end" size={15} color={MUTED}>GPT-2 đoán</T>
        </g>
      ) : (
        <g>
          <T x={450} y={256} size={19} weight={800} color={DEEP_BLUE}>activation</T>
          <Note y={290}>Tại chữ "Oliver" đứng cuối prompt. Trọng số thì giữ nguyên, chỉ các vector này đổi theo prompt</Note>
        </g>
      )}
    </Fig>
  );
};

/** 12 layers by 12 heads, one square each. */
function Heads({ x, y, s, on = [] }: { x: number; y: number; s: number; on?: ReadonlyArray<readonly [number, number]> }) {
  const hot = (l: number, h: number) => on.some(([a, b]) => a === l && b === h);
  return <g>{Array.from({ length: 144 }, (_, i) => [Math.floor(i / 12), i % 12] as const).map(([l, h]) => <rect key={`${l}.${h}`} x={x + h * s} y={y + l * s} width={s * 0.82} height={s * 0.82} rx={s * 0.18} fill={hot(l, h) ? DEEP_BLUE : '#D5DEE9'} />)}</g>;
}

const ROLE_OF = { Q: 'q', K: 'k', V: 'v' } as const;

/** One GPT-2 small layer: 12 heads in a row, each above its own part of W_O. */
const LayerHeadsFig = () => (
  <Fig h={272} label="Một lớp của GPT-2 small có 12 head. Mỗi head có W_Q, W_K, W_V cỡ 768 × 64 và một phần của W_O cỡ 64 × 768">
    <rect x={1} y={188} width={897} height={56} rx={12} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={1.8} />
    {Array.from({ length: 12 }, (_, k) => {
      const x = 4 + k * 74.7;
      return (
        <g key={k}>
          <T x={x + 34} y={18} size={13} weight={800} color={TONES.green.text}>{`Head ${k}`}</T>
          <rect x={x} y={28} width={68} height={130} rx={10} fill="#FFFFFF" stroke={TONES.green.stroke} strokeWidth={1.8} />
          {(['Q', 'K', 'V'] as const).map((m, i) => (
            <g key={m}>
              <rect x={x + 8} y={37 + i * 39} width={52} height={33} rx={6} fill={TONES.gray.fill} />
              <T x={x + 34} y={58 + i * 39} size={14.5} weight={800} color={SA_ROLE[ROLE_OF[m]].color}><Mat k={m} /></T>
            </g>
          ))}
          <Down x={x + 34} y1={160} y2={186} width={2} />
          <rect x={x + 4} y={196} width={60} height={40} rx={7} fill={TONES.gray.fill} />
          <T x={x + 34} y={221} size={14.5} weight={800}><Mat k="O" /></T>
        </g>
      );
    })}
    <T x={450} y={266} size={14.5} weight={500} color={MUTED}><Mat k="Q" />, <Mat k="K" />, <Mat k="V" /> của một head cỡ 768 × 64, phần <Mat k="O" /> của một head cỡ 64 × 768</T>
  </Fig>
);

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

/** The toy heads of the Multi-Head lesson, one box per head with its own W_Q, W_K, W_V (each 4 × 2). `wo` adds the two rows of W_O each head uses, right below it. */
function HeadWeightsFig({ wo }: { wo?: boolean }) {
  return (
    <Fig h={wo ? 382 : 214} label={wo ? 'Ba head, mỗi head ba ma trận. Dưới mỗi head là phần W_O mà head đó dùng' : 'Ba ma trận W_Q, W_K, W_V của từng head đặt trong một khung'}>
      {wo && <rect x={2} y={246} width={896} height={132} rx={16} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={2} />}
      {(['green', 'pink', 'sky'] as const).map((tone, k) => {
        const x = 10 + k * 300;
        const cell = (m: ReturnType<typeof showWeights>) => (row: number, col: number) => ({ t: m[row][col], fill: TONES[tone].fill, color: TONES[tone].text });
        return (
          <g key={tone}>
            <rect x={x} y={34} width={280} height={174} rx={16} fill="#FFFFFF" stroke={TONES[tone].stroke} strokeWidth={2} />
            <T x={x + 140} y={22} size={18} weight={800} color={TONES[tone].text}>{`Head ${k + 1}`}</T>
            {(['Q', 'K', 'V'] as const).map((m, i) => (
              <g key={m}>
                <T x={x + 50 + i * 90} y={60} size={16} weight={800} color={SA_ROLE[ROLE_OF[m]].color}><Mat k={m} /></T>
                <Grid x={x + 11 + i * 90} y={74} rows={4} cols={2} cw={38} ch={28} gap={3} size={13} cell={cell(showWeights(ENC_HEADS_W[k][ROLE_OF[m]]))} />
              </g>
            ))}
            {wo && (
              <g>
                <Down x={x + 140} y1={211} y2={244} color={TONES[tone].stroke} width={3} />
                <T x={x + 140} y={278} size={15} weight={800} color={TONES[tone].text}>{'phần '}<Mat k="O" />{` của Head ${k + 1}`}</T>
                <Grid x={x + 32} y={292} rows={2} cols={4} cw={52} ch={32} gap={3} size={14} cell={cell(showWeights(ENC_WO.slice(k * 2, k * 2 + 2)))} />
              </g>
            )}
          </g>
        );
      })}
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
  'why-unknown': slide(<>Ta đã thấy vector của chữ "Oliver" đổi sau mỗi bước, và cuối đường GPT-2 đoán "Window". Còn <B>bộ phận nào đã đổi nó</B> thì chưa biết.</>, <StreamFig ask />),
  'why-layer-heads': slide(<>GPT-2 small cũng vậy, nhưng khối Attention của mỗi lớp có <B>12 head</B>. Ma trận của mỗi head cũng lớn hơn nhiều so với ví dụ nhỏ.</>, <LayerHeadsFig />),
  'why-weights-head': slide(<>Khối Attention gồm nhiều head, mỗi head nhìn các chữ theo cách riêng. Trong ví dụ nhỏ ở bài Multi-Head, mỗi head có <B>ba ma trận của riêng nó</B>.</>, <HeadWeightsFig />),
  'why-weights-wo': slide(<>Kết quả của ba head được ghép lại rồi nhân với <B>W<sub>O</sub></B>. Ma trận này gồm ba phần, mỗi head dùng một phần.</>, <HeadWeightsFig wo />),
  'why-look': slide(<>Điểm càng cao thì được chú ý càng nhiều. Khi đọc chữ "Oliver" này, head dành gần hết chú ý cho <B>hai chữ "Window"</B> ở phía trước.</>, <LookFig lines={OLIVER_TWICE} looks={[[1, '0.80'], [0, '0.16']]} note="Số là phần chú ý dành cho chữ đó, cộng cả prompt thì bằng 1" />),
  'why-name': slide(<>Đọc các con số bên trong để tìm ra từng bước mô hình làm, rồi kiểm lại xem có đúng không. Việc đó gọi là <B>Mechanistic Interpretability</B>.</>, <NameFig />),
  'why-sources': slide(<>Các số về GPT-2 được đo bằng code trên <B>GPT-2 small</B>, bản nhỏ nhất. Phần còn lại lấy từ các nguồn sau.</>, <Sources items={[
    ['Lindsey và cộng sự, 2025', 'On the Biology of a Large Language Model'],
    ['Marks và cộng sự, 2025', 'Auditing Language Models for Hidden Objectives'],
    ['Olah, 2022', 'Mechanistic Interpretability, Variables, and the Importance of Interpretable Bases'],
    ['Bereska và Gavves, 2024', 'Mechanistic Interpretability for AI Safety, A Review'],
  ]} />),
};
