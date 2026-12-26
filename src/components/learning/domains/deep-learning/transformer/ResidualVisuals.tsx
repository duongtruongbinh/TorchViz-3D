// The second half of the Residual Connection lesson: the name, the story of ResNet, and the residual stream.
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Fig, MUTED, Plus, slide, T, type ToneName, TONES, Vec } from './kit';
import { SA_WORDS } from './shared';
import { ENC_R_ONE, ENC_X, ENC_ZP_ONE, showRows } from './transformerNumbers';

const JE = { x: showRows(ENC_X)[0], z: showRows(ENC_ZP_ONE)[0], r: showRows(ENC_R_ONE)[0] };
const ZERO = ['0', '0', '0', '0'];
const WORD_TONES: readonly ToneName[] = ['green', 'sky', 'violet'];

/** R − X = Z′ with the numbers of "Je". */
function NameFig() {
  const parts = [['R', 'đầu ra cần có', JE.r, 'gray'], ['X', 'đường tắt đã mang sẵn', JE.x, 'green'], ['Z′', 'phần còn lại, tức residual', JE.z, 'orange']] as const;
  return (
    <Fig h={176} label="Với từ Je, R trừ X bằng Z phẩy. Z phẩy là phần còn lại mà khối phải học">
      {parts.map(([name, sub, v, tone], i) => (
        <g key={name}>
          <T x={128 + i * 322} y={26} size={20} weight={800} color={TONES[tone].text}>{name}</T>
          <Vec x={12 + i * 322} y={44} v={v} tone={tone} strong={i === 2} />
          <T x={128 + i * 322} y={118} size={16} color={i === 2 ? TONES.orange.text : MUTED}>{sub}</T>
        </g>
      ))}
      <T x={289} y={74} size={26} weight={800}>−</T>
      <T x={611} y={74} size={26} weight={800}>=</T>
      <T x={450} y={164} size={14} weight={500} color={MUTED}>Các số của từ "Je" ở những trang trước</T>
    </Fig>
  );
}

/** Top-1 error on the ImageNet validation set, table 2 of He et al., 2015. */
const NETS = {
  plain: { t: 'Không có đường tắt', err: [27.94, 28.54], tone: 'red' },
  res: { t: 'ResNet, có đường tắt', err: [27.88, 25.03], tone: 'blue' },
} as const;

function ErrorFig({ show }: { show: ReadonlyArray<keyof typeof NETS> }) {
  const xs = [270, 610];
  const y = (err: number) => 290 - (err - 24) * 50;
  return (
    <Fig h={366} label={show.map((k) => `${NETS[k].t}, mạng 18 lớp sai ${NETS[k].err[0]}%, mạng 34 lớp sai ${NETS[k].err[1]}%`).join('. ')}>
      <T x={190} y={24} size={14.5} weight={600} color={MUTED} anchor="start">% ảnh ImageNet bị đoán sai</T>
      <path d="M 190 40 V 290 H 700" fill="none" stroke="#94A3B8" strokeWidth="1.8" />
      {[24, 26, 28].map((v) => <T key={v} x={178} y={y(v) + 5} size={14} weight={600} color={MUTED} anchor="end">{v}%</T>)}
      {['18 lớp', '34 lớp'].map((t, i) => <T key={t} x={xs[i]} y={318} size={17} weight={800}>{t}</T>)}
      {show.map((k) => {
        const { t, err, tone } = NETS[k];
        const c = TONES[tone];
        const low = k === 'res';
        return (
          <g key={k}>
            <path d={`M ${xs[0]} ${y(err[0])} L ${xs[1]} ${y(err[1])}`} stroke={c.stroke} strokeWidth="3.4" />
            {err.map((e, i) => (
              <g key={e}>
                <circle cx={xs[i]} cy={y(e)} r="7" fill={c.stroke} />
                <T x={xs[i] - (low && i === 0 ? 12 : 0)} y={y(e) + (low ? 28 : -16)} size={17} weight={800} color={c.text} anchor={low && i === 0 ? 'end' : 'middle'}>{e.toFixed(2)}%</T>
              </g>
            ))}
            <T x={xs[1] + 22} y={y(err[1]) + 6} size={16} weight={800} color={c.text} anchor="start">{t}</T>
          </g>
        );
      })}
      <T x={450} y={356} size={14} weight={500} color={MUTED}>Số liệu từ bảng 2, He và cộng sự, 2015. Trục dọc bắt đầu từ 24%</T>
    </Fig>
  );
}

