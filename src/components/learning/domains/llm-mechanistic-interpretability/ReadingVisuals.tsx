// Chapter 1, the way in and the way out: how a sentence becomes vectors (1.2) and how the last vector becomes an answer (1.7).
// Numbers without the note "chỉ để minh họa" were measured on GPT-2 small with the running sentence.
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Down, Fig, MUTED, slide, Sources, T, Table, TONES, Vec } from '../deep-learning/transformer/kit';
import { GptMap } from './GptMap';
import { Hot, ILLUSTRATIVE, Known, Note, num, TableNote } from './shared';

// ── 1.2 GPT-2 đọc một câu như thế nào ──

const TOKEN_IDS = [['My', 3666], ['␣friend', 1545], ['␣Oliver', 15416], ['␣Window', 26580], ['␣went', 1816], ['␣to', 284]] as const;

const TokensFig = () => (
  <Fig h={216} label="Câu My friend Oliver Window went to được cắt thành token, mỗi token có một số thứ tự trong từ điển">
    <T x={400} y={24} size={18}>My friend Oliver Window went to …</T>
    {TOKEN_IDS.map(([t, id], i) => (
      <g key={t}>
        <Down x={86 + i * 128} y1={42} y2={66} width={2} />
        <Box x={30 + i * 128} y={70} w={112} h={42} t={t} />
        <Box x={30 + i * 128} y={122} w={112} h={38} t={String(id)} tone="blue" size={16} />
      </g>
    ))}
    <T x={812} y={97} size={22} color={MUTED}>…</T>
    <T x={812} y={147} size={22} color={MUTED}>…</T>
    <Note y={200}>Dấu ␣ là khoảng trắng. Nó thuộc về token, nên "␣Oliver" và "Oliver" là hai token khác nhau</Note>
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
  <Fig h={272} label="Bảng embedding có 50 257 hàng và 768 cột. Token Oliver có số thứ tự 15 416 nên lấy hàng 15 416">
    <Lookup x={122} title="Bảng embedding, 50 257 hàng" rows={['hàng 0', '…', 'hàng 15 416', '…', 'hàng 50 256']} hot={2} />
    <Arrow pts={[[430, 120], [494, 120]]} color={DEEP_BLUE} width={3} />
    <Vec x={502} y={99} v={['−0.05', '−0.09', '0.24', '…', '−0.11']} tone="blue" pitch={66} />
    <T x={671} y={86} size={15.5}>vector của "Oliver"</T>
    <T x={671} y={164} size={14} weight={500} color={MUTED}>768 số</T>
    <Note y={264}>Các hàng này được học khi train. Bài 1.7 dùng lại chính bảng này ở đầu ra</Note>
  </Fig>
);

/** Same token at three places. First two of the 768 numbers. */
const POSITIONS = [[2, ['0.004', '−0.085'], ['−0.047', '−0.177']], [9, ['0.005', '0.002'], ['−0.046', '−0.090']], [15, ['0.002', '0.020'], ['−0.049', '−0.072']]] as const;

const PositionFig = () => (
  <Fig h={258} label="Vector token của Oliver giống nhau ở ba vị trí 2, 9 và 15. Cộng thêm ba vector vị trí khác nhau thì ra ba vector khác nhau">
    <T x={271} y={20} size={15.5}>vector của "Oliver"</T>
    <T x={498} y={20} size={15.5}>vector của vị trí</T>
    <T x={735} y={20} size={15.5}>vector đi vào lớp 0</T>
    {POSITIONS.map(([p, pos, sum], i) => (
      <g key={p}>
        <T x={134} y={64 + i * 64} size={16} anchor="end">{`vị trí ${p}`}</T>
        <Vec x={164} y={38 + i * 64} v={['−0.051', '−0.092', '…']} pitch={68} />
        <T x={388} y={65 + i * 64} size={22}>+</T>
        <Vec x={406} y={38 + i * 64} v={[...pos, '…']} pitch={60} />
        <T x={608} y={65 + i * 64} size={22}>=</T>
        <Vec x={630} y={38 + i * 64} v={[...sum, '…']} pitch={68} tone="blue" />
      </g>
    ))}
    <Note y={248}>Vị trí đếm từ 0. Hình chỉ ghi hai số đầu trong 768 số</Note>
  </Fig>
);

