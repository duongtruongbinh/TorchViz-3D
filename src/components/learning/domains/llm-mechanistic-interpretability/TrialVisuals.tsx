// Lesson 8.4: one small experiment from question to unknown. Do the 36 heads of layers 9 to 11 read "Window" themselves, or only pass on what earlier heads brought?
// Anchor: the 16 tokens, one cell per token just before layer 9, the 36 heads, and a scale from the "Bridge" prompt (0) to the "Window" prompt (1).
// Numbers: labs 4.2, 4.5 and 2.5 on GPT-2 small. The four pairs of names were measured for this lesson with the same hooks as lab 4.5.
import { Arrow, B, Box, DEEP_BLUE, Fig, MUTED, slide, Sources, T, Table, TONES, type ToneName } from '../deep-learning/transformer/kit';
import { Hot, Note, SENTENCE, SentenceRow, tokenX } from './shared';

const [FIRST, SECOND, LAST] = [3, 10, 15];
const [firstX, secondX, lastX] = [tokenX(FIRST), tokenX(SECOND), tokenX(LAST)];
const BRIDGE = { [FIRST]: 'Bridge', [SECOND]: 'Bridge' };
const [GREEN, ORANGE] = [TONES.green.stroke, TONES.orange.stroke];

const STEPS = ['câu hỏi', 'cặp prompt', 'con số', 'chỗ sửa', 'dự đoán', 'kết quả', 'kiểm lại', 'chưa biết'];
/** The recipe on top of every figure: the current step is lit, the finished ones stay blue. */
const Steps = ({ at }: { at: number }) => (
  <g>{STEPS.map((t, i) => <Box key={t} x={14 + i * 110} y={2} w={102} h={28} rx={14} t={t} size={14} tone={i === at ? 'blue' : i < at ? 'sky' : 'plain'} strong={i === at} op={i > at ? 0.55 : 1} />)}</g>
);

const px = (v: number) => 120 + v * 540;
type Dot = readonly [value: number, label: string, tone: ToneName];
/** Scale from 0 to 1. `cases` shades what each answer predicts. */
const Scale = ({ y = 100, dots = [], cases, fadeRelay }: { y?: number; dots?: readonly Dot[]; cases?: boolean; fadeRelay?: boolean }) => (
  <g>
    {cases && (
      <g>
        <rect x={px(-0.07)} y={y - 15} width={px(0.07) - px(-0.07)} height={30} rx={15} fill={TONES.orange.fill} stroke={ORANGE} strokeWidth={1.8} opacity={fadeRelay ? 0.35 : 1} />
        <rect x={px(0.13)} y={y - 15} width={px(1) - px(0.13)} height={30} rx={15} fill={TONES.green.fill} stroke={GREEN} strokeWidth={1.8} />
        <T x={px(0.07)} y={y - 26} anchor="end" size={15} weight={800} color={TONES.orange.text} op={fadeRelay ? 0.4 : 1}>chỉ chuyển tiếp</T>
        {!dots.length && <T x={px(0.56)} y={y - 26} size={15} weight={800} color={TONES.green.text}>có tự đọc</T>}
      </g>
    )}
    <path d={`M ${px(0)} ${y} H ${px(1)} M ${px(0)} ${y - 7} v 14 M ${px(1)} ${y - 7} v 14`} stroke="#94A3B8" strokeWidth={2.4} />
    <T x={px(0)} y={y + 34} size={14} weight={600} color={MUTED}>0, như câu "Bridge"</T>
    <T x={px(1)} y={y + 34} size={14} weight={600} color={MUTED}>1, như câu "Window"</T>
    {dots.map(([v, t, tone]) => (
      <g key={t}>
        <circle cx={px(v)} cy={y} r={9} fill={tone === 'blue' ? DEEP_BLUE : TONES[tone].stroke} />
        <T x={px(v)} y={y - 24} size={15.5} weight={800} color={TONES[tone].text}>{t}</T>
      </g>
    ))}
  </g>
);

