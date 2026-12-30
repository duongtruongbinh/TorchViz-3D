// Chapter 4, lesson 4.1: switching heads off. HeadsMap is the figure that stays; `ab-scatter` is only shown in lab 4.2.
// Every number without the note "chỉ để minh họa" was measured on GPT-2 small with the sentence of chapter 1, and lab 4.2 prints it again.
import { Arrow, B, Bars, Box, DEEP_BLUE, Fig, MUTED, slide, Sources, T, TONES, Vec } from '../deep-learning/transformer/kit';
import { ABLATION } from './causalData';
import { Dots, ILLUSTRATIVE, NamedVec, Note, SentenceRow, tokenX } from './shared';

const pct = (v: number) => `${(v * 100).toFixed(1)}%`;

const FIVE = ['5.1', '5.5', '6.9', '7.2', '7.10'] as const;
const BUS_IN = 64;
const BUS_OUT = 168;
const headX = (i: number) => 190 + i * 108;

type Row = { t: string; v?: number; guess?: string };
type HeadsProps = {
  label: string; rows: readonly Row[]; note?: string;
  /** Show the four other induction heads. Closed, they sit in one box with every other head. */
  open?: boolean;
  /** Second line of each open head box. */
  subs?: readonly string[];
  off?: readonly string[];
  /** Whether the closed box also brings "Window" back. Unset draws a question mark on its way out. */
  others?: boolean;
};

/** The figure that stays still for the whole lesson: "Window" goes down to the heads, what they write goes to the last "Oliver", and the ledger below keeps every measurement. */
export const HeadsMap = ({ label, rows, note, open, subs = [], off = [], others }: HeadsProps) => {
  const boxes = open ? FIVE.map((h, i) => ({ t: h, x: headX(i), w: 94, sub: subs[i] })) : [{ t: '143 head khác', x: headX(0), w: 418, sub: undefined }, { t: '7.10', x: headX(4), w: 94, sub: 'nhìn 0.96' }];
  const end = tokenX(15);
  const silent = off.length === 5 || others === false;
  const h = 206 + rows.length * 40 + (note ? 24 : 0);
  return (
    <Fig h={h} label={label}>
      <SentenceRow y={2} tones={{ 3: 'green', 10: 'green', 15: 'gray' }} fade />
      <path d={`M ${tokenX(3)} 38 V ${BUS_IN} M ${tokenX(10)} 38 V ${BUS_IN} M ${Math.min(tokenX(3), headX(0) + 47)} ${BUS_IN} H ${headX(4) + 47}`} fill="none" stroke={TONES.green.stroke} strokeWidth={2.6} />
      {boxes.map(({ t, x, w, sub }) => {
        const m = x + w / 2;
        const cut = off.includes(t);
        const group = t === '143 head khác';
        const quiet = group && others === false;
        const works = !cut && !(group && others !== true);
        return (
          <g key={t} opacity={quiet ? 0.35 : 1}>
            <Arrow pts={[[m, BUS_IN], [m, 88]]} color={TONES.green.stroke} />
            <Box x={x} y={90} w={w} h={50} t={t} sub={sub} tone={cut ? 'red' : group ? 'gray' : 'green'} dash={cut || group} size={16} />
            {!quiet && <path d={`M ${m} 142 V ${BUS_OUT}`} stroke={cut ? TONES.red.stroke : works ? DEEP_BLUE : '#94A3B8'} strokeWidth={works ? 3 : 2.4} strokeDasharray={works ? undefined : '5 4'} />}
            {cut && <path d={`M ${m - 7} 148 l 14 14 M ${m + 7} 148 l -14 14`} stroke={TONES.red.stroke} strokeWidth={3} />}
          </g>
        );
      })}
      <Arrow pts={[[others === false ? headX(4) + 47 : headX(0) + (open ? 47 : 209), BUS_OUT], [end, BUS_OUT], [end, 40]]} color={silent ? '#CBD5E1' : DEEP_BLUE} width={3} dash={silent ? '5 4' : undefined} />
      {rows.map(({ t, v, guess }, i) => {
        const y = 196 + i * 40;
        const last = i === rows.length - 1;
        const w = Math.max(4, (v ?? 0) * 760);
        return (
          <g key={t}>
            <T x={300} y={y + 20} anchor="end" size={16} weight={last ? 800 : 500} color={last ? DEEP_BLUE : MUTED}>{t}</T>
            {v === undefined
              ? <Box x={314} y={y} w={64} h={30} rx={8} t="??" dash size={18} />
              : <rect x={314} y={y} width={w} height={30} rx={8} fill={guess ? '#FFFFFF' : last ? DEEP_BLUE : '#B6C2D2'} opacity={guess ? 1 : 0.85} stroke={guess ? DEEP_BLUE : 'none'} strokeWidth={2} strokeDasharray="6 5" />}
            {v !== undefined && <T x={326 + w} y={y + 21} anchor="start" size={17} weight={last ? 800 : 500} color={last ? DEEP_BLUE : MUTED}>{guess ?? pct(v)}</T>}
          </g>
        );
      })}
      {note && <Note y={h - 6}>{note}</Note>}
    </Fig>
  );
};

