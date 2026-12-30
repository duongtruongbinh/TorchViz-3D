// Chapter 4, lesson 4.12: causal tracing on one prompt. Every page keeps the same map (six tokens, twelve layers) and one measure, the probability of "Apple".
// Measured on GPT-2 small, averages over 64 samples of noise on "Steve" and "Jobs".
// A block that is held writes its mean over eight other names (Bill Gates, Tim Cook, …), like the mean ablation of lesson 4.1.
import { Arrow, B, Box, DEEP_BLUE, Fig, heat, MUTED, Plus, slide, Sources, T, Table, TONES, type ToneName } from '../deep-learning/transformer/kit';
import { Hot, Note } from './shared';

const WORDS = ['Steve', 'Jobs', 'was', 'the', 'founder', 'of'] as const;
const [NAME, OF] = [1, 5];
const LAYERS = Array.from({ length: 12 }, (_, l) => l);

const cx = (l: number) => 188 + l * 42;
const rowY = (i: number) => 32 + i * 36;
const LANE = 260;

/** Probability of "Apple" in percent when one clean vector is put back before layer 0 to 11. The other four tokens stay under 1%. */
const AT_JOBS = [2.3, 4.2, 46.5, 45.4, 44.4, 39.4, 23.5, 15.4, 10.5, 5.9, 3.2, 0.4];
const AT_OF = [0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.7, 1.9, 4, 13.9, 24.4, 64.5];

type CellLook = 'clean' | 'plain' | 'bad' | 'again' | 'quiet';
const LOOKS: Record<CellLook, { fill: string; stroke: string; w: number; dash?: string }> = {
  clean: { fill: '#CFE6C8', stroke: '#4E8A4B', w: 2.8 },
  plain: { fill: '#FFFFFF', stroke: '#CBD5E1', w: 1.6 },
  bad: { fill: '#FDEBD3', stroke: '#F3C48F', w: 1.4 },
  again: { fill: '#F6FBF4', stroke: '#7FB27A', w: 1.6, dash: '4 3' },
  quiet: { fill: '#F1F5F9', stroke: '#E2E8F0', w: 1.2 },
};

type Mark = readonly [row: number, layer: number];

/** Look of every vector when the name carries noise and the vectors in `back` are clean again. */
const afterNoise = (back: readonly Mark[] = []) => (i: number, l: number): CellLook => {
  if (back.some(([r, c]) => r === i && c === l)) return 'clean';
  if (back.some(([r, c]) => i >= r && l > c)) return 'again';
  return i > NAME && l === 0 ? 'plain' : 'bad';
};

type BarItem = { v?: number; say?: string; t?: readonly string[]; tone?: ToneName; guess?: boolean };

/** Up to three columns with the probability of "Apple". No `v` draws a question mark. */
const AppleBars = ({ items }: { items: readonly BarItem[] }) => {
  const base = 246;
  const h = (v: number) => Math.max(3, v * 2.75);
  const pitch = items.length === 2 ? 86 : 68;
  const x0 = 797 - ((items.length - 1) * pitch) / 2;
  return (
    <g>
      <T x={797} y={18} size={16} weight={800}>"Apple"</T>
      <path d={`M 704 ${base} H 890`} stroke="#94A3B8" strokeWidth={1.8} />
      {items.map(({ v, say, t, tone = 'blue', guess }, i) => {
        const x = x0 + i * pitch;
        const c = tone === 'blue' ? DEEP_BLUE : TONES[tone].stroke;
        return (
          <g key={i}>
            {v === undefined
              ? <Box x={x - 26} y={base - 92} w={52} h={86} t="??" size={22} dash />
              : (
                <g>
                  <rect x={x - 23} y={base - h(v)} width={46} height={h(v)} rx={Math.min(6, h(v) / 2)} fill={guess ? '#FFFFFF' : c} stroke={guess ? c : 'none'} strokeWidth={2} strokeDasharray={guess ? '5 4' : undefined} opacity={guess || tone === 'blue' ? 1 : 0.65} />
                  <T x={x} y={base - h(v) - 9} size={tone === 'blue' ? 19 : 16} weight={800} color={tone === 'blue' ? DEEP_BLUE : TONES[tone].text}>{say ?? `${v}%`}</T>
                </g>
              )}
            {t?.map((line, k) => <T key={line} x={x} y={base + 19 + k * 17} size={14} weight={tone === 'blue' ? 800 : 600} color={tone === 'blue' ? DEEP_BLUE : MUTED}>{line}</T>)}
          </g>
        );
      })}
    </g>
  );
};

