// First page of the Code Labs of chapter 1.5: input, output, the one part that changes, what to expect.
// Every lab reuses one sentence, so the reader only has to look at the part that changed.
import { Arrow, B, Box, chainH, DARK_INK, Down, Fig, MUTED, slide, Table, type ToneName } from './kit';

type Row = { t: string; shape: string; items: readonly string[]; mark?: readonly number[] };
type Lab = {
  input: Row;
  /** Encoder-Decoder labs: words already translated enter `blocks[0]`, the Encoder output enters `blocks[cross]`. */
  decoder?: { row: Row; cross: number };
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

const FR = ['la', 'fille', 'voit', 'le', 'chien', 'et', 'il', 'la', 'cherche'];
const GLOSS = ['the', 'girl', 'sees', 'the', 'dog', 'and', 'it', 'her', 'seeks'];
const EN = ['the', 'girl', 'sees', 'the', 'dog', 'and', 'it', 'seeks', 'her'];

const SENTENCES = 'Tỉ lệ câu đúng hoàn toàn trên câu chưa gặp lúc train';
const GLOSS_IN: Row = { t: 'Input', shape: '[batch, 9]', items: FR, mark: [6, 7] };
const GLOSS_OUT: Row = { t: 'Output', shape: '[batch, 9, vocab]', items: GLOSS, mark: [6, 7] };
const PAIR_IN: Row = { t: 'Input', shape: '[batch, 9]', items: FR };
const TARGET_IN: Row = { t: 'Từ đã dịch', shape: '[batch, 10]', items: ['<EOS>', ...EN] };
const PAIR_OUT: Row = { t: 'Output', shape: '[batch, 10, vocab]', items: [...EN, '<EOS>'], mark: [7, 8] };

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
          return <Box key={k} x={at} y={y + 24 + r * (TH + RG)} w={chipW(t)} h={TH} rx={11} t={t} size={14.5} tone={row.mark?.includes(k) ? MARK : t === '<EOS>' ? 'orange' : 'plain'} />;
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
  const end = chain + chainH(lab.blocks.length, BH, GAP);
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
        const y = chain + i * (BH + GAP);
        const on = lab.changed.includes(i);
        return (
          <g key={b}>
            <Box x={x} y={y} w={w} h={BH} t={b} size={Math.min(15, (w - 18) / (b.length * 0.6))} tone={on ? 'orange' : 'gray'} strong={on} />
            <Down x={mid} y1={y + BH + 3} y2={i < lab.blocks.length - 1 ? y + BH + GAP - 3 : end + 28} />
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

const lab = (lead: React.ReactNode, data: Lab) => slide(lead, <LabIntro lab={data} />);

export const LAB_SLIDES = {
  'lab-rnn': lab(<>Ba mô hình cùng dịch một bộ câu. Lab này xem mô hình nào còn dịch đúng khi <B>câu dài ra</B>.</>, {
    input: { t: 'Input', shape: '7 từ', items: ['la', 'femme', 'ne', 'regarde', 'pas', 'le', 'livre'] },
    blocks: ['RNN', 'LSTM', 'Transformer'],
    fork: ['đọc từng từ', 'đọc từng từ, có cổng nhớ', 'đọc cả câu cùng lúc'],
    changed: [0, 1, 2],
    output: { t: 'Output', shape: '7 từ', items: ['the', 'woman', 'does', 'not', 'watch', 'the', 'book'] },
    keep: 'Bộ câu, số bước train và gần bằng số tham số. Cả ba mô hình gọi từ thư viện',
    change: 'RNN, LSTM và Transformer. RNN và LSTM chỉ giao cho Decoder một vector tóm tắt cả câu',
    metric: `${SENTENCES}, với câu có 1, 2 và 3 mệnh đề`,
    see: [
      'Transformer đúng 100% ở cả ba độ dài',
      'LSTM đúng khoảng 96% với 1 mệnh đề, 33% với 2 mệnh đề, và gần như sai hết với 3 mệnh đề',
      'Với cùng số bước train, RNN chưa dịch trọn vẹn được câu nào, chỉ đúng khoảng 47% số từ ở câu ngắn nhất',
      'Các số này đo trên CPU, và ở đó Transformer train lâu hơn LSTM. Lab chưa đo trên GPU',
    ],
  }),
  'lab-decoding': lab(<>Mô hình đã train xong và được giữ nguyên. Lab này chỉ đổi <B>cách chọn từ tiếp theo</B>.</>, {
    input: { t: 'Input', shape: '6 từ', items: ['la', 'pomme', 'verte', 'cherche', 'le', 'gâteau'], mark: [3] },
    blocks: ['Transformer đã train xong', 'Cách chọn từ tiếp theo'],
    changed: [1],
    output: { t: 'Output', shape: '6 từ', items: ['the', 'green', 'apple', 'seeks', 'the', 'cake'], mark: [3] },
    problem: 'Một từ có nhiều cách dịch đúng. "cherche" là "seeks" (40%), "is seeking" (30%) hoặc "is looking for" (30%)',
    keep: 'Mô hình và các câu dùng để test',
    change: 'Greedy, Beam Search, Temperature 0.5, 1 và 1.5, rồi thêm Top-k và Top-p',
    metric: 'Tỉ lệ bản dịch hợp lệ, và số bản dịch khác nhau khi sinh 10 lần',
    see: [
      'Greedy luôn viết cùng một câu, và chỉ ra bản dịch có xác suất cao nhất ở khoảng 43% số câu. Beam Search được khoảng 80%',
      'Temperature 1 cho gần 4 bản dịch khác nhau, khoảng 96% là hợp lệ',
      'Temperature 1.5 thì chỉ còn khoảng 48% hợp lệ. Thêm Top-p 0.9 thì lên lại 99%',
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
      'Trên câu chưa gặp, không có Dropout thì đúng khoảng 82%, Dropout 0.1 đúng khoảng 92%, Dropout 0.3 đúng khoảng 90%',
      'Label Smoothing không làm tăng số câu đúng ở đây, nhưng khi sai mô hình bớt tự tin hơn, từ khoảng 80% xuống 61%',
    ],
  }),
  'lab-vocabulary': lab(<>Mô hình chỉ biết các từ có trong <B>từ vựng</B>. Lab này bỏ dần các từ ít gặp rồi xem bản dịch còn đúng bao nhiêu.</>, {
    input: { t: 'Input', shape: '9 từ', items: ['le', 'gâteau', 'cherche', 'la', 'voiture', 'car', 'il', 'est', 'blanc'], mark: [1, 4] },
    blocks: ['Vocabulary', 'Transformer của PyTorch'],
    changed: [0],
    output: { t: 'Output', shape: '9 từ', items: ['the', 'cake', 'seeks', 'the', 'car', 'because', 'it', 'is', 'white'], mark: [1, 4] },
    keep: 'Transformer gọi từ thư viện, bộ câu và số bước train',
    change: 'Từ vựng tiếng Pháp giữ 35, 30, 25, 20 rồi 15 từ hay gặp nhất. Từ bị bỏ thành <UNK>',
    metric: SENTENCES,
    see: [
      'Đủ 35 từ thì đúng 100%. Còn 30, 25, 20, 15 từ thì lần lượt khoảng 77%, 53%, 27%, 10%',
      'Câu không chứa <UNK> thì vẫn đúng hết',
      'Với 30 từ, "voiture" thành <UNK> và mô hình đoán nhầm là "apple"',
    ],
  }),
  'lab-tokenizer-libraries': lab(<>Lab này đưa cùng một câu qua các <B>tokenizer thật</B>, rồi so các mảnh nhận được.</>, {
    input: { t: 'Input', shape: '11 từ', items: ['cậu', 'bé', 'đang', 'tìm', 'chiếc', 'xe', 'màu', 'đen', 'nhưng', 'không', 'thấy'], mark: [0, 7] },
    blocks: ['Tokenizer'],
    changed: [0],
    output: { t: 'Output', shape: '13 token', items: ['c', 'ậu', 'bé', 'đang', 'tìm', 'chiếc', 'xe', 'màu', 'đ', 'en', 'nhưng', 'không', 'thấy'], mark: [0, 1, 8, 9] },
    problem: 'Tách ba câu tiếng Việt, tiếng Pháp và tiếng Anh. Lab này không train mô hình nào. Output trong hình là của o200k_base',
    keep: 'Ba câu',
    change: 'BPE, WordPiece, Unigram tự train trên câu tiếng Pháp, rồi tokenizer có sẵn của GPT và BERT',
    metric: 'Số token của mỗi câu',
    see: [
      'Câu tiếng Việt thành 40 token với tokenizer của GPT-2, 24 với cl100k_base và 13 với o200k_base',
      'Câu tiếng Anh luôn là 13 token với cả ba',
      'Tokenizer chỉ train trên tiếng Pháp gặp chữ "ậ" thì trả về [UNK]',
    ],
  }),
  'lab-preprocessing': lab(<>Lab này <B>làm sạch</B> câu tiếng Pháp trước khi dịch, để xem bước đó giúp hay làm mất thông tin.</>, {
    input: { t: 'Input', shape: '8 từ', items: ['le', 'gâteau', 'ne', 'regarde', 'pas', 'la', 'petite', 'voiture'], mark: [2, 4] },
    blocks: ['Làm sạch văn bản', 'Transformer của PyTorch'],
    changed: [0],
    output: { t: 'Output', shape: '8 từ', items: ['the', 'cake', 'does', 'not', 'watch', 'the', 'small', 'car'], mark: [2, 3] },
    keep: 'Transformer gọi từ thư viện, bộ câu và số bước train',
    change: 'Không làm gì, viết thường và bỏ dấu, Stemming, bỏ Stopword',
    metric: SENTENCES,
    see: [
      'Không làm gì thì đúng 100%',
      'Stemming cắt đuôi động từ nên mất thì của câu, chỉ còn đúng khoảng 30%',
      'Bỏ Stopword thì mất cả "ne" và "pas", câu phủ định thành câu khẳng định, còn đúng khoảng 52%',
      'Viết thường và bỏ dấu không ảnh hưởng ở đây, vì bộ câu này không có hai từ nào chỉ khác nhau ở dấu',
    ],
  }),
  'lab-positional-encoding': lab(<>Mô hình dịch mỗi từ tiếng Pháp sang một từ tiếng Anh. Hai chữ "la" trong câu này khác nghĩa nhau, chỉ có <B>vị trí</B> giúp phân biệt.</>, {
    input: { ...GLOSS_IN, mark: [0, 7] },
    blocks: ['Token Embedding', 'Positional Encoding', 'Encoder của PyTorch', 'Linear và Softmax'],
    changed: [1],
    output: { ...GLOSS_OUT, mark: [0, 7] },
    problem: 'Dịch từng từ một, chưa cần đúng thứ tự tiếng Anh',
    keep: 'Encoder một lớp gọi từ thư viện, dữ liệu và số bước train',
    change: 'Không có vị trí, vị trí sin và cos, vị trí tự học',
    metric: SENTENCES,
    see: [
      'Không có vị trí thì hai chữ "la" luôn nhận cùng một bản dịch, chỉ khoảng 54% số câu đúng',
      'Không có vị trí, đảo thứ tự từ thì output chỉ đảo theo',
      'Thêm vị trí thì đúng 100%, sin và cos hay tự học đều như nhau',
    ],
  }),
  'lab-self-attention': lab(<>Dịch đúng "il" và "la" cần nhìn các từ khác. Lab này tự viết <B>Self-Attention</B>.</>, {
    input: GLOSS_IN,
    blocks: ['Token Embedding, giữ cố định', 'Positional Encoding', 'Self-Attention', 'Linear và Softmax'],
    changed: [1, 2],
    output: GLOSS_OUT,
    keep: 'Vector của các từ lấy ngẫu nhiên rồi giữ cố định, để chỉ attention được học',
    change: 'Bật tắt vị trí và attention. Sau đó bỏ Q, K, V, rồi bỏ phép chia cho √d',
    metric: `${SENTENCES}, trung bình 5 lần train`,
    see: [
      'Chỉ có vị trí thì đúng khoảng 35% số câu, chỉ có attention thì khoảng 42%',
      'Có cả hai thì đúng khoảng 71%',
      'Bỏ Q, K, V thì lùi về khoảng 35%, bỏ phép chia cho √d thì còn khoảng 49%',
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
      'Bỏ đi thì mạng 2 lớp vẫn học được, mạng 4 lớp chỉ đúng khoảng 1%, mạng 8 lớp không đúng câu nào',
      'Không có Residual Connection, vector của các từ gần như giống hệt nhau ngay từ trước khi train',
    ],
  }),
  'lab-multi-head': lab(<>Lab này chia Self-Attention thành <B>nhiều head</B> mà không thêm tham số nào.</>, {
    input: GLOSS_IN,
    blocks: ['Token Embedding và vị trí', 'Multi-Head Attention', 'Linear và Softmax'],
    changed: [1],
    output: GLOSS_OUT,
    keep: 'Dữ liệu, số chiều của vector và tổng số tham số',
    change: '1, 2, 4 rồi 8 head',
    metric: `${SENTENCES}, sau 300 và 1000 bước train`,
    see: [
      'Nhiều head hơn thì học nhanh hơn. Sau 300 bước, 1 head đúng khoảng 87% số câu, 8 head đúng 100%',
      'Sau 1000 bước, từ 2 head trở lên đều đúng 100%, 1 head đúng khoảng 95%',
      'Với 1 head, kết quả phụ thuộc nhiều vào lần khởi tạo ngẫu nhiên',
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
    metric: 'Tỉ lệ cặp nhớ đúng, mỗi hàm dùng learning rate tốt nhất của nó',
    see: [
      'MLP không có hàm kích hoạt nhớ khoảng 82%, gần như không hơn việc bỏ hẳn MLP',
      'Tanh, ReLU, GELU và SwiGLU đều nhớ gần 100%',
      'Sigmoid nhớ khoảng 98% nhưng cần learning rate lớn hơn',
    ],
  }),
  'lab-seq2seq': lab(<>Dịch từng từ cho ra "it her seeks". Lab này thêm <B>Decoder</B> để viết đúng thứ tự.</>, {
    input: PAIR_IN,
    decoder: { row: TARGET_IN, cross: 0 },
    blocks: ['Decoder', 'Linear và Softmax'],
    changed: [0],
    output: PAIR_OUT,
    keep: 'Bộ câu, số bước train và gần bằng số tham số',
    change: 'Chỉ có Encoder, rồi Encoder kèm Decoder',
    metric: `${SENTENCES}, khi mô hình tự viết từng từ`,
    see: [
      'Chỉ có Encoder thì đúng 11% số câu, đó là những câu có thứ tự từ giống hệt tiếng Anh',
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
      'Khi tự viết, mô hình có mask đúng 100% số câu, mô hình không có mask chỉ đúng khoảng 17%',
      'Mô hình không có mask viết "the king watches the girl watches the girl"',
    ],
  }),
  'lab-normalization': lab(<>Lab này thử bỏ, thay và dời chỗ <B>Normalization</B>, ở hai mức learning rate.</>, {
    input: GLOSS_IN,
    blocks: ['Token Embedding và vị trí', 'Attention và MLP', 'Normalization', 'Linear và Softmax'],
    changed: [2],
    output: GLOSS_OUT,
    keep: 'Mạng 6 lớp, dữ liệu và số bước train',
    change: 'Không có, Post-LN, Pre-LN, RMSNorm. Learning rate 0.01 và 0.03. Cuối cùng thêm warmup cho Post-LN',
    metric: `Loss lúc train và ${SENTENCES.toLowerCase()}`,
    see: [
      'Learning rate 0.01 thì cả bốn cách đều học được, kể cả khi không có Normalization',
      'Learning rate 0.03 thì loss bị nổ nếu không có Normalization, còn Post-LN không học được',
      'Pre-LN và RMSNorm vẫn đúng khoảng 90%',
      'Post-LN học lại được, đúng khoảng 99%, nếu tăng dần learning rate trong 80 bước đầu',
    ],
  }),
  'lab-tokenization': lab(<>Từ "cherchera" không có trong tập train, nhưng "cherche" và đuôi "era" thì có. Lab này thay <B>cách tách từ</B>.</>, {
    input: { t: 'Input', shape: '5 từ', items: ['la', 'fille', 'cherchera', 'le', 'chien'], mark: [2] },
    blocks: ['Tokenizer', 'Transformer của PyTorch'],
    changed: [0],
    output: { t: 'Output', shape: '6 từ', items: ['the', 'girl', 'will', 'seek', 'the', 'dog'], mark: [2, 3] },
    problem: 'Thêm đuôi thì vào động từ, như "cherche", "cherchait", "cherchera"',
    keep: 'Transformer gọi từ thư viện, bộ câu và số bước train',
    change: 'Tách theo từ, theo ký tự, WordPiece, BPE với ba cỡ từ vựng và Unigram với hai cỡ',
    metric: 'Tỉ lệ câu đúng trên câu có dạng động từ mới, và số token của mỗi câu',
    see: [
      'Tách theo từ thì từ mới thành <UNK>, gần như không câu nào đúng',
      'Tách theo ký tự đúng khoảng 56%, nhưng mỗi câu dài khoảng 50 token',
      'BPE với từ vựng vừa phải đúng khoảng 73%, mỗi câu chỉ khoảng 18 token',
      'Từ vựng quá lớn thì BPE lại sai như tách theo từ, còn Unigram tụt từ khoảng 93% xuống 24%',
    ],
  }),
  'lab-decoder-only': lab(<>Lab này bỏ Encoder. Câu Pháp và câu Anh nối thành một dãy, rồi thêm <B>KV Cache</B> để sinh nhanh hơn.</>, {
    input: { t: 'Input', shape: '[batch, 11]', items: ['la', 'fille', 'voit', 'le', 'chien', '<SEP>', 'the', 'girl', 'sees', 'the', 'dog'] },
    blocks: ['Token Embedding và vị trí', 'Masked Self-Attention có KV Cache', 'MLP', 'Linear và Softmax'],
    changed: [1],
    output: { t: 'Output', shape: '[batch, 11, vocab]', items: ['·', '·', '·', '·', '·', 'the', 'girl', 'sees', 'the', 'dog', '<EOS>'] },
    problem: 'Nối câu Pháp, <SEP> rồi câu Anh. Ô "·" không tính vào loss',
    keep: 'Bộ câu và cách chấm của lab Encoder-Decoder',
    change: 'Thay hai nửa bằng một dãy khối Decoder. Sau đó bật và tắt KV Cache',
    metric: 'Tỉ lệ câu đúng, và thời gian sinh 50, 200, 500 token',
    see: [
      'Không có Encoder, mô hình vẫn dịch đúng',
      'Có cache hay không thì output giống hệt nhau',
      'Sinh 50 token, cache nhanh hơn khoảng 3 lần. Sinh 500 token, nhanh hơn khoảng 17 lần',
    ],
  }),
  'lab-position': lab(<>Lab này train trên câu ngắn rồi test trên câu dài hơn, để so sánh các cách ghi <B>vị trí</B>.</>, {
    input: { t: 'Input', shape: '[batch, n]', items: ['la', 'fille', 'voit', 'le', 'chien', '.', 'le', 'roi', '…'] },
    blocks: ['Token Embedding', 'Mã hóa vị trí', 'Self-Attention', 'MLP', 'Linear và Softmax'],
    changed: [1, 2],
    output: { t: 'Output', shape: '[batch, n, vocab]', items: ['the', 'girl', 'sees', 'the', 'dog', '.', 'the', 'king', '…'] },
    keep: 'Số lớp, số chiều của vector và số bước train',
    change: 'Vị trí học được, sin và cos, RoPE. Sau đó cho 8 head dùng chung 8, 2 rồi 1 cặp Key, Value',
    metric: 'Tỉ lệ câu đúng. Train câu có 1 và 2 mệnh đề, test thêm câu có 3 mệnh đề',
    see: [
      'Câu dài như lúc train thì cả ba cách đều đúng gần hết',
      'Câu 3 mệnh đề thì vị trí học được đúng khoảng 8%, sin và cos khoảng 15%, RoPE khoảng 80%',
      'Dùng chung một cặp Key, Value thì cache nhỏ đi 8 lần, câu 1 mệnh đề vẫn đúng 100%',
    ],
  }),
};