export const BASE: Row = { t: 'Xác suất "Window"', v: 0.485 };

/** The stream goes on while one of the twelve heads of layer 7 gets its output replaced. */
const SwitchFig = () => (
  <Fig h={286} label="Lớp 7 có 12 head. Phần head 7.10 ghi bị thay, 11 head kia vẫn cộng vào residual stream, rồi lớp 8 đến 11 chạy tiếp">
    <Arrow pts={[[10, 214], [890, 214]]} width={6} />
    <T x={418} y={242} size={15} weight={500} color={MUTED}>residual stream</T>
    <Box x={40} y={188} w={130} h={52} t="Lớp 0 đến 6" tone="gray" size={16} />
    <rect x={206} y={16} width={424} height={158} rx={16} fill="none" stroke="#CBD5E1" strokeWidth={1.8} strokeDasharray="6 5" />
    <T x={222} y={40} anchor="start" size={15} color={MUTED}>Lớp 7, mười hai head</T>
    {Array.from({ length: 12 }, (_, h) => {
      const x = 222 + h * 33;
      const off = h === 10;
      return (
        <g key={h}>
          <rect x={x} y={58} width={28} height={44} rx={7} fill={off ? '#FFFFFF' : TONES.green.fill} stroke={off ? TONES.red.stroke : TONES.green.stroke} strokeWidth={off ? 2.8 : 1.6} />
          <T x={x + 14} y={85} size={14} color={off ? TONES.red.text : TONES.green.text}>{h}</T>
          <Arrow pts={[[x + 14, 104], [x + 14, 208]]} width={off ? 3.4 : 1.6} color={off ? TONES.red.stroke : TONES.green.stroke} />
        </g>
      );
    })}
    <Arrow pts={[[690, 128], [578, 128]]} color={TONES.red.stroke} width={3.4} />
    <Box x={694} y={102} w={196} h={52} t="vector thay thế" sub="cho phần 7.10 ghi" tone="red" size={16} />
    <Box x={694} y={188} w={150} h={52} t="Lớp 8 đến 11" tone="gray" size={16} />
    <Note y={278}>Làm như vậy ở cả 16 token của câu</Note>
  </Fig>
);

const PARTS = ['lúc nào cũng ghi', 'riêng của câu'] as const;

