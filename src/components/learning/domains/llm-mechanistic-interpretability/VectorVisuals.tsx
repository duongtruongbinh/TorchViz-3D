// Chapter 1, vectors: what a neuron's reading vector measures and why one vector can hold several facts (1.6), then the residual stream, where every block adds its part (1.7).
import { Arrow, B, Box, DEEP_BLUE, Down, Fig, MUTED, Plus, slide, Sources, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { Hot, ILLUSTRATIVE, Known, Note, num, Plane, Ray, SENTENCE, SentenceRow, sentenceParts, TableNote, tokenX } from './shared';
import { addX, MAP_H, STREAM_Y, StreamMap } from './StreamMap';

// ── 1.6 Đọc thông tin trong một vector ──

type P2 = readonly [number, number];
const dot = (a: P2, b: P2) => a[0] * b[0] + a[1] * b[1];
const pair = (v: P2) => `(${v.map((a) => num(a, a % 1 ? 1 : 0)).join(', ')})`;
const LAYER_10 = 'Đo trên GPT-2 small, lớp 10, prompt "My friend Oliver Window" và chữ cuối';

/** One neuron, two last words, two answers. The question of the lesson. */
const AskFig = () => (
  <Fig h={250} label="Cùng neuron 2287. Chữ cuối là went thì đọc ra 3.72 và bật, chữ cuối là ate thì đọc ra trừ 1.45 và tắt">
    {([['went', '3.72', 'bật', 'orange', 0], ['ate', '−1.45', 'tắt', 'gray', 1]] as const).map(([w, v, state, tone, i]) => {
      const row = sentenceParts([...SENTENCE.slice(0, 4), w]);
      const y = 34 + i * 122;
      return (
        <g key={w}>
          <g transform="translate(-296 0)"><row.SentenceRow y={y} tones={{ 4: tone }} /></g>
          <Arrow pts={[[312, y + 17], [366, y + 17], [366, 112 + i * 26], [398, 112 + i * 26]]} width={2.4} />
          <Arrow pts={[[574, 112 + i * 26], [616, 112 + i * 26], [616, y + 17], [660, y + 17]]} width={2.4} />
          <Box x={666} y={y - 6} w={104} h={46} t={v} tone={tone} size={20} strong />
          <T x={786} y={y + 23} size={17} weight={800} anchor="start" color={TONES[tone].text}>{state}</T>
        </g>
      );
    })}
    <Box x={404} y={88} w={166} h={74} t="neuron 2287" sub="cùng vector để đọc" tone="amber" size={17} strong />
    <Note y={242}>{LAYER_10}</Note>
  </Fig>
);

// The plane every small example of the lesson is drawn on. It never moves.
const [O, U]: readonly [P2, number] = [[230, 184], 60];
const at = (v: P2): P2 => [O[0] + v[0] * U, O[1] - v[1] * U];
/** What the neuron reads with in the small example, an arrow of length 1. */
const READER: P2 = [0.6, 0.8];
const SMALL = {
  went: { v: [3, 1], label: [3.15, 1.0], anchor: 'start' },
  ate: { v: [-2, -1], label: [-2.12, -1.0], anchor: 'end' },
  table: { v: [-2, 1.5], label: [-2.0, 1.75], anchor: 'middle' },
} as const satisfies Record<string, { v: P2; label: P2; anchor: 'start' | 'middle' | 'end' }>;
type Word = keyof typeof SMALL;

/** How far `v` gets along `d`: the dashed line meets the direction at a right angle, the thick line is the distance. */
const Reach = ({ v, d, tone }: { v: P2; d: P2; tone: ToneName }) => {
  const [a, f] = [at(v), at([dot(v, d) * d[0], dot(v, d) * d[1]])];
  return (
    <g>
      <path d={`M ${a[0]} ${a[1]} L ${f[0]} ${f[1]}`} stroke="#64748B" strokeWidth={1.8} strokeDasharray="5 5" />
      <path d={`M ${O[0]} ${O[1]} L ${f[0]} ${f[1]}`} stroke={TONES[tone].stroke} strokeWidth={10} strokeLinecap="round" opacity={0.6} />
    </g>
  );
};
/** The line a reader measures along, and its arrow. */
const Reader = ({ d, tone, from, to }: { d: P2; tone: ToneName; from: number; to: number }) => {
  const [a, b] = [at([d[0] * from, d[1] * from]), at([d[0] * to, d[1] * to])];
  return (
    <g>
      <path d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} stroke={TONES[tone].stroke} strokeWidth={1.8} strokeDasharray="3 6" />
      <Ray o={O} v={d} u={U} tone={tone} width={4.4} />
    </g>
  );
};

/** The plane with some words, the reader once it is known, and the word the page works on. The right side does the sum. */
const PlaneFig = ({ words, on, reader, children, label, note = ILLUSTRATIVE }: { words: readonly Word[]; on?: Word; reader?: boolean; label: string; note?: string; children?: React.ReactNode }) => (
  <Fig h={334} label={label}>
    {on && <Reach v={SMALL[on].v} d={READER} tone="amber" />}
    <Plane o={O} u={U} xs={[-2.7, 3.5]} ys={[-1.9, 2.4]} />
    {reader && <Reader d={READER} tone="amber" from={-2.3} to={2.9} />}
    {reader && <T x={at([1.86, 2.3])[0]} y={at([1.86, 2.3])[1]} size={15} anchor="start" color={TONES.amber.text}>vector để đọc</T>}
    {words.map((w) => (
      <g key={w} opacity={on && w !== on ? 0.4 : 1}>
        <Ray o={O} v={SMALL[w].v} u={U} tone={w === on ? 'blue' : 'gray'} />
        <T x={at(SMALL[w].label)[0]} y={at(SMALL[w].label)[1] + 5} size={16} weight={w === on ? 800 : undefined} anchor={SMALL[w].anchor} color={w === on ? DEEP_BLUE : undefined}>{`"${w}"`}</T>
      </g>
    ))}
    {children}
    <Note y={327}>{note}</Note>
  </Fig>
);
/** Product of one word with the reader, written out, and what it says. */
const Sum = ({ w, says, tone }: { w: Word; says: string; tone: ToneName }) => {
  const { v } = SMALL[w];
  const b = (a: number) => (a < 0 ? `(${num(a, a % 1 ? 1 : 0)})` : num(a, a % 1 ? 1 : 0));
  return (
    <g>
      <T x={540} y={74} size={17} anchor="start">{`"${w}" · vector để đọc`}</T>
      <T x={540} y={112} size={17} anchor="start">{`= ${pair(v)} · ${pair(READER)}`}</T>
      <T x={540} y={150} size={17} anchor="start">{`= ${b(v[0])}×0.6 + ${b(v[1])}×0.8`}</T>
      <T x={540} y={194} size={17} anchor="start">=</T>
      <Box x={562} y={168} w={84} h={42} t={num(dot(v, READER), 1).replace('−0.0', '0.0')} tone={tone} size={20} strong />
      <T x={540} y={246} size={17} anchor="start" weight={800} color={TONES[tone].text}>{says}</T>
    </g>
  );
};