/** A 34-layer net can always copy the 18-layer one and let the other 16 layers do nothing. */
function CopyFig() {
  const row = (y: number, name: string, extra?: boolean) => (
    <g>
      <T x={118} y={y + 34} anchor="end" size={17} weight={800}>{name}</T>
      <Arrow pts={[[134, y + 28], [166, y + 28]]} />
      <Box x={170} y={y} w={270} h={56} t="18 lớp đã học tốt" tone="blue" size={17} />
      {extra && (
        <g>
          <Arrow pts={[[444, y + 28], [476, y + 28]]} />
          <Box x={480} y={y} w={240} h={56} t="16 lớp thêm vào" sub="chỉ cần giữ nguyên input" tone="gray" size={16} dash />
        </g>
      )}
      <Arrow pts={[[extra ? 724 : 444, y + 28], [766, y + 28]]} />
      <Box x={770} y={y + 6} w={118} h={44} t={extra ? 'cùng output' : 'output'} tone="green" size={16} />
    </g>
  );
  return (
    <Fig h={176} label="Mạng 34 lớp chép 18 lớp đã học tốt, 16 lớp thêm vào giữ nguyên input, nên cho ra cùng output với mạng 18 lớp">
      {row(10, '18 lớp')}
      {row(106, '34 lớp', true)}
    </Fig>
  );
}

/** Keeping the input unchanged: the block has to rebuild X, or simply return zeros next to a shortcut. */
function KeepFig() {
  const row = (y: number, name: string, shortcut: boolean) => (
    <g>
      <T x={14} y={y - 26} anchor="start" size={17} weight={800}>{name}</T>
      <Vec x={14} y={y} v={JE.x} tone="green" pitch={46} />
      <Arrow pts={[[212, y + 22], [258, y + 22]]} />
      <Box x={262} y={y - 4} w={110} h={52} t="Khối" size={17} />
      <Arrow pts={[[376, y + 22], [414, y + 22]]} />
      <Vec x={418} y={y} v={shortcut ? ZERO : JE.x} tone={shortcut ? 'gray' : 'green'} pitch={46} />
      {shortcut && (
        <g>
          <Arrow pts={[[232, y + 22], [232, y + 74], [652, y + 74], [652, y + 38]]} color={DEEP_BLUE} width={3} />
          <Arrow pts={[[614, y + 22], [638, y + 22]]} />
          <Plus x={652} y={y + 22} />
          <Arrow pts={[[666, y + 22], [690, y + 22]]} />
          <Vec x={694} y={y} v={JE.x} tone="green" pitch={46} />
        </g>
      )}
    </g>
  );
  return (
    <Fig h={262} label="Không có đường tắt, khối phải tự cho ra đúng X. Có đường tắt, khối chỉ cần cho ra 0 vì 0 cộng X bằng X">
      {row(44, 'Không có đường tắt, khối phải tự dựng lại X', false)}
      {row(168, 'Có đường tắt, khối chỉ cần cho ra 0', true)}
    </Fig>
  );
}

const BLOCKS = [['Attention 1', 'blue'], ['Feed Forward 1', 'orange'], ['Attention 2', 'blue'], ['Feed Forward 2', 'orange']] as const satisfies ReadonlyArray<readonly [string, ToneName]>;
const unit = (i: number) => 92 + i * 180;

