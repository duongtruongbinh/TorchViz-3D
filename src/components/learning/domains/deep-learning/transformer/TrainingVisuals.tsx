// Lesson 1.5.8: Training and Inference
import { Arrow, B, Bars, Box, Compare, DARK_INK, DEEP_BLUE, Down, Fig, Frame, Grid, heat, MUTED, Plot, slide, T, Tokens, TONES } from './kit';
import { argmax, byProbability, DEC_INPUT, DEC_TARGET, decode, EN_VOCAB, FR_WORDS, LOGITS, LOSSES, MEAN_LOSS, PROBS, renormalize, round2, show, TARGET_P, withTemperature } from './transformerNumbers';

const COL = (i: number) => 236 + i * 128; // one column per position, shared by every training figure
const PINK = '#B83280';

// ── the training figure: input row → Decoder → output row, one column per position ──
function TrainFig({ show: stage, wrong }: { show: 'pair' | 'shift' | 'parallel' | 'loss' | 'grad'; wrong?: boolean }) {
  const at = (s: 'pair' | 'shift' | 'parallel' | 'loss' | 'grad') => ['pair', 'shift', 'parallel', 'loss', 'grad'].indexOf(stage) >= ['pair', 'shift', 'parallel', 'loss', 'grad'].indexOf(s);
  const grad = stage === 'grad';
  const h = wrong ? 340 : { pair: 168, shift: 168, parallel: 330, loss: 440, grad: 440 }[stage];
  const row = (y: number, t: string, sub?: string) => (
    <g>
      <T x={214} y={y + (sub ? -1 : 6)} anchor="end" size={14.5} weight={800}>{t}</T>
      {sub && <T x={214} y={y + 17} anchor="end" size={13.5} weight={500} color={MUTED}>{sub}</T>}
    </g>
  );
  return (
    <Fig h={h} label="Đầu vào, đầu ra và đáp án của Decoder ở từng vị trí">
      {stage === 'pair' ? (
        <g>
          {row(46, 'Câu nguồn')}
          <Tokens x={COL(0)} y={28} items={FR_WORDS} w={112} gap={16} tones={['green', 'sky', 'violet']} />
          {row(118, 'Câu đích')}
          <Tokens x={COL(0)} y={100} items={DEC_TARGET} w={112} gap={16} />
        </g>
      ) : (
        <g>
          {row(37, 'Input của Decoder')}
          <Tokens x={COL(0)} y={20} items={DEC_INPUT} w={112} gap={16} tones={wrong ? [undefined, 'green'] : undefined} />
          {!at('parallel') && !wrong && (
            <g>
              {DEC_TARGET.slice(0, 4).map((t, i) => <Arrow key={t} pts={[[COL(i) + 64, 114], [COL(i + 1) + 48, 58]]} color="#F0A04B" />)}
              {row(135, 'Đáp án')}
              <Tokens x={COL(0)} y={118} items={DEC_TARGET} w={112} gap={16} />
            </g>
          )}
          {(at('parallel') || wrong) && (
            <g>
              {DEC_INPUT.map((t, i) => <Down key={t} x={COL(i) + 56} y1={58} y2={84} />)}
              <Frame x={222} y={86} w={654} h={74} tone="dec" />
              <T x={549} y={130} size={20} weight={800}>Decoder</T>
              <Arrow pts={[[196, 123], [218, 123]]} />
              <Box x={40} y={98} w={152} h={50} t="Output Encoder" tone="enc" size={14.5} />
              {DEC_INPUT.map((t, i) => <Down key={t} x={COL(i) + 56} y1={164} y2={190} />)}
              {row(209, wrong ? 'Mô hình đoán' : 'Xác suất của', wrong ? undefined : 'từ đúng')}
              {DEC_TARGET.map((t, i) => wrong
                ? <Box key={t} x={COL(i)} y={192} w={112} h={34} t={i === 0 ? 'am' : i === 1 ? 'am' : t} tone={i === 0 ? 'red' : 'plain'} />
                : <Box key={t} x={COL(i)} y={192} w={112} h={34} t={show(TARGET_P[i])} tone="blue" />)}
              {row(279, 'Đáp án')}
              <Tokens x={COL(0)} y={262} items={DEC_TARGET} w={112} gap={16} tones={wrong ? ['green'] : undefined} />
              {wrong && <Arrow pts={[[COL(0) + 56, 300], [COL(0) + 56, 322], [890, 322], [890, 6], [COL(1) + 56, 6], [COL(1) + 56, 18]]} color="#3E6B43" />}
              {wrong && <T x={COL(0) + 56} y={250} size={18} weight={800} color="#B42318">≠</T>}
            </g>
          )}
          {at('loss') && !wrong && (
            <g>
              {LOSSES.map((v, i) => (
                <g key={i}>
                  <Down x={COL(i) + 56} y1={300} y2={322} />
                  <Box x={COL(i)} y={324} w={112} h={34} t={show(v)} tone="red" />
                </g>
              ))}
              {row(341, 'Loss', '−ln(xác suất)')}
              <T x={549} y={400} size={17} weight={800} color="#B42318">Trung bình 5 vị trí = {show(MEAN_LOSS)}</T>
            </g>
          )}
          {grad && (
            <g>
              <Arrow pts={[[888, 341], [894, 341], [894, 123], [880, 123]]} color="#C2410C" width={3} dash="7 5" />
              <Arrow pts={[[222, 144], [196, 144]]} color="#C2410C" width={3} dash="7 5" />
              <T x={116} y={176} size={14} weight={800} color="#C2410C">gradient</T>
            </g>
          )}
        </g>
      )}
    </Fig>
  );
}

