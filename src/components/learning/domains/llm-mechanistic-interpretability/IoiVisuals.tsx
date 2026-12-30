// Lesson 4.7: the three groups of heads in the IOI circuit, found from the answer backwards.
// Numbers without a cited paper were measured on the 32 sentences of lab 4.9.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Fig, heat, MUTED, slide, Sources, T, TONES, type ToneName } from '../deep-learning/transformer/kit';
import { LOOK_END, LOOK_S2 } from './causalData';
import { Note, sentenceParts } from './shared';

export const IOI = sentenceParts(['When', 'Mary', 'and', 'John', 'went', 'to', 'the', 'store', ',', 'John', 'gave', 'a', 'drink', 'to']);
export const [MARY, AND, JOHN1, WENT, JOHN2, END] = [1, 2, 3, 4, 9, 13] as const;
const NAMES = { [MARY]: 'green', [JOHN1]: 'orange', [JOHN2]: 'orange' } as const;
const pct = (v: number) => `${(v * 100).toFixed(1)}%`;

const AskFig = () => (
  <Fig h={216} label="Câu When Mary and John went to the store, John gave a drink to. GPT-2 đoán Mary 44.6%, John 6.0%">
    <IOI.SentenceRow y={4} tones={NAMES} />
    <Note y={62}>Khi Mary và John đến cửa hàng, John đưa đồ uống cho</Note>
    <Note y={94}>GPT-2 đoán token kế tiếp</Note>
    <Bars x={200} y={108} labelW={90} w={380} h={34} gap={12} full={0.5} best={0} tone="orange" bestTone="green" fmt={pct} items={[['Mary', 0.446], ['John', 0.06]]} />
  </Fig>
);

const STEPS = ['Tìm tên bị lặp', 'Loại tên đó', 'Nói tên còn lại'] as const;
const FOUND = ['3.0, 5.5, 6.9', '7.3, 7.9, 8.6, 8.10', '9.9, 9.6, 10.0'] as const;

const StepsFig = () => (
  <Fig h={286} label="Ba bước. Tìm tên bị lặp là John, loại tên đó, rồi nói tên còn lại là Mary">
    {STEPS.map((t, i) => {
      const y = 34 + i * 82;
      return (
        <g key={t}>
          <T x={290} y={y + 30} anchor="end" size={18} weight={800}>{t}</T>
          {['Mary', 'John', 'John'].map((n, j) => {
            const x = 340 + j * 160;
            const john = j > 0;
            return (
              <g key={j}>
                <Box x={x} y={y} w={130} h={46} t={n} size={17} tone={john ? (i === 0 ? 'orange' : 'gray') : i === 2 ? 'green' : 'plain'} strong={!john && i === 2} op={john && i > 0 ? 0.45 : 1} />
                {john && i > 0 && <path d={`M ${x + 34} ${y + 23} H ${x + 96}`} stroke={TONES.red.stroke} strokeWidth={3} />}
              </g>
            );
          })}
          {i === 0 && <path d={`M 725 ${y - 2} C 725 ${y - 34} 565 ${y - 34} 565 ${y - 2}`} fill="none" stroke={TONES.orange.stroke} strokeWidth={3} />}
        </g>
      );
    })}
    <Note y={278}>IOI viết tắt của Indirect Object Identification, tức là tìm người nhận trong câu</Note>
  </Fig>
);

type MapProps = {
  known?: 0 | 1 | 2 | 3; active?: number; off?: readonly number[]; first?: string;
  tones?: Readonly<Record<number, ToneName>>; fade?: boolean; above?: React.ReactNode; children?: React.ReactNode;
};

/** The anchor of lessons 4.7 and 4.8: the prompt, the three steps wired to the token each one happens at, and the heads that do it.
 *  Arcs go in `above` (y 0 to 104), measurements in `children` (y 290 and down). Boxes are filled from the answer backwards. */
