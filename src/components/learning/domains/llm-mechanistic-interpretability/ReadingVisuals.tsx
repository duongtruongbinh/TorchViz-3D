// Chapter 1, the way in and the way out: how a sentence becomes vectors (1.2) and how the last vector becomes an answer (1.7).
// Numbers without the note "chỉ để minh họa" were measured on GPT-2 small with the running sentence.
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Down, Fig, MUTED, slide, Sources, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { GptMap } from './GptMap';
import { HEAD_710, HEAD_WORDS } from './HeadBox';
import { ILLUSTRATIVE, Known, Note, num, SentenceRow, TableNote, tokenX } from './shared';
import { headY, LayerZoomFig, layerX, MAP_H, OutputSum, STREAM_Y, StreamMap } from './StreamMap';

// ── 1.2 GPT-2 đọc một câu như thế nào ──

/** The word this lesson follows, and the two words it needs. Places in the prompt. */
const LAST = 15;
const WINDOWS = { 3: 'green', 10: 'green' } as const;

type RowTones = Readonly<Record<number, ToneName>>;
/** The prompt on top, with its last "Oliver" lit and led down to `to`, the point of the figure where that word starts. */
const PromptLine = ({ to, tones, fade = true }: { to: readonly [number, number]; tones?: RowTones; fade?: boolean }) => (
  <g>
    <SentenceRow y={2} tones={{ ...tones, [LAST]: 'gray' }} fade={fade} />
    <Arrow pts={[[tokenX(LAST), 38], [tokenX(LAST), 46], [to[0], 46], to]} width={2} />
  </g>
);

/** The shared map under the prompt. `dy` moves the map, whose upper part stays empty while the layers are closed. */
const PathFig = ({ h, dy, label, tones, fade, map, children }: { h: number; dy: number; label: string; tones?: RowTones; fade?: boolean; map: React.ComponentProps<typeof StreamMap>; children?: React.ReactNode }) => (
  <Fig h={h} label={label}>
    <PromptLine to={[24, dy + STREAM_Y - 23]} tones={tones} fade={fade} />
    <g transform={`translate(0 ${dy})`}><StreamMap {...map} />{children}</g>
  </Fig>
);

const TOKEN_IDS = ['3 666', '1 545', '15 416', '26 580', '1 816', '284', '1 524', '13', '3 244', '15 416', '26 580', '1 816', '1 363', '13', '6 288', '15 416'] as const;

const TokensFig = () => (
  <Fig h={156} label="Prompt được cắt thành 16 token, mỗi token có một số thứ tự trong từ điển. Dấu chấm cũng là một token, và ba chữ Oliver có cùng số 15 416">
    <T x={450} y={20} size={17}>My friend Oliver Window went to school. Then Oliver Window went home. Today Oliver</T>
    <Down x={450} y1={32} y2={54} width={2.4} />
    <SentenceRow y={60} tones={{ [LAST]: 'gray' }} />
    {TOKEN_IDS.map((id, i) => (
      <g key={i}>
        <Down x={tokenX(i)} y1={97} y2={117} width={1.6} />
        <T x={tokenX(i)} y={136} size={13} weight={700} color={DEEP_BLUE}>{id}</T>
      </g>
    ))}
  </Fig>
);

/** One row of a big table is picked out. `rows` are the visible row names, `hot` the picked one. */
const Lookup = ({ x, title, rows, hot }: { x: number; title: string; rows: readonly string[]; hot: number }) => (
  <g>
    <T x={x + 150} y={20} size={15.5}>{title}</T>
    {rows.map((t, i) => (
      <g key={i}>
        <T x={x - 10} y={57 + i * 34} size={14.5} anchor="end" weight={i === hot ? 800 : 500} color={i === hot ? DEEP_BLUE : MUTED}>{t}</T>
        <rect x={x} y={38 + i * 34} width={300} height={28} rx={6} fill={i === hot ? TONES.blue.fill : TONES.gray.fill} stroke={i === hot ? DEEP_BLUE : 'none'} strokeWidth={2} />
      </g>
    ))}
    <T x={x + 150} y={62 + rows.length * 34} size={14} weight={500} color={MUTED}>768 cột</T>
  </g>
);

const EmbedFig = () => (
  <Fig h={318} label="Chữ Oliver cuối prompt có số thứ tự 15 416, nên lấy hàng 15 416 của bảng embedding. Hàng đó là vector 768 số">
    <SentenceRow y={2} tones={{ [LAST]: 'gray' }} fade />
    <Down x={tokenX(LAST)} y1={39} y2={55} width={2} />
    <Box x={tokenX(LAST) - 34} y={58} w={68} h={30} rx={9} t={TOKEN_IDS[LAST]} tone="blue" />
    <Arrow pts={[[tokenX(LAST) - 37, 73], [20, 73], [20, 200], [42, 200]]} color={DEEP_BLUE} width={2.4} />
    <g transform="translate(0 80)">
      <Lookup x={142} title="Bảng embedding, 50 257 hàng" rows={['hàng 0', '…', `hàng ${TOKEN_IDS[LAST]}`, '…', 'hàng 50 256']} hot={2} />
      <Arrow pts={[[450, 120], [514, 120]]} color={DEEP_BLUE} width={3} />
      <Vec x={524} y={99} v={['−0.051', '−0.092', '0.237', '…']} tone="blue" pitch={78} />
      <T x={684} y={86} size={15.5}>vector của "Oliver"</T>
      <T x={684} y={164} size={14} weight={500} color={MUTED}>768 số</T>
    </g>
  </Fig>
);

/** Same word at three places. First two of the 768 numbers. */
const POSITIONS = [[2, ['0.004', '−0.085'], ['−0.047', '−0.177']], [9, ['0.005', '0.002'], ['−0.046', '−0.090']], [LAST, ['0.002', '0.020'], ['−0.049', '−0.072']]] as const;

const PositionFig = () => (
  <Fig h={292} label="Ba chữ Oliver ở vị trí 2, 9 và 15 có cùng một vector. Cộng thêm ba vector vị trí khác nhau thì ra ba vector khác nhau">
    <SentenceRow y={2} tones={{ 2: 'gray', 9: 'gray', [LAST]: 'gray' }} fade />
    {POSITIONS.map(([p]) => <T key={p} x={tokenX(p)} y={55} size={14} weight={700} color={DEEP_BLUE}>{`vị trí ${p}`}</T>)}
    {([[252, 'vector của "Oliver"'], [498, 'vector của vị trí'], [752, 'vector sau khi cộng']] as const).map(([x, t]) => <T key={t} x={x} y={98} size={15.5}>{t}</T>)}
    {POSITIONS.map(([p, pos, sum], i) => {
      const y = 112 + i * 60;
      return (
        <g key={p}>
          <T x={122} y={y + 26} size={15.5} anchor="end" weight={700} color={DEEP_BLUE}>{`vị trí ${p}`}</T>
          <Vec x={140} y={y} v={['−0.051', '−0.092', '…']} pitch={72} />
          <T x={375} y={y + 27} size={22}>+</T>
          <Vec x={388} y={y} v={[...pos, '…']} pitch={72} />
          <T x={625} y={y + 27} size={22}>=</T>
          <Vec x={640} y={y} v={[...sum, '…']} pitch={72} tone="blue" />
        </g>
      );
    })}
  </Fig>
);