const cellW = (i: number) => (SENTENCE[i].length > 4 ? 48 : SENTENCE[i].length > 2 ? 38 : 20);
type CellLook = { t?: string; tone: ToneName; dash?: boolean; strong?: boolean };
type Way = 'maybe' | 'yes' | 'look' | 'faint';
const WAY: Record<Way, { color: string; width: number; dash?: string; op?: number }> = {
  maybe: { color: ORANGE, width: 3, dash: '7 6' },
  yes: { color: DEEP_BLUE, width: 3.6 },
  look: { color: GREEN, width: 3.6 },
  faint: { color: '#94A3B8', width: 2.2, op: 0.4 },
};

/** Anchor. `read` is the way from both "Window" cells to the 36 heads, `relay` the way from the last "Oliver". */
function Trial({ bridge, cells = {}, read = 'maybe', relay = 'faint', late = '36 head cuối', bypass }: {
  bridge?: boolean; cells?: Readonly<Record<number, CellLook>>; read?: Way; relay?: Way; late?: string; bypass?: boolean;
}) {
  const names = bridge ? 'orange' : 'blue';
  return (
    <g>
      <Arrow pts={[[firstX, 256], [firstX, 172], [776, 172]]} {...WAY[read]} />
      <Arrow pts={[[secondX, 256], [secondX, 194], [776, 194]]} {...WAY[read]} />
      <Arrow pts={[[lastX, 256], [lastX, 210]]} {...WAY[relay]} />
      <Arrow pts={[[lastX, 154], [lastX, 124]]} {...(bypass ? WAY.maybe : { width: 2.2 })} />
      {bypass && <Arrow pts={[[lastX - 18, 256], [lastX - 18, 232], [744, 232], [744, 100], [776, 100]]} {...WAY.maybe} />}
      <Box x={780} y={158} w={118} h={50} t={late} sub="lớp 9 đến 11" tone={late === '??' ? 'orange' : 'gray'} dash={late === '??'} size={15.5} />
      <Box x={780} y={78} w={118} h={44} t="câu trả lời" size={15.5} />
      <T x={30} y={250} anchor="start" size={14} color={MUTED}>trước lớp 9</T>
      {SENTENCE.map((_, i) => <Box key={i} x={tokenX(i) - cellW(i) / 2} y={260} w={cellW(i)} h={30} rx={8} size={15} {...(cells[i] ?? { tone: 'gray' })} />)}
      <SentenceRow y={304} tones={{ [FIRST]: names, [SECOND]: names, [LAST]: 'blue' }} swap={bridge ? BRIDGE : undefined} />
    </g>
  );
}

const ASK: CellLook = { t: '??', tone: 'orange', dash: true };
const FOUND = { [FIRST]: { t: '0.43', tone: 'blue', strong: true }, [SECOND]: { t: '0.18', tone: 'blue', strong: true } } satisfies Record<number, CellLook>;

const AskFig = () => (
  <Fig h={346} label='Chép 36 head cuối được 0.69. Chưa biết chúng đọc hai chữ "Window" hay chuyển tiếp từ "Oliver" cuối'>
    <Steps at={0} />
    <Scale dots={[[0.69, 'chép 36 head, 0.69', 'blue']]} />
    <Trial read="maybe" relay="maybe" late="??" />
    <T x={408} y={162} size={15} weight={800} color={TONES.orange.text}>tự đọc</T>
    <T x={lastX - 12} y={240} anchor="end" size={15} weight={800} color={TONES.orange.text}>chuyển tiếp</T>
  </Fig>
);