const ShapeFig = () => (
  <Fig h={232} label="Sau embedding, sau lớp 0 và sau lớp 11 đều có bảng 16 hàng, 768 cột. Chỉ giá trị trong bảng thay đổi">
    {([[62, 'sau Embedding', 0], [346, 'sau lớp 0', 1], [660, 'sau lớp 11', 2]] as const).map(([x, t, k]) => (
      <g key={t}>
        <T x={x + 90} y={20} size={15.5}>{t}</T>
        {Array.from({ length: 16 }, (_, i) => Array.from({ length: 9 }, (__, j) => (
          <rect key={`${i}-${j}`} x={x + j * 20} y={34 + i * 9} width={18} height={7.5} rx={2} fill={TONES.sky.stroke} opacity={0.12 + (((i * 7 + j * 5 + k * 11 + i * j * (k + 1)) % 9) / 9) * 0.6} />
        )))}
        <T x={x + 90} y={200} size={14} weight={500} color={MUTED}>768 cột</T>
        <T x={x - 8} y={112} size={14} weight={500} anchor="end" color={MUTED}>16 hàng</T>
      </g>
    ))}
    <Arrow pts={[[250, 106], [276, 106]]} width={2.6} />
    <Arrow pts={[[536, 106], [590, 106]]} width={2.6} dash="5 5" />
    <Note y={226}>Mỗi hàng là vector của một token. Hình chỉ vẽ 9 trong 768 cột</Note>
  </Fig>
);

const READING_SLIDES = {
  'rd-map': slide(<>Trước khi mở từng phần, ta đi theo một câu từ <B>đầu vào tới đầu ra</B> của GPT-2. Mỗi trang sau nói về một chặng trong hình này.</>, (
    <div>
      <GptMap />
      <TableNote>Bên trái là token đi vào, bên phải là token GPT-2 đoán sẽ đứng kế tiếp. Hình chỉ vẽ 3 trong 16 token. Đường ngang tên residual stream là đường đi của vector, bài 1.6 nói kỹ</TableNote>
    </div>
  )),
  'rd-tokens': slide(<>GPT-2 không đọc chữ. Câu được cắt thành các đơn vị gọi là token, và mỗi token được thay bằng <B>số thứ tự</B> của nó trong một từ điển có 50 257 token.</>, <TokensFig />),
  'rd-embed': slide(<>Số thứ tự cho biết phải lấy <B>hàng nào</B> trong bảng embedding. Hàng đó có 768 số, và đó là vector đầu tiên của token.</>, <EmbedFig />),
  'rd-768': slide(<>Con số <B>768</B> do người thiết kế GPT-2 small chọn. Các bản lớn hơn của GPT-2 dùng vector dài hơn và có nhiều lớp hơn.</>, (
    <Table size={16} head={['Mô hình', 'Số chiều của vector', 'Số lớp']} rows={[
      ['GPT-2 small, mô hình của khóa này', <Hot key="s">768</Hot>, '12'],
      ['GPT-2 medium', '1 024', '24'],
      ['GPT-2 large', '1 280', '36'],
      ['GPT-2 XL', '1 600', '48'],
    ]} />
  )),
  'rd-position': slide(<>Câu của ta có ba chữ "Oliver", lấy cùng một hàng nên ra cùng một vector. GPT-2 cộng thêm <B>vector vị trí</B> để ba chữ này khác nhau.</>, <PositionFig />),
  'rd-layers': slide(<>Các vector đi qua 12 lớp có cấu tạo giống nhau. Mỗi lớp có <B>hai khối</B>, Attention trước rồi tới MLP.</>, <GptMap on={['attention', 'mlp']} />),
  'rd-two-blocks': slide(<>Hai khối làm hai việc khác nhau. Chỉ có Attention <B>chuyển thông tin giữa các token</B>.</>, (
    <div>
      <Table size={16} head={['Khối', 'Nhìn thấy gì', 'Làm gì']} rows={[
        [<b key="a">Attention</b>, 'Vector của token đang xét và các token đứng trước', <Hot key="h">Lấy thông tin từ token khác về</Hot>],
        [<b key="m">MLP</b>, 'Vector của một token duy nhất', 'Tính toán trên thông tin token đó đã có'],
      ]} />
      <TableNote>Bài 1.3 mở khối Attention, bài 1.4 mở khối MLP</TableNote>
    </div>
  )),
  'rd-shape': slide(<>Vào 16 vector thì ra cũng 16 vector, mỗi vector vẫn 768 số. Qua mỗi lớp chỉ có <B>giá trị</B> thay đổi, kích thước thì không.</>, <ShapeFig />),
  'rd-logit': slide(<>Sau lớp cuối, vector của token "Oliver" cuối được đổi thành 50 257 điểm, mỗi token trong từ điển một điểm. Điểm này gọi là <B>logit</B>.</>, (
    <div>
      <Table size={16} hl={1} head={['Token có thể đứng kế tiếp', 'Logit']} rows={[
        ['Window', '−29.67'],
        ['is', '−31.48'],
        ['was', '−31.66'],
        ['… 50 253 token khác …', '…'],
        ['banana', '−44.36'],
      ]} />
      <TableNote>Bài 1.7 cho biết 768 số thành 50 257 điểm bằng cách nào</TableNote>
    </div>
  )),
  'rd-softmax': slide(<>Logit âm hay dương không quan trọng, chỉ cần biết token nào hơn token nào bao nhiêu. <B>Softmax</B> đổi các khoảng cách đó thành xác suất có tổng bằng 1.</>, (
    <div>
      <Table size={16} hl={4} head={['Token', 'Logit', 'Trừ logit của "Window"', 'Lấy e mũ số đó', 'Chia cho tổng 2.06']} rows={[
        ['Window', '−29.67', '0', '1', '48.5%'],
        ['is', '−31.48', '−1.81', '0.164', '8.0%'],
        ['was', '−31.66', '−1.99', '0.137', '6.7%'],
        ['banana', '−44.36', '−14.69', '0.0000004', 'gần 0%'],
      ]} />
      <TableNote>2.06 là tổng cột thứ tư của cả 50 257 token, không chỉ bốn token trong bảng</TableNote>
    </div>
  )),
  'rd-every': slide(<>Mọi token đều có một vector đi hết 12 lớp, nên ở token nào GPT-2 cũng đoán token kế tiếp. Muốn viết tiếp câu, ta dùng dự đoán ở <B>token cuối</B>.</>, (
    <Table size={16} head={['Đã đọc tới', 'Token được đoán nhiều nhất', 'Xác suất']} rows={[
      ['… Then Oliver', 'was', '11.5%'],
      ['… Then Oliver Window', 'went', '27.1%'],
      ['… Then Oliver Window went home', 'dấu chấm', '38.0%'],
      ['… Then Oliver Window went home. Today Oliver', <Hot key="w">Window</Hot>, <Hot key="p">48.5%</Hot>],
    ]} />
  )),
  'rd-known': slide(<>Ta đã đi hết đường từ câu tới câu trả lời, nhưng mới biết <B>mỗi khối nhận gì và trả gì</B>.</>, (
    <Known rows={[
      ['Mỗi token thành một vector 768 số', 'Trong 768 số đó, thông tin nằm ở đâu (bài 1.5)'],
      ['Attention chuyển thông tin giữa các token', 'Nó chọn token để lấy bằng cách nào (bài 1.3)'],
      ['MLP tính riêng cho từng token', 'Nó tính những gì (bài 1.4)'],
      ['Vector cuối thành 50 257 logit', 'Khối nào đã đẩy "Window" lên (bài 1.7)'],
    ]} />
  )),
  'rd-sources': slide(<>Các số ở câu "Oliver Window" được đo trên GPT-2 small. Cấu tạo của mô hình lấy từ các nguồn sau.</>, <Sources items={[
    ['Radford và cộng sự, 2019', 'Language Models are Unsupervised Multitask Learners, bài giới thiệu GPT-2'],
    ['Vaswani và cộng sự, 2017', 'Attention Is All You Need, bài giới thiệu Transformer'],
  ]} />),
};

