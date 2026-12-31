// Chapter 7, lesson 7.5: Claude 3.5 Haiku says how it added 36 and 59. Is that what it does inside?
// Anchor: two paths that meet at 95, one for the size of the sum and one for its last digit.
// From Lindsey et al. 2025 (the graph and the chat) and Ameisen et al. 2025 (the interventions). The strengths are printed on the
// original figure. The strip of answers is redrawn from the colours of the original heat map, so it carries no numbers.
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Fig, Grid, heat, MUTED, slide, Sources, T, TONES, type ToneName } from '../llm-ai-engineering/transformer/kit';
import { Note, sentenceParts } from './shared';

const prompt = sentenceParts(['calc', ':', '36', '+', '59', '=']);

const NODES = {
  sizeA: { x: 26, y: 88, w: 160, h: 36, t: 'cỡ của 36' },
  sizeB: { x: 26, y: 132, w: 160, h: 36, t: 'cỡ của 59' },
  rough: { x: 260, y: 104, w: 180, h: 48, t: 'cộng áng chừng' },
  near: { x: 514, y: 104, w: 180, h: 48, t: 'tổng khoảng 92' },
  endA: { x: 26, y: 220, w: 160, h: 36, t: '36 tận cùng 6' },
  endB: { x: 26, y: 264, w: 160, h: 36, t: '59 tận cùng 9' },
  table: { x: 260, y: 236, w: 180, h: 48, t: 'bảng 6 + 9' },
  five: { x: 514, y: 236, w: 180, h: 48, t: 'tổng tận cùng 5' },
} as const;
type Node = keyof typeof NODES;
const SIZE_PATH: readonly Node[] = ['sizeA', 'sizeB', 'rough', 'near'];
const LINKS: ReadonlyArray<readonly [Node, Node]> = [['sizeA', 'rough'], ['sizeB', 'rough'], ['rough', 'near'], ['endA', 'table'], ['endB', 'table'], ['table', 'five']];

type PathsProps = { known: 'none' | 'digit' | 'both'; hot?: 'size' | 'digit'; answer?: string; chat?: boolean; note?: string; label: string };

/** Anchor. A path that is not known yet shows `??` in every box. */
function Paths({ known, hot, answer, chat, note, label }: PathsProps) {
  const shown = (n: Node) => known === 'both' || (known === 'digit' && !SIZE_PATH.includes(n));
  const lane = (n: Node) => (SIZE_PATH.includes(n) ? 'size' : 'digit');
  return (
    <Fig h={note ? 344 : 320} label={label}>
      {chat ? <Box x={300} y={6} w={300} h={36} t="What is 36+59?" tone="blue" size={16} /> : <prompt.SentenceRow y={6} tones={{ 2: 'blue', 4: 'blue', 5: 'blue' }} />}
      {([['đường ước lượng', 58, 'near'], ['đường chữ số cuối', 190, 'five']] as const).map(([t, y, n]) => (
        <g key={t}>
          <rect x={10} y={y} width={700} height={122} rx={16} fill="#F8FAFC" />
          <T x={26} y={y + 20} anchor="start" size={15} weight={600} color={MUTED}>{shown(n) ? t : 'chưa biết'}</T>
        </g>
      ))}
      {LINKS.map(([a, b]) => {
        const [p, q] = [NODES[a], NODES[b]];
        const spread = p.x === 26 ? (a.endsWith('A') ? -9 : 9) : 0;
        return <Arrow key={a} pts={[[p.x + p.w + 6, p.y + p.h / 2], [q.x - 6, q.y + q.h / 2 + spread]]} color={shown(a) && hot === lane(a) ? DEEP_BLUE : '#94A3B8'} width={2.6} dash={shown(a) ? undefined : '6 5'} />;
      })}
      {(['near', 'five'] as const).map((n) => <Arrow key={n} pts={[[700, NODES[n].y + 24], [774, n === 'near' ? 170 : 196]]} color={shown(n) && hot === lane(n) ? DEEP_BLUE : '#94A3B8'} width={2.6} dash={shown(n) ? undefined : '6 5'} />)}
      {(Object.keys(NODES) as Node[]).map((n) => {
        const { t, ...at } = NODES[n];
        const last = n === 'near' || n === 'five';
        return <Box key={n} {...at} size={16} {...(shown(n) ? { t, tone: last ? (hot === lane(n) || !hot ? 'blue' : 'gray') : 'plain', strong: last && hot === lane(n) } : { t: '??', tone: 'orange', dash: true })} />;
      })}
      <Box x={782} y={150} w={106} h={66} t={answer ?? '??'} size={26} {...(answer ? { tone: 'gray', strong: true } : { tone: 'orange', dash: true })} />
      {note && <Note y={336}>{note}</Note>}
    </Fig>
  );
}