const MeanFig = () => (
  <Fig h={262} label="Ở ba câu thường head 7.10 ghi 5, 1 rồi 5, 2 rồi 5, 0. Trung bình là 5, 1. Trung bình này thay cho 5, 9 mà head ghi ở câu Oliver">
    {([['câu thường 1', ['5', '1']], ['câu thường 2', ['5', '2']], ['câu thường 3', ['5', '0']]] as const).map(([t, v], i) => (
      <g key={t}>
        <T x={112} y={62 + i * 62} anchor="end" size={15}>{t}</T>
        <NamedVec x={122} y={36 + i * 62} v={v} names={i ? undefined : PARTS} pitch={118} />
        <Arrow pts={[[372, 58 + i * 62], [432, 120]]} width={2} />
      </g>
    ))}
    <T x={510} y={84} size={16} weight={800} color={DEEP_BLUE}>trung bình</T>
    <Vec x={440} y={98} v={['5', '1']} tone="blue" pitch={66} />
    <Arrow pts={[[586, 120], [666, 120]]} color={DEEP_BLUE} width={4} />
    <T x={626} y={106} size={14} weight={700} color={DEEP_BLUE}>thay cho</T>
    <T x={748} y={84} size={16}>7.10 ghi ở câu Oliver</T>
    <g opacity={0.6}><Vec x={676} y={98} v={['5', '9']} tone="green" pitch={66} /></g>
    <path d="M 672 148 L 818 92" stroke={TONES.red.stroke} strokeWidth={3.4} />
    <Note y={252}>Hình vẽ ba trong bốn câu. {ILLUSTRATIVE}</Note>
  </Fig>
);

/** What a head writes on this sentence, with the mean, with zeros, next to what GPT-2 then answers. */
const FillFig = () => (
  <Fig h={250} label="Head ghi 5, 9 và Window được 48.5%. Điền trung bình 5, 1 thì còn 2.5%. Điền số 0 thì phần lúc nào cũng ghi mất theo, và Window lên 97.5%">
    <T x={640} y={18} size={15} weight={500} color={MUTED}>xác suất "Window" sau khi tắt cả năm head</T>
    {([['Không tắt', ['5', '9'], 0.485], ['Điền trung bình', ['5', '1'], 0.025], ['Điền số 0', ['0', '0'], 0.975]] as const).map(([t, v, p], i) => (
      <g key={t}>
        <T x={152} y={62 + i * 64} anchor="end" size={17} color={i === 2 ? TONES.orange.text : undefined}>{t}</T>
        <NamedVec x={166} y={36 + i * 64} v={v} names={i ? undefined : PARTS} tone={i === 2 ? 'orange' : 'gray'} pitch={118} focus={i === 2 ? [0] : undefined} />
        <rect x={466} y={40 + i * 64} width={Math.max(4, p * 330)} height={36} rx={8} fill={i === 2 ? TONES.orange.stroke : '#B6C2D2'} />
        <T x={478 + p * 330} y={64 + i * 64} anchor="start" size={17} weight={i === 2 ? 800 : 600} color={i === 2 ? TONES.orange.text : MUTED}>{pct(p)}</T>
      </g>
    ))}
    <Note y={242}>Hai số trong vector chỉ để minh họa. Vì sao "Window" lại tăng thì khóa học chưa giải thích được</Note>
  </Fig>
);

const px5 = (p: number) => 250 + p * 8.4;

const RandomFig = () => (
  <Fig h={230} label="Xác suất Window sau khi tắt năm head. Ba mươi lần chọn ngẫu nhiên cho từ 22% đến 63%, còn năm induction head cho 2.5%, nằm ngoài khoảng đó">
    <path d={`M ${px5(48.5)} 26 V 148`} stroke="#64748B" strokeWidth={2} strokeDasharray="6 5" />
    <T x={px5(48.5)} y={16} color={MUTED}>không tắt 48.5%</T>
    <T x={232} y={62} anchor="end" size={16}>5 head ngẫu nhiên, 30 lần</T>
    <rect x={px5(22)} y={42} width={px5(63) - px5(22)} height={28} rx={14} fill="#B6C2D2" />
    <T x={px5(22) - 8} y={62} anchor="end" color={MUTED}>22%</T>
    <T x={px5(63) + 8} y={62} anchor="start" color={MUTED}>63%</T>
    <T x={232} y={122} anchor="end" size={16} color={DEEP_BLUE}>5 induction head</T>
    <circle cx={px5(2.5)} cy={116} r={11} fill={DEEP_BLUE} />
    <T x={px5(2.5) + 20} y={122} anchor="start" size={17} weight={800} color={DEEP_BLUE}>2.5%</T>
    <path d={`M ${px5(0)} 148 H ${px5(70)}`} stroke="#94A3B8" strokeWidth={1.8} />
    {[0, 20, 40, 60].map((v) => <T key={v} x={px5(v)} y={168} size={14} weight={600} color={MUTED}>{`${v}%`}</T>)}
    <Note y={196}>Xác suất "Window" sau khi tắt</Note>
    <Note y={222}>Có head tắt đi lại làm "Window" tăng, như 5.10 từ 48.5% lên 61%, nên có lần cao hơn mức không tắt</Note>
  </Fig>
);

