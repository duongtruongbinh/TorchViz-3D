// Chapter 3, lessons 3.2 and 3.3: the induction circuit and the evidence for it.
// Every number without the note "chỉ để minh họa" was measured on GPT-2 small or is quoted from Olsson et al. (2022).
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Down, Fig, Grid, heat, MUTED, slide, Sources, T, Table, TONES, Vec, type ToneName } from '../deep-learning/transformer/kit';
import { ILLUSTRATIVE, Known, Mat, Note } from './shared';

// ── 3.2 Induction circuit ──
// One small example runs through the lesson: four tokens, each with a "từ này" slot and a "từ trước" slot of three numbers.

const WORDS = ['Oliver', 'Window', 'went'] as const;
const ROWS = ['Oliver', 'Window', 'went', 'Oliver'] as const;
const SELF = [0, 1, 2, 0] as const;
const BEFORE = [-1, 0, 1, 2] as const;
const CW = 62;
const CH = 38;
const GAP = 6;
const rowY = (i: number) => 62 + i * (CH + GAP);
const NOTE_H = 262;

/** One slot of the table: 4 rows by 3 words. `on[i]` is the word written in row i, -1 for empty. */
const Slot = ({ x, title, on, tone, by = 1 }: { x: number; title: string; on: readonly number[]; tone: ToneName; by?: number }) => (
  <g>
    <T x={x + (3 * CW + 2 * GAP) / 2} y={18} size={16} color={TONES[tone].text}>{title}</T>
    <Grid x={x} y={rowY(0)} rows={4} cols={3} cw={CW} ch={CH} gap={GAP} colLabels={WORDS} size={17} cell={(i, j) => {
      const hit = on[i] === j;
      return { t: hit ? String(by) : '0', fill: hit ? TONES[tone].fill : '#F8FAFC', color: hit ? TONES[tone].text : '#94A3B8', ring: hit ? TONES[tone].stroke : undefined };
    }} />
  </g>
);
const RowNames = ({ x }: { x: number }) => ROWS.map((t, i) => <T key={i} x={x} y={rowY(i) + 25} anchor="end" size={16} color={DARK_INK}>{t}</T>);

const FOUR_X = [140, 345, 550, 755] as const;

const KnowsFig = () => (
  <Fig h={188} label="Bốn token Oliver, Window, went, Oliver. Mỗi vector chỉ biết token của chính nó. Oliver cuối cần tìm token đứng sau Oliver, còn Window chưa biết mình đứng sau Oliver">
    {ROWS.map((t, i) => (
      <g key={i}>
        <Box x={FOUR_X[i] - 62} y={10} w={124} h={44} t={t} tone="plain" size={18} />
        <Down x={FOUR_X[i]} y1={56} y2={84} />
        <Box x={FOUR_X[i] - 96} y={88} w={192} h={44} t={`biết: đây là "${t}"`} tone={i === 1 ? 'blue' : 'gray'} size={15} />
      </g>
    ))}
    <T x={FOUR_X[1]} y={158} size={15} color={DEEP_BLUE}>chưa biết từ trước là gì</T>
    <T x={FOUR_X[3]} y={158} size={15}>cần tìm token sau "Oliver"</T>
    <Note y={184}>Câu được rút còn bốn token để tính bằng tay</Note>
  </Fig>
);

const PositionFig = () => (
  <Fig h={210} label="Mỗi token được cộng hai vector, một cho chữ và một cho vị trí từ 0 tới 3. Hai chữ Oliver có cùng vector chữ nhưng khác vector vị trí">
    {ROWS.map((t, i) => (
      <g key={i}>
        <Box x={FOUR_X[i] - 90} y={10} w={180} h={46} t={`vector của "${t}"`} tone="pink" size={15.5} />
        <T x={FOUR_X[i]} y={78} size={20}>+</T>
        <Box x={FOUR_X[i] - 90} y={88} w={180} h={46} t={`vector của vị trí ${i}`} tone="blue" size={15.5} />
        <Down x={FOUR_X[i]} y1={138} y2={164} />
        <T x={FOUR_X[i]} y={184} size={15}>vào khối đầu tiên</T>
      </g>
    ))}
    <Note y={206}>Trong GPT-2, cả hai vector đều có 768 số</Note>
  </Fig>
);

/** Softmax of the scores on the left: 4 for the position just before, 0 elsewhere. */
const PREV_LOOK = [[1], [0.982, 0.018], [0.018, 0.965, 0.018], [0.017, 0.017, 0.948, 0.017]] as const;

const PreviousFig = () => (
  <Fig h={276} label="Lưới điểm chú ý. Token ở vị trí 1 cho vị trí 0 điểm 4, vị trí 2 cho vị trí 1 điểm 4, vị trí 3 cho vị trí 2 điểm 4, mọi ô khác bằng 0. Sau softmax, ô được 4 điểm nhận hơn 0.94">
    {([[210, 'điểm chú ý', false], [600, 'mức chú ý, sau softmax', true]] as const).map(([x, title, soft]) => (
      <g key={title}>
        <T x={x + 114} y={18} size={16}>{title}</T>
        <Grid x={x} y={62} rows={4} cols={4} cw={52} ch={CH} gap={GAP} colLabels={['0', '1', '2', '3']} size={15.5} cell={(i, j) => {
          const hit = j === i - 1;
          if (j > i) return { t: '', fill: '#F8FAFC' };
          return { t: soft ? PREV_LOOK[i][j].toFixed(2) : hit ? '4' : '0', fill: hit ? TONES.blue.fill : '#F1F5F9', color: hit ? DEEP_BLUE : MUTED };
        }} />
      </g>
    ))}
    {ROWS.map((t, i) => <T key={i} x={196} y={rowY(i) + 25} anchor="end" size={15.5}>{`${t}, vị trí ${i}`}</T>)}
    <Arrow pts={[[456, 146], [586, 146]]} />
    <T x={521} y={136} size={14.5} weight={500} color={MUTED}>softmax từng hàng</T>
    <Note y={264}>{ILLUSTRATIVE}. Hàng là token đang đọc, cột là vị trí được nhìn</Note>
  </Fig>
);

