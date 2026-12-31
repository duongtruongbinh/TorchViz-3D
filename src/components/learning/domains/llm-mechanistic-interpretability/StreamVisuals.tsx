// Chapter 1, the residual stream, where every block adds its part and later blocks read it (1.7).
import { Arrow, B, Box, DEEP_BLUE, Down, Fig, MUTED, Plus, slide, Sources, T, TONES, type ToneName, Vec } from '../llm-ai-engineering/transformer/kit';
import { ILLUSTRATIVE, Known, Note, num, SENTENCE, SentenceRow, TableNote, tokenX } from './shared';
import { addX, MAP_H, STREAM_Y, StreamMap } from './StreamMap';

/** The map of lesson 1.2 with the stretch that carries what layer 4 added until layer 7 reads it. */
const StillThereFig = () => {
  const [from, to] = [addX(4), addX(7) - 17];
  return (
    <Fig h={MAP_H + 52} label="Trên residual stream của chữ Window, phần lớp 4 cộng vào vẫn còn trên đường qua lớp 5, lớp 6 tới lúc lớp 7 đọc">
      <rect x={from} y={STREAM_Y - 11} width={to - from} height={22} fill={TONES.sky.stroke} opacity={0.5} />
      <StreamMap only={[4, 7]} word="Window" />
      <path d={`M ${from} ${MAP_H + 2} v 10 H ${to} v -10`} fill="none" stroke={DEEP_BLUE} strokeWidth={2} />
      <T x={(from + to) / 2} y={MAP_H + 34} size={16} weight={800} color={DEEP_BLUE}>phần lớp 4 cộng vào vẫn còn đây</T>
    </Fig>
  );
};

const ReadWriteFig = () => (
  <Fig h={250} label="Vector 2, trừ 1, 0, 1 cộng phần của Attention ra 3, 0, 3, trừ 1, cộng tiếp phần của MLP ra 2, 2, 4, 0">
    {([[10, ['2', '−1', '0', '1']], [338, ['3', '0', '3', '−1']], [666, ['2', '2', '4', '0']]] as const).map(([x, v]) => (
      <Vec key={x} x={x} y={166} v={v} tone="gray" pitch={54} />
    ))}
    {([[236, 'Attention', 'green', ['1', '1', '3', '−2']], [564, 'MLP', 'orange', ['−1', '2', '1', '1']]] as const).map(([x, t, tone, v]) => (
      <g key={t}>
        <Arrow pts={[[x - 82, 162], [x - 82, 34], [x - 60, 34]]} width={2} />
        <Box x={x - 56} y={10} w={168} h={48} t={t} tone={tone} size={16} />
        <Down x={x + 48} y1={61} y2={80} width={2} />
        <Vec x={x - 62} y={84} v={v} tone={tone} pitch={54} />
        <Arrow pts={[[x + 48, 134], [x + 48, 177]]} color={TONES[tone].stroke} width={2.6} />
        <Plus x={x + 48} y={190} />
      </g>
    ))}
    {[[232, 270], [298, 336], [560, 598], [626, 664]].map(([a, b], i) => <Arrow key={a} pts={[[a, 190], [b, 190]]} color="#94A3B8" width={3} head={i % 2 === 1} />)}
    <Note y={242}>{ILLUSTRATIVE}</Note>
  </Fig>
);

/** The vector of the last "Oliver" read at three points of layer 0. First two and last of its 768 numbers, measured on GPT-2 small. */
const TAPS = [[270, 'sau Embedding', ['−0.05', '−0.07', '…', '−0.11']], [490, 'sau Attention', ['−0.10', '0.53', '…', '−0.21']], [710, 'sau MLP', ['−0.05', '1.55', '…', '−0.14']]] as const;

