// Chapter 2, last part: reading a head from its weights. QK (2.6) is where it looks, OV (2.7) is what it brings back.
// Every number without the note "chỉ để minh họa" was measured on GPT-2 small (lab 2.8) or is cited. The toy head is in `ToyHead`.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Fig, Grid, heat, MUTED, slide, Sources, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { NAMES, TOY_SCORES, TOY_WRITES } from './ToyHead';
import { Hot, ILLUSTRATIVE, Known, Look, Mat, NamedVec, Note, num, SentenceRow, TableNote } from './shared';

const Sub = ({ k }: { k: 'Q' | 'K' | 'V' | 'O' }) => <>W<sub>{k}</sub></>;
const signed = (v: number, max: number) => (v >= 0 ? `rgba(127, 178, 122, ${(0.08 + 0.72 * v / max).toFixed(2)})` : `rgba(220, 107, 107, ${(0.08 - 0.62 * v / max).toFixed(2)})`);

// ── 2.6 QK circuit ──

const LookFig = () => (
  <Fig h={212} label="Từ Oliver cuối, head 7.10 dành 0.16 chú ý cho Window đầu và 0.80 cho Window thứ hai">
    <Look from={15} to={3} y={136} h={150} w={2} label="0.16" />
    <Look from={15} to={10} y={136} h={74} w={6} label="0.80" />
    <SentenceRow y={138} tones={{ 3: 'blue', 10: 'blue', 15: 'gray' }} fade />
    <Note y={202}>Mức chú ý của head 7.10 khi đọc "Oliver" cuối, đã gặp ở bài 2.2</Note>
  </Fig>
);

const OppositeFig = () => {
  const bar = (y: number, v: number, tone: ToneName, t: string) => (
    <g>
      <path d={`M 450 ${y - 6} V ${y + 36}`} stroke="#94A3B8" strokeWidth={1.8} />
      <rect x={v > 0 ? 450 : 450 + v * 130} y={y} width={Math.abs(v) * 130} height={30} rx={6} fill={TONES[tone].stroke} />
      <T x={v > 0 ? 450 + v * 130 + 12 : 462} y={y + 21} anchor="start" size={17} weight={800} color={TONES[tone].text}>{t}</T>
    </g>
  );
  return (
    <Fig h={392} label="Head 7.10 nhìn hai chữ Window với tổng 0.96 và đẩy Window lên 1.02. Head 11.10 cũng nhìn hai chữ đó với tổng 0.54 nhưng kéo Window xuống 1.32">
      {bar(6, 1.02, 'green', 'head 7.10 đẩy "Window" lên 1.02')}
      <Look from={15} to={3} y={176} h={130} w={2} label="0.16" />
      <Look from={15} to={10} y={176} h={64} w={6} label="0.80" />
      <SentenceRow y={178} tones={{ 3: 'gray', 10: 'gray', 15: 'gray' }} fade />
      <Look from={15} to={3} y={214} h={130} w={4} label="0.39" tone="red" below />
      <Look from={15} to={10} y={214} h={64} w={2} label="0.15" tone="red" below />
      {bar(350, -1.32, 'red', 'head 11.10 kéo "Window" xuống 1.32')}
    </Fig>
  );
};

const TwoJobsFig = ({ ov = false }: { ov?: boolean }) => {
  const row = (y: number, m: React.ReactNode, name: string, does: string, tone: ToneName) => (
    <g>
      <Box x={14} y={y} w={180} h={62} t={m} tone={tone} size={19} />
      <Arrow pts={[[198, y + 31], [256, y + 31]]} />
      <Box x={260} y={y} w={300} h={62} t={does} sub={name} tone={tone} size={17} />
    </g>
  );
  return (
    <Fig h={222} label="W_Q và W_K quyết định nhìn đâu, gọi là QK circuit. W_V và W_O quyết định mang gì về, gọi là OV circuit">
      {row(10, <><Mat k="Q" />, <Mat k="K" /></>, ov ? 'QK circuit, bài 2.6' : 'QK circuit, bài này', 'nhìn vào token nào', ov ? 'gray' : 'blue')}
      {row(102, <><Mat k="V" />, <Mat k="O" /></>, ov ? 'OV circuit, bài này' : 'OV circuit, bài 2.7', 'mang gì từ token đó về', ov ? 'blue' : 'gray')}
      <Arrow pts={[[564, 41], [620, 41], [620, 72], [656, 72]]} />
      <Arrow pts={[[564, 133], [620, 133], [620, 102], [656, 102]]} />
      <Box x={660} y={54} w={226} h={66} t="phần head ghi" sub="vào token đang đọc" tone="plain" size={17} />
      <Note y={216}>Ở đây "circuit" là một cặp ma trận cùng làm một việc. Tên gọi theo Elhage và cộng sự, 2021</Note>
    </Fig>
  );
};