/** The stream of one word from left to right; every block reads a copy and adds its result back. */
function StreamFig({ parts }: { parts?: boolean }) {
  const y = 178;
  const chip = (cx: number, row: number, t: string, tone: ToneName) => <Box key={t} x={cx - 62} y={y + 34 + row * 34} w={124} h={28} t={t} tone={tone} size={14} rx={9} />;
  return (
    <Fig h={parts ? 394 : 270} label={parts ? 'Sau mỗi khối, dòng chảy có thêm phần của khối đó. Cuối cùng là X cộng phần của cả bốn khối' : 'Residual stream chạy thẳng từ X đến output. Mỗi khối đọc từ dòng này rồi cộng kết quả trở lại'}>
      <Arrow pts={[[58, y], [846, y]]} color={DEEP_BLUE} width={7} />
      <Box x={6} y={y - 21} w={52} h={42} t="X" tone="green" size={18} strong />
      <T x={852} y={y - 24} size={16} weight={800} color={DEEP_BLUE}>Output</T>
      {[0, 1].map((k) => (
        <g key={k}>
          <rect x={unit(k * 2) - 6} y={4} width={342} height={138} rx="16" fill="none" stroke="#CBD5E1" strokeWidth="1.8" strokeDasharray="6 5" />
          <T x={unit(k * 2) + 165} y={28} size={16} weight={800} color={MUTED}>{`Lớp ${k + 1}`}</T>
        </g>
      ))}
      {BLOCKS.map(([t, tone], i) => (
        <g key={t}>
          <Box x={unit(i) + 6} y={42} w={140} h={48} t={t} tone={tone} size={15.5} />
          <Arrow pts={[[unit(i) + 28, y - 4], [unit(i) + 28, 94]]} />
          <Arrow pts={[[unit(i) + 124, 92], [unit(i) + 124, y - 14]]} color={TONES[tone].stroke} width={3} />
          <Plus x={unit(i) + 124} y={y} />
          {!parts && <T x={unit(i) + 28} y={y + 30} size={15}>đọc</T>}
          {!parts && <T x={unit(i) + 124} y={y + 34} size={15} color={TONES[tone].text}>cộng vào</T>}
          {parts && chip(unit(i) + 124, 0, 'X', 'green')}
          {parts && BLOCKS.slice(0, i + 1).map(([name, tn], j) => chip(unit(i) + 124, j + 1, name, tn))}
        </g>
      ))}
      <T x={450} y={parts ? 388 : 256} size={14} weight={500} color={MUTED}>Hình chưa vẽ phần Norm, phần này có bài riêng ở sau</T>
    </Fig>
  );
}

/** One stream per word: Attention spans all of them, Feed Forward stays on its own line. */
function WordStreams() {
  const ys = [84, 164, 244];
  const cols = [[170, 'Attention 1'], [346, 'Feed Forward 1'], [522, 'Attention 2'], [698, 'Feed Forward 2']] as const;
  const [top, mid, low] = ys;
  return (
    <Fig h={306} label="Ba từ là ba dòng song song. Attention nối các dòng với nhau, Feed Forward xử lý từng dòng riêng">
      {cols.map(([x, t], i) => (
        <g key={t}>
          <T x={x + 60} y={28} size={15.5} weight={800} color={TONES[i % 2 ? 'orange' : 'blue'].text}>{t}</T>
          {i % 2 ? ys.map((y) => <Box key={y} x={x} y={y - 27} w={120} h={54} tone="orange" />) : <Box x={x} y={46} w={120} h={236} tone="blue" />}
        </g>
      ))}
      {ys.map((y, i) => (
        <g key={y}>
          <Arrow pts={[[122, y], [880, y]]} color={TONES[WORD_TONES[i]].stroke} width={5} />
          <Box x={12} y={y - 20} w={110} h={40} t={SA_WORDS[i]} tone={WORD_TONES[i]} size={16} />
        </g>
      ))}
      {[170, 522].map((x) => (
        <g key={x}>
          <Arrow pts={[[x + 26, top + 4], [x + 26, mid - 5]]} color={DARK_INK} width={2} />
          <Arrow pts={[[x + 94, mid - 4], [x + 94, top + 5]]} color={DARK_INK} width={2} />
          <Arrow pts={[[x + 26, mid + 4], [x + 26, low - 5]]} color={DARK_INK} width={2} />
          <Arrow pts={[[x + 94, low - 4], [x + 94, mid + 5]]} color={DARK_INK} width={2} />
          <Arrow pts={[[x + 50, top + 4], [x + 50, low - 5]]} color={DARK_INK} width={2} />
          <Arrow pts={[[x + 70, low - 4], [x + 70, top + 5]]} color={DARK_INK} width={2} />
        </g>
      ))}
    </Fig>
  );
}