// Three of the sixteen words, drawn where `GptMap` puts them, so that the pages after the map only change what is on the streams
const LANE_WORDS = { 9: 'gray', 10: 'gray', [LAST]: 'gray' } as const;
const LANES = [['Oliver', 92], ['Window', 152], ['Oliver', 212]] as const;
/** Where the information crosses from the stream of "Window" to the one of the last "Oliver". */
const CROSS_X = 354;

const LanesFig = ({ label, lit = [0, 1, 2], back, children }: { label: string; lit?: readonly number[]; /** Drawn under the streams. */ back?: React.ReactNode; children?: React.ReactNode }) => (
  <Fig h={250} label={label}>
    <rect x={104} y={64} width={84} height={176} rx={13} fill={TONES.pink.fill} stroke={TONES.pink.stroke} strokeWidth={1.8} />
    <T x={146} y={54} size={14} weight={800} color={TONES.pink.text}>Embedding</T>
    {back}
    {LANES.map(([t, y], i) => (
      <g key={y} opacity={lit.includes(i) ? 1 : 0.3}>
        <Box x={4} y={y - 18} w={76} h={36} t={t} />
        <Arrow pts={[[83, y], [820, y]]} width={3.4} />
        {i === 2 && <Box x={822} y={y - 18} w={74} h={36} t="Window" size={14} />}
      </g>
    ))}
    {children}
  </Fig>
);

const OtherWordFig = () => (
  <LanesFig lit={[1, 2]} label='Trên đường của chữ Oliver cuối, vector chỉ nói về "Oliver". Thông tin "Window" nằm ở đường khác, phải chuyển sang thì mới đoán được'>
    {([[152, 'Window', 'green'], [212, 'Oliver', 'gray']] as const).map(([y, t, tone]) => <Box key={t} x={204} y={y - 18} w={128} h={36} rx={10} t={`nói về "${t}"`} tone={tone} size={13} />)}
    <Arrow pts={[[CROSS_X, 156], [CROSS_X, 206]]} color={TONES.green.stroke} width={4} dash="7 5" />
    <T x={CROSS_X + 16} y={188} anchor="start" size={15} weight={800} color={TONES.green.text}>phải chuyển sang</T>
  </LanesFig>
);

const CrossingFig = () => (
  <LanesFig label="Khối Attention phủ cả ba đường và mang thông tin từ đường của Window sang đường của Oliver cuối. Mỗi đường có MLP riêng" back={(
    <g>
      <rect x={CROSS_X - 80} y={64} width={160} height={176} rx={13} fill={TONES.green.fill} stroke={TONES.green.stroke} strokeWidth={1.8} />
      <T x={CROSS_X} y={54} size={16} weight={800} color={TONES.green.text}>Attention</T>
      <g opacity={0.35}>
        <T x={600} y={54} size={16} weight={800} color={TONES.orange.text}>MLP</T>
        {LANES.map(([, y]) => <rect key={y} x={520} y={y - 24} width={160} height={48} rx={11} fill={TONES.orange.fill} stroke={TONES.orange.stroke} strokeWidth={1.8} />)}
      </g>
    </g>
  )}>
    <Arrow pts={[[CROSS_X, 153], [CROSS_X, 209]]} color={TONES.green.text} width={5} />
  </LanesFig>
);

/** The prompt above a figure of three streams: which words the streams belong to. */
const OverLanes = ({ children }: { children: React.ReactNode }) => (
  <div>
    <Fig h={50} label="Prompt, với ba chữ được vẽ ở hình dưới sáng lên"><SentenceRow y={2} tones={LANE_WORDS} fade /></Fig>
    {children}
  </div>
);

/** How far the map moves down on the pages that open it. */
const OPEN_DY = 62;
const PICK = { x: layerX(7), y: headY(10) } as const;

/** Query of the last "Oliver" times key of each of the 16 words in head 7.10, divided by 8. Measured. */
const PICK_SCORES = [2.55, -0.68, -1.49, 4.14, -2.49, -4.13, -2.88, -1.69, -1.49, -2.83, 5.74, -1.28, -2.2, -2.46, -2.36, -2.39] as const;

/** One score of head 7.10, from the numbers of the query and of one key. */
const OneScoreFig = () => {
  const { key } = HEAD_WORDS[10];
  const { query } = HEAD_710;
  const x = tokenX(10) - 144;
  const right = tokenX(LAST);
  const value = (t: string) => Number(t.replace('−', '-'));
  const products = key.map((k, i) => num(value(k) * value(query[i]), 2));
  return (
    <Fig h={358} label='Key của chữ "Window" nhân từng cặp với query của chữ "Oliver" cuối, cộng 64 tích lại rồi chia cho 8, ra điểm 5.74'>
      <SentenceRow y={2} tones={{ 10: 'green', [LAST]: 'gray' }} fade />
      <Down x={tokenX(10)} y1={38} y2={67} color={TONES.green.stroke} />
      <Arrow pts={[[right, 38], [right, 164], [x + 296, 164]]} width={2} />
      {([['key của "Window"', 'chữ này có gì', 87, TONES.pink.text], ['query của "Oliver"', 'chữ này đang tìm gì', 159, TONES.amber.text]] as const).map(([t, sub, y, color]) => (
        <g key={t}>
          <T x={x - 18} y={y} anchor="end" size={16} weight={800} color={color}>{t}</T>
          <T x={x - 18} y={y + 19} anchor="end" size={13.5} color={MUTED}>{sub}</T>
        </g>
      ))}
      <Vec x={x} y={70} v={[...key, '…']} pitch={72} tone="pink" />
      <T x={tokenX(10)} y={134} size={24}>×</T>
      <Vec x={x} y={146} v={query} pitch={72} tone="amber" />
      <T x={tokenX(10)} y={210} size={24}>=</T>
      <T x={x - 18} y={246} anchor="end" size={15} color={MUTED}>nhân từng cặp số</T>
      <Vec x={x} y={222} v={[...products, '…']} pitch={72} tone="gray" />
      <Down x={tokenX(10)} y1={264} y2={304} />
      <T x={tokenX(10) + 16} y={288} anchor="start" size={15} color={MUTED}>cộng 64 số, chia cho 8</T>
      <T x={tokenX(10)} y={336} size={28} weight={800} color={DEEP_BLUE}>5.74</T>
      <T x={x - 18} y={333} anchor="end" size={16} weight={800} color={DEEP_BLUE}>điểm chú ý</T>
    </Fig>
  );
};