/** The toy score of one pair of words, computed in two different sentences. */
const SamePairFig = () => {
  const rows = [['Câu 1', ['Oliver', 'Window', 'went', 'Oliver'], 1], ['Câu 2', ['went', 'Oliver', 'Window', 'Oliver'], 2]] as const;
  return (
    <Fig h={262} label="Hai câu xếp chữ khác nhau. Trong cả hai câu, Oliver cuối nhìn Window với điểm chú ý là 4">
      {rows.map(([t, words, at], k) => {
        const y = 66 + k * 112;
        const x = (i: number) => 150 + i * 118;
        return (
          <g key={t}>
            <T x={84} y={y + 26} size={16}>{t}</T>
            {words.map((w, i) => <Box key={i} x={x(i)} y={y} w={104} h={40} t={w} tone={i === at ? 'blue' : i === 3 ? 'gray' : 'plain'} size={16} />)}
            <path d={`M ${x(3) + 52} ${y - 4} C ${x(3) + 52} ${y - 48} ${x(at) + 52} ${y - 48} ${x(at) + 52} ${y - 14}`} fill="none" stroke="#94A3B8" strokeWidth={2.6} />
            <Arrow pts={[[x(at) + 52, y - 16], [x(at) + 52, y - 3]]} width={2.6} />
            <T x={660} y={y + 26} anchor="start" size={16}>(2, 0) · (2, 0) =</T>
            <Box x={796} y={y - 2} w={66} h={44} t={num(TOY_SCORES[0][1])} tone="blue" size={20} />
          </g>
        );
      })}
      <Note y={250}>{ILLUSTRATIVE}. Query của "Oliver" và key của "Window" ở đây chỉ có hai số</Note>
    </Fig>
  );
};

const ToyTableFig = () => (
  <Fig h={252} label="Bảng điểm 3 nhân 3 của head tí hon. Chỉ ô hàng Oliver, cột Window là 4, mọi ô khác là 0">
    <T x={440} y={16} weight={600} color={MUTED}>token được nhìn</T>
    <Grid x={300} y={48} rows={3} cols={3} cw={90} ch={46} rowLabels={[...NAMES]} colLabels={[...NAMES]} size={18} cell={(i, j) => ({ t: num(TOY_SCORES[i][j]), fill: heat(TOY_SCORES[i][j] / 8), color: TOY_SCORES[i][j] ? DEEP_BLUE : MUTED, ring: TOY_SCORES[i][j] ? DEEP_BLUE : undefined })} />
    <T x={200} y={124} anchor="end" weight={600} color={MUTED}>token đang đọc</T>
    <T x={606} y={70} anchor="start" size={16}>đọc "Oliver" thì tìm "Window"</T>
    <T x={606} y={122} anchor="start" size={16} color={MUTED}>đọc "Window" thì không tìm gì</T>
    <T x={606} y={174} anchor="start" size={16} color={MUTED}>đọc "went" thì không tìm gì</T>
    <Note y={242}>{ILLUSTRATIVE}</Note>
  </Fig>
);

/** What the vector of one word holds by the time a head reads it. The table only knows the first part. */
const AssumeFig = () => {
  const stack = (x: number, title: string, parts: ReadonlyArray<readonly [string, ToneName]>) => (
    <g>
      <T x={x + 150} y={22} size={16}>{title}</T>
      {parts.map(([t, tone], i) => <Box key={t} x={x} y={200 - i * 54} w={300} h={48} rx={9} t={t} tone={tone} size={15} />)}
    </g>
  );
  return (
    <Fig h={290} label="Ở lớp 0, vector của Oliver chỉ gồm embedding và vị trí. Ở lớp 7, nó có thêm phần MLP lớp 0 tính từ embedding và những gì các lớp trước đã ghi">
      {stack(110, 'Head ở lớp 0 đọc', [['embedding của "Oliver"', 'blue'], ['vị trí trong câu', 'gray']])}
      {stack(490, 'Head ở lớp 7 đọc', [['embedding của "Oliver"', 'blue'], ['MLP lớp 0 ghi, tính từ embedding', 'blue'], ['vị trí trong câu', 'gray'], ['những phần khác lớp 0 đến 6 đã ghi', 'gray']])}
      <Note y={278}>Phần xanh giống nhau ở mọi câu nên bảng QK tính được, phần xám đổi theo câu</Note>
    </Fig>
  );
};

