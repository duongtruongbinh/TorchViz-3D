// Chapter 1, the two blocks of a layer worked out by hand: one attention head (1.3) and one MLP (1.4).
// The toy numbers follow from X and the small matrices below, so every slide of a lesson shows the same calculation.
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Down, Fig, Grid, MUTED, Plot, Plus, slide, Sources, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { GptMap } from './GptMap';
import { Hot, ILLUSTRATIVE, Known, Mat, NamedVec, Note, num, SentenceRow, TableNote, tokenX } from './shared';

export const TOY = ['Oliver', 'Window', 'went', 'Oliver'] as const;
/** Each number says how much of one word the vector holds. */
export const NAMES = ['Oliver', 'Window', 'went'] as const;
const X = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 0, 0]] as const;
const WQ = [[2, 0], [0, 0], [0, 0]] as const;
const WK = [[0, 1], [2, 0], [0, 2]] as const;
const WV = [[1, 0], [0, 2], [0, 0]] as const;
const WO = [[1, 0, 0], [0, 1, 0]] as const;

const times = (v: readonly number[], m: ReadonlyArray<readonly number[]>) => m[0].map((_, j) => v.reduce((s, a, i) => s + a * m[i][j], 0));
const Q = times(X[3], WQ);
const K = X.map((x) => times(x, WK));
const V = X.map((x) => times(x, WV));
const SCORES = K.map((k) => k[0] * Q[0] + k[1] * Q[1]);
const EXP = SCORES.map((s) => Math.exp(s / Math.SQRT2));
const TOTAL = EXP.reduce((a, b) => a + b, 0);
const LOOK = EXP.map((e) => e / TOTAL);
const MIX = [0, 1].map((j) => LOOK.reduce((s, a, i) => s + a * V[i][j], 0));
const OUT = times(MIX, WO);
/** Score of every pair of words of the toy head: row reads, column is looked at. Chapter 2 calls this the QK table. */
export const TOY_SCORES = NAMES.map((_, i) => NAMES.map((__, j) => times(X[i], WQ).reduce((sum, a, k) => sum + a * K[j][k], 0)));
/** Attention levels of the toy head when it reads token `i` of the four-token sentence. */
export const toyLook = (i: number): readonly number[] => {
  const e = TOY.slice(0, i + 1).map((_, j) => Math.exp(TOY_SCORES[i % 3][j % 3] / Math.SQRT2));
  return e.map((v) => v / e.reduce((x, y) => x + y, 0));
};
/** What the toy head writes when it looks only at word `j`. */
export const TOY_WRITES = NAMES.map((_, j) => times(V[j], WO));
const s0 = (v: readonly number[]) => v.map((a) => num(a));
const s2 = (v: readonly number[]) => v.map((a) => num(a, 2));

// ── 1.3 Bên trong một attention head ──

/** What the last token starts with, and what it still needs from another token. */
const OtherTokenFig = () => (
  <Fig h={250} label="Vector của chữ Oliver cuối lúc đầu chỉ chứa thông tin về chính nó. Chữ Window nằm ở một token khác">
    <SentenceRow y={104} tones={{ 10: 'green', 15: 'gray' }} fade />
    <path d={`M ${tokenX(10)} 100 C ${tokenX(10)} 30 ${tokenX(15)} 30 ${tokenX(15)} 86`} fill="none" stroke={TONES.green.stroke} strokeWidth={3} strokeDasharray="7 6" />
    <Arrow pts={[[tokenX(15), 86], [tokenX(15), 101]]} color={TONES.green.stroke} width={3} />
    <T x={(tokenX(10) + tokenX(15)) / 2} y={36} size={16} color={TONES.green.text}>phải có đường chuyển sang</T>
    <Box x={300} y={172} w={270} h={60} t={'Vector của "Window"'} sub={'đây là chữ "Window"'} tone="green" size={16} />
    <Down x={tokenX(10)} y1={168} y2={142} color={TONES.green.stroke} />
    <Box x={626} y={172} w={264} h={60} t={'Vector của "Oliver" cuối'} sub={'đây là chữ "Oliver"'} tone="gray" size={16} />
    <Down x={tokenX(15)} y1={168} y2={142} />
  </Fig>
);

const ToyFig = () => (
  <Fig h={276} label="Bốn token, mỗi token một vector ba số. Số đầu cho biết có Oliver không, số hai có Window không, số ba có went không">
    {NAMES.map((t, i) => <T key={t} x={414 + i * 100} y={20} size={15} weight={500} color={MUTED}>{`"${t}"`}</T>)}
    {X.map((v, i) => (
      <g key={i}>
        <Box x={210} y={32 + i * 52} w={116} h={42} t={TOY[i]} tone={i === 3 ? 'blue' : 'plain'} />
        <Vec x={360} y={32 + i * 52} v={s0(v)} pitch={100} tone={i === 3 ? 'blue' : 'gray'} />
      </g>
    ))}
    <T x={690} y={209} anchor="start" size={15} color={DEEP_BLUE}>token đang đọc</T>
    <Note y={266}>{`${ILLUSTRATIVE}. Tên từng ô do ta đặt cho dễ theo dõi`}</Note>
  </Fig>
);

