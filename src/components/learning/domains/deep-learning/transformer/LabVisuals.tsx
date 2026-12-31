// First page of the Code Labs of chapter 1.5: input, output, the one part that changes, what to expect.
// Every lab reuses one sentence, so the reader only has to look at the part that changed.
import { Arrow, B, Bars, Box, chainH, DARK_INK, Down, Fig, MUTED, slide, T, Table, type ToneName, TONES } from './kit';

type Row = { t: string; shape: string; items: readonly string[]; mark?: readonly number[]; tone?: ToneName };
type Lab = {
  input: Row;
  /** Encoder-Decoder labs: words already translated enter `blocks[0]`, the Encoder output enters `blocks[cross]`. */
  decoder?: { row: Row; cross: number };
  /** Tokens as they look right after `blocks[0]`, when that block rewrites them. */
  after?: Row;
  /** Lab that compares whole models: `blocks` stand side by side, with one line each on how they read. */
  fork?: readonly string[];
  /** Blocks from top to bottom; `changed` are the indices this lab swaps. */
  blocks: readonly string[];
  changed: readonly number[];
  output: Row;
  /** Only when the lab adapts the shared problem. */
  problem?: string;
  keep: string;
  change: string;
  metric: string;
  see: readonly string[];
};

const EN = ['the', 'girl', 'sees', 'the', 'black', 'dog', 'and', 'it', 'follows', 'her'];
const GLOSS = ['cô', 'gái', 'thấy', 'con', 'đen', 'chó', 'và', 'nó', 'theo', 'cô'];
const VI = ['cô', 'gái', 'thấy', 'con', 'chó', 'đen', 'và', 'nó', 'theo', 'cô'];

const SENTENCES = 'Tỉ lệ câu đúng hoàn toàn trên câu chưa gặp lúc train';
const GLOSS_IN: Row = { t: 'Input', shape: '[batch, 10]', items: EN, mark: [0, 3, 9] };
const GLOSS_OUT: Row = { t: 'Output', shape: '[batch, 10, vocab]', items: GLOSS, mark: [0, 3, 9] };
const PAIR_IN: Row = { t: 'Input', shape: '[batch, 10]', items: EN };
const TARGET_IN: Row = { t: 'Từ đã dịch', shape: '[batch, 11]', items: ['<EOS>', ...VI] };
const PAIR_OUT: Row = { t: 'Output', shape: '[batch, 11, vocab]', items: [...VI, '<EOS>'], mark: [4, 5] };

const MARK: ToneName = 'green';
// The figure takes the right half of the page, so everything stacks vertically and long rows wrap.
const W = 460;
const TH = 34;
const RG = 7;
const BH = 40;
const GAP = 22;

const chipW = (t: string) => Math.max(40, Math.round(t.length * 8.6 + (t.match(/[mw]/g)?.length ?? 0) * 4) + 20);
const rowW = (row: readonly string[]) => row.reduce((sum, t) => sum + chipW(t) + RG, -RG);

/** Splits the tokens into the fewest rows of nearly equal count that fit in `max`. */
function wrap(items: readonly string[], max: number): string[][] {
  for (let n = 1; n < items.length; n++) {
    const rows = Array.from({ length: n }, (_, r) => items.slice(Math.ceil((r * items.length) / n), Math.ceil(((r + 1) * items.length) / n)));
    if (rows.every((r) => rowW(r) <= max)) return rows;
  }
  return items.map((t) => [t]);
}

const tokenH = (row: Row, w: number) => 24 + wrap(row.items, w).length * (TH + RG) - RG;

/** One title line, then the tokens in centred rows. */
function TokenBlock({ row, cx, y, w = W - 16 }: { row: Row; cx: number; y: number; w?: number }) {
  let i = 0;
  return (
    <g>
      <text x={cx} y={y + 14} textAnchor="middle" fontSize="15" fontWeight="800" fill={DARK_INK}>
        {row.t}<tspan dx="8" fontSize="13.5" fontWeight="600" fill={MUTED}>{row.shape}</tspan>
      </text>
      {wrap(row.items, w).map((line, r) => {
        let x = cx - rowW(line) / 2;
        return line.map((t) => {
          const k = i++;
          const at = x;
          x += chipW(t) + RG;
          return <Box key={k} x={at} y={y + 24 + r * (TH + RG)} w={chipW(t)} h={TH} rx={11} t={t} size={14.5} tone={row.mark?.includes(k) ? row.tone ?? MARK : t === '<EOS>' ? 'orange' : 'plain'} />;
        });
      })}
    </g>
  );
}

const figureLabel = (lab: Lab) => `Input ${lab.input.items.join(' ')}, output ${lab.output.items.join(' ')}, phần thay đổi là ${lab.changed.map((i) => lab.blocks[i]).join(', ')}`;