const PANELS = [
  { x: 14, t: 'Nếu chỉ chuyển tiếp', tone: 'orange', direct: false, end: 'đổi hai ô "Window" thì không sao' },
  { x: 464, t: 'Nếu tự đọc', tone: 'green', direct: true, end: 'đổi hai ô "Window" thì câu trả lời đổi' },
] as const;
const TracesFig = () => (
  <Fig h={334} label='Nếu chỉ chuyển tiếp, đổi hai ô "Window" trước lớp 9 không sao. Nếu tự đọc, câu trả lời đổi theo'>
    <Steps at={0} />
    {PANELS.map(({ x, t, tone, direct, end }) => {
      const strong = { color: TONES[tone].stroke, width: 3.6 };
      const weak = { width: 2.2, op: 0.35 };
      return (
        <g key={t} transform={`translate(${x} 0)`}>
          <rect y={48} width={422} height={282} rx={16} fill="#FFFFFF" stroke={TONES[tone].stroke} strokeWidth={1.8} />
          <T x={20} y={78} anchor="start" size={17} weight={800} color={TONES[tone].text}>{t}</T>
          <Box x={278} y={98} w={124} h={46} t="36 head cuối" size={15.5} tone="gray" />
          {[62, 192].map((cx, i) => <Arrow key={cx} pts={[[cx, 194], [cx, 112 + i * 18], [275, 112 + i * 18]]} {...(direct ? strong : weak)} />)}
          <Arrow pts={[[340, 194], [340, 147]]} {...(direct ? weak : strong)} />
          {[62, 192, 340].map((cx, i) => <Box key={cx} x={cx - 26} y={198} w={52} h={28} rx={8} tone={i < 2 ? tone : 'gray'} />)}
          {['Window', 'Window', 'Oliver'].map((w, i) => <Box key={i} x={[26, 156, 306][i]} y={236} w={i < 2 ? 72 : 68} h={34} rx={10} t={w} size={14.5} tone="blue" />)}
          <T x={127} y={258} color={MUTED}>…</T><T x={267} y={258} color={MUTED}>…</T>
          <T x={211} y={306} size={16} weight={800} color={TONES[tone].text}>{end}</T>
        </g>
      );
    })}
  </Fig>
);

const PairFig = () => (
  <Fig h={246} label='Hai prompt cùng 16 token, chỉ khác "Window" và "Bridge" ở hai chỗ'>
    <Steps at={1} />
    <T x={30} y={76} anchor="start" size={16} weight={800} color={DEEP_BLUE}>câu "Window"</T>
    <SentenceRow y={88} tones={{ [FIRST]: 'blue', [SECOND]: 'blue' }} />
    {[firstX, secondX].map((x) => <path key={x} d={`M ${x} 126 V 182`} stroke="#94A3B8" strokeWidth={2.2} strokeDasharray="5 5" />)}
    <T x={30} y={174} anchor="start" size={16} weight={800} color={TONES.orange.text}>câu "Bridge"</T>
    <SentenceRow y={186} tones={{ [FIRST]: 'orange', [SECOND]: 'orange' }} swap={BRIDGE} />
  </Fig>
);

const RulerFig = () => (
  <Fig h={206} label='Mức khôi phục: 0 là câu "Bridge" với hiệu logit −13.51, 1 là câu "Window" với hiệu logit 7.18, quãng đường 20.69'>
    <Steps at={2} />
    <g transform="translate(60 0)">
      <Scale y={112} />
      <T x={px(0)} y={88} size={17} weight={800} color={TONES.orange.text}>−13.51</T>
      <T x={px(1)} y={88} size={17} weight={800} color={DEEP_BLUE}>7.18</T>
      <T x={px(0.5)} y={98} size={15} color={MUTED}>quãng đường 20.69</T>
    </g>
    <Note y={190}>Hai số ở hai đầu là hiệu logit, lấy logit của "Window" trừ logit của "Bridge"</Note>
  </Fig>
);

const CopyFig = () => (
  <Fig h={384} label='GPT-2 đọc câu "Bridge". Ngay trước lớp 9, vector của "Window" thứ nhất được chép từ câu kia vào đúng ô đó'>
    <Steps at={3} />
    <Scale />
    <Trial bridge cells={{ [FIRST]: { t: 'chép', tone: 'green', strong: true } }} read="faint" />
    <Box x={14} y={176} w={158} h={50} t='vector "Window"' sub="từ câu kia" tone="green" size={15} />
    <Arrow pts={[[172, 201], [firstX - 14, 201], [firstX - 14, 257]]} color={GREEN} width={3.6} />
    <Note y={362}>Từ ô này, cái họ muốn tới "Oliver" cuối thì phải qua head ở lớp 9 đến 11,</Note>
    <Note y={381}>vì chỉ attention chuyển được thông tin giữa các token</Note>
  </Fig>
);

