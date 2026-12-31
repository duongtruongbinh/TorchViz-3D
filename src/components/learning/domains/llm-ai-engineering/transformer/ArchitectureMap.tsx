// The anchor of the Transformer lessons: figure 1 of "Attention Is All You Need", redrawn.
// Each lesson opens with the same map and lights up only the blocks it is about.
import { Arrow, B, Box, DARK_INK, Fig, MUTED, slide, T, type ToneName } from './kit';

export type Part =
  | 'enc-in' | 'enc-emb' | 'enc-pe' | 'enc-att' | 'enc-norm' | 'enc-ff' | 'enc-res'
  | 'dec-in' | 'dec-emb' | 'dec-pe' | 'dec-mask' | 'dec-cross' | 'dec-norm' | 'dec-ff' | 'dec-res' | 'cross-norm' | 'cross-res'
  | 'link' | 'linear' | 'softmax' | 'prob';

const LINE = '#64748B';
const FADED = 0.2;
const W = 216;
const EX = 240;
const DX = 560;

/** Encoder and Decoder are bottom-up like the original figure. `on` empty means everything is lit. */
export function MapBody({ on }: { on?: readonly Part[] }) {
  const lit = (...p: Part[]) => !on || p.some((x) => on.includes(x));
  const op = (...p: Part[]) => (lit(...p) ? 1 : FADED);
  const block = (cx: number, y: number, h: number, t: string, tone: ToneName, part: Part) => (
    <Box x={cx - W / 2} y={y} w={W} h={h} t={t} tone={tone} size={14.5} rx={9} strong={!!on && lit(part)} op={op(part)} />
  );
  const up = (x: number, y1: number, y2: number, o: number, head = true) => <Arrow pts={[[x, y1], [x, y2]]} color={LINE} width={2} head={head} op={o} />;
  /** Three arrows into an attention block, for Query, Key and Value. */
  const prongs = (cx: number, y: number, o: number) => (
    <g>
      <Arrow pts={[[cx, y + 14], [cx - 56, y + 14], [cx - 56, y]]} color={LINE} width={2} op={o} />
      <Arrow pts={[[cx, y + 14], [cx + 56, y + 14], [cx + 56, y]]} color={LINE} width={2} op={o} />
    </g>
  );
  /** Residual path around one block, on the outer side of the stack. */
  const around = (cx: number, side: 1 | -1, y1: number, y2: number, part: Part) => {
    const hot = !!on && lit(part);
    const x = cx + side * (W / 2 + 18);
    return <Arrow pts={[[cx, y1], [x, y1], [x, y2], [cx + side * (W / 2 + 3), y2]]} color={hot ? '#205089' : LINE} width={hot ? 3.4 : 2} op={op(part)} />;
  };
  const input = (cx: number, side: 1 | -1, text: string, emb: string, p: 'enc' | 'dec') => (
    <g>
      <T x={cx} y={668} size={15.5} op={op(`${p}-in`)}>{text}</T>
      {up(cx, 650, 630, op(`${p}-in`, `${p}-emb`))}
      {block(cx, 592, 34, emb, 'pink', `${p}-emb`)}
      {up(cx, 590, 572, op(`${p}-emb`, `${p}-pe`))}
      <g opacity={op(`${p}-pe`)}>
        <circle cx={cx} cy={560} r="11" fill="#FFFFFF" stroke={LINE} strokeWidth="2" />
        <path d={`M ${cx - 6} 560 H ${cx + 6} M ${cx} 554 V 566`} stroke={LINE} strokeWidth="2" />
        <path d={`M ${cx + side * 11} 560 H ${cx + side * 46}`} stroke={LINE} strokeWidth="2" />
        <circle cx={cx + side * 62} cy={560} r="16" fill="#FFFFFF" stroke={LINE} strokeWidth="2" />
        <path d={`M ${cx + side * 62 - 15} 560 q 7.5 -15 15 0 t 15 0`} fill="none" stroke="#205089" strokeWidth="2.4" />
        <T x={cx + side * 86} y={556} size={14.5} anchor={side < 0 ? 'end' : 'start'}>Positional</T>
        <T x={cx + side * 86} y={574} size={14.5} anchor={side < 0 ? 'end' : 'start'}>Encoding</T>
      </g>
    </g>
  );
  const enc = op('enc-att', 'enc-norm', 'enc-ff', 'enc-res');
  const dec = op('dec-mask', 'dec-cross', 'dec-norm', 'dec-ff', 'dec-res');
  return (
    <g>
      <rect x={EX - 142} y={290} width={260} height={240} rx="18" fill="#FFFBEA" stroke="#F3C6D3" strokeWidth="2" opacity={on ? 0.35 + enc * 0.65 : 1} />
      <rect x={DX - 118} y={130} width={260} height={400} rx="18" fill="#EEF6FF" stroke="#BBD3F2" strokeWidth="2" opacity={on ? 0.35 + dec * 0.65 : 1} />
      <T x={EX - 158} y={416} size={17} anchor="end" op={on ? 0.35 + enc * 0.65 : 1}>N×</T>
      <T x={DX + 158} y={336} size={17} anchor="start" op={on ? 0.35 + dec * 0.65 : 1}>N×</T>
      <T x={EX - 158} y={394} size={15} weight={800} anchor="end" color={MUTED} op={on ? 0.35 + enc * 0.65 : 1}>Encoder</T>
      <T x={DX + 158} y={314} size={15} weight={800} anchor="start" color={MUTED} op={on ? 0.35 + dec * 0.65 : 1}>Decoder</T>

      {input(EX, -1, 'Inputs', 'Input Embedding', 'enc')}
      {input(DX, 1, 'Outputs (shifted right)', 'Output Embedding', 'dec')}

      {/* Encoder block */}
      {up(EX, 548, 486, op('enc-pe', 'enc-att'))}
      {prongs(EX, 486, op('enc-att'))}
      {block(EX, 450, 34, 'Multi-Head Attention', 'green', 'enc-att')}
      {block(EX, 418, 28, 'Add & Norm', 'amber', 'enc-norm')}
      {around(EX, -1, 514, 432, 'enc-res')}
      {up(EX, 416, 376, op('enc-ff', 'enc-norm'))}
      {block(EX, 340, 34, 'Feed Forward', 'orange', 'enc-ff')}
      {block(EX, 308, 28, 'Add & Norm', 'amber', 'enc-norm')}
      {around(EX, -1, 398, 322, 'enc-res')}

      {/* Encoder output becomes Key and Value of the second attention block */}
      <Arrow pts={[[EX, 306], [EX, 270], [400, 270], [400, 354], [DX - 56, 354], [DX - 56, 340]]} color={on && lit('link') ? '#205089' : LINE} width={on && lit('link') ? 3.4 : 2} op={op('link')} />
      <Arrow pts={[[DX - 56, 354], [DX, 354], [DX, 340]]} color={on && lit('link') ? '#205089' : LINE} width={on && lit('link') ? 3.4 : 2} op={op('link')} />

      {/* Decoder block */}
      {up(DX, 548, 486, op('dec-pe', 'dec-mask'))}
      {prongs(DX, 486, op('dec-mask'))}
      <Box x={DX - W / 2} y={450} w={W} h={34} t="Masked Multi-Head Attention" tone="green" size={13} rx={9} strong={!!on && lit('dec-mask')} op={op('dec-mask')} />
      {block(DX, 418, 28, 'Add & Norm', 'amber', 'dec-norm')}
      {around(DX, 1, 514, 432, 'dec-res')}
      <Arrow pts={[[DX, 416], [DX, 372], [DX + 56, 372], [DX + 56, 340]]} color={LINE} width={2} op={op('dec-cross')} />
      {block(DX, 304, 34, 'Multi-Head Attention', 'green', 'dec-cross')}
      {block(DX, 272, 28, 'Add & Norm', 'amber', 'cross-norm')}
      {around(DX, 1, 392, 286, 'cross-res')}
      {up(DX, 270, 222, op('dec-ff', 'cross-norm'))}
      {block(DX, 186, 34, 'Feed Forward', 'orange', 'dec-ff')}
      {block(DX, 154, 28, 'Add & Norm', 'amber', 'dec-norm')}
      {around(DX, 1, 246, 168, 'dec-res')}

      {up(DX, 152, 116, op('linear'))}
      {block(DX, 86, 28, 'Linear', 'violet', 'linear')}
      {up(DX, 84, 66, op('softmax', 'linear'))}
      {block(DX, 36, 28, 'Softmax', 'teal', 'softmax')}
      {up(DX, 34, 20, op('prob', 'softmax'), true)}
      <T x={DX} y={14} size={15.5} color={DARK_INK} op={op('prob')}>Output Probabilities</T>
    </g>
  );
}

