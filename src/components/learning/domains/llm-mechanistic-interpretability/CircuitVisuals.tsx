// Chapter 4, lessons 4.4 (IOI circuit) and 4.6 (automated discovery).
// Numbers without a cited paper were measured on the 32 sentences of lab 4.5.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Fig, Formula, heat, MUTED, Plot, slide, Sources, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { ATTRIBUTION } from './causalData';
import { Dots, Hot, ILLUSTRATIVE, LayerLines, Note, sentenceParts, TableNote } from './shared';

const IOI = sentenceParts(['When', 'Mary', 'and', 'John', 'went', 'to', 'the', 'store', ',', 'John', 'gave', 'a', 'drink', 'to']);
const [MARY, JOHN1, WENT, JOHN2, END] = [1, 3, 4, 9, 13];
const NAMES = { [MARY]: 'green', [JOHN1]: 'orange', [JOHN2]: 'orange' } as const;
const pct = (v: number) => `${(v * 100).toFixed(1)}%`;

// ── 4.4 Circuit IOI ──

export const AskFig = () => (
  <Fig h={194} label="Câu When Mary and John went to the store, John gave a drink to. GPT-2 đoán Mary 44.6%, John 6.0%">
    <IOI.SentenceRow y={4} tones={NAMES} />
    <Note y={64}>Khi Mary và John đến cửa hàng, John đưa đồ uống cho</Note>
    <Bars x={200} y={90} labelW={90} w={380} h={34} gap={12} full={0.5} best={0} tone="orange" bestTone="green" fmt={pct} items={[['Mary', 0.446], ['John', 0.06]]} />
  </Fig>
);

