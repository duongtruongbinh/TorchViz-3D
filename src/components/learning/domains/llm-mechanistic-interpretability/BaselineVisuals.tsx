// Chapter 8, lesson 8.2: an SAE gives a readable list, so should every job use it, or is a simpler way enough?
// Anchor: one table with three fixed columns (the job, a simple way, the SAE way), shown with all three jobs or zoomed into one job.
// "living room": Kantamneni et al. 2025. English scores are printed in their Table 9; the French scores and the latent strengths are read off Figures 7 and 8.
// 500 concepts and the cheerful answer: Wu et al. 2025 (AxBench). 45 and 30 out of 60: Movva et al. 2025, Table 7. The English and French sentences are ours.
import { Arrow, B, Box, DEEP_BLUE, Down, Fig, MUTED, Plus, slide, Sources, T, TONES, type ToneName } from '../deep-learning/transformer/kit';
import { Note } from './shared';

const COLS = [
  { x: 250, t: 'cách đơn giản', tone: 'sky' },
  { x: 580, t: 'dùng SAE', tone: 'violet' },
] as const;
const W = 310;
const JOBS = ['nhận ra "living room"', 'làm giọng văn vui lên', 'tìm điều chưa biết'] as const;

/** One result. `ask` is still unknown, `win` is the better side, `low` is the point where a side falls short. */
type Result = { t: string; sub?: string; kind?: 'ask' | 'win' | 'low' };
type Pair<A> = readonly [A, A];
const ASK: Result = { t: '??', kind: 'ask' };
const LOOK = { ask: { tone: 'orange', dash: true }, win: { tone: 'blue', strong: true }, low: { tone: 'orange' } } as const;
const ResultBox = ({ r, size = 21, ...at }: { r: Result; x: number; y: number; w: number; h: number; size?: number }) => {
  const look = r.kind && LOOK[r.kind];
  return (
    <g>
      <Box {...at} tone="plain" {...look} />
      <T x={at.x + at.w / 2} y={at.y + at.h / 2 + (r.sub ? 0 : size * 0.36)} size={size} weight={800} color={TONES[look?.tone ?? 'gray'].text}>{r.t}</T>
      {r.sub && <T x={at.x + at.w / 2} y={at.y + at.h / 2 + 19} size={14} weight={500} color={look ? TONES[look.tone].text : MUTED}>{r.sub}</T>}
    </g>
  );
};

const Heads = () => (
  <g>
    <T x={120} y={28} size={16} weight={600} color={MUTED}>việc</T>
    {COLS.map((c) => <Box key={c.t} x={c.x} y={4} w={W} h={36} t={c.t} tone={c.tone} size={17} />)}
  </g>
);
const Notes = ({ y, notes = [] }: { y: number; notes?: readonly string[] }) => <>{notes.map((t, i) => <Note key={t} y={y + i * 20}>{t}</Note>)}</>;

/** Anchor, all three jobs. */
const Board = ({ rows, tried, notes, label }: { rows: ReadonlyArray<Pair<Result>>; tried?: readonly string[]; notes?: readonly string[]; label: string }) => (
  <Fig h={316 + (notes ? notes.length * 20 + 6 : 0)} label={label}>
    <Heads />
    {rows.map((row, i) => {
      const y = 52 + i * 88;
      return (
        <g key={JOBS[i]}>
          <rect x={4} y={y} width={886} height={78} rx={16} fill="#F8FAFC" />
          <T x={120} y={y + (tried ? 36 : 45)} size={17} weight={800}>{JOBS[i]}</T>
          {tried && <T x={120} y={y + 58} size={14} weight={500} color={MUTED}>{tried[i]}</T>}
          {row.map((r, k) => <ResultBox key={COLS[k].t} r={r} x={COLS[k].x} y={y + 8} w={W} h={62} />)}
        </g>
      );
    })}
    <Notes y={336} notes={notes} />
  </Fig>
);

type OneProps = { job: React.ReactNode; body: Pair<React.ReactNode>; results?: Pair<readonly Result[]>; dim?: 0 | 1; notes?: readonly string[]; label: string };