/** QK of head 0.5, score minus the mean of its row. Output of lab 2.8. */
const QK05_WORDS = ['Oliver', 'Window', 'went', 'school', 'Today'];
const QK05 = [
  [24.7, -5.7, -6.5, -7.6, -4.9],
  [-3.6, 22.2, -13.7, -4.9, -0.1],
  [-3.3, -13.3, 24.9, -2.6, -5.7],
  [-6.3, -7.2, -5.5, 20.5, -1.5],
  [-5.8, -5.0, -7.4, -1.7, 19.9],
];

const RealQkFig = () => (
  <Fig h={290} label="Bảng QK của head 0.5 đậm nhất trên đường chéo, từ 19.9 đến 24.9. Các ô khác đều âm">
    <T x={458} y={14} weight={600} color={MUTED}>token được nhìn</T>
    <Grid x={260} y={44} rows={5} cols={5} cw={76} ch={38} rowLabels={QK05_WORDS} colLabels={QK05_WORDS} cell={(i, j) => ({ t: num(QK05[i][j], 1), fill: heat(Math.max(0, QK05[i][j]) / 24.9), color: QK05[i][j] > 18.7 ? '#FFFFFF' : DARK_INK })} />
    <T x={184} y={156} anchor="end" weight={600} color={MUTED}>token đang đọc</T>
    <Note y={282}>Điểm chú ý trừ trung bình của hàng, dương là được nhìn nhiều hơn</Note>
  </Fig>
);

const CheckFig = () => (
  <Fig h={236} label="Khi chạy câu Oliver, từ Oliver cuối head 0.5 dành 0.49 cho Oliver đầu, 0.28 cho Oliver thứ hai và 0.22 cho chính nó">
    <Look from={15} to={2} y={150} h={166} w={5} label="0.49" />
    <Look from={15} to={9} y={150} h={76} w={3} label="0.28" />
    <SentenceRow y={152} tones={{ 2: 'green', 9: 'green', 15: 'green' }} fade />
    <T x={868} y={212} anchor="end" size={15.5} color={TONES.green.text}>0.22 cho chính nó</T>
    <Note x={340} y={212}>Mức chú ý đo được khi GPT-2 đọc câu Oliver</Note>
  </Fig>
);

/** Matrix product drawn as rectangles with their sizes. `blocks` is [label, width, height, size text, tone]. */
const ShapesFig = ({ blocks, out, outSize, note, label }: { blocks: ReadonlyArray<readonly [React.ReactNode, number, number, string, ToneName]>; out: string; outSize: string; note: string; label: string }) => {
  const gap = 34;
  const total = blocks.reduce((s, b) => s + b[1] + gap, 0) + 150;
  let x = (900 - total) / 2;
  const mid = 104;
  return (
    <Fig h={238} label={label}>
      {blocks.map(([t, w, h, size, tone], i) => {
        const at = x;
        x += w + gap;
        return (
          <g key={i}>
            {i > 0 && <T x={at - gap / 2} y={mid + 6} size={18}>·</T>}
            <rect x={at} y={mid - h / 2} width={w} height={h} rx={7} fill={TONES[tone].fill} stroke={TONES[tone].stroke} strokeWidth={1.8} />
            <T x={at + w / 2} y={w > 40 && h > 40 ? mid + 6 : mid - h / 2 - 12} size={16} color={TONES[tone].text}>{t}</T>
            <T x={at + w / 2} y={204} size={14} weight={500} color={MUTED}>{size}</T>
          </g>
        );
      })}
      <T x={x - gap / 2 + 2} y={mid + 7} size={20}>=</T>
      <Box x={x + 10} y={mid - 26} w={140} h={52} t={out} tone="blue" size={16} />
      <T x={x + 80} y={204} size={14} weight={500} color={MUTED}>{outSize}</T>
      <Note y={232}>{note}</Note>
    </Fig>
  );
};

/** Head 7.10 at the last token: score of each word from the QK table, and the score when GPT-2 really runs. Both minus the mean over the 16 tokens. */
const TABLE_VS_RUN = [['home', 3.6, -1.2], ['school', 2.9, -1.9], ['went', 2.1, -0.3], ['Window', 1.4, 6.7], ['Today', 0.7, -1.4], ['Oliver', -3.5, -1.8]] as const;

