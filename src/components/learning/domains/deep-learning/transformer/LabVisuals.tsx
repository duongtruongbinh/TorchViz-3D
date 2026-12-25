// First page of the ten Code Labs of chapter 1.5: input, output, the one part that changes, what to expect.
// Every lab reuses one sentence, so the reader only has to look at the part that changed.
import { Arrow, B, Box, Chain, chainH, Down, Fig, MUTED, slide, T, Table, Tokens, type ToneName } from './kit';

type Row = { t: string; shape: string; items: readonly string[]; mark?: readonly number[] };
type Lab = {
  input: Row;
  /** Encoder-Decoder labs: words already translated enter `blocks[0]`, the Encoder output enters `blocks[cross]`. */
  decoder?: { row: Row; cross: number };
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
const X0 = 164;
const SPAN = 706;
const CX = X0 + SPAN / 2;
const BW = 340;

function TokenRow({ row, y }: { row: Row; y: number }) {
  const gap = 6;
  const w = Math.min(120, (SPAN - gap * (row.items.length - 1)) / row.items.length);
  const x = CX - (row.items.length * (w + gap) - gap) / 2;
  return (
    <g>
      <T x={X0 - 14} y={y + 15} anchor="end" weight={800}>{row.t}</T>
      <T x={X0 - 14} y={y + 34} anchor="end" size={13.5} weight={600} color={MUTED}>{row.shape}</T>
      <Tokens x={x} y={y} items={row.items} w={w} gap={gap} h={38} size={14.5} tones={row.items.map((_, i) => (row.mark?.includes(i) ? MARK : 'plain'))} />
    </g>
  );
}

const BH = 38;
const GAP = 22;

function LabFigure({ lab }: { lab: Lab }) {
  const { decoder } = lab;
  const top = decoder ? 106 : 56;
  const chain = top + 26;
  const end = chain + chainH(lab.blocks.length, BH, GAP);
  // With a Decoder, the Encoder sits on the left and the blocks of the Decoder side move to the right.
  const x = decoder ? CX - 60 : CX - BW / 2;
  const mid = x + BW / 2;
  const encW = 200;
  const crossY = chain + (decoder?.cross ?? 0) * (BH + GAP) + BH / 2;
  return (
    <Fig h={end + 74} label={`Input ${lab.input.items.join(' ')}, output ${lab.output.items.join(' ')}, phần thay đổi là ${lab.changed.map((i) => lab.blocks[i]).join(', ')}`}>
      {decoder && <TokenRow row={decoder.row} y={6} />}
      <TokenRow row={lab.input} y={decoder ? 56 : 6} />
      {decoder ? (
        <g>
          <Down x={X0 + encW / 2} y1={top - 8} y2={chain - 4} />
          <Box x={X0} y={chain} w={encW} h={BH} t="Encoder" tone="gray" />
          <Arrow pts={decoder.cross ? [[X0 + encW / 2, chain + BH + 2], [X0 + encW / 2, crossY], [x - 4, crossY]] : [[X0 + encW + 3, crossY], [x - 4, crossY]]} />
          <Arrow pts={[[X0 + SPAN + 3, 25], [X0 + SPAN + 20, 25], [X0 + SPAN + 20, chain + BH / 2], [x + BW + 4, chain + BH / 2]]} />
        </g>
      ) : <Down x={mid} y1={top - 8} y2={chain - 4} />}
      <Chain x={x} y={chain} w={BW} h={BH} gap={GAP} dimOthers={false} on={lab.changed} items={lab.blocks.map((b, i) => [b, lab.changed.includes(i) ? 'orange' : 'gray'] as const)} />
      <Down x={mid} y1={end + 4} y2={end + 26} />
      <TokenRow row={lab.output} y={end + 30} />
    </Fig>
  );
}

function LabIntro({ lab }: { lab: Lab }) {
  return (
    <div className="space-y-6">
      <LabFigure lab={lab} />
      <Table head={['Trong lab này', '']} rows={[
        ...(lab.problem ? [['Bài toán', lab.problem]] : []),
        ['Giữ nguyên', lab.keep],
        ['Thay đổi', lab.change],
        ['Đo bằng', lab.metric],
        ['Sẽ thấy', <ul key="see" className="list-disc pl-5" style={{ margin: 0 }}>{lab.see.map((s) => <li key={s} style={{ fontSize: 'inherit', lineHeight: 'inherit', margin: '2px 0' }}>{s}</li>)}</ul>],
      ]} />
    </div>
  );
}

const lab = (lead: React.ReactNode, data: Lab) => slide(lead, <LabIntro lab={data} />);

export const LAB_SLIDES = {
  'lab-embedding': lab(<>Bắt đầu bằng mô hình nhỏ nhất. Nó chỉ tra <B>Token Embedding</B> rồi đoán một từ tiếng Anh cho mỗi từ tiếng Pháp.</>, {
    input: GLOSS_IN,
    blocks: ['Token Embedding', 'Linear và Softmax'],
    changed: [0],
    output: GLOSS_OUT,
    keep: 'Bộ câu Pháp, Anh dùng chung cho cả mười lab',
    change: 'Số chiều của vector, từ 2 đến 64',
    metric: SENTENCES,
    see: [
      'Vector 2 chiều quá nhỏ để phân biệt các từ',
      'Từ khoảng 4 chiều trở lên, tăng thêm không giúp dịch đúng hơn',
      'Lỗi còn lại nằm ở các từ đổi nghĩa theo câu, như "il" và "la"',
    ],
  }),
  'lab-self-attention': lab(<>Dịch đúng "il" và "la" cần nhìn các từ khác. Lab này tự viết <B>Self-Attention</B>.</>, {
    input: GLOSS_IN,
    blocks: ['Token Embedding', 'Positional Encoding', 'Self-Attention', 'Linear và Softmax'],
    changed: [1, 2],
    output: GLOSS_OUT,
    keep: 'Dữ liệu và cách train của lab trước',
    change: 'Bật tắt từng khối. Tính điểm bằng X·Xᵀ, rồi bằng Q·Kᵀ',
    metric: `${SENTENCES}, và riêng các từ "il", "elle", "le", "la"`,
    see: [
      'Chỉ thêm Positional Encoding thì gần như không giúp gì',
      'Chỉ thêm Self-Attention thì hai chữ "la" vẫn bị dịch giống nhau',
      'Có cả hai, số câu đúng tăng mạnh',
      'X·Xᵀ kém xa Q·Kᵀ',
    ],
  }),
  'lab-multi-head': lab(<>Lab này chia Self-Attention thành <B>nhiều head</B>, rồi thử xếp nhiều lớp.</>, {
    input: GLOSS_IN,
    blocks: ['Token Embedding và vị trí', 'Multi-Head Attention', 'Residual Connection', 'Linear và Softmax'],
    changed: [1, 2],
    output: GLOSS_OUT,
    keep: 'Dữ liệu, số chiều của vector và tổng số tham số',
    change: '1, 2, 4 rồi 8 head. Sau đó xếp 8 lớp, có và không có Residual Connection',
    metric: SENTENCES,
    see: [
      'Cùng số tham số, nhiều head dịch đúng nhiều câu hơn',
      'Mạng 8 lớp không có Residual Connection gần như không học được',
    ],
  }),
  'lab-activation': lab(<>MLP có ích nhờ <B>hàm kích hoạt</B>. Lab này so sánh sáu lựa chọn.</>, {
    input: { t: 'Input', shape: '[batch, 5]', items: ['le', 'roi', 'prend', 'le', 'train'], mark: [2] },
    blocks: ['Token Embedding và vị trí', 'Self-Attention', 'MLP', 'Linear và Softmax'],
    changed: [2],
    output: { t: 'Output', shape: '[batch, 5, vocab]', items: ['the', 'king', 'takes', 'the', 'train'], mark: [2] },
    problem: 'Thêm các động từ đổi nghĩa theo danh từ. "prend le train" là takes, còn "prend le café" là has',
    keep: 'Kiến trúc của lab trước và số lớp',
    change: 'Không có hàm kích hoạt, sigmoid, tanh, ReLU, GELU, SwiGLU',
    metric: 'Tỉ lệ cặp động từ và danh từ được dịch đúng',
    see: [
      'Không có hàm kích hoạt thì mô hình không nhớ hết các cặp',
      'Sigmoid gần như không giúp',
      'Tanh, ReLU, GELU và SwiGLU nhớ được gần hết',
    ],
  }),
  'lab-seq2seq': lab(<>Dịch từng từ cho ra "it her seeks". Lab này thêm <B>Decoder</B> để viết đúng thứ tự.</>, {
    input: PAIR_IN,
    decoder: { row: TARGET_IN, cross: 0 },
    blocks: ['Decoder', 'Linear và Softmax'],
    changed: [0],
    output: PAIR_OUT,
    keep: 'Bộ câu Pháp, và Encoder ghép từ các lab trước',
    change: 'Thêm Decoder. Sau đó bỏ Positional Encoding để so sánh',
    metric: `${SENTENCES}, khi mô hình tự viết từng từ`,
    see: [
      'Mô hình dịch đúng cả thứ tự từ',
      'Bỏ Positional Encoding thì phần lớn câu bị sai',
    ],
  }),
  'lab-mask': lab(<>Lab này bỏ <B>Causal Mask</B> để xem chuyện gì xảy ra khi Decoder nhìn thấy đáp án.</>, {
    input: PAIR_IN,
    decoder: { row: TARGET_IN, cross: 1 },
    blocks: ['Masked Self-Attention', 'Encoder-Decoder Attention và MLP', 'Linear và Softmax'],
    changed: [0],
    output: { ...PAIR_OUT, mark: undefined },
    keep: 'Mô hình, dữ liệu và số bước train của lab trước',
    change: 'Có mask và không có mask',
    metric: 'Tỉ lệ từ đúng khi được cho sẵn đáp án, và tỉ lệ câu đúng khi tự viết từng từ',
    see: [
      'Khi được cho sẵn đáp án, hai mô hình đều đúng gần hết',
      'Khi tự viết, mô hình không có mask sai phần lớn câu',
    ],
  }),
  'lab-normalization': lab(<>Lab này thử bỏ, thay và dời chỗ <B>Normalization</B>, ở hai mức learning rate.</>, {
    input: GLOSS_IN,
    blocks: ['Token Embedding và vị trí', 'Attention và MLP', 'Normalization', 'Linear và Softmax'],
    changed: [2],
    output: GLOSS_OUT,
    keep: 'Mạng 6 lớp, dữ liệu và số bước train',
    change: 'Không có, Post-LN, Pre-LN, RMSNorm. Learning rate 0.01 và 0.03, không có warmup',
    metric: `Loss lúc train và ${SENTENCES.toLowerCase()}`,
    see: [
      'Learning rate 0.01 thì cả bốn cách đều học được, kể cả khi không có Normalization',
      'Learning rate 0.03 thì loss bị nổ nếu không có Normalization, còn Post-LN không học được',
      'Pre-LN và RMSNorm vẫn học tốt',
    ],
  }),
  'lab-tokenization': lab(<>Từ "cherchera" không có trong tập train, nhưng "cherche" và đuôi "era" thì có. Lab này thay <B>cách tách từ</B>.</>, {
    input: { t: 'Input', shape: 'văn bản', items: ['la', 'fille', 'cherchera', 'le', 'chien'], mark: [2] },
    blocks: ['Tokenizer', 'Encoder', 'Decoder', 'Linear và Softmax'],
    changed: [0],
    output: { t: 'Output', shape: '[batch, 7, vocab]', items: ['the', 'girl', 'will', 'seek', 'the', 'dog', '<EOS>'], mark: [2, 3] },
    problem: 'Thêm đuôi thì vào động từ, như "cherche", "cherchait", "cherchera"',
    keep: 'Encoder và Decoder',
    change: 'Tách theo từ, theo ký tự và theo BPE',
    metric: 'Tỉ lệ câu đúng trên câu có dạng động từ mới, và số token của input',
    see: [
      'Tách theo từ thì từ mới thành <UNK>, câu nào có từ đó cũng sai',
      'Tách theo ký tự dịch được từ mới, nhưng input dài hơn nhiều',
      'BPE có input ngắn hơn ký tự và vẫn dịch được phần lớn từ mới',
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
      'Dãy càng dài, cache càng tiết kiệm thời gian',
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
      'Cả ba cách đều kém đi khi câu dài hơn lúc train',
      'RoPE giữ được nhiều câu đúng nhất',
      'Dùng chung Key, Value làm cache nhỏ đi mà số câu đúng gần như không đổi',
    ],
  }),
};