export const ArchitectureMap = ({ on }: { on?: readonly Part[] }) => (
  <Fig w={800} h={682} max="max-w-3xl" label="Kiến trúc Transformer: Encoder bên trái, Decoder bên phải, câu vào từ dưới lên, xác suất của từ kế tiếp ở trên cùng">
    <MapBody on={on} />
  </Fig>
);

/** Number of an input, shown on its arrow and again next to its name. */
const Badge = ({ x, y, n }: { x: number; y: number; n: number }) => (
  <g>
    <circle cx={x} cy={y} r="15" fill="#205089" />
    <T x={x} y={y + 6} size={17} weight={800} color="#FFFFFF">{n}</T>
  </g>
);

/** The map with the two inputs of the Decoder named, and the words that enter at the bottom. */
function TwoInputs() {
  const words = (cx: number, list: readonly string[], tone: ToneName, w: number) =>
    list.map((t, i) => <Box key={t} x={cx + (i - 1) * (w + 8) - w / 2} y={684} w={w} h={34} t={t} tone={tone} size={15} />);
  return (
    <Fig w={800} h={724} max="max-w-3xl" label="Decoder nhận hai input. Input 1 là output của Encoder, đi vào khối chú ý thứ hai. Input 2 là các từ đã dịch, đi vào từ dưới cùng">
      <MapBody on={['link', 'dec-in', 'dec-emb', 'dec-cross']} />
      {words(EX, ['Je', 'suis', 'étudiant'], 'green', 84)}
      {words(DX, ['<EOS>', 'I', 'am'], 'orange', 76)}
      <Badge x={320} y={270} n={1} />
      <Badge x={DX - 108} y={663} n={2} />
      <Badge x={66} y={106} n={1} />
      <T x={92} y={104} size={18} weight={800} anchor="start">Output của Encoder</T>
      <T x={92} y={128} size={15.5} color={MUTED} anchor="start">cho biết nghĩa của câu gốc</T>
      <Badge x={66} y={196} n={2} />
      <T x={92} y={194} size={18} weight={800} anchor="start">Các từ đã dịch</T>
      <T x={92} y={218} size={15.5} color={MUTED} anchor="start">cho biết đã dịch đến đâu</T>
    </Fig>
  );
}