/** Anchor, zoomed into one job. The results sit at the bottom of each column. */
const One = ({ job, body, results, dim, notes, label }: OneProps) => (
  <Fig h={(results ? 350 : 272) + (notes ? notes.length * 20 + 4 : 0)} label={label}>
    <Heads />
    {job}
    {COLS.map((c, k) => (
      <g key={c.t}>
        <rect x={c.x} y={48} width={W} height={results ? 296 : 218} rx={16} fill="#F8FAFC" />
        <g transform={`translate(${c.x} 0)`} opacity={dim === k ? 0.3 : 1}>{body[k]}</g>
        {results?.[k].map((r, i, all) => {
          const w = (W - 20 - (all.length - 1) * 10) / all.length;
          return <ResultBox key={r.sub ?? r.t} r={r} x={c.x + 10 + i * (w + 10)} y={280} w={w} h={56} />;
        })}
      </g>
    ))}
    <Notes y={results ? 368 : 290} notes={notes} />
  </Fig>
);

const wordW = (t: string): number => t.length * 7.7 + (t.match(/[Wmw]/g)?.length ?? 0) * 3.4 + 14;
/** A sentence on several short lines, centred on the job column. */
const Words = ({ y, lines, lit, tone = 'blue' }: { y: number; lines: ReadonlyArray<readonly string[]>; lit: readonly string[]; tone?: ToneName }) => (
  <g>
    {lines.map((line, i) => {
      const lefts = line.map((_, j) => line.slice(0, j).reduce((x, t) => x + wordW(t) + 4, 0));
      const start = 120 - (lefts[line.length - 1] + wordW(line[line.length - 1])) / 2;
      return line.map((t, j) => <Box key={`${i}${j}`} x={start + lefts[j]} y={y + i * 38} w={wordW(t)} h={32} rx={10} t={t} size={14} tone={lit.includes(t) ? tone : t === '.' ? 'gray' : 'plain'} />);
    })}
  </g>
);
const ENGLISH = [['She', 'left', 'her', 'keys'], ['in', 'the', 'living', 'room', '.']] as const;
const CAR = [['She', 'left', 'her', 'keys'], ['in', 'the', 'car', '.']] as const;
const FRENCH = [['Elle', 'a', 'laissé', 'ses'], ['clés', 'dans', 'le', 'salon', '.']] as const;
const JobText = ({ y, children, strong }: { y: number; children: React.ReactNode; strong?: boolean }) => <T x={120} y={y} size={strong ? 18 : 14} weight={strong ? 800 : 500} color={strong ? undefined : MUTED}>{children}</T>;

/** A vector without numbers. */
const SHADES = [0.5, 0.15, 0.8, 0.3, 0.65, 0.2, 0.45, 0.75];
const Strip = ({ x, y, tone = 'gray' }: { x: number; y: number; tone?: ToneName }) => (
  <g>{SHADES.map((o, i) => <rect key={o} x={x - 88 + i * 22} y={y} width={20} height={20} rx={4} fill={TONES[tone].stroke} opacity={o} />)}</g>
);

type RouteProps = { from: string; end: string };
/** Reads the vector as it is. */
const Straight = ({ from, end, unnamed }: RouteProps & { unnamed?: boolean }) => (
  <g>
    <T x={155} y={68} size={14} weight={500} color={MUTED}>{from}</T>
    <Strip x={155} y={76} />
    {unnamed ? (
      <g>
        <Down x={155} y1={100} y2={142} />
        <Strip x={155} y={150} tone="sky" />
        <T x={155} y={190} size={15} color={TONES.sky.text}>dãy số không tên</T>
        <Down x={155} y1={200} y2={222} />
      </g>
    ) : <Down x={155} y1={100} y2={222} />}
    <Box x={40} y={226} w={230} h={36} t={end} tone="sky" />
  </g>
);
/** Splits the same vector into latents first. */
const LATENTS = [12, 40, 8, 18];
const ThroughSae = ({ from, end, name }: RouteProps & { name?: string }) => (
  <g>
    <T x={155} y={68} size={14} weight={500} color={MUTED}>{from}</T>
    <Strip x={155} y={76} />
    <Down x={155} y1={100} y2={114} width={1.8} />
    <Box x={105} y={117} w={100} h={32} t="SAE" tone="violet" />
    {LATENTS.map((h, i) => <rect key={h} x={82 + i * 28} y={202 - h} width={20} height={h} rx={4} fill={name && i === 1 ? DEEP_BLUE : TONES.violet.stroke} opacity={name && i === 1 ? 1 : 0.5} />)}
    <T x={72} y={186} anchor="end" size={14} weight={500} color={MUTED}>latent</T>
    {name && <T x={202} y={186} anchor="start" size={15} weight={800} color={DEEP_BLUE}>{name}</T>}
    <Down x={155} y1={206} y2={223} width={1.8} />
    <Box x={40} y={226} w={230} h={36} t={end} tone="violet" />
  </g>
);