const MissingFig = () => (
  <Fig h={226} label="Theo bảng QK, từ Oliver head 7.10 cho home 3.6 điểm, cao hơn Window 1.4. Khi chạy thật, Window có 6.7 điểm, cao nhất">
    <Grid x={236} y={40} rows={1} cols={6} cw={98} ch={48} colLabels={TABLE_VS_RUN.map(([t]) => t)} size={18} cell={(_, j) => ({ t: num(TABLE_VS_RUN[j][1], 1), fill: heat(Math.max(0, TABLE_VS_RUN[j][1]) / 9) })} />
    <Grid x={236} y={112} rows={1} cols={6} cw={98} ch={48} size={18} cell={(_, j) => ({ t: num(TABLE_VS_RUN[j][2], 1), fill: heat(Math.max(0, TABLE_VS_RUN[j][2]) / 9), color: j === 3 ? '#FFFFFF' : DARK_INK })} />
    <T x={220} y={70} anchor="end" size={16}>theo bảng QK</T>
    <T x={220} y={142} anchor="end" size={16}>khi chạy câu Oliver</T>
    <Note y={192}>Token đang đọc là "Oliver" cuối. Điểm đã trừ trung bình của 16 token trong câu</Note>
  </Fig>
);

const QK_SLIDES = {
  'qk-question': slide(<>Ở "Oliver" cuối, head 7.10 nhìn gần hết vào hai token "Window". Bài này tìm xem trọng số nào khiến head <B>chọn nhìn token này</B> mà không nhìn token khác.</>, <LookFig />),
  'ov-two-jobs': slide(<>Một head làm hai việc, chọn token để nhìn rồi mang thông tin từ token đó về. Mỗi việc do <B>một cặp ma trận</B> quyết định, và bài này xem cặp thứ nhất.</>, <TwoJobsFig />),
  'qk-same-pair': slide(<>Tạm coi vector của mỗi token giống nhau ở mọi câu. Hai ma trận cũng không đổi, nên "Oliver" gặp "Window" ở câu nào cũng ra <B>cùng một điểm chú ý</B>.</>, <SamePairFig />),
  'ov-toy-table': slide(<>Nghĩa là ta tính sẵn được điểm cho mọi cặp token, <B>chưa cần câu nào</B>. Bảng này gọi là bảng QK. Đây là bảng của một head tí hon chỉ biết ba token.</>, <ToyTableFig />),
  'qk-assume': slide(<>Cách tính sẵn này <B>giả định</B> vector của "Oliver" giống nhau ở mọi câu. Ở lớp 0 thì gần đúng. Ở lớp sâu, vector đã nhận thêm nhiều thứ từ câu.</>, <AssumeFig />),
  'ov-qk-cells': slide(<>Đây là một góc bảng QK thật của head 0.5, ở lớp 0. Số lớn nằm trên <B>đường chéo</B>, tức là đọc token nào thì tìm đúng token đó.</>, <RealQkFig />),
  'qk-check': slide(<>Từ bảng, ta đoán head 0.5 tìm từ trùng. Cho GPT-2 đọc câu Oliver thì nó <B>làm đúng như vậy</B>.</>, <CheckFig />),
  'qk-shapes': slide(<>Viết gọn lại, điểm của một cặp là <B>một chuỗi phép nhân</B>. Nhân từ trái sang phải thì kích thước thu dần về một số.</>, (
    <ShapesFig
      label="Vector của token đang đọc 1 nhân 768, W_Q 768 nhân 64, W_K chuyển vị 64 nhân 768, vector của token được nhìn 768 nhân 1, ra một điểm"
      blocks={[['token đang đọc', 150, 18, '1 × 768', 'gray'], [<Mat key="q" k="Q" />, 52, 130, '768 × 64', 'amber'], [<Mat key="k" k="K" />, 130, 52, '64 × 768', 'pink'], ['token được nhìn', 18, 130, '768 × 1', 'gray']]}
      out="điểm chú ý" outSize="1 số" note="Ma trận thứ hai được xoay ngang (chuyển vị) để các kích thước khớp nhau. GPT-2 còn chia điểm này cho 8 (bài 1.3)"
    />
  )),
  'ov-missing': slide(<>Bảng QK coi vector của mỗi token giống nhau ở mọi câu. Với head 7.10 thì <B>không đúng như vậy</B>. Bảng đoán nó nhìn "home", còn khi chạy thật nó nhìn "Window".</>, <MissingFig />),
  'qk-known': slide(<>Đọc trọng số cho biết head tìm gì, <B>miễn là ta biết input của head</B> là vector nào.</>, (
    <Known rows={[
      ['Bảng QK cho biết đọc token này thì tìm token nào', 'Nhìn xong thì mang gì về (bài 2.7)'],
      ['Head 0.5 tìm từ trùng, đọc được chỉ từ trọng số', 'Với head ở lớp sâu, input có thêm gì (chương 3)'],
      ['Bảng QK của 7.10 không giải thích được vì sao nó nhìn "Window"', 'Head nào ghi thêm thông tin đó (chương 3)'],
    ]} />
  )),
  'qk-sources': slide(<>Các số được đo trên GPT-2 small. Cách tách một head thành QK và OV lấy từ nguồn sau.</>, <Sources items={[
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits'],
  ]} />),
};