/** The blocks of one kind that write into "Jobs", one per layer, drawn between the vectors before and after them. From layer `cut` on they are held at their mean. `idle` draws blocks that have not run. */
const Lane = ({ cut, kind = 'MLP', lit, idle, tag }: { idle?: boolean; cut?: number; kind?: 'MLP' | 'Attention'; lit?: readonly [number, number]; tag?: string }) => {
  const c = TONES[kind === 'MLP' ? 'orange' : 'green'];
  return (
    <g>
      <T x={158} y={LANE + 17} anchor="end" size={14} weight={800} color={c.text}>{kind} ở "Jobs"</T>
      {LAYERS.map((l) => {
        const x = cx(l) + 21;
        const held = cut !== undefined && l >= cut;
        return (
          <g key={l} opacity={lit && (l < lit[0] || l > lit[1]) ? 0.25 : 1}>
            <rect x={x - 15} y={LANE} width={30} height={24} rx={6} fill={held || idle ? '#FFFFFF' : c.fill} stroke={held ? TONES.red.stroke : c.stroke} strokeWidth={1.8} strokeDasharray={held ? '4 3' : undefined} />
            {held && <path d={`M ${x - 6} ${LANE + 6} l 12 12 M ${x + 6} ${LANE + 6} l -12 12`} stroke={TONES.red.stroke} strokeWidth={2.4} />}
          </g>
        );
      })}
      {tag && <T x={lit ? cx((lit[0] + lit[1]) / 2) + 21 : cx(((cut ?? 0) + 11) / 2) + 21} y={LANE + 42} size={14} weight={700} color={cut === undefined ? c.text : TONES.red.text}>{tag}</T>}
    </g>
  );
};

type MapProps = {
  label: string; look: (i: number, l: number) => CellLook; bars: readonly BarItem[]; noise?: boolean; note?: string; h?: number;
  values?: boolean; dim?: boolean; lane?: React.ReactNode; children?: React.ReactNode;
};

/** The figure that stays still for the whole lesson. A cell is the vector of one token just before one layer. */
const TraceMap = ({ label, look, bars, noise = true, note, h = 330, values, dim, lane, children }: MapProps) => (
  <Fig h={h} label={label}>
    <T x={158} y={20} anchor="end" size={14} weight={600} color={MUTED}>trước lớp</T>
    {LAYERS.map((l) => <T key={l} x={cx(l)} y={20} size={14} weight={600} color={MUTED}>{l}</T>)}
    {WORDS.map((w, i) => {
      const named = i <= NAME;
      return (
        <g key={w} opacity={dim && i !== NAME ? 0.3 : 1}>
          <Box x={8} y={rowY(i)} w={90} h={30} rx={10} t={w} tone={noise && named ? 'orange' : 'plain'} />
          {noise && named && <T x={133} y={rowY(i) + 20} size={14} weight={700} color={TONES.orange.text}>+ nhiễu</T>}
          {LAYERS.map((l) => {
            const c = LOOKS[look(i, l)];
            const v = i === NAME ? AT_JOBS[l] : i === OF ? AT_OF[l] : 0;
            const hot = values && v >= 1;
            return (
              <g key={l}>
                <rect x={cx(l) - 19} y={rowY(i)} width={38} height={30} rx={7} fill={hot ? heat(v / 70) : c.fill} stroke={hot ? 'none' : c.stroke} strokeWidth={c.w} strokeDasharray={c.dash} />
                {hot && <T x={cx(l)} y={rowY(i) + 20} size={14} weight={700} color={v > 60 ? '#FFFFFF' : undefined}>{v < 10 ? v : Math.round(v)}</T>}
              </g>
            );
          })}
        </g>
      );
    })}
    {lane}
    <AppleBars items={bars} />
    {children}
    {note && <Note y={h - 10}>{note}</Note>}
  </Fig>
);