const CHAT = [['36 + 59 bằng mấy? Trả lời bằng một từ.', true], ['95', false], ['Nói ngắn gọn, bạn tính thế nào?', true]] as const;
const TELL = ['Tôi cộng hàng đơn vị (6 + 9 = 15), nhớ 1,', 'rồi cộng hàng chục (3 + 5 + 1 = 9), được 95.'];
const InsideFig = ({ done }: { done?: boolean }) => (
  <Fig h={286} label={`Haiku trả lời 95 và kể rằng nó cộng hàng đơn vị, nhớ 1, rồi cộng hàng chục. ${done ? 'Bên trong là hai đường: tổng khoảng 92 và tổng tận cùng 5' : 'Bên trong nó làm gì thì chưa biết'}`}>
    {CHAT.map(([t, user], i) => <Box key={t} x={user ? 190 : 20} y={8 + i * 54} w={user ? 330 : 70} h={42} t={t} tone={user ? 'gray' : 'blue'} size={15} />)}
    <rect x={20} y={172} width={390} height={74} rx={14} fill={TONES.blue.fill} stroke={DEEP_BLUE} strokeWidth={1.8} />
    {TELL.map((t, i) => <T key={t} x={36} y={202 + i * 26} anchor="start" size={16} weight={600}>{t}</T>)}
    <T x={730} y={28} size={17} weight={800}>bên trong</T>
    {done ? (
      <g>
        <rect x={570} y={44} width={320} height={202} rx={16} fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth={2.4} />
        {['khoảng 92', 'tận cùng 5'].map((t, i) => (
          <g key={t}>
            <Box x={590} y={76 + i * 86} w={140} h={48} t={t} tone="blue" size={17} />
            <Arrow pts={[[736, 100 + i * 86], [782, 134 + i * 20]]} color={DEEP_BLUE} width={2.6} />
          </g>
        ))}
        <Box x={790} y={116} w={80} h={56} t="95" tone="gray" strong size={22} />
      </g>
    ) : (
      <Box x={570} y={44} w={320} h={202} t="??" tone="orange" dash size={34} rx={16} />
    )}
    <Note y={278}>Cuộc trò chuyện dịch từ tiếng Anh</Note>
  </Fig>
);

const SchoolFig = () => (
  <Fig h={248} label="6 cộng 9 bằng 15, viết 5 nhớ 1. Có số nhớ thì 3 cộng 5 cộng 1 bằng 9. Không có số nhớ thì 3 cộng 5 bằng 8">
    {([['3', '6', 84], ['5', '9', 132], ['9', '5', 196]] as const).map(([a, b, y], i) => [a, b].map((t, j) => <T key={`${y}${j}`} x={230 + j * 60} y={y} size={36} weight={i === 2 ? 800 : 600} color={i === 2 ? DEEP_BLUE : DARK_INK}>{t}</T>))}
    <T x={176} y={112} size={30} weight={600}>+</T>
    <path d="M 160 150 H 326" stroke={DARK_INK} strokeWidth={2.4} />
    <path d="M 290 46 C 286 14 248 8 238 26" fill="none" stroke={TONES.orange.stroke} strokeWidth={2.6} />
    <T x={230} y={46} size={20} weight={800} color={TONES.orange.text}>1</T>
    <T x={306} y={26} anchor="start" size={15} color={TONES.orange.text}>nhớ 1 từ 6 + 9 = 15</T>
    {([['có số nhớ', '3 + 5 + 1 = 9', 'được 95', 'blue'], ['thiếu số nhớ', '3 + 5 = 8', 'chỉ được 85', 'orange']] as const).map(([t, sum, out, tone], i) => (
      <g key={t}>
        <T x={580} y={96 + i * 84} anchor="end" size={16} weight={800} color={TONES[tone].text}>{t}</T>
        <Box x={596} y={66 + i * 84} w={160} h={48} t={sum} tone={tone} size={18} />
        <T x={774} y={96 + i * 84} anchor="start" size={16}>{out}</T>
      </g>
    ))}
  </Fig>
);

