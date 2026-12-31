// Lesson 4.10: which head reads which, one connection at a time, then a program that does it for the whole model.
// Numbers without a cited paper were measured on the 32 sentences of lab 4.9.
import { Arrow, B, Bars, Box, DEEP_BLUE, Fig, MUTED, slide, Sources, T, Table, TONES } from '../llm-ai-engineering/transformer/kit';
import { END, IOI, JOHN2 } from './IoiVisuals';
import { Hot, Note } from './shared';

type Way = 'new' | 'old' | 'ask' | 'proven' | 'dim';
type Col = { t: readonly [string, string]; v?: number; dash?: boolean; hot?: boolean };
const WAY: Readonly<Record<Way, readonly [string, number]>> = { new: [TONES.orange.stroke, 4.4], ask: [TONES.orange.stroke, 4.4], old: ['#CBD5E1', 2.6], proven: [DEEP_BLUE, 5], dim: ['#E2E8F0', 2.4] };

/** The anchor of pages 1 to 6: heads 8.6 and 9.9 at the last token, the MLP between them, and how much 9.9 looks at "Mary".
 *  A column without `v` has not been measured; a dashed one is a prediction. */
const PairFig = ({ direct, detour, cols, note, label }: { direct: Way; detour?: Way; cols: readonly Col[]; note?: string; label: string }) => (
  <Fig h={320} label={label}>
    <IOI.SentenceRow y={4} tones={{ [END]: 'blue' }} fade />
    <Arrow pts={[[156, 122], [376, 122]]} color={WAY[direct][0]} width={WAY[direct][1]} />
    {detour && (
      <g>
        <Arrow pts={[[96, 150], [96, 232], [176, 232]]} color={WAY[detour][0]} width={WAY[detour][1]} />
        <Arrow pts={[[356, 232], [436, 232], [436, 152]]} color={WAY[detour][0]} width={WAY[detour][1]} />
        <Box x={182} y={206} w={168} h={52} t="MLP lớp 8" sub={detour === 'old' ? 'nhận vector cũ' : detour === 'ask' ? 'nhận vector mới' : undefined} tone={detour === 'ask' ? 'orange' : 'gray'} size={16} />
        {detour === 'ask' && <Box x={408} y={178} w={56} h={30} rx={9} t="??" dash size={17} />}
      </g>
    )}
    {(direct === 'ask' || direct === 'new') && <Box x={232} y={106} w={56} h={32} rx={9} t="??" dash size={17} />}
    <Box x={36} y={96} w={120} h={52} t="Head 8.6" tone={direct === 'proven' ? 'blue' : 'orange'} size={17} />
    <Box x={382} y={96} w={120} h={52} t="Head 9.9" tone={direct === 'proven' ? 'blue' : 'plain'} size={17} />
    <T x={714} y={68} size={15}>9.9 nhìn "Mary"</T>
    <path d="M 536 246 H 892" stroke="#94A3B8" strokeWidth={1.8} />
    {cols.map(({ t, v, dash, hot }, i) => {
      const x = 714 + (i - (cols.length - 1) / 2) * 94;
      const h = (v ?? 0.5) * 205;
      return (
        <g key={t.join()}>
          {v === undefined
            ? <Box x={x - 26} y={200} w={52} h={40} t="??" dash size={18} />
            : <rect x={x - 26} y={245 - h} width={52} height={h} rx={7} fill={dash ? '#FFFFFF' : hot ? DEEP_BLUE : '#A9B8CC'} stroke={dash ? '#94A3B8' : 'none'} strokeWidth={1.8} strokeDasharray="6 5" />}
          {v !== undefined && <T x={x} y={236 - h} size={17} weight={800} color={hot ? DEEP_BLUE : MUTED}>{v.toFixed(2)}</T>}
          <T x={x} y={266} size={14} weight={hot ? 800 : 600} color={hot ? DEEP_BLUE : MUTED}>{t[0]}</T>
          <T x={x} y={284} size={14} weight={hot ? 800 : 600} color={hot ? DEEP_BLUE : MUTED}>{t[1]}</T>
        </g>
      );
    })}
    {note && <Note y={312}>{note}</Note>}
  </Fig>
);

const ORIGINAL: Col = { t: ['câu gốc', ''], v: 0.66 };

