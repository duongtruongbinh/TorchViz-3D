// Tokenization. The BPE and WordPiece numbers come from running both algorithms on four words (tokenization.ts).
import { Arrow, B, Box, DEEP_BLUE, Down, Fig, Frame, Grid, MUTED, slide, T, Table, Tokens, TONES, type ToneName } from './kit';
import { applyBpe, BPE_STEPS, countPairs, utf8, wordPieceScores } from './tokenization';

const RED = TONES.red.text;

function ThreeWays({ upto }: { upto: 1 | 2 | 3 }) {
  const rows = [
    { t: 'Theo từ', parts: ['lowest'], note: 'không có trong từ vựng, thành <UNK>', tone: 'red' as ToneName },
    { t: 'Theo ký tự', parts: [...'lowest'], note: '6 token cho một từ', tone: 'gray' as ToneName },
    { t: 'Theo mảnh từ', parts: ['low', 'est'], note: '2 token, mảnh nào cũng đã biết', tone: 'green' as ToneName },
  ];
  return (
    <Fig h={upto * 80 + 10} label="Ba cách tách từ lowest">
      {rows.slice(0, upto).map((r, i) => {
        const w = r.parts.length > 2 ? 46 : 112;
        return (
          <g key={r.t} opacity={i < upto - 1 ? 0.45 : 1}>
            <T x={196} y={48 + i * 80} anchor="end" size={16} weight={800}>{r.t}</T>
            <Tokens x={222} y={24 + i * 80} items={r.parts} w={w} h={38} tone={r.tone} gap={8} />
            <T x={572} y={48 + i * 80} anchor="start" size={15} weight={600} color={i === 0 ? RED : MUTED}>{r.note}</T>
          </g>
        );
      })}
    </Fig>
  );
}

/** The four training words after `step` merges; the pair about to be merged is ringed. */
function Corpus({ step, ring, x = 60, y = 40 }: { step: number; ring?: boolean; x?: number; y?: number }) {
  const { splits, merged } = BPE_STEPS[step];
  const next = ring ? countPairs(splits)[0] : undefined;
  const last = merged ? merged.a + merged.b : '';
  return (
    <g>
      <T x={x + 40} y={y - 12} size={14} weight={600} color={MUTED}>số lần</T>
      {splits.map((s, i) => {
        const yy = y + i * 48;
        let cx = x + 104;
        return (
          <g key={s.word}>
            <T x={x + 40} y={yy + 24} size={16} weight={800}>{`${s.count} ×`}</T>
            {s.parts.map((p, k) => {
              const w = 26 + p.length * 14;
              const at = cx;
              cx += w + 6;
              const hot = next ? (p === next.a && s.parts[k + 1] === next.b) || (p === next.b && s.parts[k - 1] === next.a) : p === last;
              return <Box key={k} x={at} y={yy} w={w} h={36} t={p} tone={hot ? 'orange' : 'sky'} strong={hot} rx={10} size={16} />;
            })}
          </g>
        );
      })}
    </g>
  );
}

function PairTable() {
  const pairs = countPairs(BPE_STEPS[0].splits).slice(0, 5);
  return (
    <Fig h={250} label="Đếm số lần xuất hiện của từng cặp ký tự đứng cạnh nhau">
      <Corpus step={0} ring />
      <T x={690} y={28} size={14} weight={600} color={MUTED}>cặp đứng cạnh nhau</T>
      {pairs.map((p, i) => (
        <g key={p.a + p.b}>
          <Box x={590} y={40 + i * 40} w={110} h={34} t={`${p.a} + ${p.b}`} tone={i === 0 ? 'orange' : 'plain'} strong={i === 0} />
          <T x={724} y={62 + i * 40} anchor="start" size={15} weight={i === 0 ? 800 : 600} color={i === 0 ? TONES.orange.text : MUTED}>{`${p.count} lần`}</T>
        </g>
      ))}
    </Fig>
  );
}

function Merges() {
  return (
    <Fig h={250} label="Bốn lần gộp đầu tiên của BPE">
      <Corpus step={4} />
      {BPE_STEPS.slice(1).map((s, i) => (
        <g key={i}>
          <T x={596} y={62 + i * 48} anchor="end" size={14.5} weight={600} color={MUTED}>{`Lần ${i + 1}`}</T>
          <Box x={612} y={40 + i * 48} w={210} h={36} t={`${s.merged!.a} + ${s.merged!.b} = ${s.merged!.a}${s.merged!.b}`} tone={i === 3 ? 'orange' : 'plain'} />
        </g>
      ))}
    </Fig>
  );
}