// ── 2.7 OV circuit ──

/** From the word looked at to what the head writes, numbers of the toy head. */
const PathFig = () => (
  <Fig h={210} label="Vector của Window (0, 1, 0) nhân W_V ra value (0, 2), nhân W_O ra phần ghi (0, 2, 0)">
    <NamedVec x={16} y={70} v={['0', '1', '0']} names={NAMES} pitch={72} />
    <T x={128} y={142} size={15}>vector của "Window"</T>
    <Arrow pts={[[244, 97], [336, 97]]} />
    <T x={290} y={84} size={16} color={TONES.teal.text}>nhân <Mat k="V" /></T>
    <Vec x={344} y={70} v={['0', '2']} tone="teal" pitch={72} />
    <T x={420} y={142} size={15} color={TONES.teal.text}>value</T>
    <Arrow pts={[[500, 97], [592, 97]]} />
    <T x={546} y={84} size={16} color={TONES.green.text}>nhân <Mat k="O" /></T>
    <NamedVec x={600} y={70} v={TOY_WRITES[1].map((v) => num(v))} names={NAMES} tone="blue" pitch={90} />
    <T x={738} y={142} size={15} color={DEEP_BLUE}>phần ghi, nếu mức chú ý là 1</T>
    <Note y={186}>{ILLUSTRATIVE}. Trong GPT-2, value có 64 số</Note>
  </Fig>
);

/** Same value, two different output matrices. The part written is measured along the row of "Window". */
const TwoOutFig = () => {
  const row = (y: number, name: string, v: string, score: string, text: string, tone: ToneName) => (
    <g>
      <Box x={14} y={y} w={112} h={50} t={name} tone="gray" size={16} />
      <Arrow pts={[[132, y + 25], [164, y + 25]]} />
      <Vec x={170} y={y + 2} v={['0', v, '0']} tone={tone} pitch={60} />
      <T x={378} y={y + 33} size={20}>·</T>
      <Vec x={396} y={y + 2} v={['0', '1', '0']} tone="violet" pitch={60} />
      <T x={604} y={y + 33} size={20}>=</T>
      <Box x={626} y={y} w={70} h={50} t={score} tone={tone} size={20} />
      <T x={714} y={y + 32} anchor="start" size={16} weight={800} color={TONES[tone].text}>{text}</T>
    </g>
  );
  return (
    <Fig h={222} label="Phần ghi của head A là (0, 2, 0), đo theo hàng của Window ra cộng 2. Phần ghi của head B là (0, trừ 2, 0), ra trừ 2">
      <T x={264} y={18} size={15}>phần ghi</T>
      <T x={490} y={18} size={15} color={TONES.violet.text}>hàng của "Window"</T>
      <T x={661} y={18} size={15}>logit</T>
      {row(32, 'head A', '2', '+2', 'đẩy "Window" lên', 'green')}
      {row(112, 'head B', '−2', '−2', 'kéo "Window" xuống', 'red')}
      <Note y={206}>{ILLUSTRATIVE}. Hàng unembedding của "Window" ở đây là (0, 1, 0)</Note>
    </Fig>
  );
};