const SlotsFig = () => (
  <Fig h={NOTE_H} label="Bảng bốn token. Ngăn từ này ghi đúng chữ của token đó, ngăn từ trước còn trống">
    <RowNames x={196} />
    <Slot x={214} title={'ngăn "từ này"'} on={SELF} tone="gray" />
    <Slot x={512} title={'ngăn "từ trước"'} on={[-1, -1, -1, -1]} tone="blue" />
    <Note y={258}>{ILLUSTRATIVE}. Mỗi hàng là vector của một token, gồm 6 số</Note>
  </Fig>
);

const Step1Fig = () => (
  <Fig h={NOTE_H} label="Head ở lớp trước chép ngăn từ này của mỗi hàng sang ngăn từ trước của hàng dưới. Hàng Window nhận ghi chú Oliver">
    <RowNames x={136} />
    <Slot x={154} title={'ngăn "từ này"'} on={SELF} tone="gray" />
    <Slot x={612} title={'ngăn "từ trước"'} on={BEFORE} tone="blue" />
    {[0, 1, 2].map((i) => <Arrow key={i} pts={[[364, rowY(i) + 19], [600, rowY(i + 1) + 19]]} color={i ? '#94A3B8' : TONES.blue.stroke} width={i ? 2 : 4} />)}
    <T x={482} y={rowY(0) - 6} size={16}>head ở lớp trước ghi</T>
    <Note y={258}>{ILLUSTRATIVE}. Token đầu câu không có từ đứng trước</Note>
  </Fig>
);

const ReadSlotsFig = () => {
  const row = (y: number, who: string, k: 'Q' | 'K', slots: readonly [readonly string[], readonly string[]], out: readonly string[], name: string, tone: ToneName) => {
    const pick = k === 'Q' ? 0 : 1;
    return (
      <g>
        <T x={134} y={y + 29} anchor="end" size={16}>{who}</T>
        {slots.map((v, i) => <Vec key={i} x={150 + i * 172} y={y} v={v} tone={i === pick ? 'blue' : 'gray'} pitch={50} />)}
        <Arrow pts={[[492, y + 23], [542, y + 23]]} />
        <Box x={546} y={y - 7} w={122} h={60} t={<Mat k={k} />} sub={`ngăn ${pick ? 'phải' : 'trái'}, × 2`} tone={tone} size={16} />
        <Arrow pts={[[672, y + 23], [708, y + 23]]} />
        <Vec x={712} y={y} v={out} tone={tone} pitch={50} />
        <T x={791} y={y - 12} size={15} color={TONES[tone].text}>{name}</T>
      </g>
    );
  };
  return (
    <Fig h={246} label="W_Q lấy ngăn từ này của Oliver cuối và nhân 2, được query 2, 0, 0. W_K lấy ngăn từ trước của Window và nhân 2, được key 2, 0, 0">
      <T x={229} y={20} size={15}>ngăn "từ này"</T>
      <T x={401} y={20} size={15}>ngăn "từ trước"</T>
      {row(56, '"Oliver" cuối', 'Q', [['1', '0', '0'], ['0', '0', '1']], ['2', '0', '0'], 'query', 'amber')}
      {row(150, '"Window"', 'K', [['0', '1', '0'], ['1', '0', '0']], ['2', '0', '0'], 'key', 'pink')}
      <Note y={238}>{ILLUSTRATIVE}. Ba số trong mỗi ngăn lần lượt là Oliver, Window, went</Note>
    </Fig>
  );
};

const SCORES = [0, 4, 0, 0] as const;
const LOOK = [0.017, 0.948, 0.017, 0.017] as const;

const ScoreFig = () => (
  <Fig h={NOTE_H + 8} label="Query của Oliver cuối là 2, 0, 0. Key lấy từ ngăn từ trước, chỉ hàng Window khớp với điểm 4 và nhận 0.948 chú ý">
    <T x={118} y={98} size={15} color={TONES.amber.text}>query của "Oliver" cuối</T>
    <Vec x={36} y={112} v={['2', '0', '0']} tone="amber" pitch={52} />
    <T x={226} y={142} size={20}>·</T>
    <RowNames x={344} />
    <Slot x={360} title="key" on={BEFORE} tone="pink" by={2} />
    <Grid x={620} y={rowY(0)} rows={4} cols={1} cw={80} ch={CH} gap={GAP} colLabels={['điểm']} size={18} cell={(i) => ({ t: String(SCORES[i]), fill: i === 1 ? TONES.blue.fill : '#F8FAFC', color: i === 1 ? DEEP_BLUE : MUTED })} />
    <Grid x={752} y={rowY(0)} rows={4} cols={1} cw={96} ch={CH} gap={GAP} colLabels={['chú ý']} size={18} cell={(i) => ({ t: LOOK[i].toFixed(3), fill: heat(LOOK[i]), color: i === 1 ? '#FFFFFF' : DARK_INK })} />
    <Arrow pts={[[704, rowY(1) + 19], [746, rowY(1) + 19]]} />
    <Note y={262}>{ILLUSTRATIVE}. Điểm hàng "Window" là 2×2 + 0×0 + 0×0 = 4</Note>
  </Fig>
);