const ClueFig = () => (
  <Fig h={368} label='Head 10.0 dành tổng cộng 0.77 chú ý cho hai chữ "Window"'>
    <Steps at={4} />
    <Scale />
    <Trial read="look" />
    <T x={480} y={162} size={16} weight={800} color={TONES.green.text}>head 10.0 nhìn hai chữ này, tổng 0.77</T>
    <Note y={362}>Đo trên câu "Window". 10.0 là head số 0 của lớp 10</Note>
  </Fig>
);

const GuessFig = () => (
  <Fig h={368} label="Chép từng ô Window. Nếu chỉ chuyển tiếp thì gần 0, nếu có tự đọc thì hơn hẳn 0">
    <Steps at={4} />
    <Scale cases />
    <Trial bridge cells={{ [FIRST]: ASK, [SECOND]: ASK }} />
    <Note y={362}>Mỗi lần chỉ chép một ô. Rơi vào khe giữa hai vùng thì chưa kết luận được</Note>
  </Fig>
);

const FoundFig = () => (
  <Fig h={368} label='Chép "Window" thứ nhất được 0.43, thứ hai được 0.18, đều hơn hẳn 0'>
    <Steps at={5} />
    <Scale cases fadeRelay dots={[[0.18, 'thứ hai 0.18', 'blue'], [0.43, 'thứ nhất 0.43', 'blue']]} />
    <Trial bridge cells={FOUND} read="yes" />
    <Note y={362}>Mỗi lần chỉ chép một ô. Hai số này nằm ở hàng "trước lớp 9" của bảng 192 ô trong lab 4.5</Note>
  </Fig>
);

const others = Object.fromEntries(SENTENCE.map((_, i) => [i, { tone: 'amber' } as CellLook]).filter(([i]) => ![FIRST, SECOND, LAST].includes(i as number)));
const OthersFig = () => (
  <Fig h={390} label="Chép từng ô trong 13 token khác, cao nhất được 0.00. Hai ô Window được 0.43 và 0.18">
    <Steps at={6} />
    <Scale dots={[[0, '0.00', 'amber'], [0.43, '0.43', 'blue'], [0.18, '0.18', 'blue']]} />
    <Trial bridge cells={{ ...others, ...FOUND }} read="faint" />
    <T x={408} y={244} size={15} weight={800} color={TONES.amber.text}>13 ô vàng, cao nhất 0.00</T>
    <Note y={362}>Ba token đầu giống hệt ở hai câu nên đương nhiên được 0</Note>
    <Note y={383}>Ô "Oliver" cuối thì khác, nó được 0.20, và trang 11 sẽ nói tới</Note>
  </Fig>
);

/** Both names at once just before layer 9, for four pairs of names. */
const NAMES = [['Window', 'Bridge', 0.72], ['Lake', 'Cloud', 0.67], ['Stone', 'River', 0.67], ['Garden', 'Castle', 0.77]] as const;
const NamesFig = () => (
  <Fig h={300} label={`Mức khôi phục khi chép cả hai chữ họ. ${NAMES.map(([a, b, v]) => `Chép ${a} vào câu ${b}: ${v}`).join('. ')}`}>
    <Steps at={6} />
    {NAMES.map(([a, b, v], i) => {
      const y = 56 + i * 50;
      return (
        <g key={a}>
          <T x={296} y={y + 22} anchor="end" size={16}>chép "{a}" vào câu "{b}"</T>
          <rect x={312} y={y} width={440} height={32} rx={8} fill="#F1F5F9" />
          <rect x={312} y={y} width={v * 440} height={32} rx={8} fill={DEEP_BLUE} />
          <T x={764} y={y + 22} anchor="start" size={17} weight={800} color={DEEP_BLUE}>{v.toFixed(2)}</T>
        </g>
      );
    })}
    <Note y={270}>Thanh đầy là 1, như câu có đúng họ đó. Khi chép cả hai, 0.72 không bằng 0.43 cộng 0.18,</Note>
    <Note y={291}>vì các lớp sau không cộng thẳng hai phần với nhau</Note>
  </Fig>
);