function TwoModes() {
  return (
    <Fig h={300} label="Training học trọng số từ cặp câu, inference dùng trọng số đó để dịch câu mới">
      {[
        { x: 20, t: 'Training', tone: 'enc' as const, top: 'Rất nhiều cặp câu Pháp, Anh', mid: 'Transformer', out: 'Bộ trọng số tốt hơn', o: 'amber' as const },
        { x: 470, t: 'Inference', tone: 'dec' as const, top: 'Một câu tiếng Pháp mới', mid: 'Transformer', out: 'Câu tiếng Anh', o: 'green' as const },
      ].map((p) => (
        <g key={p.t}>
          <Frame x={p.x} y={6} w={410} h={288} t={p.t} tone={p.tone} size={20} />
          <Box x={p.x + 65} y={54} w={280} t={p.top} />
          <Down x={p.x + 205} y1={101} y2={129} />
          <Box x={p.x + 65} y={132} w={280} h={54} t={p.mid} tone="blue" size={18} />
          <Down x={p.x + 205} y1={189} y2={217} />
          <Box x={p.x + 65} y={220} w={280} t={p.out} tone={p.o} />
        </g>
      ))}
    </Fig>
  );
}

function ProbTable() {
  return (
    <Fig h={308} w={860} label="Xác suất của mọi từ ở năm vị trí, ô của từ đúng được đánh dấu">
      <Grid x={300} y={46} rows={5} cols={5} cw={92} ch={42} gap={8} colLabels={EN_VOCAB} rowLabels={DEC_INPUT.map((_, t) => DEC_INPUT.slice(0, t + 1).join(' '))}
        cell={(i, j) => {
          const right = EN_VOCAB[j] === DEC_TARGET[i];
          return { t: show(PROBS[i][j]), fill: right ? TONES.blue.fill : '#F8FAFC', color: right ? DEEP_BLUE : MUTED, ring: right ? DEEP_BLUE : undefined };
        }} />
      <T x={290} y={26} anchor="end" size={14} color={MUTED}>input đến vị trí đó</T>
    </Fig>
  );
}