const StepsFig = () => (
  <Fig h={262} label="Ba bước. Tìm tên bị lặp là John, loại tên đó, rồi nói tên còn lại là Mary">
    {['Tìm tên bị lặp', 'Loại tên đó', 'Nói tên còn lại'].map((t, i) => {
      const y = 34 + i * 82;
      return (
        <g key={t}>
          <T x={290} y={y + 30} anchor="end" size={18} weight={800} color={DEEP_BLUE}>{t}</T>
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
  </Fig>
);

export const MoversFig = () => (
  <Fig h={262} label="Đóng góp vào điểm Mary trừ điểm John. Head 9.9 +1.67, 9.6 +0.87, 10.0 +0.62, head 10.7 −1.12. Cả bốn đều nhìn Mary">
    <T x={430} y={18} size={14} weight={600} color={MUTED}>đẩy điểm Mary trừ điểm John</T>
    <T x={800} y={18} size={14} weight={600} color={MUTED}>nhìn "Mary"</T>
    <path d="M 330 32 V 222" stroke="#94A3B8" strokeWidth={1.8} />
    {([['9.9', 1.67, '0.66'], ['9.6', 0.87, '0.58'], ['10.0', 0.62, '0.37'], ['10.7', -1.12, '0.66']] as const).map(([h, v, look], i) => {
      const y = 36 + i * 48;
      const tone = v > 0 ? 'green' : 'red';
      const w = Math.abs(v) * 150;
      return (
        <g key={h}>
          <T x={128} y={y + 24} anchor="end" size={17} weight={800}>{h}</T>
          <rect x={v > 0 ? 330 : 330 - w} y={y} width={w} height={34} rx={8} fill={TONES[tone].stroke} opacity={0.8} />
          <T x={v > 0 ? 340 + w : 340} y={y + 24} anchor="start" size={17} weight={800} color={TONES[tone].text}>{v > 0 ? `+${v}` : `−${-v}`}</T>
          <T x={800} y={y + 24} size={17}>{look}</T>
        </g>
      );
    })}
    <Note y={252}>Head 10.7 cũng nhìn "Mary" nhưng trừ điểm của nó</Note>
  </Fig>
);

/** Where head 9.9 looks, before and after the four heads get the output of a sentence in which Mary gives. */
export const SteerFig = () => (
  <Fig h={284} label="Head 9.9 bình thường nhìn Mary 0.66, John 0.11. Sau khi chép output của bốn head từ câu Mary là người đưa, nó nhìn Mary 0.07, John 0.66">
    {([['Câu gốc', 0.66, 0.11, 22], ['Sau khi chép', 0.07, 0.66, 182]] as const).map(([t, m, j, y]) => (
      <g key={t}>
        <T x={20} y={y + 34} anchor="start" size={17} weight={800}>{t}</T>
        <Box x={180} y={y} w={170} h={56} t="Head 9.9" tone="gray" size={17} />
        {([['Mary', m, 500], ['John', j, 700]] as const).map(([n, v, x]) => (
          <g key={n}>
            <rect x={x} y={y - 4} width={160} height={64} rx={14} fill={heat(v)} />
            <T x={x + 80} y={y + 22} size={16} color={v > 0.5 ? '#FFFFFF' : DARK_INK}>{n}</T>
            <T x={x + 80} y={y + 47} size={19} weight={800} color={v > 0.5 ? '#FFFFFF' : DEEP_BLUE}>{v.toFixed(2)}</T>
          </g>
        ))}
        <Arrow pts={[[356, y + 28], [492, y + 28]]} />
        <T x={424} y={y + 18} size={14} weight={600} color={MUTED}>nhìn</T>
      </g>
    ))}
    <Arrow pts={[[265, 84], [265, 176]]} color={TONES.orange.stroke} width={4.4} />
    <T x={284} y={136} anchor="start" size={16} color={TONES.orange.text}>chép output của 7.3, 7.9, 8.6, 8.10</T>
    <Note y={274}>"John" ở đây là chữ thứ nhất. Chép xong, GPT-2 cũng đổi câu trả lời sang "John"</Note>
  </Fig>
);

const InhibitFig = () => (
  <Fig h={272} label="Ở token cuối, head 8.6 nhìn chữ John thứ hai 0.71, rồi ghi vào token cuối tín hiệu tránh John, để head 9.9 dùng">
    <IOI.Look from={END} to={JOHN2} y={92} h={84} w={5} tone="orange" />
    <T x={(IOI.tokenX(END) + IOI.tokenX(JOHN2)) / 2} y={18} size={17} weight={800} color={TONES.orange.text}>8.6 nhìn 0.71</T>
    <IOI.SentenceRow y={94} tones={{ ...NAMES, [END]: 'blue' }} fade />
    <Arrow pts={[[IOI.tokenX(END), 132], [IOI.tokenX(END), 178]]} color={TONES.orange.stroke} width={3.4} />
    <Box x={IOI.tokenX(END) - 160} y={184} w={176} h={50} t='tránh "John"' tone="orange" size={17} />
    <Arrow pts={[[IOI.tokenX(END) - 166, 209], [IOI.tokenX(END) - 258, 209]]} color={TONES.orange.stroke} width={3.4} />
    <Box x={IOI.tokenX(END) - 436} y={184} w={172} h={50} t="Head 9.9" tone="gray" size={17} />
    <Arrow pts={[[IOI.tokenX(MARY) + 60, 209], [IOI.tokenX(MARY), 209], [IOI.tokenX(MARY), 132]]} color={TONES.green.stroke} width={3.4} />
    <path d={`M ${IOI.tokenX(MARY) + 60} 209 H ${IOI.tokenX(END) - 442}`} stroke={TONES.green.stroke} strokeWidth={3.4} />
    <T x={IOI.tokenX(MARY) - 14} y={182} anchor="end" size={16} color={TONES.green.text}>nên nhìn "Mary"</T>
    <Note y={264}>Số chú ý là trung bình trên 32 câu</Note>
  </Fig>
);

const DuplicateFig = () => (
  <Fig h={272} label="Từ chữ John thứ hai, head 3.0 nhìn chữ John thứ nhất 0.67, induction head 5.5 nhìn chữ đứng sau nó 0.72">
    <T x={(IOI.tokenX(JOHN1) + IOI.tokenX(JOHN2)) / 2} y={16} size={16} weight={800} color={TONES.green.text}>3.0 nhìn chính tên đó, 0.67</T>
    <IOI.Look from={JOHN2} to={JOHN1} y={112} h={108} w={5} />
    <IOI.SentenceRow y={114} tones={{ [JOHN1]: 'green', [WENT]: 'sky', [JOHN2]: 'orange' }} fade />
    <IOI.Look from={JOHN2} to={WENT} y={150} h={90} w={5} tone="sky" below />
    <T x={(IOI.tokenX(WENT) + IOI.tokenX(JOHN2)) / 2} y={238} size={16} weight={800} color={TONES.sky.text}>5.5 nhìn chữ đứng sau tên đó, 0.72</T>
    <T x={20} y={62} anchor="start" size={15} color={TONES.green.text}>Duplicate Token Head</T>
    <T x={20} y={196} anchor="start" size={15} color={TONES.sky.text}>Induction Head</T>
    <Note y={266}>Ở nửa số câu, chữ đứng sau tên là "and"</Note>
  </Fig>
);

const SUBJECT = [1, 1, 1, 1, 1, 0.97, 0.97, 0.91, 0.63, 0.06, 0.01, 0.01];
const LAST = [0, 0, 0, 0, 0, 0, 0, 0.02, 0.32, 0.91, 0.96, 0.96];

const MoveFig = () => (
  <Fig h={302} label='Mức khôi phục khi chép residual stream. Ở chữ John thứ hai là 1.00 tới lớp 4 rồi rơi xuống 0.06 trước lớp 9. Ở token cuối thì ngược lại, từ 0 lên 0.91'>
    <LayerLines band={{ from: 7, to: 9, t: 'bốn S-Inhibition Head ở lớp 7 và 8' }} lines={[
      { t: '"John" thứ hai', at: [2, 0.88], tone: 'orange', v: SUBJECT },
      { t: 'token cuối', at: [10.4, 0.82], tone: 'blue', v: LAST },
    ]} />
    <Note y={296}>Trục đứng là mức khôi phục, chép vào câu mà Mary là người đưa</Note>
  </Fig>
);

export const WholeFig = () => {
  const main: ReadonlyArray<readonly [string, string, string, number, ToneName]> = [
    ['Tìm tên bị lặp', '7 head', 'tại "John" thứ hai', 14, 'orange'],
    ['Báo tránh tên đó', '4 head S-Inhibition', 'tại token cuối', 270, 'orange'],
    ['Chép tên còn lại', '3 head Name Mover', 'tại token cuối', 526, 'green'],
  ];
  return (
    <Fig h={272} label="Circuit IOI gồm 26 head. Bảy head tìm tên bị lặp, bốn S-Inhibition báo tránh tên đó, ba Name Mover chép tên còn lại ra Mary. Phụ thêm hai Previous Token, tám Backup Name Mover và hai Negative Name Mover">
      {main.map(([t, sub, where, x, tone], i) => (
        <g key={t}>
          <T x={x + 98} y={18} size={14} weight={600} color={MUTED}>{where}</T>
          <Box x={x} y={32} w={196} h={76} t={t} sub={sub} tone={tone} size={18} />
          <Arrow pts={[[x + 202, 70], [x + (i === 2 ? 244 : 250), 70]]} color={DEEP_BLUE} width={4} />
        </g>
      ))}
      <Box x={776} y={40} w={112} h={60} t="Mary" tone="blue" size={19} />
      {([['2 Previous Token', 'giúp induction head', 14, 196, 112], ['8 Backup Name Mover', 'làm thay khi cần', 468, 192, 594], ['2 Negative Name Mover', 'trừ bớt điểm', 676, 216, 832]] as const).map(([t, sub, x, w, ax]) => (
        <g key={t}>
          <Arrow pts={[[ax, 172], [ax, ax === 832 ? 106 : 114]]} dash="6 5" />
          <Box x={x} y={176} w={w} h={62} t={t} sub={sub} tone="gray" size={15} dash />
        </g>
      ))}
      <Note y={264}>Rút gọn từ hình 2 của Wang và cộng sự, 2022</Note>
    </Fig>
  );
};

export const FaithFig = () => (
  <Fig h={126} label="Hiệu logit khi dùng đủ 144 head là 3.56, khi chỉ giữ 26 head là 3.10">
    <Bars x={90} y={6} labelW={150} w={480} h={34} gap={12} full={3.56} best={1} tone="gray" bestTone="blue" items={[['Đủ 144 head', 3.56], ['Chỉ 26 head', 3.1]]} />
    <Note y={116}>Hiệu logit trung bình, Wang và cộng sự, 2022</Note>
  </Fig>
);

export const IOI_SLIDES = {
  'io-ask': slide(<>Ở câu này GPT-2 đoán <B>"Mary"</B>, và đoán đúng. Cả hai tên đều có trong câu, nên chép bừa một tên thì chưa đủ.</>, <AskFig />),
  'io-steps': slide(<>Ta có thể tự làm bài này bằng <B>ba bước</B>. Wang và cộng sự (2022) gọi bài toán là IOI (Indirect Object Identification), và tìm ra trong GPT-2 small các head làm việc theo ba bước đó.</>, <StepsFig />),
  'io-movers': slide(<>Ta đi ngược từ câu trả lời về. Ba head đẩy tên đúng lên nhiều nhất đều nhìn vào "Mary" rồi chép nó ra, gọi là <B>Name Mover Head</B>.</>, <MoversFig />),
  'io-steer': slide(<>Để biết ai bảo chúng tránh "John", ta lấy output của bốn head ở lớp 7 và 8 từ câu mà <B>Mary là người đưa</B>, chép sang câu này. Head 9.9 lập tức quay sang nhìn "John".</>, <SteerFig />),
  'io-inhibit': slide(<>Bốn head này đọc chữ "John" thứ hai và ghi vào token cuối tín hiệu <B>tránh tên này ra</B>. Chúng được gọi là <B>S-Inhibition Head</B>, S là người đưa (subject).</>, <InhibitFig />),
  'io-duplicate': slide(<>Ở chữ "John" thứ hai, head 3.0 nhìn thẳng về "John" thứ nhất. Induction head 5.5 nhìn chữ <B>đứng sau nó</B>, và nhờ vậy cũng báo được rằng tên đã lặp.</>, <DuplicateFig />),
  'io-move': slide(<>Ghép lại thì tín hiệu phải nằm ở "John" thứ hai trước, rồi sang token cuối <B>quanh lớp 7 và 8</B>. Đo từng lớp thì đúng như vậy.</>, <MoveFig />),
  'io-whole': slide(<>Đây là đường đi chính, từ chữ "John" thứ hai tới câu trả lời. Danh sách đầy đủ có <B>26 head</B>, chưa tới một phần năm của 144 head.</>, <WholeFig />),
  'io-faithful': slide(<>Giữ 26 head và thay output của mọi head còn lại bằng trung bình thì hiệu logit còn <B>87%</B>. Thước đo này gọi là <B>faithfulness</B>.</>, <FaithFig />),
  'io-predict': slide(<>Circuit loại tên bị lặp. Vậy nếu nhắc <B>cả hai tên hai lần</B> thì nó phải dễ nhầm. Đúng là GPT-2 nhầm nhiều hơn hẳn.</>, (
    <div>
      <Table size={17} head={['Thêm một câu ở giữa', 'Chọn nhầm người đưa']} rows={[['Không thêm', '0.7%'], ['Nhắc lại John, người đưa', '0.4%'], ['Nhắc lại Mary, người nhận', <Hot key="m" tone="orange">23.4%</Hot>]]} />
      <TableNote>Wang và cộng sự, 2022. Ví dụ khi nhắc lại Mary: "John and Mary went to the store. Mary had a good day. John gave a bottle of milk to"</TableNote>
    </div>
  )),
  'io-sources': slide(<>Circuit này chỉ nói về <B>attention head</B>. Vai trò của MLP trong bài toán chưa được nhóm tác giả giải thích.</>, (
    <Sources items={[
      ['Wang và cộng sự, 2022', 'Interpretability in the Wild'],
      ['McDougall và cộng sự, 2023', 'Copy Suppression, Comprehensively Understanding an Attention Head'],
    ]} />
  )),
};

// ── 4.6 Tìm circuit tự động ──

const PathFig = () => (
  <Fig h={272} label="Activation patching đổi vector mà mọi khối phía sau nhận từ head 8.6. Path patching chỉ đổi vector mà head 9.9 nhận, các khối khác giữ như cũ">
    {([[0, 'Activation patching', false], [470, 'Path patching', true]] as const).map(([x, t, one]) => (
      <g key={t}>
        <T x={x + 215} y={20} size={18} weight={800} color={DEEP_BLUE}>{t}</T>
        <Box x={x + 10} y={112} w={130} h={56} t="Head 8.6" tone="orange" size={17} />
        {['Head 9.9', 'Head 10.7', 'MLP 9'].map((n, i) => {
          const on = !one || i === 0;
          const y = 48 + i * 74;
          return (
            <g key={n}>
              <Arrow pts={[[x + 146, 140], [x + 276, y + 26]]} color={on ? TONES.orange.stroke : '#CBD5E1'} width={on ? 4 : 2.2} />
              <Box x={x + 282} y={y} w={138} h={52} t={n} sub={one ? (on ? 'nhận vector mới' : 'giữ như cũ') : undefined} tone={on ? 'orange' : 'gray'} size={16} />
            </g>
          );
        })}
      </g>
    ))}
    <path d="M 450 10 V 262" stroke="#E2E8F0" strokeWidth={2} />
  </Fig>
);

/** Toy graph pruned from the output backwards. Nodes: in, A, B, C, out. */
const NODES: Readonly<Record<string, readonly [number, number]>> = { 'vào': [24, 110], A: [84, 52], B: [104, 168], C: [168, 92], ra: [240, 110] };
const EDGES = [['vào', 'A'], ['vào', 'B'], ['A', 'B'], ['A', 'C'], ['B', 'C'], ['B', 'ra'], ['C', 'ra']] as const;

const AcdcFig = () => (
  <Fig h={262} label="Đồ thị nhỏ có bảy đường nối. Thử cắt đường từ B tới output, output gần như không đổi nên bỏ. Sau khi thử hết còn ba đường, vào tới A, A tới C, C tới output">
    {([['Ban đầu', 'mọi đường nối', 0], ['Thử cắt B → ra', 'output gần như không đổi, bỏ', 310], ['Khi thử hết', 'còn ba đường nối', 620]] as const).map(([t, sub, x], k) => (
      <g key={t}>
        <T x={x + 134} y={18} size={17} weight={800} color={DEEP_BLUE}>{t}</T>
        {EDGES.map(([a, b]) => {
          const [[x1, y1], [x2, y2]] = [NODES[a], NODES[b]];
          const d = Math.hypot(x2 - x1, y2 - y1);
          const [ux, uy] = [(x2 - x1) / d, (y2 - y1) / d];
          const cut = k === 1 && a === 'B' && b === 'ra';
          const kept = k === 2;
          if (kept && !['vàoA', 'AC', 'Cra'].includes(a + b)) return null;
          return <Arrow key={a + b} pts={[[x + x1 + ux * 25, y1 + uy * 25], [x + x2 - ux * 25, y2 - uy * 25]]} color={cut ? TONES.red.stroke : kept ? DEEP_BLUE : '#94A3B8'} width={cut || kept ? 3.4 : 2} dash={cut ? '6 5' : undefined} />;
        })}
        {Object.entries(NODES).map(([n, [nx, ny]]) => (
          <g key={n} opacity={k === 2 && n === 'B' ? 0.35 : 1}>
            <circle cx={x + nx} cy={ny} r={22} fill={k === 2 && n !== 'B' ? TONES.blue.fill : '#F1F5F9'} stroke={k === 2 && n !== 'B' ? DEEP_BLUE : '#94A3B8'} strokeWidth={1.8} />
            <T x={x + nx} y={ny + 5} size={15}>{n}</T>
          </g>
        ))}
        <T x={x + 134} y={226} size={15} weight={600} color={k === 1 ? TONES.red.text : MUTED}>{sub}</T>
      </g>
    ))}
    <Note y={256}>Đồ thị chỉ để minh họa</Note>
  </Fig>
);

const curve = (v: number) => 0.22 + 0.55 * v - 0.14 * v * v;

const TangentFig = () => (
  <Fig h={292} label="Hiệu logit thật là một đường cong. Gradient cho đường thẳng tiếp xúc tại câu hỏng, kéo tới câu sạch thì ra ước lượng gần với giá trị đo thật">
    <Plot x={170} y={30} w={480} h={200} xs={[0, 1.08]} ys={[0, 0.85]} yLabel="hiệu logit" curves={[{ f: curve }, { f: (v) => 0.22 + 0.55 * v, color: TONES.orange.stroke, dash: '8 6' }]} />
    <T x={170} y={252} size={15} color={TONES.orange.text}>vector hỏng</T>
    <T x={170 + 480 / 1.08} y={252} size={15} color={TONES.green.text}>vector sạch</T>
    <circle cx={170} cy={230 - (0.22 / 0.85) * 200} r={7} fill={DARK_INK} />
    <T x={184} y={208} anchor="start" size={14} weight={600} color={MUTED}>tính gradient ở đây</T>
    {([[0.77, 'ước lượng', 'orange', 0], [curve(1), 'đo thật', 'blue', 12]] as const).map(([v, t, tone, dy]) => (
      <g key={t}>
        <circle cx={170 + 480 / 1.08} cy={230 - (v / 0.85) * 200} r={8} fill={TONES[tone].stroke} />
        <T x={668} y={230 - (v / 0.85) * 200 + 4 + dy} anchor="start" size={17} weight={800} color={TONES[tone].text}>{t}</T>
      </g>
    ))}
    <Note y={284}>Hình chỉ để minh họa</Note>
  </Fig>
);

const EstimateFig = () => (
  <Fig h={196} label="Vector sạch 2, 1 trừ vector hỏng 1, 3 được 1, −2. Nhân vô hướng với gradient 0.5, −0.1 được 0.7">
    {([['vector sạch', ['2', '1'], 30, 'green'], ['vector hỏng', ['1', '3'], 210, 'orange'], ['phần chênh', ['1', '−2'], 390, 'blue'], ['gradient', ['0.5', '−0.1'], 570, 'gray']] as const).map(([t, v, x, tone]) => (
      <g key={t}>
        <T x={x + 60} y={22} color={TONES[tone].text}>{t}</T>
        <Vec x={x} y={36} v={v} tone={tone} />
      </g>
    ))}
    {([['−', 180], ['=', 360], ['·', 540], ['=', 720]] as const).map(([s, x]) => <T key={x} x={x} y={65} size={24}>{s}</T>)}
    <T x={796} y={67} size={26} weight={800} color={DEEP_BLUE}>0.7</T>
    <T x={450} y={126} size={18}>1 × 0.5 + (−2) × (−0.1) = 0.7</T>
    <Note y={172}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const AgreeFig = () => {
  const px = (v: number) => 110 + (v + 0.4) * 400;
  const py = (v: number) => 296 - (v + 0.4) * 400;
  return (
    <Fig h={350} label="Mỗi chấm là một head, trục ngang là mức khôi phục đo thật, trục dọc là ước lượng. Các chấm nằm sát đường chéo. Đo thật 144 lần chạy mất 124 giây, ước lượng mất 2.4 giây">
      <path d={`M 110 16 V 296 H ${px(0.3)}`} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
      <path d={`M ${px(-0.4)} ${py(-0.4)} L ${px(0.3)} ${py(0.3)}`} stroke="#94A3B8" strokeWidth={1.8} strokeDasharray="6 5" />
      {[-0.4, 0, 0.3].map((v) => <T key={v} x={px(v)} y={316} size={14} weight={600} color={MUTED}>{String(v).replace('-', '−')}</T>)}
      {[0, 0.3].map((v) => <T key={v} x={100} y={py(v) + 5} anchor="end" size={14} weight={600} color={MUTED}>{v}</T>)}
      <T x={px(0.3)} y={338} anchor="end" size={14} weight={600} color={MUTED}>đo thật</T>
      <T x={120} y={24} anchor="start" size={14} weight={600} color={MUTED}>ước lượng</T>
      <Dots data={ATTRIBUTION} px={px} py={py} named={{ '10.7': ['blue', 12, 18], '8.10': ['blue', 12, 2], '5.5': ['blue', 12, 12], '9.9': ['blue', -12, 0] }} />
      {([['Đo thật, 144 lần chạy', 124, '124 giây', 'gray'], ['Ước lượng, một lần tính gradient', 2.4, '2.4 giây', 'blue']] as const).map(([t, v, s, tone], i) => (
        <g key={t}>
          <T x={500} y={92 + i * 86} anchor="start" size={16}>{t}</T>
          <rect x={500} y={104 + i * 86} width={v * 2.3} height={30} rx={v > 10 ? 8 : 2} fill={TONES[tone].stroke} opacity={0.8} />
          <T x={510 + v * 2.3} y={125 + i * 86} anchor="start" size={18} weight={800} color={TONES[tone].text}>{s}</T>
        </g>
      ))}
      <T x={500} y={262} anchor="start" size={14} weight={500} color={MUTED}>32 câu, chạy trên CPU. Hệ số tương quan 0.99,</T>
      <T x={500} y={282} anchor="start" size={14} weight={500} color={MUTED}>mười head mạnh nhất trùng cả mười</T>
    </Fig>
  );
};

const FailFig = () => (
  <Fig h={302} label='Chép cả vector ở chữ John thứ hai. Đo thật ở các lớp đầu là 1.00, còn ước lượng bằng gradient chỉ quanh 0, cao nhất 0.41 ở lớp 6'>
    <LayerLines lo={-0.2} lines={[
      { t: 'đo thật', at: [2, 0.88], tone: 'blue', v: SUBJECT },
      { t: 'ước lượng', at: [2.4, 0.18], tone: 'orange', dash: '7 5', v: [-0.04, -0.03, 0.02, 0.05, 0.06, 0.23, 0.41, 0.34, 0.15, -0.13, -0.16, -0.09] },
    ]} />
    <Note y={296}>Trục đứng là mức khôi phục, cùng phép đo với bài 4.4</Note>
  </Fig>
);

export const DISCOVERY_SLIDES = {
  'dc-slow': slide(<>Muốn thử từng head thì chạy GPT-2 small 144 lần. Muốn thử từng <B>đường nối</B> giữa hai khối thì phải chạy khoảng 32 000 lần.</>, (
    <div>
      <Table size={17} head={['Thử từng', 'Số lần chạy']} rows={[['Head', '144'], ['Đường nối giữa hai khối', <Hot key="e" tone="orange">khoảng 32 000</Hot>]]} />
      <TableNote>Số đường nối theo Conmy và cộng sự, 2023</TableNote>
    </div>
  )),
  'dc-path': slide(<>Chép output của một head thì <B>mọi</B> khối phía sau đều đổi theo. <B>Path patching</B> chỉ cho một khối nhận vector mới, nên biết được hai khối có nối thẳng với nhau không.</>, <PathFig />),
  'dc-acdc': slide(<>ACDC đi ngược từ output và <B>thử cắt từng đường nối</B>. Nếu cắt mà output gần như không đổi thì bỏ hẳn, còn đổi nhiều thì giữ lại.</>, <AcdcFig />),
  'dc-found': slide(<>Đã có một circuit tìm bằng tay, giúp GPT-2 đoán năm kết thúc phải <B>lớn hơn</B> năm bắt đầu. ACDC tìm lại được cả năm loại thành phần của nó.</>, (
    <div>
      <Table size={17} head={['Mục', 'Kết quả']} rows={[
        ['Câu thử', '"The war lasted from 1517 to 15", đáp án đúng là từ 18 trở lên'],
        ['Giữ lại', <><Hot key="k">68</Hot> trong khoảng 32 000 đường nối, tất cả đều đã có trong kết quả tìm tay</>],
        ['Dễ bỏ sót', 'Các head trừ điểm, giống head 10.7'],
      ]} />
      <TableNote>Conmy và cộng sự, 2023</TableNote>
    </div>
  )),
  'dc-gradient': slide(<>ACDC vẫn phải chạy lại mô hình cho mỗi lần cắt. <B>Attribution patching</B> dùng <B>gradient</B> tại câu hỏng để đoán hiệu logit sẽ đổi bao nhiêu, không cần chạy lại.</>, <TangentFig />),
  'dc-estimate': slide(<>Gradient cho biết mỗi số trong vector nhích lên thì hiệu logit đổi bao nhiêu. Nhân nó với <B>phần chênh giữa hai câu</B> rồi cộng lại là ra ước lượng.</>, (
    <div className="space-y-5">
      <Formula tex="\text{ước lượng} = (\text{vector sạch} - \text{vector hỏng}) \cdot \text{gradient}" />
      <EstimateFig />
    </div>
  )),
  'dc-agree': slide(<>Ta chép output từng head trong bài IOI, đo thật rồi so với ước lượng. Hai cách gần như <B>trùng nhau</B>, mà ước lượng nhanh hơn nhiều.</>, <AgreeFig />),
  'dc-fail': slide(<>Giờ ta chép <B>cả vector</B> ở chữ "John" thứ hai. Đo thật thì câu trả lời trở về hẳn, còn ước lượng nói gần như không có gì. Thay đổi quá lớn thì đường thẳng không theo kịp đường cong.</>, <FailFig />),
  'dc-choose': slide(<>Syed và cộng sự (2023) chấm cả hai cách theo circuit đã tìm bằng tay. Ước lượng nhỉnh hơn ở hai bài và gần bằng ở bài thứ ba, nên hợp để <B>quét nhanh trước</B>, rồi mới đo thật những chỗ nổi lên.</>, (
    <div>
      <Table size={16} head={['Bài toán', 'Ước lượng bằng gradient', 'ACDC']} rows={[
        ['IOI', <Hot key="i">0.904</Hot>, '0.868'],
        ['Năm lớn hơn', <Hot key="g">0.896</Hot>, '0.849'],
        ['Docstring, viết chú thích hàm Python', '0.976', <Hot key="d">0.982</Hot>],
      ]} />
      <TableNote>Điểm AUC. 1 là xếp đúng mọi đường nối lên trước, 0.5 là xếp bừa. ACDC dùng thước đo KL</TableNote>
    </div>
  )),
  'dc-sources': slide(<>Phép so 144 head và phép chép cả vector được <B>đo bằng code</B> trên 32 câu IOI, các số khác lấy từ nguồn dưới đây.</>, (
    <Sources items={[
      ['Conmy và cộng sự, 2023', 'Towards Automated Circuit Discovery for Mechanistic Interpretability'],
      ['Syed và cộng sự, 2023', 'Attribution Patching Outperforms Automated Circuit Discovery'],
      ['Nanda, 2023', 'Attribution Patching, Activation Patching At Industrial Scale'],
      ['Wang và cộng sự, 2022', 'Interpretability in the Wild'],
    ]} />
  )),
};
