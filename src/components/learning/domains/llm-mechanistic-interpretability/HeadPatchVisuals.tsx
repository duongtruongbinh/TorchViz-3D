// Chapter 4, lesson 4.4: copying what one head writes, in both directions.
// Measured on GPT-2 small. Lab 4.5 prints these numbers again, except the recovery of 0.83 and the "take away" column of the last two rows.
import { Arrow, B, Box, DEEP_BLUE, Fig, MUTED, slide, Sources, T, TONES, type ToneName } from '../deep-learning/transformer/kit';
import { Note, SentenceRow } from './shared';

const FIVE = ['5.1', '5.5', '6.9', '7.2', '7.10'];
const LATE = Array.from({ length: 36 }, (_, i) => `${9 + Math.floor(i / 12)}.${i % 12}`);

/** The heads with the largest recovery when each is copied alone. Every other head stays within 0.04 of 0. */
const TOP: Readonly<Record<string, string>> = { '10.0': '0.13', '10.7': '−0.11', '10.11': '0.06', '7.10': '0.06', '10.1': '0.06', '11.2': '0.06', '10.6': '0.06', '6.9': '0.04' };

type Pair = readonly [give?: number, take?: number];
/** Recovery gained by copying the clean output in, and lost by copying the corrupted output in. */
const LEDGER = [
  ['Riêng 7.10', 0.06, 0.09],
  ['Năm induction head', 0.2, 0.24],
  ['Năm head khác, lớp 5 đến 7', 0, 0],
  ['36 head ở lớp 9 đến 11', 0.69, 0.75],
] as const;

type BoardProps = {
  label: string; lit?: readonly string[]; litTone?: ToneName; values?: boolean; note?: string; into?: 'bad' | 'clean';
  /** What each ledger row shows. Missing numbers are question marks; `fresh` is the row this page fills. */
  rows?: readonly Pair[]; fresh?: number; take?: boolean; children?: React.ReactNode;
};

const cellX = (l: number) => 44 + l * 33;
const cellY = (h: number) => 78 + h * 18;

/** The figure that stays still for the whole lesson: all 144 heads on the left, what copying them did on the right. */
const Board = ({ label, lit = [], litTone = 'green', values, note, into = 'bad', rows, fresh, take, children }: BoardProps) => (
  <Fig h={note ? 336 : 312} label={label}>
    <SentenceRow y={2} tones={into === 'bad' ? { 3: 'orange', 10: 'orange', 15: 'blue' } : { 3: 'green', 10: 'green', 15: 'blue' }} swap={into === 'bad' ? { 3: 'Bridge', 10: 'Bridge' } : {}} />
    {Array.from({ length: 12 }, (_, l) => (
      <g key={l}>
        <T x={cellX(0) - 7} y={cellY(l) + 12} anchor="end" size={12} weight={500} color={MUTED}>{l}</T>
        <T x={cellX(l) + 15} y={68} size={13} weight={600} color={MUTED}>{l}</T>
        {Array.from({ length: 12 }, (__, h) => {
          const id = `${l}.${h}`;
          const v = values ? TOP[id] : undefined;
          const on = lit.includes(id);
          return (
            <g key={h}>
              <rect x={cellX(l)} y={cellY(h)} width={30} height={15} rx={4} fill={v ? (v.startsWith('−') ? TONES.orange.fill : '#C9DAEE') : on ? TONES[litTone].stroke : '#EEF2F7'} />
              {v && <T x={cellX(l) + 15} y={cellY(h) + 12} size={12} weight={700} color={v.startsWith('−') ? TONES.orange.text : DEEP_BLUE}>{v}</T>}
            </g>
          );
        })}
      </g>
    ))}
    <T x={cellX(0) - 7} y={68} anchor="end" size={13} weight={600} color={MUTED}>lớp</T>
    {rows && (
      <g>
        <T x={654} y={86} anchor="start" size={14} weight={600} color={MUTED}>chép vào thì được</T>
        {take && <T x={800} y={86} anchor="start" size={14} weight={600} color={MUTED}>lấy đi thì mất</T>}
        {LEDGER.slice(0, rows.length).map(([t], i) => {
          const y = 104 + i * 46;
          const hot = fresh === i;
          return (
            <g key={t}>
              <T x={642} y={y + 19} anchor="end" size={14} weight={hot ? 800 : 600} color={hot ? DEEP_BLUE : undefined}>{t}</T>
              {Array.from({ length: take ? 2 : 1 }, (_, k) => {
                const v = rows[i][k];
                const w = Math.max(3, (v ?? 0) * (take ? 68 : 170));
                const x = 654 + k * 146;
                return v === undefined
                  ? <Box key={k} x={x} y={y} w={52} h={28} rx={8} t="??" dash size={16} />
                  : (
                    <g key={k}>
                      <rect x={x} y={y} width={w} height={28} rx={Math.min(6, 2 + v * 20)} fill={hot ? DEEP_BLUE : '#A9B8CC'} />
                      <T x={x + 8 + w} y={y + 20} anchor="start" size={16} weight={hot ? 800 : 600} color={hot ? DEEP_BLUE : MUTED}>{v ? v.toFixed(2) : '0'}</T>
                    </g>
                  );
              })}
            </g>
          );
        })}
      </g>
    )}
    {children}
    {note && <Note y={328}>{note}</Note>}
  </Fig>
);

