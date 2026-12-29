// Lesson 1.3: what happens inside head 7.10, one step per page. The box of `HeadBox` stays in place and only the lit matrix changes.
// Every number was measured on GPT-2 small at the last "Oliver" of the prompt drawn in `SentenceRow`.
import { Arrow, B, Box, DEEP_BLUE, Down, Fig, Grid, MUTED, Plus, slide, Sources, T, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { BOX_H, FIVE_WORDS, HEAD_710, HeadBox, MAT_X, type MatKey } from './HeadBox';
import { ILLUSTRATIVE, Mat, Note, num, SentenceRow, tokenX } from './shared';
import { headY, layerX, MAP_H, OutputSum, STREAM_Y, StreamMap } from './StreamMap';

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

/** Arrows stop short of the box on the way in, and start clear of it on the way out. */
const ENTER = [IN_Y + 42, BOX_Y - 3] as const;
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

/** The joined matrices of layer 7, 768 by 768 each, and the twelfth of each that belongs to head 7.10: 64 columns, or 64 rows in W_O. */
const ShapeFig = () => {
  const [side, strip] = [108, 9];
  const [topY, boxY] = [28, 192];
  return (
    <Fig h={394} label="Ở lớp 7, W Q, W K, W V và W O gộp của 12 head đều có shape 768 × 768. Phần của head 7.10 là 64 cột của W Q, W K, W V, shape 768 × 64, và 64 hàng của W O, shape 64 × 768">
      <T x={136} y={topY + 48} anchor="end" size={16} weight={800}>cả lớp 7</T>
      <T x={136} y={topY + 68} anchor="end" size={13.5} color={MUTED}>12 head gộp lại</T>
      <T x={136} y={boxY + 76} anchor="end" size={16} weight={800} color={DEEP_BLUE}>head 7.10</T>
      <T x={136} y={boxY + 96} anchor="end" size={13.5} color={MUTED}>một phần 12</T>
      <rect x={150} y={boxY} width={600} height={172} rx={16} fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth={2.4} />
      <path d={`M 450 ${boxY + 14} V ${boxY + 158}`} stroke="#E2E8F0" strokeWidth={1.6} />
      {(['Q', 'K', 'V', 'O'] as const).map((k) => {
        const [x, rows] = [MAT_X[k] - side / 2, k === 'O'];
        return (
          <g key={k}>
            <T x={MAT_X[k]} y={18} size={18}><Mat k={k} /></T>
            {Array.from({ length: 12 }, (_, h) => (
              <rect key={h} x={rows ? x : x + h * strip + 0.75} y={rows ? topY + h * strip + 0.75 : topY} width={rows ? side : strip - 1.5} height={rows ? strip - 1.5 : side} rx={2} fill={h === 10 ? DEEP_BLUE : '#D5DEE9'} />
            ))}
            <T x={MAT_X[k]} y={topY + side + 20} size={15} color={MUTED}>768 × 768</T>
            <Down x={MAT_X[k]} y1={topY + side + 28} y2={boxY - 3} color={DEEP_BLUE} />
            <rect x={rows ? x : MAT_X[k] - strip / 2} y={rows ? boxY + 14 + (side - strip) / 2 : boxY + 14} width={rows ? side : strip} height={rows ? strip : side} rx={2} fill={DEEP_BLUE} />
            <T x={MAT_X[k]} y={boxY + 150} size={17} weight={800} color={DEEP_BLUE}>{rows ? '64 × 768' : '768 × 64'}</T>
          </g>
        );
      })}
      <Note y={388}>12 head × 64 = 768</Note>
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

/** Recap of lesson 1.2 under the box: the query and the keys that just came out give the scores, then the attention. */
const LookFig = () => {
  const { Q, K } = MAT_X;
  const [amber, pink] = [TONES.amber.stroke, TONES.pink.stroke];
  const mid = (Q + K) / 2;
  return (
    <Fig h={476} label={`Query của Oliver cuối nhân với key của từng chữ ra điểm chú ý, rồi qua softmax ra mức chú ý. ${FIVE_WORDS.map((w) => `${w.t} được điểm ${w.score}, mức ${w.att}`).join(', ')}`}>
      <SentenceRow y={2} tones={{ ...WINDOWS, [OLIVER]: 'gray' }} />
      <path d={`M ${tokenX(OLIVER) + 10} 38 V 64 H ${Q} V 100`} fill="none" stroke={amber} strokeWidth={2.2} strokeLinejoin="round" />
      {/* the white stroke lets the wire of the other words pass over the wire of "Oliver" */}
      <path d={`M ${K} 56 V 72`} stroke="#FFFFFF" strokeWidth={10} />
      <path d={`M ${tokenX(0)} 38 V 46 H ${tokenX(OLIVER) - 10} V 38 M ${K} 46 V 100`} fill="none" stroke={WIRE} strokeWidth={2} strokeLinejoin="round" />
      <Head on={['Q', 'K']} />
      <Down x={Q} y1={99} y2={ENTER[1]} color={amber} />
      <Down x={K} y1={99} y2={ENTER[1]} color={WIRE} />
      {([[Q, 'query', 'amber'], [K, 'key', 'pink']] as const).map(([x, t, tone]) => (
        <g key={t}>
          <Down x={x} y1={LEAVE[0]} y2={LEAVE[1]} color={TONES[tone].stroke} />
          <Box x={x - 46} y={OUT_Y} w={92} h={32} rx={10} t={t} tone={tone} size={15.5} />
        </g>
      ))}
      <T x={mid} y={OUT_Y + 25} size={24}>×</T>
      <path d={`M ${Q} ${OUT_Y + 32} V 308 H ${mid}`} fill="none" stroke={amber} strokeWidth={2.2} strokeLinejoin="round" />
      <path d={`M ${K} ${OUT_Y + 32} V 308 H ${mid}`} fill="none" stroke={pink} strokeWidth={2.2} strokeLinejoin="round" />
      <path d={`M ${mid} 308 V 320 M ${colX(0)} 330 V 320 H ${colX(4)} V 330 ${[1, 2, 3].map((i) => `M ${colX(i)} 320 V 330`).join(' ')}`} fill="none" stroke={WIRE} strokeWidth={2} strokeLinejoin="round" />
      <Side y={386}>điểm chú ý</Side>
      <Side y={459}>mức chú ý</Side>
      <Box x={colX(0) - 38} y={396} w={colX(4) - colX(0) + 76} h={26} rx={9} t="softmax" size={14.5} />
      {FIVE_WORDS.map((w, i) => {
        const color = isWindow(i) ? DEEP_BLUE : MUTED;
        return (
          <g key={w.at}>
            <T x={colX(i)} y={346} size={15.5} weight={800} color={color}>{w.t}</T>
            {w.nth && <T x={colX(i)} y={361} size={13} color={MUTED}>{w.nth}</T>}
            <T x={colX(i)} y={387} size={17} weight={800} color={color}>{w.score}</T>
            <Down x={colX(i)} y1={423} y2={438} color={WIRE} />
            <rect x={colX(i) - 38} y={440} width={76} height={30} rx={8} fill={DEEP_BLUE} opacity={0.06 + Number(w.att) * 0.94} />
            <T x={colX(i)} y={461} size={17} weight={800} color={w.att === '0.80' ? '#FFFFFF' : color}>{w.att}</T>
          </g>
        );
      })}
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

const UNKNOWN = ['??', '??', '??', '??'] as const;

/**
 * The whole way of the last "Oliver" on one line, with only head 7.10 opened. The column vectors below stand where they occur.
 * `done` fills in what the pages before it worked out, the rest stays "??".
 */
const RouteFig = ({ done }: { done?: boolean }) => {
  const [y, top] = [214, 272];
  const [from, to] = [tokenX(3), tokenX(10)];
  const head = { x: 360, y: 102, w: 140, h: 52 };
  const mid = head.x + head.w / 2;
  const [before, readX, addX, after] = [366, 396, 462, 558];
  const bottom = top + 4 * 25;
  const columns: ReadonlyArray<readonly [number, string, readonly string[], ToneName]> = [
    [150, 'sau embedding', ['−0.05', '−0.07', '0.32', '…'], 'pink'],
    [before, 'trước head', HEAD_710.before, 'gray'],
    [addX, '1. head viết ra', done ? HEAD_710.out : UNKNOWN, 'blue'],
    [after, 'sau head', done ? HEAD_710.after : UNKNOWN, 'gray'],
    [834, '3. điểm thêm', UNKNOWN, 'blue'],
  ];
  return (
    <Fig h={420} label={`Chữ "Oliver" qua embedding và các lớp 0 đến 6. Ở lớp 7, head 7.10 nhìn vào "Window" rồi cộng phần nó viết ra vào vector. Riêng phần đó được nhân với bảng unembedding để ra điểm thêm cho từng chữ. ${done ? 'Chỉ điểm thêm là chưa biết' : 'Phần head viết ra, vector sau head và điểm thêm còn chưa biết'}`}>
      <SentenceRow y={2} fade tones={{ ...WINDOWS, [OLIVER]: 'gray' }} />
      <Arrow pts={[[tokenX(OLIVER), 38], [tokenX(OLIVER), 50], [40, 50], [40, y - 24]]} width={2} />
      {/* the white strokes let the wires of "Window" pass over the wire of "Oliver" */}
      <path d={`M ${from} 44 V 56 M ${to} 44 V 56`} stroke="#FFFFFF" strokeWidth={10} />
      <path d={`M ${from} 38 V 68 H ${mid} M ${to} 38 V 68 H ${mid}`} fill="none" stroke={DEEP_BLUE} strokeWidth={2.4} strokeLinejoin="round" />
      <Down x={mid} y1={68} y2={head.y - 3} color={DEEP_BLUE} width={2.4} />
      <T x={mid + 12} y={88} anchor="start" size={14} weight={800} color={DEEP_BLUE}>nhìn 0.96</T>
      <path d={`M 76 ${y} H 830`} stroke="#94A3B8" strokeWidth={5} />
      <path d={`M 150 ${y + 24} V ${top - 22} M ${before} ${y} V ${top - 22} M ${addX} ${y + 12} V ${top - 22} M ${after} ${y} V ${top - 22}`} stroke={WIRE} strokeWidth={1.8} strokeDasharray="4 4" />
      <Box x={4} y={y - 21} w={72} h={42} rx={11} t="Oliver" tone="gray" />
      <Box x={94} y={y - 24} w={112} h={48} t="Embedding" tone="pink" size={15} />
      {([[226, 102, 'lớp 0 đến 6'], [586, 104, 'lớp 8 đến 11']] as const).map(([x, w, t]) => (
        <g key={t}>
          <rect x={x} y={y - 21} width={w} height={42} rx={11} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.8} />
          <T x={x + w / 2} y={y + 5} size={14.5} color={MUTED}>{t}</T>
        </g>
      ))}
      <Box x={head.x} y={head.y} w={head.w} h={head.h} t="head 7.10" tone="blue" size={18} strong />
      <Arrow pts={[[readX, y - 4], [readX, head.y + head.h + 3]]} color="#94A3B8" width={2.4} />
      <Arrow pts={[[addX, head.y + head.h + 2], [addX, y - 15]]} color={DEEP_BLUE} width={3} />
      <Plus x={addX} y={y} />
      <Box x={702} y={y - 24} w={118} h={48} t="Unembedding" tone="violet" size={15} />
      <Box x={828} y={y - 21} w={68} h={42} rx={11} t="Window" tone="gray" size={14} />
      {columns.map(([x, name, v, tone]) => {
        const lit = tone === 'blue';
        return (
          <g key={name}>
            <T x={x} y={top - 8} size={13.5} weight={lit ? 800 : 600} color={lit ? DEEP_BLUE : MUTED}>{name}</T>
            {v.map((t, r) => {
              const unknown = t === '??';
              return (
                <g key={top + r}>
                  <rect x={x - 35} y={top + r * 25} width={70} height={22} rx={6} fill={unknown ? '#FFFFFF' : TONES[tone].fill} stroke={unknown ? (lit ? DEEP_BLUE : '#94A3B8') : 'none'} strokeWidth={1.4} strokeDasharray="4 3" />
                  <T x={x} y={top + 16 + r * 25} size={14} weight={lit ? 800 : 600} color={unknown && !lit ? MUTED : TONES[tone].text}>{t}</T>
                </g>
              );
            })}
          </g>
        );
      })}
      <T x={(before + addX) / 2} y={top + 56} size={20}>+</T>
      <T x={(addX + after) / 2} y={top + 56} size={20}>=</T>
      {['Window', 'Bridge', 'school', '…'].map((t, r) => <T key={t} x={790} y={top + 16 + r * 25} anchor="end" size={14} weight={r ? 600 : 800} color={r ? MUTED : DEEP_BLUE}>{t}</T>)}
      <Arrow pts={[[addX, bottom + 1], [addX, bottom + 20], [834, bottom + 20], [834, bottom + 1]]} color={DEEP_BLUE} width={2.4} />
      <T x={(addX + 834) / 2} y={bottom + 41} size={15} weight={800} color={DEEP_BLUE}>2. nhân riêng phần này với bảng unembedding</T>
    </Fig>
  );
};

/** Two ways the check could turn out, before the head is worked out. The numbers are made up. */
const CASES = {
  best: { tone: 'green', scores: [['Window', 3], ['Bridge', 0.5], ['school', 0.2], ['went', -0.4]], verdict: 'head 7.10 giúp đoán ra "Window"', note: ILLUSTRATIVE },
  worst: { tone: 'red', scores: [['Window', -2], ['Bridge', 1.5], ['school', 0.2], ['went', -0.4]], verdict: 'head 7.10 cản việc đoán ra "Window"', note: `${ILLUSTRATIVE}. Có head như vậy thật, head 11.10 nhìn "Window" 0.54 mà kéo chữ này xuống 1.32` },
} as const;

const CaseFig = ({ which }: { which: keyof typeof CASES }) => {
  const { tone, scores, verdict, note } = CASES[which];
  const [axis, unit, top] = [640, 50, 52];
  const center = top + 80;
  return (
    <Fig h={300} label={`Nếu phần head 7.10 viết ra nhân với bảng unembedding cho "Window" ${num(scores[0][1], 1)} điểm thì ${verdict}`}>
      <T x={104} y={center - 64} size={15} weight={800} color={DEEP_BLUE}>head 7.10 viết ra</T>
      {UNKNOWN.map((t, i) => (
        <g key={top + i}>
          <rect x={64} y={center - 50 + i * 28} width={80} height={24} rx={6} fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth={1.4} strokeDasharray="4 3" />
          <T x={104} y={center - 33 + i * 28} size={15} color={DEEP_BLUE}>{t}</T>
        </g>
      ))}
      <T x={176} y={center + 12} size={24}>×</T>
      <Box x={204} y={center - 38} w={170} h={84} t="bảng unembedding" tone="violet" size={14.5} />
      <T x={404} y={center + 12} size={24}>=</T>
      <T x={axis} y={28} size={15} weight={800} color={DEEP_BLUE}>điểm thêm cho từng chữ</T>
      {scores.map(([t, v], i) => {
        const [y, lit] = [top + i * 40, i === 0];
        return (
          <g key={t}>
            <T x={500} y={y + 21} anchor="end" size={17} weight={lit ? 800 : 600} color={lit ? TONES[tone].text : undefined}>{t}</T>
            <rect x={v > 0 ? axis : axis + v * unit} y={y} width={Math.abs(v) * unit} height={30} rx={6} fill={lit ? TONES[tone].stroke : '#CBD5E1'} />
            <T x={v > 0 ? axis + v * unit + 10 : axis + 10} y={y + 21} anchor="start" size={lit ? 20 : 16} weight={lit ? 800 : 500} color={lit ? TONES[tone].text : MUTED}>{`${v > 0 ? '+' : ''}${num(v, 1)}`}</T>
          </g>
        );
      })}
      <path d={`M ${axis} ${top - 8} V ${top + 158}`} stroke="#94A3B8" strokeWidth={1.6} />
      <Box x={axis - 180} y={222} w={360} h={42} t={verdict} tone={tone} size={16} strong />
      <Note y={292}>{note}</Note>
    </Fig>
  );
};

/** Rows of the unembedding table, first three of 768 numbers, and what head 7.10 adds to each word against the mean of all words. Measured. */
const VOCAB_ROWS = [
  ['Window', ['0.017', '0.095', '0.268', '…'], 1.02],
  ['windows', ['0.071', '−0.017', '0.108', '…'], 0.95],
  ['window', ['0.058', '0.023', '0.086', '…'], 0.95],
  ['Bridge', ['−0.070', '−0.040', '0.253', '…'], 0.25],
  ['school', ['−0.061', '−0.116', '0.094', '…'], 0.11],
] as const;

/** What the head wrote sits over the table, number over number. `all` scores every row, otherwise only "Window". */
const VocabFig = ({ all }: { all?: boolean }) => {
  const [cellW, pitch, barX] = [76, 84, 652];
  const cx = (c: number) => 296 + c * pitch;
  const rowY = (r: number) => 128 + r * 38;
  const cells = (v: readonly string[], y: number, fill: string, color: string) => v.map((t, c) => (
    <g key={cx(c)}>
      <rect x={cx(c) - cellW / 2} y={y} width={cellW} height={30} rx={8} fill={fill} />
      <T x={cx(c)} y={y + 21} size={16} color={color}>{t}</T>
    </g>
  ));
  return (
    <Fig h={384} label={`768 số head 7.10 viết ra nhân với từng hàng trong bảng unembedding, mỗi chữ một hàng. ${(all ? VOCAB_ROWS : VOCAB_ROWS.slice(0, 1)).map(([t, , v]) => `${t} được thêm ${v}`).join(', ')}`}>
      <T x={238} y={29} anchor="end" size={16} weight={800} color={DEEP_BLUE}>head 7.10 viết ra</T>
      {cells(HEAD_710.out, 8, TONES.blue.fill, TONES.blue.text)}
      {[0, 1, 2].map((c) => <T key={c} x={cx(c)} y={66} size={22}>×</T>)}
      <T x={barX} y={64} anchor="start" size={15} color={MUTED}>nhân từng cặp rồi cộng lại</T>
      <rect x={140} y={82} width={464} height={270} rx={16} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.8} />
      <T x={372} y={108} size={15} color={MUTED}>bảng unembedding, mỗi chữ một hàng 768 số</T>
      <T x={barX} y={108} anchor="start" size={15} weight={800} color={DEEP_BLUE}>điểm thêm cho chữ đó</T>
      {VOCAB_ROWS.map(([t, v, gain], r) => {
        const [lit, y] = [r === 0, rowY(r)];
        return (
          <g key={t} opacity={lit || all ? 1 : 0.35}>
            {lit && <rect x={150} y={y - 5} width={444} height={40} rx={11} fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth={2.4} />}
            <T x={238} y={y + 21} anchor="end" size={16} weight={lit ? 800 : 600} color={lit ? DEEP_BLUE : undefined}>{t}</T>
            {cells(v, y, TONES.gray.fill, lit ? DEEP_BLUE : MUTED)}
            {(lit || all) && (
              <g>
                <Arrow pts={[[lit ? 598 : 608, y + 15], [barX - 6, y + 15]]} color={lit ? DEEP_BLUE : '#94A3B8'} width={2} />
                <rect x={barX} y={y + 2} width={gain * 150} height={26} rx={6} fill={lit ? DEEP_BLUE : '#CBD5E1'} />
                <T x={barX + gain * 150 + 10} y={y + 22} anchor="start" size={lit ? 20 : 16} weight={lit ? 800 : 500} color={lit ? DEEP_BLUE : MUTED}>{`+${gain.toFixed(2)}`}</T>
              </g>
            )}
          </g>
        );
      })}
      <T x={372} y={338} size={14} color={MUTED}>… còn 50 252 hàng nữa</T>
      <Note y={376}>GPT-2 chuẩn hóa vector trước khi nhân, và điểm được so với trung bình mọi chữ (bài 1.8)</Note>
    </Fig>
  );
};

/** The sum that closes lesson 1.2, now with measured numbers. The five of them leave 0.47 for the constants of the model. */
export const ShareFig = () => (
  <Fig h={MAP_H + 106} label='Điểm của "Window" ở output là 15.98. Embedding góp −0.10, 143 head khác góp 12.82, head 7.10 góp 1.02, 12 MLP góp 1.77, hằng số của mô hình góp 0.47'>
    <StreamMap shade pick only={[7]} />
    <OutputSum values={['−0.10', '+12.82', '+1.02', '+1.77', '15.98']} />
    <Note y={MAP_H + 98}>Điểm của "Window", so với trung bình mọi chữ. Còn 0.47 là các hằng số của mô hình</Note>
  </Fig>
);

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

/** Three rules that all pick the two "Window" in this prompt, so the prompt alone cannot tell them apart. */
const RULES = ['một cái họ', 'chữ đứng ngay sau "Oliver"', 'tên một đồ vật'] as const;

const KnownFig = () => {
  const [w, gap, y] = [264, 24, 176];
  const cx = (i: number) => 450 + (i - 1) * (w + gap);
  return (
    <Fig h={278} label='Head 7.10 dành 0.96 mức chú ý cho hai chữ "Window". Có thể vì nó tìm một cái họ, tìm chữ đứng ngay sau "Oliver", hoặc tìm tên một đồ vật. Cả ba quy tắc đều chọn "Window"'>
      <SentenceRow y={2} fade tones={{ ...WINDOWS, [OLIVER]: 'gray' }} />
      <path d={`M ${tokenX(3)} 42 V 56 H ${tokenX(10)} V 42 M 450 56 V 64`} fill="none" stroke={DEEP_BLUE} strokeWidth={2.4} strokeLinejoin="round" />
      <T x={450} y={86} size={17} weight={800} color={DEEP_BLUE}>head 7.10 nhìn vào đây, 0.96</T>
      <T x={450} y={136} size={16} color={MUTED}>có thể vì nó đang tìm</T>
      <path d={`M 450 146 V 158 M ${cx(0)} 170 V 158 H ${cx(2)} V 170 M 450 158 V 170`} fill="none" stroke={WIRE} strokeWidth={2} strokeLinejoin="round" />
      {RULES.map((t, i) => (
        <g key={t}>
          <Box x={cx(i) - w / 2} y={y} w={w} h={56} t={t} tone="amber" size={17} />
          <T x={cx(i)} y={y + 82} size={15} color={MUTED}>cũng ra "Window"</T>
        </g>
      ))}
    </Fig>
  );
};

export const HEAD_BOX_SLIDES = {
  'hb-zoom': slide(<>Muốn biết head 7.10 góp gì, ta mở ô vừa chọn ra và gặp bốn ma trận. Hai ma trận <B>chọn chữ để nhìn</B>, hai ma trận còn lại mang thông tin về.</>, <ZoomFig />),
  'hb-shape': slide(<>Ở lớp 7, ma trận gộp của 12 head có shape 768 × 768. Head 7.10 giữ <B>một phần 12</B>, tức 64 cột, riêng W<sub>O</sub> là 64 hàng.</>, <ShapeFig />),
  'hb-plan': slide(<>Để biết head 7.10 góp bao nhiêu, ta tính xem nó viết ra gì, rồi cho <B>riêng phần đó</B> qua unembedding và xem "Window" được thêm mấy điểm.</>, <RouteFig />),
  'hb-best': slide(<>Trường hợp tốt nhất, "Window" được <B>thêm nhiều điểm nhất</B>. Khi đó head 7.10 không chỉ nhìn vào "Window" mà còn giúp GPT-2 đoán ra chữ này.</>, <CaseFig which="best" />),
  'hb-worst': slide(<>Trường hợp xấu nhất, "Window" <B>bị trừ điểm</B>. Khi đó head 7.10 tuy nhìn vào "Window" nhưng lại làm GPT-2 khó đoán ra chữ này hơn.</>, <CaseFig which="worst" />),
  'hb-query': slide(<>Ta bắt đầu từ chữ "Oliver" đứng cuối prompt. Vector của nó nhân với W<sub>Q</sub> ra <B>query</B> gồm 64 số, cho biết chữ này đang tìm gì.</>, <QueryFig />),
  'hb-key': slide(<>Vector của từng chữ trong prompt nhân với W<sub>K</sub>. Mỗi chữ nhận một <B>key</B> gồm 64 số, để query của "Oliver" so với nó.</>, <ColumnsFig what="key" />),
  'hb-look': slide(<>Như đã tính ở bài 1.2, query nhân với key ra điểm, rồi qua softmax thành <B>mức chú ý</B>. Hai chữ "Window" nhận tổng cộng 0.96.</>, <LookFig />),
  'hb-value': slide(<>Chọn xong chữ để nhìn, head sang việc thứ hai. Vector của từng chữ nhân với W<sub>V</sub> ra <B>value</B>, là thông tin chữ đó gửi đi.</>, <ColumnsFig what="value" />),
  'hb-mix': slide(<>Mỗi value được nhân với <B>mức chú ý</B> của chữ đó, rồi tất cả cộng lại thành một vector. Chữ được nhìn nhiều thì góp nhiều.</>, <ColumnsFig what="value" mix />),
  'hb-only': slide(<>Mức chú ý của các chữ khác gần bằng 0, nên chúng hầu như không góp gì. Vector vừa trộn gần như chỉ mang <B>thông tin của "Window"</B>.</>, <ColumnsFig what="value" mix only />),
  'hb-out': slide(<>Vector vừa trộn có 64 số, chưa cộng được vào residual stream có 768 số. Phần W<sub>O</sub> của head này đổi nó <B>thành 768 số</B>.</>, <OutFig />),
  'hb-add': slide(<>Quay lại con đường của chữ "Oliver". 768 số này là <B>phần góp của head 7.10</B>, được cộng vào vector trên đường rồi đi tiếp tới output.</>, <AddFig />),
  'hb-whole': slide(<>Đọc từ trái sang phải là <B>trọn việc</B> của head 7.10. Nó chọn "Window" bằng query và key, rồi mang thông tin về bằng value và W<sub>O</sub>.</>, <WholeFig />),
  'hb-route': slide(<>Ta đã có phần head 7.10 viết ra, giờ làm bước hai. <B>Unembedding</B> ở cuối đường sẽ đổi phần này thành điểm của từng chữ.</>, <RouteFig done />),
  'hb-gain': slide(<>Trong <B>bảng unembedding</B>, mỗi chữ có một hàng 768 số. Lấy phần góp của head 7.10 nhân với hàng của "Window" thì ra điểm thêm cho "Window".</>, <VocabFig />),
  'hb-push': slide(<>Nhân tiếp với hàng của mọi chữ khác. "Window" được <B>thêm nhiều nhất</B>, đúng là trường hợp tốt nhất, vậy head 7.10 có giúp đoán ra "Window".</>, <VocabFig all />),
  'hb-share': slide(<>Quay lại phép cộng ở cuối bài 1.2. Riêng head 7.10 <B>góp 1.02</B> trong 15.98 điểm của "Window", gấp khoảng 10 lần trung bình một head.</>, <ShareFig />),
  'hb-wrong': slide(<>Ở bài 1.1 có prompt làm GPT-2 đoán nhầm "Bridge". Cũng ở prompt đó, head 7.10 <B>vẫn nhìn đúng "Window"</B>, điều mà output không cho ta biết.</>, <WrongFig />),
  'hb-known': slide(<>Ta đã biết head 7.10 nhìn vào đâu và góp bao nhiêu. Nhưng nó <B>chọn theo quy tắc nào</B> thì chưa, vì ba quy tắc dưới đây đều ra "Window".</>, <KnownFig />),
  'hb-sources': slide(<>Các số trong bài được đo ở head 7.10 của <B>GPT-2 small</B>. Cách chia head thành hai việc lấy từ các nguồn sau.</>, <Sources items={[
    ['Vaswani và cộng sự, 2017', 'Attention Is All You Need'],
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits. Nguồn của cách tách "nhìn vào đâu" và "mang gì về"'],
    ['Radford và cộng sự, 2019', 'Language Models are Unsupervised Multitask Learners, bài giới thiệu GPT-2'],
  ]} />),
};