const RouteFig = () => (
  <Fig h={250} label="Bước 1, thử với vector hai số, vẽ được trên mặt phẳng. Bước 2, quay lại vector 768 số của went và ate">
    {([[10, '1. Thử với vector hai số', 'vẽ được lên giấy', ['3', '1'], ['0.6', '0.8']], [470, '2. Quay lại vector thật', '768 số, không vẽ được', ['−0.36', '−0.27', '…'], ['0.00', '−0.36', '…']]] as const).map(([x, t, sub, a, b], i) => (
      <g key={t}>
        <rect x={x} y={8} width={420} height={228} rx={18} fill={i ? '#FFFFFF' : TONES.blue.fill} stroke={i ? '#CBD5E1' : DEEP_BLUE} strokeWidth={i ? 1.8 : 2.4} />
        <T x={x + 24} y={42} size={18} weight={800} anchor="start">{t}</T>
        <T x={x + 24} y={66} size={15} weight={500} anchor="start" color={MUTED}>{sub}</T>
        <T x={x + 150} y={110} size={15} anchor="end">"went"</T>
        <Vec x={x + 164} y={86} v={a} pitch={i ? 60 : 56} />
        <T x={x + 150} y={162} size={15} anchor="end" color={TONES.amber.text}>vector để đọc</T>
        <Vec x={x + 164} y={138} v={b} tone="amber" pitch={i ? 60 : 56} />
        <T x={x + 24} y={216} size={16} weight={800} anchor="start" color={DEEP_BLUE}>{i ? 'vì sao 3.72 và −1.45 ??' : 'dương, âm là gì trên hình ??'}</T>
      </g>
    ))}
    <Arrow pts={[[434, 122], [466, 122]]} width={3} />
  </Fig>
);

/** Number each neuron reads, before GELU: 2287 first, 653 second. Measured. */
const READS = {
  went: [3.72, 0.86], go: [2.79, -0.49], walked: [2.52, 0.75], walk: [1.27, -1.1],
  ate: [-1.45, 0.8], eat: [-1.42, -0.54], slept: [-0.98, 0.84], sleep: [-1.45, -0.86], table: [-0.74, -1.47],
} as const satisfies Record<string, P2>;

/** Real words on the line that neuron 2287 reads along. */
const LineFig = () => {
  const px = (v: number) => 340 + v * 118;
  const y = 134;
  return (
    <Fig h={268} label="Vị trí thật của các chữ trên hướng của neuron 2287. went 3.72, walked 2.52 ở bên dương. ate −1.45, slept −0.98, table −0.74 ở bên âm">
      <rect x={px(0)} y={52} width={px(4.2) - px(0)} height={128} rx={14} fill={TONES.orange.fill} opacity={0.6} />
      <T x={px(2.1)} y={40} size={16} weight={800} color={TONES.orange.text}>neuron bật</T>
      <T x={px(-1.2)} y={40} size={16} color={MUTED}>neuron tắt</T>
      <Arrow pts={[[px(-2.4), y], [px(4.4), y]]} color={TONES.amber.stroke} width={5} />
      <path d={`M ${px(0)} ${y - 14} v 28`} stroke="#475569" strokeWidth={2.4} />
      <T x={px(0) - 10} y={y + 28} size={15} color={MUTED}>0</T>
      {([['went', 1], ['walked', 1], ['ate', 1], ['slept', 0], ['table', 1]] as const).map(([w, up]) => {
        const [v] = READS[w];
        return (
          <g key={w}>
            <circle cx={px(v)} cy={y} r={8} fill={v > 0 ? TONES.orange.stroke : '#64748B'} stroke="#FFFFFF" strokeWidth={2} />
            <T x={px(v)} y={up ? y - 40 : y + 32} size={16.5} weight={800} color={v > 0 ? TONES.orange.text : undefined}>{w}</T>
            <T x={px(v)} y={up ? y - 20 : y + 52} size={15} color={MUTED}>{num(v, 2)}</T>
          </g>
        );
      })}
      <T x={px(4.2)} y={206} size={15.5} anchor="end" color={TONES.amber.text}>hướng của neuron 2287</T>
      <Note y={238}>{LAYER_10}</Note>
      <Note y={260}>Số đọc ra bằng quãng đường nhân với 3.93, độ dài của vector để đọc, rồi trừ hằng số 0.13</Note>
    </Fig>
  );
};