/** The score of every word, over the place of that word in the prompt. */
const AllScoresFig = () => {
  const base = 164;
  return (
    <Fig h={256} label='Điểm chú ý của 16 chữ. Hai chữ "Window" được 4.14 và 5.74, "My" được 2.55, mọi chữ khác đều dưới 0'>
      <SentenceRow y={2} tones={{ ...WINDOWS, [LAST]: 'gray' }} fade />
      <path d={`M ${tokenX(0) - 20} ${base} H ${tokenX(LAST) + 34}`} stroke="#94A3B8" strokeWidth={1.6} />
      {PICK_SCORES.map((v, i) => {
        const lit = i in WINDOWS;
        const h = Math.abs(v) * 15;
        return (
          <g key={tokenX(i)}>
            <rect x={tokenX(i) - 14} y={v > 0 ? base - h : base} width={28} height={h} rx={4} fill={lit ? TONES.green.stroke : '#CBD5E1'} />
            <T x={tokenX(i)} y={v > 0 ? base - h - 8 : base + h + 17} size={lit ? 18 : 13} weight={lit ? 800 : 500} color={lit ? TONES.green.text : MUTED}>{num(v, v > 0 ? 2 : 1)}</T>
          </g>
        );
      })}
    </Fig>
  );
};

/** Softmax of those scores. The 13 words below 0 share one column. */
const SoftmaxFig = () => {
  const cols = [
    { x: 322, t: 'My', tone: 'gray', v: ['2.55', '12.8', '0.03'] },
    { x: 462, t: 'Window', sub: 'lần 1', tone: 'green', v: ['4.14', '62.8', '0.16'] },
    { x: 602, t: 'Window', sub: 'lần 2', tone: 'green', v: ['5.74', '311.1', '0.80'] },
    { x: 756, t: '13 chữ còn lại', tone: 'gray', v: ['đều dưới 0', 'tổng 2.0', 'tổng 0.01'] },
  ] as const;
  const rows = [['điểm chú ý', 134], ['e mũ điểm', 194], ['mức chú ý', 254]] as const;
  return (
    <Fig h={280} label='Softmax. e mũ điểm của "My" là 12.8, của hai chữ "Window" là 62.8 và 311.1, của 13 chữ còn lại cộng lại là 2.0. Chia cho tổng 388.7 được 0.03, 0.16, 0.80 và 0.01'>
      <SentenceRow y={2} tones={{ ...WINDOWS, 0: 'gray' }} fade />
      {rows.map(([t, y], r) => <T key={t} x={236} y={y} anchor="end" size={16} weight={r === 2 ? 800 : 500} color={r === 2 ? DEEP_BLUE : MUTED}>{t}</T>)}
      <T x={236} y={273} anchor="end" size={13.5} color={MUTED}>chia cho tổng 388.7</T>
      {cols.map((c) => (
        <g key={c.x}>
          <Box x={c.x - 60} y={58} w={120} h={44} t={c.t} sub={'sub' in c ? c.sub : undefined} size={15} tone={c.tone} />
          {c.v.map((v, r) => (
            <g key={v}>
              {r > 0 && <Down x={c.x} y1={rows[r - 1][1] + 10} y2={rows[r][1] - 22} />}
              {r === 2 && <rect x={c.x - 48} y={rows[r][1] - 21} width={96} height={30} rx={8} fill={c.tone === 'green' ? TONES.green.fill : TONES.gray.fill} />}
              <T x={c.x} y={rows[r][1]} size={r === 2 ? 19 : 17} weight={c.tone === 'green' ? 800 : 500} color={c.tone === 'green' ? TONES.green.text : MUTED}>{v}</T>
            </g>
          ))}
        </g>
      ))}
    </Fig>
  );
};

/** Attention head 7.10 gives each word of the prompt, read from the last "Oliver". Measured. Words left out get 0.001 or less. */
const PICK_LOOKS: Readonly<Record<number, number>> = { 0: 0.03, 3: 0.16, 10: 0.8 };

/** One head's attention over the prompt, and the sum that shades its cell on the next page. */
const MeasureFig = () => {
  const base = 206;
  const [first, second] = [tokenX(3), tokenX(10)];
  const mid = (first + second) / 2;
  return (
    <Fig h={326} label='Mức chú ý head 10 của lớp 7 dành cho từng chữ. "Window" đầu nhận 0.16, "Window" sau nhận 0.80, "My" nhận 0.03, các chữ khác gần bằng 0. Hai chữ "Window" cộng lại được 0.96'>
      <SentenceRow y={2} tones={{ ...WINDOWS, [LAST]: 'gray' }} fade />
      <path d={`M ${tokenX(0) - 20} ${base} H ${tokenX(LAST) + 34}`} stroke="#CBD5E1" strokeWidth={1.6} />
      {Array.from({ length: LAST + 1 }, (_, i) => {
        const v = PICK_LOOKS[i] ?? 0;
        const lit = i in WINDOWS;
        const h = Math.max(v * 150, 2);
        return (
          <g key={tokenX(i)}>
            <rect x={tokenX(i) - 14} y={base - h} width={28} height={h} rx={Math.min(4, h / 2)} fill={lit ? TONES.green.stroke : '#94A3B8'} />
            {v > 0 && <T x={tokenX(i)} y={base - h - 8} size={lit ? 18 : 14} weight={lit ? 800 : 500} color={lit ? TONES.green.text : MUTED}>{v.toFixed(2)}</T>}
          </g>
        );
      })}
      <T x={(tokenX(11) + tokenX(LAST)) / 2} y={base - 14} size={14} color={MUTED}>các chữ khác gần bằng 0</T>
      <path d={`M ${first} ${base + 8} V ${base + 26} H ${second} V ${base + 8}`} fill="none" stroke={TONES.green.stroke} strokeWidth={2.4} />
      <Down x={mid} y1={base + 26} y2={base + 46} color={TONES.green.stroke} />
      <T x={mid} y={base + 74} size={23} weight={800} color={DEEP_BLUE}>0.16 + 0.80 = 0.96</T>
      <T x={mid} y={base + 102} size={15} color={MUTED}>head này nhìn vào "Window"</T>
    </Fig>
  );
};