const CopyFig = () => (
  <Fig h={NOTE_H + 8} label="Nhân mức chú ý với ngăn từ này rồi cộng lại, được Oliver 0.035, Window 0.948, went 0.017">
    <RowNames x={104} />
    <Grid x={120} y={rowY(0)} rows={4} cols={1} cw={86} ch={CH} gap={GAP} colLabels={['chú ý']} size={18} cell={(i) => ({ t: LOOK[i].toFixed(3), fill: heat(LOOK[i]), color: i === 1 ? '#FFFFFF' : DARK_INK })} />
    <T x={232} y={154} size={22}>×</T>
    <Slot x={256} title={'value, từ ngăn "từ này"'} on={SELF} tone="teal" />
    <Arrow pts={[[470, 146], [546, 146]]} />
    <T x={508} y={134} size={14.5} weight={500} color={MUTED}>cộng lại</T>
    <T x={680} y={84} size={16}>head ghi vào "Oliver" cuối</T>
    <Grid x={556} y={122} rows={1} cols={3} cw={78} ch={46} gap={6} colLabels={WORDS} size={18} cell={(_, j) => ({ t: ['0.035', '0.948', '0.017'][j], fill: j === 1 ? TONES.blue.fill : '#F8FAFC', color: j === 1 ? DEEP_BLUE : MUTED })} />
    <Down x={680} y1={176} y2={204} />
    <T x={680} y={226} size={16}>đẩy logit của "Window" cao nhất</T>
    <Note y={262}>{ILLUSTRATIVE}. Hai hàng "Oliver" được cộng trước rồi mới làm tròn</Note>
  </Fig>
);

const PatternFig = () => {
  const xs = [170, 330, 490, 650];
  const row = (y: number, items: readonly string[], next: string) => (
    <g>
      {items.map((t, i) => <Box key={i} x={xs[i] - 56} y={y} w={112} h={42} t={t} tone={i === 3 ? 'gray' : 'plain'} size={18} />)}
      <Arrow pts={[[710, y + 21], [746, y + 21]]} />
      <Box x={750} y={y} w={120} h={42} t={next} tone="blue" size={18} />
    </g>
  );
  return (
    <Fig h={282} label="Mẫu A B rồi A thì đoán B. Head ở lớp trước, đọc B, nhìn A. Induction head, đọc A cuối, nhìn B">
      <path d={`M ${xs[1]} 98 C ${xs[1]} 52 ${xs[0]} 52 ${xs[0]} 86`} fill="none" stroke={TONES.green.stroke} strokeWidth={3.2} />
      <Arrow pts={[[xs[0], 84], [xs[0], 98]]} color={TONES.green.stroke} width={3} />
      <T x={228} y={50} size={16} color={TONES.green.text}>head ở lớp trước</T>
      <path d={`M ${xs[3]} 98 C ${xs[3]} 34 ${xs[1] + 16} 34 ${xs[1] + 16} 86`} fill="none" stroke={TONES.green.stroke} strokeWidth={3.2} />
      <Arrow pts={[[xs[1] + 16, 84], [xs[1] + 16, 98]]} color={TONES.green.stroke} width={3} />
      <T x={520} y={38} size={16} color={TONES.green.text}>induction head, ở lớp sau</T>
      {row(100, ['A', 'B', '…', 'A'], 'B')}
      {row(180, ['Oliver', 'Window', '…', 'Oliver'], 'Window')}
      <Note y={274}>Induction là quy nạp, đã thấy B theo sau A thì lần này cũng đoán B</Note>
    </Fig>
  );
};

const RealFig = () => {
  const boxes: ReadonlyArray<readonly [string, string, ToneName]> = [
    ['phần head 4.11 ghi', '768 số', 'blue'],
    ['key của head 7.10', '64 số', 'pink'],
    ['điểm với từng token', '50 257 số', 'plain'],
    ['ba token cao nhất', 'xếp hạng', 'plain'],
  ];
  return (
    <Fig h={216} label="Lấy 768 số head 4.11 ghi, nhân W_K của head 7.10 ra key 64 số, nhân vô hướng với query của từng token trong từ điển ra 50 257 điểm, rồi xem ba token cao nhất">
      {boxes.map(([t, sub, tone], i) => <Box key={t} x={8 + i * 228} y={26} w={196} h={62} t={t} sub={sub} tone={tone} size={16} />)}
      {[0, 1, 2].map((i) => <Arrow key={i} pts={[[206 + i * 228, 57], [234 + i * 228, 57]]} />)}
      <T x={220} y={118} size={15.5} color={TONES.pink.text}>nhân <Mat k="K" /></T>
      <T x={448} y={118} size={15.5} color={TONES.amber.text}>nhân vô hướng với query</T>
      <T x={448} y={138} size={15.5} color={TONES.amber.text}>của từng token trong từ điển</T>
      <T x={676} y={118} size={15.5}>chọn</T>
      <Note y={206}>Query được tính từ embedding và phần MLP lớp 0 ghi, như bảng QK ở bài 2.6</Note>
    </Fig>
  );
};

const WRITERS = ['1.0', '2.2', '3.3', '3.7', '4.11'];
const FINDERS = ['5.1', '5.5', '6.9', '7.2', '7.10'];