const LeftFig = () => (
  <Fig h={368} label='Chép ô "Oliver" cuối được 0.20. Phần này có thể qua 36 head hoặc tới thẳng câu trả lời'>
    <Steps at={7} />
    <Scale dots={[[0.2, '"Oliver" cuối 0.20', 'orange']]} />
    <Trial bridge cells={{ [LAST]: { t: '0.20', tone: 'orange', strong: true } }} read="faint" relay="maybe" bypass />
    <T x={732} y={228} anchor="end" size={15} weight={800} color={TONES.orange.text}>?? lối nào</T>
    <Note y={362}>Ô này chứa thứ năm induction head đã ghi, nên gần bằng số 0.20 khi chép năm head đó, nhưng là hai phép đo khác nhau</Note>
  </Fig>
);

const ZERO = [['7.10', 0.536], ['5.1'], ['5.5'], ['6.9'], ['7.2'], ['cả năm', 0.975]] as const;
const YoursFig = () => {
  const zx = (v: number) => 270 + v * 480;
  return (
    <Fig h={390} label='Điền số 0. Riêng 7.10 thì "Window" 53.6%, cả năm 97.5%, không tắt 48.5%. Bốn head 5.1, 5.5, 6.9, 7.2 chưa biết'>
      <T x={256} y={22} anchor="end" size={14} color={MUTED}>điền số 0 vào</T>
      <T x={zx(0.485)} y={22} size={14} color={MUTED}>không tắt, 48.5%</T>
      {ZERO.map(([t, v], i) => {
        const y = 36 + i * 42;
        const all = i === 5;
        return (
          <g key={t}>
            <T x={256} y={y + 21} anchor="end" size={16} color={all ? DEEP_BLUE : undefined}>{all ? t : `head ${t}`}</T>
            {v === undefined
              ? <Box x={270} y={y} w={70} h={30} rx={8} t="??" tone="orange" dash size={16} />
              : <g><rect x={270} y={y} width={v * 480} height={30} rx={8} fill={all ? DEEP_BLUE : '#CBD5E1'} /><T x={zx(v) + 10} y={y + 21} anchor="start" size={16} weight={800} color={all ? DEEP_BLUE : MUTED}>{`${(v * 100).toFixed(1)}%`}</T></g>}
          </g>
        );
      })}
      <path d={`M ${zx(0.485)} 30 V 284`} stroke="#64748B" strokeWidth={1.8} strokeDasharray="5 5" />
      <rect x={270} y={300} width={340} height={34} rx={9} fill="#F1F5F9" />
      <text x={286} y={322} fontSize={16} fontFamily="ui-monospace, monospace" fill="#030509">print(off([(5, 1)], zeros))</text>
      <Note y={362}>Mở lab 4.2, thêm dòng này vào cuối ô mã ở trang "Điền số 0", rồi đổi (5, 1) thành từng head còn lại</Note>
      <Note y={383}>Head nào lên gần 97.5% thì một mình nó là đủ. Không có head nào như vậy thì phải nhiều head cùng lúc</Note>
    </Fig>
  );
};