/** What 9.9 reads against what every other block reads. */
const OwnCopyFig = () => (
  <Fig h={214} label="Head 9.9 đọc phần các khối khác ghi cộng phần mới của 8.6. Khối khác đọc cùng tổng đó nhưng với phần cũ của 8.6">
    {([['Head 9.9 đọc', '8.6 ghi "tránh Mary"', 'phần mới', 'orange'], ['Mọi khối khác đọc', '8.6 ghi "tránh John"', 'phần cũ', 'gray']] as const).map(([t, wrote, sub, tone], i) => (
      <g key={t}>
        <T x={196} y={50 + i * 92} anchor="end" size={17} weight={i ? 600 : 800}>{t}</T>
        <Box x={220} y={14 + i * 92} w={270} h={60} t="mọi thứ các khối khác ghi" tone="gray" size={16} />
        <T x={516} y={53 + i * 92} size={24}>+</T>
        <Box x={542} y={14 + i * 92} w={270} h={60} t={wrote} sub={sub} tone={tone} size={16} strong={!i} />
      </g>
    ))}
    <Note y={208}>Hai hàng chỉ khác nhau ở phần của 8.6. Câu đảo vai là câu "Mary" đưa đồ uống</Note>
  </Fig>
);

type EdgeId = '3.0>8.6' | '5.5>8.6' | '3.0>9.9' | '5.5>9.9' | '8.6>9.9' | '8.6>out' | '9.9>out';
const NODES = [['3.0', 96, 62, 'thấy tên bị lặp', 40], ['5.5', 96, 198, 'thấy tên bị lặp', 40], ['8.6', 370, 130, 'báo tránh "John"', 40], ['9.9', 620, 62, 'chép "Mary"', -32], ['output', 834, 130, '', 0]] as const;
/** How much the logit difference changes when one connection is cut (uncut it is 2.66), its path, and where its number sits. */
const EDGES: Readonly<Record<EdgeId, { by: string; pts: ReadonlyArray<readonly [number, number]>; at: readonly [number, number] }>> = {
  '3.0>8.6': { by: '0.19', pts: [[130, 70], [334, 122]], at: [222, 93] },
  '5.5>8.6': { by: '0.80', pts: [[130, 190], [334, 138]], at: [222, 167] },
  '3.0>9.9': { by: 'dưới 0.02', pts: [[130, 54], [584, 54]], at: [370, 54] },
  '5.5>9.9': { by: '0.03', pts: [[130, 208], [560, 208], [614, 88]], at: [370, 208] },
  '8.6>9.9': { by: '0.53', pts: [[404, 120], [586, 72]], at: [488, 98] },
  '8.6>out': { by: '0.06', pts: [[404, 130], [784, 130]], at: [690, 130] },
  '9.9>out': { by: '4.00', pts: [[654, 72], [788, 114]], at: [724, 94] },
};
const IDS = Object.keys(EDGES) as EdgeId[];
const STRONG: readonly EdgeId[] = ['9.9>out', '5.5>8.6', '8.6>9.9', '3.0>8.6'];

/** The anchor of pages 7 to 12: four heads, the output, and the seven connections between them. Connections outside `known` show ??. */
const GraphFig = ({ known, lit = [], gone = [], out, note }: { known: readonly EdgeId[]; lit?: readonly EdgeId[]; gone?: readonly EdgeId[]; out?: string; note: string }) => {
  const shown = IDS.filter((e) => !gone.includes(e));
  return (
    <Fig h={352} label={`Head 3.0, 5.5, 8.6, 9.9 và output nối với nhau. ${shown.map((e) => `${e.replace('>', ' tới ')} ${known.includes(e) ? `đổi ${EDGES[e].by}` : 'chưa biết'}`).join(', ')}`}>
      <IOI.SentenceRow y={4} tones={{ [JOHN2]: 'orange', [END]: 'blue' }} fade />
      <g transform="translate(0 74)">
        <T x={96} y={16} size={14} weight={700} color={TONES.orange.text}>ở "John" thứ hai</T>
        <T x={430} y={16} size={14} weight={700} color={DEEP_BLUE}>ở token cuối</T>
        {shown.map((e) => <Arrow key={e} pts={EDGES[e].pts} color={lit.includes(e) ? DEEP_BLUE : '#B6C2D2'} width={lit.includes(e) ? 4 : 2.4} />)}
        {shown.map((e) => {
          const { by, at: [x, y] } = EDGES[e];
          const on = lit.includes(e);
          const w = by.length > 4 ? 86 : 50;
          return known.includes(e)
            ? <g key={e}><rect x={x - w / 2} y={y - 13} width={w} height={26} rx={8} fill="#FFFFFF" /><T x={x} y={y + 6} size={16} weight={800} color={on ? DEEP_BLUE : MUTED}>{by}</T></g>
            : <Box key={e} x={x - 22} y={y - 13} w={44} h={26} rx={8} t="??" dash size={15} />;
        })}
        {NODES.map(([t, x, y, job, dy]) => (
          <g key={t}>
            <Box x={x - (dy ? 34 : 46)} y={y - 22} w={dy ? 68 : 92} h={44} rx={14} t={t} tone={dy ? 'green' : 'plain'} size={17} />
            {job && <T x={x} y={y + dy} size={14} weight={500} color={MUTED}>{job}</T>}
          </g>
        ))}
        {out && <T x={892} y={176} anchor="end" size={14} weight={700} color={DEEP_BLUE}>{out}</T>}
      </g>
      <Note y={344}>{note}</Note>
    </Fig>
  );
};