const LAST = 'vector ở token cuối';
const readers = (name?: string) => [<Straight key="s" from={LAST} end="probe đọc vector" />, <ThroughSae key="t" from={LAST} end="probe đọc latent" name={name} />] as const;

const TwoReaders = () => (
  <One label='Câu ví dụ có cụm living room. Probe đọc thẳng vector ở token cuối. Cách kia cho SAE tách vector đó thành latent, trong đó có latent phòng khách, rồi probe đọc latent'
    job={(
      <g>
        <JobText y={68}>câu này có cụm đó không</JobText>
        <Words y={80} lines={ENGLISH} lit={['living', 'room']} />
        <Arrow pts={[[215, 154], [215, 186]]} />
        <Strip x={128} y={194} />
        <JobText y={234}>vector ở token cuối, dấu chấm</JobText>
      </g>
    )}
    body={readers('phòng khách')} results={[[ASK], [ASK]]}
    notes={['Cả hai học từ cùng những câu tiếng Anh đã ghi có hay không. Câu ví dụ do khóa học đặt.']} />
);

const PAIRS = [['cặp này xếp đúng', 300, 130, 'green'], ['cặp này xếp sai', 120, 230, 'red']] as const;
const PairsFig = () => (
  <Fig h={394} label="Hai cặp câu, mỗi cặp gồm một câu có cụm living room và một câu không. Cặp đầu câu có được chấm cao hơn nên xếp đúng, cặp sau thì sai. Điểm là số cặp xếp đúng trong 100 cặp">
    <T x={120} y={28} size={16} weight={600} color={MUTED}>một cặp câu</T>
    <Box x={250} y={4} w={640} h={36} t="một cách chấm điểm từng câu" tone="gray" size={17} />
    <JobText y={68}>câu có</JobText>
    <Words y={78} lines={ENGLISH} lit={['living', 'room']} />
    <JobText y={186}>câu không</JobText>
    <Words y={196} lines={CAR} lit={[]} />
    <rect x={250} y={48} width={640} height={296} rx={16} fill="#F8FAFC" />
    {PAIRS.map(([t, yes, no, tone], i) => (
      <g key={t}>
        {([['câu có', yes, 'blue'], ['câu không', no, 'gray']] as const).map(([name, w, c], j) => (
          <g key={name}>
            <T x={350} y={86 + i * 104 + j * 36} anchor="end" weight={600}>{name}</T>
            <rect x={362} y={68 + i * 104 + j * 36} width={w} height={26} rx={7} fill={TONES[c].stroke} opacity={0.75} />
          </g>
        ))}
        <Box x={704} y={78 + i * 104} w={166} h={42} t={t} tone={tone} />
      </g>
    ))}
    <Box x={260} y={280} w={620} h={56} t="điểm của một cách = số cặp xếp đúng trong 100 cặp" tone="blue" strong size={18} />
    <Note y={368}>Độ dài thanh chỉ để minh họa. Đoán bừa thì đúng khoảng 50 cặp.</Note>
    <Note y={388}>Trong các bài báo, số này chia cho 100 và gọi là AUC</Note>
  </Fig>
);

const TWO_LANGUAGES = (
  <g>
    <JobText y={68}>tiếng Anh, đã học</JobText>
    <Words y={80} lines={ENGLISH} lit={['living', 'room']} />
    <JobText y={196}>tiếng Pháp, chưa từng học</JobText>
    <Words y={208} lines={FRENCH} lit={['salon']} tone="orange" />
    <JobText y={306}>salon nghĩa là phòng khách</JobText>
  </g>
);
const languages = (french: Result): readonly Result[] => [{ t: '100', sub: 'cặp, tiếng Anh' }, { ...french, sub: 'cặp, tiếng Pháp' }];
const FRENCH_SCORES = [languages({ t: '89', kind: 'win' }), languages({ t: '73', kind: 'low' })] as const;