const ToyOvFig = () => (
  <Fig h={252} label="Bảng OV 3 nhân 3 của head tí hon. Nhìn Oliver thì đẩy Oliver 1, nhìn Window thì đẩy Window 2, nhìn went thì không đẩy gì">
    <T x={440} y={16} weight={600} color={MUTED}>token được đẩy</T>
    <Grid x={300} y={48} rows={3} cols={3} cw={90} ch={46} rowLabels={[...NAMES]} colLabels={[...NAMES]} size={18} cell={(i, j) => ({ t: num(TOY_WRITES[i][j]), fill: signed(TOY_WRITES[i][j], 3), color: TOY_WRITES[i][j] ? TONES.green.text : MUTED })} />
    <T x={200} y={124} anchor="end" weight={600} color={MUTED}>token được nhìn</T>
    <T x={606} y={70} anchor="start" size={16} color={MUTED}>nhìn "Oliver" thì đẩy "Oliver" 1</T>
    <T x={606} y={122} anchor="start" size={16}>nhìn "Window" thì đẩy "Window" 2</T>
    <T x={606} y={174} anchor="start" size={16} color={MUTED}>nhìn "went" thì không đẩy gì</T>
    <Note y={242}>{ILLUSTRATIVE}</Note>
  </Fig>
);

/** OV of two heads: row is the token looked at, column is the token whose logit changes. Output of lab 2.8. */
const OV_WORDS = ['Window', 'Lake', 'Bridge', 'Cloud'];
const OV710 = [[28.3, -4.3, 8, 0.3], [-5.3, 33.3, 5, 3.6], [9.8, 0.3, 30.3, 11.5], [0, -1, 9.9, 25.2]];
const OV1110 = [[-90, -4, -33, -43], [3, -117, 12, -38], [-32, 1, -91, -27], [-32, -28, -17, -86]];

const OvTablesFig = () => (
  <Fig h={312} label="Bảng OV của head 7.10 có đường chéo dương từ 25 đến 33. Bảng của head 11.10 có đường chéo âm từ trừ 86 đến trừ 117">
    {([[OV710, 88, 33, 'Head 7.10 đẩy lên', 'green'], [OV1110, 540, 117, 'Head 11.10 kéo xuống', 'red']] as const).map(([m, x, max, t, tone]) => (
      <g key={t}>
        <T x={x + 164} y={18} size={17} weight={800} color={TONES[tone].text}>{t}</T>
        <Grid x={x} y={54} rows={4} cols={4} cw={78} ch={42} rowLabels={OV_WORDS} colLabels={OV_WORDS} cell={(i, j) => ({ t: num(m[i][j], m === OV710 ? 1 : 0), fill: signed(m[i][j], max) })} />
      </g>
    ))}
    <Note y={262}>Hàng là token được nhìn, cột là token được đẩy hay kéo</Note>
    <Note y={304}>Chưa nhân mức chú ý và chưa qua Layer Norm cuối, nên chỉ so trong cùng một bảng</Note>
  </Fig>
);

/** One word looked at, the 50 257 tokens sorted by how much they are pushed. */
const CopyScoreFig = () => {
  const row = (y: number, name: string, at: number, score: string, tone: ToneName, text: string) => (
    <g>
      <T x={150} y={y + 25} anchor="end" size={16}>{name}</T>
      <rect x={170} y={y + 6} width={420} height={26} rx={7} fill="#EEF2F6" />
      <rect x={170} y={y + 6} width={34} height={26} rx={7} fill={TONES.green.fill} stroke={TONES.green.stroke} strokeWidth={1.4} />
      <rect x={556} y={y + 6} width={34} height={26} rx={7} fill={TONES.red.fill} stroke={TONES.red.stroke} strokeWidth={1.4} />
      <circle cx={at} cy={y + 19} r={8} fill={DEEP_BLUE} />
      <T x={650} y={y + 26} size={20} weight={800} color={TONES[tone].text}>{score}</T>
      <T x={690} y={y + 25} anchor="start" size={15.5} color={MUTED}>{text}</T>
    </g>
  );
  return (
    <Fig h={246} label="Xếp mọi token theo mức được đẩy. Token được nhìn nằm trong 10 token đầu thì cộng 1, trong 10 token cuối thì trừ 1, ở giữa thì 0">
      <T x={187} y={18} size={14} color={TONES.green.text}>đẩy nhiều nhất</T>
      <T x={573} y={18} size={14} color={TONES.red.text}>kéo nhiều nhất</T>
      {row(30, 'nhìn "Window"', 187, '+1', 'green', 'nằm trong 10 token đầu')}
      {row(80, 'nhìn "Lake"', 187, '+1', 'green', 'nằm trong 10 token đầu')}
      {row(130, 'nhìn "Cloud"', 380, '0', 'gray', 'ở giữa')}
      <T x={450} y={206} size={17}>điểm chép = (1 + 1 + 0) / 3 ≈ 0.67</T>
      <Note y={238}>Chấm tròn là vị trí của chính token được nhìn. {ILLUSTRATIVE}</Note>
    </Fig>
  );
};