export const MapBody = ({ known = 0, active, off = [], first = FOUND[0], tones = { ...NAMES, [END]: 'gray' }, fade, above, children }: MapProps) => {
  const wire = (i: number) => (i ? `M ${IOI.tokenX(END)} 146 V 174 H ${110 + i * 256} V 190` : `M ${IOI.tokenX(JOHN2)} 146 V 160 H 110 V 190`);
  return (
    <g>
      {above}
      <IOI.SentenceRow y={110} tones={tones} fade={fade} />
      {[0, 1, 2].filter((i) => i !== active).map((i) => <path key={i} d={wire(i)} fill="none" stroke="#CBD5E1" strokeWidth={2} />)}
      {active !== undefined && <path d={wire(active)} fill="none" stroke={DEEP_BLUE} strokeWidth={3} />}
      {STEPS.map((t, i) => {
        const x = 12 + i * 256;
        const done = i >= 3 - known;
        const dead = off.includes(i);
        const tone = dead ? 'red' : i === active ? 'blue' : 'gray';
        return (
          <g key={t}>
            <Box x={x} y={190} w={196} h={34} t={t} tone={tone} size={16} />
            <Arrow pts={[[x + 200, 207], [x + 252, 207]]} width={3} op={dead ? 0.35 : 1} />
            <Box x={x} y={230} w={196} h={38} t={done ? (i ? FOUND[i] : first) : '??'} tone={done ? tone : 'plain'} dash={!done} size={done ? 16 : 20} />
            {dead && <path d={`M ${x + 14} 260 L ${x + 182} 238`} stroke={TONES.red.stroke} strokeWidth={2.4} opacity={0.6} />}
          </g>
        );
      })}
      <Box x={784} y={186} w={104} h={42} t="Mary" tone="green" size={17} />
      {children}
    </g>
  );
};
const IoiMap = ({ label, h = 270, ...map }: MapProps & { label: string; h?: number }) => <Fig h={h} label={label}><MapBody {...map} /></Fig>;

/** One attention level of 9.9 before and after a copy. `to` is left out until it has been measured. */
const Change = ({ x, t, from, to }: { x: number; t: string; from: number; to?: number }) => (
  <g>
    <T x={x} y={318} anchor="end" size={16}>{t}</T>
    {[from, to].map((v, i) => (
      <g key={i}>
        {v === undefined
          ? <Box x={x + 14 + i * 130} y={292} w={100} h={42} t="??" dash size={18} />
          : <><rect x={x + 14 + i * 130} y={292} width={100} height={42} rx={13} fill={heat(v)} /><T x={x + 64 + i * 130} y={320} size={19} weight={800} color={v > 0.5 ? '#FFFFFF' : DARK_INK}>{v.toFixed(2)}</T></>}
        <T x={x + 64 + i * 130} y={354} size={14} weight={500} color={MUTED}>{i ? 'sau khi chép' : 'không chép'}</T>
      </g>
    ))}
    <Arrow pts={[[x + 118, 313], [x + 140, 313]]} />
  </g>
);

const DataFig = () => (
  <Fig h={214} label="Ba câu mẫu trong 32 câu, tên người đưa xuất hiện hai lần, tên người nhận một lần">
    {([['Peter', 'Sarah', 'store', 'a drink'], ['Emma', 'Peter', 'park', 'a ball'], ['Amy', 'Jack', 'office', 'a book']] as const).map(([r, g, place, thing], i) => (
      <text key={r + place} x={450} y={34 + i * 44} textAnchor="middle" fontSize={18} fill={DARK_INK}>
        When <tspan fill={TONES.green.text} fontWeight={800}>{r}</tspan> and <tspan fill={TONES.orange.text} fontWeight={800}>{g}</tspan> went to the {place}, <tspan fill={TONES.orange.text} fontWeight={800}>{g}</tspan> gave {thing} to
      </text>
    ))}
    <T x={340} y={176} size={16} weight={800} color={TONES.green.text}>người nhận</T>
    <T x={450} y={176} size={16} color={MUTED}>trừ</T>
    <T x={556} y={176} size={16} weight={800} color={TONES.orange.text}>người đưa</T>
    <Note y={206}>Số dương là nghiêng về người nhận, 0 là hai tên ngang nhau</Note>
    <path d="M 270 146 H 630" stroke="#E2E8F0" strokeWidth={2} />
  </Fig>
);