// ── 1.7 Từ vector ra câu trả lời ──

const UnembedFig = () => (
  <Fig h={272} label="Unembedding là bảng 50 257 hàng, 768 cột. Mỗi token trong từ điển có một hàng">
    <Lookup x={176} title="Bảng unembedding" rows={['is', '…', 'Window', '…', 'banana']} hot={2} />
    <Arrow pts={[[484, 120], [548, 120]]} color={DEEP_BLUE} width={3} />
    <Vec x={556} y={99} v={['0.02', '0.09', '0.27', '…']} tone="blue" pitch={66} />
    <T x={692} y={86} size={15.5}>hướng của "Window"</T>
    <T x={692} y={164} size={14} weight={500} color={MUTED}>768 số</T>
    <Note y={264}>GPT-2 dùng lại chính bảng embedding ở bài 1.2. Các hàng này không dài đúng 1, như query và key ở bài 1.5</Note>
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

const LogitDotFig = () => (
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
    <Note y={182}>1 + 12 + 12 = 25 phần, mỗi phần là một vector 768 số</Note>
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
    <Note y={290}>{`Hàng của "Window" là (0, 2, 1). ${ILLUSTRATIVE}`}</Note>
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
    <Note y={184}>Độ lệch chuẩn cho biết các số nằm cách trung bình bao xa. Ở đây số nào cũng cách 3 đúng 2 đơn vị</Note>
    <Note y={210}>{`Sau đó mỗi số còn được nhân và cộng với một số học được khi train. ${ILLUSTRATIVE}`}</Note>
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
    <Note y={180}>Ở câu "Oliver Window", số chia đo được là 16.79 và dùng chung cho cả 25 phần</Note>
    <Note y={206}>Phép trừ và phép nhân cũng làm riêng cho từng phần được. Số cộng thêm không thuộc phần nào, nên để riêng</Note>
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
      <Note y={230}>Với mỗi phần, lấy điểm nó cho "Window" trừ điểm trung bình nó cho cả từ điển</Note>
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
    <Note y={132}>Hằng số là phần Layer Norm cộng thêm, giống nhau ở mọi câu</Note>
  </Fig>
);

/** Push of each block towards "Window" at the last token, against the average token. Output of the lab of this chapter. */
const PUSH_ATTENTION = [0.2, 0.06, 0.05, 0.1, 0.04, 0.32, 0.85, 2.06, 0.22, 2.3, 4.8, 2.85];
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
    <Note y={200}>Biểu đồ trang trước chỉ đếm đường trực tiếp</Note>
  </Fig>
);