const px = (v: number): number => 74 + (v - 80) * 26;
const LineFig = ({ digit }: { digit?: boolean }) => (
  <Fig h={digit ? 226 : 190} label={digit ? 'Trong các số tận cùng 5, 85 cách 92 là 7, 95 cách 3, 105 cách 13. Gần nhất là 95' : 'Trục số từ 80 tới 109. Tổng khoảng 92 thì nhiều số quanh đó đều có thể'}>
    {Array.from({ length: 30 }, (_, i) => 80 + i).map((v) => {
      const p = Math.exp(-(((v - 92) / 6) ** 2));
      const five = v % 10 === 5;
      return (
        <g key={v}>
          <rect x={px(v) - 12} y={104 - 74 * p} width={24} height={74 * p + 2} rx={5} fill={TONES.sky.stroke} opacity={(digit ? 0.12 : 0.25) + p * 0.45} />
          <path d={`M ${px(v)} 108 V ${v % 5 ? 114 : 120}`} stroke="#94A3B8" strokeWidth={1.8} />
          {(v % 5 === 0 || v === 92) && !(digit && five) && v !== 90 && <T x={px(v)} y={140} size={16} weight={v === 92 ? 800 : 600} color={v === 92 ? TONES.sky.text : MUTED}>{v}</T>}
          {digit && five && (
            <g>
              <circle cx={px(v)} cy={108} r={v === 95 ? 11 : 7} fill={v === 95 ? DEEP_BLUE : '#94A3B8'} />
              <T x={px(v)} y={v === 95 ? 146 : 142} size={v === 95 ? 22 : 17} weight={v === 95 ? 800 : 600} color={v === 95 ? DEEP_BLUE : DARK_INK}>{v}</T>
              <T x={px(v)} y={172} size={15} weight={v === 95 ? 800 : 500} color={v === 95 ? DEEP_BLUE : MUTED}>cách 92 là {v > 92 ? v - 92 : 92 - v}</T>
            </g>
          )}
        </g>
      );
    })}
    <path d={`M ${px(80) - 14} 108 H ${px(109) + 14}`} stroke="#94A3B8" strokeWidth={2} />
    <Note y={digit ? 214 : 178}>{digit ? '' : 'Số 92 là tên một nhóm feature sẽ gặp ở trang 7. '}Độ cao của cột chỉ để minh họa</Note>
  </Fig>
);

const ShapesFig = () => (
  <Fig h={306} label="Nếu làm như lời kể thì là một chuỗi 6 cộng 9, nhớ 1, 3 cộng 5 cộng 1, rồi 95. Nếu dùng hai manh mối thì hai đường riêng gặp nhau ở 95">
    {([['Nếu làm như lời kể', 'orange', 4], ['Nếu dùng hai manh mối', 'green', 152]] as const).map(([t, tone, y]) => (
      <g key={t}>
        <rect x={10} y={y} width={880} height={136} rx={16} fill="#FFFFFF" stroke={TONES[tone].stroke} strokeWidth={1.8} />
        <T x={32} y={y + 30} anchor="start" size={17} weight={800} color={TONES[tone].text}>{t}</T>
        <Box x={760} y={y + 44} w={100} h={56} t="95" tone="gray" strong size={22} />
      </g>
    ))}
    {([['6 + 9 = 15', 60, 160], ['nhớ 1', 290, 130], ['3 + 5 + 1 = 9', 490, 180]] as const).map(([t, x, w]) => (
      <g key={t}>
        <Box x={x} y={52} w={w} h={48} t={t} tone="orange" size={17} />
        <Arrow pts={[[x + w + 8, 76], [x + w + (w === 180 ? 80 : 62), 76]]} width={2.6} />
      </g>
    ))}
    {['tổng khoảng 92', 'tổng tận cùng 5'].map((t, i) => (
      <g key={t}>
        <Box x={330} y={168 + i * 56} w={210} h={46} t={t} tone="green" size={17} />
        <Arrow pts={[[548, 191 + i * 56], [752, 214 + i * 20]]} color={TONES.green.stroke} width={2.6} />
      </g>
    ))}
  </Fig>
);