function CrossEntropyCurve() {
  const px = (p: number) => 330 + p * 460;
  const py = (l: number) => 40 + 230 - (l / 4) * 230;
  return (
    <Fig h={322} label="Đường cong âm log của xác suất: xác suất càng thấp, loss càng lớn">
      <Plot x={330} y={40} w={460} h={230} xs={[0, 1]} ys={[0, 4]} yLabel="loss" curves={[{ f: (p) => -Math.log(Math.max(p, 0.0183)), from: 0.0183 }]} />
      {[0, 0.5, 1].map((v) => <T key={v} x={px(v)} y={290} size={13.5} weight={600} color={MUTED}>{v}</T>)}
      <T x={560} y={312} size={14} weight={600} color={MUTED}>xác suất của từ đúng</T>
      <path d={`M ${px(0.73)} 270 V ${py(0.31)}`} stroke="#B42318" strokeWidth="1.8" strokeDasharray="5 4" />
      <circle cx={px(0.73)} cy={py(0.31)} r="7" fill="#B42318" />
      <Box x={40} y={70} w={220} h={48} t="P(I) = 0.73" tone="blue" size={17} />
      <Down x={150} y1={122} y2={160} />
      <T x={166} y={146} anchor="start" size={15} color={MUTED}>−ln</T>
      <Box x={40} y={164} w={220} h={48} t="loss = 0.31" tone="red" size={17} />
    </Fig>
  );
}

// ── inference ──
function InferFig() {
  const w = 66;
  return (
    <Fig h={262} label="Khi dịch, mỗi lượt chạy Decoder chỉ thêm được một từ">
      {[1, 2, 3].map((n, r) => {
        const cx = 145 + r * 300;
        const left = (k: number) => 145 + (k - 1) * 300 - (k * w + (k - 1) * 8) / 2;
        const last = left(n + 1) + n * (w + 8) + w / 2; // the new token of the next round
        return (
          <g key={n}>
            <T x={cx} y={24} size={16} weight={800} color={DEEP_BLUE}>{`Lượt ${n}`}</T>
            <Tokens x={left(n)} y={62} items={DEC_INPUT.slice(0, n)} w={w} gap={8} />
            <Down x={cx} y1={100} y2={128} />
            <Box x={cx - 100} y={131} w={200} h={48} t="Decoder" tone="dec" size={17} />
            <Down x={cx} y1={182} y2={210} />
            <Box x={cx - 48} y={213} w={96} h={40} t={DEC_TARGET[n - 1]} tone="blue" strong size={16} />
            {r < 2 && <Arrow pts={[[cx + 52, 233], [cx + 150, 233], [cx + 150, 44], [last, 44], [last, 59]]} color={PINK} dash="6 5" />}
          </g>
        );
      })}
    </Fig>
  );
}

const P0 = PROBS[0];
const barItems = (p: ReadonlyArray<number>) => EN_VOCAB.map((t, i) => [t, p[i]] as const);

function BeamTree() {
  // Illustrative probabilities: the best first word does not start the best sentence
  const node = (x: number, y: number, t: string, tone: 'plain' | 'red' | 'green') => <Box x={x} y={y} w={96} h={40} t={t} tone={tone} strong={tone !== 'plain'} />;
  return (
    <Fig h={318} label="Cây lựa chọn: greedy đi nhánh 0.6 rồi 0.4, trong khi nhánh 0.4 rồi 0.9 có tích lớn hơn">
      <Box x={402} y={8} w={96} h={40} t="<EOS>" tone="orange" />
      <Arrow pts={[[430, 50], [258, 108]]} color="#DC6B6B" width={3} />
      <Arrow pts={[[470, 50], [642, 108]]} color="#7FB27A" width={3} />
      <T x={316} y={72} size={16} color="#B42318">0.6</T>
      <T x={584} y={72} size={16} color="#3E6B43">0.4</T>
      {node(202, 112, 'A', 'red')}
      {node(602, 112, 'B', 'green')}
      <Arrow pts={[[232, 154], [150, 206]]} color="#DC6B6B" width={3} />
      <Arrow pts={[[268, 154], [350, 206]]} />
      <Arrow pts={[[632, 154], [550, 206]]} color="#7FB27A" width={3} />
      <Arrow pts={[[668, 154], [750, 206]]} />
      <T x={164} y={178} size={16} color="#B42318">0.4</T>
      <T x={336} y={178} size={16} color={MUTED}>0.3</T>
      <T x={564} y={178} size={16} color="#3E6B43">0.9</T>
      <T x={736} y={178} size={16} color={MUTED}>0.1</T>
      {node(96, 210, 'A C', 'red')}
      {node(306, 210, 'A D', 'plain')}
      {node(496, 210, 'B C', 'green')}
      {node(706, 210, 'B D', 'plain')}
      <T x={144} y={282} size={16} weight={800} color="#B42318">0.6 × 0.4 = 0.24</T>
      <T x={544} y={282} size={16} weight={800} color="#3E6B43">0.4 × 0.9 = 0.36</T>
      <T x={144} y={306} size={14} weight={600} color={MUTED}>greedy</T>
      <T x={544} y={306} size={14} weight={600} color={MUTED}>câu tốt hơn</T>
    </Fig>
  );
}