/** The vector of a word read by two neurons. */
const TwoReadersFig = () => (
  <Fig h={312} label="Neuron 2287 đọc went ra 3.72 và go ra 2.79, đều bật. Neuron 653 đọc went ra 0.86, bật, và đọc go ra −0.49, tắt">
    {([[430, 'neuron 2287', 'đọc "di chuyển"', 'amber'], [690, 'neuron 653', 'đọc "quá khứ"', 'violet']] as const).map(([x, t, sub, tone]) => <Box key={t} x={x - 100} y={6} w={200} h={62} t={t} sub={sub} tone={tone} size={17} strong />)}
    {(['went', 'go'] as const).map((w, i) => {
      const y = 96 + i * 102;
      return (
        <g key={w}>
          <rect x={70} y={y - 10} width={750} height={90} rx={16} fill="none" stroke="#CBD5E1" strokeWidth={1.6} />
          <Box x={134} y={y} w={104} h={48} t={w} tone="gray" size={18} />
          <T x={186} y={y + 68} size={14.5} weight={500} color={MUTED}>một vector, 768 số</T>
          {READS[w].map((v, k) => {
            const [x, tone] = [[430, 690][k], v > 0 ? (['amber', 'violet'] as const)[k] : 'gray'] as const;
            return (
              <g key={x}>
                <Box x={x - 52} y={y} w={104} h={48} t={num(v, 2)} tone={tone} size={20} />
                <T x={x} y={y + 68} size={15} weight={800} color={TONES[tone].text}>{v > 0 ? 'bật' : 'tắt'}</T>
              </g>
            );
          })}
        </g>
      );
    })}
    <Note y={304}>Đo trên GPT-2 small, lớp 10. Thử 20 cặp động từ, neuron 653 tách đúng 18 cặp</Note>
  </Fig>
);

/** "go" is movement but not past. What the past reader makes of it depends on the angle between the two readers. */
const AngleFig = ({ deg, out, says, tone, note, label, real }: { deg: number; out: string; says: string; tone: ToneName; note: string; label: string; real?: boolean }) => {
  const a = (deg * Math.PI) / 180;
  const d: P2 = [Math.cos(a), Math.sin(a)];
  const arc = [0.62, 0.62 * d[0], 0.62 * d[1]];
  const tip = at([d[0] * 2.8, d[1] * 2.75]);
  return (
    <Fig h={334} label={label}>
      {!real && <Reach v={[3, 0]} d={d} tone="violet" />}
      <Arrow pts={[at([-2.7, 0]), at([3.6, 0])]} width={1.6} />
      <Reader d={[1, 0]} tone="amber" from={-2.6} to={3.4} />
      <Reader d={d} tone="violet" from={-1.6} to={2.4} />
      <path d={`M ${at([arc[0], 0]).join(' ')} A ${arc[0] * U} ${arc[0] * U} 0 0 0 ${at([arc[1], arc[2]]).join(' ')}`} fill="none" stroke={DEEP_BLUE} strokeWidth={2.4} />
      <T x={at([0.95 * Math.cos(a / 2), 0])[0] + 14} y={at([0, 0.95 * Math.sin(a / 2)])[1] + 2} size={16} weight={800} anchor="start" color={DEEP_BLUE}>{`${deg}°`}</T>
      <circle cx={at([3, 0])[0]} cy={O[1]} r={8} fill={DEEP_BLUE} />
      <T x={at([3, 0])[0] + 6} y={O[1] - 14} size={17} weight={800} anchor="start" color={DEEP_BLUE}>"go"</T>
      <T x={at([3.5, 0])[0]} y={O[1] + 30} size={15} anchor="end" color={TONES.amber.text}>hướng "di chuyển"</T>
      <T x={tip[0] + 12} y={tip[1] + 6} size={15} anchor="start" color={TONES.violet.text}>hướng "quá khứ"</T>
      <T x={560} y={92} size={16} anchor="start">Neuron "quá khứ" đọc "go"</T>
      <Box x={560} y={108} w={110} h={48} t={out} tone={tone} size={21} strong />
      <T x={560} y={196} size={17} anchor="start" weight={800} color={TONES[tone].text}>{says}</T>
      <Note y={327}>{note}</Note>
    </Fig>
  );
};

/** Nine real words placed by what the two neurons read from them. */
const MapFig = () => {
  const [px, py] = [(v: number) => 400 + v * 104, (v: number) => 162 - v * 92];
  const side: Partial<Record<keyof typeof READS, readonly [number, number, 'start' | 'middle' | 'end']>> = { ate: [-12, 5, 'end'], slept: [12, 5, 'start'] };
  return (
    <Fig h={352} label="Chín chữ thật đặt theo hai neuron. Bên phải là di chuyển, phía trên là quá khứ. went, walked ở góc phải trên, go, walk ở góc phải dưới, ate, slept ở góc trái trên, eat, sleep, table ở góc trái dưới">
      {([[px(2.2), 30, 'di chuyển, quá khứ'], [px(2.2), 308, 'di chuyển, không quá khứ'], [px(-2.1), 30, 'không di chuyển, quá khứ'], [px(-2.1), 308, 'không có cả hai']] as const).map(([x, y, t]) => <T key={t} x={x} y={y} size={14.5} weight={500} color={MUTED}>{t}</T>)}
      <Arrow pts={[[px(-3.6), py(0)], [px(4.5), py(0)]]} color={TONES.amber.stroke} width={3.4} />
      <Arrow pts={[[px(0), py(-1.62)], [px(0), py(1.7)]]} color={TONES.violet.stroke} width={3.4} />
      <T x={px(4.5)} y={py(0) + 24} size={15} anchor="end" color={TONES.amber.text}>neuron 2287</T>
      <T x={px(0) + 12} y={py(1.6) + 2} size={15} anchor="start" color={TONES.violet.text}>neuron 653</T>
      {(Object.keys(READS) as (keyof typeof READS)[]).map((w) => {
        const [x, y] = [px(READS[w][0]), py(READS[w][1])];
        const lit = w === 'went';
        const [dx, dy, anchor] = side[w] ?? [12, 5, 'start'];
        return (
          <g key={w}>
            <circle cx={x} cy={y} r={lit ? 9 : 7} fill={lit ? DEEP_BLUE : '#64748B'} />
            <T x={x + dx} y={y + dy} size={lit ? 18 : 16} weight={lit ? 800 : undefined} anchor={anchor} color={lit ? DEEP_BLUE : undefined}>{w}</T>
          </g>
        );
      })}
      <Note y={344}>{LAYER_10}. Vị trí là số đọc ra của hai neuron</Note>
    </Fig>
  );
};