/** The same replacement for 9.9, once for everyone downstream and once for the output only. */
const NoCoverFig = () => (
  <Fig h={286} label="Chép cả output của 9.9 thì 10.7 đọc được vector mới và thôi kéo xuống, hiệu logit đổi 1.25. Cắt riêng đường 9.9 tới output thì 10.7 đọc vector cũ và vẫn kéo xuống, hiệu logit đổi 4.00">
    {([['Chép cả output', 'của 9.9', 'thấy vector mới', 'thôi kéo xuống', '1.25'], ['Chỉ cắt đường', '9.9 tới output', 'thấy vector cũ', 'vẫn kéo xuống', '4.00']] as const).map(([a, b, sees, does, by], i) => {
      const y = 12 + i * 132;
      const c = i ? '#B6C2D2' : TONES.orange.stroke;
      return (
        <g key={a}>
          <T x={150} y={y + 40} anchor="end" size={16}>{a}</T>
          <T x={150} y={y + 62} anchor="end" size={16}>{b}</T>
          <Box x={180} y={y + 4} w={90} h={44} t="9.9" tone="orange" size={17} />
          <Arrow pts={[[276, y + 18], [634, y + 18]]} color={TONES.orange.stroke} width={4} />
          <Arrow pts={[[276, y + 40], [394, y + 74]]} color={c} width={3} />
          <T x={300} y={y + 84} size={14} weight={600} color={i ? MUTED : TONES.orange.text}>{sees}</T>
          <Box x={400} y={y + 52} w={150} h={52} t="10.7" sub={does} tone={i ? 'gray' : 'orange'} size={16} />
          <Arrow pts={[[556, y + 74], [648, y + 44]]} color={c} width={3} />
          <Box x={640} y={y + 4} w={100} h={40} t="output" size={16} />
          <T x={820} y={y + 20} size={14} weight={600} color={MUTED}>hiệu logit đổi</T>
          <T x={820} y={y + 54} size={26} weight={800} color={i ? DEEP_BLUE : TONES.orange.text}>{by}</T>
        </g>
      );
    })}
    <path d="M 20 134 H 880" stroke="#E2E8F0" strokeWidth={2} />
    <Note y={280}>Cả hai lần 9.9 đều nhận vector của câu đảo vai. Mức đẩy của 10.7 từ −1.12 thành +0.63 ở hàng trên</Note>
  </Fig>
);