function NewWord() {
  const runs = applyBpe('lowest');
  const names = ['Tách ký tự', ...BPE_STEPS.slice(1).map((s) => `Gộp ${s.merged!.a} + ${s.merged!.b}`)];
  return (
    <Fig h={330} label="Áp dụng các lần gộp đã học vào từ mới lowest" max="max-w-3xl">
      {runs.map((parts, i) => {
        const widths = parts.map((p) => 26 + p.length * 14);
        const total = widths.reduce((s, v) => s + v + 6, -6);
        const fin = i === runs.length - 1;
        return (
          <g key={i}>
            <T x={300} y={32 + i * 66} anchor="end" size={15.5} weight={fin ? 800 : 600} color={fin ? DEEP_BLUE : MUTED}>{names[i]}</T>
            {parts.map((p, k) => <Box key={k} x={520 - total / 2 + widths.slice(0, k).reduce((s, v) => s + v + 6, 0)} y={8 + i * 66} w={widths[k]} h={36} t={p} rx={10} size={16} tone={fin ? 'green' : p.length > 1 ? 'orange' : 'sky'} strong={fin} />)}
            {!fin && <Down x={520} y1={47 + i * 66} y2={71 + i * 66} />}
          </g>
        );
      })}
    </Fig>
  );
}

function Bytes() {
  const word = ['h', 'ọ', 'c'];
  const bytes = word.map(utf8);
  let n = 0;
  return (
    <Fig h={190} label="Chữ ọ được viết bằng ba byte trong UTF-8">
      {word.map((c, i) => {
        const start = n;
        n += bytes[i].length;
        const cx = 190 + (start + bytes[i].length / 2) * 104;
        return (
          <g key={c}>
            <Box x={cx - 40} y={14} w={80} h={48} t={c} tone={i === 1 ? 'orange' : 'sky'} size={22} />
            {bytes[i].map((b, k) => (
              <g key={b}>
                <Arrow pts={[[cx, 66], [190 + (start + k + 0.5) * 104, 118]]} />
                <Box x={190 + (start + k) * 104 + 9} y={122} w={86} h={42} t={b} tone={i === 1 ? 'orange' : 'sky'} size={16} />
              </g>
            ))}
          </g>
        );
      })}
      <T x={170} y={148} anchor="end" size={15} weight={800}>byte</T>
    </Fig>
  );
}

const WP = wordPieceScores();
const wpOf = (a: string, b: string) => WP.find((p) => p.a === a && p.b === b)!;
function WordPieceFig() {
  const pairs = [wpOf('i', 'd'), wpOf('s', 't'), wpOf('e', 's')];
  return (
    <Table head={['Cặp', 'Đi cùng nhau', 'Từng ký tự', 'BPE nhìn', 'WordPiece nhìn']} hl={4}
      rows={pairs.map((p, i) => [`${p.a} + ${p.b}`, `${p.count} lần`, `${p.a} ${p.ca} lần, ${p.b} ${p.cb} lần`, i === 2 ? <B key="b">{p.count}</B> : p.count, <span key="w">{`${p.count} ÷ (${p.ca} × ${p.cb}) = `}{i === 0 ? <B>{p.score.toFixed(2)}</B> : p.score.toFixed(2)}</span>])} />
  );
}

function Marks() {
  const rows: ReadonlyArray<readonly [string, string[], string]> = [
    ['WordPiece', ['the', 'low', '##est'], '## nghĩa là dính vào mảnh trước'],
    ['SentencePiece', ['▁the', '▁low', 'est'], '▁ là dấu cách được viết thành ký tự'],
  ];
  return (
    <Fig h={250} label="Hai cách ghi nhớ chỗ ngắt từ khi tách the lowest">
      <Box x={350} y={6} w={200} h={42} t="the lowest" tone="blue" size={17} />
      <Arrow pts={[[410, 52], [235, 88]]} />
      <Arrow pts={[[490, 52], [665, 88]]} />
      {rows.map(([t, parts, note], k) => (
        <g key={t}>
          <Frame x={20 + k * 440} y={92} w={420} h={150} tone="gray" />
          <T x={230 + k * 440} y={122} size={17} weight={800} color={DEEP_BLUE}>{t}</T>
          <Tokens x={50 + k * 440} y={142} items={parts} w={114} h={38} gap={9} tone={k ? 'violet' : 'sky'} size={16} />
          <T x={230 + k * 440} y={216} size={14.5} weight={600} color={MUTED}>{note}</T>
        </g>
      ))}
    </Fig>
  );
}