const VECTOR_SLIDES = {
  'dr-ask': slide(<>Ở bài 1.5, neuron 2287 bật với "went" và tắt với "ate", dù vector để đọc không đổi. Vậy vector của "went" <B>có gì</B> mà "ate" không có?</>, <AskFig />),
  'dr-plan': slide(<>Vector 768 số thì không vẽ ra được. Ta thử trước với <B>vector hai số</B> để thấy số dương và số âm là gì trên hình, rồi quay lại số thật.</>, <RouteFig />),
  'dr-point': slide(<>Vector hai số vẽ được thành <B>một mũi tên</B>. Số đầu là bước ngang, số sau là bước dọc. "went" là (3, 1), còn "ate" là (−2, −1).</>, (
    <PlaneFig words={['went', 'ate']} label="went là mũi tên tới điểm (3, 1), ate là mũi tên tới điểm (−2, −1)">
      <T x={540} y={112} size={17} anchor="start">"went" = (3, 1)</T>
      <T x={540} y={138} size={15} weight={500} anchor="start" color={MUTED}>3 bước sang phải, 1 bước lên</T>
      <T x={540} y={186} size={17} anchor="start">"ate" = (−2, −1)</T>
      <T x={540} y={212} size={15} weight={500} anchor="start" color={MUTED}>2 bước sang trái, 1 bước xuống</T>
    </PlaneFig>
  )),
  'dr-reader': slide(<>Vector để đọc của neuron cũng là hai số, nên cũng là một mũi tên. Mũi tên này chỉ ra <B>hướng</B> mà neuron quan tâm.</>, (
    <PlaneFig words={['went', 'ate']} reader label="Thêm vector để đọc (0.6, 0.8) vào hình, là một mũi tên dài 1 chỉ lên phía trên bên phải">
      <T x={540} y={132} size={17} anchor="start" color={TONES.amber.text}>vector để đọc = (0.6, 0.8)</T>
      <T x={540} y={164} size={15} weight={500} anchor="start" color={MUTED}>đường chấm kéo dài hướng này về hai phía</T>
    </PlaneFig>
  )),
  'dr-went': slide(<>Tích vô hướng của "went" với vector để đọc là 2.6. Trên hình, đó là quãng đường "went" <B>đi được theo hướng của neuron</B>, đoạn tô đậm.</>, (
    <PlaneFig words={['went', 'ate']} reader on="went" label="went nhân vector để đọc ra 2.6, bằng quãng đường went đi theo hướng của neuron" note={`Đường đứt vuông góc với hướng của neuron. ${ILLUSTRATIVE}`}><Sum w="went" says="đi cùng phía, neuron bật" tone="orange" /></PlaneFig>
  )),
  'dr-ate': slide(<>Với "ate" thì được −2.0. Chữ này <B>đi về phía ngược lại</B> so với hướng của neuron, nên kết quả là số âm và neuron tắt.</>, (
    <PlaneFig words={['went', 'ate']} reader on="ate" label="ate nhân vector để đọc ra −2.0, đi ngược hướng của neuron" note={`Đường đứt vuông góc với hướng của neuron. ${ILLUSTRATIVE}`}><Sum w="ate" says="đi ngược phía, neuron tắt" tone="gray" /></PlaneFig>
  )),
  'dr-zero': slide(<>Còn một trường hợp ở giữa. "table" đi khá xa nhưng <B>vuông góc</B> với hướng của neuron, nên theo hướng này nó đi được 0 bước.</>, (
    <PlaneFig words={['went', 'ate', 'table']} reader on="table" label="table là (−2, 1.5), vuông góc với vector để đọc, nhân ra 0" note={`Hai mũi tên tạo thành góc 90 độ. ${ILLUSTRATIVE}`}><Sum w="table" says="vuông góc, neuron không thấy gì" tone="gray" /></PlaneFig>
  )),
  'dr-line': slide(<>Số thật cũng vậy. "went" và "walked" đi xa theo hướng của neuron 2287, "ate" thì ngược lại. Thứ "went" có mà "ate" không có là <B>sự di chuyển</B>.</>, <LineFig />),
  'dr-two': slide(<>Nhưng "went" còn là một chữ ở <B>thì quá khứ</B>. Neuron 653 đọc điều này từ chính vector đó. Hai thông tin nằm chung, sao không lẫn vào nhau?</>, <TwoReadersFig />),
  'dr-apart': slide(<>Trường hợp tốt nhất, hai hướng <B>vuông góc</B>. "go" đi xa theo hướng "di chuyển" nhưng không đi bước nào theo hướng "quá khứ", nên không bị đọc nhầm.</>, (
    <AngleFig deg={90} out="0.0" says="không đọc nhầm" tone="green" note={ILLUSTRATIVE} label="Hai hướng vuông góc 90 độ. go đi 3 bước theo hướng di chuyển, 0 bước theo hướng quá khứ" />
  )),
  'dr-mixed': slide(<>Trường hợp xấu nhất, hai hướng <B>gần trùng nhau</B>. Cứ đi xa theo hướng "di chuyển" là cũng đi xa theo hướng "quá khứ", nên "go" bị đọc nhầm.</>, (
    <AngleFig deg={30} out="2.6" says={'đọc nhầm "go" là quá khứ'} tone="red" note={ILLUSTRATIVE} label="Hai hướng chỉ lệch nhau 30 độ. go đi 3 bước theo hướng di chuyển và 2.6 bước theo hướng quá khứ" />
  )),
  'dr-angle': slide(<>Đo hai vector để đọc của neuron 2287 và 653 thì góc giữa chúng là <B>88.6 độ</B>. Đây là trường hợp tốt, và "go" thật không bị đọc nhầm.</>, (
    <AngleFig deg={88.6} real out="−0.49" says="tắt, không đọc nhầm" tone="green" note={'Đo trên GPT-2 small, lớp 10. Hình chỉ đúng về góc, vì vector thật có 768 số'} label="Hai hướng thật tạo thành góc 88.6 độ. Neuron 653 đọc go ra −0.49, tắt" />
  )),
  'dr-map': slide(<>Đặt các chữ thật theo hai neuron này thì chúng chia về bốn góc. Vector của "went" chứa <B>cả hai thông tin</B>, mỗi neuron đọc một.</>, <MapFig />),
  'dr-same': slide(<>Attention head ở các bài trước cũng đo như vậy. Phép nhân nào cũng hỏi một vector <B>đi bao xa theo một hướng</B>, chỉ khác là hướng của ai.</>, (
    <Table size={16} head={['Theo hướng của', 'đo vector nào', 'được', 'để làm gì']} rows={[
      ['vector để đọc của neuron 2287', 'vector của "went"', <Hot key="a">3.72</Hot>, 'bật hay tắt (bài 1.5)'],
      ['query của "Oliver"', 'key của "Window"', <Hot key="b">5.74</Hot>, 'nhìn chữ nào (bài 1.2)'],
      ['hàng "Window" của bảng unembedding', 'phần head 7.10 viết ra', <Hot key="c">1.02</Hot>, 'thêm điểm cho "Window" (bài 1.3)'],
    ]} />
  )),
  'dr-known': slide(<>Một vector chứa nhiều thông tin, mỗi thông tin nằm theo <B>một hướng</B>. Nhưng khối nào cũng ghi thêm vào vector đó, vậy thông tin cũ có bị mất không?</>, (
    <Known rows={[
      ['Tích vô hướng cho biết vector đi bao xa theo một hướng', 'Head 4.11 ghi vào "Window" ở lớp 4, tới lớp 7 còn đọc được không (bài 1.7)'],
      ['Hai hướng gần vuông góc thì đọc riêng được', 'Số thông tin nhiều hơn 768 thì xếp hướng thế nào (chương Superposition)'],
      ['Neuron 2287 đọc "di chuyển", neuron 653 đọc "quá khứ"', 'Muốn tìm hướng của một thông tin bất kỳ thì làm sao (chương Probing và Steering)'],
    ]} />
  )),
};