const PickFig = () => (
  <PathFig h={OPEN_DY + MAP_H} dy={OPEN_DY} map={{ shade: true, pick: true }} tones={WINDOWS} label='144 head tô theo mức nhìn vào hai chữ "Window". Đậm nhất là head 10 của lớp 7, với mức chú ý 0.96'>
    <path d={`M ${PICK.x + 31} ${PICK.y + 5} H ${PICK.x + 41} V 11`} fill="none" stroke={DEEP_BLUE} strokeWidth={1.8} />
    <T x={PICK.x + 41} y={5} size={15} weight={800} color={DEEP_BLUE}>head 7.10 dành 0.96 cho "Window"</T>
    <T x={176} y={24} anchor="end" size={13} color={MUTED}>nhìn vào "Window"</T>
    <T x={88} y={45} anchor="end" size={13} color={MUTED}>ít</T>
    {[0, 0.33, 0.67, 1].map((v, i) => <rect key={v} x={94 + i * 10} y={35} width={10} height={12} fill={TONES.green.text} opacity={0.08 + v * 0.92} />)}
    <T x={140} y={45} anchor="start" size={13} color={MUTED}>nhiều</T>
  </PathFig>
);

/** The output as a sum, with the part of head 7.10 still unknown. Lesson 1.3 fills it in. */
const ContributeFig = () => (
  <PathFig h={OPEN_DY + MAP_H + 80} dy={OPEN_DY} map={{ shade: true, pick: true, only: [7] }} label="Output bằng embedding cộng 143 head khác, cộng head 7.10, cộng 12 MLP. Phần của head 7.10 còn là dấu hỏi">
    <OutputSum />
  </PathFig>
);

const READING_SLIDES = {
  'rd-path': slide(<>Bài này đi theo chữ "Oliver" đứng cuối prompt, từ input tới output. Hình dưới là cả con đường, mỗi trang sau sẽ <B>mở thêm một chặng</B>.</>, <PathFig h={178} dy={-98} map={{ mode: 'path' }} label="Chữ Oliver cuối prompt qua embedding, rồi 12 lớp còn đóng, tới output" />),
  'rd-tokens': slide(<>GPT-2 cắt câu thành các đơn vị gọi là <B>token</B>, rồi thay mỗi token bằng số thứ tự của nó trong từ điển. Trong prompt này, mỗi chữ là một token, dấu chấm cũng vậy.</>, <TokensFig />),
  'rd-embed': slide(<>Số thứ tự cho biết phải lấy <B>hàng nào</B> trong bảng embedding. Hàng đó có 768 số, và đó là vector đầu tiên của chữ "Oliver".</>, <EmbedFig />),
  'rd-position': slide(<>Prompt có ba chữ "Oliver", lấy cùng một hàng nên ra cùng một vector. GPT-2 cộng thêm <B>vector vị trí</B> để ba chữ này khác nhau.</>, <PositionFig />),
  'rd-stream': slide(<>Từ đây, vector chạy một mạch qua 12 lớp tới output, và mỗi lớp cộng thêm một phần vào nó. Con đường này gọi là <B>residual stream</B>.</>, (
    <PathFig h={214} dy={-34} map={{ mode: 'layers', lit: true }} label="Đường residual stream của chữ Oliver cuối chạy từ input tới output, 12 lớp đọc nó rồi cộng thêm vào">
      <T x={510} y={STREAM_Y + 32} size={16} weight={800} color={DEEP_BLUE}>residual stream</T>
    </PathFig>
  )),
  'rd-blocks': slide(<>Mở một lớp ra, ta gặp hai khối, Attention trước rồi tới MLP. Khối nào cũng <B>đọc vector trên đường rồi cộng</B> phần của mình vào.</>, <LayerZoomFig />),
  'rd-map': slide(<>Không chỉ chữ cuối, chữ nào cũng có <B>một residual stream riêng</B> qua đủ 12 lớp. Cuối đường nào, GPT-2 cũng đoán chữ kế tiếp.</>, <OverLanes><GptMap end="đoán chữ" /></OverLanes>),
  'rd-other-word': slide(<>Lúc đầu, vector của chữ "Oliver" cuối chỉ nói về chính nó. Muốn đoán "Window", nó phải <B>nhận thông tin từ đường của chữ khác</B>.</>, <OverLanes><OtherWordFig /></OverLanes>),
  'rd-lanes': slide(<>Trong hai khối, chỉ <B>Attention</B> mang được thông tin từ đường này sang đường khác. MLP tính tiếp trên vector của riêng từng chữ.</>, <OverLanes><CrossingFig /></OverLanes>),
  'rd-first-step': slide(<>Vậy ta đã tìm được <B>bộ phận đầu tiên</B> giúp GPT-2 đoán "Window". Đó là Attention, nơi thông tin được chuyển từ chữ "Window" sang chữ "Oliver" cuối.</>, null),
  'rd-heads': slide(<>Xếp 12 head của một lớp chồng lên nhau thành <B>một cột</B>. Cả 12 cùng đọc residual stream, rồi 12 kết quả được cộng trở lại.</>, <LayerZoomFig heads />),
  'rd-144': slide(<>Lặp lại cột đó cho 12 lớp, ta có cả con đường của chữ "Oliver" với <B>144 attention head</B>. Mỗi head tự chọn nhìn lại chữ nào trong prompt.</>, <PathFig h={OPEN_DY + MAP_H} dy={OPEN_DY} map={{}} fade={false} label="Con đường của chữ Oliver cuối với 12 lớp đã mở, mỗi lớp 12 head và một MLP" />),
  'rd-score-one': slide(<>Lấy thử head 10 của lớp 7. Nó nhân query của chữ "Oliver" với key của chữ "Window", ra <B>điểm chú ý</B> cho biết hai chữ hợp nhau tới đâu.</>, <OneScoreFig />),
  'rd-score-all': slide(<>Query của "Oliver" lần lượt nhân với key của cả 16 chữ, nên mỗi chữ có một điểm. Hai chữ "Window" có <B>điểm cao nhất</B>.</>, <AllScoresFig />),
  'rd-softmax': slide(<>Softmax lấy e mũ điểm để số nào cũng dương, rồi chia cho tổng. Ta được <B>mức chú ý</B>, cả prompt cộng lại bằng 1.</>, <SoftmaxFig />),
  'rd-measure': slide(<>Cộng mức chú ý của hai chữ "Window", ta biết head này <B>nhìn vào "Window"</B> bao nhiêu. GPT-2 tự tính các số này mỗi lần chạy, ta chỉ ghi lại.</>, <MeasureFig />),
  'rd-pick': slide(<>Cộng như vậy cho cả 144 head, tổng càng lớn thì ô càng đậm. Đậm nhất là head 10 của lớp 7, gọi tắt là <B>head 7.10</B>, cả lớp và head đều đếm từ 0.</>, <PickFig />),
  'rd-inside': slide(<>Output là tổng của embedding, mọi head và mọi MLP. Head 7.10 nhìn vào "Window", nhưng nó <B>góp bao nhiêu</B> vào tổng đó thì chưa biết.</>, <ContributeFig />),
  'rd-sources': slide(<>Các số ở câu "Oliver Window" được đo trên GPT-2 small. Cấu tạo của mô hình lấy từ các nguồn sau.</>, <Sources items={[
    ['Radford và cộng sự, 2019', 'Language Models are Unsupervised Multitask Learners, bài giới thiệu GPT-2'],
    ['Vaswani và cộng sự, 2017', 'Attention Is All You Need, bài giới thiệu Transformer'],
  ]} />),
};