/** vector x matrix = result, with the matrix drawn as a grid and one product written out. */
const TimesFig = ({ v, m, name, out, tone, who, outName, note, write }: { v: readonly string[]; m: ReadonlyArray<readonly number[]>; name: 'Q' | 'K' | 'V' | 'O'; out: readonly string[]; tone: ToneName; who: string; outName: string; note: string; write: string }) => (
  <Fig h={258} label={`${who} nhân với ma trận W ${name} ra ${out.join(', ')}`}>
    <Vec x={60} y={74} v={v} pitch={64} />
    <T x={64 + v.length * 32} y={60} size={15.5}>{who}</T>
    <T x={296} y={101} size={22}>×</T>
    <T x={330 + m[0].length * 33} y={83 - m.length * 20.5} size={17} weight={800} color={TONES[tone].text}><Mat k={name} /></T>
    <Grid x={330} y={97.5 - m.length * 20.5} rows={m.length} cols={m[0].length} cw={60} ch={36} gap={5} cell={(i, j) => ({ t: num(m[i][j]), fill: TONES[tone].fill, color: TONES[tone].text })} />
    <T x={360 + m[0].length * 65} y={101} size={22}>=</T>
    <Vec x={390 + m[0].length * 65} y={74} v={out} tone={tone} pitch={72} />
    <T x={394 + m[0].length * 65 + out.length * 36} y={60} size={15.5} weight={800} color={TONES[tone].text}>{outName}</T>
    <T x={450} y={194} size={16}>{write}</T>
    <Note y={234}>{note}</Note>
  </Fig>
);