// ── 1.7 Residual stream là kênh chung ──

/** The map of lesson 1.2 with the stretch that carries what layer 4 added until layer 7 reads it. */
const StillThereFig = () => {
  const [from, to] = [addX(4), addX(7) - 17];
  return (
    <Fig h={MAP_H + 52} label="Trên residual stream của chữ Window, phần lớp 4 cộng vào vẫn còn trên đường qua lớp 5, lớp 6 tới lúc lớp 7 đọc">
      <rect x={from} y={STREAM_Y - 11} width={to - from} height={22} fill={TONES.sky.stroke} opacity={0.5} />
      <StreamMap only={[4, 7]} word="Window" />
      <path d={`M ${from} ${MAP_H + 2} v 10 H ${to} v -10`} fill="none" stroke={DEEP_BLUE} strokeWidth={2} />
      <T x={(from + to) / 2} y={MAP_H + 34} size={16} weight={800} color={DEEP_BLUE}>phần lớp 4 cộng vào vẫn còn đây</T>
    </Fig>
  );
};

const ReadWriteFig = () => (
  <Fig h={250} label="Vector 2, trừ 1, 0, 1 cộng phần của Attention ra 3, 0, 3, trừ 1, cộng tiếp phần của MLP ra 2, 2, 4, 0">
    {([[10, ['2', '−1', '0', '1']], [338, ['3', '0', '3', '−1']], [666, ['2', '2', '4', '0']]] as const).map(([x, v]) => (
      <Vec key={x} x={x} y={166} v={v} tone="gray" pitch={54} />
    ))}
    {([[236, 'Attention', 'green', ['1', '1', '3', '−2']], [564, 'MLP', 'orange', ['−1', '2', '1', '1']]] as const).map(([x, t, tone, v]) => (
      <g key={t}>
        <Arrow pts={[[x - 82, 162], [x - 82, 34], [x - 60, 34]]} width={2} />
        <Box x={x - 56} y={10} w={168} h={48} t={t} tone={tone} size={16} />
        <Down x={x + 48} y1={61} y2={80} width={2} />
        <Vec x={x - 62} y={84} v={v} tone={tone} pitch={54} />
        <Arrow pts={[[x + 48, 134], [x + 48, 177]]} color={TONES[tone].stroke} width={2.6} />
        <Plus x={x + 48} y={190} />
      </g>
    ))}
    {[[232, 270], [298, 336], [560, 598], [626, 664]].map(([a, b], i) => <Arrow key={a} pts={[[a, 190], [b, 190]]} color="#94A3B8" width={3} head={i % 2 === 1} />)}
    <Note y={242}>{ILLUSTRATIVE}</Note>
  </Fig>
);

/** The vector of the last "Oliver" read at three points of layer 0. First two and last of its 768 numbers, measured on GPT-2 small. */
const TAPS = [[270, 'sau Embedding', ['−0.05', '−0.07', '…', '−0.11']], [490, 'sau Attention', ['−0.10', '0.53', '…', '−0.21']], [710, 'sau MLP', ['−0.05', '1.55', '…', '−0.14']]] as const;