const MoversFig = () => (
  <Fig h={304} label="Mức đẩy hiệu logit của từng head ở token cuối. 9.9 đẩy 1.67, 9.6 đẩy 0.87, 10.0 đẩy 0.62, rồi tới 10.10 0.31 và 7.9 0.19">
    <IOI.SentenceRow y={4} tones={{ [END]: 'blue' }} fade />
    <Bars x={120} y={62} labelW={120} w={440} h={32} gap={10} full={1.67} best={[0, 1, 2]} tone="gray" bestTone="blue" fmt={(v) => `+${v.toFixed(2)}`} items={[['Head 9.9', 1.67], ['Head 9.6', 0.87], ['Head 10.0', 0.62], ['Head 10.10', 0.31], ['Head 7.9', 0.19]]} />
    <Note y={294}>Ba head cộng lại hơn 2.66, vì cũng có head kéo xuống. Bài 4.8 sẽ gặp chúng</Note>
  </Fig>
);

const SwapFig = () => (
  <Fig h={228} label="Câu gốc, John gave a drink to, GPT-2 đoán Mary 44.6%. Câu đảo vai, Mary gave a drink to, GPT-2 đoán John 30.2%">
    {([['Câu gốc', 'đoán "Mary" 44.6%', 'John', 0], ['Câu đảo vai', 'đoán "John" 30.2%', 'Mary', 106]] as const).map(([t, out, giver, y], i) => (
      <g key={t}>
        <T x={IOI.tokenX(0) - 24} y={y + 24} anchor="start" size={17}>{t}</T>
        <T x={IOI.tokenX(END) + 16} y={y + 24} anchor="end" size={17} weight={800} color={TONES[i ? 'orange' : 'green'].text}>{out}</T>
        <IOI.SentenceRow y={y + 36} tones={{ [JOHN2]: 'blue' }} swap={{ [JOHN2]: giver }} />
      </g>
    ))}
    <Note y={216}>Hai câu chỉ khác ô màu xanh, tên người đưa ở lần nhắc thứ hai</Note>
  </Fig>
);

const RolesFig = () => (
  <Fig h={330} label='Câu gốc John đưa, câu đảo vai Mary đưa. Nếu 9.9 chọn theo chỗ đứng thì vẫn nhìn Mary, nếu có head báo thì quay sang John'>
    {([['Câu gốc', 'John', 4], ['Câu đảo vai', 'Mary', 50]] as const).map(([t, giver, y], i) => (
      <g key={t}>
        <T x={136} y={y + 23} anchor="end" size={16}>{t}</T>
        <IOI.SentenceRow y={y} tones={i ? { [MARY]: 'orange', [JOHN1]: 'green', [JOHN2]: 'orange' } : NAMES} swap={{ [JOHN2]: giver }} />
      </g>
    ))}
    <Note y={108}>Cam là người đưa, xanh là người nhận. Hai tên đầu câu vẫn đứng nguyên chỗ</Note>
    {([['Nếu 9.9 chọn theo chỗ đứng', 'vẫn nhìn "Mary"'], ['Nếu có head báo ai là người đưa', 'quay sang nhìn "John"']] as const).map(([a, b], i) => (
      <g key={a}>
        <Box x={150} y={136 + i * 62} w={300} h={46} t={a} size={16} tone="gray" />
        <Arrow pts={[[458, 159 + i * 62], [502, 159 + i * 62]]} width={3} />
        <Box x={510} y={136 + i * 62} w={240} h={46} t={b} size={16} />
      </g>
    ))}
    <T x={500} y={296} anchor="end" size={16}>Ở câu đảo vai, 9.9 nhìn</T>
    <Box x={514} y={270} w={100} h={42} t="??" dash size={18} />
  </Fig>
);