/** The map with a ring around N× and around the frame that N× repeats. */
const RepeatMap = () => (
  <Fig w={800} h={682} max="max-w-3xl" label="Ký hiệu N× đứng cạnh khung Encoder và khung Decoder, mỗi khung được lặp lại N lần">
    <MapBody />
    {[[EX - 142, 290, 240, EX - 189, 400], [DX - 118, 130, 400, DX + 151, 320]].map(([x, y, h, nx, ny]) => (
      <g key={x} fill="none" stroke="#205089" strokeWidth="3">
        <rect x={x} y={y} width="260" height={h} rx="18" />
        <rect x={nx} y={ny} width="38" height="22" rx="7" strokeWidth="2" />
      </g>
    ))}
  </Fig>
);

const map = (lead: React.ReactNode, on?: readonly Part[]) => slide(lead, <ArchitectureMap on={on} />);

export const MAP_SLIDES = {
  'map-goal': slide(<>Đây là <B>kiến trúc Transformer</B>. Học xong các chương 1.1 đến 1.5, bạn sẽ hiểu từng khối và từng mũi tên trong hình này.</>, (
    <div>
      <ArchitectureMap />
      <p className="mt-3 text-center text-[#64748B]" style={{ fontSize: '14px' }}>Vẽ lại theo hình 1 của Vaswani và cộng sự, 2017</p>
    </div>
  )),
  'map-text': map(<>Ta bắt đầu ở dưới cùng. Câu chữ phải được <B>đổi thành số</B> trước khi vào Transformer.</>, ['enc-in', 'dec-in']),
  'map-embedding': map(<>Khối đầu tiên là <B>Embedding</B>. Nó đổi mỗi token thành một vector.</>, ['enc-emb', 'dec-emb']),
  'map-position': map(<>Do đó chúng ta cần <B>Positional Encoding</B> để ghi thêm vị trí của từng từ. Nó được cộng vào ngay sau Embedding.</>, ['enc-pe', 'dec-pe']),
  'map-self-attention': map(<><B>Self-Attention</B> là phần tính bên trong khối Multi-Head Attention này.</>, ['enc-att']),
  'map-residual': map(<>Các đường vòng qua mỗi khối là <B>Residual Connection</B>. Chúng tạo ra phần "Add" trong ô Add & Norm.</>, ['enc-res', 'dec-res', 'cross-res']),
  'map-multi-head': map(<>Ta đã có một Self-Attention. Khối trong hình chạy nhiều cái như vậy cùng lúc, nên có tên <B>Multi-Head</B>.</>, ['enc-att']),
  'map-mlp': map(<>Khối cuối trong Encoder là <B>Feed Forward</B>, tên bài báo gốc dùng cho MLP.</>, ['enc-ff']),
  'map-encoder-decoder': map(<>Nửa trái là <B>Encoder</B>, vừa học xong. Nửa phải là <B>Decoder</B>. Bài này cho thấy hai nửa làm việc với nhau thế nào.</>),
  'map-two-inputs': slide(<>Decoder nhận <B>hai input</B> là output của Encoder và các từ đã dịch. Có {'<EOS>'} đứng đầu nên các từ đã dịch lùi sang phải một ô, vì vậy hình ghi <B>"shifted right"</B>.</>, <TwoInputs />),
  'map-decoder': map(<>Đi từ dưới lên, Decoder cũng bắt đầu bằng <B>Embedding</B> và <B>Positional Encoding</B> như Encoder, chỉ khác là nó nhận các từ đã dịch.</>, ['dec-in', 'dec-emb', 'dec-pe']),
  'map-cross': map(<>Output của Encoder đi vào <B>khối chú ý thứ hai</B> của Decoder. Từ đó đi lên là ra từ kế tiếp.</>, ['link', 'dec-cross', 'dec-ff', 'linear', 'softmax', 'prob']),
  'map-training': map(<>Khi train, ta biết trước cả câu dịch ở <B>Outputs</B> lẫn từ đúng phải có ở <B>trên cùng</B>.</>, ['dec-in', 'prob']),
  'map-decoding': map(<>Một từ có thể có <B>nhiều cách dịch</B> khác nhau. Khi sinh văn bản, mỗi bước Transformer cho ra <B>xác suất của toàn bộ các từ</B> trong từ vựng, và ta có thể điều chỉnh <B>cách chọn từ</B>.</>, ['softmax', 'prob']),
  'map-mask': map(<>Khối tiếp theo là Multi-Head Attention có thêm chữ <B>Masked</B>. Bài này giải thích chữ đó.</>, ['dec-mask']),
  'map-norm': map(<>Chúng ta sẽ cần thêm một số bước chuẩn hóa <B>Normalization</B> nhằm giúp các số không lớn dần qua nhiều lớp và việc huấn luyện <B>ổn định hơn</B>. Đó là phần Norm trong ô Add & Norm.</>, ['enc-norm', 'dec-norm', 'cross-norm']),
  'map-tying': map(<>Ba khối đang sáng đều có một ma trận với <B>mỗi từ trong từ vựng một hàng số</B>. Bài này cho thấy chúng có thể dùng chung một ma trận.</>, ['enc-emb', 'dec-emb', 'linear']),
  'map-done': map(<>Bạn đã hiểu mọi khối trong hình. Bài này đi từ <B>dưới lên</B>, xem ở từng khối mô hình thật khác ví dụ của ta chỗ nào.</>),
  'map-rm-width': map(<>Bắt đầu từ <B>Embedding</B>, khối đổi mỗi token thành một vector. Vector trong ví dụ của ta có 4 số.</>, ['enc-emb', 'dec-emb']),
  'map-rm-scale': map(<>Tiếp theo, vector của token được <B>cộng</B> với Positional Encoding. Mô hình thật làm thêm một bước ngay trước phép cộng này.</>, ['enc-emb', 'dec-emb', 'enc-pe', 'dec-pe']),
  'map-rm-pe': map(<><B>Positional Encoding</B> ghi vị trí bằng các sóng sin và cos. Sóng nhanh hay chậm tùy vào một con số gọi là cơ số.</>, ['enc-pe', 'dec-pe']),
  'map-rm-heads': map(<>Đi lên nữa là ba khối <B>Attention</B>, khối nào cũng chia thành nhiều head. Ví dụ của ta dùng nhiều nhất 3 head.</>, ['enc-att', 'dec-mask', 'dec-cross']),
  'map-rm-ffn': map(<>Sau Attention là <B>Feed Forward</B>, tức MLP. Trong ví dụ, nó mở vector từ 4 lên 8 số rồi thu về 4 số.</>, ['enc-ff', 'dec-ff']),
  'map-rm-layers': slide(<>Ký hiệu <B>N×</B> ở hai bên nghĩa là lặp lại cả khung đó N lần. Ví dụ của ta chỉ có một khung mỗi bên.</>, <RepeatMap />),
  'map-rm-params': map(<>Giờ đếm xem mô hình thật có bao nhiêu tham số. Các khối đang sáng chứa <B>gần hết tham số</B>.</>, ['enc-emb', 'dec-emb', 'enc-att', 'dec-mask', 'dec-cross', 'enc-ff', 'dec-ff', 'linear']),
  'map-rm-models': map(<>Các mô hình sau vẫn theo khung này và đổi vài bộ phận. Hai chỗ đổi rõ nhất là <B>Positional Encoding</B> và <B>Norm</B>.</>, ['enc-pe', 'dec-pe', 'enc-norm', 'dec-norm', 'cross-norm']),
  'map-decoder-only': map(<>Bỏ Encoder và khối nối sang nó, phần còn lại là một mô hình <B>decoder-only</B>.</>, ['dec-in', 'dec-emb', 'dec-pe', 'dec-mask', 'dec-norm', 'dec-res', 'dec-ff', 'linear', 'softmax', 'prob']),
  'map-rope': map(<>Transformer gốc cộng vị trí ở <B>dưới cùng</B>. RoPE và ALiBi đưa vị trí vào <B>bên trong</B> khối chú ý.</>, ['enc-pe', 'dec-pe', 'enc-att', 'dec-mask']),
};