/** What copying 7.10 alone should give under each of the two explanations. */
const Guess = () => (
  <g>
    <T x={690} y={86} size={14} weight={600} color={MUTED}>chép riêng 7.10 thì được</T>
    {([['một mình 7.10 mang', 'gần 1', 0.95], ['nhiều head chia nhau', 'một ít', 0.16]] as const).map(([t, say, v], i) => (
      <g key={t}>
        <T x={640} y={132 + i * 70} anchor="end" size={15}>{t}</T>
        <rect x={654} y={112 + i * 70} width={v * 160} height={30} rx={8} fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth={2} strokeDasharray="6 5" />
        <T x={664 + v * 160} y={133 + i * 70} anchor="start" size={16} weight={800} color={DEEP_BLUE}>{say}</T>
      </g>
    ))}
  </g>
);

/** `head` names the head whose part is copied. */
const PartFig = ({ head = '7.10' }: { head?: string }) => (
  <Fig h={272} label="Vector trong một ô là tổng của nhiều phần. Chép cả ô thì thay hết, chép riêng một head thì chỉ thay phần head đó ghi">
    {([['Chép cả ô', false, 40], ['Chép phần một head', true, 490]] as const).map(([t, one, x]) => (
      <g key={t}>
        <T x={x + 185} y={20} size={18} color={one ? DEEP_BLUE : undefined}>{t}</T>
        {(['các khối ở lớp trước ghi', `head ${head} ghi`, 'các khối khác ghi']).map((p, i) => <Box key={p} x={x} y={40 + i * 60} w={370} h={50} rx={8} t={p} tone={!one || i === 1 ? 'green' : 'orange'} size={16} />)}
      </g>
    ))}
    <path d="M 450 8 V 226" stroke="#E2E8F0" strokeWidth={2} />
    <Note y={264}>Xanh lá là phần lấy từ câu sạch, cam là phần của câu hỏng. Chép ở cả 16 token</Note>
  </Fig>
);