/** One tested model on the left, what happened on the right. */
const PairRow = ({ y, left, right, on = false }: { y: number; left: readonly [string, string]; right: string; on?: boolean }) => (
  <g>
    <Box x={110} y={y} w={250} h={68} t={left[0]} sub={left[1]} tone="gray" size={18} />
    <Arrow pts={[[370, y + 34], [476, y + 34]]} color={on ? DEEP_BLUE : undefined} width={on ? 3.4 : undefined} />
    <Box x={490} y={y} w={300} h={68} t={right} tone={on ? 'blue' : 'plain'} dash={!on} size={18} />
  </g>
);

/** The two groups of heads found by reading the weights, with the attention the writers pay to the previous token (lab 3.4). */
export const HeadsNetFig = ({ proven = false }: { proven?: boolean }) => (
  <Fig h={proven ? 214 : 244} label="Năm head ghi được từ trước là gì, với mức chú ý dành cho từ đứng trước: 1.0 là 0.20, 2.2 là 0.48, 3.3 là 0.30, 3.7 là 0.53, 4.11 là 0.99. Năm induction head là 5.1, 5.5, 6.9, 7.2, 7.10">
    {([[WRITERS, 14, 'ghi được "từ trước là gì"'], [FINDERS, 162, 'tìm ghi chú đó rồi chép']] as const).map(([heads, y, t], k) => (
      <g key={t}>
        <T x={300} y={y + 29} anchor="end" size={16}>{t}</T>
        {heads.map((h, i) => <Box key={h} x={326 + i * 108} y={y} w={94} h={46} t={h} tone={!k && h === '4.11' ? 'blue' : 'plain'} size={18} />)}
      </g>
    ))}
    <T x={300} y={84} anchor="end" size={15} weight={500} color={MUTED}>chú ý dành cho từ đứng trước</T>
    {[0.2, 0.48, 0.3, 0.53, 0.99].map((v, i) => <T key={v} x={373 + i * 108} y={84} size={16} weight={v > 0.9 ? 800 : 500} color={v > 0.9 ? DEEP_BLUE : MUTED}>{v.toFixed(2)}</T>)}
    <path d="M 326 100 V 108 H 852 V 100" fill="none" stroke="#94A3B8" strokeWidth={2} />
    <Arrow pts={[[589, 109], [589, 152]]} width={3} />
    <T x={604} y={136} anchor="start" size={15} weight={500} color={MUTED}>lớp trước ghi, lớp sau đọc</T>
    {!proven && <Note y={238}>Đo ở lab 3.4, chưa chứng minh là mô hình cần chúng</Note>}
  </Fig>
);

const WindowScoreFig = () => (
  <Fig h={250} label="Điểm 6.7 của Window thứ hai gồm 1.6 từ ghi chú của head 4.11, 2.2 từ bốn head cùng nhóm, 0.6 từ embedding và lớp 0, 2.3 từ các khối còn lại">
    <Bars x={40} y={8} labelW={300} w={420} h={36} gap={14} full={3} tone="blue" best={[0, 1]} fmt={(v) => `+${v.toFixed(1)}`} items={[['ghi chú của head 4.11', 1.64], ['ghi chú của 1.0, 2.2, 3.3, 3.7', 2.16], ['embedding và lớp 0', 0.62], ['mọi khối còn lại trước lớp 7', 2.32]]} />
    <Note y={244}>Tách được vì vector là tổng các phần đã ghi. Dòng thứ ba khác 1.4 của bảng QK, vì query ở đây lấy từ lúc GPT-2 chạy</Note>
  </Fig>
);