const ActivationFig = () => (
  <Fig h={366} label="Vector của chữ Oliver đi dọc residual stream. Lấy ra sau Embedding, sau Attention hay sau MLP của lớp 0 đều được 768 số">
    <rect x={318} y={4} width={344} height={82} rx="16" fill="none" stroke="#CBD5E1" strokeWidth="1.8" strokeDasharray="6 5" />
    <T x={490} y={42} size={15} weight={800} color={MUTED}>Lớp 0</T>
    <Box x={4} y={98} w={76} h={40} t="Oliver" />
    <Arrow pts={[[82, 118], [102, 118]]} width={2} />
    <Box x={104} y={94} w={104} h={48} t="Embedding" tone="pink" size={14.5} />
    <Arrow pts={[[210, 118], [790, 118]]} color="#94A3B8" width={6} />
    <T x={800} y={123} anchor="start" size={15} weight={600} color={MUTED}>11 lớp nữa</T>
    <T x={732} y={100} size={15} weight={600}>residual stream</T>
    {([[330, 'Attention', 'green'], [550, 'MLP', 'orange']] as const).map(([x, t, tone]) => (
      <g key={t}>
        <Box x={x} y={14} w={100} h={46} t={t} tone={tone} size={14.5} />
        <Arrow pts={[[x + 22, 113], [x + 22, 64]]} width={2} />
        <Arrow pts={[[x + 78, 62], [x + 78, 105]]} color={TONES[tone].stroke} width={2.6} />
        <Plus x={x + 78} y={118} />
      </g>
    ))}
    {TAPS.map(([x, t, v]) => (
      <g key={t}>
        <circle cx={x} cy={118} r={6} fill="#475569" />
        <Down x={x} y1={126} y2={154} width={2} dash="4 4" />
        <Vec x={x - 38} y={158} v={v} dir="col" pitch={36} />
        <T x={x} y={332} size={15.5}>{t}</T>
      </g>
    ))}
    <path d="M 760 162 H 772 V 306 H 760" fill="none" stroke={DEEP_BLUE} strokeWidth={2} />
    <T x={786} y={240} anchor="start" size={18} weight={800} color={DEEP_BLUE}>768 số</T>
    <Note y={360}>Số đo trên GPT-2 small, ở token "Oliver" cuối câu "Oliver Window"</Note>
  </Fig>
);

/** One residual stream per token, drawn as horizontal lanes. `y` of each lane is LANES[i][1]. */
const LANES = [['Oliver', 40], ['Window', 114], ['Oliver', 188]] as const;
const Lanes = () => LANES.map(([t, y], i) => (
  <g key={i}>
    <Box x={16} y={y - 18} w={88} h={36} t={t} tone={i === 2 ? 'gray' : 'plain'} />
    <Arrow pts={[[108, y], [884, y]]} color="#94A3B8" width={5} />
  </g>
));

type Entry = { who: string; add?: readonly number[]; tone: ToneName };

/** The vector of "Window" as a running total. Each slide of the group shows one more entry and what a later block reads. */
const Ledger = ({ entries, wrong }: { entries: readonly Entry[]; wrong?: boolean }) => {
  const totals = entries.map((_, k) => [0, 1, 0].map((v, i) => v + entries.slice(0, k + 1).reduce((s, e) => s + (e.add?.[i] ?? 0), 0)));
  const h = 40 + entries.length * 56;
  const last = totals[totals.length - 1];
  return (
    <Fig h={h + 110} label={`Vector của Window lần lượt là ${totals.map((t) => `(${t.join(', ')})`).join(', rồi ')}. Đo theo hướng (1, 0, 0) ra ${last[0]}`}>
      <T x={358} y={22} size={14.5} weight={500} color={MUTED}>cộng thêm</T>
      <T x={624} y={22} size={14.5} weight={500} color={MUTED}>vector của "Window" sau đó</T>
      {entries.map((e, i) => (
        <g key={e.who} opacity={i === entries.length - 1 ? 1 : 0.6}>
          <T x={236} y={63 + i * 56} size={16} anchor="end" color={TONES[e.tone].text}>{e.who}</T>
          {e.add && <Vec x={260} y={36 + i * 56} v={e.add.map((v) => num(v))} tone={e.tone} pitch={62} />}
          <Arrow pts={[[e.add ? 462 : 252, 57 + i * 56], [518, 57 + i * 56]]} width={2} />
          <Vec x={526} y={36 + i * 56} v={totals[i].map((v) => num(v))} pitch={62} />
        </g>
      ))}
      <path d={`M 60 ${h} H 840`} stroke="#94A3B8" strokeWidth={1.8} />
      <T x={236} y={h + 34} size={16} anchor="end">Đo theo hướng (1, 0, 0)</T>
      <T x={526} y={h + 34} size={16} anchor="middle">{`${last.map((v, i) => `${v < 0 ? `(${num(v)})` : v}×${i ? 0 : 1}`).join(' + ')} =`}</T>
      <Box x={740} y={h + 8} w={80} h={42} t={num(last[0])} tone={wrong ? 'red' : 'blue'} size={19} />
      <Note y={h + 78}>Ở bài này ba số là "đứng sau Oliver", "đây là Window", chuyện khác</Note>
      <Note y={h + 102}>{ILLUSTRATIVE}</Note>
    </Fig>
  );
};