// ── padding ──
const BATCH = [['Je', 'suis', 'étudiant', '<EOS>'], ['Merci', '<EOS>', '<PAD>', '<PAD>']];
const Batch = ({ y = 10 }: { y?: number }) => (
  <g>
    {BATCH.map((s, r) => (
      <g key={r}>
        <T x={200} y={y + 25 + r * 56} anchor="end" size={15.5} weight={800}>{`Câu ${r + 1}`}</T>
        <Tokens x={222} y={y + r * 56} items={s} w={118} h={38} tones={s.map((t) => (t === '<PAD>' ? 'gray' : undefined))} op={(i) => (s[i] === '<PAD>' ? 0.6 : 1)} />
      </g>
    ))}
  </g>
);
function PadMask() {
  const s = BATCH[1];
  return (
    <Fig h={262} label="Các cột PAD bị che bằng âm vô cực nên nhận trọng số 0">
      <Grid x={270} y={40} rows={4} cols={4} cw={104} ch={44} gap={7} rowLabels={s} colLabels={s}
        cell={(i, j) => (j > 1 ? { t: '−∞', fill: TONES.red.fill, color: RED, op: i > 1 ? 0.35 : 1 } : { t: 'điểm số', fill: TONES.blue.fill, color: DEEP_BLUE, op: i > 1 ? 0.35 : 1 })} />
    </Fig>
  );
}

const PRUNE: ReadonlyArray<{ rows: number; pieces: readonly string[]; dropped: readonly string[] }> = [
  { rows: 30, pieces: ['play', 'ing', 'pla', 'yin'], dropped: [] },
  { rows: 29, pieces: ['play', 'ing', 'pla'], dropped: ['yin'] },
  { rows: 28, pieces: ['play', 'ing'], dropped: ['pla'] },
];

/** The mirror image of the BPE picture: the vocabulary shrinks, the split of the word stays the same. */
function Prune() {
  return (
    <div>
      <Fig h={262} label="Từ vựng 30 dòng bỏ yin còn 29 dòng, bỏ pla còn 28 dòng, playing vẫn được tách thành play và ing">
        <T x={190} y={22} size={16} weight={800} color={TONES.sky.text}>Từ vựng</T>
        <T x={655} y={22} size={16} weight={800} color={TONES.sky.text}>Từ "playing"</T>
        {PRUNE.map(({ rows, pieces, dropped }, i) => {
          const y = 44 + i * 78;
          return (
            <g key={rows}>
              <Box x={30} y={y} w={84} h={38} t="a … z" tone="gray" rx={10} />
              {[...pieces, ...dropped].map((t, k) => (
                <Box key={t} x={120 + k * 64} y={y} w={58} h={38} t={t} tone={dropped.includes(t) ? 'red' : 'gray'} dash={dropped.includes(t)} rx={10} />
              ))}
              <T x={400} y={y + 25} anchor="start" size={15} color={MUTED}>{rows} dòng</T>
              <Arrow pts={[[482, y + 19], [560, y + 19]]} />
              <Box x={585} y={y} w={66} h={38} t="play" tone="sky" rx={10} />
              <Box x={657} y={y} w={66} h={38} t="ing" tone="sky" rx={10} />
              <T x={800} y={y + 25} anchor="start" size={15} color={MUTED}>2 token</T>
            </g>
          );
        })}
      </Fig>
      <p className="mt-2 text-center text-[#64748B]" style={{ fontSize: '14px' }}>Ví dụ chỉ để minh họa. Ô đỏ nét đứt là mảnh vừa bị bỏ.</p>
    </div>
  );
}