const LOGIT_SLIDES = {
  'lo-question': slide(<>Sau lớp 11, token "Oliver" cuối có một vector 768 số. Bài này trả lời hai câu. 768 số đó thành <B>50 257 logit</B> bằng cách nào, và khối nào đã làm "Window" cao nhất.</>, <GptMap on={['unembedding']} />),
  'lo-table': slide(<>GPT-2 giữ một bảng có 50 257 hàng, mỗi token trong từ điển một hàng 768 số. Hàng của một token là <B>hướng</B> của token đó. Bảng này gọi là unembedding.</>, <UnembedFig />),
  'lo-dot': slide(<>Logit của một token là <B>tích vô hướng</B> giữa vector cuối và hàng của token đó. Vector cuối đi càng xa theo hướng của hàng này thì logit càng cao.</>, <LogitDotFig />),
  'lo-soft': slide(<>Đưa ba logit này qua softmax, ta được <B>xác suất</B> của từng token.</>, (
    <div>
      <Table size={16} hl={3} head={['Token', 'Logit', 'Lấy e mũ logit', 'Chia cho tổng 155.9']} rows={[
        ['Window', '5', '148.4', '95.2%'],
        ['is', '2', '7.4', '4.7%'],
        ['banana', '−2', '0.1', '0.1%'],
      ]} />
      <TableNote>{`${ILLUSTRATIVE}, từ điển tí hon chỉ có ba token. Bài 1.2 trừ logit của "Window" trước cho số gọn, kết quả như nhau`}</TableNote>
    </div>
  )),
  'rc-sum': slide(<>Giờ tới câu hỏi thứ hai. Mọi khối chỉ cộng thêm vào residual stream, nên vector cuối là <B>tổng của 25 phần</B>, và ta biết phần nào do khối nào ghi.</>, <SumFig />),
  'lo-split': slide(<>Lấy tích vô hướng của từng phần với hàng của "Window" rồi cộng lại, kết quả bằng đúng logit tính từ cả vector. Vì vậy logit <B>chia được</B> cho từng phần.</>, <SplitFig />),
  'lo-norm': slide(<>GPT-2 thật còn một bước ta đã bỏ qua, nằm trước mỗi khối và trước khi tính logit. <B>Layer Norm</B> đưa 768 số về trung bình 0 và độ lệch chuẩn 1, để vector lớn hay nhỏ đều về cùng một cỡ.</>, <LayerNormFig />),
  'lo-divide': slide(<>Layer Norm có làm hỏng phép chia logit cho từng phần không? Không, vì cả 25 phần <B>cùng chia cho một số</B>.</>, <DivideFig />),
  'lo-relative': slide(<>Logit của "Window" là −29.67, nhìn riêng thì không biết cao hay thấp. So với <B>trung bình của cả từ điển</B>, nó cao hơn 15.98. Từ đây ta chia con số 15.98.</>, <RelativeFig />),
  'rc-score': slide(<>Chia cho bốn nhóm, gần hết phần hơn này đến từ <B>12 khối Attention</B>.</>, <ScoreFig />),
  'rc-credit': slide(<>Chia tiếp cho từng khối. Cột đi lên là khối đó đẩy "Window" lên, cột đi xuống là kéo xuống. Attention ở <B>lớp 7, 9, 10 và 11</B> đẩy nhiều nhất.</>, <CreditFig />),
  'lo-indirect': slide(<>Lớp 0 đến 5 gần như không đẩy "Window", nhưng chưa thể nói chúng vô ích. Chúng có thể ghi thông tin cho lớp sau dùng, tức là đóng góp <B>gián tiếp</B>.</>, <IndirectFig />),
  'lo-known': slide(<>Ta đã biết khối nào đẩy "Window" lên, nhưng một khối Attention có <B>12 head</B> bên trong.</>, (
    <Known rows={[
      ['Logit là tích vô hướng của vector cuối với hướng của token', 'Vì sao các khối đó ghi "Window" mà không ghi từ khác (chương 2 và 3)'],
      ['Logit chia được cho 25 phần', 'Trong một khối Attention, head nào làm việc này (chương 2)'],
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