/** A lock with two keys, before and after one key is given back or taken away. `both` needs both keys. */
const KeysFig = ({ both }: { both?: boolean }) => {
  const key = (x: number, y: number, on: boolean) => (
    <g opacity={on ? 1 : 0.22}>
      <circle cx={x} cy={y} r={12} fill="none" stroke={on ? TONES.amber.stroke : '#94A3B8'} strokeWidth={6} />
      <path d={`M ${x + 13} ${y} H ${x + 46} M ${x + 35} ${y} v 11 M ${x + 44} ${y} v 11`} fill="none" stroke={on ? TONES.amber.stroke : '#94A3B8'} strokeWidth={6} />
    </g>
  );
  const rows = [
    ['Đưa lại một chìa', 0, both ? 'vẫn không mở được' : 'mở được'],
    ['Lấy đi một chìa', 2, both ? 'không mở được nữa' : 'vẫn mở được'],
  ] as const;
  return (
    <Fig h={222} label={both ? 'Két cần đủ hai chìa. Từ không chìa đưa lại một thì vẫn không mở được, từ hai chìa lấy đi một thì không mở được nữa' : 'Cửa chỉ cần một trong hai chìa. Từ không chìa đưa lại một là mở được, từ hai chìa lấy đi một thì vẫn mở được'}>
      <T x={450} y={18} size={17} color={MUTED}>{both ? 'Két sắt cần đủ hai chìa' : 'Cửa chỉ cần một trong hai chìa'}</T>
      {rows.map(([t, had, out], i) => {
        const y = 72 + i * 84;
        const seen = both ? i === 1 : i === 0;
        return (
          <g key={t}>
            <T x={196} y={y + 6} anchor="end" size={17}>{t}</T>
            {key(230, y, had > 0)}
            {key(306, y, had > 1)}
            <Arrow pts={[[366, y], [418, y]]} />
            {key(446, y, true)}
            {key(522, y, false)}
            <Arrow pts={[[582, y], [634, y]]} />
            <Box x={642} y={y - 27} w={220} h={54} t={out} tone={seen ? 'blue' : 'gray'} size={17} />
          </g>
        );
      })}
      <Note y={214}>Ô xanh dương là lúc ta thấy rõ một chìa có tác dụng</Note>
    </Fig>
  );
};

const WaysFig = ({ on }: { on?: 0 | 1 }) => (
  <Fig h={250} label="Hai chiều chép. Denoising chép từ câu sạch sang câu hỏng, noising chép từ câu hỏng sang câu sạch">
    {([[10, 'Denoising', 'green', true], [470, 'Noising', 'orange', false]] as const).map(([x, t, tone, down], i) => (
      <g key={t} opacity={on === undefined || on === i ? 1 : 0.22}>
        <T x={x + 210} y={22} size={19} weight={800} color={DEEP_BLUE}>{t}</T>
        {([['Câu sạch', 'green', 44], ['Câu hỏng', 'orange', 178]] as const).map(([name, c, y], k) => (
          <g key={name}>
            <Box x={x} y={y} w={120} h={50} t={name} tone={c} size={16} />
            <Arrow pts={[[x + 126, y + 25], [x + 420, y + 25]]} width={4} />
            <Box x={x + 176} y={y} w={90} h={50} t="5 head" tone={(k === 1) === down ? tone : c} size={16} strong={(k === 1) === down} />
          </g>
        ))}
        <Arrow pts={down ? [[x + 221, 98], [x + 221, 172]] : [[x + 221, 174], [x + 221, 100]]} color={TONES[tone].stroke} width={5} />
      </g>
    ))}
    <path d="M 450 8 V 240" stroke="#E2E8F0" strokeWidth={2} />
  </Fig>
);

/** What one direction gives back and the other takes away, for the two toy locks and the real heads. */
const GiveTakeFig = () => (
  <Fig h={250} label="Đưa lại và lấy đi. Cửa 1 và 0, két 0 và 1, riêng 7.10 là 0.06 và 0.09, năm induction head là 0.20 và 0.24">
    <T x={430} y={20} size={17}>đưa lại thì được</T>
    <T x={710} y={20} size={17}>lấy đi thì mất</T>
    {([['Cửa, một chìa', 1, 0], ['Két, một chìa', 0, 1], ['Riêng head 7.10', 0.06, 0.09], ['Năm induction head', 0.2, 0.24]] as const).map(([t, a, b], i) => (
      <g key={t}>
        <T x={300} y={58 + i * 46} anchor="end" size={17} color={i > 1 ? DEEP_BLUE : MUTED}>{t}</T>
        {[a, b].map((v, k) => (
          <g key={k}>
            <rect x={340 + k * 280} y={38 + i * 46} width={Math.max(v * 180, 3)} height={28} rx={6} fill={i > 1 ? TONES.blue.stroke : '#CBD5E1'} />
            <T x={348 + k * 280 + v * 180} y={58 + i * 46} anchor="start" size={16} color={i > 1 ? undefined : MUTED}>{i > 1 ? v.toFixed(2) : v}</T>
          </g>
        ))}
      </g>
    ))}
    <Note y={242}>Tính theo mức khôi phục. "Lấy đi thì mất" là 1 trừ mức còn lại, ví dụ 1 − 0.76 = 0.24</Note>
  </Fig>
);

