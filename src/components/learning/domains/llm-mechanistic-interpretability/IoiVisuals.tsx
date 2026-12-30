// Chapter 4, lessons 4.6 and 4.7: the IOI circuit.
// Numbers without a cited paper were measured on the 32 sentences of lab 4.8.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Fig, heat, MUTED, slide, Sources, T, Table, TONES, type ToneName } from '../deep-learning/transformer/kit';
import { LOOK_END, LOOK_S2 } from './causalData';
import { Hot, Known, LayerLines, Note, sentenceParts, TableNote } from './shared';

const IOI = sentenceParts(['When', 'Mary', 'and', 'John', 'went', 'to', 'the', 'store', ',', 'John', 'gave', 'a', 'drink', 'to']);
const [MARY, JOHN1, WENT, JOHN2, END] = [1, 3, 4, 9, 13];
const NAMES = { [MARY]: 'green', [JOHN1]: 'orange', [JOHN2]: 'orange' } as const;
const pct = (v: number) => `${(v * 100).toFixed(1)}%`;

// ── 4.6 Tìm ba nhóm head ──

const ProblemFig = () => (
  <Fig h={156} label="Câu When Mary and John went to the store, John gave a drink to, token kế tiếp còn trống">
    <IOI.SentenceRow y={20} tones={NAMES} />
    <Note y={82}>Khi Mary và John đến cửa hàng, John đưa đồ uống cho</Note>
    <T x={450} y={132} size={17}>Từ kế tiếp phải là <tspan fill={TONES.green.text} fontWeight={800}>Mary</tspan></T>
  </Fig>
);

export const AskFig = () => (
  <Fig h={194} label="Câu When Mary and John went to the store, John gave a drink to. GPT-2 đoán Mary 44.6%, John 6.0%">
    <IOI.SentenceRow y={4} tones={NAMES} />
    <Note y={64}>GPT-2 đoán token kế tiếp</Note>
    <Bars x={200} y={86} labelW={90} w={380} h={34} gap={12} full={0.5} best={0} tone="orange" bestTone="green" fmt={pct} items={[['Mary', 0.446], ['John', 0.06]]} />
  </Fig>
);

const STEPS = ['Tìm tên bị lặp', 'Loại tên đó', 'Nói tên còn lại'] as const;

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

const FOUND = [['7 head', 'Duplicate, Induction'], ['4 head', 'S-Inhibition'], ['3 head', 'Name Mover']] as const;

/** The three steps as boxes over the tokens they happen at. Boxes are filled from the answer backwards; `known` of them have been found. */
export const MapFig = ({ known, flat }: { known: 0 | 1 | 2 | 3; flat?: boolean }) => (
  <Fig h={196} label={`Bản đồ ba bước, đã tìm được ${known} trên 3 nhóm head`}>
    {STEPS.map((t, i) => {
      const x = 12 + i * 256;
      const done = i >= 3 - known;
      const fresh = !flat && known > 0 && i === 3 - known;
      return (
        <g key={t}>
          <T x={x + 98} y={22} size={14} weight={500} color={MUTED}>{i === 0 ? 'ở "John" thứ hai' : 'ở token cuối'}</T>
          <Box x={x} y={36} w={196} h={56} t={t} tone={fresh ? 'blue' : 'gray'} size={17} />
          <Arrow pts={[[x + 200, 64], [x + 252, 64]]} width={4} />
          <Box x={x} y={104} w={196} h={64} t={done ? FOUND[i][0] : '?'} sub={done ? FOUND[i][1] : undefined} tone={fresh ? 'blue' : done ? 'gray' : 'plain'} dash={!done} size={done ? 17 : 22} />
        </g>
      );
    })}
    <Box x={784} y={36} w={104} h={56} t="Mary" tone="green" size={18} />
    <Note y={190}>Hàng trên là việc cần làm, hàng dưới là nhóm head làm việc đó</Note>
  </Fig>
);

const DataFig = () => (
  <Fig h={196} label="Ba câu mẫu trong 32 câu, tên người đưa xuất hiện hai lần, tên người nhận một lần">
    {([['Peter', 'Sarah', 'store', 'a drink'], ['Emma', 'Peter', 'park', 'a ball'], ['Amy', 'Jack', 'office', 'a book']] as const).map(([r, g, place, thing], i) => (
      <text key={r + place} x={450} y={34 + i * 44} textAnchor="middle" fontSize={18} fill={DARK_INK}>
        When <tspan fill={TONES.green.text} fontWeight={800}>{r}</tspan> and <tspan fill={TONES.orange.text} fontWeight={800}>{g}</tspan> went to the {place}, <tspan fill={TONES.orange.text} fontWeight={800}>{g}</tspan> gave {thing} to
      </text>
    ))}
    <T x={340} y={176} size={16} weight={800} color={TONES.green.text}>người nhận</T>
    <T x={450} y={176} size={16} color={MUTED}>trừ</T>
    <T x={556} y={176} size={16} weight={800} color={TONES.orange.text}>người đưa</T>
    <path d="M 270 146 H 630" stroke="#E2E8F0" strokeWidth={2} />
  </Fig>
);