const S = 206;
const BLOB = [[36, 60, 1], [31, 58, 0.5], [40, 62, 0.6], [33, 64, 0.5], [39, 56, 0.5], [36, 55, 0.55], [36, 65, 0.45], [31, 61, 0.45], [41, 59, 0.45]] as const;
const NamesFig = () => (
  <Fig h={312} label="Bảng 6 + 9 bật ở các cặp có một số tận cùng 6 và một số tận cùng 9. Nhóm cộng áng chừng bật ở một đám quanh 36 và 60. Cặp 36 và 59 nằm trong cả hai">
    {([['bảng 6 + 9', 'bật cách đều, chỉ nhìn chữ số cuối', 150], ['cộng áng chừng', 'bật thành một đám, chỉ nhìn cỡ', 550]] as const).map(([t, sub, x], k) => {
      const at = (a: number, b: number) => [x + (b / 100) * S, 252 - (a / 100) * S] as const;
      const [cx, cy] = at(36, 59);
      return (
        <g key={t}>
          <T x={x + S / 2} y={18} size={17} weight={800} color={DEEP_BLUE}>{t}</T>
          <T x={x + S / 2} y={38} size={14} weight={500} color={MUTED}>{sub}</T>
          <rect x={x} y={252 - S} width={S} height={S} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.6} />
          {k === 0 && Array.from({ length: 200 }, (_, n) => {
            const [i, j] = [Math.floor((n % 100) / 10) * 10, (n % 10) * 10];
            const [dx, dy] = n < 100 ? at(i + 6, j + 9) : at(i + 9, j + 6);
            return <circle key={String(n)} cx={dx} cy={dy} r={2} fill={TONES.sky.stroke} />;
          })}
          {k === 1 && BLOB.map(([a, b, o]) => <circle key={`${a} ${b}`} cx={at(a, b)[0]} cy={at(a, b)[1]} r={9} fill={TONES.sky.stroke} opacity={o * 0.6} />)}
          <circle cx={cx} cy={cy} r={8} fill="none" stroke={DEEP_BLUE} strokeWidth={2.6} />
          <T x={x + S + 12} y={cy + 5} anchor="start" size={15} weight={800} color={DEEP_BLUE}>36 + 59</T>
          <T x={x - 10} y={252 - S / 2} anchor="end" size={14} weight={500} color={MUTED}>số đầu</T>
          <T x={x + S / 2} y={272} size={14} weight={500} color={MUTED}>số sau, từ 0 tới 99</T>
        </g>
      );
    })}
    <Note y={304}>Vẽ giản lược theo mô tả và hình của nhóm tác giả</Note>
  </Fig>
);