/** Switching the five heads off, read with two rulers. */
const RulersFig = () => (
  <Fig h={214} label="Không tắt thì xác suất 48.5% và mức khôi phục 1. Tắt cả năm thì xác suất 2.5% nhưng mức khôi phục vẫn 0.83">
    {([['Xác suất "Window"', 'so với mọi token khác', 330], ['Mức khôi phục', 'chỉ so với "Bridge"', 640]] as const).map(([t, sub, x]) => (
      <g key={t}>
        <T x={x + 110} y={22} size={18} color={DEEP_BLUE}>{t}</T>
        <T x={x + 110} y={44} size={14} weight={500} color={MUTED}>{sub}</T>
      </g>
    ))}
    {([['Không tắt', ['48.5%', '1.00'], [0.485, 1]], ['Tắt cả năm (bài 4.1)', ['2.5%', '0.83'], [0.025, 0.83]]] as const).map(([t, says, v], i) => (
      <g key={t}>
        <T x={300} y={82 + i * 48} anchor="end" size={16}>{t}</T>
        {v.map((p, k) => (
          <g key={k}>
            <rect x={330 + k * 310} y={62 + i * 48} width={Math.max(p * 170, 3)} height={30} rx={6} fill={i ? TONES.blue.stroke : '#B6C2D2'} />
            <T x={338 + k * 310 + p * 170} y={83 + i * 48} anchor="start" size={16}>{says[k]}</T>
          </g>
        ))}
      </g>
    ))}
    <Note y={184}>Xác suất chuyển sang những từ như "is" và "was", không sang "Bridge"</Note>
    <Note y={206}>Bài 4.1 thay bằng mức trung bình nên còn 0.83, noising thay bằng phần của câu "Bridge" nên còn 0.76</Note>
  </Fig>
);

const [ONE, GROUP, OTHER, END] = LEDGER.map(([, a, b]) => [a, b] as const);