const CIRCUIT_SLIDES = {
  'ic-knows': slide(<>Muốn chép đúng, "Oliver" cuối phải tìm token đứng sau "Oliver". Nhưng vector của "Window" <B>chưa ghi gì về từ trước nó</B>.</>, <KnowsFig />),
  'ic-position': slide(<>Trước hết phải biết từ nào đứng trước từ nào. Thông tin đó có từ đầu, vì mỗi token được cộng thêm <B>vector vị trí</B>.</>, <PositionFig />),
  'ic-previous': slide(<>Một head có thể dùng vị trí để nhìn <B>token đứng ngay trước</B>. Ở ví dụ này, token ở vị trí 3 cho điểm cao với vị trí 2.</>, <PreviousFig />),
  'ic-previous-real': slide(<>Head 4.11 thật cũng cần vị trí. Bỏ hết vector vị trí thì nó <B>gần như không còn nhìn token trước</B>.</>, (
    <Fig h={166} label="Mức chú ý head 4.11 dành cho token đứng trước là 0.99 khi có vector vị trí và 0.10 khi bỏ vector vị trí">
      <Bars x={90} y={8} labelW={220} w={470} h={40} gap={18} full={1} best={1} tone="blue" fmt={(v) => v.toFixed(2)} items={[['có vector vị trí', 0.99], ['bỏ vector vị trí', 0.1]]} />
      <Note y={136}>Mức chú ý dành cho token đứng trước, trên chuỗi token ngẫu nhiên</Note>
    </Fig>
  )),
  'ic-slots': slide(<>Để tính bằng tay, ta giả sử mỗi vector có hai ngăn, "từ này" và "từ trước". GPT-2 không có ngăn riêng như vậy. Lúc đầu <B>ngăn thứ hai trống</B>.</>, <SlotsFig />),
  'ic-step1': slide(<>Bước 1. Head ở lớp trước nhìn từ đứng trước rồi <B>ghi từ đó vào ngăn thứ hai</B>. Phần ghi thêm này ta gọi là ghi chú, ở "Window" nó là "từ trước là Oliver".</>, <Step1Fig />),
  'ic-query-key': slide(<>Bước 2. Head ở lớp sau tạo query từ ngăn "từ này", nhưng <B>tạo key từ ngăn "từ trước"</B>. Nhờ vậy, query của "Oliver" cuối trùng với key của "Window".</>, <ReadSlotsFig />),
  'ic-score': slide(<>So query đó với key của cả bốn token, chỉ <B>hàng "Window"</B> khớp. Ghi chú nằm trong key, nên đây là K-composition của bài 3.1.</>, <ScoreFig />),
  'ic-copy': slide(<>Bước 3. Value lấy từ ngăn "từ này". Head gần như chỉ nhìn "Window", nên <B>mang về chữ "Window"</B>.</>, <CopyFig />),
  'ic-name': slide(<>Hai head này gộp lại là <B>induction circuit</B>. Riêng head ở lớp sau, như 7.10, gọi là induction head.</>, <PatternFig />),
  'ic-real': slide(<>GPT-2 không có ngăn, ghi chú của 4.11 chỉ là 768 số. Muốn biết nó nói gì, ta <B>nhân nó với W<sub>K</sub> của 7.10</B>, rồi xem query của token nào khớp nhất.</>, <RealFig />),
  'ic-note': slide(<>Với "Oliver" và "seven", token khớp nhất đúng là từ đứng trước. Với "Emma" và "school" thì ra token khác, nên ghi chú này <B>không phải lúc nào cũng đúng</B>.</>, (
    <div>
      <Table size={16} hl={1} head={['Từ đứng trước thật', 'Khớp nhất', 'Hạng 2', 'Hạng 3']} rows={[
        ['Oliver', 'Oliver', 'Orion', 'enchanted'],
        ['seven', 'seven', 'seven (không có dấu cách)', 'Seven'],
        ['Emma', 'Helen', 'Emil', 'Ezekiel'],
        ['school', 'land', 'Town', 'town'],
      ]} />
    </div>
  )),
  'ic-heads': slide(<>Không chỉ 4.11. Lab 3.4 cho từng head nhìn một token, rồi tìm được năm head ghi được loại ghi chú này. Khi chạy thật, <B>chỉ 4.11</B> nhìn gần hết vào từ đứng trước.</>, <HeadsNetFig />),
  'ic-window-score': slide(<>Quay lại câu hỏi của bài 3.1. Tách điểm của "Window" ra từng phần, ta thấy hơn một nửa đến từ <B>ghi chú của năm head</B> đó.</>, <WindowScoreFig />),
  'ic-known': slide(<>Ta đã giải thích được <B>hơn một nửa số điểm</B> 7.10 dành cho "Window". Nhưng tất cả mới là đọc và quan sát, ta chưa thử sửa gì trong mô hình.</>, (
    <Known rows={[
      ['Head ở lớp trước ghi từ đứng trước vào mỗi token', 'Đổi ghi chú thì câu trả lời có đổi theo không (chương 4)'],
      ['Induction head tìm ghi chú đó qua key, rồi chép token ở đó', 'Tắt các head này thì GPT-2 còn đoán được tên không (chương 4)'],
      ['Ghi chú cho "Window" 3.8 trong 6.7 điểm', '2.3 điểm từ các khối khác đến từ đâu (chưa tách)'],
      ['GPT-2 có năm induction head', 'Chúng có làm việc khác ngoài chép tên không (bài 3.3)'],
    ]} />
  )),
  'ic-sources': slide(<>Các số trên GPT-2 small do khóa học đo. Circuit này và tên gọi induction head lấy từ nguồn thứ nhất.</>, <Sources items={[
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits'],
    ['Olsson và cộng sự, 2022', 'In-context Learning and Induction Heads'],
  ]} />),
};

// ── 3.3 Bằng chứng về induction head ──

const ClaimFig = () => (
  <Fig h={196} label="Bài 3.2 đã thấy induction head chép lại một cái tên. Bài này hỏi nó có làm phần lớn in-context learning không, kể cả dịch và gán nhãn theo ví dụ">
    <Box x={30} y={50} w={270} h={76} t="chép lại một cái tên" sub="đã thấy ở bài 3.2" tone="gray" size={17} />
    <Arrow pts={[[308, 88], [446, 88]]} dash="7 6" />
    <T x={377} y={74} size={16} color={MUTED}>giả thuyết</T>
    <Box x={452} y={12} w={420} h={152} t="phần lớn in-context learning" sub="làm theo ví dụ, dịch, gán nhãn" tone="blue" size={18} dash />
    <Note y={190}>In-context learning là dùng thông tin ở phần đầu prompt (bài 2.1)</Note>
  </Fig>
);