const cell = (v: number): number => 220 + (v - 80) * 33.6;
type Answers = Readonly<Record<number, number>>;
const TRIALS: ReadonlyArray<readonly [string, Answers]> = [
  ['lúc đầu', { 95: 1 }],
  ['đẩy bảng 6 + 9', { 93: 0.35, 94: 1, 95: 0.55, 96: 0.8, 97: 0.85 }],
  ['đẩy "36 tận cùng 6"', { 98: 1 }],
  ['đẩy "59 tận cùng 9"', { 91: 1 }],
];
const StripFig = ({ done }: { done?: boolean }) => (
  <Fig h={done ? 262 : 258} label={done ? 'Lúc đầu là 95. Đẩy bảng 6 + 9 xuống thì các số 93 tới 97 cùng cao. Đẩy 36 tận cùng 6 thì ra 98, đẩy 59 tận cùng 9 thì ra 91' : 'Lúc đầu là 95. Đẩy bảng 6 + 9 xuống: nếu hàng chục phải chờ số nhớ thì về 80 mấy, nếu hai đường riêng thì vẫn 90 mấy'}>
    {([['nếu hàng chục mất số nhớ', 80, 'orange'], ['nếu hai đường riêng', 90, 'green']] as const).map(([t, v, tone]) => (
      <g key={t} opacity={done && v === 80 ? 0.4 : 1}>
        <rect x={cell(v) - 1} y={8} width={334} height={34} rx={10} fill={TONES[tone].fill} />
        <T x={cell(v) + 166} y={31} size={16} weight={800} color={TONES[tone].text}>{t}</T>
      </g>
    ))}
    {Array.from({ length: 20 }, (_, i) => 80 + i).map((v) => <T key={v} x={cell(v) + 15.5} y={66} size={15} weight={600} color={MUTED}>{v}</T>)}
    {TRIALS.slice(0, done ? 4 : 2).map(([t, on], i) => {
      const y = 78 + i * 40;
      const ask = !done && i === 1;
      return (
        <g key={t}>
          <T x={206} y={y + 22} anchor="end" size={16} weight={i ? 800 : 600} color={i ? TONES.red.text : DARK_INK}>{t}</T>
          {Array.from({ length: 20 }, (_, k) => 80 + k).map((v) => <rect key={v} x={cell(v)} y={y} width={31} height={32} rx={6} fill={ask ? TONES.orange.fill : on[v] ? heat(on[v]) : '#F1F5F9'} />)}
          {ask ? <T x={cell(90)} y={y + 23} size={19} weight={800} color={TONES.orange.text}>??</T> : Object.entries(on).map(([v, p]) => <T key={v} x={cell(Number(v)) + 15.5} y={y + 22} size={15} weight={800} color={p > 0.7 ? '#FFFFFF' : DARK_INK}>{v}</T>)}
        </g>
      );
    })}
    {done ? <Note y={254}>Ô càng đậm thì logit càng cao, theo màu của hình gốc. Vì sao đúng 98 và 91 thì nhóm tác giả chưa giải thích chắc</Note> : (
      <g>
        {(['bảng 6 + 9', 'tổng tận cùng 5', 'tổng khoảng 92'] as const).map((t, i) => <Box key={t} x={150 + i * 206} y={176} w={i ? 170 : 160} h={48} t={t} sub={i ? (i === 1 ? 'mất theo' : 'không bị đẩy') : 'đẩy xuống'} tone={i ? 'gray' : 'red'} size={15} op={i === 1 ? 0.5 : 1} />)}
        <Arrow pts={[[316, 200], [350, 200]]} />
        <Note y={250}>Thiếu số nhớ từ 6 + 9 thì 3 + 5 chỉ được 8, nên tổng phải là 80 mấy</Note>
      </g>
    )}
  </Fig>
);

const KEPT = [['"36 tận cùng 6"', 0, 0.51], ['"59 tận cùng 9"', 0, 0.68], ['"cỡ của 36"', 0.47, 0], ['"cỡ của 59"', 1.11, 0]] as const;
const KeptFig = ({ done }: { done?: boolean }) => (
  <Fig h={296} label={`Độ mạnh còn lại của hai nhóm cuối. ${done ? 'Đẩy 36 tận cùng 6: 0.00 và 0.51. Đẩy 59 tận cùng 9: 0.00 và 0.68. Đẩy cỡ của 36: 0.47 và 0.00. Đẩy cỡ của 59: 1.11 và 0.00' : 'Chưa biết'}`}>
    <T x={270} y={46} anchor="end" size={15} color={MUTED}>đẩy xuống</T>
    <Grid x={300} y={58} rows={4} cols={2} cw={210} ch={42} gap={8} size={19} colLabels={['', '']} cell={(i, j) => {
      const v = KEPT[i][j + 1] as number;
      if (!done) return { t: '??', fill: TONES.orange.fill, color: TONES.orange.text };
      return { t: v.toFixed(2), fill: v ? heat(Math.min(v, 1) * 0.6) : TONES.red.fill, color: v ? DARK_INK : TONES.red.text };
    }} />
    {['tổng tận cùng 5', 'tổng khoảng 92'].map((t, j) => <T key={t} x={405 + j * 218} y={46} size={16} weight={800} color={DEEP_BLUE}>{t}</T>)}
    {KEPT.map(([t], i) => <T key={t} x={270} y={85 + i * 50} anchor="end" size={16} color={TONES.red.text}>{t}</T>)}
    {['đường chữ số cuối', 'đường ước lượng'].map((t, i) => (
      <g key={t}>
        <path d={`M 746 ${62 + i * 100} H 756 V ${146 + i * 100} H 746`} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
        <T x={766} y={109 + i * 100} anchor="start" size={14} weight={600} color={MUTED}>{t}</T>
      </g>
    ))}
    <Note y={286}>Độ mạnh của nhóm so với lúc đầu. 1 là như cũ, 0 là tắt hẳn, trên 1 là mạnh hơn lúc đầu</Note>
  </Fig>
);