/** Where head 9.9 looks, one row per run. */
const LooksFig = ({ rows, hot, note }: { rows: ReadonlyArray<readonly [string, string, number, number]>; hot?: number; note: string }) => (
  <Fig h={rows.length * 76 + 66} label={rows.map(([t, s, a, b]) => `${t} ${s}, nhìn Mary ${a}, nhìn John ${b}`).join('. ')}>
    <T x={560} y={18} size={15} weight={800} color={TONES.green.text}>nhìn "Mary"</T>
    <T x={760} y={18} size={15} weight={800} color={TONES.orange.text}>nhìn "John"</T>
    {rows.map(([t, sub, m, j], i) => {
      const y = 32 + i * 76;
      return (
        <g key={t}>
          <T x={430} y={y + 27} anchor="end" size={17} weight={hot === i ? 800 : undefined} color={hot === i ? DEEP_BLUE : undefined}>{t}</T>
          <T x={430} y={y + 48} anchor="end" size={14} weight={500} color={MUTED}>{sub}</T>
          {([[m, 480], [j, 680]] as const).map(([v, x]) => (
            <g key={x}>
              <rect x={x} y={y} width={160} height={62} rx={14} fill={heat(v)} />
              <T x={x + 80} y={y + 39} size={22} weight={800} color={v > 0.5 ? '#FFFFFF' : DARK_INK}>{v.toFixed(2)}</T>
            </g>
          ))}
        </g>
      );
    })}
    <Note y={rows.length * 76 + 58}>{note}</Note>
  </Fig>
);

/** One dot per head of layers 0 to 8: where head 9.9 still looks after that head's output is copied. */
const TryFig = ({ at, data, named, note }: { at: number; data: ReadonlyArray<readonly number[]>; named: Readonly<Record<string, readonly [number, number]>>; note: string }) => {
  const px = (l: number, h: number) => 120 + l * 82 + h * 5.4;
  const py = (v: number) => 84 + (0.7 - v) * 520;
  return (
    <Fig h={318} label={`Mỗi chấm là một head ở lớp 0 đến 8. Chỉ các head ${Object.keys(named).join(', ')} làm 9.9 bớt nhìn người nhận`}>
      <IOI.SentenceRow y={4} tones={{ [at]: 'orange' }} fade />
      <T x={IOI.tokenX(at)} y={58} size={14} weight={700} color={TONES.orange.text}>chép ở đây</T>
      <path d={`M 104 78 V 262 H ${px(8, 11) + 24}`} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
      {[0.4, 0.5, 0.6].map((v) => <T key={v} x={94} y={py(v) + 5} anchor="end" size={14} weight={600} color={MUTED}>{v.toFixed(1)}</T>)}
      <path d={`M 104 ${py(0.66)} H ${px(8, 11) + 24}`} stroke="#94A3B8" strokeWidth={1.6} strokeDasharray="6 5" />
      <T x={px(8, 11) + 24} y={py(0.66) - 11} anchor="end" size={14} weight={500} color={MUTED}>mức khi không chép</T>
      {data.map((row, l) => row.map((v, h) => {
        const tag = named[`${l}.${h}`];
        return (
          <g key={`${l}.${h}`}>
            <circle cx={px(l, h)} cy={py(v)} r={tag ? 7 : 4.5} fill={tag ? DEEP_BLUE : '#94A3B8'} opacity={tag ? 1 : 0.5} />
            {tag && <T x={px(l, h) + tag[0]} y={py(v) + tag[1]} anchor={tag[0] < 0 ? 'end' : 'start'} size={16} weight={800} color={DEEP_BLUE}>{`${l}.${h}`}</T>}
          </g>
        );
      }))}
      {data.map((_, l) => <T key={l} x={px(l, 5.5)} y={282} size={14} weight={600} color={MUTED}>{`lớp ${l}`}</T>)}
      <Note y={310}>{note}</Note>
    </Fig>
  );
};