const KEPT = 0.1;

/** One block: the gradient at R reaches X over two paths, and the two amounts add up. */
function GradOneBlock() {
  return (
    <Fig h={236} label="Gradient 1 ở R đi về X theo hai đường. Qua khối còn 0.1, theo đường tắt giữ nguyên 1, cộng lại là 1.1">
      <T x={778} y={86} size={16} weight={800}>gradient ở R</T>
      <Box x={722} y={96} w={112} h={52} t={1} tone="gray" size={20} />
      <Arrow pts={[[718, 122], [660, 122], [660, 42], [564, 42]]} />
      <Box x={380} y={16} w={180} h={52} t="Self-Attention" tone="green" size={16} />
      <Arrow pts={[[376, 42], [262, 42], [262, 106]]} />
      <T x={612} y={32} size={16} color={MUTED}>{`× ${KEPT}`}</T>
      <T x={318} y={32} size={18} weight={800}>{KEPT}</T>
      <Arrow pts={[[660, 122], [660, 202], [262, 202], [262, 138]]} color={DEEP_BLUE} width={3.4} />
      <T x={470} y={190} size={16} weight={800} color={DEEP_BLUE}>đường tắt × 1</T>
      <T x={318} y={190} size={18} weight={800} color={DEEP_BLUE}>1</T>
      <Plus x={262} y={122} />
      <Arrow pts={[[248, 122], [182, 122]]} />
      <T x={122} y={86} size={16} weight={800}>gradient về tới X</T>
      <Box x={66} y={96} w={112} h={52} t={1 + KEPT} tone="blue" size={20} strong />
    </Fig>
  );
}

/** GradOneBlock four times in a row, without and with the shortcuts. */
function GradFig() {
  const xs = [0, 1, 2, 3, 4].map((i) => 928 - i * 219);
  const row = (y: number, name: string, result: string, shortcut: boolean) => {
    const factor = shortcut ? 1 + KEPT : KEPT;
    const top = shortcut ? y - 38 : y;
    return (
      <g>
        <T x={12} y={top - 46} anchor="start" size={17} weight={800}>{name}</T>
        <T x={196} y={top - 46} anchor="start" size={15} weight={500} color={MUTED}>{result}</T>
        {xs.map((x, i) => {
          const from = xs[i - 1] - 42; // left edge of the value before this one
          const split = from - 14;
          const join = x + 66;
          const mid = (split + join) / 2;
          return (
            <g key={x}>
              <Box x={x - 40} y={y - 21} w={80} h={42} t={Number((factor ** i).toFixed(shortcut ? 2 : 4))} tone={shortcut && i > 0 ? 'sky' : 'gray'} size={17} />
              {i > 0 && (
                <g>
                  <Arrow pts={shortcut ? [[from, y], [split, y], [split, top], [mid + 34, top]] : [[from, y], [mid + 34, y]]} width={1.8} />
                  <Box x={mid - 31} y={top - 19} w={62} h={38} t={`Khối ${5 - i}`} tone="green" size={14} rx={10} />
                  <T x={mid} y={top - 26} size={14} weight={600} color={MUTED}>{`× ${KEPT}`}</T>
                  {shortcut ? (
                    <g>
                      <Arrow pts={[[mid - 34, top], [join, top], [join, y - 14]]} width={1.8} />
                      <Arrow pts={[[split, y], [split, y + 38], [join, y + 38], [join, y + 14]]} color={DEEP_BLUE} width={2.4} />
                      <T x={mid} y={y + 30} size={14} weight={600} color={DEEP_BLUE}>× 1</T>
                      <Plus x={join} y={y} />
                      <Arrow pts={[[join - 13, y], [x + 43, y]]} width={1.8} />
                    </g>
                  ) : <Arrow pts={[[mid - 34, y], [x + 43, y]]} width={1.8} />}
                </g>
              )}
            </g>
          );
        })}
      </g>
    );
  };
  return (
    <Fig w={980} h={342} label="Gradient đi ngược qua bốn khối. Không có đường tắt còn 0.0001, có đường tắt là 1.46">
      {row(68, 'Không có đường tắt', 'lớp đầu khó học', false)}
      {row(228, 'Có đường tắt', 'lớp đầu vẫn học được', true)}
      <T x={52} y={300} size={15}>Lớp đầu</T>
      <T x={928} y={300} size={15}>Lớp cuối</T>
      <Arrow pts={[[884, 295], [96, 295]]} width={1.8} />
      <T x={490} y={330} size={14} weight={500} color={MUTED}>{`Gradient đi ngược. Số ${KEPT} chỉ để minh họa`}</T>
    </Fig>
  );
}