const FrenchFig = ({ done }: { done?: boolean }) => (
  <One label={`Số cặp xếp đúng trong 100. Câu tiếng Anh: cả hai 100. Câu tiếng Pháp: ${done ? 'probe đọc vector 89, probe đọc latent 73' : 'chưa biết'}`}
    job={TWO_LANGUAGES} body={readers()} results={done ? FRENCH_SCORES : [languages(ASK), languages(ASK)]}
    notes={done ? ['89 và 73 đọc từ hình của Kantamneni và cộng sự, 2025, mô hình Gemma-2-9B.', 'Họ thử 8 bộ câu bị đổi kiểu như vậy, trung bình 83 và 72. Có một bộ SAE hơn rõ.'] : ['Mỗi số là số cặp xếp đúng trong 100 cặp. Câu ví dụ do khóa học đặt.']} />
);

/** Bars with the name above each bar, inside one column. */
type Item = readonly [name: string, v: number, tone?: ToneName];
const ColBars = ({ items, full, y = 62, track, fmt = String }: { items: readonly Item[]; full: number; y?: number; track?: boolean; fmt?: (v: number) => string }) => (
  <g>
    {items.map(([t, v, tone = 'gray'], i) => {
      const w = Math.max(3, (v / full) * 210);
      return (
        <g key={t}>
          <T x={20} y={y + 14 + i * 64} anchor="start" size={15} weight={tone === 'gray' ? 600 : 800} color={tone === 'gray' ? undefined : TONES[tone].text}>{t}</T>
          {track && <rect x={20} y={y + 22 + i * 64} width={210} height={24} rx={7} fill="#E9EEF5" />}
          <rect x={20} y={y + 22 + i * 64} width={w} height={24} rx={7} fill={TONES[tone].stroke} opacity={tone === 'gray' ? 0.45 : 0.8} />
          <T x={track ? 240 : 28 + w} y={y + 40 + i * 64} anchor="start" size={17} weight={800} color={TONES[tone].text}>{fmt(v)}</T>
        </g>
      );
    })}
  </g>
);

const SilentFig = () => (
  <One label="Latent phòng khách bật 55 ở cụm tiếng Anh, 48 ở tiếng Đức, 0 ở tiếng Pháp. Điểm tiếng Pháp vẫn là 89 và 73" dim={0}
    job={TWO_LANGUAGES} results={FRENCH_SCORES}
    body={[readers()[0], (
      <g key="b">
        <T x={20} y={70} anchor="start" size={14} weight={500} color={MUTED}>latent "phòng khách" bật bao nhiêu</T>
        <ColBars y={84} full={60} items={[['cụm tiếng Anh', 55, 'violet'], ['cụm tiếng Đức', 48, 'violet'], ['cụm tiếng Pháp', 0, 'red']]} />
      </g>
    )]}
    notes={['Độ mạnh của latent đọc từ hình của Kantamneni và cộng sự, 2025.', 'Probe này đọc nhiều latent một lúc, nên mất một latent thì vẫn còn đúng 73 cặp.']} />
);

const Concepts = ({ lines }: { lines: readonly string[] }) => (
  <g>
    <JobText y={150} strong>500 khái niệm</JobText>
    {lines.map((t, i) => <JobText key={t} y={178 + i * 22}>{t}</JobText>)}
  </g>
);
const DetectFig = () => (
  <One label="Số cặp xếp đúng trong 100, trung bình 500 khái niệm. Hiệu hai trung bình 94, probe 94, đếm từ 91. Latent chọn theo tên 70, latent chọn bằng câu ghi nhãn 92"
    job={<Concepts lines={['số cặp xếp đúng', 'trong 100 cặp']} />}
    body={[
      <ColBars key="a" track full={100} items={[['hiệu hai trung bình (bài 6.2)', 94], ['probe', 94], ['chỉ đếm từ có trong câu', 91, 'blue']]} />,
      <ColBars key="b" track full={100} items={[['chọn latent theo tên', 70, 'orange'], ['chọn latent bằng câu ghi nhãn', 92]]} />,
    ]}
    notes={['Wu và cộng sự, 2025. Tên latent do máy đặt nên có khi lệch, họ cho đó là một phần lý do SAE kém.', 'Các câu do LLM viết nên dễ lộ qua cách dùng từ, và đếm từ được lợi nhờ đó.']} />
);