const CHANGE = ABLATION.map(([h, look, p]) => [h, look, p - 0.485] as const);

const ScatterFig = () => {
  const px = (v: number) => 130 + v * 640;
  const py = (v: number) => 150 - v * 290;
  return (
    <Fig h={318} label="Mỗi chấm là một head. Trục ngang là mức chú ý vào Window, trục dọc là xác suất Window tăng hay giảm khi tắt head đó. Head 7.10 nhìn nhiều nhất mà gần mức 0. Head 0.9 nhìn ít mà giảm 42 điểm phần trăm. Head 11.10 làm tăng 27 điểm">
      <path d="M 130 24 V 284" stroke="#94A3B8" strokeWidth={1.8} />
      <path d={`M 130 ${py(0)} H ${px(1) + 24}`} stroke="#64748B" strokeWidth={2} />
      {([[0.2, '+20'], [0, '0'], [-0.2, '−20'], [-0.4, '−40']] as const).map(([v, t]) => <T key={t} x={118} y={py(v) + 5} anchor="end" size={14} weight={600} color={MUTED}>{t}</T>)}
      <T x={142} y={18} anchor="start" size={14} weight={600} color={MUTED}>xác suất "Window" đổi bao nhiêu điểm phần trăm khi tắt</T>
      {[0, 0.5, 1].map((v) => <T key={v} x={px(v)} y={302} size={14} weight={600} color={MUTED}>{v}</T>)}
      <T x={px(1) + 24} y={280} anchor="end" size={14} weight={600} color={MUTED}>mức chú ý vào hai chữ "Window"</T>
      <Dots data={CHANGE} px={px} py={py} named={{ '7.10': ['blue', 12, -10], '0.9': ['orange', 12, 6], '11.10': ['green', 12, 6] }} />
      <T x={px(0.26) + 44} y={py(-0.415) + 6} anchor="start" size={14} weight={500} color={MUTED}>head này nhìn ít mà tắt thì hỏng</T>
      <T x={px(0.54) + 62} y={py(0.265) + 6} anchor="start" size={14} weight={500} color={MUTED}>head kéo "Window" xuống (bài 2.7)</T>
    </Fig>
  );
};

const TooMuchFig = () => (
  <Fig h={272} label="Head ghi 5, 3, 4. Điền trung bình thì hai số sau đều đổi. Ta chỉ muốn đổi số nói về cái họ">
    {([['Head ghi ở câu này', ['5', '3', '4'], undefined], ['Điền trung bình', ['5', '0', '1'], [1, 2]], ['Điều ta muốn', ['5', '0', '4'], [1]]] as const).map(([t, v, hot], i) => (
      <g key={t}>
        <T x={286} y={66 + i * 72} anchor="end" size={17} color={i === 2 ? DEEP_BLUE : undefined}>{t}</T>
        <NamedVec x={310} y={38 + i * 72} v={v} names={i ? undefined : ['luôn có', 'họ "Window"', 'từ trước là tên']} tone={i === 1 ? 'orange' : i === 2 ? 'blue' : 'gray'} pitch={118} focus={hot} />
        <T x={690} y={66 + i * 72} anchor="start" size={16} weight={600} color={MUTED}>{['', 'hai số bị đổi', 'chỉ đổi cái họ'][i]}</T>
      </g>
    ))}
    <Note y={264}>{ILLUSTRATIVE}</Note>
  </Fig>
);