export const RESIDUAL_SLIDES = {
  'rs-name': slide(<><B>Residual</B> nghĩa là <B>phần còn lại</B>. Đường tắt đã mang sẵn X, nên khối chỉ phải học phần còn thiếu để đi từ X tới R.</>, <NameFig />),
  'rs-before': slide(<>Trước ResNet, muốn mạng giỏi hơn thì người ta <B>thêm lớp</B>. Nhưng khi tăng từ 18 lên 34 lớp, mạng lại <B>sai nhiều hơn</B>, kể cả trên tập train.</>, <ErrorFig show={['plain']} />),
  'rs-copy': slide(<>Về lý thuyết, mạng 34 lớp chỉ cần chép mạng 18 lớp rồi để 16 lớp còn lại <B>giữ nguyên input</B> là đã không kém hơn. Thực tế khi train, mạng <B>không tìm ra</B> cách đó.</>, <CopyFig />),
  'rs-keep': slide(<>Một khối gồm nhiều phép tính nên <B>khó cho ra đúng X</B>. Có đường tắt thì việc này dễ hơn nhiều, khối chỉ cần cho ra <B>số 0</B>.</>, <KeepFig />),
  'rs-after': slide(<>Năm 2015, <B>ResNet</B> thêm đường tắt và mạng sâu hơn đã tốt hơn. Nhóm tác giả train được tới <B>152 lớp</B> và thắng cuộc thi phân loại ảnh ImageNet năm đó.</>, <ErrorFig show={['plain', 'res']} />),
  'rs-stream': slide(<>Nối các đường tắt lại, ta được một dòng chạy thẳng qua cả Transformer, gọi là <B>residual stream</B>. Mỗi khối <B>đọc</B> từ dòng này rồi <B>cộng</B> kết quả trở lại.</>, <StreamFig />),
  'rs-sum': slide(<>Không khối nào xóa đi viết lại cả dòng. Vector cuối cùng là <B>X cộng phần của từng khối</B>, nên khối sau đọc được mọi thứ các khối trước đã thêm vào.</>, <StreamFig parts />),
  'rs-words': slide(<>Mỗi từ có <B>một dòng riêng</B>. Các dòng chỉ trao đổi thông tin với nhau ở <B>Attention</B>, còn Feed Forward xử lý từng dòng một.</>, <WordStreams />),
  'rs-grad-one': slide(<>Khi train, gradient đi ngược từ R về X theo <B>hai đường</B>. Qua Self-Attention nó có thể bị nhỏ đi nhiều, ở đây giả sử còn 0.1. Qua đường tắt nó <B>giữ nguyên</B>.</>, <GradOneBlock />),
  'rs-grad': slide(<>Gradient quá nhỏ khi về tới lớp đầu gọi là <B>vanishing gradient</B>. Đường tắt giúp tránh điều này, vì qua mỗi khối luôn có một phần được <B>giữ nguyên</B>.</>, <GradFig />),
};