const ActivationFig = () => (
  <Fig h={366} label="Vector của chữ Oliver đi dọc residual stream. Lấy ra sau Embedding, sau Attention hay sau MLP của lớp 0 đều được 768 số">
    <rect x={318} y={4} width={344} height={82} rx="16" fill="none" stroke="#CBD5E1" strokeWidth="1.8" strokeDasharray="6 5" />
    <T x={490} y={42} size={15} weight={800} color={MUTED}>Lớp 0</T>
    <Box x={4} y={98} w={76} h={40} t="Oliver" />
    <Arrow pts={[[82, 118], [102, 118]]} width={2} />
    <Box x={104} y={94} w={104} h={48} t="Embedding" tone="pink" size={14.5} />
    <Arrow pts={[[210, 118], [790, 118]]} color="#94A3B8" width={6} />
    <T x={800} y={123} anchor="start" size={15} weight={600} color={MUTED}>11 lớp nữa</T>
    <T x={732} y={100} size={15} weight={600}>residual stream</T>
    {([[330, 'Attention', 'green'], [550, 'MLP', 'orange']] as const).map(([x, t, tone]) => (
      <g key={t}>
        <Box x={x} y={14} w={100} h={46} t={t} tone={tone} size={14.5} />
        <Arrow pts={[[x + 22, 113], [x + 22, 64]]} width={2} />
        <Arrow pts={[[x + 78, 62], [x + 78, 105]]} color={TONES[tone].stroke} width={2.6} />
        <Plus x={x + 78} y={118} />
      </g>
    ))}
    {TAPS.map(([x, t, v]) => (
      <g key={t}>
        <circle cx={x} cy={118} r={6} fill="#475569" />
        <Down x={x} y1={126} y2={154} width={2} dash="4 4" />
        <Vec x={x - 38} y={158} v={v} dir="col" pitch={36} />
        <T x={x} y={332} size={15.5}>{t}</T>
      </g>
    ))}
    <path d="M 760 162 H 772 V 306 H 760" fill="none" stroke={DEEP_BLUE} strokeWidth={2} />
    <T x={786} y={240} anchor="start" size={18} weight={800} color={DEEP_BLUE}>768 số</T>
    <Note y={360}>Số đo trên GPT-2 small, ở token "Oliver" cuối câu "Oliver Window"</Note>
  </Fig>
);

/** One residual stream per token, drawn as horizontal lanes. `y` of each lane is LANES[i][1]. */
const LANES = [['Oliver', 40], ['Window', 114], ['Oliver', 188]] as const;
const Lanes = () => LANES.map(([t, y], i) => (
  <g key={i}>
    <Box x={16} y={y - 18} w={88} h={36} t={t} tone={i === 2 ? 'gray' : 'plain'} />
    <Arrow pts={[[108, y], [884, y]]} color="#94A3B8" width={5} />
  </g>
));

type Entry = { who: string; add?: readonly number[]; tone: ToneName };

/** The vector of "Window" as a running total. Each slide of the group shows one more entry and what a later block reads. */
const Ledger = ({ entries, wrong }: { entries: readonly Entry[]; wrong?: boolean }) => {
  const totals = entries.map((_, k) => [0, 1, 0].map((v, i) => v + entries.slice(0, k + 1).reduce((s, e) => s + (e.add?.[i] ?? 0), 0)));
  const h = 40 + entries.length * 56;
  const last = totals[totals.length - 1];
  return (
    <Fig h={h + 110} label={`Vector của Window lần lượt là ${totals.map((t) => `(${t.join(', ')})`).join(', rồi ')}. Đo theo hướng (1, 0, 0) ra ${last[0]}`}>
      <T x={358} y={22} size={14.5} weight={500} color={MUTED}>cộng thêm</T>
      <T x={624} y={22} size={14.5} weight={500} color={MUTED}>vector của "Window" sau đó</T>
      {entries.map((e, i) => (
        <g key={e.who} opacity={i === entries.length - 1 ? 1 : 0.6}>
          <T x={236} y={63 + i * 56} size={16} anchor="end" color={TONES[e.tone].text}>{e.who}</T>
          {e.add && <Vec x={260} y={36 + i * 56} v={e.add.map((v) => num(v))} tone={e.tone} pitch={62} />}
          <Arrow pts={[[e.add ? 462 : 252, 57 + i * 56], [518, 57 + i * 56]]} width={2} />
          <Vec x={526} y={36 + i * 56} v={totals[i].map((v) => num(v))} pitch={62} />
        </g>
      ))}
      <path d={`M 60 ${h} H 840`} stroke="#94A3B8" strokeWidth={1.8} />
      <T x={236} y={h + 34} size={16} anchor="end">Đo theo hướng (1, 0, 0)</T>
      <T x={526} y={h + 34} size={16} anchor="middle">{`${last.map((v, i) => `${v < 0 ? `(${num(v)})` : v}×${i ? 0 : 1}`).join(' + ')} =`}</T>
      <Box x={740} y={h + 8} w={80} h={42} t={num(last[0])} tone={wrong ? 'red' : 'blue'} size={19} />
      <Note y={h + 78}>Ở bài này ba số là "đứng sau Oliver", "đây là Window", chuyện khác</Note>
      <Note y={h + 102}>{ILLUSTRATIVE}</Note>
    </Fig>
  );
};

const START: Entry = { who: 'Lúc đầu', tone: 'plain' };
const HEAD_NOTE: Entry = { who: 'Head ở lớp 4 ghi', add: [2, 0, 0], tone: 'green' };
const OTHER: Entry = { who: 'Khối ở lớp 5 ghi', add: [0, 0, 3], tone: 'violet' };
const MIXED: Entry = { who: 'Khối ở lớp 5 ghi', add: [1, 0, 3], tone: 'violet' };
const ERASE: Entry = { who: 'Khối ở lớp 6 ghi', add: [-2, 0, 0], tone: 'teal' };

