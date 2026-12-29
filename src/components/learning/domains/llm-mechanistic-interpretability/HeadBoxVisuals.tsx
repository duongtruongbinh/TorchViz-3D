// Lesson 1.3: what happens inside head 7.10, one step per page. The box of `HeadBox` stays in place and only the lit matrix changes.
// Every number was measured on GPT-2 small at the last "Oliver" of the prompt drawn in `SentenceRow`.
import { Arrow, B, Box, DEEP_BLUE, Down, Fig, Grid, MUTED, slide, Sources, T, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { BOX_H, FIVE_WORDS, HEAD_710, HeadBox, MAT_X, type MatKey } from './HeadBox';
import { Note, SentenceRow, tokenX } from './shared';
import { headY, layerX, MAP_H, STREAM_Y, StreamMap } from './StreamMap';

const WIRE = '#64748B';
const BOX_Y = 116;
const BOX_END = BOX_Y + BOX_H;
/** Vectors above and below the box. */
const [IN_Y, OUT_Y] = [56, 264];
const OLIVER = 15;
const WINDOWS: Readonly<Record<number, ToneName>> = { 3: 'blue', 10: 'blue' };
const isWindow = (i: number) => FIVE_WORDS[i].t === 'Window';

const Head = ({ on }: { on?: readonly MatKey[] }) => (
  <g>
    <HeadBox y={BOX_Y} on={on} />
    <T x={136} y={BOX_Y + 68} anchor="end" size={16} weight={800} color={DEEP_BLUE}>head 7.10</T>
  </g>
);

/** Ties words of the prompt to a point below it. */
const Wire = ({ words, x, y = IN_Y, color = WIRE }: { words: readonly number[]; x: number; y?: number; color?: string }) => (
  <path d={`${words.map((w) => `M ${tokenX(w)} 38 V 46 H ${x}`).join(' ')} V ${y}`} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" />
);
/** One bracket around the whole prompt, since the last "Oliver" also looks at itself. */
const ALL = [0, OLIVER] as const;

const ENTER = [IN_Y + 44, BOX_Y + 8] as const;
const LEAVE = [BOX_END + 2, OUT_Y - 2] as const;
const VEC_W = 4 * 56 + 8;
/** A vector centred on `x` with its name on one side. */
const NamedVec = ({ x, y, v, t, tone, left }: { x: number; y: number; v: readonly string[]; t: React.ReactNode; tone?: ToneName; left?: boolean }) => (
  <g>
    <Vec x={x - VEC_W / 2} y={y} v={v} tone={tone} />
    <T x={x + (left ? -1 : 1) * (VEC_W / 2 + 12)} y={y + 26} anchor={left ? 'end' : 'start'} size={15} color={TONES[tone ?? 'gray'].text}>{t}</T>
  </g>
);

// Five words in five columns, at the same x on every page that draws them.
const colX = (i: number) => 250 + i * 120;
const LEFT = 104;
const Side = ({ y, children }: { y: number; children: React.ReactNode }) => <T x={LEFT} y={y} size={14} weight={500} color={MUTED}>{children}</T>;

/** Key or value of one of the five words, with its name below. */
const WordColumn = ({ i, y, what }: { i: number; y: number; what: 'key' | 'value' }) => {
  const [w, tone] = [FIVE_WORDS[i], TONES[what === 'key' ? 'pink' : 'teal']];
  return (
    <g>
      <Grid x={colX(i) - 38} y={y} rows={4} cols={1} cw={76} ch={19} gap={2} size={13} cell={(r) => ({ t: w[what][r] ?? '…', fill: tone.fill, color: tone.text })} />
      <T x={colX(i)} y={y + 100} size={15.5} weight={800} color={tone.text}>{w.t}</T>
      {w.nth && <T x={colX(i)} y={y + 115} size={13} color={MUTED}>{w.nth}</T>}
    </g>
  );
};

/** The map of lesson 1.2 pressed flat, so that the box below it already stands where the next pages keep it. */
const ZoomFig = () => {
  const [top, scale] = [10, 0.56];
  const cell = 2 + (headY(10) - top + 5) * scale;
  const x = layerX(7) + 14;
  return (
    <Fig h={BOX_END + 6} label="Ô head 7.10 trong 12 cột được phóng to. Bên trong là bốn ma trận, W Q và W K để chọn chữ để nhìn, W V và W O để mang thông tin về">
      <svg aria-hidden="true" x={184} y={2} width={634} height={162 * scale} viewBox={`184 ${top} 634 162`} preserveAspectRatio="none"><StreamMap pick /></svg>
      <T x={172} y={40} anchor="end" size={15} weight={800} color={TONES.green.text}>Attention</T>
      <T x={172} y={59} anchor="end" size={13.5} color={MUTED}>12 lớp, 12 head mỗi lớp</T>
      <path d={`M ${x - 17} ${cell + 4} L 160 ${BOX_Y} H 740 L ${x + 17} ${cell + 4} Z`} fill={DEEP_BLUE} opacity={0.12} />
      <Head />
    </Fig>
  );
};

const QueryFig = () => (
  <Fig h={336} label="Vector của Oliver cuối prompt nhân với W Q của head 7.10 ra query gồm 64 số">
    <SentenceRow y={2} fade tones={{ [OLIVER]: 'gray' }} />
    <Wire words={[OLIVER]} x={MAT_X.Q} />
    <NamedVec x={MAT_X.Q} y={IN_Y} v={HEAD_710.before} t="vector của chữ này, 768 số" />
    <Head on={['Q']} />
    <Down x={MAT_X.Q} y1={ENTER[0]} y2={ENTER[1]} color={WIRE} />
    <Down x={MAT_X.Q} y1={LEAVE[0]} y2={LEAVE[1]} color={TONES.amber.stroke} width={2.6} />
    <NamedVec x={MAT_X.Q} y={OUT_Y} v={HEAD_710.query} tone="amber" t={'query của "Oliver", 64 số'} />
    <Note y={330}>GPT-2 còn chuẩn hóa vector trước khi nhân, bước này học ở bài 1.8</Note>
  </Fig>
);

/** Every word of the prompt going through W_K or W_V. `mix` adds the values up by attention, `only` leaves the two "Window" lit. */
const ColumnsFig = ({ what, mix, only }: { what: 'key' | 'value'; mix?: boolean; only?: boolean }) => {
  const k = what === 'key' ? 'K' : 'V';
  const x = MAT_X[k];
  const dim = (i: number) => !!only && !isWindow(i);
  return (
    <Fig h={mix ? 470 : 380} label={`Vector của từng chữ trong prompt nhân với W ${k} ra ${what} của chữ đó${mix ? '. Mỗi value nhân với mức chú ý, 0.16 và 0.80 cho hai chữ Window, gần 0 cho các chữ khác, rồi cộng lại' : ''}`}>
      <SentenceRow y={2} fade={only} tones={{ ...(only ? WINDOWS : {}), [OLIVER]: 'gray' }} />
      <Wire words={ALL} x={x} />
      {[8, 4, 0].map((d) => <Box key={d} x={x - 126 + d} y={IN_Y + 6 - d} w={252} h={36} t={d ? undefined : 'vector của từng chữ'} tone="gray" size={14.5} />)}
      <Head on={[k]} />
      <Down x={x} y1={ENTER[0]} y2={ENTER[1]} color={WIRE} />
      {FIVE_WORDS.map((w, i) => (
        <g key={w.at} opacity={dim(i) ? 0.22 : 1}>
          <Arrow pts={[[x, LEAVE[0]], [x, 250], [colX(i), 250], [colX(i), LEAVE[1]]]} color={TONES[what === 'key' ? 'pink' : 'teal'].stroke} width={2.2} />
          <WordColumn i={i} y={OUT_Y} what={what} />
        </g>
      ))}
      <Side y={OUT_Y + 38}>{`${what} của năm chữ,`}</Side>
      <Side y={OUT_Y + 57}>{`mỗi ${what} 64 số`}</Side>
      {mix && (
        <g>
          <Side y={402}>nhân mức chú ý</Side>
          {FIVE_WORDS.map((w, i) => (
            <g key={w.at} opacity={dim(i) ? 0.22 : 1}>
              <T x={colX(i)} y={402} size={17} weight={800} color={isWindow(i) ? DEEP_BLUE : MUTED}>{`× ${w.att}`}</T>
              <path d={`M ${colX(i)} 409 V 417 H ${colX(2)}`} fill="none" stroke={TONES.teal.stroke} strokeWidth={2.2} />
            </g>
          ))}
          <Down x={colX(2)} y1={416} y2={427} color={TONES.teal.stroke} />
          <NamedVec x={colX(2)} y={428} v={HEAD_710.mixed} tone="teal" t="vector vừa trộn, 64 số" />
          <Side y={445}>cộng cả prompt,</Side>
          <Side y={464}>kể cả 11 chữ không vẽ</Side>
        </g>
      )}
    </Fig>
  );
};

/** Query against the five keys. `soft` goes on from the scores to the attention. */
const ScoreFig = ({ soft }: { soft?: boolean }) => {
  const base = 338;
  return (
    <Fig h={soft ? 470 : 396} label={`Query của Oliver cuối nhân với key của năm chữ. ${FIVE_WORDS.map((w) => `${w.t} được ${soft ? w.att : w.score}`).join(', ')}`}>
      <SentenceRow y={2} fade tones={{ [OLIVER]: 'gray' }} />
      <Wire words={[OLIVER]} x={colX(2)} />
      <NamedVec x={colX(2)} y={IN_Y} v={HEAD_710.query} tone="amber" t={'query của "Oliver"'} />
      <path d={`M ${colX(2)} ${IN_Y + 44} V 110 M ${colX(0)} 122 V 110 H ${colX(4)} V 122 M ${colX(1)} 110 V 122 M ${colX(2)} 110 V 122 M ${colX(3)} 110 V 122`} fill="none" stroke={TONES.amber.stroke} strokeWidth={2.4} />
      {FIVE_WORDS.map((w, i) => (
        <g key={w.at}>
          <T x={colX(i)} y={140} size={23}>×</T>
          <WordColumn i={i} y={146} what="key" />
        </g>
      ))}
      <Side y={192}>key của năm chữ</Side>
      <Side y={286}>điểm chú ý</Side>
      <path d={`M ${colX(0) - 38} ${base} H ${colX(4) + 38}`} stroke="#CBD5E1" strokeWidth={1.6} />
      {FIVE_WORDS.map((w, i) => {
        const v = Number(w.score.replace('−', '-'));
        const color = isWindow(i) ? DEEP_BLUE : '#94A3B8';
        return (
          <g key={w.at}>
            <T x={colX(i)} y={286} size={17} weight={800} color={isWindow(i) ? DEEP_BLUE : MUTED}>{`= ${w.score}`}</T>
            <rect x={colX(i) - 20} y={v > 0 ? base - v * 7 : base} width={40} height={Math.abs(v) * 7} rx={4} fill={color} opacity={0.75} />
          </g>
        );
      })}
      {!soft && <Note x={colX(2)} y={388}>Nhân từng cặp số, cộng lại rồi chia cho 8, căn bậc hai của 64</Note>}
      {soft && (
        <g>
          <Box x={colX(0) - 38} y={364} w={colX(4) - colX(0) + 76} h={28} rx={9} t="softmax" size={14.5} />
          <Side y={427}>mức chú ý</Side>
          {FIVE_WORDS.map((w, i) => (
            <g key={w.at}>
              <Down x={colX(i)} y1={393} y2={407} color={WIRE} />
              <rect x={colX(i) - 38} y={408} width={76} height={30} rx={8} fill={DEEP_BLUE} opacity={0.06 + Number(w.att) * 0.94} />
              <T x={colX(i)} y={429} size={17} weight={800} color={w.att === '0.80' ? '#FFFFFF' : isWindow(i) ? DEEP_BLUE : MUTED}>{w.att}</T>
            </g>
          ))}
          <path d={`M ${colX(0)} 441 V 449 H ${colX(3)} V 441`} fill="none" stroke={DEEP_BLUE} strokeWidth={2} />
          <T x={colX(1.5)} y={466} size={16} weight={800} color={DEEP_BLUE}>hai chữ "Window": 0.96</T>
        </g>
      )}
    </Fig>
  );
};

const OutFig = () => (
  <Fig h={356} label="Vector vừa trộn gồm 64 số nhân với phần W O của head 7.10 ra 768 số">
    <SentenceRow y={2} fade tones={{ ...WINDOWS, [OLIVER]: 'gray' }} />
    <Wire words={[3, 10]} x={MAT_X.O} />
    <NamedVec x={MAT_X.O} y={IN_Y} v={HEAD_710.mixed} tone="teal" t="vector vừa trộn, 64 số" left />
    <Head on={['O']} />
    <Down x={MAT_X.O} y1={ENTER[0]} y2={ENTER[1]} color={WIRE} />
    <Down x={MAT_X.O} y1={LEAVE[0]} y2={LEAVE[1]} color={DEEP_BLUE} width={2.6} />
    <NamedVec x={MAT_X.O} y={OUT_Y} v={HEAD_710.out} tone="blue" t="head 7.10 viết ra, 768 số" left />
    <T x={450} y={344} size={17} weight={800} color={DEEP_BLUE}>(1 × 64) · (64 × 768) = (1 × 768)</T>
  </Fig>
);

/** The sum on the residual stream, written as a column addition below the place where it happens. */
const AddFig = () => {
  const [x, ring] = [580, layerX(7) + 23];
  return (
    <Fig h={476} label="Trên residual stream của Oliver, tại lớp 7, vector trước lớp 7 cộng với 768 số của head 7.10 ra vector mới">
      <StreamMap pick only={[7]} />
      <circle cx={ring} cy={STREAM_Y} r={11} fill="none" stroke={DEEP_BLUE} strokeWidth={2.4} />
      <path d={`M ${x} ${STREAM_Y + 8} V ${MAP_H + 6}`} stroke={DEEP_BLUE} strokeWidth={1.8} strokeDasharray="5 4" />
      {([['before', 'gray', 'vector trước lớp 7', 300], ['out', 'blue', '+ head 7.10 viết ra', 345], ['after', 'sky', '= vector mới', 399]] as const).map(([k, tone, t, y]) => (
        <NamedVec key={k} x={x} y={y} v={HEAD_710[k]} tone={tone} t={t} left />
      ))}
      <path d={`M ${x - VEC_W / 2} 393 h ${VEC_W}`} stroke={WIRE} strokeWidth={2} />
      <Note y={466}>11 head kia của lớp 7 cũng cộng vào, ở đây chỉ xét head 7.10</Note>
    </Fig>
  );
};

const WholeFig = () => {
  const { Q, K, V, O } = MAT_X;
  const [amber, pink, teal] = [TONES.amber.stroke, TONES.pink.stroke, TONES.teal.stroke];
  return (
    <Fig h={372} label="Trọn head 7.10. Query của Oliver và key của từng chữ ra mức chú ý 0.96 cho Window. Value được trộn theo mức chú ý, rồi nhân W O ra 768 số">
      <SentenceRow y={2} tones={{ ...WINDOWS, [OLIVER]: 'gray' }} />
      <Head />
      <path d={`M ${tokenX(OLIVER) + 10} 38 V 64 H ${Q} V 100`} fill="none" stroke={amber} strokeWidth={2.2} strokeLinejoin="round" />
      {/* the white strokes let the wires of the other words pass over the wire of "Oliver" */}
      <path d={`M ${K} 56 V 72 M ${V} 56 V 72`} stroke="#FFFFFF" strokeWidth={10} />
      <path d={`M ${tokenX(0)} 38 V 46 H ${tokenX(OLIVER) - 10} V 38 M ${K} 46 V 100`} fill="none" stroke={WIRE} strokeWidth={2} strokeLinejoin="round" />
      <path d={`M ${V} 46 V 100`} stroke={WIRE} strokeWidth={2} />
      {([[Q, amber], [K, WIRE], [V, WIRE], [O, teal]] as const).map(([x, c]) => <Down key={x} x={x} y1={99} y2={ENTER[1]} color={c} />)}
      {([[Q, 'query', 'amber'], [K, 'key', 'pink'], [V, 'value', 'teal'], [O, '768 số', 'blue']] as const).map(([x, t, tone]) => (
        <g key={t}>
          <Down x={x} y1={LEAVE[0]} y2={LEAVE[1]} color={TONES[tone].stroke} />
          <Box x={x - 46} y={OUT_Y} w={92} h={32} rx={10} t={t} tone={tone} size={15.5} strong={x === O} />
        </g>
      ))}
      <Down x={Q} y1={OUT_Y + 34} y2={316} color={amber} />
      <Down x={K} y1={OUT_Y + 34} y2={316} color={pink} />
      <Down x={V} y1={OUT_Y + 34} y2={316} color={teal} />
      <Box x={Q - 46} y={318} w={K - Q + 92} h={48} t="mức chú ý" sub={'0.96 vào "Window"'} tone="blue" size={15} />
      <Arrow pts={[[K + 48, 342], [V - 50, 342]]} color={DEEP_BLUE} />
      <Box x={V - 48} y={318} w={96} h={48} t="trộn" tone="teal" size={15.5} />
      <path d={`M ${V + 48} 342 H 784 V 86 H ${O} V 100`} fill="none" stroke={teal} strokeWidth={2.2} strokeLinejoin="round" />
    </Fig>
  );
};

/** The prompt of lesson 1.1 on which GPT-2 answers with the wrong surname. */
const WRONG = [['My friend', 'Oliver', 'Window'], ['Then', 'Emma', 'Bridge'], ['Then', 'Emma', 'Bridge'], ['Today', 'Oliver']] as const;
const WrongFig = () => {
  const rowY = (i: number) => 26 + i * 54;
  return (
    <Fig h={236} label="Từ Oliver cuối, head 7.10 nhìn vào Window với mức 0.90. Output của GPT-2 lại là Bridge">
      {WRONG.map(([before, name, surname], i) => (
        <g key={i}>
          <T x={170} y={rowY(i) + 22} anchor="end" size={16} color={MUTED}>{before}</T>
          <Box x={182} y={rowY(i)} w={78} h={34} rx={10} t={name} tone={name === 'Oliver' ? 'gray' : 'plain'} size={16} />
          {surname && <Box x={268} y={rowY(i)} w={84} h={34} rx={10} t={surname} tone={surname === 'Window' ? 'blue' : 'plain'} size={16} />}
        </g>
      ))}
      <path d={`M 264 ${rowY(3) + 17} C 500 ${rowY(3) + 17} 500 ${rowY(0) + 17} 368 ${rowY(0) + 17}`} fill="none" stroke={DEEP_BLUE} strokeWidth={6.5} />
      <Arrow pts={[[372, rowY(0) + 17], [355, rowY(0) + 17]]} color={DEEP_BLUE} width={3.4} />
      <T x={470} y={rowY(1) + 18} anchor="start" size={16} weight={800} color={DEEP_BLUE}>head 7.10 nhìn "Window"</T>
      <T x={470} y={rowY(1) + 44} anchor="start" size={20} weight={800} color={DEEP_BLUE}>0.90</T>
      <Arrow pts={[[470, rowY(3) + 17], [636, rowY(3) + 17]]} dash="5 5" />
      <Box x={644} y={rowY(3) - 12} w={150} h={56} t="Bridge" sub="output" tone="red" size={18} />
    </Fig>
  );
};

// All 64 numbers of the query of the last "Oliver" and of the key of the second "Window", head 7.10
const QUERY_64 = [-3.07, -2.73, 0.64, -0.27, -2.55, -0.89, -2.12, -0.09, -1.11, -2.21, -0.55, -1.29, 1.52, -2.71, -1.49, -0.33, 0.7, 0.61, 0.5, -0.12, 2.42, -1.94, -2.11, -1.07, -0.67, -0.61, 0.02, 0.27, 0.25, 3.95, -1.0, -0.47, -1.24, 0.63, 0.76, 0.11, 2.01, -2.65, 0.02, 0.74, -0.21, -1.26, -1.16, 0.27, 2.01, -1.38, -0.22, 0.33, -0.42, 1.82, -0.44, 1.18, -1.71, 0.7, 1.6, 1.31, 3.46, -0.82, -0.85, -1.73, 1.7, -0.87, 3.22, 0.23];
const KEY_64 = [-0.35, 4.68, 0.53, 0.33, -2.13, -0.12, -1.06, -0.54, 1.19, -0.05, 0.5, -2.16, 0.88, -1.28, -1.28, 0.8, 1.76, -3.94, 1.49, -0.29, 1.55, -0.53, 0.15, -0.29, 1.08, 1.56, 0.46, 0.76, 2.74, -2.73, -2.22, -1.08, -0.49, 1.43, -0.23, 0.99, -0.02, -2.21, 1.16, 1.95, 0.01, 0.18, 1.28, -1.07, -0.37, -1.56, 2.22, -0.01, -2.32, 1.03, -2.68, 0.28, -0.72, -0.42, 2.44, 2.28, 4.59, -1.77, -1.02, -2.63, 1.09, -0.03, 0.45, 1.0];

const KnownFig = () => (
  <Fig h={386} label="64 số trong key của Window lần 2 đặt cạnh 64 số trong query của Oliver cuối. Nhân ra điểm 5.74 nhưng không số nào cho biết vì sao khớp">
    <SentenceRow y={2} fade tones={{ 10: 'pink', [OLIVER]: 'amber' }} />
    {([[222, 10, 'pink', 'key của "Window"', KEY_64], [678, OLIVER, 'amber', 'query của "Oliver"', QUERY_64]] as const).map(([x, at, tone, t, v]) => (
      <g key={t}>
        <Wire words={[at]} x={x} y={62} color={TONES[tone].stroke} />
        <T x={x} y={82} size={16} weight={800} color={TONES[tone].text}>{t}</T>
        <Grid x={x - 206} y={94} rows={8} cols={8} cw={49} ch={22} gap={3} size={13} cell={(i, j) => ({ t: v[i * 8 + j].toFixed(2).replace('-', '−'), fill: TONES[tone].fill, color: TONES[tone].text })} />
      </g>
    ))}
    <T x={450} y={206} size={34}>×</T>
    <path d="M 222 298 V 310 H 678 V 298" fill="none" stroke={WIRE} strokeWidth={2} />
    <Down x={450} y1={310} y2={326} color={WIRE} />
    <T x={450} y={352} size={22} weight={800} color={DEEP_BLUE}>điểm 5.74</T>
    <Note y={378}>Nhân từng cặp số ở cùng vị trí, cộng lại rồi chia cho 8</Note>
  </Fig>
);

export const HEAD_BOX_SLIDES = {
  'hb-zoom': slide(<>Bên trong ô vừa chọn là bốn ma trận, chia làm hai việc. Hai ma trận <B>chọn chữ để nhìn</B>, hai ma trận còn lại mang thông tin về.</>, <ZoomFig />),
  'hb-query': slide(<>Ta bắt đầu từ chữ "Oliver" đứng cuối prompt. Vector của nó nhân với W<sub>Q</sub> ra <B>query</B> gồm 64 số, cho biết chữ này đang tìm gì.</>, <QueryFig />),
  'hb-key': slide(<>Vector của từng chữ trong prompt nhân với W<sub>K</sub>. Mỗi chữ nhận một <B>key</B> gồm 64 số, để query của "Oliver" so với nó.</>, <ColumnsFig what="key" />),
  'hb-score': slide(<>Nhân query của "Oliver" với key của từng chữ, ta được <B>điểm chú ý</B>. Hai chữ "Window" có điểm cao nhất, các chữ khác thấp hơn hẳn.</>, <ScoreFig />),
  'hb-look': slide(<>Softmax đổi các điểm thành <B>mức chú ý</B>, là những số từ 0 đến 1 và cả prompt cộng lại bằng 1. Hai chữ "Window" nhận 0.96.</>, <ScoreFig soft />),
  'hb-value': slide(<>Chọn xong chữ để nhìn, head sang việc thứ hai. Vector của từng chữ nhân với W<sub>V</sub> ra <B>value</B>, là thông tin chữ đó gửi đi.</>, <ColumnsFig what="value" />),
  'hb-mix': slide(<>Mỗi value được nhân với <B>mức chú ý</B> của chữ đó, rồi tất cả cộng lại thành một vector. Chữ được nhìn nhiều thì góp nhiều.</>, <ColumnsFig what="value" mix />),
  'hb-only': slide(<>Mức chú ý của các chữ khác gần bằng 0, nên chúng hầu như không góp gì. Vector vừa trộn gần như chỉ mang <B>thông tin của "Window"</B>.</>, <ColumnsFig what="value" mix only />),
  'hb-out': slide(<>Vector vừa trộn có 64 số, chưa cộng được vào residual stream có 768 số. Phần W<sub>O</sub> của head này đổi nó <B>thành 768 số</B>.</>, <OutFig />),
  'hb-add': slide(<>Quay lại con đường của chữ "Oliver". Head 7.10 <B>cộng 768 số này</B> vào vector trên đường, rồi vector mới chạy tiếp tới các lớp sau.</>, <AddFig />),
  'hb-whole': slide(<>Đọc từ trái sang phải là <B>trọn việc</B> của head 7.10. Nó chọn "Window" bằng query và key, rồi mang thông tin về bằng value và W<sub>O</sub>.</>, <WholeFig />),
  'hb-wrong': slide(<>Ở bài 1.1 có prompt làm GPT-2 đoán nhầm "Bridge". Cũng ở prompt đó, head 7.10 <B>vẫn nhìn đúng "Window"</B>, điều mà output không cho ta biết.</>, <WrongFig />),
  'hb-known': slide(<>Ta đã tính xong head 7.10, và điểm cao rơi đúng vào "Window". Nhưng nhìn 64 số thì <B>không thấy vì sao</B> lại khớp.</>, <KnownFig />),
  'hb-sources': slide(<>Các số trong bài được đo ở head 7.10 của <B>GPT-2 small</B>. Cách chia head thành hai việc lấy từ các nguồn sau.</>, <Sources items={[
    ['Vaswani và cộng sự, 2017', 'Attention Is All You Need'],
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits. Nguồn của cách tách "nhìn vào đâu" và "mang gì về"'],
    ['Radford và cộng sự, 2019', 'Language Models are Unsupervised Multitask Learners, bài giới thiệu GPT-2'],
  ]} />),
};