export const HEAD_PATCH_SLIDES = {
  'hp-ask': slide(<>Từ lớp 6, cái họ sang dần "Oliver" cuối. Chỉ attention chuyển được thông tin giữa các token, vậy <B>head nào</B> trong 144 head làm việc này?</>, (
    <Board label="144 head xếp theo lớp và số head. Chưa biết head nào mang cái họ sang Oliver cuối" rows={[[], []]} note="Mỗi cột là một lớp, mỗi ô là một head" />
  )),
  'hp-part': slide(<>Ta vẫn dùng activation patching, nhưng thay vì cả ô, chỉ chép <B>phần một head ghi</B> từ câu sạch. Mọi phần khác vẫn là của câu hỏng.</>, <PartFig />),
  'hp-two': slide(<>Nếu một mình 7.10 mang cái họ sang, chép riêng nó phải được <B>gần 1</B>. Nếu nhiều head chia nhau mang, chép riêng nó chỉ được một ít.</>, (
    <Board lit={['7.10']} label="Ô 7.10 được chép từ câu sạch. Một mình nó mang thì gần 1, nhiều head chia nhau thì một ít" note="Thanh nét đứt là điều ta chờ thấy, chưa phải số đo"><Guess /></Board>
  )),
  'hp-one': slide(<>Chép riêng 7.10 được <B>0.06</B>, tức là 6% quãng đường từ "Bridge" về "Window". Nó có mang cái họ sang, nhưng chỉ một phần nhỏ.</>, (
    <Board lit={['7.10']} label="Chép riêng 7.10 được mức khôi phục 0.06" rows={[ONE, []]} fresh={0} />
  )),
  'hp-all': slide(<>Có thể một head khác mới là head chính. Nhưng chép lần lượt từng head trong 144 head thì head được nhiều nhất là 10.0, và cũng <B>chỉ 0.13</B>.</>, (
    <Board values label="Mức khôi phục khi chép riêng từng head. 10.0 được 0.13, 10.7 là −0.11, 10.11, 7.10, 10.1, 11.2 và 10.6 đều 0.06, 6.9 được 0.04, các head khác gần 0" rows={[ONE, []]} note='Ô không ghi số thì gần bằng 0. Head 10.7 kéo cái họ xuống, như 11.10 ở bài 2.7' />
  )),
  'hp-five': slide(<>Chép cả năm induction head cùng lúc được <B>0.20</B>. Năm head khác ở cùng lớp 5 đến 7 thì gần 0, vậy phần này đúng là của induction head.</>, (
    <Board lit={FIVE} label="Chép năm induction head được 0.20, năm head khác cùng lớp được khoảng 0" rows={[ONE, GROUP, OTHER]} fresh={1} note="Dòng thứ ba là 20 lần chọn ngẫu nhiên, từ −0.02 đến 0.01" />
  )),
  'hp-late': slide(<>Chép 36 head ở lớp 9 đến 11 thì được <B>0.69</B>. Nhưng chúng đứng sau, nên có thể chỉ chuyển tiếp thứ mà các head trước đã ghi.</>, (
    <Board lit={LATE} label="Chép 36 head ở ba lớp cuối được 0.69" rows={[ONE, GROUP, OTHER, END]} fresh={3} />
  )),
  'hp-safe': slide(<>Năm induction head chỉ được 0.20, nhưng chưa thể nói chúng ít quan trọng. Két cần hai chìa, đưa lại một chìa chưa mở được, mà <B>thiếu một chìa</B> là hỏng.</>, <KeysFig both />),
  'hp-door': slide(<>Cửa chỉ cần một trong hai chìa thì ngược lại. Đưa lại một chìa là mở được, còn lấy đi một chìa thì <B>không thấy gì đổi</B>. Nên phải thử cả hai chiều.</>, <KeysFig />),
  'hp-ways': slide(<>Chép phần sạch vào câu hỏng gọi là <B>denoising</B>, để hỏi có nó thì đủ chưa. Chép phần hỏng vào câu sạch gọi là <B>noising</B>, để hỏi thiếu nó thì sao.</>, <WaysFig />),
  'hp-take': slide(<>Giờ ta thử noising. Câu sạch bắt đầu ở mức 1. Chép phần hỏng của năm induction head vào thì còn 0.76, tức là <B>mất 0.24</B>.</>, (
    <Board into="clean" lit={FIVE} litTone="orange" label="Lấy phần của năm induction head đi thì câu sạch mất 0.24" rows={[ONE, GROUP]} take fresh={1} note='GPT-2 đang đọc câu "Window". Ô cam là phần lấy từ câu "Bridge"' />
  )),
  'hp-share': slide(<>Đưa lại thì được 0.20, lấy đi thì mất 0.24, gần bằng nhau. Năm head này không giống cửa hay két, mà chỉ <B>góp một phần</B> vào câu trả lời.</>, <GiveTakeFig />),
  'hp-rulers': slide(<>Vậy sao bài 4.1 tắt năm head này thì "Window" chỉ còn 2.5%? Xác suất so với mọi token, còn mức khôi phục <B>chỉ so với "Bridge"</B>.</>, <RulersFig />),
  'hp-many': slide(<>Vậy <B>không head nào</B> mang cái họ một mình. Năm induction head góp khoảng 0.20, còn 36 head cuối được 0.69 nhưng có thể chỉ chuyển tiếp từ head khác.</>, (
    <Board lit={[...FIVE, ...LATE]} label="Sổ đã điền đủ. 7.10 là 0.06 và 0.09, năm induction head 0.20 và 0.24, năm head khác 0 và 0, 36 head cuối 0.69 và 0.75" rows={[ONE, GROUP, OTHER, END]} take note="Head nào báo cho head nào thì bài 4.7 sẽ lần theo, trên một câu khác" />
  )),
  'hp-attribution-part': slide(<>Chép riêng phần head 8.10 ghi, giữ nguyên mọi phần khác.</>, <PartFig head="8.10" />),
  'hp-sources': slide(<>Ví dụ hai chìa khóa phỏng theo <B>Heimersheim và Nanda</B>. Các số trong bài đo trên GPT-2 small, và lab 4.5 chạy lại gần hết các số này.</>, (
    <Sources items={[
      ['Zhang và Nanda, 2023', 'Towards Best Practices of Activation Patching in Language Models'],
      ['Heimersheim và Nanda, 2024', 'How to use and interpret activation patching'],
    ]} />
  )),
};