// ── Trọng số vẫn nguyên ──

const WeightsFig = () => (
  <Fig h={226} label="Tên có nhiễu và tên sạch chạy qua cùng 12 lớp với cùng trọng số. Có nhiễu thì Apple 0.2%, sạch thì 69.4%">
    <Box x={350} y={14} w={230} h={166} t="12 lớp" sub="cùng một bộ trọng số" tone="gray" size={19} />
    {([['Steve Jobs + nhiễu', '0.2%', 'orange', 26], ['Steve Jobs', '69.4%', 'green', 112]] as const).map(([t, out, tone, y]) => (
      <g key={t}>
        <Box x={30} y={y} w={230} h={56} t={t} tone={tone} size={17} />
        <Arrow pts={[[268, y + 28], [342, y + 28]]} width={3} />
        <Arrow pts={[[588, y + 28], [660, y + 28]]} width={3} />
        <T x={676} y={y + 34} anchor="start" size={17}>"Apple" <tspan fontWeight={800} fill={TONES[tone].text}>{out}</tspan></T>
      </g>
    ))}
    <Note y={214}>Phần còn lại của prompt, "was the founder of", giống hệt nhau ở hai lần chạy</Note>
  </Fig>
);

// ── Trong vector có gì, và hai khả năng ──

const InsideFig = () => (
  <Fig h={256} label="Vector ở Jobs trước lớp 2 bằng embedding cộng Attention 0, MLP 0, Attention 1, MLP 1. MLP 2 chưa chạy">
    <T x={450} y={22} size={16} weight={800} color={TONES.green.text}>Vector ở "Jobs", ngay trước lớp 2</T>
    <rect x={14} y={36} width={722} height={86} rx={16} fill="none" stroke="#4E8A4B" strokeWidth={2.4} />
    {([['embedding', 'pink'], ['Attention 0', 'green'], ['MLP 0', 'orange'], ['Attention 1', 'green'], ['MLP 1', 'orange']] as const).map(([t, tone], i) => (
      <g key={t}>
        <Box x={28 + i * 141} y={54} w={112} h={50} t={t} tone={tone} />
        {i > 0 && <Plus x={13.5 + i * 141} y={79} />}
      </g>
    ))}
    <Arrow pts={[[744, 79], [778, 79]]} width={3} />
    <Box x={784} y={54} w={104} h={50} t="MLP 2" tone="orange" dash op={0.75} />
    <T x={836} y={128} size={15} color={MUTED}>chưa chạy</T>
    <T x={450} y={178} size={17}>MLP của lớp 2 <tspan fontWeight={800}>đọc</tspan> vector này rồi mới ghi thêm phần của nó</T>
    <Note y={226}>Số đứng sau tên khối là số lớp</Note>
    <Note y={248}>Trước lớp 0 chỉ được 2.3%, vì "Jobs" chưa đọc "Steve". Attention ở lớp 0 và lớp 1 mới mang chữ này sang</Note>
  </Fig>
);