const START: Entry = { who: 'Lúc đầu', tone: 'plain' };
const HEAD_NOTE: Entry = { who: 'Head ở lớp 4 ghi', add: [2, 0, 0], tone: 'green' };
const OTHER: Entry = { who: 'Khối ở lớp 5 ghi', add: [0, 0, 3], tone: 'violet' };
const MIXED: Entry = { who: 'Khối ở lớp 5 ghi', add: [1, 0, 3], tone: 'violet' };
const ERASE: Entry = { who: 'Khối ở lớp 6 ghi', add: [-2, 0, 0], tone: 'teal' };

/** Head 4.11 writes on the lane of "Window", three layers later head 7.10 reads it. */
const FarFig = () => {
  const x = (l: number) => 180 + (l - 3) * 150;
  const [oliver, window, last] = [LANES[0][1], LANES[1][1], LANES[2][1]];
  return (
    <Fig h={246} label="Ở lớp 4, head 4.11 ghi vào đường của Window. Tới lớp 7, head 7.10 đọc đường đó. Chưa biết phần đã ghi còn lại không">
      <Lanes />
      <path d={`M ${x(4)} ${window} H ${x(7)}`} stroke={DEEP_BLUE} strokeWidth={8} strokeDasharray="12 7" />
      <T x={(x(4) + x(7)) / 2} y={window - 16} size={16} weight={800} color={DEEP_BLUE}>còn không ??</T>
      <Arrow pts={[[x(4), oliver + 3], [x(4), window - 7]]} color={TONES.green.stroke} width={4} />
      <T x={x(4) + 14} y={74} anchor="start" size={16} weight={800} color={TONES.green.text}>head 4.11 ghi</T>
      <Arrow pts={[[x(7), window + 5], [x(7), last - 5]]} color={TONES.green.stroke} width={4} />
      <T x={x(7) - 14} y={158} anchor="end" size={16} weight={800} color={TONES.green.text}>head 7.10 đọc</T>
      {[4, 5, 6, 7].map((l) => <T key={l} x={x(l)} y={232} size={15} weight={600} color={MUTED}>{`Lớp ${l}`}</T>)}
    </Fig>
  );
};

/**
 * What the vector of the second "Window" measures along the direction head 4.11 wrote, from layer 4 to layer 7.
 * The two cases are made up, `done` was measured on GPT-2 small.
 */