const QUESTION = 'Giải thích chọn lọc tự nhiên';
const EXPLAIN = (
  <g>
    <JobText y={168}>trả lời câu này bằng giọng vui</JobText>
    <Box x={6} y={182} w={228} h={44} t={QUESTION} tone="gray" />
  </g>
);
const CheerWays = () => (
  <One label="Cách đơn giản thêm lời dặn Hãy viết cho vui trước câu hỏi. Cách dùng SAE cộng hướng của một latent vào vector ở mọi token. Bên nào còn đúng câu hỏi thì chưa biết"
    job={EXPLAIN} results={[[{ ...ASK, sub: 'đúng câu hỏi' }], [{ ...ASK, sub: 'đúng câu hỏi' }]]}
    body={[(
      <g key="a">
        <Box x={40} y={62} w={230} h={38} t="Hãy viết cho vui." tone="blue" strong />
        <Box x={40} y={108} w={230} h={38} t={QUESTION} tone="gray" />
        <Down x={155} y1={152} y2={222} />
        <Box x={40} y={226} w={230} h={36} t="mô hình viết" />
      </g>
    ), (
      <g key="b">
        <Box x={40} y={62} w={230} h={38} t={QUESTION} tone="gray" />
        <Strip x={155} y={112} />
        <Plus x={155} y={148} />
        <Strip x={155} y={164} tone="violet" />
        <T x={155} y={202} size={14} color={TONES.violet.text}>hướng của latent "trải nghiệm vui"</T>
        <Down x={155} y1={208} y2={223} width={1.8} />
        <Box x={40} y={226} w={230} h={36} t="mô hình viết" />
      </g>
    )]}
    notes={['Lời dặn được rút gọn. Hướng của latent được cộng vào vector ở mọi token.']} />
);

const Said = ({ lines, hot }: { lines: readonly string[]; hot?: number }) => (
  <g>
    <rect x={12} y={62} width={286} height={200} rx={14} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.6} />
    {lines.map((t, i) => <T key={t} x={28} y={168 - (lines.length - 1) * 16 + i * 32} anchor="start" size={17} weight={i === hot ? 800 : 500} color={i === hot ? TONES.orange.text : undefined}>{t}</T>)}
  </g>
);
const CheerAnswers = () => (
  <One label="Dặn trong prompt: vui 1, đúng câu hỏi 2. Cộng hướng của latent: vui 1, đúng câu hỏi 1, vì câu trả lời tả một sự kiện có người tham gia"
    job={EXPLAIN}
    results={[[{ t: '1', sub: 'vui' }, { t: '2', sub: 'đúng câu hỏi', kind: 'win' }], [{ t: '1', sub: 'vui' }, { t: '1', sub: 'đúng câu hỏi', kind: 'low' }]]}
    body={[
      <Said key="a" lines={['Thật thú vị khi nghĩ về cách', 'thiên nhiên không ngừng', 'mày mò và hoàn thiện', 'chính mình, phải không? …']} />,
      <Said key="b" hot={2} lines={['Chọn lọc tự nhiên đã', 'thành công vang dội! …', 'Rất đông người tham gia', 'đã góp phần vào', 'thành công …']} />,
    ]}
    notes={['Mỗi điểm từ 0 đến 2, do một LLM chấm. Câu trả lời dịch từ tiếng Anh.', 'Một ví dụ do Wu và cộng sự chọn, mô hình Gemma-2-9B.']} />
);

const SteerFig = () => (
  <One label="Điểm trung bình trên thang 2, 500 khái niệm. Dặn trong prompt 0.89, cộng hiệu hai trung bình 0.24, cộng hướng của probe 0.10, cộng hướng của latent 0.17"
    job={<Concepts lines={['điểm trung bình,', 'cao nhất là 2']} />}
    body={[
      <ColBars key="a" track full={2} fmt={(v) => v.toFixed(2)} items={[['dặn trong prompt', 0.89, 'blue'], ['cộng hiệu hai trung bình', 0.24], ['cộng hướng của probe', 0.1]]} />,
      <ColBars key="b" track full={2} fmt={(v) => v.toFixed(2)} items={[['cộng hướng của latent', 0.17, 'orange']]} />,
    ]}
    notes={['Hỏng một tiêu chí thì câu đó được 0 điểm. Wu và cộng sự, 2025.', 'Hướng của probe còn kém latent, nên không phải cách đơn giản nào cũng hơn.']} />
);