const MeasureFig = () => (
  <Fig h={206} label="Ở token thứ 50, từ đúng có xác suất 0.20 nên loss 1.61. Ở token thứ 500, từ đúng có xác suất 0.30 nên loss 1.20. Điểm in-context learning là 0.41">
    <Table3 />
    <Note y={198}>{ILLUSTRATIVE}. 0.41 nghĩa là xác suất của từ đúng gấp 1.5 lần, từ 0.20 lên 0.30</Note>
  </Fig>
);
const Table3 = () => (
  <g>
    {([[26, 'token thứ 50', '0.20', '1.61'], [96, 'token thứ 500', '0.30', '1.20']] as const).map(([y, t, p, l]) => (
      <g key={t}>
        <Box x={40} y={y} w={180} h={48} t={t} tone="plain" size={17} />
        <Arrow pts={[[226, y + 24], [262, y + 24]]} />
        <Box x={268} y={y} w={204} h={48} t={`từ đúng được ${p}`} tone="gray" size={16} />
        <Arrow pts={[[478, y + 24], [514, y + 24]]} />
        <Box x={520} y={y} w={130} h={48} t={`loss ${l}`} tone="gray" size={16} />
      </g>
    ))}
    <path d="M 662 50 H 684 V 120 H 662" fill="none" stroke="#94A3B8" strokeWidth={2} />
    <Arrow pts={[[684, 85], [712, 85]]} />
    <Box x={718} y={54} w={154} h={62} t="0.41" sub="1.61 − 1.20" tone="blue" size={22} />
    <T x={795} y={140} size={15}>điểm in-context</T>
    <T x={795} y={159} size={15}>learning</T>
  </g>
);

const CX = (b: number) => 110 + b * 68;
const CY = (v: number) => 204 - v * 340;

const JumpFig = ({ one }: { one?: boolean }) => (
  <Fig h={268} label={one ? 'Đường của mô hình một lớp gần như nằm ngang, đường của mô hình từ hai lớp tăng nhanh giữa 2.5 và 5 tỉ token' : 'Điểm in-context learning dưới 0.15 trước 2.5 tỉ token, tăng nhanh tới khoảng 0.4 trong đoạn 2.5 đến 5 tỉ token rồi giữ nguyên'}>
    <rect x={CX(2.5)} y={26} width={CX(5) - CX(2.5)} height={178} fill={TONES.gray.fill} />
    {!one && <T x={CX(3.75)} y={18} size={15}>induction head hình thành</T>}
    <path d={`M 110 20 V 204 H ${CX(10.6)}`} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
    {[0, 0.2, 0.4].map((v) => <T key={v} x={98} y={CY(v) + 5} anchor="end" weight={600} color={MUTED}>{v}</T>)}
    {[2.5, 5, 10].map((v) => <T key={v} x={CX(v)} y={226} weight={600} color={MUTED}>{`${v} tỉ`}</T>)}
    <T x={CX(7.5)} y={226} size={14} weight={500} color={MUTED}>số token đã train</T>
    <path d={`M ${CX(0.2)} ${CY(0.04)} C ${CX(1.4)} ${CY(0.1)} ${CX(2.4)} ${CY(0.1)} ${CX(2.9)} ${CY(0.14)} C ${CX(3.5)} ${CY(0.2)} ${CX(3.7)} ${CY(0.4)} ${CX(5)} ${CY(0.4)} H ${CX(10.4)}`} fill="none" stroke={one ? '#94A3B8' : TONES.blue.stroke} strokeWidth={4} />
    <T x={CX(8)} y={CY(0.4) - 12} size={16} color={one ? MUTED : DEEP_BLUE}>{one ? 'mô hình từ 2 lớp' : 'khoảng 0.4'}</T>
    {one && <path d={`M ${CX(0.2)} ${CY(0.03)} C ${CX(2)} ${CY(0.08)} ${CX(4)} ${CY(0.1)} ${CX(10.4)} ${CY(0.11)}`} fill="none" stroke={TONES.blue.stroke} strokeWidth={4} />}
    {one && <T x={CX(8)} y={CY(0.11) - 12} size={16} color={DEEP_BLUE}>mô hình 1 lớp</T>}
    <Note y={260}>{one ? 'Trục dọc là điểm in-context learning. Đường vẽ phác, không phải số đo' : 'Trục dọc là điểm in-context learning. Đường vẽ phác, các mốc lấy từ Olsson và cộng sự, 2022'}</Note>
  </Fig>
);

/** Two readings of the same timing. `on` lights one of them. */
const CauseFig = ({ on }: { on?: 0 | 1 }) => (
  <Fig h={196} label="Hai cách giải thích. Induction head làm tăng in-context learning, hoặc một thay đổi khác làm cả hai cùng tăng">
    <g opacity={on === 1 ? 0.3 : 1}>
      <T x={220} y={18} size={16}>cách hiểu thứ nhất</T>
      <Box x={14} y={86} w={160} h={52} t="induction head" tone={on === 0 ? 'blue' : 'plain'} size={16.5} />
      <Arrow pts={[[180, 112], [252, 112]]} width={3.4} color={on === 0 ? DEEP_BLUE : undefined} />
      <Box x={258} y={86} w={172} h={52} t="in-context learning" tone="plain" size={16} />
    </g>
    <path d="M 450 20 V 176" stroke="#CBD5E1" strokeWidth={1.6} />
    <g opacity={on === 0 ? 0.3 : 1}>
      <T x={680} y={18} size={16}>cách hiểu thứ hai</T>
      <Box x={590} y={38} w={180} h={48} t="một thay đổi khác" tone={on === 1 ? 'blue' : 'plain'} size={16.5} />
      <Arrow pts={[[640, 92], [572, 128]]} width={3} color={on === 1 ? DEEP_BLUE : undefined} />
      <Arrow pts={[[720, 92], [788, 128]]} width={3} color={on === 1 ? DEEP_BLUE : undefined} />
      <Box x={476} y={132} w={180} h={48} t="induction head" tone="plain" size={16.5} />
      <Box x={704} y={132} w={180} h={48} t="in-context learning" tone="plain" size={16} />
    </g>
  </Fig>
);