const TRACKS = {
  plan: { adds: ['??', '??', '??'], end: '??', says: null, tone: 'blue', note: 'Trước lớp 4, chữ nào cũng có sẵn một mức, từ 15 tới 34, trừ chữ đầu prompt. Đo trên GPT-2 small' },
  best: { adds: ['0', '0', '0'], end: '42.4', says: 'vẫn đủ 42.4, phần đã ghi còn nguyên', tone: 'green', note: 'Ba số cộng thêm và số cuối chỉ để minh họa' },
  worst: { adds: ['0', '−4.0', '−4.2'], end: '34.2', says: 'về lại 34.2, phần đã ghi bị xóa', tone: 'red', note: 'Ba số cộng thêm và số cuối chỉ để minh họa' },
  done: { adds: ['−6.7', '+9.7', '+6.6'], end: '52.0', says: null, tone: 'blue', note: 'Đo trên GPT-2 small, ở chữ "Window" lần hai' },
} as const;
const TrackFig = ({ which }: { which: keyof typeof TRACKS }) => {
  const { adds, end, says, tone, note } = TRACKS[which];
  const y = 168;
  const cell = (x: number, v: string, name: string, lit?: boolean) => {
    const ask = v === '??';
    return (
      <g key={name}>
        <path d={`M ${x} ${y} V ${y + 28}`} stroke="#94A3B8" strokeWidth={1.8} strokeDasharray="4 4" />
        <circle cx={x} cy={y} r={5.5} fill="#475569" />
        <rect x={x - 44} y={y + 30} width={88} height={44} rx={12} fill={ask ? '#FFFFFF' : lit ? TONES[tone].fill : TONES.gray.fill} stroke={ask ? DEEP_BLUE : lit ? TONES[tone].stroke : 'none'} strokeWidth={2} strokeDasharray={ask ? '5 4' : undefined} />
        <T x={x} y={y + 59} size={19} weight={800} color={ask ? DEEP_BLUE : lit ? TONES[tone].text : TONES.gray.text}>{v}</T>
        <T x={x} y={y + 94} size={14} color={MUTED}>{name}</T>
      </g>
    );
  };
  return (
    <Fig h={says ? 356 : 300} label={`Số đo theo hướng head 4.11 ghi là 34.2 trước lớp 4, head 4.11 thêm 8.2 thành 42.4, các khối sau thêm ${adds.join(', ')}, trước lớp 7 là ${end}`}>
      <SentenceRow y={2} tones={{ 10: 'gray' }} fade />
      <Arrow pts={[[tokenX(10), 38], [tokenX(10), 48], [24, 48], [24, y - 22]]} width={2} />
      <Arrow pts={[[80, y], [884, y]]} color="#94A3B8" width={5} />
      <Box x={2} y={y - 20} w={80} h={40} rx={11} t="Window" tone="gray" />
      {([[232, 'head 4.11', '+8.2', 'green', 118], [458, 'còn lại của lớp 4', adds[0], 'gray', 142], [598, 'lớp 5', adds[1], 'gray', 92], [714, 'lớp 6', adds[2], 'gray', 92]] as const).map(([x, t, v, k, w]) => (
        <g key={t}>
          <Box x={x - w / 2} y={62} w={w} h={40} t={t} tone={k} size={14.5} />
          <Arrow pts={[[x, 104], [x, y - 15]]} color={k === 'green' ? TONES.green.stroke : '#94A3B8'} width={2.6} />
          <Plus x={x} y={y} />
          <T x={x + 12} y={134} size={16} anchor="start" weight={800} color={v === '??' ? DEEP_BLUE : TONES[k].text}>{v}</T>
        </g>
      ))}
      {cell(142, '34.2', 'trước lớp 4')}
      {cell(340, '42.4', 'sau head 4.11')}
      {cell(818, end, 'trước lớp 7', true)}
      {says && <Box x={230} y={284} w={440} h={42} t={says} tone={tone} size={16} strong />}
      <Note y={says ? 348 : 292}>{note}</Note>
    </Fig>
  );
};

/** The same measurement before layer 7 for the words of the prompt. The first word, 1646.5, is left out. */
const ALONG = [38.6, 36.1, 43.8, 34.4, 29.5, 36.3, 31.3, 25.4, 36.2, 52.0, 34.5, 29.2, 30.2, 25.6, 36.6] as const;
const PromptAlongFig = () => (
  <Fig h={262} label="Số đo theo hướng head 4.11 ghi ở từng chữ trước lớp 7. Hai chữ Window cao nhất, 43.8 và 52.0">
    {ALONG.map((v, k) => {
      const [i, h] = [k + 1, v * 3];
      const lit = SENTENCE[i] === 'Window';
      return (
        <g key={i}>
          <rect x={tokenX(i) - 14} y={186 - h} width={28} height={h} rx={5} fill={lit ? DEEP_BLUE : '#CBD5E1'} />
          <T x={tokenX(i)} y={178 - h} size={lit ? 16 : 13.5} weight={lit ? 800 : 500} color={lit ? DEEP_BLUE : MUTED}>{num(v, 1)}</T>
        </g>
      );
    })}
    <SentenceRow y={192} tones={{ 0: 'gray', 3: 'blue', 10: 'blue' }} />
    <Note y={254}>Đo trên GPT-2 small. Chữ đầu prompt luôn có số đo bất thường, ở đây là 1646, nên không vẽ</Note>
  </Fig>
);