// Beam search with width 2 on the toy model: every number is a real run of the Decoder of 1.5.7
type Beam = { words: string[]; p: number };
const expand = (beams: Beam[]): Beam[] =>
  beams.flatMap((b) => {
    const probs = decode(['<EOS>', ...b.words]).probs[b.words.length];
    return byProbability(probs).slice(0, 2).map((i) => ({ words: [...b.words, EN_VOCAB[i]], p: round2(b.p * probs[i]) }));
  }).sort((a, b) => b.p - a.p);
const BEAM_1 = expand([{ words: [], p: 1 }]);
const BEAM_2 = expand(BEAM_1);

function BeamRun() {
  return (
    <Fig h={330} label="Beam search giữ hai câu dở dang tốt nhất ở mỗi bước">
      <Box x={390} y={6} w={120} h={38} t="<EOS>" tone="orange" />
      {BEAM_1.map((b, i) => {
        const x = 170 + i * 400;
        return (
          <g key={b.words.join()}>
            <Arrow pts={[[430 + i * 40, 46], [x + 80, 96]]} color={DEEP_BLUE} />
            <Box x={x} y={98} w={160} h={44} t={`${b.words.join(' ')}  ·  ${show(b.p)}`} tone="blue" strong size={16} />
          </g>
        );
      })}
      {BEAM_2.map((b) => {
        const parent = BEAM_1.findIndex((a) => a.words[0] === b.words[0]);
        const k = BEAM_2.filter((o) => o.words[0] === b.words[0]).indexOf(b);
        const keep = BEAM_2.indexOf(b) < 2;
        const x = 70 + parent * 400 + k * 190;
        return (
          <g key={b.words.join()} opacity={keep ? 1 : 0.5}>
            <Arrow pts={[[250 + parent * 400 + (k ? 30 : -30), 146], [x + 85, 212]]} color={keep ? DEEP_BLUE : '#94A3B8'} />
            <Box x={x} y={214} w={170} h={44} t={`${b.words.join(' ')}  ·  ${show(b.p)}`} tone={keep ? 'blue' : 'gray'} strong={keep} dash={!keep} size={16} />
            <T x={x + 85} y={284} size={14.5} weight={800} color={keep ? DEEP_BLUE : MUTED}>{keep ? 'giữ' : 'bỏ'}</T>
          </g>
        );
      })}
      <T x={450} y={320} size={14.5} weight={600} color={MUTED}>mỗi số là tích xác suất của các từ đã chọn</T>
    </Fig>
  );
}

const TEMPS = [0.5, 1, 2] as const;
function TemperatureFig() {
  return (
    <Fig h={262} label="Phân phối xác suất ở nhiệt độ 0.5, 1 và 2">
      {TEMPS.map((t, k) => {
        const p = withTemperature(LOGITS[0], t);
        return (
          <g key={t}>
            <T x={170 + k * 296} y={26} size={17} weight={800} color={DEEP_BLUE}>{`T = ${t}`}</T>
            <Bars x={10 + k * 296} y={48} items={barItems(p)} w={130} labelW={84} best={argmax(p)} />
          </g>
        );
      })}
    </Fig>
  );
}