/** Each token's key mixed with the key of the token before it: one part its own, three parts from before. */
const SmearedFig = () => (
  <Fig h={202} label="Trộn 1 phần key của chính nó với 3 phần key của token trước. Oliver được key 0.5, 0 nên điểm 1. Window được key 1.5, 0.5 nên điểm 3, cao hơn">
    {([[284, '¼ key của nó'], [462, '¾ key của token trước'], [646, 'key đã trộn'], [800, 'điểm với query (2, 0)']] as const).map(([x, t]) => <T key={t} x={x} y={20} size={15.5}>{t}</T>)}
    {([['Oliver', ['2', '0'], ['0', '0'], ['0.5', '0'], '1'], ['Window', ['0', '2'], ['2', '0'], ['1.5', '0.5'], '3']] as const).map(([t, own, before, mixed, score], i) => {
      const y = 36 + i * 70;
      return (
        <g key={t}>
          <Box x={50} y={y} w={128} h={46} t={t} tone={i ? 'blue' : 'plain'} size={18} />
          <Vec x={222} y={y} v={own} tone="pink" pitch={62} />
          <T x={373} y={y + 30} size={18}>+</T>
          <Vec x={400} y={y} v={before} tone="pink" pitch={62} />
          <Arrow pts={[[532, y + 23], [576, y + 23]]} />
          <Vec x={584} y={y} v={mixed} tone={i ? 'blue' : 'gray'} pitch={62} />
          <Arrow pts={[[716, y + 23], [774, y + 23]]} />
          <Box x={782} y={y} w={76} h={46} t={score} tone={i ? 'blue' : 'gray'} size={20} />
        </g>
      );
    })}
    <Note y={194}>{ILLUSTRATIVE}. Trong bài báo, tỉ lệ này được học khi train</Note>
  </Fig>
);

/** Two sentences on two rows. The head reads one word and looks at the word after its counterpart. */
const TranslateFig = () => {
  const xs = [250, 400, 550];
  return (
    <Fig h={262} label="Câu tiếng Anh The cat sleeps, câu tiếng Pháp Le chat. Head đọc chat, nhìn sleeps, từ đứng sau cat. Từ kế tiếp đúng là dort">
      {(['The', 'cat', 'sleeps'] as const).map((t, i) => <Box key={t} x={xs[i] - 58} y={24} w={116} h={46} t={t} tone={i === 2 ? 'blue' : 'plain'} size={18} />)}
      {(['Le', 'chat'] as const).map((t, i) => <Box key={t} x={xs[i] - 58} y={150} w={116} h={46} t={t} tone={i ? 'gray' : 'plain'} size={18} />)}
      <Box x={xs[2] - 58} y={150} w={116} h={46} t="dort" tone="plain" size={18} dash />
      <path d="M 400 146 V 76" stroke="#94A3B8" strokeWidth={2} strokeDasharray="5 5" />
      <T x={390} y={116} anchor="end" size={15} color={MUTED}>cùng nghĩa</T>
      <Arrow pts={[[438, 146], [530, 78]]} color={TONES.green.stroke} width={4} />
      <T x={502} y={122} anchor="start" size={16} color={TONES.green.text}>head nhìn</T>
      <T x={620} y={178} anchor="start" size={16}>từ cần đoán, nghĩa là "ngủ"</T>
      <Note y={254}>Câu chỉ để minh họa. Head thật được thử với tiếng Anh, Pháp và Đức</Note>
    </Fig>
  );
};

const PATTERN_ROWS: ReadonlyArray<readonly [string, string, string]> = [['July cat', '0', 'tháng, con vật'], ['May apple', '1', 'tháng, trái cây'], ['green dog', '2', 'màu, con vật'], ['red grape', '3', 'màu, trái cây']];

const LabelFig = () => (
  <Fig h={276} label="Prompt có bốn dòng mẫu với nhãn từ 0 tới 3. Dòng cuối là March horse, cùng loại tháng và con vật với dòng July cat, nên head nhìn vào nhãn 0">
    <T x={258} y={18} size={15} weight={500} color={MUTED}>dòng trong prompt</T>
    <T x={640} y={18} size={15} weight={500} color={MUTED}>loại, mô hình phải tự nhận ra</T>
    {PATTERN_ROWS.map(([t, n, kind], i) => (
      <g key={t}>
        <Box x={150} y={28 + i * 44} w={180} h={38} t={`${t}:`} tone="plain" size={17} />
        <Box x={338} y={28 + i * 44} w={54} h={38} t={n} tone={i ? 'plain' : 'blue'} size={18} />
        <T x={640} y={53 + i * 44} size={16} weight={i ? 500 : 800}>{kind}</T>
      </g>
    ))}
    <Box x={150} y={212} w={180} h={38} t="March horse:" tone="gray" size={17} />
    <T x={640} y={237} size={16}>tháng, con vật</T>
    <path d="M 334 231 C 470 231 470 47 408 47" fill="none" stroke={TONES.green.stroke} strokeWidth={3.6} />
    <Arrow pts={[[410, 47], [395, 47]]} color={TONES.green.stroke} width={3.2} />
    <T x={468} y={146} anchor="start" size={16} color={TONES.green.text}>head nhìn</T>
    <Note y={272}>Từ chỉ để minh họa. Olsson và cộng sự, 2022</Note>
  </Fig>
);