export const STREAM_SLIDES = {
  'rs-question': slide(<>Ở lớp 4, head 4.11 nhìn chữ đứng ngay trước rồi ghi vào vector của "Window". Tới lớp 7, sau nhiều khối khác cùng ghi vào đó, phần này <B>còn không</B>?</>, <FarFig />),
  'rc-read-write': slide(<>Mỗi khối đọc vector hiện tại, tính ra một phần mới rồi <B>cộng</B> vào vector đó. Đây chính là residual connection trong Transformer. Vector cũ không bị thay, nó chỉ được cộng thêm.</>, <ReadWriteFig />),
  'rs-still': slide(<>Mỗi khối chỉ cộng thêm 768 số vào residual stream chứ không thay vector cũ. Vì vậy phần lớp 4 ghi <B>vẫn nằm trong tổng</B> khi lớp 7 đọc.</>, (
    <div>
      <StillThereFig />
      <TableNote>Transformer gọi cách cộng này là residual connection. Khối nào cũng ghi đúng 768 số thì mới cộng được</TableNote>
    </div>
  )),
  'fc-activation': slide(<>Lấy activation ở điểm nào trên residual stream ta cũng được một vector <B>768 số</B>, nhưng mỗi điểm là một phiên bản khác. Vì vậy phải nói rõ lấy ở đâu.</>, <ActivationFig />),
  'rs-plan': slide(<>Nằm trong tổng chưa chắc còn đọc được. Ta đo vector của "Window" theo <B>đúng hướng head 4.11 đã ghi</B>, ngay sau khi ghi rồi trước lớp 7.</>, <TrackFig which="plan" />),
  'rs-best': slide(<>Trường hợp tốt nhất, các khối ở giữa <B>không đụng tới</B> hướng này. Số đo giữ nguyên 42.4, và lớp 7 đọc được đúng thứ lớp 4 đã ghi.</>, <TrackFig which="best" />),
  'rs-worst': slide(<>Trường hợp xấu nhất, có khối <B>ghi ngược lại</B>. Số đo về đúng mức trước khi ghi, và lớp 7 không còn gì của head 4.11 để đọc.</>, <TrackFig which="worst" />),
  'rs-write': slide(<>Vì sao có thể xảy ra cả hai? Thử với ba số. Một head ở lớp 4 cộng (2, 0, 0) vào vector của "Window", đo theo hướng (1, 0, 0) thì <B>đọc được 2</B>.</>, <Ledger entries={[START, HEAD_NOTE]} />),
  'rs-other': slide(<>Khối ở lớp 5 ghi thêm chuyện khác vào cùng vector đó. Phần này vuông góc với hướng (1, 0, 0), nên đo lại <B>vẫn ra 2</B>.</>, <Ledger entries={[START, HEAD_NOTE, OTHER]} />),
  'rs-mixed': slide(<>Nếu phần ghi thêm không vuông góc thì số đo <B>bị lệch</B>, từ 2 thành 3. Mô hình phải học cách ghi sao cho ít làm lệch thông tin của nhau.</>, <Ledger entries={[START, HEAD_NOTE, MIXED]} wrong />),
  'rs-erase': slide(<>Chỉ có phép cộng nhưng vẫn xóa được thông tin. Khối ở lớp 6 <B>cộng (−2, 0, 0)</B> thì số đo về 0.</>, <Ledger entries={[START, HEAD_NOTE, OTHER, ERASE]} />),
  'rs-track': slide(<>Đo thật thì số đo <B>không về mức cũ</B>. Phần còn lại của lớp 4 kéo xuống 6.7, nhưng lớp 5 và lớp 6 lại ghi thêm cùng hướng, nên trước lớp 7 nó là 52.0.</>, <TrackFig which="done" />),
  'rs-prompt': slide(<>Đo cả prompt theo hướng này, hai chữ "Window" cao nhất, và đó cũng là hai chữ <B>đứng ngay sau "Oliver"</B>. Thông tin này đọc lại được ở lớp 7.</>, <PromptAlongFig />),
  'rs-known': slide(<>Residual stream là <B>kênh chung</B>. Khối trước ghi, khối sau đọc. Cuối kênh là output, nơi phần ghi của mọi khối cộng lại thành câu trả lời.</>, (
    <Known rows={[
      ['Phần head 4.11 ghi vẫn đọc được trước lớp 7', 'Còn đó không có nghĩa là được dùng. Head 7.10 có dùng phần này không (chương 3 và 4)'],
      ['Mọi khối đều cộng vào cùng một vector', 'Trong các khối đó, khối nào góp nhiều nhất cho "Window" (bài 1.8)'],
    ]} />
  )),
  'rc-sources': slide(<>Ví dụ ba số do khóa học đặt ra, số đo ở head 4.11 do khóa học tự đo. Cách nhìn residual stream như một kênh chung lấy từ nguồn đầu tiên.</>, <Sources items={[
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits. Bài này gọi residual stream là kênh liên lạc'],
    ['He và cộng sự, 2015', 'Deep Residual Learning for Image Recognition, bài giới thiệu residual connection'],
  ]} />),
};