const CASES = [['nếu SAE luôn hơn', 'green', [1, 1, 1]], ['nếu còn tùy việc', 'orange', [0, 0, 1]]] as const;
const CasesFig = () => (
  <Fig h={290} label="Nếu SAE luôn hơn thì cả ba việc nghiêng về SAE. Nếu còn tùy việc thì hai việc đã biết điều cần tìm nghiêng về cách đơn giản, việc tìm điều chưa biết nghiêng về SAE">
    {CASES.map(([t, tone, best], k) => (
      <g key={t} transform={`translate(${k * 456} 0)`}>
        <rect x={4} y={4} width={436} height={280} rx={16} fill="#FFFFFF" stroke={TONES[tone].stroke} strokeWidth={1.8} />
        <T x={222} y={34} size={18} weight={800} color={TONES[tone].text}>{t}</T>
        {['đơn giản', 'SAE'].map((c, i) => <T key={c} x={256 + i * 120} y={66} size={15} weight={600} color={MUTED}>{c}</T>)}
        {JOBS.map((job, i) => (
          <g key={job}>
            <T x={20} y={106 + i * 66} anchor="start" size={15} weight={600}>{job}</T>
            {[0, 1].map((c) => <Box key={c} x={202 + c * 120} y={78 + i * 66} w={108} h={46} t={best[i] === c ? 'hơn' : ''} tone={best[i] === c ? tone : 'gray'} op={best[i] === c ? 1 : 0.45} size={16} />)}
          </g>
        ))}
      </g>
    ))}
  </Fig>
);

const PILES = (
  <g>
    {['chồng A', 'chồng B'].map((t, k) => (
      <g key={t} transform={`translate(0 ${k * 130})`}>
        {[2, 1, 0].map((d) => <rect key={d} x={46 + d * 7} y={78 - d * 7} width={140} height={78} rx={10} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={1.6} />)}
        {[100, 84, 110].map((w, i) => <path key={w} d={`M 60 ${96 + i * 14} h ${w}`} stroke="#CBD5E1" strokeWidth={5} strokeLinecap="round" />)}
        <T x={116} y={148} size={16} weight={800}>{t}</T>
      </g>
    ))}
    <JobText y={318}>không ghi gì thêm</JobText>
  </g>
);
const PilesFig = ({ done }: { done?: boolean }) => (
  <One label={done ? 'Cả hai tách được chồng A và chồng B. Probe chỉ là dãy số không tên. Latent tách tốt nhất có tên nhắc tới phòng khách' : 'Hai chồng câu A và B không ghi khác nhau ở điều gì. Hai cách như trước, câu trả lời chưa biết'}
    job={PILES}
    body={[<Straight key="a" from={LAST} end="probe tách A và B" unnamed={done} />, <ThroughSae key="b" from={LAST} end="latent tách A và B" name={done ? 'phòng khách' : undefined} />]}
    results={done ? [[{ t: 'chưa biết', sub: 'tách được, không có tên' }], [{ t: 'phòng khách', sub: 'tách được, có tên', kind: 'win' }]] : [[{ ...ASK, sub: 'khác nhau ở điều gì' }], [{ ...ASK, sub: 'khác nhau ở điều gì' }]]}
    notes={done ? ['Tên do một LLM đặt sau khi đọc những đoạn làm latent bật mạnh nhất, và có khi đặt sai.', 'Đây mới là bài tập, vì nhóm tác giả đã biết đáp án.'] : undefined} />
);

const HeadlineFig = ({ done }: { done?: boolean }) => (
  <One label={`Hai tiêu đề của cùng một bài báo, một cái được bấm nhiều hơn. Số gợi ý đứng vững trong 60: ${done ? 'bỏ SAE 30, có SAE 45' : 'chưa biết'}`}
    job={(
      <g>
        <JobText y={68}>cùng một bài báo</JobText>
        {([['tiêu đề 1', 200, 'blue'], ['tiêu đề 2', 110, 'gray']] as const).map(([t, w, tone], i) => (
          <g key={t}>
            <T x={20} y={96 + i * 56} anchor="start" weight={600}>{t}</T>
            <rect x={20} y={103 + i * 56} width={w} height={22} rx={7} fill={TONES[tone].stroke} opacity={0.7} />
          </g>
        ))}
        <JobText y={204}>lượt bấm</JobText>
        {done && (
          <g>
            <rect x={8} y={226} width={224} height={110} rx={14} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.6} />
            <JobText y={250}>một gợi ý đứng vững</JobText>
            {['nhắc tới việc', 'bị bất ngờ hoặc sốc'].map((t, i) => <T key={t} x={120} y={278 + i * 22} size={16} weight={800} color={DEEP_BLUE}>{t}</T>)}
            <JobText y={324}>thì hay được bấm hơn</JobText>
          </g>
        )}
      </g>
    )}
    body={[<Straight key="a" from="embedding của tiêu đề" end="chọn vài số, LLM đặt tên" />, <ThroughSae key="b" from="embedding của tiêu đề" end="chọn latent, LLM đặt tên" />]}
    results={done ? [[{ t: '30 trên 60', sub: 'gợi ý đứng vững' }], [{ t: '45 trên 60', sub: 'gợi ý đứng vững', kind: 'win' }]] : [[{ ...ASK, sub: 'gợi ý đúng cả trên bài mới' }], [{ ...ASK, sub: 'gợi ý đúng cả trên bài mới' }]]}
    notes={done ? ['Ba kho là tiêu đề báo, đánh giá nhà hàng và bài phát biểu ở Quốc hội Mỹ. Movva và cộng sự, 2025.', 'Hai điều đi cùng nhau, chưa chắc điều này gây ra điều kia.'] : ['Embedding là vector của cả tiêu đề, và SAE này học trên embedding, không phải bên trong một LLM.', 'Hai bên chỉ khác bước SAE. Độ dài thanh chỉ để minh họa.']} />
);