/** Four token vectors times one matrix, row by row. Used for the keys and for the values. */
const FourTimesFig = ({ m, name, out, tone, outName, meaning, note }: { m: ReadonlyArray<readonly number[]>; name: 'K' | 'V'; out: ReadonlyArray<readonly number[]>; tone: ToneName; outName: string; meaning: string; note?: string }) => (
  <Fig h={note ? 336 : 312} label={`Bốn token nhân với ma trận W ${name} ra bốn ${outName}. ${outName} của Window là (${out[1].join(', ')})`}>
    <T x={234} y={20} size={15} weight={500} color={MUTED}>vector</T>
    <T x={612} y={20} size={15.5} weight={800} color={TONES[tone].text}>{outName}</T>
    {X.map((v, i) => (
      <g key={i}>
        <Box x={10} y={32 + i * 52} w={104} h={42} t={TOY[i]} />
        <Vec x={134} y={32 + i * 52} v={s0(v)} pitch={64} tone={i === 1 ? 'blue' : 'gray'} />
        <Vec x={544} y={32 + i * 52} v={s0(out[i])} tone={tone} pitch={64} />
      </g>
    ))}
    <T x={360} y={138} size={22}>×</T>
    <T x={444} y={58} size={17} weight={800} color={TONES[tone].text}><Mat k={name} /></T>
    <Grid x={384} y={71} rows={3} cols={2} cw={57} ch={36} gap={5} cell={(i, j) => ({ t: num(m[i][j]), fill: TONES[tone].fill, color: TONES[tone].text })} />
    <T x={524} y={138} size={22}>=</T>
    <T x={694} y={111} anchor="start" size={16} weight={800} color={TONES[tone].text}>{meaning}</T>
    <T x={450} y={270} size={16}>{`Window ra (${[0, 1].map((j) => X[1].map((a, i) => `${a}×${m[i][j]}`).join(' + ')).join(', ')}) = (${out[1].join(', ')})`}</T>
    {note && <Note y={302}>{note}</Note>}
    <Note y={note ? 326 : 302}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const ScoresFig = () => (
  <Fig h={290} label="Query (2, 0) nhân vô hướng với bốn key ra 0, 4, 0, 0. Window có điểm cao nhất">
    <T x={118} y={28} size={15.5} weight={800} color={TONES.amber.text}>query</T>
    <Vec x={50} y={40} v={s0(Q)} tone="amber" pitch={64} />
    <T x={118} y={104} size={14} weight={500} color={MUTED}>"Oliver" cuối</T>
    <T x={478} y={20} size={15.5} weight={800} color={TONES.pink.text}>key</T>
    <T x={800} y={20} size={15.5}>điểm chú ý</T>
    {K.map((k, i) => (
      <g key={i}>
        <T x={390} y={60 + i * 54} anchor="end" size={16}>{TOY[i]}</T>
        <Vec x={410} y={34 + i * 54} v={s0(k)} tone="pink" pitch={64} />
        <T x={572} y={60 + i * 54} anchor="start" size={16} color={MUTED}>{`${Q[0]}×${k[0]} + ${Q[1]}×${k[1]} =`}</T>
        <Box x={760} y={34 + i * 54} w={80} h={42} t={num(SCORES[i])} tone={i === 1 ? 'blue' : 'gray'} size={18} />
      </g>
    ))}
    <Note y={278}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const MaskFig = () => (
  <Fig h={280} label="Bảng 4 hàng 4 cột. Mỗi token chỉ được nhìn chính nó và các token đứng trước, các ô phía sau bị che">
    <Grid x={310} y={40} rows={4} cols={4} cw={86} ch={42} gap={6} rowLabels={[...TOY]} colLabels={[...TOY]} cell={(i, j) => (j > i ? { t: 'che', fill: '#FFFFFF', color: '#94A3B8', ring: '#E2E8F0' } : { t: 'được nhìn', fill: i === 3 ? TONES.blue.fill : TONES.gray.fill, color: i === 3 ? DEEP_BLUE : DARK_INK })} size={14} />
    <T x={208} y={138} size={15} anchor="end" color={MUTED}>token đang đọc</T>
    <T x={696} y={34} size={15} anchor="start" color={MUTED}>token được nhìn</T>
    <Note y={264}>Ô bị che có mức chú ý bằng 0</Note>
  </Fig>
);

const MixFig = () => (
  <Fig h={334} label="Nhân value của mỗi token với mức chú ý rồi cộng lại, kết quả là (0.10, 1.70), gần như toàn bộ đến từ Window">
    <T x={300} y={20} size={15.5}>mức chú ý</T>
    <T x={478} y={20} size={15.5} weight={800} color={TONES.teal.text}>value</T>
    <T x={716} y={20} size={15.5}>phần mang về</T>
    {V.map((v, i) => (
      <g key={i} opacity={i === 1 ? 1 : 0.62}>
        <T x={210} y={59 + i * 52} anchor="end" size={16}>{TOY[i]}</T>
        <Box x={256} y={33 + i * 52} w={88} h={42} t={num(LOOK[i], 2)} tone={i === 1 ? 'blue' : 'gray'} size={17} />
        <T x={376} y={61 + i * 52} size={20}>×</T>
        <Vec x={410} y={33 + i * 52} v={s0(v)} tone="teal" pitch={64} />
        <T x={584} y={61 + i * 52} size={20}>=</T>
        <Vec x={620} y={33 + i * 52} v={s2(v.map((a) => a * LOOK[i]))} pitch={92} />
      </g>
    ))}
    <path d="M 120 252 H 830" stroke="#94A3B8" strokeWidth={2} />
    <T x={584} y={289} anchor="end" size={16}>Cộng cả bốn hàng</T>
    <Vec x={620} y={263} v={s2(MIX)} tone="blue" pitch={92} />
    <Note y={328}>{`Mức chú ý ghi trong hình đã làm tròn. ${ILLUSTRATIVE}`}</Note>
  </Fig>
);

const WriteBackFig = () => (
  <Fig h={184} label="Phần head ghi (0.10, 1.70, 0) cộng vào vector của Oliver cuối, từ (1, 0, 0) thành (1.10, 1.70, 0)">
    <NamedVec x={24} y={60} v={s0(X[3])} names={NAMES} pitch={76} />
    <T x={142} y={130} size={15}>vector của "Oliver" cuối</T>
    <T x={286} y={88} size={24}>+</T>
    <NamedVec x={312} y={60} v={s2(OUT)} names={NAMES} tone="green" pitch={80} />
    <T x={436} y={130} size={15} color={TONES.green.text}>phần head ghi</T>
    <T x={590} y={88} size={24}>=</T>
    <NamedVec x={616} y={60} v={s2(OUT.map((a, i) => a + X[3][i]))} names={NAMES} tone="blue" pitch={84} />
    <T x={746} y={130} size={15}>vector mới</T>
    <Note y={174}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const TwelveFig = () => (
  <Fig h={264} label="Mười hai head cùng đọc một vector, mỗi head ghi ra một phần, cả 12 phần được cộng vào residual stream">
    {Array.from({ length: 12 }, (_, i) => (
      <g key={i}>
        <Arrow pts={[[111 + i * 58, 168], [111 + i * 58, 112]]} width={1.6} />
        <Box x={88 + i * 58} y={64} w={46} h={44} rx={10} t={i} tone="green" />
        <path d={`M ${111 + i * 58} 62 V 36`} stroke={TONES.green.stroke} strokeWidth={2} />
      </g>
    ))}
    <Arrow pts={[[111, 36], [828, 36], [828, 156]]} color={TONES.green.stroke} width={3} />
    <Arrow pts={[[40, 170], [816, 170]]} width={5} head={false} />
    <Plus x={828} y={170} />
    <Arrow pts={[[840, 170], [888, 170]]} width={5} />
    <T x={300} y={24} size={15.5} color={TONES.green.text}>12 phần cộng lại</T>
    <T x={300} y={196} size={15.5}>vector của token</T>
    <Note y={232}>Kết quả giống cách viết nối 12 phần rồi nhân một ma trận lớn</Note>
    <Note y={254}>thì ra cùng một vector, và nhìn được riêng từng head</Note>
  </Fig>
);

const HeadNameFig = () => (
  <Fig h={296} label="Lưới 12 lớp nhân 12 head. Head 7.10 nằm ở hàng lớp 7, cột head 10">
    <Grid x={270} y={30} rows={12} cols={12} cw={32} ch={16} gap={4} cell={(i, j) => ({ fill: i === 7 && j === 10 ? DEEP_BLUE : TONES.gray.fill })} />
    {Array.from({ length: 12 }, (_, i) => (
      <g key={i}>
        <T x={256} y={43 + i * 20} size={13.5} anchor="end" weight={i === 7 ? 800 : 500} color={i === 7 ? DEEP_BLUE : MUTED}>{i}</T>
        <T x={286 + i * 36} y={22} size={13.5} weight={i === 10 ? 800 : 500} color={i === 10 ? DEEP_BLUE : MUTED}>{i}</T>
      </g>
    ))}
    <T x={214} y={152} size={15.5} anchor="end">lớp</T>
    <T x={722} y={22} size={15.5} anchor="start">head</T>
    <T x={722} y={184} size={18} weight={800} anchor="start" color={DEEP_BLUE}>head 7.10</T>
    <Note y={290}>12 lớp × 12 head = 144 head trong GPT-2 small</Note>
  </Fig>
);

const HEAD_SLIDES = {
  'ah-question': slide(<>Lúc đầu, vector của "Oliver" cuối chỉ nói về chính chữ "Oliver". Muốn đoán "Window", nó phải <B>nhận thông tin</B> từ một token khác. Attention head làm việc chuyển này.</>, <OtherTokenFig />),
  'ah-toy': slide(<>Ta tính một head bằng tay trên câu bốn token, mỗi vector chỉ có <B>ba số</B>. Số đầu cho biết vector mang bao nhiêu "Oliver", số hai là "Window", số ba là "went".</>, <ToyFig />),
  'ah-job': slide(<>Head này có một việc. Khi đọc "Oliver" cuối, nó <B>tìm họ của người đó</B> trong câu. Nó phải trả lời hai câu hỏi.</>, (
    <div>
      <Table size={16} head={['Câu hỏi', 'Head dùng gì để trả lời', 'Kết quả']} rows={[
        ['Nhìn vào token nào', 'Query của token đang đọc, key của mọi token', 'Mức chú ý dành cho từng token'],
        ['Mang gì từ token đó về', 'Value của mọi token', 'Một vector cộng vào "Oliver" cuối'],
      ]} />
      <TableNote>Ta tính xong mức chú ý trước, rồi mới tới value</TableNote>
    </div>
  )),
  'ah-query': slide(<>Token đang đọc tạo ra một vector gọi là <B>query</B>, mô tả thứ nó đang tìm. Query bằng vector của token nhân với ma trận <Sub k="Q" />.</>, (
    <TimesFig v={s0(X[3])} m={WQ} name="Q" out={s0(Q)} tone="amber" who={'"Oliver" cuối'} outName="query" write="Số đầu của query = 1×2 + 0×0 + 0×0 = 2" note={`Ma trận có 2 cột nên query có 2 số. Số đầu lớn nghĩa là "tôi đang tìm một cái họ". ${ILLUSTRATIVE}`} />
  )),
  'ah-key': slide(<>Mỗi token cũng tạo ra một vector gọi là <B>key</B>, mô tả nó là thứ gì để token khác tìm thấy. Key bằng vector của token nhân với ma trận <Sub k="K" />.</>, <FourTimesFig m={WK} name="K" out={K} tone="pink" outName="key" meaning={'"tôi là họ"'} note="Số đầu của key lớn nghĩa là token này là họ. Số sau lớn nghĩa là token này là thứ khác" />),
  'ah-score': slide(<>Lấy tích vô hướng của query với từng key, ta được <B>điểm chú ý</B>. Key hợp với query thì điểm cao.</>, <ScoresFig />),
  'ah-mask': slide(<>GPT-2 học bằng cách đoán token kế tiếp, nên không được nhìn trước đáp án. Mỗi token chỉ được nhìn <B>chính nó và các token đứng trước</B>.</>, <MaskFig />),
  'ah-softmax': slide(<>Softmax đổi các điểm thành <B>mức chú ý</B>, là những số từ 0 đến 1 cộng lại bằng 1. "Window" được 0.85.</>, (
    <div>
      <Table size={16} hl={4} head={['Token', 'Điểm chú ý', 'Chia cho √2', 'Lấy e mũ', `Chia cho tổng ${TOTAL.toFixed(1)}`]} rows={TOY.map((t, i) => [t, num(SCORES[i]), num(SCORES[i] / Math.SQRT2, SCORES[i] ? 2 : 0), EXP[i].toFixed(1), LOOK[i].toFixed(2)])} />
      <TableNote>2 là số chiều của key, chia để mức chú ý không dồn vào một token</TableNote>
    </div>
  )),
  'ah-value': slide(<>Biết nhìn vào đâu rồi, giờ tới câu hỏi mang gì về. Mỗi token tạo ra một vector gọi là <B>value</B>, chứa thông tin nó gửi đi khi được nhìn.</>, <FourTimesFig m={WV} name="V" out={V} tone="teal" outName="value" meaning={'"chữ của tôi là Window"'} note="went không gửi gì đi, vì head này chỉ lo chuyện tên người" />),
  'ah-key-value': slide(<>Key và value đều tính từ cùng một token nhưng dùng vào <B>hai việc khác nhau</B>.</>, (
    <Table size={16} head={['', 'Key của "Window"', 'Value của "Window"']} rows={[
      ['Trả lời câu hỏi', 'Tôi có phải thứ bạn đang tìm không', 'Nếu bạn nhìn tôi thì bạn nhận được gì'],
      ['Trong ví dụ', '(2, 0), nghĩa là "tôi là họ"', '(0, 2), nghĩa là "chữ của tôi là Window"'],
      ['Dùng để tính', 'Mức chú ý', 'Phần mang về'],
    ]} />
  )),
  'ah-mix': slide(<>Nhân value của từng token với mức chú ý dành cho nó, rồi cộng lại. "Window" được nhìn nhiều nhất nên <B>kết quả gần giống value của "Window"</B>.</>, <MixFig />),
  'ah-out': slide(<>Kết quả vừa tính có 2 số, còn vector của token có 3 số. Ma trận <Sub k="O" /> <B>đổi 2 số thành 3 số</B> để cộng vào được.</>, (
    <TimesFig v={s2(MIX)} m={WO} name="O" out={s2(OUT)} tone="green" who="kết quả vừa tính" outName="phần head ghi" write="Số thứ hai = 0.10×0 + 1.70×1 = 1.70" note={ILLUSTRATIVE} />
  )),
  'ah-write': slide(<>Cuối cùng, head <B>cộng</B> phần này vào vector của "Oliver" cuối. Ô "Window" tăng từ 0 lên 1.70, nên vector giờ mang cả thông tin về "Window".</>, <WriteBackFig />),
  'ah-recap': slide(<>Cả phép tính của một head gồm <B>sáu bước</B>. Nếu quên bước nào, bạn lật lại trang đó.</>, (
    <Table size={16} head={['Bước', 'Tính từ', 'Trong ví dụ']} rows={[
      ['Query', 'token đang đọc', '(2, 0)'],
      ['Key', 'mọi token được nhìn', '(0, 1), (2, 0), (0, 2), (0, 1)'],
      ['Điểm chú ý', 'query và key', '0, 4, 0, 0'],
      ['Mức chú ý', 'điểm, qua softmax', '0.05, 0.85, 0.05, 0.05'],
      ['Value', 'mọi token được nhìn', '(1, 0), (0, 2), (0, 0), (1, 0)'],
      ['Phần ghi ra', 'mức chú ý và value, đổi về 3 số', '(0.10, 1.70, 0)'],
    ]} />
  )),
  'ah-real': slide(<>Head của GPT-2 small đi qua đúng các bước đó, với <B>vector dài hơn</B> và thêm hai chi tiết ta đã bỏ qua.</>, (
    <div>
      <Table size={16} head={['', 'Head tính tay', 'Head của GPT-2 small']} rows={[
        ['Vector của token', '3 số', '768 số'],
        ['Query, key, value', '2 số', '64 số'],
        ['Chia điểm cho', '√2 ≈ 1.41', '√64 = 8'],
        ['Các ma trận', 'ta tự đặt', 'học được khi train'],
        ['Sau khi nhân ma trận', 'giữ nguyên', 'cộng thêm một vector cố định'],
        ['Trước khi vào head', 'giữ nguyên', 'vector qua Layer Norm (bài 1.7)'],
      ]} />
      <TableNote>Trong ví dụ, ta cho sẵn "Window" là họ. GPT-2 phải tự tìm ra</TableNote>
    </div>
  )),
  'ah-twelve': slide(<>Khối Attention ở mỗi lớp có <B>12 head</B> chạy cùng lúc. Mỗi head có ma trận riêng nên tìm một thứ riêng, và phần ghi ra của cả 12 được cộng lại.</>, <TwelveFig />),
  'ah-name': slide(<>Ta gọi tên head bằng số lớp rồi tới số head, đều đếm từ 0. <B>Head 7.10</B> là head số 10 ở lớp 7, chính là head nhìn vào "Window" ở bài 1.1.</>, <HeadNameFig />),
  'ah-known': slide(<>Ta đã biết một head <B>tính thế nào</B>, nhưng chưa biết head thật của GPT-2 đang tìm gì.</>, (
    <Known rows={[
      ['Query và key quyết định nhìn vào đâu', 'Mỗi head trong 144 head tìm thứ gì (chương 2)'],
      ['Value quyết định mang gì về', 'Nhiều head có làm chung một việc không (chương 3)'],
      ['Head cộng kết quả vào vector của token', 'MLP làm gì với vector đó (bài 1.4)'],
    ]} />
  )),
  'ah-sources': slide(<>Ví dụ số trong bài do khóa học đặt ra. Cách tính của attention và kích thước của GPT-2 lấy từ các nguồn sau.</>, <Sources items={[
    ['Vaswani và cộng sự, 2017', 'Attention Is All You Need'],
    ['Radford và cộng sự, 2019', 'Language Models are Unsupervised Multitask Learners, bài giới thiệu GPT-2'],
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits. Nguồn của cách tách "nhìn vào đâu" và "mang gì về"'],
  ]} />),
};

// ── 1.4 Bên trong khối MLP ──

/** The token "Window", (0, 1, 0), after a head added (1, 0, 0) for the "Oliver" before it. */
const M = [1, 1, 0] as const;
const NEURONS = [
  { read: [1, 1, 0], bias: -1, write: [0, 0, 2] },
  { read: [0, 0, 1], bias: 0, write: [1, 0, 0] },
  { read: [-1, 0, 0], bias: 0, write: [0, 1, 0] },
  { read: [0, 2, 0], bias: 0, write: [0, -0.5, 0] },
] as const;
const raw = (v: readonly number[], n: (typeof NEURONS)[number]) => v.reduce((s, a, i) => s + a * n.read[i], 0) + n.bias;
const PRE = NEURONS.map((n) => raw(M, n));
const ACT = PRE.map((v) => Math.max(0, v));
const WROTE = NEURONS.map((n, i) => n.write.map((w) => (w && ACT[i] ? w * ACT[i] : 0)));
const MLP_OUT = [0, 1, 2].map((j) => WROTE.reduce((s, w) => s + w[j], 0));
const signed = (v: number) => (v < 0 ? `(${num(v)})` : num(v));

const MlpShapeFig = () => (
  <Fig h={262} label="Vector 768 số được nới lên 3 072 số, qua hàm kích hoạt, rồi thu về 768 số và cộng vào vector ban đầu">
    {([[92, 118, 'vào', '768 số', 'gray'], [330, 210, 'trước kích hoạt', '3 072 số', 'orange'], [530, 210, 'sau kích hoạt', '3 072 số', 'orange'], [768, 118, 'phần ghi ra', '768 số', 'gray']] as const).map(([x, h, t, n, tone]) => (
      <g key={t}>
        <rect x={x - 17} y={122 - h / 2} width={34} height={h} rx={9} fill={TONES[tone].fill} stroke={TONES[tone].stroke} strokeWidth={1.8} />
        <T x={x + (x < 400 ? -26 : 26)} y={118} size={15} anchor={x < 400 ? 'end' : 'start'}>{t}</T>
        <T x={x + (x < 400 ? -26 : 26)} y={138} size={15} weight={500} anchor={x < 400 ? 'end' : 'start'} color={MUTED}>{n}</T>
      </g>
    ))}
    <Arrow pts={[[116, 96], [196, 96]]} width={2.6} />
    <T x={156} y={84} size={14.5} color={TONES.orange.text}>đọc</T>
    <Arrow pts={[[354, 96], [506, 96]]} width={2.6} />
    <T x={430} y={84} size={14.5} color={TONES.orange.text}>hàm kích hoạt</T>
    <Arrow pts={[[662, 96], [744, 96]]} width={2.6} />
    <T x={703} y={84} size={14.5} color={TONES.orange.text}>ghi</T>
    <Note y={256}>3 072 = 4 × 768, mỗi lớp có neuron riêng</Note>
  </Fig>
);

const ReadFig = () => (
  <Fig h={334} label="Bốn neuron đọc vector (1, 1, 0) và ra 1, 0, trừ 1, 2">
    <NamedVec x={60} y={34} v={s0(M)} names={NAMES} pitch={78} />
    <T x={320} y={61} size={15.5} anchor="start">vector của "Window" sau khối Attention</T>
    {NEURONS.map((n, i) => (
      <g key={i}>
        <T x={130} y={130 + i * 46} size={16} anchor="end">{`neuron ${i + 1}`}</T>
        <Vec x={150} y={104 + i * 46} v={s0(n.read)} tone="orange" pitch={54} />
        <T x={346} y={130 + i * 46} size={16} anchor="start" color={MUTED}>{`${M.map((a, j) => `${a}×${signed(n.read[j])}`).join(' + ')}${n.bias ? ` ${n.bias < 0 ? '−' : '+'} ${Math.abs(n.bias)}` : ''} =`}</T>
        <Box x={690} y={104 + i * 46} w={84} h={40} t={num(PRE[i])} tone={i === 0 ? 'blue' : 'gray'} size={18} />
      </g>
    ))}
    <Note y={304}>{'Một head đã cộng (1, 0, 0) vào "Window" ở giữa câu'}</Note>
    <Note y={328}>{`Neuron 2, 3, 4 có hằng số 0. ${ILLUSTRATIVE}`}</Note>
  </Fig>
);

const gelu = (v: number) => 0.5 * v * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (v + 0.044715 * v ** 3)));

const ActFig = () => (
  <Fig h={292} label="Đường ReLU đưa mọi số âm về 0 và giữ nguyên số dương. Đường GELU gần giống nhưng cong ở quanh số 0">
    <Plot x={90} y={40} w={360} h={190} xs={[-3, 3]} ys={[-0.5, 3]} xLabel="số vào" yLabel="số ra" curves={[{ f: (v) => Math.max(0, v), color: DEEP_BLUE, width: 3.4 }, { f: gelu, color: TONES.orange.stroke, width: 3, dash: '7 5' }]} />
    <path d="M 270 40 V 230" stroke="#CBD5E1" strokeWidth={1.4} />
    <T x={270} y={248} size={14} weight={500} color={MUTED}>0</T>
    <T x={78} y={208} size={14} weight={500} color={MUTED}>0</T>
    <T x={360} y={112} size={16} weight={800} anchor="end" color={DEEP_BLUE}>ReLU</T>
    <T x={404} y={150} size={16} weight={800} anchor="start" color={TONES.orange.text}>GELU</T>
    <T x={640} y={48} size={15} weight={500} color={MUTED}>trước</T>
    <T x={780} y={48} size={15} weight={500} color={MUTED}>sau ReLU</T>
    {PRE.map((v, i) => (
      <g key={i}>
        <T x={590} y={83 + i * 44} size={15.5} anchor="end">{`neuron ${i + 1}`}</T>
        <Box x={604} y={60 + i * 44} w={72} h={36} t={num(v)} tone="gray" size={16} />
        <Arrow pts={[[682, 78 + i * 44], [738, 78 + i * 44]]} width={2} />
        <Box x={744} y={60 + i * 44} w={72} h={36} t={num(ACT[i])} tone={ACT[i] > 0 ? 'orange' : 'plain'} size={16} />
      </g>
    ))}
    <Note y={284}>GPT-2 dùng GELU. Ví dụ tính tay dùng ReLU cho gọn</Note>
  </Fig>
);

const WriteFig = () => (
  <Fig h={312} label="Neuron 1 bật 1 nên ghi (0, 0, 2). Neuron 4 bật 2 nên ghi (0, trừ 1, 0). Cộng lại được (0, trừ 1, 2)">
    <T x={258} y={20} size={15.5}>độ bật</T>
    <T x={444} y={20} size={15.5} color={TONES.orange.text}>vector ghi</T>
    <T x={722} y={20} size={15.5}>phần ghi ra</T>
    {NEURONS.map((n, i) => (
      <g key={i} opacity={ACT[i] ? 1 : 0.4}>
        <T x={180} y={60 + i * 48} size={16} anchor="end">{`neuron ${i + 1}`}</T>
        <Box x={216} y={34 + i * 48} w={84} h={40} t={num(ACT[i])} tone={ACT[i] ? 'orange' : 'plain'} size={17} />
        <T x={326} y={62 + i * 48} size={20}>×</T>
        <Vec x={350} y={33 + i * 48} v={n.write.map((w) => num(w, w % 1 ? 1 : 0))} tone="orange" pitch={62} />
        <T x={580} y={62 + i * 48} size={20}>=</T>
        <Vec x={626} y={33 + i * 48} v={s0(WROTE[i])} pitch={62} />
      </g>
    ))}
    <path d="M 100 234 H 830" stroke="#94A3B8" strokeWidth={2} />
    <T x={580} y={269} size={16} anchor="end">Cộng cả bốn hàng</T>
    <Vec x={626} y={243} v={s0(MLP_OUT)} tone="blue" pitch={62} />
    <Note y={306}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const MlpAddFig = () => (
  <Fig h={218} label="Vector (1, 1, 0) cộng phần của MLP (0, trừ 1, 2) ra (1, 0, 2). Ô went tăng từ 0 lên 2">
    <NamedVec x={24} y={50} v={s0(M)} names={NAMES} pitch={76} />
    <T x={142} y={120} size={15}>vector vào MLP</T>
    <T x={286} y={78} size={24}>+</T>
    <NamedVec x={312} y={50} v={s0(MLP_OUT)} names={NAMES} tone="orange" pitch={80} />
    <T x={436} y={120} size={15} color={TONES.orange.text}>phần MLP ghi</T>
    <T x={590} y={78} size={24}>=</T>
    <NamedVec x={616} y={50} v={s0(M.map((a, i) => a + MLP_OUT[i]))} names={NAMES} tone="blue" pitch={84} />
    <T x={746} y={120} size={15}>vector mới</T>
    <Note y={162}>Neuron 1 nâng "went", neuron 4 hạ "Window"</Note>
    <Note y={186}>Số trong hình chỉ để minh họa</Note>
    <Note y={210}>GPT-2 thật, khi đọc tới "Window", cũng đoán "went" nhiều nhất, 27.1%</Note>
  </Fig>
);

const ActiveFig = () => (
  <Fig h={174} label="Trong 3 072 neuron ở lớp 7, 318 neuron nhận số dương khi đọc Oliver cuối, tức khoảng 10%">
    <rect x={90} y={36} width={720} height={44} rx={10} fill={TONES.gray.fill} />
    <rect x={90} y={36} width={720 * (318 / 3072)} height={44} rx={10} fill={TONES.orange.stroke} />
    <T x={90 + 360 * (318 / 3072)} y={24} size={16} weight={800} color={TONES.orange.text}>318 bật</T>
    <T x={490} y={64} size={16}>2 754 nhận số âm</T>
    <Note y={122}>Đo ở lớp 7, tại token "Oliver" cuối</Note>
  </Fig>
);

const SHARES = [['Các khối MLP', 56.7, 'orange'], ['Embedding và vị trí', 39.4, 'pink'], ['Các khối Attention', 28.3, 'green']] as const;

const ShareFig = () => (
  <Fig h={194} label="Các khối MLP giữ 56.7 triệu trọng số, embedding và vị trí 39.4 triệu, các khối Attention 28.3 triệu">
    {SHARES.map(([t, v, tone], i) => (
      <g key={t}>
        <T x={250} y={36 + i * 50} size={16} anchor="end">{t}</T>
        <rect x={266} y={12 + i * 50} width={v * 7} height={36} rx={8} fill={TONES[tone].stroke} opacity={i ? 0.45 : 0.9} />
        <T x={278 + v * 7} y={36 + i * 50} size={16} anchor="start" weight={i ? 500 : 800} color={i ? DARK_INK : TONES.orange.text}>{`${v} triệu, ${((v / 124.44) * 100).toFixed(0)}%`}</T>
      </g>
    ))}
    <Note y={184}>Trên 124.4 triệu trọng số của GPT-2 small, đã làm tròn</Note>
  </Fig>
);

const MLP_SLIDES = {
  'ml-question': slide(<>Attention đã mang thông tin từ token khác về. Khối <B>MLP</B> đứng ngay sau, nhận vector của từng token và tính tiếp, không nhìn sang token khác.</>, <GptMap on={['mlp']} />),
  'ml-shape': slide(<>MLP nới vector từ 768 số thành 3 072 số, đưa qua một hàm kích hoạt, rồi thu về 768 số. Mỗi số trong 3 072 số ở giữa gọi là một <B>neuron</B>.</>, <MlpShapeFig />),
  'ml-read': slide(<>MLP tí hon này có bốn neuron. Mỗi neuron có một hàng trọng số để <B>đọc</B>. Nó lấy tích vô hướng của hàng đó với vector, rồi cộng một hằng số.</>, <ReadFig />),
  'ml-both': slide(<>Hằng số giúp neuron đặt điều kiện. Vì cộng −1, trong ba vector dưới đây neuron 1 chỉ ra số dương với vector có <B>cả "Oliver" lẫn "Window"</B>.</>, (
    <div>
      <Table size={16} head={['Vector chứa', 'Neuron 1 tính', 'Kết quả']} rows={[
        ['Chỉ "Oliver", (1, 0, 0)', '1×1 + 0×1 + 0×0 − 1', '0'],
        ['Chỉ "Window", (0, 1, 0)', '0×1 + 1×1 + 0×0 − 1', '0'],
        ['Cả hai, (1, 1, 0)', '1×1 + 1×1 + 0×0 − 1', <Hot key="y">1</Hot>],
      ]} />
      <TableNote>{ILLUSTRATIVE}</TableNote>
    </div>
  )),
  'ml-act': slide(<>Hàm kích hoạt <B>đưa số âm về 0</B> và giữ số dương. Neuron ra 0 thì coi như tắt, ra số dương thì coi như bật.</>, <ActFig />),
  'ml-write': slide(<>Mỗi neuron còn có một vector để <B>ghi</B>. Neuron bật bao nhiêu thì ghi bấy nhiêu lần vector đó, neuron tắt thì không ghi gì.</>, <WriteFig />),
  'ml-add': slide(<>Cộng phần này vào vector của token thì <B>ô "went" lớn nhất</B>. Trong ví dụ này mỗi ô ứng với một từ, nên "went" là từ được đoán.</>, <MlpAddFig />),
  'ml-compare': slide(<>Đặt cạnh nhau, attention head và neuron đều đọc rồi ghi. Chúng khác nhau ở <B>chỗ lấy thông tin</B>.</>, (
    <Table size={16} head={['', 'Một attention head', 'Một neuron trong MLP']} rows={[
      ['Đọc từ', <Hot key="a">nhiều token</Hot>, <Hot key="m">một token</Hot>],
      ['Quyết định bằng', 'query và key', 'hàng trọng số để đọc, hằng số và hàm kích hoạt'],
      ['Ghi ra', 'value của các token được nhìn', 'một vector cố định, nhân với độ bật'],
      ['Số lượng ở mỗi lớp', '12', '3 072'],
    ]} />
  )),
  'ml-active': slide(<>Trong GPT-2 thật, ở "Oliver" cuối chỉ <B>khoảng 10%</B> neuron nhận số dương, tức là bật.</>, <ActiveFig />),
  'ml-share': slide(<>Gần một nửa số trọng số của GPT-2 small nằm trong <B>các khối MLP</B>. Muốn hiểu mô hình thì không thể bỏ qua chúng.</>, <ShareFig />),
  'ml-known': slide(<>Ta đã biết một neuron <B>tính thế nào</B>. Neuron thật của GPT-2 đọc thứ gì thì khó trả lời hơn nhiều.</>, (
    <Known rows={[
      ['Neuron đọc một vector, bật hoặc tắt, rồi ghi', 'Một neuron thật bật vì thứ gì (chương Superposition)'],
      ['MLP không chuyển thông tin giữa các token', 'MLP có lưu các sự kiện như tên thủ đô không (chương 4)'],
      ['Mọi thứ đều đi qua tích vô hướng', 'Tích vô hướng đo điều gì (bài 1.5)'],
    ]} />
  )),
  'ml-sources': slide(<>Ví dụ số trong bài do khóa học đặt ra. Số neuron bật và số trọng số đo trên GPT-2 small.</>, <Sources items={[
    ['Radford và cộng sự, 2019', 'Language Models are Unsupervised Multitask Learners, bài giới thiệu GPT-2'],
    ['Hendrycks và Gimpel, 2016', 'Gaussian Error Linear Units (GELUs), bài giới thiệu hàm kích hoạt GPT-2 dùng'],
  ]} />),
};

/** W with its subscript, inside a sentence. */
function Sub({ k }: { k: 'Q' | 'K' | 'V' | 'O' }) {
  return <>W<sub>{k}</sub></>;
}

export const BLOCK_SLIDES = { ...HEAD_SLIDES, ...MLP_SLIDES };