/** The question the next lesson starts from: at which layer the surname crosses over to the last token. */
const RouteFig = () => {
  const [a, b] = [tokenX(10), tokenX(15)];
  return (
    <Fig h={292} label="Window đi xuống qua các lớp, tới một lớp chưa biết thì sang token Oliver cuối">
      <SentenceRow y={2} tones={{ 10: 'green', 15: 'blue' }} fade />
      {Array.from({ length: 12 }, (_, l) => (
        <g key={l}>
          <path d={`M 130 ${58 + l * 19} H 870`} stroke="#E2E8F0" strokeWidth={1.6} />
          {(l === 0 || l === 11) && <T x={118} y={63 + l * 19} anchor="end" size={14} weight={600} color={MUTED}>{`lớp ${l}`}</T>}
        </g>
      ))}
      <Arrow pts={[[a, 40], [a, 158], [b - 78, 158]]} color={TONES.green.stroke} width={5} head={false} />
      <Box x={b - 170} y={134} w={118} h={48} t="lớp nào ??" dash size={17} />
      <Arrow pts={[[b - 52, 158], [b, 158], [b, 270]]} color={DEEP_BLUE} width={5} />
      <T x={b + 36} y={288} anchor="end" size={15} weight={800} color={DEEP_BLUE}>đoán "Window"</T>
    </Fig>
  );
};