const CountFig = () => (
  <Fig h={258} label="Trước head 9.9 có 1 embedding, 108 head và 9 MLP, tổng cộng 118 khối. Nhân với query, key và value được 354 đường tới riêng 9.9. Cả mô hình khoảng 32 nghìn đường">
    <T x={124} y={20} size={15} color={MUTED}>đứng trước 9.9</T>
    {([['1', 'embedding'], ['108', 'head'], ['9', 'MLP']] as const).map(([n, t], i) => <Box key={t} x={24} y={34 + i * 48} w={200} h={40} t={`${n} ${t}`} tone="gray" size={16} />)}
    <Arrow pts={[[232, 102], [282, 102]]} width={3} />
    <Box x={290} y={70} w={130} h={64} t="118 khối" tone="gray" size={18} />
    <T x={448} y={110} size={24}>×</T>
    <T x={546} y={20} size={15} color={MUTED}>9.9 đọc ba lần</T>
    {['query', 'key', 'value'].map((t, i) => <Box key={t} x={476} y={34 + i * 48} w={140} h={40} t={t} tone={(['amber', 'pink', 'teal'] as const)[i]} size={16} />)}
    <T x={644} y={110} size={24}>=</T>
    <T x={764} y={104} size={32} weight={800} color={DEEP_BLUE}>354</T>
    <T x={764} y={130} size={16} color={DEEP_BLUE}>đường tới riêng 9.9</T>
    <path d="M 24 194 H 876" stroke="#E2E8F0" strokeWidth={2} />
    <T x={450} y={228} size={17}>144 head, 12 MLP và output cộng lại ≈ <tspan fontWeight={800} fill={DEEP_BLUE}>32 000 đường</tspan></T>
    <Note y={252}>Đồ thị nhỏ ở các trang trước gộp query, key, value làm một</Note>
  </Fig>
);

const LoopFig = () => (
  <Fig h={196} label="Cắt một đường, đo câu trả lời đổi bao nhiêu, dưới ngưỡng thì bỏ và trên ngưỡng thì giữ, rồi sang đường kế tiếp">
    {([['Cắt một đường', 'bắt đầu từ output'], ['Đo câu trả lời', 'đổi bao nhiêu'], ['So với ngưỡng', 'dưới thì bỏ, trên thì giữ']] as const).map(([t, sub], i) => (
      <g key={t}>
        <Box x={30 + i * 296} y={14} w={248} h={70} t={t} sub={sub} tone={i === 2 ? 'blue' : 'gray'} size={17} />
        {i < 2 && <Arrow pts={[[284 + i * 296, 49], [320 + i * 296, 49]]} width={3} />}
      </g>
    ))}
    <Arrow pts={[[746, 90], [746, 138], [154, 138], [154, 92]]} color={DEEP_BLUE} width={3} />
    <T x={450} y={128} size={16} weight={800} color={DEEP_BLUE}>sang đường kế tiếp</T>
    <Note y={186}>ACDC viết tắt của Automatic Circuit DisCovery. Đi hết mọi đường thì những đường còn giữ lại là circuit</Note>
  </Fig>
);

const YearFig = () => (
  <Fig h={236} label="The war lasted from the year 1732 to the year 17. Hai chữ số kế tiếp phải lớn hơn 32. ACDC giữ 68 trong khoảng 32 nghìn đường, tất cả đều có trong circuit tìm bằng tay">
    <T x={450} y={26} size={19}>The war lasted from the year 17<tspan fill={TONES.orange.text} fontWeight={800}>32</tspan> to the year 17<tspan fill={TONES.green.text} fontWeight={800}>__</tspan></T>
    <T x={450} y={52} size={14} weight={500} color={MUTED}>Cuộc chiến kéo dài từ năm 1732 tới năm 17__, nên hai chữ số sau phải lớn hơn 32</T>
    <rect x={60} y={92} width={780} height={42} rx={10} fill="#E2E8F0" />
    <rect x={60} y={92} width={5} height={42} rx={2} fill={DEEP_BLUE} />
    <T x={450} y={119} size={17} color={MUTED}>khoảng 32 000 đường</T>
    <Arrow pts={[[62, 172], [62, 140]]} color={DEEP_BLUE} width={3} />
    <T x={78} y={178} anchor="start" size={18} weight={800} color={DEEP_BLUE}>68 đường được giữ, khoảng 0.2%</T>
    <Note y={224}>Theo Conmy và cộng sự, 2023. Kết quả này cho biết máy không giữ thừa, chưa cho biết nó có bỏ sót không</Note>
  </Fig>
);