// ── 1.8 Từ vector ra câu trả lời ──

const UnembedFig = () => (
  <Fig h={272} label="Unembedding là bảng 50 257 hàng, 768 cột. Mỗi token trong từ điển có một hàng">
    <Lookup x={176} title="Bảng unembedding" rows={['is', '…', 'Window', '…', 'banana']} hot={2} />
    <Arrow pts={[[484, 120], [548, 120]]} color={DEEP_BLUE} width={3} />
    <Vec x={556} y={99} v={['0.02', '0.09', '0.27', '…']} tone="blue" pitch={66} />
    <T x={692} y={86} size={15.5}>hướng của "Window"</T>
    <T x={692} y={164} size={14} weight={500} color={MUTED}>768 số</T>
    <Note y={264}>GPT-2 dùng lại chính bảng embedding ở bài 1.2</Note>
  </Fig>
);

/** One dot product written out: vector, row of a token, products, sum. */
const DotRow = ({ y, name, row, sum, total, hot }: { y: number; name: string; row: readonly number[]; sum: string; total: string; hot?: boolean }) => (
  <g>
    <T x={150} y={y + 27} size={16} anchor="end">{name}</T>
    <Vec x={166} y={y} v={row.map((v) => num(v))} pitch={62} />
    <T x={402} y={y + 27} size={16} anchor="start" color={MUTED}>{sum}</T>
    <Box x={720} y={y - 1} w={96} h={44} t={total} tone={hot ? 'blue' : 'gray'} size={19} />
  </g>
);