export const TOKENIZATION_SLIDES = {
  'tk-word': slide(<>Cách tách dễ nhất là <B>theo từ</B>. Nhưng một từ mô hình chưa gặp khi train sẽ thành <B>{'<UNK>'}</B>, tức không rõ là gì.</>, <ThreeWays upto={1} />),
  'tk-char': slide(<>Tách <B>theo ký tự</B> thì không còn từ lạ, nhưng mỗi câu cần nhiều token hơn hẳn.</>, <ThreeWays upto={2} />),
  'tk-sub': slide(<>Tách <B>theo mảnh từ</B> (subword) nằm ở giữa, và hầu hết mô hình ngôn ngữ dùng cách này.</>, <ThreeWays upto={3} />),
  'tk-corpus': slide(<><B>Byte Pair Encoding</B> (BPE) tự học các mảnh từ. Nó bắt đầu bằng cách tách mọi từ trong dữ liệu thành ký tự.</>, (
    <Fig h={250} label="Bốn từ trong dữ liệu huấn luyện được tách thành ký tự"><Corpus step={0} x={210} /></Fig>
  )),
  'tk-count': slide(<>Tiếp theo, đếm các cặp ký tự đứng cạnh nhau. Cặp <B>e + s</B> xuất hiện {countPairs(BPE_STEPS[0].splits)[0].count} lần, nhiều nhất.</>, <PairTable />),
  'tk-merge': slide(<>Gộp cặp đó thành <B>một mảnh mới</B> ở mọi từ, rồi thêm mảnh này vào từ vựng.</>, (
    <Fig h={250} label="Sau lần gộp đầu, e và s trở thành một mảnh"><Corpus step={1} x={210} /></Fig>
  )),
  'tk-repeat': slide(<>Lặp lại việc đếm và gộp. Sau <B>4 lần</B>, ta đã có hai mảnh có nghĩa là "low" và "est".</>, <Merges />),
  'tk-new': slide(<>Gặp từ mới "lowest", ta áp dụng lại đúng các lần gộp đó. Từ chưa từng thấy vẫn tách được thành <B>hai mảnh quen thuộc</B>.</>, <NewWord />),
  'tk-byte': slide(<>GPT-2 chạy BPE trên <B>byte</B> thay vì ký tự. Mọi chữ viết đều là chuỗi byte nên không còn {'<UNK>'}.</>, <Bytes />),
  'tk-wordpiece': slide(<><B>WordPiece</B> của BERT chấm điểm khác. Nó ưu tiên cặp <B>hiếm khi đi riêng</B>, nên ở đây chọn i + d thay vì e + s.</>, <WordPieceFig />),
  'tk-unigram': slide(<><B>Unigram</B> của T5 đi ngược lại. Nó bắt đầu từ một từ vựng rất lớn rồi <B>bỏ dần mảnh ít có ích</B>, đến khi còn đúng số dòng ta đặt trước.</>, <Prune />),
  'tk-marks': slide(<>Mảnh từ cần nhớ chỗ ngắt để ghép lại thành câu. Mỗi bộ tách từ có <B>ký hiệu riêng</B>.</>, <Marks />),
  'tk-special': slide(<>Ngoài mảnh từ, từ vựng còn có vài <B>token đặc biệt</B> chỉ để điều khiển mô hình.</>, (
    <Table head={['Token', 'Viết đầy đủ', 'Công dụng']} rows={[
      ['<SOS>', 'start of sequence', 'Báo mô hình bắt đầu viết câu dịch. Chương này dùng luôn <EOS> cho việc đó.'],
      ['<EOS>', 'end of sequence', 'Báo câu đã hết, mô hình dừng lại.'],
      ['<PAD>', 'padding', 'Lấp chỗ trống để các câu trong batch dài bằng nhau.'],
      ['<UNK>', 'unknown', 'Thay cho phần không có trong từ vựng.'],
    ]} />
  )),
  'tk-pad': slide(<>Các câu trong một batch phải dài bằng nhau, nên câu ngắn được thêm <B>{'<PAD>'}</B>.</>, <Fig h={124} label="Câu thứ hai được thêm hai token PAD"><Batch /></Fig>),
  'tk-padmask': slide(<>{'<PAD>'} không mang nghĩa nên không từ nào được nhìn vào nó. <B>Padding Mask</B> đặt −∞ vào các cột {'<PAD>'}, giống cách của Causal Mask.</>, <PadMask />),
};