const MoversFig = () => (
  <Fig h={270} label="Mức đẩy hiệu logit của từng head. 9.9 đẩy 1.67, 9.6 đẩy 0.87, 10.0 đẩy 0.62, rồi tới 10.10 0.31 và 7.9 0.19">
    <Bars x={120} y={6} labelW={120} w={440} h={34} gap={12} full={1.67} best={[0, 1, 2]} tone="gray" bestTone="blue" fmt={(v) => `+${v.toFixed(2)}`} items={[['Head 9.9', 1.67], ['Head 9.6', 0.87], ['Head 10.0', 0.62], ['Head 10.10', 0.31], ['Head 7.9', 0.19]]} />
    <Note y={262}>Mỗi head tự nó đẩy hiệu logit bao nhiêu, trung bình 32 câu. Chỉ vẽ năm head đẩy lên mạnh nhất</Note>
  </Fig>
);

const MoverLookFig = () => (
  <Fig h={222} label="Từ token cuối, head 9.9 nhìn Mary 0.66 và nhìn John thứ nhất 0.11">
    <IOI.Look from={END} to={MARY} y={158} h={170} w={6} label="0.66" />
    <IOI.Look from={END} to={JOHN1} y={158} h={92} w={2} label="0.11" tone="orange" />
    <IOI.SentenceRow y={160} tones={{ ...NAMES, [END]: 'gray' }} fade />
    <T x={20} y={34} anchor="start" size={16}>head 9.9</T>
    <Note y={216}>Mức chú ý trung bình trên 32 câu, "Mary" là người nhận và "John" là người đưa</Note>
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
const TryFig = ({ data, named, note }: { data: ReadonlyArray<readonly number[]>; named: Readonly<Record<string, readonly [number, number]>>; note: string }) => {
  const px = (l: number, h: number) => 120 + l * 82 + h * 5.4;
  const py = (v: number) => 24 + (0.7 - v) * 560;
  return (
    <Fig h={270} label={`Mỗi chấm là một head ở lớp 0 đến 8. Chỉ các head ${Object.keys(named).join(', ')} làm 9.9 bớt nhìn người nhận`}>
      <path d={`M 104 20 V 214 H ${px(8, 11) + 24}`} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
      {[0.4, 0.5, 0.6].map((v) => <T key={v} x={94} y={py(v) + 5} anchor="end" size={14} weight={600} color={MUTED}>{v.toFixed(1)}</T>)}
      <path d={`M 104 ${py(0.66)} H ${px(8, 11) + 24}`} stroke="#94A3B8" strokeWidth={1.6} strokeDasharray="6 5" />
      <T x={px(8, 11) + 24} y={py(0.66) - 11} anchor="end" size={14} weight={500} color={MUTED}>mức khi không chép</T>
      {data.map((row, l) => row.map((v, h) => {
        const at = named[`${l}.${h}`];
        return (
          <g key={`${l}.${h}`}>
            <circle cx={px(l, h)} cy={py(v)} r={at ? 7 : 4.5} fill={at ? DEEP_BLUE : '#94A3B8'} opacity={at ? 1 : 0.5} />
            {at && <T x={px(l, h) + at[0]} y={py(v) + at[1]} anchor={at[0] < 0 ? 'end' : 'start'} size={16} weight={800} color={DEEP_BLUE}>{`${l}.${h}`}</T>}
          </g>
        );
      }))}
      {data.map((_, l) => <T key={l} x={px(l, 5.5)} y={234} size={14} weight={600} color={MUTED}>{`lớp ${l}`}</T>)}
      <Note y={262}>{note}</Note>
    </Fig>
  );
};

const InhibitFig = () => (
  <Fig h={250} label="Từ token cuối, head 8.6 nhìn John thứ hai 0.71, rồi ghi vào token cuối tín hiệu tránh John">
    <IOI.Look from={END} to={JOHN2} y={112} h={104} w={6} tone="orange" label="0.71" />
    <T x={IOI.tokenX(JOHN2) - 40} y={34} anchor="end" size={16}>head 8.6</T>
    <IOI.SentenceRow y={114} tones={{ [JOHN2]: 'orange', [END]: 'gray' }} fade />
    <Arrow pts={[[IOI.tokenX(END), 152], [IOI.tokenX(END), 184]]} color={TONES.orange.stroke} width={3.6} />
    <Box x={IOI.tokenX(END) - 190} y={188} w={210} h={46} t='ghi "tránh tên John"' tone="orange" size={16} />
    <Note x={330} y={206}>S là subject, người làm việc "đưa" trong câu</Note>
    <Note x={330} y={230}>Head 7.9, 8.10 và 7.3 cũng nhìn chỗ này 0.48, 0.40 và 0.19</Note>
  </Fig>
);

const QueryFig = () => (
  <Fig h={236} label="Head 9.9 nhìn người nhận 0.66 khi không chép. Chép vào query còn 0.06, chép vào key hay value vẫn 0.66">
    <Bars x={60} y={6} labelW={310} w={400} h={36} gap={12} full={0.7} best={1} tone="gray" bestTone="blue" items={[['Không chép', 0.66], ['Chỉ query nhận bản chép', 0.06], ['Chỉ key nhận bản chép', 0.66], ['Chỉ value nhận bản chép', 0.66]]} />
    <Note y={224}>Mức chú ý của 9.9 vào người nhận. Chép bốn head theo cách bình thường thì còn 0.08</Note>
  </Fig>
);

const ValueFig = () => (
  <Fig h={236} label="Hiệu logit 2.66 khi không chép. Chép vào query vẫn 2.66, chép vào key 2.62, chép vào value còn 1.40">
    <Bars x={60} y={6} labelW={310} w={400} h={36} gap={12} full={2.8} best={3} tone="gray" bestTone="blue" items={[['Không chép', 2.66], ['Chỉ query của 8.6 nhận bản chép', 2.66], ['Chỉ key của 8.6 nhận bản chép', 2.62], ['Chỉ value của 8.6 nhận bản chép', 1.4]]} />
    <Note y={224}>Chép vào value thì 8.6 vẫn nhìn "John" thứ hai 0.71. Đây là V-composition ở bài 3.2</Note>
  </Fig>
);

const DuplicateFig = () => (
  <Fig h={202} label="Từ chữ John thứ hai, head 3.0 nhìn chữ John thứ nhất 0.67">
    <IOI.Look from={JOHN2} to={JOHN1} y={132} h={128} w={6} tone="orange" label="0.67" />
    <T x={20} y={34} anchor="start" size={16}>head 3.0</T>
    <IOI.SentenceRow y={134} tones={{ [JOHN1]: 'orange', [JOHN2]: 'orange' }} fade />
    <Note y={196}>Mức chú ý trung bình trên 32 câu</Note>
  </Fig>
);

const InductionFig = () => (
  <Fig h={232} label="Từ chữ John thứ hai, induction head 5.5 nhìn chữ đứng ngay sau John thứ nhất 0.72">
    <IOI.Look from={JOHN2} to={WENT} y={132} h={116} w={6} label="0.72" tone="sky" />
    <T x={20} y={34} anchor="start" size={16}>head 5.5</T>
    <IOI.SentenceRow y={134} tones={{ [JOHN1]: 'orange', [WENT]: 'sky', [JOHN2]: 'orange' }} fade />
    <path d={`M ${IOI.tokenX(JOHN1)} 172 V 184 H ${IOI.tokenX(WENT)} V 172`} fill="none" stroke="#94A3B8" strokeWidth={2} />
    <T x={(IOI.tokenX(JOHN1) + IOI.tokenX(WENT)) / 2} y={204} size={14} weight={500} color={MUTED}>chữ đứng ngay sau</T>
    <T x={620} y={204} size={14} weight={500} color={MUTED}>Ở câu đảo vai, chữ được nhìn là chữ đứng sau "Mary"</T>
  </Fig>
);

/** Recovery when the whole residual stream of one token is copied from the original into the swapped sentence. */
export const SUBJECT = [1, 1, 1, 1, 1, 0.97, 0.97, 0.91, 0.63, 0.06, 0.01, 0.01];
const LAST = [0, 0, 0, 0, 0, 0, 0, 0.02, 0.32, 0.91, 0.96, 0.96];

const MoveFig = () => (
  <Fig h={302} label='Mức khôi phục khi chép cả vector của một token. Ở chữ John thứ hai là 1.00 tới lớp 4 rồi rơi xuống 0.06 trước lớp 9. Ở token cuối thì ngược lại, từ 0 lên 0.91'>
    <LayerLines band={{ from: 7, to: 9, t: 'bốn S-Inhibition Head ở lớp 7 và 8' }} lines={[
      { t: '"John" thứ hai', at: [2, 0.88], tone: 'orange', v: SUBJECT },
      { t: 'token cuối', at: [10.4, 0.82], tone: 'blue', v: LAST },
    ]} />
    <Note y={296}>Trục đứng là mức khôi phục khi chép vector trên residual stream từ câu gốc sang câu đảo vai</Note>
  </Fig>
);

export const IOI_SLIDES = {
  'io-ask': slide(<>Mary và John tới cửa hàng, rồi John đưa đồ uống cho ai đó. Người đọc biết ngay người nhận là <B>Mary</B>, vì John là người đưa.</>, <ProblemFig />),
  'io-odd': slide(<>GPT-2 cũng chọn "Mary". Điều lạ là "John" xuất hiện tới hai lần, nên nếu nó chỉ chép tên <B>gặp nhiều nhất</B> thì đã chọn sai. Nó phải làm gì đó khôn hơn.</>, <AskFig />),
  'io-steps': slide(<>Ta tự làm được bài này bằng ba bước đơn giản. Wang và cộng sự (2022) gọi nó là bài toán <B>IOI</B>, rồi hỏi GPT-2 có làm giống ba bước này không.</>, <StepsFig />),
  'io-plan': slide(<>Ta sẽ <B>đi ngược từ câu trả lời</B>. Trước hết tìm head đẩy "Mary" lên, sau đó tìm head gửi tín hiệu cho chúng, rồi lùi thêm một bước nữa.</>, <MapFig known={0} />),
  'io-data': slide(<>Một câu thì dễ gặp may rủi, nên ta đo trên 32 câu cùng kiểu, mỗi câu một cặp tên. Thước đo là logit của <B>người nhận trừ người đưa</B>, trung bình là 2.66.</>, <DataFig />),
  'io-movers': slide(<>Bài 2.4 cho biết cách tính xem mỗi head tự nó đẩy câu trả lời bao nhiêu. Ở đây <B>ba head</B> đẩy người nhận lên mạnh nhất, đều nằm ở lớp 9 và 10.</>, <MoversFig />),
  'io-mover-look': slide(<>Ở token cuối, head 9.9 nhìn nhiều nhất vào người nhận rồi chép tên đó ra. Hai head kia cũng vậy, nên cả nhóm gọi là <B>Name Mover Head</B>, head chuyển tên.</>, <MoverLookFig />),
  'io-map1': slide(<>Vậy là ô cuối cùng đã có tên. Ta lùi lại một bước và hỏi, ai cho 9.9 biết phải <B>nhìn "Mary" mà không nhìn "John"</B>?</>, <MapFig known={1} />),
  'io-swap': slide(<>Để tìm tín hiệu đó, ta cần một cặp câu chỉ khác nhau ở <B>người đưa</B>. Ta đổi "John" thứ hai thành "Mary", và GPT-2 cũng đổi câu trả lời sang "John".</>, <SwapFig />),
  'io-swap-look': slide(<>Ở câu đảo vai, 9.9 quay sang nhìn "John". Hai tên vẫn đứng nguyên chỗ, nên phải có <B>một tín hiệu khác</B> báo cho 9.9 biết nên tránh tên nào.</>, (
    <LooksFig note="Mức chú ý của head 9.9 từ token cuối, trung bình 32 câu" hot={1} rows={[['Câu gốc', 'John đưa', 0.66, 0.11], ['Câu đảo vai', 'Mary đưa', 0.08, 0.72]]} />
  )),
  'io-try': slide(<>Ta chạy câu gốc và chép output của từng head ở token cuối từ câu đảo vai sang, mỗi lần một head. Chỉ <B>bốn head</B> làm 9.9 bớt nhìn người nhận một cách rõ rệt.</>, (
    <TryFig data={LOOK_END} named={{ '7.3': [-12, 6], '7.9': [-12, 6], '8.6': [-12, 6], '8.10': [12, 6] }} note="Trục đứng là mức chú ý của 9.9 vào người nhận sau khi chép. Mỗi chấm là một head" />
  )),
  'io-four': slide(<>Chép cả bốn head cùng lúc thì 9.9 nhìn <B>gần giống hệt câu đảo vai</B>, dù nó vẫn đang đọc câu gốc. GPT-2 cũng đổi câu trả lời sang "John".</>, (
    <LooksFig note="Hiệu logit của ba lần chạy lần lượt là 2.66, −2.85 và −2.71" hot={2} rows={[['Câu gốc', 'John đưa', 0.66, 0.11], ['Câu đảo vai', 'Mary đưa', 0.08, 0.72], ['Câu gốc, chép bốn head', 'từ câu đảo vai', 0.08, 0.67]]} />
  )),
  'io-inhibit': slide(<>Bốn head này nhìn chữ "John" thứ hai rồi ghi vào token cuối tín hiệu "tránh tên này". Vì vậy chúng được gọi là <B>S-Inhibition Head</B>, head ức chế người đưa.</>, <InhibitFig />),
  'io-query': slide(<>Ta cho bản chép của bốn head tới riêng query, key hoặc value của 9.9. Chỉ khi tới <B>query</B> thì 9.9 mới đổi chỗ nhìn. Đây là Q-composition ở bài 3.2.</>, <QueryFig />),
  'io-map2': slide(<>Ô giữa đã có tên. Câu nào cũng có một tên bị lặp, nên trước đó phải có head ghi vào chữ "John" thứ hai rằng <B>tên bị lặp là "John"</B>.</>, <MapFig known={2} />),
  'io-s2': slide(<>Ta làm lại phép thử lúc nãy, nhưng chép ở <B>chữ "John" thứ hai</B> thay vì token cuối. Lần này ba head nổi lên, là 5.5, 3.0 và 6.9.</>, (
    <TryFig data={LOOK_S2} named={{ '5.5': [12, 6], '3.0': [12, 6], '6.9': [12, 6] }} note="Trục đứng là mức chú ý của 9.9 vào người nhận sau khi chép. Mỗi chấm là một head" />
  )),
  'io-duplicate': slide(<>Head 3.0 dễ hiểu nhất. Từ "John" thứ hai, nó nhìn thẳng về "John" thứ nhất, nên cho biết <B>tên bị lặp là "John"</B>. Loại này gọi là Duplicate Token Head.</>, <DuplicateFig />),
  'io-induction': slide(<>Head 5.5 và 6.9 là induction head ở câu Oliver. Chúng nhìn chữ đứng sau lần nhắc trước của tên, nên tên bị lặp đổi thì <B>chỗ nhìn cũng đổi theo</B>.</>, <InductionFig />),
  'io-value': slide(<>Tin "John bị lặp" tới head 8.6 qua phần nào? Ta chép ba head vừa tìm vào riêng query, key hoặc value của 8.6, và chỉ <B>value</B> làm hiệu logit giảm mạnh.</>, <ValueFig />),
  'io-map3': slide(<>Cả ba ô đã có tên và <B>khớp với ba bước</B> ta tự làm. Wang và cộng sự còn xếp vào nhóm đầu bốn head yếu hơn, nên ô này có 7 head.</>, <MapFig known={3} />),
  'io-move': slide(<>Nếu bản đồ đúng, tín hiệu phải nằm ở "John" thứ hai trước, rồi sang token cuối quanh lớp 7 và 8. Lần này chép từ câu gốc sang câu đảo vai, ta thấy <B>đúng như vậy</B>.</>, <MoveFig />),
  'io-known': slide(<>Hai mũi tên đầu đã được thử bằng phép chép, mũi tên cuối thì đo bằng mức đẩy. Nhưng ta <B>chưa biết bản đồ đã đủ chưa</B>.</>, (
    <Known rows={[
      ['Ba nhóm head làm ba bước, từ tìm tên lặp tới chép tên còn lại', 'Tắt từng nhóm thì GPT-2 hỏng tới mức nào'],
      ['S-Inhibition Head điều khiển query của Name Mover Head', 'Còn head nào khác tham gia'],
      ['Tín hiệu đi từ "John" thứ hai sang token cuối ở lớp 7 và 8', 'Chỉ giữ các head này thì có làm được bài không'],
    ]} />
  )),
  'io-sources': slide(<>Circuit này do Wang và cộng sự tìm ra. Các số trong bài do khóa học <B>đo lại trên 32 câu</B>, nên có thể lệch với bài báo.</>, (
    <Sources items={[
      ['Wang và cộng sự, 2022', 'Interpretability in the Wild'],
    ]} />
  )),
};

// ── 4.7 Kiểm lại ──

const GroupsFig = () => (
  <Fig h={234} label="Hiệu logit khi tắt từng nhóm. Không tắt 2.66, tắt nhóm tìm tên lặp −0.06, tắt S-Inhibition 0.03, tắt Name Mover 2.18">
    <Bars x={60} y={6} labelW={330} w={380} h={36} gap={12} full={2.66} best={3} tone="gray" bestTone="orange" fmt={(v) => (v === 0 ? '−0.06' : v.toFixed(2))} items={[['Không tắt', 2.66], ['Tắt 7 head tìm tên lặp', 0], ['Tắt 4 S-Inhibition Head', 0.03], ['Tắt 3 Name Mover Head', 2.18]]} />
    <Note y={226}>Hiệu logit trung bình 32 câu. Tắt là điền output trung bình ở các câu không có tên nào lặp lại</Note>
  </Fig>
);

const ExpectFig = () => (
  <Fig h={156} label="Ba Name Mover đẩy tổng cộng 3.16, nhưng tắt chúng thì hiệu logit chỉ giảm 0.48">
    <Bars x={60} y={6} labelW={330} w={400} h={40} gap={18} full={3.16} best={1} tone="gray" bestTone="blue" items={[['Ba head này đẩy', 3.16], ['Tắt chúng, hiệu logit giảm', 0.48]]} />
    <Note y={146}>Đơn vị là hiệu logit, trung bình 32 câu</Note>
  </Fig>
);

const NegativeFig = () => (
  <Fig h={226} label="Head 9.9 và 10.7 cùng nhìn Mary 0.66. Head 9.9 đẩy Mary lên 1.67, head 10.7 kéo xuống 1.12">
    <T x={360} y={20} size={15} weight={500} color={MUTED}>nhìn "Mary"</T>
    <T x={660} y={20} size={15} weight={500} color={MUTED}>đẩy hiệu logit</T>
    <path d="M 640 34 V 190" stroke="#94A3B8" strokeWidth={1.8} />
    {([['Head 9.9', 1.67, 'gray'], ['Head 10.7', -1.12, 'blue']] as const).map(([h, v, tone], i) => {
      const y = 44 + i * 78;
      const w = Math.abs(v) * 110;
      return (
        <g key={h}>
          <T x={220} y={y + 32} anchor="end" size={18} weight={800} color={i ? DEEP_BLUE : undefined}>{h}</T>
          <rect x={290} y={y + 4} width={140} height={44} rx={12} fill={heat(0.66)} />
          <T x={360} y={y + 33} size={19} weight={800} color="#FFFFFF">0.66</T>
          <rect x={v > 0 ? 640 : 640 - w} y={y + 6} width={w} height={40} rx={8} fill={TONES[tone].stroke} opacity={0.8} />
          <T x={v > 0 ? 650 + w : 652} y={y + 33} anchor="start" size={18} weight={800} color={TONES[tone].text}>{v > 0 ? '+1.67' : '−1.12'}</T>
        </g>
      );
    })}
    <Note y={218}>Head 11.10 cũng vậy, kéo xuống 0.34</Note>
  </Fig>
);

/** Running total of the logit difference after three heads are switched off. */
const LedgerFig = () => {
  const steps: ReadonlyArray<readonly [string, number, number, ToneName]> = [
    ['ban đầu', 0, 2.66, 'gray'], ['3 Name Mover', 2.66, -0.46, 'orange'], ['10.7 thôi kéo', -0.46, 0.72, 'blue'], ['8 head đẩy thêm', 0.72, 1.99, 'blue'], ['các phần còn lại', 1.99, 2.18, 'gray'], ['sau khi tắt', 0, 2.18, 'gray'],
  ];
  const py = (v: number) => 186 - v * 56;
  const by = ['2.66', '−3.12', '+1.18', '+1.28', '+0.19', '2.18'];
  return (
    <Fig h={288} label="Hiệu logit 2.66, mất ba Name Mover trừ 3.12, head 10.7 thôi kéo xuống cộng 1.18, tám head dự phòng cộng 1.28, phần còn lại cộng 0.19, còn 2.18">
      <path d={`M 30 ${py(0)} H 880`} stroke="#94A3B8" strokeWidth={1.8} />
      {steps.map(([t, a, b, tone], i) => {
        const x = 46 + i * 142;
        const top = Math.min(py(a), py(b));
        return (
          <g key={t}>
            <rect x={x} y={top} width={96} height={Math.abs(py(a) - py(b))} rx={7} fill={TONES[tone].stroke} opacity={0.78} />
            <T x={x + 48} y={i === 1 ? py(-0.46) + 20 : top - 9} size={17} weight={800} color={TONES[tone].text}>{by[i]}</T>
            <T x={x + 48} y={250} size={14} weight={600} color={MUTED}>{t}</T>
            {i < 5 && <path d={`M ${x + 96} ${py(b)} H ${x + 142}`} stroke="#94A3B8" strokeWidth={1.4} strokeDasharray="4 4" />}
          </g>
        );
      })}
      <Note y={280}>Mất 3.12 thay vì 3.16, vì sau khi điền trung bình ba head này vẫn đẩy 0.04</Note>
    </Fig>
  );
};

const BackupPushFig = () => (
  <Fig h={246} label="Mức đẩy của ba head dự phòng trước và sau khi tắt Name Mover. 10.10 từ 0.31 lên 0.69, 11.2 từ −0.15 lên 0.22, 10.2 từ 0.02 lên 0.31">
    <path d="M 340 30 V 208" stroke="#94A3B8" strokeWidth={1.8} />
    {([['Head 10.10', 0.31, 0.69], ['Head 11.2', -0.15, 0.22], ['Head 10.2', 0.02, 0.31]] as const).map(([h, a, b], i) => {
      const y = 52 + i * 62;
      const px = (v: number) => 340 + v * 560;
      return (
        <g key={h}>
          <T x={220} y={y + 6} anchor="end" size={17} weight={800}>{h}</T>
          <Arrow pts={[[px(a) + 9, y], [px(b) - 11, y]]} color={DEEP_BLUE} width={4} />
          <circle cx={px(a)} cy={y} r={8} fill="#94A3B8" />
          <circle cx={px(b)} cy={y} r={9} fill={DEEP_BLUE} />
          <T x={px(a) + (i === 2 ? 22 : -2)} y={y - 15} size={15} weight={600} color={MUTED}>{a.toFixed(2).replace('-', '−')}</T>
          <T x={px(b) + 18} y={y + 6} anchor="start" size={17} weight={800} color={DEEP_BLUE}>{b.toFixed(2)}</T>
        </g>
      );
    })}
    <Note y={238}>Ba trong tám head dự phòng. Xám là mức đẩy trước khi tắt ba Name Mover, xanh là sau khi tắt</Note>
  </Fig>
);

export const WholeFig = () => {
  const main: ReadonlyArray<readonly [string, string, string, number, ToneName]> = [
    ['Tìm tên bị lặp', '7 head', 'ở "John" thứ hai', 14, 'gray'],
    ['Loại tên đó', '4 S-Inhibition', 'ở token cuối', 270, 'gray'],
    ['Nói tên còn lại', '3 Name Mover', 'ở token cuối', 526, 'gray'],
  ];
  return (
    <Fig h={272} label="Circuit IOI gồm 26 head. Bảy head tìm tên bị lặp, bốn S-Inhibition báo tránh tên đó, ba Name Mover chép tên còn lại ra Mary. Phụ thêm hai Previous Token, tám Backup Name Mover và hai Negative Name Mover">
      {main.map(([t, sub, where, x, tone], i) => (
        <g key={t}>
          <T x={x + 98} y={18} size={14} weight={600} color={MUTED}>{where}</T>
          <Box x={x} y={32} w={196} h={76} t={t} sub={sub} tone={tone} size={18} />
          <Arrow pts={[[x + 202, 70], [x + (i === 2 ? 244 : 250), 70]]} color="#94A3B8" width={4} />
        </g>
      ))}
      <Box x={776} y={40} w={112} h={60} t="Mary" tone="green" size={19} />
      {([['2 Previous Token', 'ghi "từ trước là gì"', 14, 196, 112], ['8 Backup Name Mover', 'làm thay khi cần', 468, 192, 594], ['2 Negative Name Mover', 'kéo xuống bớt', 676, 216, 832]] as const).map(([t, sub, x, w, ax]) => (
        <g key={t}>
          <Arrow pts={[[ax, 172], [ax, ax === 832 ? 106 : 114]]} dash="6 5" color={DEEP_BLUE} />
          <Box x={x} y={176} w={w} h={62} t={t} sub={sub} tone="blue" size={15} />
        </g>
      ))}
      <Note y={264}>Rút gọn từ hình 2 của Wang và cộng sự, 2022</Note>
    </Fig>
  );
};

const FaithFig = () => (
  <Fig h={190} label="Đủ 144 head hiệu logit 2.66, chỉ giữ 26 head của circuit 2.08, chỉ giữ 26 head ngẫu nhiên 0.05">
    <Bars x={60} y={6} labelW={330} w={380} h={36} gap={12} full={2.66} best={1} tone="gray" bestTone="blue" items={[['Đủ 144 head', 2.66], ['Chỉ 26 head của circuit', 2.08], ['Chỉ 26 head khác, ngẫu nhiên', 0.05]]} />
    <Note y={180}>Hiệu logit trung bình 32 câu. Thử ngẫu nhiên thêm hai lần được 0.12 và −0.02</Note>
  </Fig>
);

const PredictFig = () => (
  <Fig h={226} label="Câu thêm một lần nhắc Mary ở giữa. Giờ cả hai tên đều xuất hiện hai lần, nên bước tìm tên bị lặp không còn chỉ ra riêng John">
    {([['Câu thường', [['John', 'orange'], ['Mary', 'green'], ['John', 'orange']], 'chỉ "John" bị lặp'], ['Nhắc thêm "Mary"', [['John', 'orange'], ['Mary', 'green'], ['Mary', 'green'], ['John', 'orange']], 'cả hai tên đều lặp']] as const).map(([t, names, note], i) => (
      <g key={t}>
        <T x={236} y={52 + i * 82} anchor="end" size={17}>{t}</T>
        {names.map(([n, tone], j) => <Box key={j} x={262 + j * 104} y={24 + i * 82} w={92} h={46} t={n} tone={tone} size={17} />)}
        <T x={702} y={52 + i * 82} anchor="start" size={16} weight={800} color={i ? DEEP_BLUE : MUTED}>{note}</T>
      </g>
    ))}
    <T x={450} y={192} size={16} weight={500}>"John and Mary went to the store. Mary had a good day. John gave a bottle of milk to"</T>
    <Note y={218}>John và Mary đến cửa hàng. Mary có một ngày vui. John đưa chai sữa cho</Note>
  </Fig>
);

const LessFig = () => (
  <Fig h={190} label="Khi ba Name Mover còn chạy, Mary đã được đẩy lên nên 10.7 kéo xuống. Khi tắt chúng, không còn gì để kéo">
    {([['Ba Name Mover còn chạy', '"Mary" đang được đẩy lên', '10.7 kéo xuống 1.12', true], ['Ba Name Mover bị tắt', '"Mary" chưa được đẩy lên', '10.7 gần như không kéo', false]] as const).map(([a, b, c, on], i) => (
      <g key={a}>
        <Box x={14} y={16 + i * 76} w={246} h={54} t={a} tone="gray" size={16} />
        <Arrow pts={[[266, 43 + i * 76], [314, 43 + i * 76]]} />
        <Box x={320} y={16 + i * 76} w={250} h={54} t={b} tone={on ? 'green' : 'plain'} size={16} />
        <Arrow pts={[[576, 43 + i * 76], [624, 43 + i * 76]]} />
        <Box x={630} y={16 + i * 76} w={256} h={54} t={c} tone={on ? 'gray' : 'blue'} size={16} />
      </g>
    ))}
    <Note y={182}>Mức đẩy của 10.7 đo được là −1.12 trước khi tắt và 0.06 sau khi tắt</Note>
  </Fig>
);

export const IOI_CHECK_SLIDES = {
  'iv-open': slide(<>Bài trước tìm ra ba nhóm head bằng cách chép qua lại giữa hai câu. Một bản đồ nghe hợp lý vẫn có thể sai hoặc thiếu, nên bài này <B>thử làm hỏng nó</B>.</>, <MapFig known={3} flat />),
  'iv-groups': slide(<>Tắt một trong hai nhóm đầu thì GPT-2 chỉ còn đoán bừa giữa hai tên. Nhưng tắt ba Name Mover, nhóm nói ra câu trả lời, thì <B>gần như không sao</B>.</>, <GroupsFig />),
  'iv-odd': slide(<>Điều này lạ, vì ba head đó đẩy người nhận lên tổng cộng 3.16. Tắt chúng đi, ta chờ hiệu logit giảm cỡ đó, nhưng nó <B>chỉ giảm 0.48</B>. Phần còn lại ở đâu ra?</>, <ExpectFig />),
  'iv-ledger': slide(<>Ta đo lại mức đẩy của mọi head sau khi tắt. Phần bị mất được bù bởi <B>hai nguồn</B>, một head thôi kéo xuống, và một nhóm head khác đẩy mạnh hơn trước.</>, <LedgerFig />),
  'iv-negative': slide(<>Nguồn thứ nhất là head 10.7. Nó cũng nhìn "Mary" như 9.9, nhưng <B>kéo "Mary" xuống</B>. Nhóm này gọi là Negative Name Mover, giống head chặn 11.10 ở bài 2.7.</>, <NegativeFig />),
  'iv-less': slide(<>Head chặn chỉ kéo xuống thứ mà các head trước đã đẩy lên. Ba Name Mover tắt rồi, "Mary" chưa được đẩy lên, nên 10.7 <B>không còn gì để kéo</B>.</>, <LessFig />),
  'iv-backup': slide(<>Nguồn thứ hai là tám head bình thường đẩy yếu, có head còn kéo nhẹ xuống. Name Mover bị tắt thì chúng đẩy mạnh hơn hẳn, nên gọi là <B>Backup Name Mover</B>.</>, <BackupPushFig />),
  'iv-lesson': slide(<>Vì vậy tắt một nhóm mà câu trả lời vẫn còn thì <B>chưa thể nói nhóm đó vô ích</B>. Có thể phần khác của mô hình đã bù vào.</>, (
    <div>
      <Table size={17} head={['Tắt', 'Hiệu logit', 'Chọn đúng']} rows={[
        ['Không tắt', '2.66', '100%'],
        ['3 Name Mover', '2.18', '94%'],
        ['3 Name Mover và 8 head dự phòng', <Hot key="b">1.09</Hot>, <Hot key="c">81%</Hot>],
      ]} />
      <TableNote>Vẫn còn 1.09, phần lớn nhờ head 10.7 thôi kéo xuống</TableNote>
    </div>
  )),
  'iv-whole': slide(<>Thêm ba nhóm phụ, circuit đầy đủ có <B>26 head</B>, chưa tới một phần năm của 144 head. Hai Previous Token Head ghi "từ trước là gì" cho induction head, như ở bài 3.1.</>, <WholeFig />),
  'iv-faithful': slide(<>Giờ thử ngược lại, chỉ giữ 26 head này và tắt mọi head khác. Hiệu logit còn 78% so với ban đầu. Tỉ lệ này gọi là <B>faithfulness</B>, circuit làm lại được bao nhiêu phần việc.</>, <FaithFig />),
  'iv-predict': slide(<>Hiểu cách làm rồi thì phải đoán được <B>khi nào GPT-2 nhầm</B>. Bước đầu là tìm tên bị lặp, vậy nếu cả hai tên đều lặp thì bước đó không chỉ ra được ai.</>, <PredictFig />),
  'iv-predicted': slide(<>Wang và cộng sự (2022) đã thử, và đoán đúng. Nhắc thêm tên người nhận thì GPT-2 nhầm <B>23.4% số câu</B>, còn nhắc thêm tên người đưa thì không sao.</>, (
    <Fig h={190} label="Tỉ lệ chọn nhầm người đưa. Không thêm gì 0.7%, nhắc thêm người đưa 0.4%, nhắc thêm người nhận 23.4%">
      <Bars x={60} y={6} labelW={330} w={380} h={36} gap={12} full={25} best={2} tone="gray" bestTone="blue" fmt={(v) => `${v}%`} items={[['Không thêm gì', 0.7], ['Nhắc thêm người đưa', 0.4], ['Nhắc thêm người nhận', 23.4]]} />
      <Note y={180}>Tỉ lệ câu mà GPT-2 chọn nhầm người đưa. Wang và cộng sự, 2022</Note>
    </Fig>
  )),
  'iv-known': slide(<>Circuit này qua được ba phép thử, là tắt từng nhóm, chỉ giữ lại circuit, và đoán trước câu làm GPT-2 nhầm. Nó vẫn <B>chưa phải lời giải thích đầy đủ</B>.</>, (
    <Known rows={[
      ['Tắt hai nhóm đầu thì GPT-2 chọn bừa', 'Vì sao lại có sẵn head dự phòng'],
      ['26 head giữ được 78% hiệu logit', '22% còn lại nằm ở đâu, và MLP làm gì'],
      ['Đoán trước được kiểu câu làm GPT-2 nhầm', 'Tìm bằng tay lâu như vậy, có cách nào nhanh hơn không'],
    ]} />
  )),
  'iv-sources': slide(<>Wang và cộng sự báo faithfulness 87%, với cách tắt chi tiết hơn tới từng token, nên <B>không so trực tiếp</B> được với 78% của khóa học.</>, (
    <Sources items={[
      ['Wang và cộng sự, 2022', 'Interpretability in the Wild'],
      ['McDougall và cộng sự, 2023', 'Copy Suppression, Comprehensively Understanding an Attention Head'],
    ]} />
  )),
};