/** Head 4.11 writes on the lane of "Window", three layers later head 7.10 reads it. */
const FarFig = () => {
  const x = (l: number) => 180 + (l - 3) * 150;
  const [oliver, window, last] = [LANES[0][1], LANES[1][1], LANES[2][1]];
  return (
    <Fig h={246} label="Ở lớp 4, head 4.11 ghi vào đường của Window. Tới lớp 7, head 7.10 đọc đường đó. Chưa biết phần đã ghi còn lại không">
      <Lanes />
      <path d={`M ${x(4)} ${window} H ${x(7)}`} stroke={DEEP_BLUE} strokeWidth={8} strokeDasharray="12 7" />
      <T x={(x(4) + x(7)) / 2} y={window - 16} size={16} weight={800} color={DEEP_BLUE}>còn không ??</T>
      <Arrow pts={[[x(4), oliver + 3], [x(4), window - 7]]} color={TONES.green.stroke} width={4} />
      <T x={x(4) + 14} y={74} anchor="start" size={16} weight={800} color={TONES.green.text}>head 4.11 ghi</T>
      <Arrow pts={[[x(7), window + 5], [x(7), last - 5]]} color={TONES.green.stroke} width={4} />
      <T x={x(7) - 14} y={158} anchor="end" size={16} weight={800} color={TONES.green.text}>head 7.10 đọc</T>
      {[4, 5, 6, 7].map((l) => <T key={l} x={x(l)} y={232} size={15} weight={600} color={MUTED}>{`Lớp ${l}`}</T>)}
    </Fig>
  );
};

/**
 * What the vector of the second "Window" measures along the direction head 4.11 wrote, from layer 4 to layer 7.
 * The two cases are made up, `done` was measured on GPT-2 small.
 */
const TRACKS = {
  plan: { adds: ['??', '??', '??'], end: '??', says: null, tone: 'blue', note: 'Trước lớp 4, chữ nào cũng có sẵn một mức, từ 15 tới 34, trừ chữ đầu prompt. Đo trên GPT-2 small' },
  best: { adds: ['0', '0', '0'], end: '42.4', says: 'vẫn đủ 42.4, phần đã ghi còn nguyên', tone: 'green', note: 'Ba số cộng thêm và số cuối chỉ để minh họa' },
  worst: { adds: ['0', '−4.0', '−4.2'], end: '34.2', says: 'về lại 34.2, phần đã ghi bị xóa', tone: 'red', note: 'Ba số cộng thêm và số cuối chỉ để minh họa' },
  done: { adds: ['−6.7', '+9.7', '+6.6'], end: '52.0', says: null, tone: 'blue', note: 'Đo trên GPT-2 small, ở chữ "Window" lần hai' },
} as const;
const TrackFig = ({ which }: { which: keyof typeof TRACKS }) => {
  const { adds, end, says, tone, note } = TRACKS[which];
  const y = 168;
  const cell = (x: number, v: string, name: string, lit?: boolean) => {
    const ask = v === '??';
    return (
      <g key={name}>
        <path d={`M ${x} ${y} V ${y + 28}`} stroke="#94A3B8" strokeWidth={1.8} strokeDasharray="4 4" />
        <circle cx={x} cy={y} r={5.5} fill="#475569" />
        <rect x={x - 44} y={y + 30} width={88} height={44} rx={12} fill={ask ? '#FFFFFF' : lit ? TONES[tone].fill : TONES.gray.fill} stroke={ask ? DEEP_BLUE : lit ? TONES[tone].stroke : 'none'} strokeWidth={2} strokeDasharray={ask ? '5 4' : undefined} />
        <T x={x} y={y + 59} size={19} weight={800} color={ask ? DEEP_BLUE : lit ? TONES[tone].text : TONES.gray.text}>{v}</T>
        <T x={x} y={y + 94} size={14} color={MUTED}>{name}</T>
      </g>
    );
  };
  return (
    <Fig h={says ? 356 : 300} label={`Số đo theo hướng head 4.11 ghi là 34.2 trước lớp 4, head 4.11 thêm 8.2 thành 42.4, các khối sau thêm ${adds.join(', ')}, trước lớp 7 là ${end}`}>
      <SentenceRow y={2} tones={{ 10: 'gray' }} fade />
      <Arrow pts={[[tokenX(10), 38], [tokenX(10), 48], [24, 48], [24, y - 22]]} width={2} />
      <Arrow pts={[[80, y], [884, y]]} color="#94A3B8" width={5} />
      <Box x={2} y={y - 20} w={80} h={40} rx={11} t="Window" tone="gray" />
      {([[232, 'head 4.11', '+8.2', 'green', 118], [458, 'còn lại của lớp 4', adds[0], 'gray', 142], [598, 'lớp 5', adds[1], 'gray', 92], [714, 'lớp 6', adds[2], 'gray', 92]] as const).map(([x, t, v, k, w]) => (
        <g key={t}>
          <Box x={x - w / 2} y={62} w={w} h={40} t={t} tone={k} size={14.5} />
          <Arrow pts={[[x, 104], [x, y - 15]]} color={k === 'green' ? TONES.green.stroke : '#94A3B8'} width={2.6} />
          <Plus x={x} y={y} />
          <T x={x + 12} y={134} size={16} anchor="start" weight={800} color={v === '??' ? DEEP_BLUE : TONES[k].text}>{v}</T>
        </g>
      ))}
      {cell(142, '34.2', 'trước lớp 4')}
      {cell(340, '42.4', 'sau head 4.11')}
      {cell(818, end, 'trước lớp 7', true)}
      {says && <Box x={230} y={284} w={440} h={42} t={says} tone={tone} size={16} strong />}
      <Note y={says ? 348 : 292}>{note}</Note>
    </Fig>
  );
};