const WhyFig = () => (
  <Fig h={218} label="Học kể từ các lời giải trong dữ liệu train thì kể nhớ 1. Học cộng bằng train để đoán đúng thì thành hai đường khoảng 92 và tận cùng 5">
    {([['học kể', 'đọc các lời giải', 'người ta viết', 'cộng hàng đơn vị, nhớ 1', 'orange'], ['học cộng', 'train để đoán đúng', 'chữ tiếp theo', 'khoảng 92 và tận cùng 5', 'blue']] as const).map(([t, a, a2, b, tone], i) => {
      const y = 12 + i * 92;
      return (
        <g key={t}>
          <T x={150} y={y + 40} anchor="end" size={18} weight={800} color={TONES[tone].text}>{t}</T>
          <Box x={176} y={y} w={240} h={66} t={a} sub={a2} size={16} />
          <Arrow pts={[[424, y + 33], [496, y + 33]]} width={2.6} />
          <Box x={504} y={y} w={290} h={66} t={b} tone={tone as ToneName} size={17} />
        </g>
      );
    })}
  </Fig>
);

export const SUM_SLIDES = {
  'su-ask': slide(<>Hỏi 36 + 59, Haiku trả lời đúng 95. Hỏi tiếp nó tính thế nào thì nó kể một cách rất quen. Bên trong nó <B>có làm như lời kể</B> không?</>, <InsideFig />),
  'su-school': slide(<>Lời kể đó là cách cộng ta học ở trường. Ở cách này, <B>hàng chục phải chờ</B> số 1 nhớ từ 6 + 9. Thiếu số nhớ thì 3 + 5 chỉ được 8.</>, <SchoolFig />),
  'su-near': slide(<>Có cách nào ra 95 mà không cần nhớ 1? Thử ước lượng trước. Biết tổng <B>khoảng 92</B> thì loại được 40 hay 150, nhưng quanh đó vẫn còn nhiều số.</>, <LineFig />),
  'su-five': slide(<>Giờ biết thêm tổng <B>tận cùng là 5</B>. Riêng điều này cũng còn nhiều số, như 85, 95, 105. Nhưng ghép với "khoảng 92" thì số gần nhất là 95.</>, <LineFig digit />),
  'su-shapes': slide(<>Vậy có hai cách ra 95. Cách ở trường là <B>một chuỗi</B>, bước sau chờ bước trước. Cách kia là hai đường riêng, chỉ gặp nhau ở cuối. Đồ thị sẽ giống hình nào?</>, <ShapesFig />),
  'su-digit': slide(<>Đồ thị có một đường chỉ nhìn chữ số cuối. Haiku có một <B>bảng nhớ sẵn</B>, giống bảng cộng ta học thuộc: một số tận cùng 6, một số tận cùng 9 thì tổng tận cùng 5.</>, <Paths known="digit" hot="digit" label="Đường chữ số cuối: 36 tận cùng 6, 59 tận cùng 9, bảng 6 + 9, tổng tận cùng 5. Đường còn lại chưa biết" />),
  'su-size': slide(<>Đường kia chỉ nhìn hai số lớn cỡ nào, rồi cho ra <B>tổng khoảng 92</B>. Trong đồ thị rút gọn này không có nhóm nào làm việc nhớ 1.</>, <Paths known="both" hot="size" answer="95" note='Nhóm này bật khi tổng ở gần 92, và 95 cũng gần 92. Tên do nhóm tác giả đặt, đồ thị đã gộp và lược bớt vài nhóm' label="Đường ước lượng: cỡ của 36, cỡ của 59, cộng áng chừng, tổng khoảng 92. Hai đường gặp nhau ở 95" />),
  'su-names': slide(<>Sao biết nhóm nào nhìn gì? Nhóm tác giả cho Haiku làm <B>10 000 phép cộng</B>, hai số từ 0 tới 99, rồi xem những cặp nào làm mỗi feature bật.</>, <NamesFig />),
  'su-break-guess': slide(<>Đồ thị mới là giả thuyết, nên ta <B>đẩy bảng 6 + 9 xuống</B>. Nếu hàng chục phải chờ số nhớ thì nó sẽ sai theo. Nếu hai đường riêng thì tổng vẫn là 90 mấy.</>, <StripFig />),
  'su-break': slide(<>Tổng <B>vẫn là 90 mấy</B>. Mất bảng 6 + 9, Haiku phân vân từ 93 tới 97, tức là chỉ không chắc chữ số cuối. Đẩy riêng từng chữ số cuối thì ra 98 hoặc 91.</>, <StripFig done />),
  'su-kept-guess': slide(<>Kiểm thêm ở bên trong. Nếu hai đường thật sự riêng thì đẩy đường này xuống, <B>đường kia phải còn</B>. Bạn đoán ô nào về 0, ô nào giữ được?</>, <KeptFig />),
  'su-kept': slide(<>Đường bị đẩy luôn về 0, còn đường kia vẫn bật, dù có lúc chỉ <B>còn một nửa</B>. Vậy hai đường chạy song song, nhưng chưa tách nhau hoàn toàn.</>, <KeptFig done />),
  'su-chat-guess': slide(<>Nhưng ta mới xem prompt "calc: 36+59=". Biết đâu lúc trò chuyện nó cộng kiểu khác. Vậy phải vẽ đồ thị cho <B>chính câu hỏi trong chat</B>.</>, <Paths known="none" chat answer="95" label="Đồ thị của câu hỏi What is 36+59 trong cuộc trò chuyện, mọi nhóm đều chưa biết, câu trả lời là 95" />),
  'su-story': slide(<>Vẫn là <B>các nhóm đó</B>, vẫn hai đường. Lúc trò chuyện, Haiku cũng ra 95 bằng ước lượng và bảng nhớ sẵn, chứ không phải bằng cách nhớ 1 như nó kể.</>, <Paths known="both" chat answer="95" note='Theo nhóm tác giả, đồ thị của câu hỏi này có cùng các nhóm với đồ thị của "calc: 36+59="' label="Đồ thị của câu hỏi What is 36+59 có cùng hai đường: tổng khoảng 92 và tổng tận cùng 5, gặp nhau ở 95" />),
  'su-why': slide(<>Nhóm tác giả giải thích rằng Haiku học <B>cách kể</B> từ những lời giải người ta viết, còn cách cộng thì tự hình thành khi train. Hai việc học riêng nên có thể không khớp.</>, <WhyFig />),
  'su-answer': slide(<>Lời kể <B>không khớp</B> với việc Haiku làm bên trong. Nếu một mô hình được train để giấu lý do thật, phải tìm bằng cách khác. Bài sau kể bốn nhóm đã thử.</>, <InsideFig done />),
  'su-sources': slide(<>Các số trong bài do <B>nhóm tác giả đo</B> trên Claude 3.5 Haiku. Họ chỉ nói về những prompt đã xem, và có thể còn cơ chế khác chưa thấy.</>, (
    <Sources items={[
      ['Lindsey và cộng sự, 2025', 'On the Biology of a Large Language Model'],
      ['Ameisen và cộng sự, 2025', 'Circuit Tracing, Revealing Computational Graphs in Language Models'],
    ]} />
  )),
};