function LabFigure({ lab }: { lab: Lab }) {
  const { decoder } = lab;
  // With a Decoder, the source words and the Encoder take a narrow column on the left.
  const left = { cx: 78, w: 140 };
  const right = { x: 188, w: 268 };
  const top = decoder ? Math.max(tokenH(lab.input, left.w), tokenH(decoder.row, right.w)) : tokenH(lab.input, W - 16);
  const chain = top + 32;
  // The rewritten tokens push every block below the first one down.
  const extra = lab.after ? tokenH(lab.after, W - 16) + 36 : 0;
  const end = chain + chainH(lab.blocks.length, BH, GAP) + extra;
  const x = decoder ? right.x : 85;
  const w = decoder ? right.w : W - 170;
  const mid = x + w / 2;
  const cross = chain + (decoder?.cross ?? 0) * (BH + GAP) + BH / 2;
  return (
    <Fig w={W} h={end + 32 + tokenH(lab.output, W - 16) + 4} max="max-w-lg" label={figureLabel(lab)}>
      <TokenBlock row={lab.input} cx={decoder ? left.cx : W / 2} y={0} w={decoder ? left.w : undefined} />
      {decoder && (
        <g>
          <TokenBlock row={decoder.row} cx={mid} y={0} w={right.w} />
          <Down x={left.cx} y1={tokenH(lab.input, left.w) + 4} y2={chain - 4} />
          <Box x={left.cx - 60} y={chain} w={120} h={BH} t="Encoder" tone="gray" />
          <Arrow pts={decoder.cross ? [[left.cx, chain + BH + 2], [left.cx, cross], [x - 4, cross]] : [[left.cx + 63, cross], [x - 4, cross]]} />
        </g>
      )}
      <Down x={mid} y1={(decoder ? tokenH(decoder.row, right.w) : top) + 4} y2={chain - 4} />
      {lab.blocks.map((b, i) => {
        const y = chain + i * (BH + GAP) + (i ? extra : 0);
        const next = i < lab.blocks.length - 1 ? y + BH + GAP - 3 : end + 28;
        const on = lab.changed.includes(i);
        return (
          <g key={b}>
            <Box x={x} y={y} w={w} h={BH} t={b} size={Math.min(15, (w - 18) / (b.length * 0.6))} tone={on ? 'orange' : 'gray'} strong={on} />
            <Down x={mid} y1={y + BH + 3} y2={lab.after && i === 0 ? next + 6 : next} />
            {lab.after && i === 0 && (
              <g>
                <TokenBlock row={lab.after} cx={mid} y={y + BH + GAP + 6} />
                <Down x={mid} y1={y + BH + GAP + extra - 26} y2={y + BH + GAP + extra - 3} />
              </g>
            )}
          </g>
        );
      })}
      <TokenBlock row={lab.output} cx={decoder ? Math.min(mid, W / 2) : W / 2} y={end + 32} />
    </Fig>
  );
}

function ForkFigure({ lab, notes }: { lab: Lab; notes: readonly string[] }) {
  const w = 300;
  const x = (W - w) / 2 + 20;
  const top = tokenH(lab.input, W - 16);
  const h = 54;
  const first = top + 40;
  const end = first + lab.blocks.length * (h + 12) - 12;
  const [railIn, railOut] = [x - 30, x + w + 30];
  return (
    <Fig w={W} h={end + 40 + tokenH(lab.output, W - 16) + 4} max="max-w-lg" label={figureLabel(lab)}>
      <TokenBlock row={lab.input} cx={W / 2} y={0} />
      <Arrow pts={[[W / 2, top + 4], [W / 2, top + 20], [railIn, top + 20], [railIn, end - h / 2]]} head={false} />
      <Arrow pts={[[railOut, first + h / 2], [railOut, end + 18], [W / 2, end + 18], [W / 2, end + 36]]} />
      {lab.blocks.map((b, i) => {
        const y = first + i * (h + 12);
        return (
          <g key={b}>
            <Arrow pts={[[railIn, y + h / 2], [x - 4, y + h / 2]]} />
            <Box x={x} y={y} w={w} h={h} t={b} sub={notes[i]} tone="orange" strong />
            <Arrow pts={[[x + w + 3, y + h / 2], [railOut, y + h / 2]]} head={false} />
          </g>
        );
      })}
      <TokenBlock row={lab.output} cx={W / 2} y={end + 40} />
    </Fig>
  );
}

/** Opening page of a lab: what it does on the left, the picture on the right. */
export const LabSplit = ({ rows, children }: { rows: LabRows; children: React.ReactNode }) => (
  <div className="grid items-center gap-x-8 gap-y-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
    <LabTable rows={rows} />
    {children}
  </div>
);

type LabRows = Pick<Lab, 'problem' | 'keep' | 'change' | 'metric' | 'see'>;

function LabTable({ rows }: { rows: LabRows }) {
  return (
    <Table head={['Trong\u00a0lab\u00a0này', '']} rows={[
      ...(rows.problem ? [['Bài toán', rows.problem]] : []),
      ['Giữ nguyên', rows.keep],
      ['Thay đổi', rows.change],
      ['Đo bằng', rows.metric],
      ['Sẽ thấy', <ul key="see" className="list-disc pl-5" style={{ margin: 0 }}>{rows.see.map((s) => <li key={s} style={{ fontSize: 'inherit', lineHeight: 'inherit', margin: '2px 0' }}>{s}</li>)}</ul>],
    ]} />
  );
}

const LabIntro = ({ lab }: { lab: Lab }) => (
  <LabSplit rows={lab}>
    {lab.fork ? <ForkFigure lab={lab} notes={lab.fork} /> : <LabFigure lab={lab} />}
  </LabSplit>
);

/** Share of sentences translated without a mistake, as printed on the length page of the RNN lab. */
const RNN_SCORES = [
  { t: 'Câu có 1 mệnh đề', scores: [0, 99.7, 100] },
  { t: 'Câu có 2 mệnh đề', scores: [0, 34, 100] },
  { t: 'Câu có 3 mệnh đề', scores: [0, 0.3, 100] },
] as const;

const RNN_MODELS: ReadonlyArray<readonly [string, ToneName]> = [['RNN', 'gray'], ['LSTM', 'red'], ['Transformer', 'green']];