const T2 = withTemperature(LOGITS[0], 2);
const ORDER = byProbability(T2);
function CutFig({ keep, title }: { keep: readonly number[]; title: string }) {
  const kept = renormalize(T2, keep);
  const cut = 40 + 5 * 34;
  return (
    <Fig h={cut + 88 + keep.length * 34} label={title} max="max-w-3xl">
      <T x={250} y={66} anchor="end" size={16} weight={800}>Trước khi cắt</T>
      <Bars x={250} y={40} h={26} gap={8} w={380} items={ORDER.map((i) => [EN_VOCAB[i], T2[i]] as const)} best={ORDER.map((i, r) => (keep.includes(i) ? r : -1)).filter((r) => r >= 0)} op={(r) => (keep.includes(ORDER[r]) ? 1 : 0.45)} />
      <Down x={450} y1={cut + 6} y2={cut + 48} color={DEEP_BLUE} width={3} />
      <T x={470} y={cut + 33} anchor="start" color={DEEP_BLUE}>chia lại cho tổng bằng 1</T>
      <T x={250} y={cut + 88} anchor="end" size={16} weight={800}>Sau khi cắt</T>
      <Bars x={250} y={cut + 62} h={26} gap={8} w={380} items={ORDER.slice(0, keep.length).map((i) => [EN_VOCAB[i], kept[i]] as const)} best={ORDER.slice(0, keep.length).map((_, r) => r)} bestTone="green" />
    </Fig>
  );
}

function TeacherCompare() {
  return (
    <Fig h={270} label="Khi train mọi vị trí tính trong một lượt, khi dịch phải chạy nhiều lượt">
      <Frame x={14} y={6} w={424} h={258} t="Training" tone="enc" />
      <Tokens x={34} y={56} items={DEC_INPUT} w={70} gap={8} size={14} />
      {DEC_INPUT.map((t, i) => <Down key={t} x={69 + i * 78} y1={94} y2={122} />)}
      <Box x={34} y={126} w={382} h={52} t="Decoder, một lượt" tone="blue" size={17} />
      {DEC_INPUT.map((t, i) => <Down key={t} x={69 + i * 78} y1={182} y2={210} />)}
      <Tokens x={34} y={214} items={DEC_TARGET} w={70} gap={8} size={14} />
      <Frame x={462} y={6} w={424} h={258} t="Inference" tone="dec" />
      {DEC_INPUT.map((t, i) => {
        const x = 482 + i * 78;
        return (
          <g key={t}>
            <Box x={x} y={56} w={70} h={34} t={t} tone={i === 0 ? 'orange' : 'plain'} size={14} />
            <Down x={x + 35} y1={94} y2={122} />
            <Box x={x} y={126} w={70} h={52} t={`Lượt ${i + 1}`} tone="blue" size={15} />
            <Down x={x + 35} y1={182} y2={210} />
            <Box x={x} y={214} w={70} h={34} t={DEC_TARGET[i]} tone={i === 4 ? 'orange' : 'plain'} size={14} />
          </g>
        );
      })}
    </Fig>
  );
}

function HeatRow() {
  return (
    <Fig h={150} label="Greedy chọn ô có xác suất cao nhất">
      <Grid x={150} y={46} rows={1} cols={5} cw={110} ch={54} gap={12} colLabels={EN_VOCAB} size={18}
        cell={(_, j) => ({ t: show(P0[j]), fill: heat(P0[j] * 0.6), color: DARK_INK, ring: j === argmax(P0) ? DEEP_BLUE : undefined })} />
      <T x={449} y={136} size={16} weight={800} color={DEEP_BLUE}>chọn "I"</T>
    </Fig>
  );
}