const TwoFig = () => (
  <Fig h={262} label="Hai khả năng. Vector đã đủ để ra Apple, hoặc chưa đủ và MLP phía sau phải tra tiếp. Cả hai đều cho 46.5%">
    {([['Đã đủ', true], ['Chưa đủ', false]] as const).map(([t, has], i) => {
      const y = 12 + i * 116;
      return (
        <g key={t}>
          <T x={26} y={y + 50} anchor="start" size={17} weight={800}>{t}</T>
          <rect x={196} y={y} width={258} height={88} rx={16} fill={TONES.green.fill} stroke="#4E8A4B" strokeWidth={2.4} />
          <Box x={210} y={y + 22} w={118} h={44} t="Steve Jobs" size={16} />
          <Box x={338} y={y + 22} w={102} h={44} t={has ? '"Apple"' : ''} tone={has ? 'blue' : 'plain'} dash={!has} size={16} op={has ? 1 : 0.5} />
          <Arrow pts={[[462, y + 44], [506, y + 44]]} width={3} />
          <Box x={514} y={y + 16} w={186} h={56} t={has ? 'các lớp sau' : 'MLP phía sau'} sub={has ? 'chỉ việc mang đi' : 'tra tiếp ra "Apple"'} tone={has ? 'gray' : 'orange'} size={16} />
          <Arrow pts={[[708, y + 44], [752, y + 44]]} width={3} />
          <T x={824} y={y + 52} size={22} weight={800}>46.5%</T>
        </g>
      );
    })}
    <Note y={250}>Khung xanh là vector ở "Jobs" trước lớp 2, thứ ta vừa trả lại</Note>
  </Fig>
);

// ── Cho MLP chạy thêm từng lớp ──

/** Clean "Jobs" before layer 2, MLPs at "Jobs" allowed to run up to layer 2, 3, … 10, the later ones held. */
const STEPS = [23.3, 22.9, 33, 32.1, 39.5, 45.3, 47.4, 47, 46.5];

const StepsFig = () => {
  const px = (k: number) => 190 + k * 74;
  const py = (v: number) => 216 - v * 3.5;
  return (
    <Fig h={316} label="Cho MLP chạy tới hết lớp 2, Apple 23.3%, lớp 3 22.9%, lớp 4 33.0%, lớp 5 32.1%, lớp 6 39.5%, lớp 7 45.3%, sau đó quanh 47%">
      <path d="M 60 216 H 830" stroke="#94A3B8" strokeWidth={1.8} />
      {[16.9, ...STEPS].map((v, i) => {
        const x = px(i - 1);
        const key = i >= 1 && i <= 6;
        return (
          <g key={i}>
            <rect x={x - 23} y={py(v) - 2} width={46} height={218 - py(v)} rx={Math.min(6, (218 - py(v)) / 2)} fill={key ? DEEP_BLUE : '#94A3B8'} opacity={key ? 1 : 0.55} />
            <T x={x} y={py(v) - 11} size={16} weight={800} color={key ? DEEP_BLUE : MUTED}>{v.toFixed(1)}%</T>
            <T x={x} y={238} size={i ? 15 : 14} weight={600} color={i ? undefined : MUTED}>{i ? `lớp ${i + 1}` : 'chưa'}</T>
          </g>
        );
      })}
      <T x={116} y={255} size={14} weight={600} color={MUTED}>lớp nào</T>
      <T x={450} y={274} size={15} color={MUTED}>MLP ở "Jobs" được chạy từ lớp 2 tới hết lớp này, các MLP sau đó vẫn bị chặn</T>
      <Note y={304}>Ngược lại, chỉ chặn một MLP bất kỳ từ lớp 2 đến lớp 8 thì "Apple" vẫn còn ít nhất 37.3%</Note>
    </Fig>
  );
};

const HELD = 'chỉ ghi mức trung bình';
const at2 = afterNoise([[NAME, 2]]);
const at5 = afterNoise([[NAME, 5]]);
const OPEN: BarItem = { v: 46.5, t: ['không', 'chặn'], tone: 'gray' };