/** One panel per sentence length, one bar per model. */
function RnnSummary() {
  const [top, full, bar, step, panel] = [62, 200, 56, 88, 310];
  const base = top + full;
  return (
    <Fig w={900} h={base + 32} label={`Phần trăm câu dịch đúng mọi từ. ${RNN_SCORES.map(({ t, scores }) => `${t} ${RNN_MODELS.map(([name], i) => `${name} ${scores[i]}%`).join(', ')}`).join('. ')}`}>
      {RNN_SCORES.map(({ t, scores }, k) => (
        <g key={t} transform={`translate(${k * panel}, 0)`}>
          <T x={140} y={16} size={16}>{t}</T>
          <line x1={0} y1={base} x2={280} y2={base} stroke="#CBD5E1" strokeWidth="1.6" />
          {RNN_MODELS.map(([name, tone], i) => {
            const x = 140 + (i - 1) * step;
            const h = (full * scores[i]) / 100;
            return (
              <g key={name}>
                <rect x={x - bar / 2} y={base - h} width={bar} height={h} rx={Math.min(8, h / 2)} fill={TONES[tone].stroke} opacity={0.75} />
                <T x={x} y={base - h - 9} color={TONES[tone].text}>{`${scores[i]}%`}</T>
                <T x={x} y={base + 24} color={TONES[tone].text}>{name}</T>
              </g>
            );
          })}
        </g>
      ))}
    </Fig>
  );
}

/** Both halves of the accuracy and speed lab, as its code pages print them. */
function AccuracySpeedSummary() {
  return (
    <Fig h={214} label="Trả lời ngay đúng 2 trên 100 bài, viết từng bước đúng 41 bài. Giữ mọi token đoán đúng 47.8%, giữ 32 token 47.3%, giữ 4 token 41.6%">
      <T x={215} y={20} size={17} weight={800}>Số bài toán đúng trên 100 bài</T>
      <Bars x={0} y={44} items={[['Trả lời ngay', 2], ['Viết từng bước', 41]]} labelW={130} w={240} h={40} gap={16} full={50} best={1} tone="red" bestTone="green" fmt={String} />
      <T x={690} y={20} size={17} weight={800}>Tỉ lệ đoán đúng từ kế tiếp</T>
      <Bars x={470} y={44} items={[['Giữ mọi token', 47.8], ['Giữ 32 token', 47.3], ['Giữ 4 token', 41.6]]} labelW={130} w={220} h={40} gap={16} full={50} best={[0, 1]} tone="red" bestTone="green" fmt={(v) => `${v}%`} />
    </Fig>
  );
}

type EndBars = {
  rows: ReadonlyArray<readonly [string, number]>;
  /** Indices of the rows drawn in green. The others are red. */
  best: readonly number[];
  /** Length of a full bar and the text after each number. Percentages unless given. */
  full?: number;
  unit?: string;
};

/** Closing page of a lab: one bar per variant. The numbers are the ones its code pages print. */
function end(lead: React.ReactNode, { rows, best, full = 100, unit = '%' }: EndBars) {
  const labelW = Math.max(...rows.map(([t]) => t.length)) * 9.6 + 18;
  const fmt = (v: number) => `${v}${unit}`;
  return slide(lead, (
    <Fig w={labelW + 470} h={rows.length * 42 + 4} max="max-w-2xl" label={rows.map(([t, v]) => `${t} ${fmt(v)}`).join(', ')}>
      <Bars x={0} y={6} items={rows} w={380} h={32} gap={10} labelW={labelW} full={full} best={best} tone="red" bestTone="green" fmt={fmt} />
    </Fig>
  ));
}

const lab = (lead: React.ReactNode, data: Lab) => slide(lead, <LabIntro lab={data} />);