export const TRIAL_SLIDES = {
  'tr-ask': slide(<>Chép 36 head ở lớp 9 đến 11 thì được 0.69. Chúng <B>tự đọc</B> hai chữ "Window", hay chỉ chuyển tiếp thứ các head trước đã mang về "Oliver" cuối?</>, <AskFig />),
  'tr-traces': slide(<>Hai đáp án để lại <B>dấu vết khác nhau</B>. Nếu 36 head này còn tự đọc "Window" thì đổi hai chữ đó ngay trước lớp 9 phải làm câu trả lời đổi. Nếu không thì chẳng sao.</>, <TracesFig />),
  'tr-pair': slide(<>Muốn đổi riêng cái họ, ta viết hai prompt <B>chỉ khác cái họ</B>. Cả hai đều có 16 token, nên ô nào của câu này cũng có ô cùng chỗ ở câu kia.</>, <PairFig />),
  'tr-ruler': slide(<>Kết quả phải đọc được bằng <B>một con số</B>. Mức khôi phục ở bài 4.3 cho biết câu trả lời đã đi được mấy phần đường từ "Bridge" sang "Window".</>, <RulerFig />),
  'tr-copy': slide(<>GPT-2 đọc câu "Bridge". Ngay trước lớp 9, ta chép vector của <B>một chữ "Window"</B> từ câu kia sang đúng chỗ đó, rồi để ba lớp cuối tính tiếp.</>, <CopyFig />),
  'tr-clue': slide(<>Đã có một manh mối. Đọc "Oliver" cuối, head 10.0 đặt <B>0.77 attention</B> vào hai chữ "Window". Nhưng nhìn nhiều chưa chắc quan trọng, nên đây chỉ là gợi ý để đoán.</>, <ClueFig />),
  'tr-guess': slide(<>Giờ ta <B>ghi dự đoán ra</B> rồi mới chạy. Nếu chỉ chuyển tiếp thì chép ô nào trong hai ô này cũng được gần 0, nếu tự đọc thì hơn hẳn 0. Bạn đoán bên nào?</>, <GuessFig />),
  'tr-found': slide(<>Chép riêng chữ thứ nhất được <B>0.43</B>, riêng chữ thứ hai được 0.18. Vậy ở ba lớp cuối vẫn có head tự đọc cái họ, không chỉ chuyển tiếp.</>, <FoundFig />),
  'tr-others': slide(<>Biết đâu chép ô nào cũng kéo về "Window". Ta chép thử từng ô vàng, ô cao nhất cũng chỉ được <B>0.00</B>. Vậy kết quả là do đúng hai chữ kia.</>, <OthersFig />),
  'tr-names': slide(<>Một cặp họ thì chưa đủ, nên ta thử thêm ba cặp, và lần này chép <B>cả hai chữ</B> cùng lúc. Cặp nào cũng được từ 0.67 trở lên, vậy không phải chỉ riêng "Window".</>, <NamesFig />),
  'tr-left': slide(<>Chép riêng ô "Oliver" cuối cũng được <B>0.20</B>. Phần này có thể đi qua 36 head, cũng có thể tới thẳng câu trả lời, và phép thử này không phân biệt được.</>, <LeftFig />),
  'tr-record': slide(<>Vậy trong 36 head cuối có head <B>tự đọc "Window"</B>. Ghi lại từng bước để người khác chạy lại được, và đừng bỏ dòng chưa biết.</>, (
    <Table size={15} head={['Bước', 'Thí nghiệm này']} rows={[
      ['Câu hỏi', '36 head cuối tự đọc "Window" hay chỉ chuyển tiếp'],
      ['Cặp prompt', '"Window" và "Bridge", cùng 16 token'],
      ['Con số', 'mức khôi phục, đo trên GPT-2 small'],
      ['Chỗ sửa', 'vector của một token, ngay trước lớp 9'],
      ['Dự đoán', 'nếu tự đọc thì phải hơn hẳn 0'],
      ['Kết quả', <Hot key="r">0.43 và 0.18</Hot>],
      ['Kiểm lại', '13 token khác cao nhất 0.00. Chép cả hai chữ ở bốn cặp họ được 0.67 đến 0.77'],
      ['Chưa biết', <Hot key="u" tone="orange">head nào đọc chữ nào, và 0.20 ở "Oliver" cuối đi lối nào</Hot>],
    ]} />
  )),
  'tr-yours': slide(<>Điền số 0 vào cả năm induction head thì "Window" lên 97.5%, còn riêng 7.10 chỉ lên 53.6%. Có <B>một head</B> nào khác đẩy được gần tới 97.5%, hay phải đủ cả nhóm?</>, <YoursFig />),
  'tr-sources': slide(<>Bạn <B>chạy lại được</B> phép chép từng ô bằng lab 4.5, còn câu hỏi cuối thì bằng lab 4.2. Riêng phép chép hai chữ ở bốn cặp họ được đo thêm cho bài này.</>, (
    <Sources items={[
      ['Heimersheim và Nanda, 2024', 'How to use and interpret activation patching'],
      ['Sharkey và cộng sự, 2025', 'Open Problems in Mechanistic Interpretability'],
    ]} />
  )),
};