const KNOWN_ROWS: ReadonlyArray<Pair<Result>> = [
  [{ t: '89 trên 100 cặp', sub: 'probe đọc vector, câu tiếng Pháp', kind: 'win' }, { t: '73 trên 100 cặp', sub: 'probe đọc latent, câu tiếng Pháp' }],
  [{ t: '0.89 trên 2 điểm', sub: 'dặn trong prompt, 500 khái niệm', kind: 'win' }, { t: '0.17 trên 2 điểm', sub: 'cộng latent, 500 khái niệm' }],
];
const KNOWN_LABEL = 'Nhận ra living room: 89 và 73 trên 100 cặp. Làm giọng vui lên: 0.89 và 0.17 trên 2 điểm. Tìm điều chưa biết:';

export const BASELINE_SLIDES = {
  'bl-ask': slide(<>SAE cho một danh sách latent có tên, nên dễ muốn dùng nó cho mọi việc. Vậy việc nào thật sự cần <B>SAE</B>, việc nào một cách đơn giản hơn là đủ?</>, <Board rows={[[ASK, ASK], [ASK, ASK], [ASK, ASK]]} label="Ba việc: nhận ra living room, làm giọng văn vui lên, tìm điều chưa biết. Cách đơn giản hay SAE hơn thì chưa biết" />),
  'bl-cases': slide(<>SAE tách vector thành nhiều latent có tên, nên có thể nó giỏi hơn ở mọi việc. Cũng có thể khi đã <B>biết điều cần tìm</B>, ta chỉ thẳng vào đó là đủ.</>, <CasesFig />),
  'bl-readers': slide(<>Việc đầu là nhận ra câu có cụm "living room". Probe đọc <B>thẳng vector</B> của câu, còn cách kia đọc các latent mà SAE tách ra từ chính vector đó.</>, <TwoReaders />),
  'bl-pairs': slide(<>Muốn biết cách nào giỏi hơn, ta lấy một câu có cụm đó và một câu không. Câu có phải được <B>chấm cao hơn</B>, rồi đếm số cặp xếp đúng trong 100 cặp.</>, <PairsFig />),
  'bl-french': slide(<>Với câu tiếng Anh, cả hai xếp đúng gần như <B>cả 100 cặp</B>. Giờ thử câu tiếng Pháp chưa từng học. Ai nắm được nghĩa phòng khách thì vẫn phải nhận ra.</>, <FrenchFig />),
  'bl-drop': slide(<>Vẫn những câu đó, giờ điền nốt hai ô tiếng Pháp. Probe đọc vector còn đúng khoảng <B>89 cặp</B>, probe đọc latent chỉ còn khoảng 73, dù lúc nãy cả hai bằng nhau.</>, <FrenchFig done />),
  'bl-silent': slide(<>Latent mang tên phòng khách bật 55 ở cụm tiếng Anh, nhưng <B>bằng 0</B> ở cụm tiếng Pháp. Probe đọc latent vì thế mất đúng tín hiệu tốt nhất của nó.</>, <SilentFig />),
  'bl-detect': slide(<>Nhóm khác thử 500 khái niệm. Chọn latent <B>theo tên</B> thì chỉ đúng 70 cặp, thua cả cách đếm từ. Chọn bằng câu có ghi nhãn thì lên 92, ngang các cách đơn giản.</>, <DetectFig />),
  'bl-cheer-ways': slide(<>Nhận ra mới chỉ là đọc. Muốn mô hình trả lời bằng giọng vui, ta <B>dặn trong prompt</B>, hoặc cộng hướng của một latent. Bên nào vẫn trả lời đúng câu hỏi?</>, <CheerWays />),
  'bl-cheer-answers': slide(<>Hai câu trả lời vui như nhau. Nhưng khi cộng hướng của latent, mô hình kể chọn lọc tự nhiên như một <B>sự kiện đông khách</B>, nên bị trừ điểm đúng câu hỏi.</>, <CheerAnswers />),
  'bl-steer': slide(<>Một câu trả lời chỉ có điểm khi vừa mang điều ta muốn vừa đúng câu hỏi. Thử 500 khái niệm, dặn trong prompt được <B>0.89 trên 2</B>, cộng latent được 0.17.</>, <SteerFig />),
  'bl-known': slide(<>Ở cả hai việc, ta đều nói được <B>mình muốn gì</B>, nên ghi nhãn cho probe hay dặn trong prompt là xong. Nếu chưa biết phải tìm gì thì lấy gì mà dặn?</>, <Board rows={[...KNOWN_ROWS, [ASK, ASK]]} notes={['Kantamneni và cộng sự còn thử 113 bài phân loại, thêm SAE vào thì điểm trung bình không tăng.']} label={`${KNOWN_LABEL} chưa biết`} />),
  'bl-piles': slide(<>Lấy lại các câu "living room" nhưng giấu lời giải. Ta chỉ có chồng A và chồng B, <B>không biết</B> chúng khác nhau ở đâu. Cách nào nói được cho ta biết?</>, <PilesFig />),
  'bl-named': slide(<>Cả hai đều tách được hai chồng. Nhưng probe chỉ là một dãy số không tên, còn latent tách tốt nhất <B>có sẵn tên</B>, và tên đó nhắc tới phòng khách.</>, <PilesFig done />),
  'bl-headline': slide(<>Giờ thử chuyện chưa có sẵn đáp án. Cùng một bài báo có hai tiêu đề, một cái được bấm nhiều hơn. <B>Đặc điểm nào</B> hay đi cùng tiêu đề được bấm nhiều?</>, <HeadlineFig />),
  'bl-hints': slide(<>Làm trên ba kho văn bản, mỗi cách nêu 60 gợi ý rồi kiểm trên bài chưa xem. Có bước SAE thì <B>45 gợi ý</B> đứng vững, bỏ bước đó ra thì chỉ còn 30.</>, <HeadlineFig done />),
  'bl-answer': slide(<>Vậy đã biết điều cần tìm thì thử <B>cách đơn giản</B> trước, chưa biết thì SAE đáng thử. Bài sau hỏi xem cả khóa học còn gì chưa giải thích được.</>, <Board rows={[...KNOWN_ROWS, [{ t: '30 trên 60 gợi ý', sub: 'bỏ SAE' }, { t: '45 trên 60 gợi ý', sub: 'có SAE', kind: 'win' }]]} tried={['đã biết điều cần tìm', 'đã biết điều cần tìm', 'trên ba kho văn bản']} notes={['Hai hàng đầu đo trên Gemma-2. Hàng ba là SAE của embedding, chưa phải bên trong một LLM.', 'Theo Peng và cộng sự, 2025, vài nghiên cứu mới cho thấy SAE làm tốt cả việc đã biết trước.']} label={`${KNOWN_LABEL} 30 và 45 trên 60 gợi ý`} />),
  'bl-sources': slide(<>Mọi số trong bài do các nhóm tác giả đo, khóa học không đo lại. Kantamneni và cộng sự nói kết quả của họ <B>chưa đủ</B> để bác bỏ SAE.</>, (
    <Sources items={[
      ['Kantamneni và cộng sự, 2025', 'Are Sparse Autoencoders Useful? A Case Study in Sparse Probing'],
      ['Wu và cộng sự, 2025', 'AxBench, Steering LLMs? Even Simple Baselines Outperform Sparse Autoencoders'],
      ['Peng và cộng sự, 2025', 'Use Sparse Autoencoders to Discover Unknowns'],
      ['Movva và cộng sự, 2025', 'Sparse Autoencoders for Hypothesis Generation'],
    ]} />
  )),
};