/** The same measurement before layer 7 for the words of the prompt. The first word, 1646.5, is left out. */
const ALONG = [38.6, 36.1, 43.8, 34.4, 29.5, 36.3, 31.3, 25.4, 36.2, 52.0, 34.5, 29.2, 30.2, 25.6, 36.6] as const;
const PromptAlongFig = () => (
  <Fig h={262} label="Số đo theo hướng head 4.11 ghi ở từng chữ trước lớp 7. Hai chữ Window cao nhất, 43.8 và 52.0">
    {ALONG.map((v, k) => {
      const [i, h] = [k + 1, v * 3];
      const lit = SENTENCE[i] === 'Window';
      return (
        <g key={i}>
          <rect x={tokenX(i) - 14} y={186 - h} width={28} height={h} rx={5} fill={lit ? DEEP_BLUE : '#CBD5E1'} />
          <T x={tokenX(i)} y={178 - h} size={lit ? 16 : 13.5} weight={lit ? 800 : 500} color={lit ? DEEP_BLUE : MUTED}>{num(v, 1)}</T>
        </g>
      );
    })}
    <SentenceRow y={192} tones={{ 0: 'gray', 3: 'blue', 10: 'blue' }} />
    <Note y={254}>Đo trên GPT-2 small. Chữ đầu prompt luôn có số đo bất thường, ở đây là 1646, nên không vẽ</Note>
  </Fig>
);

const STREAM_SLIDES = {
  'rs-question': slide(<>Ở lớp 4, head 4.11 nhìn chữ đứng ngay trước rồi ghi vào vector của "Window". Tới lớp 7, sau nhiều khối khác cùng ghi vào đó, phần này <B>còn không</B>?</>, <FarFig />),
  'rc-read-write': slide(<>Mỗi khối đọc vector hiện tại, tính ra một phần mới rồi <B>cộng</B> vào vector đó. Đây chính là residual connection trong Transformer. Vector cũ không bị thay, nó chỉ được cộng thêm.</>, <ReadWriteFig />),
  'rs-still': slide(<>Mỗi khối chỉ cộng thêm 768 số vào residual stream chứ không thay vector cũ. Vì vậy phần lớp 4 ghi <B>vẫn nằm trong tổng</B> khi lớp 7 đọc.</>, (
    <div>
      <StillThereFig />
      <TableNote>Transformer gọi cách cộng này là residual connection. Khối nào cũng ghi đúng 768 số thì mới cộng được</TableNote>
    </div>
  )),
  'fc-activation': slide(<>Lấy activation ở điểm nào trên residual stream ta cũng được một vector <B>768 số</B>, nhưng mỗi điểm là một phiên bản khác. Vì vậy phải nói rõ lấy ở đâu.</>, <ActivationFig />),
  'rs-plan': slide(<>Nằm trong tổng chưa chắc còn đọc được. Ta đo vector của "Window" theo <B>đúng hướng head 4.11 đã ghi</B>, ngay sau khi ghi rồi trước lớp 7.</>, <TrackFig which="plan" />),
  'rs-best': slide(<>Trường hợp tốt nhất, các khối ở giữa <B>không đụng tới</B> hướng này. Số đo giữ nguyên 42.4, và lớp 7 đọc được đúng thứ lớp 4 đã ghi.</>, <TrackFig which="best" />),
  'rs-worst': slide(<>Trường hợp xấu nhất, có khối <B>ghi ngược lại</B>. Số đo về đúng mức trước khi ghi, và lớp 7 không còn gì của head 4.11 để đọc.</>, <TrackFig which="worst" />),
  'rs-write': slide(<>Vì sao có thể xảy ra cả hai? Thử với ba số. Một head ở lớp 4 cộng (2, 0, 0) vào vector của "Window", đo theo hướng (1, 0, 0) thì <B>đọc được 2</B>.</>, <Ledger entries={[START, HEAD_NOTE]} />),
  'rs-other': slide(<>Khối ở lớp 5 ghi thêm chuyện khác vào cùng vector đó. Phần này vuông góc với hướng (1, 0, 0), nên đo lại <B>vẫn ra 2</B>.</>, <Ledger entries={[START, HEAD_NOTE, OTHER]} />),
  'rs-mixed': slide(<>Nếu phần ghi thêm không vuông góc thì số đo <B>bị lệch</B>, từ 2 thành 3. Mô hình phải học cách ghi sao cho ít làm lệch thông tin của nhau.</>, <Ledger entries={[START, HEAD_NOTE, MIXED]} wrong />),
  'rs-erase': slide(<>Chỉ có phép cộng nhưng vẫn xóa được thông tin. Khối ở lớp 6 <B>cộng (−2, 0, 0)</B> thì số đo về 0.</>, <Ledger entries={[START, HEAD_NOTE, OTHER, ERASE]} />),
  'rs-track': slide(<>Đo thật thì số đo <B>không về mức cũ</B>. Phần còn lại của lớp 4 kéo xuống 6.7, nhưng lớp 5 và lớp 6 lại ghi thêm cùng hướng, nên trước lớp 7 nó là 52.0.</>, <TrackFig which="done" />),
  'rs-prompt': slide(<>Đo cả prompt theo hướng này, hai chữ "Window" cao nhất, và đó cũng là hai chữ <B>đứng ngay sau "Oliver"</B>. Thông tin này đọc lại được ở lớp 7.</>, <PromptAlongFig />),
  'rs-known': slide(<>Residual stream là <B>kênh chung</B>. Khối trước ghi, khối sau đọc. Cuối kênh là output, nơi phần ghi của mọi khối cộng lại thành câu trả lời.</>, (
    <Known rows={[
      ['Phần head 4.11 ghi vẫn đọc được trước lớp 7', 'Còn đó không có nghĩa là được dùng. Head 7.10 có dùng phần này không (chương 3 và 4)'],
      ['Mọi khối đều cộng vào cùng một vector', 'Trong các khối đó, khối nào góp nhiều nhất cho "Window" (bài 1.8)'],
    ]} />
  )),
  'rc-sources': slide(<>Ví dụ ba số do khóa học đặt ra, số đo ở head 4.11 do khóa học tự đo. Cách nhìn residual stream như một kênh chung lấy từ nguồn đầu tiên.</>, <Sources items={[
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits. Bài này gọi residual stream là kênh liên lạc'],
    ['He và cộng sự, 2015', 'Deep Residual Learning for Image Recognition, bài giới thiệu residual connection'],
  ]} />),
};

export const VECTOR_AND_STREAM_SLIDES = { ...VECTOR_SLIDES, ...STREAM_SLIDES };