/** Copy what one head wrote at the last token, from the swapped sentence into the original one. */
const CopyFig = () => (
  <IoiMap h={362} known={1} active={1} fade tones={{ [JOHN2]: 'blue', [END]: 'orange' }} label="Chép phần một head ghi ở token cuối từ câu đảo vai vào câu gốc. 9.9 nhìn Mary 0.66 khi không chép, sau khi chép chưa biết"
    above={(
      <g>
        <T x={136} y={33} anchor="end" size={15}>Câu đảo vai</T>
        <T x={136} y={133} anchor="end" size={15}>Câu gốc</T>
        <IOI.SentenceRow y={10} tones={{ [JOHN2]: 'blue', [END]: 'orange' }} swap={{ [JOHN2]: 'Mary' }} fade />
        <Arrow pts={[[IOI.tokenX(END), 48], [IOI.tokenX(END), 106]]} color={TONES.orange.stroke} width={4} />
        <T x={IOI.tokenX(END) + 14} y={80} anchor="start" size={15} weight={800} color={TONES.orange.text}>chép một head</T>
      </g>
    )}>
    <Change x={380} t='9.9 nhìn "Mary"' from={0.66} />
  </IoiMap>
);

const QueryFig = () => (
  <IoiMap h={362} known={2} active={1} label="Key ở Mary và John giữ nguyên, query ở token cuối đã đổi. 9.9 nhìn Mary từ 0.66 còn 0.08, nhìn John từ 0.11 lên 0.67"
    above={([[MARY, 'key', 'giữ nguyên', 'gray', -14], [JOHN1, 'key', 'giữ nguyên', 'gray', 14], [END, 'query', 'đã đổi', 'orange', 0]] as const).map(([i, t, sub, tone, dx]) => (
      <g key={i}>
        <Box x={IOI.tokenX(i) - 47 + dx} y={22} w={94} h={50} t={t} sub={sub} tone={tone} size={15} />
        <Arrow pts={[[IOI.tokenX(i), 74], [IOI.tokenX(i), 106]]} color={TONES[tone].stroke} />
      </g>
    ))}>
    <Change x={170} t='nhìn "Mary"' from={0.66} to={0.08} />
    <Change x={600} t='nhìn "John"' from={0.11} to={0.67} />
  </IoiMap>
);

const AfterFig = () => (
  <IoiMap h={372} known={3} active={0} fade tones={{ [JOHN1]: 'orange', [WENT]: 'sky', [JOHN2]: 'orange' }} label='Từ John thứ hai, head 5.5 tìm ghi chú đứng sau John, nằm ở chữ went. Ở câu đảo vai nó tìm ghi chú đứng sau Mary, nằm ở chữ and'
    above={(
      <g>
        <Box x={IOI.tokenX(WENT) - 66} y={42} w={132} h={34} t='đứng sau "John"' tone="sky" size={14} />
        <path d={`M ${IOI.tokenX(WENT)} 78 V 106`} stroke={TONES.sky.stroke} strokeWidth={2} strokeDasharray="4 4" />
        <path d={`M ${IOI.tokenX(JOHN2)} 108 C ${IOI.tokenX(JOHN2)} 70 540 59 ${IOI.tokenX(WENT) + 82} 59`} fill="none" stroke={TONES.sky.stroke} strokeWidth={5} />
        <Arrow pts={[[IOI.tokenX(WENT) + 90, 59], [IOI.tokenX(WENT) + 70, 59]]} color={TONES.sky.stroke} width={3} />
        <T x={IOI.tokenX(WENT) + 94} y={44} anchor="start" size={15} weight={800} color={TONES.sky.text}>5.5 tìm ghi chú này</T>
      </g>
    )}>
    <T x={136} y={319} anchor="end" size={15}>Câu đảo vai</T>
    <IOI.SentenceRow y={296} tones={{ [MARY]: 'orange', [AND]: 'sky', [JOHN2]: 'orange' }} swap={{ [JOHN2]: 'Mary' }} fade />
    <Note y={358}>Ở câu đảo vai "Mary" bị lặp, nên 5.5 tìm ghi chú đứng sau "Mary", nằm ở "and"</Note>
  </IoiMap>
);