export const ABLATION_SLIDES = {
  'ab-ask': slide(<>Đọc "Oliver" cuối, head 7.10 dành 0.96 chú ý cho "Window", rồi GPT-2 đoán "Window" 48.5%. Nếu ta <B>tắt head này</B>, GPT-2 có còn đoán được không?</>, (
    <HeadsMap label="Hai chữ Window nối xuống head 7.10 và 143 head khác, rồi tới Oliver cuối. Window 48.5%, tắt riêng 7.10 thì chưa biết" rows={[BASE, { t: 'Tắt riêng 7.10' }]} />
  )),
  'ab-story-own': slide(<>Có thể câu trả lời dựa hẳn vào 7.10. Khi đó tắt nó đi thì không còn head nào mang "Window" về, và xác suất phải <B>tụt gần về 0</B>.</>, (
    <HeadsMap others={false} off={['7.10']} label="Nếu chỉ 7.10 mang Window về thì tắt nó xác suất gần về 0" rows={[BASE, { t: 'Tắt riêng 7.10', v: 0.02, guess: 'tụt gần về 0' }]} note="Thanh nét đứt là điều ta chờ thấy, chưa phải số đo" />
  )),
  'ab-story-others': slide(<>Cũng có thể còn head khác mang "Window" về. Khi đó tắt riêng 7.10 thì các head kia vẫn làm việc, và xác suất <B>gần như giữ nguyên</B>.</>, (
    <HeadsMap others off={['7.10']} label="Nếu còn head khác mang Window về thì tắt 7.10 xác suất gần như giữ nguyên" rows={[BASE, { t: 'Tắt riêng 7.10', v: 0.46, guess: 'gần như cũ' }]} note="Thanh nét đứt là điều ta chờ thấy, chưa phải số đo" />
  )),
  'ab-switch': slide(<>Tắt một head là <B>thay phần nó ghi</B> vào residual stream bằng một vector khác. Mọi head và MLP còn lại vẫn chạy như thường. Cách này gọi là ablation.</>, <SwitchFig />),
  'ab-mean': slide(<>Ta thay bằng trung bình những gì 7.10 ghi ở bốn câu bình thường. Phần lúc nào nó cũng ghi thì còn nguyên, phần <B>riêng về "Window"</B> thì mất.</>, <MeanFig />),
  'ab-one': slide(<>Đo được <B>46.0%</B>, gần như giữ nguyên. Vậy khả năng thứ hai đúng, ngoài 7.10 phải còn head khác mang "Window" tới "Oliver" cuối.</>, (
    <HeadsMap others off={['7.10']} label="Tắt riêng 7.10 thì Window còn 46.0%" rows={[BASE, { t: 'Tắt riêng 7.10', v: 0.46 }]} />
  )),
  'ab-others': slide(<>Bốn induction head còn lại cũng nhìn "Window". Tắt riêng từng head thì "Window" vẫn còn ít nhất 32%. Vậy <B>tắt cả năm</B> cùng lúc thì sao?</>, (
    <HeadsMap open subs={FIVE.map((h) => `${Math.round((ABLATION.find((d) => d[0] === h)?.[2] ?? 0) * 100)}%`)} label="Năm induction head. Tắt riêng từng head thì Window còn 46%, 32%, 46%, 49% và 46%. Tắt cả năm thì chưa biết" rows={[BASE, { t: 'Tắt riêng 7.10', v: 0.46 }, { t: 'Tắt cả năm' }]} note='Số trong mỗi ô là xác suất "Window" khi chỉ tắt riêng head đó' />
  )),
  'ab-five': slide(<>"Window" chỉ còn <B>2.5%</B>. Tắt lẻ một head thì bốn head kia vẫn mang "Window" về, nên phải tắt cả năm cùng lúc mới thấy câu trả lời hỏng.</>, (
    <HeadsMap open off={FIVE} label="Tắt cả năm induction head thì Window còn 2.5%" rows={[BASE, { t: 'Tắt riêng 7.10', v: 0.46 }, { t: 'Tắt cả năm', v: 0.025 }]} />
  )),
  'ab-random': slide(<>Biết đâu tắt năm head nào cũng hỏng như vậy. Ta tắt năm head ngẫu nhiên ở lớp 4 đến 8, làm 30 lần, và thấp nhất vẫn còn <B>22%</B>.</>, <RandomFig />),
  'ab-names': slide(<>Một câu thì chưa đủ. Với 16 họ khác nhau, tắt cả năm head làm xác suất trung bình từ 54% còn <B>26%</B>. "Window" là họ hỏng nặng nhất.</>, (
    <Fig h={176} label="Trung bình 16 họ. Không tắt 54%, tắt năm induction head còn 26%, riêng Window còn 2.5%">
      <Bars x={60} y={6} labelW={290} w={440} h={36} gap={12} best={1} tone="gray" bestTone="blue" fmt={(v) => `${+(v * 100).toFixed(1)}%`} items={[['Không tắt, trung bình 16 họ', 0.54], ['Tắt 5 head, trung bình 16 họ', 0.26], ['Tắt 5 head, họ "Window"', 0.025]]} />
      <Note y={170}>Xác suất họ của Oliver là token kế tiếp. Sau khi tắt, 10 trên 16 họ vẫn đứng đầu</Note>
    </Fig>
  )),
  'ab-scatter': slide(<>Giờ ta tắt lần lượt cả 144 head, vẫn điền trung bình. Head 7.10 nhìn "Window" nhiều nhất mà tắt đi gần như không sao, vậy nhìn nhiều <B>chưa chắc quan trọng</B>.</>, <ScatterFig />),
  'ab-zero': slide(<>Cũng năm head đó, thay bằng số 0 thì "Window" lại lên 97.5%. Số 0 xóa luôn <B>phần lúc nào cũng ghi</B>, nên lần thử này không chỉ bỏ mỗi "Window".</>, <FillFig />),
  'ab-too-much': slide(<>Mức trung bình cũng xóa <B>mọi thứ riêng</B> của câu này, không chỉ cái họ. Muốn theo dấu riêng "Window", ta cần một cách chỉ đổi đúng phần đó.</>, <TooMuchFig />),
  'ab-route': slide(<>Tắt năm head này làm xác suất giảm mạnh, nhưng chưa cho biết "Window" sang tới "Oliver" cuối <B>ở lớp nào</B>. Bài 4.3 sẽ lần theo nó.</>, <RouteFig />),
  'ab-sources': slide(<>Tắt head bằng mức trung bình là cách của <B>Wang và cộng sự</B>. Các số trong bài đo trên GPT-2 small, và lab 4.2 chạy lại từng số.</>, (    <Sources items={[
      ['Wang và cộng sự, 2022', 'Interpretability in the Wild'],
      ['Zhang và Nanda, 2023', 'Towards Best Practices of Activation Patching in Language Models'],
      ['Heimersheim và Nanda, 2024', 'How to use and interpret activation patching'],
    ]} />
  )),
};