export const LAB_SLIDES = {
  'lab-rnn': lab(<>Ba mô hình cùng dịch một bộ câu. Lab này xem mô hình nào còn dịch đúng khi <B>câu dài ra</B>.</>, {
    input: { t: 'Input', shape: '7 từ', items: ['the', 'fairy', 'sees', 'the', 'black', 'car', '.'] },
    blocks: ['RNN', 'LSTM', 'Transformer'],
    fork: ['đọc từng từ', 'đọc từng từ, có cổng nhớ', 'đọc cả câu cùng lúc'],
    changed: [0, 1, 2],
    output: { t: 'Output', shape: '7 từ', items: ['bà', 'tiên', 'thấy', 'chiếc', 'xe', 'đen', '.'] },
    keep: 'Bộ câu, số bước train và gần bằng số tham số. Cả ba mô hình gọi từ thư viện',
    change: 'RNN, LSTM và Transformer. RNN và LSTM chỉ giao cho Decoder một vector tóm tắt cả câu',
    metric: `${SENTENCES}, với câu có 1, 2 và 3 mệnh đề`,
    see: [
      'Transformer đúng 100% ở cả ba độ dài',
      'LSTM đúng gần 100% với 1 mệnh đề, 34% với 2 mệnh đề, và gần như sai hết với 3 mệnh đề',
      'Với cùng số bước train, RNN chưa dịch trọn vẹn được câu nào',
      'Thời gian train đo trên CPU, và ở đó Transformer lâu hơn LSTM. Lab chưa đo trên GPU',
    ],
  }),
  'lab-decoding': lab(<>Mô hình đã train xong và được giữ nguyên. Lab này chỉ đổi <B>cách chọn từ tiếp theo</B>.</>, {
    input: { t: 'Input', shape: '5 từ', items: ['the', 'girl', 'likes', 'the', 'king'], mark: [2] },
    blocks: ['Transformer đã train xong', 'Cách chọn từ tiếp theo'],
    changed: [1],
    output: { t: 'Output', shape: '5 từ', items: ['cô', 'gái', 'thích', 'ông', 'vua'], mark: [2] },
    problem: 'Một từ có nhiều cách dịch đúng. "likes" là "thích" (40%), "yêu quý" (30%) hoặc "yêu mến" (30%)',
    keep: 'Mô hình và các câu dùng để test',
    change: 'Greedy, Beam Search, Temperature 0.5, 1 và 1.5, rồi thêm Top-p',
    metric: 'Tỉ lệ câu tìm ra bản dịch tốt nhất, rồi tỉ lệ bản dịch hợp lệ khi bốc 1\u00a0000 lần',
    see: [
      'Greedy tìm ra bản dịch có xác suất cao nhất ở 52% số câu, Beam Search ở 90%',
      'Temperature 0.5 chỉ ra 3 bản dịch và đều hợp lệ',
      'Temperature 1.5 ra 281 bản dịch khác nhau, chỉ 69% số lần bốc là hợp lệ. Thêm Top-p 0.9 thì lên lại 100%',
    ],
  }),
  'lab-dropout': lab(<>Chỉ có 200 câu để train nên mô hình dễ học thuộc. Lab này thêm <B>Dropout</B> và <B>Label Smoothing</B>.</>, {
    input: PAIR_IN,
    blocks: ['Transformer của PyTorch', 'Dropout', 'Linear và Softmax', 'Loss có Label Smoothing'],
    changed: [1, 3],
    output: { ...PAIR_OUT, mark: undefined },
    problem: 'Dịch như các lab trước, nhưng tập train chỉ có 200 câu',
    keep: 'Mô hình, 200 câu train và số bước train',
    change: 'Dropout 0, 0.1 và 0.3. Sau đó bỏ Dropout và dùng Label Smoothing 0.1',
    metric: 'Tỉ lệ câu đúng trên câu đã train và câu chưa gặp, và xác suất mô hình gán cho từ nó chọn',
    see: [
      'Cả bốn cách đều đúng 100% trên câu đã train',
      'Trên câu chưa gặp, không có Dropout thì đúng 89.5%, có Dropout thì khoảng 97%',
      'Label Smoothing không làm tăng số câu đúng ở đây, nhưng khi sai mô hình bớt tự tin hơn, từ 75% xuống 53%',
    ],
  }),
  'lab-vocabulary': lab(<>Mô hình chỉ biết các từ có trong <B>từ vựng</B>. Lab này bỏ dần các từ ít gặp rồi xem bản dịch còn đúng bao nhiêu.</>, {
    input: { t: 'Input', shape: '9 từ', items: ['the', 'boy', 'sees', 'the', 'cake', 'because', 'it', 'is', 'small'], mark: [4] },
    blocks: ['Vocabulary', 'Transformer của PyTorch'],
    changed: [0],
    after: { t: 'Sau Vocabulary', shape: 'chỉ giữ 30 từ', items: ['the', 'boy', 'sees', 'the', '<UNK>', 'because', 'it', 'is', 'small'], mark: [4], tone: 'red' },
    output: { t: 'Output', shape: '8 từ', items: ['cậu', 'bé', 'thấy', 'chiếc', 'xe', 'vì', 'nó', 'nhỏ'], mark: [3, 4], tone: 'red' },
    keep: 'Transformer gọi từ thư viện, bộ câu và số bước train',
    change: 'Từ vựng tiếng Anh giữ đủ 40 từ, rồi chỉ giữ 35, 30, 25, 20 từ hay gặp nhất. Từ bị bỏ thành <UNK>',
    metric: SENTENCES,
    see: [
      'Đủ 40 từ thì đúng 100%. Còn 35, 30, 25, 20 từ thì lần lượt khoảng 92%, 65%, 48%, 35%',
      'Câu không chứa <UNK> thì vẫn đúng hết',
      'Với 30 từ, "cake" thành <UNK> và mô hình đoán nhầm thành "chiếc xe"',
    ],
  }),
  'lab-tokenizer-libraries': lab(<>Lab này đưa cùng một câu qua các <B>tokenizer thật</B>, rồi so các token nhận được.</>, {
    input: { t: 'Input', shape: '11 từ', items: ['cậu', 'bé', 'đang', 'tìm', 'chiếc', 'xe', 'màu', 'đen', 'nhưng', 'không', 'thấy'], mark: [0, 7] },
    blocks: ['Tokenizer'],
    changed: [0],
    output: { t: 'Output', shape: '13 token', items: ['c', 'ậu', 'bé', 'đang', 'tìm', 'chiếc', 'xe', 'màu', 'đ', 'en', 'nhưng', 'không', 'thấy'], mark: [0, 1, 8, 9] },
    problem: 'Tách một câu tiếng Anh và một câu tiếng Việt. Lab này không train mô hình dịch nào. Output trong hình là của o200k_base',
    keep: 'Hai câu',
    change: 'BPE, WordPiece, Unigram tự train trên câu tiếng Anh, rồi tokenizer có sẵn của GPT và BERT',
    metric: 'Số token của mỗi câu',
    see: [
      'Câu tiếng Việt thành 40 token với tokenizer của GPT-2, 24 với cl100k_base và 13 với o200k_base',
      'Câu tiếng Anh luôn là 13 token với cả ba',
      'Tokenizer chỉ train trên tiếng Anh gặp chữ "ậ" thì trả về [UNK]',
    ],
  }),
  'lab-preprocessing': lab(<>Lab này <B>làm sạch</B> câu tiếng Anh trước khi dịch, để xem bước đó giúp hay làm mất thông tin.</>, {
    input: { t: 'Input', shape: '7 từ', items: ['the', 'girl', 'is', 'not', 'calling', 'the', 'dog'], mark: [2, 3] },
    blocks: ['Làm sạch văn bản', 'Transformer của PyTorch'],
    changed: [0],
    output: { t: 'Output', shape: '7 từ', items: ['cô', 'gái', 'đang', 'không', 'gọi', 'con', 'chó'], mark: [2, 3] },
    keep: 'Transformer gọi từ thư viện, bộ câu và số bước train',
    change: 'Không làm gì, Stemming, bỏ Stopword',
    metric: SENTENCES,
    see: [
      'Không làm gì thì đúng 100%',
      'Stemming cắt đuôi động từ nên mất thì của câu, còn đúng khoảng 77%',
      'Bỏ Stopword thì mất cả "is" và "not", câu phủ định thành câu khẳng định, còn đúng khoảng 55%',
    ],
  }),
  'lab-positional-encoding': lab(<>Mô hình dịch mỗi từ tiếng Anh sang một từ tiếng Việt. Hai chữ "the" trong câu này phải dịch khác nhau, chỉ có <B>vị trí</B> giúp phân biệt.</>, {
    input: { ...GLOSS_IN, mark: [0, 3] },
    blocks: ['Token Embedding', 'Positional Encoding', 'Encoder của PyTorch', 'Linear và Softmax'],
    changed: [1],
    output: { ...GLOSS_OUT, mark: [0, 3] },
    problem: 'Dịch từng từ một, chưa cần đúng thứ tự tiếng Việt',
    keep: 'Encoder một lớp gọi từ thư viện, dữ liệu và số bước train',
    change: 'Không có vị trí, vị trí sin và cos, vị trí tự học',
    metric: SENTENCES,
    see: [
      'Không có vị trí thì hai chữ "the" luôn nhận cùng một bản dịch, không câu nào đúng',
      'Không có vị trí, đưa một từ từ đầu câu xuống cuối câu thì output của nó vẫn y như cũ',
      'Thêm vị trí thì đúng 100%, sin và cos hay tự học đều như nhau',
    ],
  }),
  'lab-self-attention': lab(<>Dịch đúng "the" và "her" cần nhìn các từ khác. Lab này tự viết <B>Self-Attention</B>.</>, {
    input: GLOSS_IN,
    blocks: ['Token Embedding, giữ cố định', 'Positional Encoding', 'Self-Attention', 'Linear và Softmax'],
    changed: [1, 2],
    output: GLOSS_OUT,
    keep: 'Vector của các từ lấy ngẫu nhiên rồi giữ cố định, để chỉ attention được học',
    change: 'Bật tắt vị trí và attention. Sau đó bỏ Q, K, V, rồi bỏ phép chia cho √d',
    metric: SENTENCES,
    see: [
      'Chỉ có vị trí hoặc chỉ có attention thì không câu nào đúng. Có cả hai thì đúng 100%',
      'Đọc trọng số thì thấy mỗi chữ "the" nhìn danh từ của nó, còn "her" nhìn "girl"',
      'Bỏ Q, K, V thì lùi về 0%. Bỏ phép chia cho √d thì 3 trong 5 lần train không đúng câu nào',
      'Nếu cho cả vector của từ được học, mô hình không có Q, K, V cũng dịch đúng hết bài toán nhỏ này',
    ],
  }),
  'lab-residual': lab(<>Lab này xếp nhiều lớp Self-Attention, rồi bỏ <B>Residual Connection</B> để xem mạng sâu còn học được không.</>, {
    input: { ...GLOSS_IN, mark: undefined },
    blocks: ['Token Embedding và vị trí', 'Self-Attention, nhiều lớp', 'Residual Connection', 'Linear và Softmax'],
    changed: [2],
    output: { ...GLOSS_OUT, mark: undefined },
    keep: 'Dữ liệu, số bước train, và số tham số ở mỗi độ sâu',
    change: '2, 4 rồi 8 lớp, có và không có Residual Connection',
    metric: SENTENCES,
    see: [
      'Có Residual Connection thì cả ba độ sâu đều đúng gần 100%',
      'Bỏ đi thì mạng 2 lớp vẫn học được, còn mạng 4 lớp và 8 lớp không đúng câu nào',
      'Mạng 8 lớp không có Residual Connection viết cùng một từ cho cả câu, vì vector của các từ gần như giống hệt nhau',
    ],
  }),
  'lab-multi-head': lab(<>Lab này chia Self-Attention thành <B>nhiều head</B> mà không thêm tham số nào.</>, {
    input: GLOSS_IN,
    blocks: ['Token Embedding và vị trí', 'Multi-Head Attention', 'Linear và Softmax'],
    changed: [1],
    output: GLOSS_OUT,
    keep: 'Dữ liệu, số chiều của vector và tổng số tham số',
    change: '1, 2, 4 rồi 8 head',
    metric: `${SENTENCES}, 5 lần train, mỗi lần 300 bước`,
    see: [
      'Với 1 head, có lần đúng 100%, có lần chỉ đúng khoảng 10%, tùy lần khởi tạo ngẫu nhiên',
      'Từ 2 head trở lên thì lần nào cũng đúng gần 100%',
      'Các head nhìn vào những từ khác nhau khi dịch chữ "her"',
    ],
  }),
  'lab-activation': lab(<>MLP có ích nhờ <B>hàm kích hoạt</B>. Lab này xem mỗi hàm giúp MLP nhớ được bao nhiêu.</>, {
    input: { t: 'Input', shape: '[batch, 2]', items: ['động từ 5', 'danh từ 17'] },
    blocks: ['Token Embedding', 'Self-Attention', 'MLP', 'Linear và Softmax'],
    changed: [2],
    output: { t: 'Output', shape: '[batch, 8]', items: ['nghĩa 5'] },
    problem: 'Nhớ một bảng bịa ra ngẫu nhiên. Mỗi cặp động từ và danh từ có một trong 8 nghĩa, tất cả 3\u00a0072 cặp',
    keep: 'Embedding, attention và số bước train',
    change: 'Không có MLP, MLP không có hàm kích hoạt, rồi sigmoid, tanh, ReLU, GELU, SwiGLU',
    metric: 'Tỉ lệ cặp nhớ đúng',
    see: [
      'MLP không có hàm kích hoạt nhớ khoảng 80%, không hơn việc bỏ hẳn MLP',
      'Tanh, ReLU, GELU và SwiGLU đều nhớ gần 100%',
      'Sigmoid nhớ khoảng 93%, tăng learning rate thì lên khoảng 97%',
    ],
  }),
  'lab-seq2seq': lab(<>Dịch từng từ cho ra "con đen chó". Lab này thêm <B>Decoder</B> để viết đúng thứ tự.</>, {
    input: PAIR_IN,
    decoder: { row: TARGET_IN, cross: 0 },
    blocks: ['Decoder', 'Linear và Softmax'],
    changed: [0],
    output: PAIR_OUT,
    keep: 'Bộ câu, số bước train và gần bằng số tham số',
    change: 'Chỉ có Encoder, rồi Encoder kèm Decoder',
    metric: `${SENTENCES}, khi mô hình tự viết từng từ`,
    see: [
      'Chỉ có Encoder thì đúng 7.5% số câu, đó là những câu có số từ và thứ tự từ giống hệt tiếng Anh',
      'Thêm Decoder thì đúng 100%, kể cả câu phải đổi thứ tự hoặc thêm từ',
    ],
  }),
  'lab-mask': lab(<>Lab này bỏ <B>Causal Mask</B> để xem chuyện gì xảy ra khi Decoder nhìn thấy đáp án.</>, {
    input: PAIR_IN,
    decoder: { row: TARGET_IN, cross: 1 },
    blocks: ['Masked Self-Attention', 'Encoder-Decoder Attention và MLP', 'Linear và Softmax'],
    changed: [0],
    output: { ...PAIR_OUT, mark: undefined },
    keep: 'Mô hình, dữ liệu và số bước train',
    change: 'Có mask và không có mask',
    metric: 'Tỉ lệ từ đúng khi được cho sẵn đáp án, và tỉ lệ câu đúng khi tự viết từng từ',
    see: [
      'Khi được cho sẵn đáp án, cả hai mô hình đều đúng 100% số từ',
      'Khi tự viết, mô hình có mask đúng 100% số câu, mô hình không có mask chỉ đúng khoảng 2%',
      'Với câu đúng là "cậu bé gọi con chó to", mô hình không có mask viết "con chó gọi cậu bé to"',
    ],
  }),
  'lab-normalization': lab(<>Lab này thử bỏ, thay và dời chỗ <B>Normalization</B>, ở hai mức learning rate.</>, {
    input: GLOSS_IN,
    blocks: ['Token Embedding và vị trí', 'Attention và MLP', 'Normalization', 'Linear và Softmax'],
    changed: [2],
    output: GLOSS_OUT,
    keep: 'Mạng 6 lớp, dữ liệu và số bước train',
    change: 'Không có, Post-LN, Pre-LN, RMSNorm. Learning rate 0.01 và 0.03. Cuối cùng thêm warmup cho Post-LN',
    metric: SENTENCES,
    see: [
      'Learning rate 0.01 thì cả ba cách đều học được, kể cả khi không có Normalization',
      'Learning rate 0.03 thì chỉ còn Pre-LN và RMSNorm học được',
      'Post-LN đúng lại 100% nếu tăng dần learning rate trong 80 bước đầu',
    ],
  }),
  'lab-tokenization': lab(<>Từ "followed" không có trong tập train, nhưng "follows" và đuôi "ed" thì có. Lab này thay <B>cách tách từ</B>.</>, {
    input: { t: 'Input', shape: '6 từ', items: ['the', 'girl', 'followed', 'the', 'black', 'dog'], mark: [2] },
    blocks: ['Tokenizer', 'Transformer của PyTorch'],
    changed: [0],
    output: { t: 'Output', shape: '7 từ', items: ['cô', 'gái', 'đã', 'theo', 'con', 'chó', 'đen'], mark: [2, 3] },
    problem: 'Động từ có thêm các đuôi, như "follows", "following", "followed"',
    keep: 'Transformer gọi từ thư viện, bộ câu và số bước train',
    change: 'Tách theo từ, theo ký tự, BPE với ba cỡ từ vựng và Unigram',
    metric: 'Tỉ lệ câu đúng trên câu có dạng động từ mới, và số token của mỗi câu',
    see: [
      'Tách theo từ thì từ mới thành <UNK>, không câu nào đúng',
      'Tách theo ký tự đúng 62%, nhưng mỗi câu dài khoảng 48 token',
      'BPE 90 dòng đúng khoảng 90%, mỗi câu chỉ khoảng 14 token',
      'BPE 200 dòng tụt còn khoảng 8%. Unigram 55 dòng đúng khoảng 99%',
    ],
  }),
  'lab-decoder-only': lab(<>Lab này bỏ Encoder. Câu tiếng Anh và câu tiếng Việt nối thành một dãy, rồi thêm <B>KV Cache</B> để sinh nhanh hơn.</>, {
    input: { t: 'Input', shape: '[batch, 13]', items: ['the', 'girl', 'sees', 'the', 'black', 'dog', '<SEP>', 'cô', 'gái', 'thấy', 'con', 'chó', 'đen'] },
    blocks: ['Token Embedding và vị trí', 'Masked Self-Attention có KV Cache', 'MLP', 'Linear và Softmax'],
    changed: [1],
    output: { t: 'Output', shape: '[batch, 13, vocab]', items: ['·', '·', '·', '·', '·', '·', 'cô', 'gái', 'thấy', 'con', 'chó', 'đen', '<EOS>'] },
    problem: 'Nối câu tiếng Anh, <SEP> rồi câu tiếng Việt. Ô "·" không tính vào loss',
    keep: 'Bộ câu và cách chấm của lab Encoder-Decoder',
    change: 'Thay hai nửa bằng một dãy khối Decoder. Sau đó bật và tắt KV Cache',
    metric: 'Tỉ lệ câu đúng, và thời gian sinh 50, 200, 500 token',
    see: [
      'Không có Encoder, mô hình vẫn dịch đúng 100%',
      'Có cache hay không thì output giống hệt nhau',
      'Sinh 50 token, cache nhanh hơn khoảng 3 lần. Sinh 500 token, nhanh hơn khoảng 16 lần',
    ],
  }),
  'lab-position': lab(<>Lab này train trên câu ngắn rồi test trên câu dài hơn, để so sánh các cách ghi <B>vị trí</B>.</>, {
    input: { t: 'Input', shape: '[batch, n]', items: ['the', 'girl', 'sees', 'the', 'dog', '.', 'the', 'king', '…'] },
    blocks: ['Token Embedding', 'Mã hóa vị trí', 'Self-Attention', 'MLP', 'Linear và Softmax'],
    changed: [1, 2],
    output: { t: 'Output', shape: '[batch, n, vocab]', items: ['cô', 'gái', 'thấy', 'con', 'chó', '.', 'ông', 'vua', '…'] },
    keep: 'Số lớp, số chiều của vector và số bước train',
    change: 'Vị trí học được, sin và cos, RoPE. Sau đó cho 8 head dùng chung 8, 2 rồi 1 cặp Key, Value',
    metric: 'Tỉ lệ câu đúng. Train câu có 1 và 2 mệnh đề, test thêm câu có 3 mệnh đề',
    see: [
      'Câu dài như lúc train thì cả ba cách đều đúng gần hết',
      'Câu 3 mệnh đề thì vị trí tự học đúng khoảng 9%, sin và cos khoảng 22%, RoPE khoảng 93%',
      'Dùng chung một cặp Key, Value thì cache nhỏ đi 8 lần, câu 1 mệnh đề vẫn đúng 100%',
    ],
  }),
  'lab-accuracy-speed': lab(<>Lab này lấy một mô hình thật và thử cả hai hướng của bài trước, <B>chính xác hơn</B> rồi <B>nhanh hơn</B>. Không phải train lại gì.</>, {
    input: { t: 'Input', shape: 'một bài toán GSM8K', items: ['Janet', '’s', 'ducks', 'lay', '16', 'eggs', 'per', 'day', '…'] },
    blocks: ['Câu yêu cầu trong prompt', 'Attention của Qwen2.5-0.5B', 'Các phần còn lại của mô hình'],
    changed: [0, 1],
    output: { t: 'Output', shape: 'lời giải và đáp số', items: ['…', 'Answer', ':', '18'], mark: [3] },
    problem: '100 bài đầu của tập test GSM8K, rồi văn bản Wikipedia trong WikiText-2',
    keep: 'Trọng số của mô hình',
    change: 'Phần đầu đổi câu yêu cầu, trả lời ngay hoặc viết từng bước. Phần sau cho mỗi token chỉ giữ k token có điểm cao nhất',
    metric: 'Số bài đúng, số token phải sinh, và tỉ lệ đoán đúng từ kế tiếp',
    see: [
      'Bắt trả lời ngay thì đúng 2 trên 100 bài. Cho viết từng bước thì đúng 41, nhưng mỗi bài phải sinh khoảng 287 token thay vì 4',
      'Trong 1\u00a0024 token, chỉ giữ 32 thì đoán đúng 47.3%, so với 47.8% khi giữ hết. Giữ 4 thì còn 41.6%',
      'Nhìn 128\u00a0000 token lâu hơn nhìn 2\u00a0048 token hơn 100 lần, tính riêng phép attention',
    ],
  }),
  'lab-accuracy-speed-end': slide(<>Viết từng bước thì đúng hơn nhiều nhưng tốn thêm token. Chỉ giữ vài chục token có điểm cao thì gần như <B>không mất gì</B>, cho tới khi giữ quá ít.</>, <AccuracySpeedSummary />),
  'lab-rnn-end': slide(<>Câu ngắn thì LSTM gần ngang. Câu dài ra thì Transformer <B>dịch tốt hơn hẳn</B>.</>, <RnnSummary />),
  'lab-vocabulary-end': end(<>Từ vựng càng nhỏ thì càng nhiều từ thành {'<UNK>'}, và bản dịch <B>càng sai</B>.</>, {
    rows: [['Giữ 40 từ', 100], ['Giữ 35 từ', 92], ['Giữ 30 từ', 65.2], ['Giữ 25 từ', 47.8], ['Giữ 20 từ', 34.8]], best: [0],
  }),
  'lab-tokenizer-libraries-end': end(<>Cùng một câu tiếng Việt, tokenizer mới hơn cắt ra <B>ít token hơn</B>.</>, {
    rows: [['GPT-2', 40], ['cl100k_base', 24], ['o200k_base', 13]], best: [2], full: 40, unit: ' token',
  }),
  'lab-tokenization-end': end(<>Token <B>dài vừa phải</B> thì dịch được cả từ chưa gặp.</>, {
    rows: [['Theo từ', 0], ['Theo ký tự', 62], ['BPE 35 dòng', 87.7], ['BPE 90 dòng', 90.3], ['BPE 200 dòng', 8.3], ['Unigram 55 dòng', 99.3]], best: [3, 5],
  }),
  'lab-preprocessing-end': end(<>Với Transformer, làm sạch câu như trước đây <B>làm mất thông tin</B>.</>, {
    rows: [['Để nguyên câu', 100], ['Stemming', 77.2], ['Bỏ Stopword', 55.4]], best: [0],
  }),
  'lab-embedding-end': end(<>Các từ gần nghĩa nằm gần nhau là nhờ <B>huấn luyện</B>.</>, {
    rows: [['Ngẫu nhiên, 3 số', 1], ['Ngẫu nhiên, 768 số', 0], ['BERT, 768 số', 12]], best: [2], full: 12, unit: ' từ',
  }),
  'lab-positional-encoding-end': end(<>Có vị trí thì mô hình mới <B>phân biệt được</B> hai chữ "the".</>, {
    rows: [['Không có vị trí', 0], ['Vị trí sin và cos', 100], ['Vị trí tự học', 100]], best: [1, 2],
  }),
  'lab-self-attention-end': end(<>Cần cả vị trí lẫn <B>Q, K, V</B> thì mỗi từ mới tìm đúng từ nó cần.</>, {
    rows: [['Chỉ có vị trí', 0], ['Chỉ có attention', 0], ['Có cả hai', 100], ['Bỏ Q, K, V', 0]], best: [2],
  }),
  'lab-residual-end': end(<>Mạng sâu chỉ học được khi có <B>Residual Connection</B>.</>, {
    rows: [['2 lớp, có', 99.9], ['2 lớp, không', 99.5], ['4 lớp, có', 100], ['4 lớp, không', 0], ['8 lớp, có', 99.9], ['8 lớp, không', 0]], best: [0, 2, 4],
  }),
  'lab-multi-head-end': end(<>Nhiều head thì kết quả <B>ổn định hơn</B> giữa các lần train.</>, {
    rows: [['1 head', 9.7], ['2 head', 100], ['4 head', 97.6], ['8 head', 99.8]], best: [1, 2, 3],
  }),
  'lab-activation-end': end(<>MLP chỉ có ích khi có <B>hàm kích hoạt</B>.</>, {
    rows: [['Không có MLP', 79.4], ['Không kích hoạt', 79.6], ['Sigmoid', 92.6], ['Tanh', 99.6], ['GELU', 99.7], ['ReLU', 99.9], ['SwiGLU', 100]], best: [2, 3, 4, 5, 6],
  }),
  'lab-seq2seq-end': end(<>Có Decoder thì mô hình tự chọn được <B>thứ tự và số từ</B>.</>, {
    rows: [['Chỉ có Encoder', 7.5], ['Encoder và Decoder', 100]], best: [1],
  }),
  'lab-decoding-end': end(<>Cùng một mô hình, đổi <B>cách chọn từ</B> là đổi bản dịch.</>, {
    rows: [['Greedy', 52], ['Beam Search', 90]], best: [1],
  }),
  'lab-mask-end': end(<>Không có mask thì mô hình <B>chép đáp án</B> chứ không học dịch.</>, {
    rows: [['Cho sẵn, có mask', 100], ['Cho sẵn, không mask', 100], ['Tự viết, có mask', 100], ['Tự viết, không mask', 2.2]], best: [0, 2],
  }),
  'lab-normalization-end': end(<>Learning rate lớn thì <B>chỗ đặt Normalization</B> rất quan trọng.</>, {
    rows: [['Không có', 0], ['Post-LN', 0], ['Post-LN và warmup', 100], ['Pre-LN', 100], ['Pre-LN với RMSNorm', 98.6]], best: [2, 3, 4],
  }),
  'lab-dropout-end': end(<>Khi có ít dữ liệu, <B>Dropout</B> giúp dịch câu mới tốt hơn.</>, {
    rows: [['Không thêm gì', 89.5], ['Dropout 0.1', 96.5], ['Dropout 0.3', 97.2], ['Label Smoothing 0.1', 88.8]], best: [1, 2],
  }),
  'lab-decoder-only-end': end(<>Câu càng dài thì <B>KV Cache</B> càng có lợi.</>, {
    rows: [['Sinh 50 token', 3.2], ['Sinh 200 token', 8.5], ['Sinh 500 token', 15.9]], best: [0, 1, 2], full: 16, unit: ' lần',
  }),
  'lab-position-end': end(<>Khi câu dài hơn lúc train, <B>RoPE</B> vẫn dịch đúng gần hết.</>, {
    rows: [['Vị trí tự học', 8.5], ['Vị trí sin và cos', 21.5], ['RoPE', 92.5]], best: [2],
  }),
};