const SuppressFig = () => (
  <Fig h={282} label="Đọc sau lớp 9, love có xác suất 90.7%. Head 10.7 nhìn lại chữ love với mức chú ý 0.81. Đọc sau lớp 10, love còn 20.5%">
    <T x={450} y={22} size={17}>All's fair in <tspan fontWeight={800} fill={DEEP_BLUE}>love</tspan> and …</T>
    <T x={450} y={46} size={15} weight={500} color={MUTED}>câu thành ngữ này kết thúc bằng "war", nghĩa là trong tình yêu và chiến tranh thì gì cũng được phép</T>
    <Bars x={90} y={66} labelW={220} w={420} h={34} gap={14} full={1} best={[0, 1]} fmt={(v) => `${(v * 100).toFixed(1)}%`} items={[['"love" sau lớp 9', 0.907], ['"love" sau lớp 10', 0.205]]} />
    <Box x={240} y={172} w={420} h={62} t={'Head 10.7 nhìn "love" với mức 0.81'} sub={'và kéo logit của "love" xuống 2.23'} tone="red" size={16} />
    <Note y={274}>Dự đoán cuối của GPT-2 small vẫn là "love", nhưng chỉ còn 3.9%</Note>
  </Fig>
);

const OV_SLIDES = {
  'ov-question': slide(<>Lab 2.5 để lại một chuyện lạ. Ở "Oliver" cuối, head 7.10 và 11.10 <B>cùng nhìn "Window"</B>, vậy mà một head đẩy "Window" lên, head kia kéo xuống.</>, <OppositeFig />),
  'ov-carry': slide(<>Bảng QK chỉ cho biết head nhìn vào đâu. Hai head này nhìn cùng một chỗ, nên khác biệt phải nằm ở <B>thứ chúng mang về</B>.</>, <TwoJobsFig ov />),
  'ov-step': slide(<>Khi head nhìn một token, vector của token đó được nhân với <Sub k="V" /> rồi <Sub k="O" />. Kết quả là <B>phần head ghi ra</B>. Đây là phép tính của bài 1.3, chỉ xét riêng "Window".</>, <PathFig />),
  'ov-two-out': slide(<>Phần ghi đó đẩy token nào? Lấy tích vô hướng với hàng của token trong bảng unembedding. Hai head có thể ghi <B>theo hai chiều ngược nhau</B>.</>, <TwoOutFig />),
  'ov-toy-ov': slide(<>Làm vậy với mọi token được nhìn, ta có <B>bảng OV</B>. Mỗi hàng trả lời một câu hỏi, nếu nhìn token này thì đẩy những token nào.</>, <ToyOvFig />),
  'ov-one-row': slide(<>Với head thật, một hàng có 50 257 ô. Ta chỉ xem mấy token được đẩy và bị kéo nhiều nhất khi head <B>nhìn "Window"</B>.</>, (
    <div>
      <Table size={16} head={['Head', 'Đẩy lên nhiều nhất', 'Kéo xuống nhiều nhất']} rows={[
        ['7.10', <Hot key="a" tone="green">Window, windows, window</Hot>, 'iety, FK, Karma'],
        ['11.10', 'Adin, Nil, Indust', <Hot key="b" tone="red">Window, window, windows</Hot>],
      ]} />
      <TableNote>Ô không tô màu là token không liên quan tới "Window"</TableNote>
    </div>
  )),
  'ov-two-tables': slide(<>Thử thêm ba cái họ khác thì vẫn vậy. Head 7.10 <B>đẩy đúng token nó nhìn</B>, head 11.10 kéo đúng token nó nhìn. Câu hỏi ở đầu bài đã có câu trả lời.</>, <OvTablesFig />),
  'ov-copy-score': slide(<>Muốn so 144 head với nhau thì cần một con số. <B>Điểm chép</B> cho +1 mỗi khi head đẩy mạnh chính token nó nhìn, −1 khi kéo mạnh, rồi lấy trung bình.</>, <CopyScoreFig />),
  'ov-copy-heads': slide(<>Chấm trên 200 token, phần lớn các head nhìn "từ sau từ trùng" ở lab 2.3 có <B>điểm chép cao</B>. Có ba head làm ngược lại rõ rệt.</>, (
    <div>
      <Table size={16} head={['Head', 'Điểm chép', 'Kiểu nhìn đo ở lab 2.3']} rows={[
        ['7.2', '+0.92', 'từ sau từ trùng'], ['6.9', '+0.89', 'từ sau từ trùng'], ['8.1', '+0.84', 'không kiểu nào'], ['7.10', '+0.80', 'từ sau từ trùng'], ['5.1', '+0.79', 'từ sau từ trùng'],
        ['11.10', <Hot key="a" tone="red">−0.67</Hot>, 'không kiểu nào'], ['8.10', <Hot key="b" tone="red">−0.72</Hot>, 'nhìn token đầu'], ['10.7', <Hot key="c" tone="red">−0.75</Hot>, 'không kiểu nào'],
      ]} />
      <TableNote>Năm head điểm cao nhất và ba head thấp nhất. Kiểu nhìn được đo trên chuỗi ngẫu nhiên</TableNote>
    </div>
  )),
  'ov-suppress': slide(<>Kéo xuống có ích khi các lớp trước định <B>lặp lại một từ vừa đọc</B>. Ở câu này, head 10.7 nhìn lại "love" và hạ nó xuống. Việc này gọi là copy suppression.</>, <SuppressFig />),
  'ov-shapes': slide(<>Viết gọn lại, bảng OV cũng là <B>một chuỗi phép nhân</B> với ma trận cố định. Lần này kết quả là 50 257 số, mỗi token trong từ điển một số.</>, (
    <ShapesFig
      label="Vector của token được nhìn 1 nhân 768, W_V 768 nhân 64, W_O 64 nhân 768, bảng unembedding 768 nhân 50 257, ra 50 257 số"
      blocks={[['token được nhìn', 130, 18, '1 × 768', 'gray'], [<Mat key="v" k="V" />, 52, 130, '768 × 64', 'teal'], [<Mat key="o" k="O" />, 130, 52, '64 × 768', 'green'], ['unembedding', 210, 130, '768 × 50 257', 'violet']]}
      out="một hàng OV" outSize="50 257 số" note="Bảng OV cũng dựa vào giả định của bài 2.6, là vector của token được nhìn giống nhau ở mọi câu"
    />
  )),
  'ov-tools': slide(<>Tới đây ta có năm cách nhìn vào GPT-2. Mỗi cách trả lời một câu hỏi, và <B>chưa cách nào chứng minh</B> được một head là cần thiết.</>, (
    <Table size={15.5} head={['Cách làm', 'Cho biết', 'Chưa cho biết']} rows={[
      ['Bảng chú ý (2.2)', 'Head nhìn vào đâu trong một câu', 'Nhìn xong mang gì về'],
      ['Logit lens (2.4)', 'Mô hình nghiêng về token nào sau mỗi lớp', 'Thông tin không liên quan tới token kế tiếp'],
      ['Chia logit cho từng head (2.4)', 'Head nào đẩy câu trả lời', 'Head nào giúp gián tiếp'],
      ['Bảng QK (2.6)', 'Đọc token này thì tìm token nào', 'Head đọc thông tin do lớp trước ghi'],
      ['Bảng OV (2.7)', 'Nhìn token này thì đẩy token nào', 'Head ghi thông tin cho lớp sau dùng'],
    ]} />
  )),
  'ov-known': slide(<>Ta đã đọc được <B>cả hai việc</B> của một head từ trọng số.</>, (
    <Known rows={[
      ['QK cho biết nhìn vào đâu, OV cho biết mang gì về', 'Đoán từ trọng số có đúng với mọi head không (lab 2.8)'],
      ['7.10 chép token nó nhìn, 11.10 làm ngược lại', 'Vì sao 7.10 nhìn đúng "Window" (chương 3)'],
      ['Có head chuyên hạ những token sắp bị lặp lại', 'Tắt một head thì câu trả lời có đổi không (chương 4)'],
    ]} />
  )),
  'ov-sources': slide(<>Các số được đo trên GPT-2 small. Cách tách OV và tên copy suppression lấy từ các nguồn sau.</>, <Sources items={[
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits'],
    ['McDougall và cộng sự, 2023', 'Copy Suppression, Comprehensively Understanding an Attention Head. Nghiên cứu head 10.7, câu ví dụ "All\'s fair in love and" lấy từ đây'],
  ]} />),
};

export const QK_OV_SLIDES = { ...QK_SLIDES, ...OV_SLIDES };