export const DISCOVERY_SLIDES = {
  'dc-ask': slide(<>Bài 4.7 chép output của 8.6 từ câu đảo vai sang, và 9.9 nhìn "Mary" ít hẳn đi. Vậy 9.9 <B>đọc thẳng</B> điều 8.6 ghi, hay đọc qua khối khác?</>, (
    <PairFig direct="ask" cols={[ORIGINAL, { t: ['chép', '8.6'], v: 0.42, hot: true }]} label="Chép output của 8.6 thì 9.9 nhìn Mary từ 0.66 còn 0.42. Chưa biết 9.9 có đọc thẳng 8.6 không" note="Cả hai head đều ghi ở token cuối, chữ đang sáng trong prompt" />
  )),
  'dc-two': slide(<>Giữa hai head này chỉ có MLP của lớp 8. Lần chép đó đổi <B>cả hai đường</B>, đường thẳng và đường qua MLP, nên chưa biết đường nào làm 9.9 đổi chỗ nhìn.</>, (
    <PairFig direct="ask" detour="ask" cols={[ORIGINAL, { t: ['đổi cả', 'hai đường'], v: 0.42, hot: true }]} label="Từ 8.6 tới 9.9 có hai đường, đường thẳng và đường qua MLP lớp 8. Lần chép trước đổi cả hai" note="Các head khác của lớp 8 chạy song song với 8.6 nên không đọc được nó" />
  )),
  'dc-one': slide(<>Lần này chỉ 9.9 nhận vector của câu đảo vai, còn MLP lớp 8 và mọi khối khác vẫn nhận vector cũ. Cách chép riêng một đường này gọi là <B>path patching</B>.</>, (
    <PairFig direct="new" detour="old" cols={[ORIGINAL, { t: ['đổi cả', 'hai đường'], v: 0.42 }, { t: ['chỉ', 'đường thẳng'] }]} label="Chỉ đổi đường thẳng từ 8.6 tới 9.9, MLP lớp 8 nhận vector cũ. Chưa biết 9.9 nhìn Mary bao nhiêu" />
  )),
  'dc-own': slide(<>Residual stream là tổng của mọi thứ đã ghi. Ngay trước khi 9.9 đọc, ta lấy phần cũ của 8.6 ra khỏi tổng và <B>thay phần mới vào</B>, chỉ trong bản 9.9 đọc.</>, <OwnCopyFig />),
  'dc-guess': slide(<>Nếu 9.9 đọc thẳng 8.6 thì chỉ đổi đường này cũng đủ kéo nó xuống <B>gần 0.42</B> như trước. Nếu nó đọc qua MLP thì nó vẫn nhìn "Mary" cỡ 0.66.</>, (
    <PairFig direct="new" detour="old" cols={[{ t: ['nếu', 'đọc thẳng'], v: 0.42, dash: true }, { t: ['nếu đọc', 'qua MLP'], v: 0.66, dash: true }]} label="Nếu đọc thẳng thì 9.9 nhìn Mary khoảng 0.42. Nếu đọc qua MLP thì vẫn khoảng 0.66" note="Cột nét đứt là điều ta chờ thấy, chưa phải số đo" />
  )),
  'dc-direct': slide(<>Đo được <B>0.40</B>, gần bằng lần chép cả hai đường. Vậy 9.9 đọc thẳng điều 8.6 ghi, còn MLP lớp 8 gần như không giúp gì vào việc này.</>, (
    <PairFig direct="proven" detour="dim" cols={[ORIGINAL, { t: ['đổi cả', 'hai đường'], v: 0.42 }, { t: ['chỉ', 'đường thẳng'], v: 0.4, hot: true }, { t: ['chỉ đường', 'qua MLP'], v: 0.66 }]} label="Câu gốc 0.66, đổi cả hai đường 0.42, chỉ đường thẳng 0.40, chỉ đường qua MLP 0.66" note="Chỉ đổi đường qua MLP thì 9.9 vẫn nhìn như ở câu gốc" />
  )),
  'dc-graph': slide(<>Làm tiếp với bốn head quen thuộc của bài 4.7. Giữa chúng và output có <B>bảy đường</B>, ta cắt từng đường, tức là cho riêng nó mang vector của câu đảo vai.</>, (
    <GraphFig known={['8.6>9.9']} lit={['8.6>9.9']} note="Số là hiệu logit đổi bao nhiêu khi cắt. Cắt 8.6 tới 9.9 thì từ 2.66 còn 2.13. Hình các khối nối nhau như vậy gọi là đồ thị" />
  )),
  'dc-output': slide(<>Ta đi ngược từ câu trả lời. Cắt đường 9.9 tới output thì hiệu logit từ 2.66 xuống −1.34, vì 9.9 giờ <B>đẩy "John"</B> thay cho "Mary".</>, (
    <GraphFig known={['8.6>9.9', '9.9>out']} lit={['9.9>out']} out='"Mary" thành "John"' note="Đổi tới 4.00 là điều lạ, vì bài 4.8 tắt cả ba Name Mover mà chỉ mất 0.48, nhờ phần khác bù vào" />
  )),
  'dc-cover': slide(<>Chép cả output của 9.9 thì hiệu logit chỉ đổi 1.25, vì 10.7 thấy vậy và thôi kéo xuống, như ở bài 4.8. Cắt một đường thì 10.7 <B>vẫn đọc vector cũ</B>, nên không bù.</>, <NoCoverFig />),
  'dc-all': slide(<>Đi ngược tiếp tới hai head đầu. Hai đường tới 8.6 đổi 0.80 và 0.19, còn ba đường <B>bỏ qua một chặng</B> thì gần như không đổi gì.</>, (
    <GraphFig known={IDS} lit={STRONG} note="8.6 còn báo cho những head không vẽ ở đây. Ví dụ cắt đường 8.6 tới 10.0 thì hiệu logit đổi 0.31" />
  )),
  'dc-kept': slide(<>Ta đặt một <B>ngưỡng</B> là 0.1 và bỏ mọi đường đổi ít hơn. Bốn đường còn lại vẽ ra đúng bản đồ đã tìm bằng tay ở bài 4.7.</>, (
    <GraphFig known={IDS} gone={['3.0>9.9', '5.5>9.9', '8.6>out']} lit={STRONG} note="Cắt cả ba đường kia cùng lúc, hiệu logit vẫn còn 2.68" />
  )),
  'dc-tradeoff': slide(<>Kết quả phụ thuộc vào ngưỡng. Ngưỡng cao thì mất những đường yếu mà có thật, như 3.0 tới 8.6. Ngưỡng thấp thì <B>giữ quá nhiều</B>, khó đọc.</>, (
    <Table size={17} head={['Ngưỡng', 'Số đường giữ lại', 'Mất đường 3.0 → 8.6']} rows={[['0.05', '5 trong 7', 'không'], ['0.1', <Hot key="a">4 trong 7</Hot>, 'không'], ['0.3', '3 trong 7', 'có'], ['1', '1 trong 7', 'có']]} />
  )),
  'dc-count': slide(<>Bốn head có bảy đường, còn cả GPT-2 thì sao? Riêng 9.9 đã đọc 118 khối đứng trước, mỗi khối qua query, key và value. Cộng hết lại được <B>khoảng 32 000 đường</B>.</>, <CountFig />),
  'dc-acdc': slide(<>Conmy và cộng sự (2023) để máy làm đúng việc ta vừa làm, đi ngược từ output và cắt <B>lần lượt từng đường</B>. Cách này tên là ACDC.</>, <LoopFig />),
  'dc-found': slide(<>Để kiểm, họ cho ACDC tìm lại circuit chọn năm mà Hanna và cộng sự (2023) đã tìm bằng tay. Nó giữ 68 đường, và <B>cả 68</B> đều có trong circuit đó.</>, <YearFig />),
  'dc-slow': slide(<>ACDC phải chạy lại mô hình cho từng đường. Với 32 000 đường, máy của khóa học mất cỡ <B>tám tiếng rưỡi</B>. Bài sau tìm cách đoán trước mà không phải chạy từng lần.</>, (
    <Fig h={176} label="Chép 144 head mất 136 giây. Cắt 32 nghìn đường ước tính mất khoảng 8.5 giờ">
      <Bars x={60} y={12} labelW={230} w={400} h={42} gap={20} full={30600} best={1} tone="gray" bestTone="orange" fmt={(v) => (v > 1000 ? 'khoảng 8.5 giờ' : `${v} giây`)} items={[['Chép 144 head', 136], ['Cắt 32 000 đường', 30600]]} />
      <Note y={146}>Ước tính, nếu cắt một đường lâu bằng chép một head</Note>
      <Note y={168}>Máy chỉ nói đường nào cần, không nói đường đó mang thông tin gì</Note>
    </Fig>
  )),
  'dc-sources': slide(<>Các số trên đồ thị nhỏ do khóa học đo trên 32 câu IOI. Kết quả của ACDC và circuit về năm lấy từ <B>các nguồn sau</B>.</>, (
    <Sources items={[
      ['Conmy và cộng sự, 2023', 'Towards Automated Circuit Discovery for Mechanistic Interpretability'],
      ['Hanna và cộng sự, 2023', 'How does GPT-2 compute greater-than?'],
      ['Wang và cộng sự, 2022', 'Interpretability in the Wild'],
    ]} />
  )),
};