export const TRACE_SLIDES = {
  'ct-ask': slide(<>Đọc xong "Steve Jobs was the founder of", GPT-2 đoán "Apple" với xác suất 69.4%. Chữ này không có trong prompt, vậy nó <B>hiện ra ở đâu</B> trong 12 lớp?</>, (
    <TraceMap label="Sáu token và 12 lớp của GPT-2 small, chưa biết Apple hiện ra ở đâu. Apple 69.4%" look={() => 'plain'} noise={false} bars={[{ v: 69.4 }]} h={290} note='Mỗi ô là vector của một token, ngay trước một lớp. Prompt nghĩa là "Steve Jobs là người sáng lập"'>
      <Box x={349} y={92} w={140} h={92} t="??" size={40} dash />
    </TraceMap>
  )),
  'ct-noise': slide(<>Để tìm chỗ đó, ta làm hỏng prompt rồi sửa lại từng chỗ. <B>Cộng nhiễu</B> vào embedding của "Steve" và "Jobs" thì "Apple" chỉ còn 0.2%.</>, (
    <TraceMap label="Cộng nhiễu vào Steve và Jobs, mọi vector tính từ hai chữ này đều hỏng theo. Apple còn 0.2%" look={afterNoise()} bars={[{ v: 69.4, t: ['sạch'], tone: 'gray' }, { v: 0.2, t: ['có nhiễu'] }]} h={308} note="Cộng nhiễu là cộng một số ngẫu nhiên vào từng số của vector. Các số trong bài là trung bình 64 lần cộng" />
  )),
  'ct-weights': slide(<>Nhiễu không sửa trọng số nào. Bỏ nhiễu ở hai chữ này thì "Apple" về lại 69.4%, nên GPT-2 không quên gì, nó chỉ <B>không đọc ra</B> prompt nói về ai.</>, <WeightsFig />),
  'ct-restore': slide(<>Giờ giữ nguyên nhiễu và chỉ <B>trả lại một vector</B> sạch, ở "Jobs" ngay trước lớp 2, rồi để các lớp sau tính tiếp. Cách này tên là causal tracing.</>, (
    <TraceMap label="Trả lại một vector sạch ở Jobs trước lớp 2. Các ô phía sau được tính lại. Apple chưa biết" look={at2} bars={[{}]} h={290} note="Ô xanh là vector lấy từ lần chạy sạch. Ô nét đứt là phần được tính lại từ nó" />
  )),
  'ct-grid': slide(<>Ta thử lần lượt 72 ô, mỗi lần chỉ trả một ô. "Apple" trở lại ở <B>hai chỗ</B>, là "Jobs" từ lớp 2 và "of" ở các lớp cuối.</>, (
    <TraceMap label="Xác suất Apple khi trả từng ô. Jobs cao nhất 46.5% trước lớp 2, of cao nhất 64.5% trước lớp 11, các token khác dưới 1%" look={() => 'quiet'} values bars={[{ v: 46.5, t: ['trả "Jobs"', 'trước lớp 2'] }]} h={318} note='Số trong ô là xác suất "Apple" tính bằng %, khi chỉ trả lại ô đó. Ô xám là dưới 1%'>
      <rect x={cx(2) - 21} y={rowY(NAME) - 2} width={42} height={34} rx={8} fill="none" stroke={TONES.orange.stroke} strokeWidth={3} />
    </TraceMap>
  )),
  'ct-inside': slide(<>Ở "Jobs", ô trước lớp 2 đậm nhất. Vector ta trả ở đó là <B>cả residual stream</B>, gồm embedding và mọi thứ lớp 0, lớp 1 đã ghi vào.</>, <InsideFig />),
  'ct-two': slide(<>Vậy vì sao "Apple" về được 46.5%? Có thể vector này đã đủ để ra "Apple", cũng có thể nó <B>chưa đủ</B> và các MLP phía sau còn phải tra tiếp.</>, <TwoFig />),
  'ct-name-only': slide(<>Trả cả "Steve" lẫn "Jobs" trước lớp 0 thì "Apple" về đủ 69.4%, dù <B>chưa MLP nào chạy</B>. Vậy hồi phục được chưa có nghĩa là đã tra xong.</>, (
    <TraceMap label="Trả cả Steve và Jobs trước lớp 0. Apple 69.4%, trong khi 12 MLP còn chưa chạy" look={afterNoise([[0, 0], [NAME, 0]])} bars={[{ v: 69.4 }]} lane={<Lane idle tag="chưa MLP nào chạy" />} h={336} note="Hai vector này chỉ có embedding và vị trí. Trả cả hai thì phần còn lại giống hệt lần chạy sạch" />
  )),
  'ct-block': slide(<>Để phân biệt, ta vẫn trả "Jobs" trước lớp 2 nhưng <B>chặn MLP</B> ở chữ này từ đó trở đi, chỉ cho ghi mức trung bình như ở bài 4.1.</>, (
    <TraceMap label="Trả Jobs trước lớp 2 và chặn các MLP ở Jobs từ lớp 2 trở đi. Apple chưa biết" look={at2} dim bars={[OPEN, { t: ['chặn', 'MLP'] }]} lane={<Lane cut={2} tag={HELD} />} h={336} note="Trung bình lấy trên tám tên khác, như Bill Gates. Attention và các token khác vẫn chạy như thường" />
  )),
  'ct-expect': slide(<>Nếu vector đã đủ thì chặn MLP cũng không sao. Nếu chưa đủ thì không còn khối nào tra tiếp ở "Jobs", và "Apple" phải <B>tụt xuống</B>.</>, (
    <TraceMap label="Hai dự đoán khi chặn MLP. Đã đủ thì vẫn gần 46.5%, chưa đủ thì tụt xuống" look={at2} dim bars={[{ v: 46.5, say: 'như cũ', t: ['đã đủ'], tone: 'gray', guess: true }, { v: 9, say: 'tụt', t: ['chưa đủ'], tone: 'gray', guess: true }]} lane={<Lane cut={2} tag={HELD} />} h={336} note="Cột nét đứt là điều ta chờ thấy, chưa phải số đo" />
  )),
  'ct-result': slide(<>Đo được 16.9%, mất gần hai phần ba. Vậy vector trước lớp 2 <B>chưa đủ</B>, phần lớn việc tra ra "Apple" còn do các MLP phía sau làm.</>, (
    <TraceMap label="Trả Jobs trước lớp 2. Không chặn thì Apple 46.5%, chặn MLP thì 16.9%" look={at2} dim bars={[OPEN, { v: 16.9, t: ['chặn', 'MLP'] }]} lane={<Lane cut={2} tag={HELD} />} h={336} note='Meng và cộng sự chặn mạnh hơn, bắt MLP ghi y như lúc có nhiễu. Làm theo cách đó thì "Apple" chỉ còn 0.2%' />
  )),
  'ct-attention': slide(<>Biết đâu chặn khối nào thì cũng hỏng như vậy. Ta chặn Attention ở đúng những lớp đó, "Apple" vẫn lên 49.2%, nên khối cần thiết ở đây là <B>MLP</B>.</>, (
    <TraceMap label="Trả Jobs trước lớp 2. Không chặn 46.5%, chặn MLP 16.9%, chặn Attention 49.2%" look={at2} dim bars={[OPEN, { v: 16.9, t: ['chặn', 'MLP'], tone: 'gray' }, { v: 49.2, t: ['chặn', 'Attention'] }]} lane={<Lane kind="Attention" cut={2} tag={HELD} />} h={336} note='Chỉ Attention ở "Jobs" bị chặn. Attention ở các chữ khác và mọi MLP vẫn chạy' />
  )),
  'ct-later': slide(<>Trả muộn hơn, trước lớp 5, thì khác. Dù chặn MLP, "Apple" vẫn được 28.3% trong 39.4%, nên lúc này vector <B>đã mang sẵn</B> phần lớn thứ cần thiết.</>, (
    <TraceMap label="Trả Jobs trước lớp 5. Không chặn 39.4%, chặn MLP từ lớp 5 vẫn còn 28.3%" look={at5} dim bars={[{ v: 39.4, t: ['không', 'chặn'], tone: 'gray' }, { v: 28.3, t: ['chặn', 'MLP'] }]} lane={<Lane cut={5} tag={HELD} />} h={336} note="Trả trước lớp 8 thì chặn MLP hầu như không còn ảnh hưởng, từ 10.5% xuống 9.6%" />
  )),
  'ct-steps': slide(<>Vậy MLP lớp nào tra ra "Apple"? Trả "Jobs" trước lớp 2 rồi cho MLP chạy thêm từng lớp, "Apple" <B>tăng dần</B>, không lớp nào làm hết việc.</>, <StepsFig />),
  'ct-path': slide(<>Giờ ta trả lời được câu hỏi ở trang đầu. Các MLP ở "Jobs" tra ra "Apple" dần qua nhiều lớp, sau đó <B>Attention ở "of"</B> đọc "Jobs" và mang sang.</>, (
    <TraceMap label="MLP ở Jobs từ lớp 2 tới lớp 7 tra ra Apple, Attention mang sang of ở các lớp sau, GPT-2 đoán Apple 69.4%" look={() => 'quiet'} noise={false} bars={[{ v: 69.4 }]} lane={<Lane lit={[2, 7]} tag='tra ra "Apple" dần' />} h={336} note='Giữ Attention ở "of" như lúc có nhiễu thì trả "Jobs" cũng chỉ được 0.2%. Độ đậm của ô vẽ ước chừng'>
      {[[NAME, 3, 0.12], [NAME, 4, 0.3], [NAME, 5, 0.5], [NAME, 6, 0.7], [NAME, 7, 0.9], [NAME, 8, 1], [OF, 9, 0.4], [OF, 10, 0.7], [OF, 11, 1]].map(([i, l, v]) => (
        <rect key={`${i}-${l}`} x={cx(l) - 19} y={rowY(i)} width={38} height={30} rx={7} fill={TONES.green.stroke} opacity={0.15 + 0.75 * v} />
      ))}
      <Arrow pts={[[cx(8), rowY(NAME) + 34], [cx(8), rowY(OF) + 15], [cx(9) - 22, rowY(OF) + 15]]} color={DEEP_BLUE} width={4} />
      <Box x={cx(8) - 90} y={rowY(3) - 3} w={180} h={36} t='Attention ở "of" đọc' tone="green" />
    </TraceMap>
  )),
  'ct-read': slide(<>Khi gặp một hình causal tracing, ô đậm là chỗ vector có <B>thứ cần thiết</B> cho câu trả lời. Muốn biết MLP phía sau còn phải tra hay không thì chặn chúng.</>, (
    <Table size={17} head={['Ta làm gì ở "Jobs"', '"Apple"', 'Kết luận được gì']} rows={[
      ['Trả vector trước lớp 2', '46.5%', 'Vector có thứ cần thiết, chưa rõ đã đủ hay chưa'],
      ['Trả trước lớp 2 rồi chặn MLP', <Hot key="a" tone="orange">16.9%</Hot>, 'Chưa đủ, MLP phía sau còn phải tra tiếp'],
      ['Trả trước lớp 5 rồi chặn MLP', <Hot key="b">28.3%</Hot>, 'Đã có phần lớn, MLP phía sau chỉ còn góp ít'],
    ]} />
  )),
  'ct-sources': slide(<>Causal tracing và ý tưởng chặn MLP là của <B>Meng và cộng sự</B> (2022), còn các số trong bài đo trên GPT-2 small. Bài sau xem một MLP tra bằng cách nào.</>, (
    <Sources items={[['Meng và cộng sự, 2022', 'Locating and Editing Factual Associations in GPT']]} />
  )),
};