const EVIDENCE_SLIDES = {
  'ie-claim': slide(<>Chép lại một cái tên là việc nhỏ. Olsson và cộng sự (2022) đưa ra giả thuyết lớn hơn, rằng induction head làm <B>phần lớn in-context learning</B>.</>, <ClaimFig />),
  'ie-measure': slide(<>Trước hết cần một con số cho in-context learning. Họ lấy loss ở token thứ 50 trừ loss ở token thứ 500. Hiệu càng lớn thì mô hình <B>càng tận dụng được phần đã đọc</B>.</>, <MeasureFig />),
  'ie-jump': slide(<>Khi train, điểm này <B>tăng nhanh trong một đoạn ngắn</B>. Induction head cũng hình thành đúng trong đoạn đó, nên có thể hai việc liên quan tới nhau.</>, <JumpFig />),
  'ie-one-layer': slide(<><B>Mô hình một lớp</B> không có đoạn tăng nhanh. Induction head cần đọc ghi chú của một head ở lớp trước, mà mô hình này không có lớp trước.</>, <JumpFig one />),
  'ie-cause': slide(<>Hai thứ xuất hiện cùng lúc chưa chắc thứ này gây ra thứ kia. Có <B>hai cách hiểu</B> đều khớp với những gì vừa thấy.</>, <CauseFig />),
  'ie-cause-direct': slide(<>Cách hiểu thứ nhất là <B>induction head tạo ra</B> in-context learning. Nếu đúng, thêm induction head vào thì in-context learning phải tăng, và tắt đi thì nó phải giảm.</>, <CauseFig on={0} />),
  'ie-cause-other': slide(<>Cách hiểu thứ hai là <B>một thay đổi khác</B> lúc train làm cả hai cùng tăng. Nếu đúng, chỉ sửa riêng induction head thì in-context learning sẽ không đổi.</>, <CauseFig on={1} />),
  'ie-smeared': slide(<>Để kiểm, Olsson và cộng sự <B>trộn key của token trước vào key của mỗi token</B>. Nhờ vậy key của "Window" có sẵn thông tin "từ trước là Oliver", dù không head nào ghi.</>, <SmearedFig />),
  'ie-ready': slide(<>Nếu mô hình một lớp chỉ thiếu ghi chú, giờ nó phải có đoạn tăng nhanh. Kết quả đúng như vậy, mô hình một lớp với key đã trộn <B>cũng có đoạn tăng nhanh</B>.</>, (
    <Fig h={188} label="Mô hình một lớp với key bình thường không có đoạn tăng nhanh. Với key đã trộn thì có">
      <PairRow y={14} left={['1 lớp', 'key bình thường']} right="không có đoạn tăng nhanh" />
      <PairRow y={106} left={['1 lớp', 'key đã trộn sẵn']} right="có đoạn tăng nhanh" on />
    </Fig>
  )),
  'ie-ablate': slide(<>Họ còn tắt từng head một rồi đo in-context learning giảm bao nhiêu. Ở mô hình nhỏ chỉ có attention, <B>gần như toàn bộ</B> in-context learning đến từ induction head.</>, (
    <Fig h={286} label="Mô hình nhỏ chỉ có attention, gần như toàn bộ in-context learning đến từ induction head. Mô hình nhỏ có MLP, kết quả chỉ mới gợi ý. Mô hình lớn chưa thử">
      <T x={640} y={14} size={15} weight={500} color={MUTED}>phần đến từ induction head</T>
      <PairRow y={26} left={['mô hình nhỏ', 'chỉ có attention']} right="gần như toàn bộ" on />
      <PairRow y={112} left={['mô hình nhỏ', 'có thêm MLP']} right="có dấu hiệu, chưa chắc" />
      <PairRow y={198} left={['mô hình lớn', 'có thêm MLP']} right="chưa thử" />
    </Fig>
  )),
  'ie-translate': slide(<>Ở một mô hình 40 lớp, có induction head không cần hai từ giống hệt nhau. Đọc "chat", nó tìm từ <B>đứng sau từ cùng nghĩa</B> ở câu tiếng Anh.</>, <TranslateFig />),
  'ie-pattern': slide(<>Một head khác thường tìm dòng <B>cùng loại</B> với dòng đang đọc rồi nhìn vào nhãn của dòng đó. Đây là làm theo ví dụ, giống "Italy: Rome" ở bài 2.1.</>, <LabelFig />),
  'ie-known': slide(<>Bằng chứng mạnh nhất nằm ở <B>mô hình nhỏ chỉ có attention</B>. Có thêm MLP thì yếu hơn, còn với mô hình lớn mới chỉ thấy hai thứ xuất hiện cùng lúc.</>, (
    <Known rows={[
      ['Induction head và in-context learning xuất hiện cùng lúc khi train', 'Ở mô hình lớn, induction head làm bao nhiêu phần'],
      ['Ở mô hình nhỏ chỉ có attention, gần như toàn bộ in-context learning đến từ induction head', 'Tự đọc ghi chú của 4.11 từ trọng số (lab 3.4)'],
      ['Vài induction head khớp theo nghĩa hoặc theo loại', 'Tự train thì có thấy đoạn tăng nhanh không (lab 3.5)'],
    ]} />
  )),
  'ie-sources': slide(<>Mọi số đo và phép thử trong bài lấy từ một nguồn. Các ví dụ ghi "minh họa" là của khóa học.</>, <Sources items={[
    ['Olsson và cộng sự, 2022', 'In-context Learning and Induction Heads'],
  ]} />),
};

export const INDUCTION_SLIDES = { ...CIRCUIT_SLIDES, ...EVIDENCE_SLIDES };