/** The three finished steps with what one head of each group looks at. `induction` adds the arc of 5.5. */
const FullFig = ({ induction }: { induction?: boolean }) => (
  <IoiMap h={300} known={3} fade tones={induction ? { ...NAMES, [WENT]: 'sky', [END]: 'gray' } : { ...NAMES, [END]: 'gray' }} label={`3.0 từ John thứ hai nhìn John thứ nhất 0.67, 8.6 từ token cuối nhìn John thứ hai 0.71, 9.9 từ token cuối nhìn Mary 0.66${induction ? ', 5.5 từ John thứ hai nhìn went 0.72' : ''}`}
    above={(
      <g>
        <IOI.Look from={END} to={MARY} y={108} h={112} w={5} label="9.9 nhìn 0.66" />
        <IOI.Look from={JOHN2} to={JOHN1} y={108} h={84} w={5} tone="orange" />
        <T x={(IOI.tokenX(JOHN2) + IOI.tokenX(JOHN1)) / 2} y={65} size={15} weight={800} color={TONES.orange.text}>3.0 nhìn 0.67</T>
        {induction && <IOI.Look from={JOHN2} to={WENT} y={108} h={48} w={4} tone="sky" />}
        {induction && <T x={(IOI.tokenX(JOHN2) + IOI.tokenX(WENT)) / 2} y={98} size={15} weight={800} color={TONES.sky.text}>5.5 nhìn 0.72</T>}
        <IOI.Look from={END} to={JOHN2} y={108} h={48} w={5} tone="blue" />
        <T x={(IOI.tokenX(JOHN2) + IOI.tokenX(END)) / 2} y={98} size={15} weight={800} color={DEEP_BLUE}>8.6 nhìn 0.71</T>
      </g>
    )}>
    <Note y={294}>{induction ? 'Mức chú ý trung bình trên 32 câu' : 'Wang và cộng sự thêm bốn head yếu hơn vào ô đầu, là 0.1, 0.10, 5.8 và 5.9, nên nhóm này có 7 head'}</Note>
  </IoiMap>
);

/** The three versions of a sentence used by lab 4.9. */
const NamesFig = () => (
  <Fig h={150} label="Ba bản của một câu. Câu gốc Sarah đưa, câu đảo vai Peter đưa, câu ba tên không tên nào lặp lại">
    {([['Câu gốc', 'Peter', 'Sarah', 'Sarah'], ['Câu đảo vai', 'Peter', 'Sarah', 'Peter'], ['Câu ba tên', 'John', 'Paul', 'Jack']] as const).map(([t, a, b, c], i) => (
      <g key={t}>
        <T x={210} y={34 + i * 48} anchor="end" size={16}>{t}</T>
        <text x={234} y={34 + i * 48} fontSize={17} fill={DARK_INK}>
          When <tspan fontWeight={700}>{a}</tspan> and <tspan fontWeight={700}>{b}</tspan> went to the store, <tspan fontWeight={800} fill={DEEP_BLUE}>{c}</tspan> gave a drink to
        </text>
      </g>
    ))}
  </Fig>
);

/** Recovery when the whole residual stream of one token is copied from the original into the swapped sentence. */
export const SUBJECT = [1, 1, 1, 1, 1, 0.97, 0.97, 0.91, 0.63, 0.06, 0.01, 0.01];