export const TRAINING_SLIDES = {
  'tg-modes': slide(<>Ở node trước, ta dịch bằng bộ trọng số có sẵn. Bộ trọng số đó được học trong giai đoạn <B>Training</B>.</>, <TwoModes />),
  'tg-pair': slide(<>Mỗi mẫu huấn luyện là <B>một cặp câu</B>, gồm câu nguồn và bản dịch đúng.</>, <TrainFig show="pair" />),
  'tg-shift': slide(<>Input của Decoder là đáp án <B>dịch sang phải một ô</B>. Ở mỗi vị trí, mô hình phải đoán từ kế tiếp.</>, <TrainFig show="shift" />),
  'tg-teacher': slide(<>Nếu mô hình đoán sai, vị trí sau vẫn nhận <B>từ đúng</B>. Cách này gọi là <B>Teacher Forcing</B>.</>, <TrainFig show="shift" wrong />),
  'tg-parallel': slide(<>Vì cả câu đích đã biết trước, <B>năm vị trí được tính cùng lúc</B> trong một lượt chạy.</>, <TrainFig show="parallel" />),
  'tg-probs': slide(<>Mỗi vị trí cho một bảng xác suất. Ta chỉ cần đọc ô của <B>từ đúng</B>.</>, <ProbTable />),
  'tg-ce': slide(<><B>Cross-Entropy</B> đổi xác suất của từ đúng thành mức phạt. Xác suất càng thấp, mức phạt càng lớn.</>, <CrossEntropyCurve />),
  'tg-loss': slide(<>Tính loss ở cả năm vị trí rồi lấy <B>trung bình</B>.</>, <TrainFig show="loss" />),
  'tg-grad': slide(<>Từ loss, <B>backpropagation</B> đi ngược qua Decoder rồi sang cả Encoder để cập nhật mọi trọng số.</>, <TrainFig show="grad" />),
  'tg-infer': slide(<>Khi dịch thật thì không có đáp án. Decoder phải chạy <B>từng lượt một</B>, dùng lại từ vừa sinh ra.</>, <InferFig />),
  'tg-compare': slide(<>Cùng một Decoder, nhưng Training chạy <B>một lượt</B> cho cả câu, còn Inference chạy <B>một lượt cho mỗi từ</B>.</>, <TeacherCompare />),
  'tg-greedy': slide(<>Cách chọn từ đơn giản nhất là <B>Greedy</B>, luôn lấy từ có xác suất cao nhất.</>, <HeatRow />),
  'tg-beam-why': slide(<>Greedy có thể bỏ lỡ câu tốt hơn, vì từ đầu tốt nhất <B>chưa chắc</B> mở ra câu tốt nhất. Các số ở đây chỉ để minh họa.</>, <BeamTree />),
  'tg-beam': slide(<><B>Beam Search</B> giữ lại vài câu dở dang tốt nhất ở mỗi bước. Đây là beam rộng 2 trên chính mô hình của ta.</>, <BeamRun />),
  'tg-temperature': slide(<>Khi viết tự do, ta <B>bốc ngẫu nhiên</B> theo xác suất. <B>Temperature</B> chia logits trước softmax để phân phối nhọn hơn hoặc phẳng hơn.</>, <TemperatureFig />),
  'tg-topk': slide(<><B>Top-k</B> chỉ giữ k từ có xác suất cao nhất rồi mới bốc. Ở đây T = 2 và k = 2.</>, <CutFig keep={ORDER.slice(0, 2)} title="Top-k với k bằng 2" />),
  'tg-topp': slide(<><B>Top-p</B> giữ ít từ nhất sao cho tổng xác suất đạt p. Với p = 0.85, ta giữ ba từ.</>, <CutFig keep={ORDER.slice(0, 3)} title="Top-p với p bằng 0.85" />),
  'tg-summary': slide(<>Cách chọn từ tùy vào <B>việc cần làm</B>.</>, (
    <Compare cols={[
      { t: 'Cần bám sát đáp án', tone: 'blue', rows: [['Ví dụ', 'Dịch máy, tóm tắt'], ['Cách chọn', 'Greedy hoặc Beam Search'], ['Bài báo Transformer gốc', 'Beam rộng 4']] }, { t: 'Cần đa dạng', tone: 'orange', rows: [['Ví dụ', 'Trò chuyện, viết truyện'], ['Cách chọn', 'Bốc ngẫu nhiên với temperature, top-k, top-p'], ['Nguồn', 'Top-k (Fan và cộng sự, 2018), Top-p (Holtzman và cộng sự, 2020)']] }]} />
  )),
};