export const LogitDotFig = () => (
  <Fig h={284} label="Vector cuối (1, 2, 1) nhân vô hướng với hàng của Window ra 5, của is ra 2, của banana ra trừ 2">
    <T x={150} y={51} size={16} anchor="end">vector cuối</T>
    <Vec x={166} y={24} v={['1', '2', '1']} pitch={62} />
    <path d="M 60 84 H 840" stroke="#E2E8F0" strokeWidth={2} />
    <T x={263} y={110} size={14.5} weight={500} color={MUTED}>hàng của token</T>
    <T x={768} y={110} size={14.5} weight={500} color={MUTED}>logit</T>
    <DotRow y={122} name="Window" row={[0, 2, 1]} sum="1×0 + 2×2 + 1×1 =" total="5" hot />
    <DotRow y={172} name="is" row={[1, 0, 1]} sum="1×1 + 2×0 + 1×1 =" total="2" />
    <DotRow y={222} name="banana" row={[0, -1, 0]} sum="1×0 + 2×(−1) + 1×0 =" total="−2" />
    <Note y={280}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const SumFig = () => (
  <Fig h={196} label="Vector cuối bằng 1 phần từ embedding, 12 phần từ attention và 12 phần từ MLP">
    <Box x={14} y={66} w={150} h={56} t="Vector cuối" tone="blue" size={17} />
    <T x={184} y={101} size={24}>=</T>
    <Box x={204} y={66} w={124} h={56} t="Embedding" tone="pink" size={15.5} />
    <T x={346} y={101} size={24}>+</T>
    {([[366, 'Attention', 'green'], [636, 'MLP', 'orange']] as const).map(([x, t, tone]) => (
      <g key={t}>
        {Array.from({ length: 12 }).map((_, i) => <Box key={i} x={x + (i % 6) * 41} y={54 + Math.floor(i / 6) * 42} w={37} h={38} rx={9} t={i} tone={tone} size={15} />)}
        <T x={x + 122} y={38} size={16} weight={800} color={TONES[tone].text}>{`${t} của 12 lớp`}</T>
      </g>
    ))}
    <T x={623} y={101} size={24}>+</T>
    <Note y={182}>1 + 12 + 12 = 25 phần, mỗi phần 768 số</Note>
  </Fig>
);

const SplitFig = () => (
  <Fig h={300} label="Ba phần cộng lại thành vector (1, 2, 1). Từng phần nhân với hàng của Window ra 0, 2 và 3, cộng lại bằng 5 như khi nhân cả vector">
    <T x={320} y={18} size={14.5} weight={500} color={MUTED}>phần ghi vào</T>
    <T x={768} y={18} size={14.5} weight={500} color={MUTED}>đóng góp vào logit</T>
    {([['Embedding', ['1', '0', '0'], '1×0 + 0×2 + 0×1 =', '0', 'pink'], ['Attention', ['0', '1', '0'], '0×0 + 1×2 + 0×1 =', '2', 'green'], ['MLP', ['0', '1', '1'], '0×0 + 1×2 + 1×1 =', '3', 'orange']] as const).map(([t, v, sum, out, tone], i) => (
      <g key={t}>
        <T x={204} y={57 + i * 54} size={16} anchor="end" color={TONES[tone].text}>{t}</T>
        <Vec x={224} y={30 + i * 54} v={v} tone={tone} pitch={62} />
        <T x={456} y={57 + i * 54} size={16} anchor="start" color={MUTED}>{sum}</T>
        <Box x={720} y={29 + i * 54} w={96} h={44} t={out} tone={tone} size={19} />
      </g>
    ))}
    <path d="M 80 200 H 840" stroke="#94A3B8" strokeWidth={2} />
    <T x={204} y={239} size={16} anchor="end">Tổng</T>
    <Vec x={224} y={212} v={['1', '2', '1']} pitch={62} />
    <Box x={720} y={211} w={96} h={44} t="5" tone="blue" size={19} />
    <Note y={290}>{ILLUSTRATIVE}, bỏ qua Layer Norm</Note>
  </Fig>
);

const LayerNormFig = () => (
  <Fig h={226} label="Vector (1, 1, 5, 5) có trung bình 3 và độ lệch chuẩn 2. Trừ 3 ra (trừ 2, trừ 2, 2, 2), chia 2 ra (trừ 1, trừ 1, 1, 1)">
    {([[20, ['1', '1', '5', '5'], 'gray', 'vector vào'], [330, ['−2', '−2', '2', '2'], 'gray', 'sau khi trừ'], [640, ['−1', '−1', '1', '1'], 'blue', 'sau khi chia']] as const).map(([x, v, tone, t]) => (
      <g key={x}>
        <Vec x={x} y={70} v={v} tone={tone} pitch={58} />
        <T x={x + 120} y={138} size={15} color={tone === 'blue' ? DEEP_BLUE : DARK_INK}>{t}</T>
      </g>
    ))}
    <Arrow pts={[[266, 91], [324, 91]]} width={2.6} />
    <Arrow pts={[[576, 91], [634, 91]]} width={2.6} />
    <T x={295} y={34} size={15}>trừ trung bình</T>
    <T x={295} y={54} size={17}>3</T>
    <T x={605} y={34} size={15}>chia độ lệch chuẩn</T>
    <T x={605} y={54} size={17}>2</T>
    <Note y={184}>Độ lệch chuẩn bằng 2, vì số nào cũng cách 3 đúng 2 đơn vị</Note>
    <Note y={210}>{`${ILLUSTRATIVE}. GPT-2 còn nhân và cộng thêm vài số đã học, và làm bước này trước mỗi khối`}</Note>
  </Fig>
);

const DivideFig = () => (
  <Fig h={216} label="Sáu cộng bốn rồi chia hai bằng năm. Chia hai từng số rồi cộng, ba cộng hai, cũng bằng năm">
    {([[20, 'Cộng rồi mới chia', '(6 + 4) / 2', '10 / 2', '5'], [96, 'Chia từng phần rồi cộng', '6/2 + 4/2', '3 + 2', '5']] as const).map(([y, t, a, b, c]) => (
      <g key={t}>
        <T x={330} y={y + 33} size={17} anchor="end">{t}</T>
        <T x={450} y={y + 33} size={20}>{a}</T>
        <T x={560} y={y + 33} size={20}>=</T>
        <T x={640} y={y + 33} size={20}>{b}</T>
        <T x={716} y={y + 33} size={20}>=</T>
        <Box x={740} y={y + 4} w={74} h={44} t={c} tone="blue" size={20} />
      </g>
    ))}
    <Note y={180}>Ở câu "Oliver Window", số chia đo được là 16.79</Note>
  </Fig>
);

const RelativeFig = () => {
  const px = (v: number) => 90 + ((v + 48) / 20) * 720;
  return (
    <Fig h={240} label="Trên trục logit, trung bình của cả từ điển là trừ 45.65, banana trừ 44.36, was trừ 31.66, is trừ 31.48, Window trừ 29.67. Window cao hơn trung bình 15.98">
      <Arrow pts={[[70, 130], [840, 130]]} width={2} />
      {[-45, -40, -35, -30].map((v) => <T key={v} x={px(v)} y={196} size={14} weight={500} color={MUTED}>{num(v)}</T>)}
      {[-45, -40, -35, -30].map((v) => <path key={v} d={`M ${px(v)} 174 v 8`} stroke="#94A3B8" strokeWidth={1.4} />)}
      <path d={`M ${px(-48)} 174 H ${px(-28)}`} stroke="#CBD5E1" strokeWidth={1.4} />
      {([['banana', -44.36, 156, '#64748B'], ['is', -31.48, 156, '#64748B'], ['Window', -29.67, 156, DEEP_BLUE]] as const).map(([t, v, y, c]) => (
        <g key={t}>
          <circle cx={px(v)} cy={130} r={7} fill={c} />
          <T x={px(v) + (t === 'banana' ? 14 : 0)} y={y} size={15} weight={t === 'Window' ? 800 : 500} color={t === 'Window' ? DEEP_BLUE : DARK_INK}>{t}</T>
        </g>
      ))}
      <path d={`M ${px(-45.65)} 60 V 140`} stroke="#64748B" strokeWidth={2} strokeDasharray="5 4" />
      <T x={px(-45.65)} y={48} size={15} anchor="middle">trung bình −45.65</T>
      <Arrow pts={[[px(-45.65) + 4, 88], [px(-29.67) - 2, 88]]} color={DEEP_BLUE} width={3} />
      <path d={`M ${px(-29.67)} 72 V 120`} stroke={DEEP_BLUE} strokeWidth={2} strokeDasharray="5 4" />
      <T x={(px(-45.65) + px(-29.67)) / 2 + 40} y={76} size={18} weight={800} color={DEEP_BLUE}>cao hơn 15.98</T>
      <Note y={230}>Logit của "Window" trừ logit trung bình của cả từ điển</Note>
    </Fig>
  );
};

/** Parts of the score of "Window" at the last token, measured in the lab of this chapter. */
const ScoreFig = () => (
  <Fig h={150} label="Logit của Window so với trung bình bằng embedding trừ 0.1, cộng 12 attention 13.9, cộng 12 MLP 1.8, cộng hằng số 0.4, ra 16.0">
    {([['Embedding', '−0.1', 'pink', 14], ['12 Attention', '13.9', 'green', 196], ['12 MLP', '1.8', 'orange', 378], ['Hằng số', '0.4', 'gray', 560], ['"Window" hơn trung bình', '16.0', 'blue', 740]] as const).map(([t, v, tone, x], i) => (
      <g key={t}>
        {i > 0 && <T x={x - 18} y={48} size={24}>{i === 4 ? '=' : '+'}</T>}
        <Box x={x} y={12} w={146} h={56} t={v} tone={tone} size={22} />
        <T x={x + 73} y={92} size={i === 4 ? 14 : 15.5} weight={600}>{t}</T>
      </g>
    ))}
    <Note y={132}>Hằng số là phần Layer Norm cộng thêm</Note>
  </Fig>
);

/** Push of each block towards "Window" at the last token, against the average token. Output of the lab of this chapter. */
export const PUSH_ATTENTION = [0.2, 0.06, 0.05, 0.1, 0.04, 0.32, 0.85, 2.06, 0.22, 2.3, 4.8, 2.85];
const PUSH_MLP = [-0.23, -0.13, 0, 0.13, -0.03, -0.14, -0.1, 0.34, 0.25, 0.68, 1.1, -0.1];

const CreditFig = () => {
  const zero = 246;
  const bar = (x: number, v: number, tone: 'green' | 'orange') => {
    const h = Math.max(1.5, Math.abs(v) * 38);
    return <rect x={x} y={v >= 0 ? zero - h : zero} width={24} height={h} rx={3} fill={TONES[tone].stroke} />;
  };
  return (
    <Fig h={316} label="Mỗi khối cộng bao nhiêu vào logit của Window. Attention lớp 10 cao nhất với 4.80, các lớp 0 đến 5 gần như bằng 0">
      <T x={40} y={16} anchor="start" size={14.5} weight={500} color={MUTED}>đẩy "Window" hơn trung bình bao nhiêu</T>
      {([['Attention', 'green', 90], ['MLP', 'orange', 216]] as const).map(([t, tone, x]) => (
        <g key={t}>
          <rect x={x} y={34} width={18} height={18} rx={4} fill={TONES[tone].stroke} />
          <T x={x + 26} y={49} anchor="start" size={15.5}>{t}</T>
        </g>
      ))}
      <path d={`M 40 ${zero} H 880`} stroke="#94A3B8" strokeWidth="1.8" />
      <T x={34} y={zero + 5} anchor="end" size={14} weight={500} color={MUTED}>0</T>
      {PUSH_ATTENTION.map((v, l) => {
        const x = 52 + l * 69;
        return (
          <g key={l}>
            {bar(x, v, 'green')}
            {bar(x + 27, PUSH_MLP[l], 'orange')}
            {v >= 0.8 && <T x={x + 12} y={zero - v * 38 - 8} size={14.5} weight={800} color={TONES.green.text}>{v.toFixed(2)}</T>}
            {PUSH_MLP[l] > 1 && <T x={x + 41} y={zero - PUSH_MLP[l] * 38 - 8} size={14.5} weight={600} color={TONES.orange.text}>{PUSH_MLP[l].toFixed(2)}</T>}
            <T x={x + 25} y={280} size={14.5} weight={600} color={MUTED}>{l}</T>
          </g>
        );
      })}
      <T x={466} y={308} size={15} weight={600} color={MUTED}>Lớp</T>
    </Fig>
  );
};

/** The final vector as a sum, with the share of head 7.10 lit. */
const HeadShare = () => (
  <g>
      <Box x={8} y={10} w={140} h={48} rx={12} t="embedding" size={15} op={0.4} />
      <Box x={186} y={10} w={180} h={48} rx={12} t="head 7.10" tone="blue" size={17} />
      <Box x={404} y={10} w={150} h={48} rx={12} t="143 head khác" size={15} op={0.4} />
      <Box x={592} y={10} w={130} h={48} rx={12} t="các lớp MLP" size={15} op={0.4} />
      {[167, 385, 573].map((x) => <T key={x} x={x} y={42} size={22} color={MUTED}>+</T>)}
      <Arrow pts={[[728, 34], [774, 34]]} color="#94A3B8" width={2.6} />
      <Box x={778} y={10} w={114} h={48} rx={12} t="vector cuối" tone="gray" size={15} />
  </g>
);

const HeadAskFig = () => (
  <Fig h={196} label="Vector cuối là tổng của nhiều phần, trong đó có phần của head 7.10. Phần này thêm 1.02 cho logit của Window">
    <HeadShare />
    <Arrow pts={[[276, 62], [276, 104]]} color={DEEP_BLUE} width={3} />
    <Box x={136} y={108} w={280} h={56} t={'logit của "Window" thêm 1.02'} tone="blue" size={16} />
  </Fig>
);

/** How the +1.02 of head 7.10 for "Window" is measured: its own vector through the final step of GPT-2. Measured values. */
const ScoreStepsFig = () => (
  <Fig h={404} label="Vector head 7.10 cộng vào qua Layer Norm, nhân với hàng Window trong bảng unembedding ra 0.92, trừ mức trung bình âm 0.10 được cộng 1.02">
    {([
      [10, '1. vector head 7.10 cộng vào', '768 số', ['0.25', '0.33', '−0.08', '…'], 'blue'],
      [102, '2. qua Layer Norm', 'trừ trung bình, chia 16.79, nhân số đã học', ['0.020', '0.027', '−0.009', '…'], 'sky'],
      [194, '3. hàng "Window" trong bảng unembedding', 'cũng 768 số', ['0.017', '0.095', '0.268', '…'], 'gray'],
    ] as const).map(([y, t, sub, v, tone]) => (
      <g key={t}>
        <T x={400} y={y + 17} anchor="end" size={16} weight={800}>{t}</T>
        <T x={400} y={y + 38} anchor="end" size={13.5} color={MUTED}>{sub}</T>
        <Vec x={430} y={y} v={v} tone={tone} pitch={70} />
      </g>
    ))}
    <Down x={574} y1={56} y2={98} />
    <T x={574} y={176} size={22}>×</T>
    <Arrow pts={[[724, 169], [760, 169]]} />
    <Box x={764} y={144} w={96} h={50} rx={12} t="0.92" tone="blue" size={19} />
    <T x={812} y={214} size={13.5} color={MUTED}>nhân từng cặp,</T>
    <T x={812} y={232} size={13.5} color={MUTED}>cộng 768 cặp</T>
    <path d="M 40 270 H 860" stroke="#E2E8F0" strokeWidth={1.6} />
    <T x={400} y={318} anchor="end" size={16} weight={800}>4. so với trung bình</T>
    <T x={400} y={339} anchor="end" size={13.5} color={MUTED}>trung bình của 50 257 token là −0.10</T>
    <T x={430} y={326} anchor="start" size={22} weight={800} color={DEEP_BLUE}>0.92 − (−0.10) = +1.02</T>
    <T x={450} y={392} size={13.5} color={MUTED}>Con số này đo phần head viết thẳng vào logit, chưa tính việc các lớp sau đọc phần đó</T>
  </Fig>
);

/** What the vector written by head 7.10 adds to the final score of a few words, through the last layer norm, minus the mean over the vocabulary. */
/** Every part of the final score of "Window" at the last "Oliver", each bar starting where the one above it ends. */
const HeadTotalFig = () => {
  const px = (v: number) => 260 + v * 29;
  const rows = [['90 head đẩy lên', 0, 17.9, '+17.90', 'blue'], ['54 head kéo xuống', 17.9, 13.84, '−4.06', 'orange'], ['các phần còn lại', 13.84, 15.98, '+2.14', 'gray']] as const;
  return (
    <Fig h={268} label="90 head đẩy logit của Window lên 17.90, 54 head kéo xuống 4.06, các phần còn lại cộng 2.14, tổng là 15.98">
      <path d="M 260 8 V 236" stroke="#94A3B8" strokeWidth={1.8} />
      {rows.map(([t, from, to, out, tone], i) => {
        const y = 14 + i * 54;
        const [a, b] = [px(Math.min(from, to)), px(Math.max(from, to))];
        return (
          <g key={t}>
            <T x={244} y={y + 26} anchor="end" size={17}>{t}</T>
            <rect x={a} y={y} width={b - a} height={40} rx={6} fill={TONES[tone].stroke} opacity={0.8} />
            <path d={`M ${px(to)} ${y + 40} V ${y + 54}`} stroke="#64748B" strokeWidth={1.8} strokeDasharray="4 3" />
            <T x={b + 12} y={y + 27} anchor="start" size={18} weight={800} color={TONES[tone].text}>{out}</T>
          </g>
        );
      })}
      <T x={244} y={202} anchor="end" size={17} weight={800}>logit của "Window"</T>
      <rect x={260} y={176} width={px(15.98) - 260} height={40} rx={6} fill="#475569" />
      <T x={px(15.98) + 12} y={203} anchor="start" size={20} weight={800}>15.98</T>
      <Note y={260}>So với logit trung bình của mọi token. Các phần còn lại là 12 khối MLP, embedding và hằng số</Note>
    </Fig>
  );
};

const IndirectFig = () => (
  <Fig h={240} label="Đường trực tiếp đi từ khối lớp 7 thẳng tới logit. Đường gián tiếp đi từ khối lớp 4, qua khối lớp 7, rồi mới tới logit">
    <Box x={70} y={24} w={170} h={52} t="Attention lớp 4" tone="gray" />
    <Box x={370} y={94} w={170} h={52} t="Attention lớp 7" tone="green" />
    <Box x={690} y={94} w={170} h={52} t={'logit "Window"'} tone="plain" />
    <Arrow pts={[[544, 120], [684, 120]]} color={TONES.green.stroke} width={4} />
    <T x={614} y={106} size={15} color={TONES.green.text}>trực tiếp</T>
    <Arrow pts={[[155, 80], [155, 120], [364, 120]]} color={DEEP_BLUE} width={4} />
    <T x={258} y={144} size={16} weight={800} color={DEEP_BLUE}>gián tiếp</T>
    <Arrow pts={[[244, 50], [774, 50], [774, 88]]} width={1.8} dash="5 5" />
    <T x={510} y={38} size={15} weight={500} color={MUTED}>gần như không có đường trực tiếp</T>
    <Note y={200}>Các số ở những trang trước chỉ đếm đường trực tiếp</Note>
  </Fig>
);

const LOGIT_SLIDES = {
  'lo-question': slide(<>Sau lớp 11, token "Oliver" cuối có một vector 768 số. Vector đó thành <B>50 257 logit</B> bằng cách nào, và khối nào đã làm "Window" cao nhất?</>, <GptMap on={['unembedding']} />),
  'lo-table': slide(<>Bảng unembedding đã gặp ở bài 1.3 có 50 257 hàng, mỗi token trong từ điển một hàng 768 số. Hàng của một token là <B>hướng</B> của token đó.</>, <UnembedFig />),
  'lo-dot': slide(<>Logit của một token là <B>tích vô hướng</B> giữa vector cuối và hàng của token đó. Vector cuối đi càng xa theo hướng của hàng này thì logit càng cao.</>, <LogitDotFig />),
  'lo-soft': slide(<>Đưa ba logit này qua softmax, ta được <B>xác suất</B> của từng token. Token có logit cao nhất cũng có xác suất cao nhất.</>, (
    <div>
      <Table size={16} hl={3} head={['Token', 'Logit', 'Lấy e mũ logit', 'Chia cho tổng 155.9']} rows={[
        ['Window', '5', '148.4', '95.2%'],
        ['is', '2', '7.4', '4.7%'],
        ['banana', '−2', '0.1', '0.1%'],
      ]} />
      <TableNote>{`${ILLUSTRATIVE}, từ điển chỉ có ba token`}</TableNote>
    </div>
  )),
  'rc-sum': slide(<>Giờ tới câu hỏi thứ hai. Mọi khối chỉ cộng thêm vào residual stream, nên vector cuối là <B>tổng của 25 phần</B>, và ta biết phần nào do khối nào ghi.</>, <SumFig />),
  'lo-split': slide(<>Lấy tích vô hướng của từng phần với hàng của "Window" rồi cộng lại, kết quả bằng đúng logit tính từ cả vector. Vì vậy logit <B>chia được</B> cho từng phần.</>, <SplitFig />),
  'lo-norm': slide(<>GPT-2 thật còn một bước trước khi tính logit. <B>Layer Norm</B> đưa 768 số về trung bình 0 và độ lệch chuẩn 1, để vector lớn hay nhỏ đều về cùng một cỡ.</>, <LayerNormFig />),
  'lo-divide': slide(<>Layer Norm có làm hỏng phép chia logit cho từng phần không? Không, vì cả 25 phần <B>cùng chia cho một số</B>.</>, <DivideFig />),
  'lo-relative': slide(<>Logit của "Window" là −29.67, nhìn riêng thì không biết cao hay thấp. So với <B>trung bình của cả từ điển</B>, nó cao hơn 15.98. Từ đây ta chia con số 15.98.</>, <RelativeFig />),
  'rc-score': slide(<>Chia 15.98 cho bốn nhóm, phần lớn đến từ <B>12 khối Attention</B>.</>, <ScoreFig />),
  'rc-credit': slide(<>Chia tiếp cho từng khối. Cột đi lên là khối đó đẩy "Window" lên, cột đi xuống là kéo xuống. Attention ở <B>lớp 7, 9, 10 và 11</B> đẩy nhiều nhất.</>, <CreditFig />),
  'lo-head-ask': slide(<>Cột Attention lớp 7 gộp cả 12 head. Bài 1.3 cho biết riêng head 7.10 góp 1.02 cho "Window", giờ ta xem <B>con số đó từ đâu ra</B>.</>, <HeadAskFig />),
  'lo-head-score': slide(<>Ta lấy vector head 7.10 cộng vào rồi làm đúng các bước vừa học. Logit nó thêm cho "Window" là 0.92, <B>cao hơn trung bình 1.02</B>.</>, <ScoreStepsFig />),
  'lo-head-total': slide(<>GPT-2 không chọn nghe head nào mà <B>cộng tất cả lại</B>. Ở prompt này, phần đẩy "Window" lên lớn hơn nhiều so với phần kéo xuống.</>, <HeadTotalFig />),
  'lo-indirect': slide(<>Lớp 0 đến 5 gần như không đẩy "Window", nhưng chưa thể nói chúng vô ích. Chúng có thể ghi thông tin cho lớp sau dùng, tức là đóng góp <B>gián tiếp</B>.</>, <IndirectFig />),
  'lo-known': slide(<>Ta đã biết khối nào đẩy "Window" lên, và riêng head 7.10 góp bao nhiêu. Còn <B>143 head khác</B> thì chưa xem kỹ.</>, (
    <Known rows={[
      ['Logit là tích vô hướng của vector cuối với hướng của token', 'Vì sao các khối đó ghi "Window" mà không ghi từ khác (chương 2 và 3)'],
      ['Logit chia được cho 25 phần', 'Head nào khác cũng đẩy "Window" (chương 2)'],
      ['Attention lớp 7, 9, 10, 11 đẩy nhiều nhất', 'Các lớp đầu có giúp gián tiếp không (chương 3 và 4)'],
    ]} />
  )),
  'lo-sources': slide(<>Các số về GPT-2 được đo ở lab cuối chương. Cách chia logit cho từng phần lấy từ các nguồn sau.</>, <Sources items={[
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits'],
    ['Radford và cộng sự, 2019', 'Language Models are Unsupervised Multitask Learners, bài giới thiệu GPT-2'],
    ['Ba và cộng sự, 2016', 'Layer Normalization'],
  ]} />),
};

export const READING_AND_LOGIT_SLIDES = { ...READING_SLIDES, ...LOGIT_SLIDES };