export const IOI_SLIDES = {
  'io-odd': slide(<>John đưa đồ uống nên người nhận là "Mary", và GPT-2 đoán đúng. Điều lạ là "John" xuất hiện tới hai lần, chép tên <B>gặp nhiều nhất</B> thì đã sai.</>, <AskFig />),
  'io-steps': slide(<>Ta tự làm được bài này bằng ba bước đơn giản. Wang và cộng sự (2022) gọi nó là bài toán <B>IOI</B>, rồi hỏi GPT-2 có làm giống ba bước này không.</>, <StepsFig />),
  'io-plan': slide(<>Ta sẽ <B>đi ngược từ câu trả lời</B>. Trước hết tìm head đẩy "Mary" lên, sau đó tìm head gửi tín hiệu cho chúng, rồi lùi thêm một bước nữa.</>, (
    <IoiMap label="Bản đồ ba bước. Việc đầu diễn ra ở John thứ hai, hai việc sau ở token cuối, chưa biết head nào làm" />
  )),
  'io-data': slide(<>Một câu thì dễ gặp may rủi, nên ta đo trên 32 câu cùng kiểu, mỗi câu một cặp tên. Thước đo là logit của <B>người nhận trừ người đưa</B>, trung bình là 2.66.</>, <DataFig />),
  'io-movers': slide(<>Ta đo mức đẩy của từng head như ở bài 2.4. Nếu có nhóm lo việc nói tên, vài head phải nổi hẳn lên, và đó là <B>ba head</B> này.</>, <MoversFig />),
  'io-mover-look': slide(<>Ở token cuối, 9.9 nhìn nhiều nhất vào "Mary" rồi chép tên đó ra. Hai head kia cũng vậy, nên nhóm này gọi là <B>Name Mover Head</B>, head chuyển tên.</>, (
    <IoiMap known={1} active={2} fade label="Từ token cuối, head 9.9 nhìn Mary 0.66 và nhìn John thứ nhất 0.11. Ô nói tên còn lại là 9.9, 9.6 và 10.0"
      above={(
        <g>
          <IOI.Look from={END} to={MARY} y={108} h={112} w={6} label="9.9 nhìn 0.66" />
          <IOI.Look from={END} to={JOHN1} y={108} h={62} w={2} label="0.11" tone="orange" />
        </g>
      )} />
  )),
  'io-swap': slide(<>Ta cần một cặp câu chỉ khác nhau ở <B>người đưa</B>. Ta đổi "John" thứ hai thành "Mary", và GPT-2 cũng đổi câu trả lời sang "John".</>, <SwapFig />),
  'io-roles': slide(<>Vì sao 9.9 nhìn "Mary"? Hoặc nó chọn tên theo chỗ đứng, hoặc có head đã báo cho nó ai là người đưa. Ta <B>đổi người đưa</B> để phân biệt.</>, <RolesFig />),
  'io-swap-look': slide(<>Hai tên đầu câu đứng nguyên chỗ mà 9.9 quay sang "John". Vậy nó không chọn theo chỗ đứng, phải có <B>head khác báo</B> cho nó nên tránh tên nào.</>, (
    <LooksFig note="Mức chú ý của head 9.9 từ token cuối, trung bình 32 câu" hot={1} rows={[['Câu gốc', 'John đưa', 0.66, 0.11], ['Câu đảo vai', 'Mary đưa', 0.08, 0.72]]} />
  )),
  'io-copy': slide(<>Ta chạy câu gốc, nhưng ở token cuối thì lấy phần <B>một head</B> ghi từ câu đảo vai. Nếu head đó mang tín hiệu, 9.9 phải bớt nhìn "Mary".</>, <CopyFig />),
  'io-try': slide(<>Ta thử cả 108 head ở lớp 0 đến 8, những lớp chạy trước 9.9. Hầu hết không đổi gì, chỉ <B>bốn head</B> làm 9.9 bớt nhìn "Mary".</>, (
    <TryFig at={END} data={LOOK_END} named={{ '7.3': [-12, 6], '7.9': [-12, 6], '8.6': [-12, 6], '8.10': [12, 6] }} note='Trục đứng là mức chú ý của 9.9 vào "Mary" sau khi chép. Mỗi chấm là một head' />
  )),
  'io-four': slide(<>Chép cả bốn thì 9.9 nhìn gần như ở câu đảo vai. Chính chúng báo cho 9.9 nên tránh tên nào, và được gọi là <B>S-Inhibition Head</B>.</>, (
    <div className="space-y-1">
      <LooksFig note="Câu trả lời cũng đổi theo, hiệu logit từ 2.66 xuống −2.71" hot={2} rows={[['Câu gốc', 'John đưa', 0.66, 0.11], ['Câu đảo vai', 'Mary đưa', 0.08, 0.72], ['Câu gốc, chép bốn head', 'từ câu đảo vai', 0.08, 0.67]]} />
      <Fig h={22} label="S là subject, người đưa. Inhibition là ức chế"><Note y={14}>S là subject, người đưa. Inhibition là ức chế</Note></Fig>
    </div>
  )),
  'io-query': slide(<>Bốn head này chỉ ghi vào token cuối, nơi 9.9 lấy <B>query</B>. Key ở "Mary" và "John" vẫn như cũ, nên 9.9 đổi chỗ nhìn là do query.</>, <QueryFig />),
  'io-inhibit': slide(<>Bốn head này biết phải tránh "John" nhờ đâu? Chúng nhìn về <B>"John" thứ hai</B>, nên ở chữ đó phải có head ghi sẵn rằng tên bị lặp là "John".</>, (
    <IoiMap h={300} known={2} active={0} fade tones={{ [JOHN2]: 'orange', [END]: 'gray' }} label="Từ token cuối, head 8.6 nhìn John thứ hai 0.71. Ô tìm tên bị lặp chưa biết head nào"
      above={<IOI.Look from={END} to={JOHN2} y={108} h={96} w={6} tone="blue" label="8.6 nhìn 0.71" />}>
      <Note y={294}>Head 7.9, 8.10 và 7.3 cũng nhìn chỗ này, 0.48, 0.40 và 0.19</Note>
    </IoiMap>
  )),
  'io-s2': slide(<>Ta chép lại từng head, lần này ở <B>"John" thứ hai</B>. Bản chép báo tên bị lặp là "Mary", nên 9.9 phải bớt nhìn "Mary". Có ba head làm được vậy.</>, (
    <TryFig at={JOHN2} data={LOOK_S2} named={{ '5.5': [12, 6], '3.0': [12, 6], '6.9': [12, 6] }} note='Trục đứng là mức chú ý của 9.9 vào "Mary" sau khi chép. Mỗi chấm là một head' />
  )),
  'io-repeat': slide(<>Head 3.0 nhìn thẳng về "John" thứ nhất, gọi là <B>Duplicate Token Head</B>. Head 5.5 và 6.9 là induction head, chúng nhìn "went", chữ đứng ngay sau "John" đó.</>, (
    <IoiMap h={300} known={3} active={0} fade tones={{ [JOHN1]: 'orange', [WENT]: 'sky', [JOHN2]: 'orange' }} label="Từ John thứ hai, head 3.0 nhìn John thứ nhất 0.67 và head 5.5 nhìn went 0.72"
      above={(
        <g>
          <IOI.Look from={JOHN2} to={JOHN1} y={108} h={106} w={6} tone="orange" label="3.0 nhìn 0.67" />
          <IOI.Look from={JOHN2} to={WENT} y={108} h={58} w={5} tone="sky" />
          <T x={(IOI.tokenX(JOHN2) + IOI.tokenX(WENT)) / 2} y={92} size={16} weight={800} color={TONES.sky.text}>5.5 nhìn 0.72</T>
        </g>
      )}>
      <Note y={294}>Head 6.9 cũng nhìn "went", nhưng yếu hơn, 0.21</Note>
    </IoiMap>
  )),
  'io-after': slide(<>Chữ "went" mang ghi chú "đứng sau John", như ở bài 3.1. Head 5.5 tìm thấy ghi chú này, tức là <B>"John" đã xuất hiện</B> một lần trước đó.</>, <AfterFig />),
  'io-map': slide(<>Vậy GPT-2 cũng làm đủ ba bước ta tự làm. Các head nối với nhau để cùng làm xong một việc như thế này gọi là một <B>circuit</B>.</>, <FullFig />),
  'io-looks': slide(<>Bốn head nhìn bốn chỗ khác nhau.</>, <FullFig induction />),
  'io-names': slide(<>Ba bản của một câu, dài bằng nhau.</>, <NamesFig />),
  'io-sources': slide(<>Circuit này do Wang và cộng sự tìm ra, còn số do khóa học <B>tự đo lại</B>. Bài sau tắt từng nhóm để xem bản đồ có đúng không.</>, (
    <Sources items={[
      ['Wang và cộng sự, 2022', 'Interpretability in the Wild'],
    ]} />
  )),
};
