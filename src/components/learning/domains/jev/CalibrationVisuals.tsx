// Lesson 3.1: what a probability should mean, how to check it, and how temperature repairs it.
import { useState } from 'react';
import { Arrow, B, Bars, Box, DEEP_BLUE, Fig, MUTED, slide, type SlideFn, Sources, T } from '../llm-ai-engineering/transformer/kit';
import { measure, NEWS } from './calibrationData';
import { Slider } from './Demo';
import { TICKET } from './jevNumbers';
import { LabStart } from './Lab';
import { Message, Note, Options } from './Ticket';

const SAID = '#94A3B8';
const WRONG = '#DC6B6B';
const pct = (v: number) => `${Math.round(v * 100)}%`;

// Example request of arXiv 2610.17205v2, Table 6: raw scores of Jeff-1.0-Large, and its temperature for choices
const ORDER = [['Đơn số 4411 bị trừ tiền hai lần.'], ['Lần trừ thứ hai còn đang treo.'], ['Khách đòi lại tiền.']] as const;
const JEFF_TEAMS = ['Thanh toán', 'Kỹ thuật', 'Trả hàng'] as const;
const JEFF_SCORES = [26.41, 19.65, 23.77];
const JEFF_T = 1.52;
const softmax = (scores: readonly number[], t: number) => {
  const e = scores.map((s) => Math.exp((s - scores[0]) / t));
  const sum = e.reduce((a, b) => a + b, 0);
  return e.map((v) => v / sum);
};
const RAW = softmax(JEFF_SCORES, 1);
const SOFT = softmax(JEFF_SCORES, JEFF_T);
const JeffNote = ({ y }: { y: number }) => <Note y={y}>Số của Jeff-1.0-Large, một LLM mở đã train thêm để chọn đáp án. Không phải số của Jev</Note>;

const ShopFig = () => (
  <Fig h={258} label="Khách bị trừ tiền hai lần. Mô hình chọn Thanh toán với 0.93. Cửa hàng muốn tự hoàn tiền">
    <Message x={6} y={6} lines={ORDER} />
    <Arrow pts={[[368, 70], [476, 70]]} />
    <Options x={490} y={6} items={JEFF_TEAMS.map((t, i) => [t, RAW[i]] as const)} hot={[0]} w={190} pitch={46} />
    <path d="M 6 154 H 894" stroke="#E2E8F0" strokeWidth={1.6} />
    <Box x={150} y={174} w={210} h={48} t="Thanh toán 0.93" tone="blue" size={18} />
    <Arrow pts={[[372, 198], [474, 198]]} />
    <Box x={490} y={174} w={330} h={48} t="Tự hoàn tiền, không cần người xem" size={17} />
    <JeffNote y={250} />
  </Fig>
);

/** One small square per answer: blue is right, red is wrong. */
function Squares({ x, y, n, right, cols, cell = 20, gap = 4 }: { x: number; y: number; n: number; right: number; cols: number; cell?: number; gap?: number }) {
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => (
        <rect key={i} x={x + (i % cols) * (cell + gap)} y={y + Math.floor(i / cols) * (cell + gap)} width={cell} height={cell} rx={4} fill={i < right ? DEEP_BLUE : WRONG} opacity={i < right ? 0.78 : 1} />
      ))}
    </g>
  );
}

const HundredFig = () => (
  <Fig h={250} label="100 tin mà mô hình nói 0.93: 93 ô đúng, 7 ô sai">
    <Squares x={120} y={6} n={100} right={93} cols={10} />
    <T x={420} y={46} anchor="start" size={18} weight={500}>100 tin mà mô hình đều nói 0.93</T>
    <T x={420} y={118} anchor="start" size={44} weight={800} color={DEEP_BLUE}>93</T>
    <T x={502} y={118} anchor="start" size={18}>tin nó chọn đúng</T>
    <T x={420} y={186} anchor="start" size={44} weight={800} color={WRONG}>7</T>
    <T x={502} y={186} anchor="start" size={18}>tin nó chọn sai</T>
    <T x={420} y={228} anchor="start" size={16} weight={500} color={MUTED}>Vẫn có sai, nhưng biết trước là khoảng bao nhiêu</T>
  </Fig>
);

const PILES = [[0.5, 5], [0.7, 7], [0.9, 9]] as const;
const PilesFig = () => (
  <Fig h={246} label="Câu trả lời xếp thành ba nhóm theo số mô hình đã nói, rồi đếm số câu đúng trong mỗi nhóm">
    {PILES.map(([p, right], i) => {
      const x = 30 + i * 292;
      return (
        <g key={p}>
          <rect x={x} y={6} width={256} height={204} rx={18} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.8} />
          <T x={x + 128} y={40} size={18}>{`Mô hình nói ${p.toFixed(1)}`}</T>
          <Squares x={x + 27} y={62} n={10} right={right} cols={5} cell={34} gap={8} />
          <T x={x + 128} y={186} size={18} weight={800} color={DEEP_BLUE}>{`Đúng ${right} trong 10`}</T>
        </g>
      );
    })}
    <Note y={238}>Số chỉ để minh họa. Ô xanh là câu đúng, ô đỏ là câu sai</Note>
  </Fig>
);

type Pair = { name: string; said: number; right: number; n?: number };

/** Two upright bars per group: what the model said (grey) and the share that is right (blue). */
function Pairs({ x, y, w, h, groups, bar = 40 }: { x: number; y: number; w: number; h: number; groups: readonly Pair[]; bar?: number }) {
  const step = w / groups.length;
  return (
    <g>
      <path d={`M ${x} ${y + h} H ${x + w}`} stroke="#94A3B8" strokeWidth={1.8} />
      {groups.map((g, i) => {
        const c = x + (i + 0.5) * step;
        const few = g.n !== undefined && g.n < 10;
        return (
          <g key={g.name}>
            {g.n !== 0 && (
              <g opacity={few ? 0.35 : 1}>
                {([[g.said, SAID, -bar - 2], [g.right, DEEP_BLUE, 2]] as const).map(([v, fill, dx]) => (
                  <g key={fill}>
                    <rect x={c + dx} y={y + h - Math.max(2, v * h)} width={bar} height={Math.max(2, v * h)} rx={5} fill={fill} opacity={0.85} />
                    <T x={c + dx + bar / 2} y={y + h - v * h - 8} size={15} weight={fill === SAID ? 600 : 800} color={fill === SAID ? '#475569' : DEEP_BLUE}>{v.toFixed(2)}</T>
                  </g>
                ))}
              </g>
            )}
            <T x={c} y={y + h + 24} size={15}>{g.name}</T>
            {g.n !== undefined && <T x={c} y={y + h + 44} size={14} weight={500} color={MUTED}>{`${g.n} câu`}</T>}
          </g>
        );
      })}
    </g>
  );
}

const Legend = ({ x, y }: { x: number; y: number }) => (
  <g>
    <rect x={x} y={y - 13} width={16} height={16} rx={4} fill={SAID} />
    <T x={x + 24} y={y} anchor="start" size={15} weight={500}>mô hình nói</T>
    <rect x={x + 130} y={y - 13} width={16} height={16} rx={4} fill={DEEP_BLUE} />
    <T x={x + 154} y={y} anchor="start" size={15} weight={500}>đúng thật</T>
  </g>
);

const ExtremesFig = () => (
  <Fig h={272} label="Tốt nhất: ba nhóm nói bao nhiêu đúng bấy nhiêu. Xấu nhất: nói 1.00 mà sai hết">
    <Legend x={330} y={18} />
    <T x={30} y={48} anchor="start" size={18} weight={800} color={DEEP_BLUE}>Tốt nhất</T>
    <Pairs x={30} y={90} w={500} h={120} groups={PILES.map(([p, r]) => ({ name: `nhóm ${p}`, said: p, right: r / 10 }))} />
    <path d="M 570 44 V 236" stroke="#E2E8F0" strokeWidth={1.6} />
    <T x={610} y={48} anchor="start" size={18} weight={800} color="#B42318">Xấu nhất</T>
    <Pairs x={610} y={90} w={260} h={120} groups={[{ name: 'câu nào cũng nói 1, mà sai hết', said: 1, right: 0 }]} />
    <Note y={264}>Số chỉ để minh họa</Note>
  </Fig>
);

/** How many answers of a group are wrong. */
const wrongIn = (g: Pair & { n: number }) => Math.round((1 - g.right) * g.n);

const RAW_RUN = measure(NEWS, 1);
const TOP = RAW_RUN.groups[4];
const topRight = Math.round(TOP.right * TOP.n);
const RealFig = () => (
  <Fig h={266} label={`${TOP.n} tin mà Qwen nói từ 0.9 trở lên, trung bình ${TOP.said.toFixed(2)}, chỉ ${topRight} tin đúng`}>
    <Squares x={20} y={6} n={TOP.n} right={topRight} cols={25} cell={16} gap={4} />
    <T x={560} y={30} anchor="start" size={17} weight={500}>{`${TOP.n} trong ${NEWS.length} tin nó nói từ 0.9`}</T>
    <T x={560} y={96} anchor="start" size={44} weight={800} color="#475569">{TOP.said.toFixed(2)}</T>
    <T x={684} y={94} anchor="start" size={18}>nó nói, trung bình</T>
    <T x={560} y={162} anchor="start" size={44} weight={800} color={DEEP_BLUE}>{TOP.right.toFixed(2)}</T>
    <T x={684} y={160} anchor="start" size={18}>đúng thật</T>
    <T x={560} y={208} anchor="start" size={17} weight={500} color="#B42318">{`${wrongIn(TOP)} tin sai mà vẫn nói rất chắc`}</T>
    <Note y={260}>Qwen2.5-0.5B-Instruct xếp 300 tin của AG News vào bốn mục: thế giới, thể thao, kinh doanh, công nghệ. Mỗi ô một tin</Note>
  </Fig>
);

const EceFig = () => {
  const rows = RAW_RUN.groups.filter((g) => g.n > 0);
  const X = [100, 220, 320, 420, 520, 740];
  const end = 66 + rows.length * 34;
  return (
    <Fig h={end + 30} label={`Cộng phần lệch của các nhóm được ECE ${RAW_RUN.ece.toFixed(3)}`}>
      {['Nhóm', 'Số câu', 'Nói', 'Đúng', 'Lệch', 'Lệch × phần câu của nhóm'].map((t, i) => <T key={t} x={X[i]} y={22} size={15} weight={500} color={MUTED}>{t}</T>)}
      <path d="M 30 36 H 870" stroke="#94A3B8" strokeWidth={1.4} />
      {rows.map((g, i) => {
        const y = 62 + i * 34;
        const gap = Math.abs(g.said - g.right);
        const big = g === TOP;
        return (
          <g key={g.name}>
            {big && <rect x={30} y={y - 23} width={840} height={34} rx={10} fill="#EAF1FB" />}
            {[g.name, `${g.n}`, g.said.toFixed(3), g.right.toFixed(3), gap.toFixed(3)].map((t, k) => <T key={k} x={X[k]} y={y} size={17} weight={big ? 700 : 500}>{t}</T>)}
            <T x={X[5]} y={y} size={17} weight={big ? 800 : 500} color={big ? DEEP_BLUE : undefined}>{`${gap.toFixed(3)} × ${g.n}/${NEWS.length} = ${((gap * g.n) / NEWS.length).toFixed(3)}`}</T>
          </g>
        );
      })}
      <path d={`M 560 ${end - 16} H 870`} stroke="#94A3B8" strokeWidth={1.4} />
      <T x={30} y={end + 16} anchor="start" size={14} weight={500} color={MUTED}>ECE bằng 0 là khớp hoàn toàn, bằng 1 là lệch hết mức</T>
      <T x={690} y={end + 18} size={18}>Cộng lại, ECE</T>
      <T x={806} y={end + 20} size={26} weight={800} color={DEEP_BLUE}>{RAW_RUN.ece.toFixed(3)}</T>
    </Fig>
  );
};

const COL = [250, 400, 590, 760];
const DivideFig = () => (
  <Fig h={268} label="Điểm 26.41, 19.65, 23.77 chia cho 1.52 thành 17.38, 12.93, 15.64. Xác suất của Thanh toán từ 0.93 xuống 0.84">
    <rect x={516} y={2} width={326} height={174} rx={16} fill="#EAF1FB" />
    {['Điểm thô', 'Xác suất', `Điểm chia ${JEFF_T}`, 'Xác suất'].map((t, i) => <T key={i} x={COL[i]} y={24} size={15} weight={500} color={MUTED}>{t}</T>)}
    {JEFF_TEAMS.map((t, i) => {
      const y = 40 + i * 44;
      return (
        <g key={t}>
          <Box x={40} y={y} w={130} h={38} rx={11} t={t} size={16} tone={i ? 'plain' : 'blue'} />
          {[JEFF_SCORES[i], RAW[i], JEFF_SCORES[i] / JEFF_T, SOFT[i]].map((v, k) => (
            <T key={k} x={COL[k]} y={y + 26} size={k % 2 ? 20 : 17} weight={k % 2 && !i ? 800 : 500} color={k % 2 && !i ? DEEP_BLUE : undefined}>{v.toFixed(2)}</T>
          ))}
          <Arrow pts={[[288, y + 20], [356, y + 20]]} />
          <Arrow pts={[[634, y + 20], [716, y + 20]]} />
          {i === 0 && [322, 673].map((x) => <T key={x} x={x} y={y + 13} size={14} weight={500} color={MUTED}>softmax</T>)}
        </g>
      );
    })}
    <T x={325} y={206} size={16} weight={500}>{`Thanh toán hơn Trả hàng ${(JEFF_SCORES[0] - JEFF_SCORES[2]).toFixed(2)} điểm`}</T>
    <T x={679} y={206} size={16}>{`Chỉ còn hơn ${((JEFF_SCORES[0] - JEFF_SCORES[2]) / JEFF_T).toFixed(2)} điểm, vẫn đứng đầu`}</T>
    <Note y={236}>Softmax đổi các điểm thô thành xác suất, cộng lại bằng 1</Note>
    <JeffNote y={260} />
  </Fig>
);

const verdict = (gap: number) => (gap > 0.03 ? 'Nói quá chắc' : gap < -0.03 ? 'Nói quá dè dặt' : 'Nói gần khớp');
function TemperatureDemo() {
  const [t, setT] = useState(1);
  const m = measure(NEWS, t);
  const gap = m.said - m.right;
  const ok = Math.abs(gap) <= 0.03;
  return (
    <div>
      <Fig h={262} label={`Temperature ${t.toFixed(1)}: ECE ${m.ece.toFixed(3)}, ${verdict(gap)}`}>
        <Legend x={20} y={18} />
        <Pairs x={10} y={54} w={630} h={150} groups={m.groups} bar={38} />
        <rect x={672} y={30} width={218} height={214} rx={18} fill={ok ? '#EAF1FB' : '#F8FAFC'} stroke={ok ? DEEP_BLUE : '#CBD5E1'} strokeWidth={1.8} />
        <T x={781} y={56} size={15} weight={500} color={MUTED}>ECE</T>
        <T x={781} y={96} size={40} weight={800} color={DEEP_BLUE}>{m.ece.toFixed(3)}</T>
        <T x={781} y={126} size={18} weight={700}>{verdict(gap)}</T>
        <path d="M 692 142 H 870" stroke="#CBD5E1" strokeWidth={1.4} />
        <T x={781} y={168} size={16} weight={500}>{`Nói trung bình ${pct(m.said)}`}</T>
        <T x={781} y={194} size={16} weight={500}>{`Chọn đúng ${pct(m.right)}`}</T>
        <T x={781} y={220} size={16} weight={500} color="#B42318">{`Nói từ 0.9 mà sai: ${wrongIn(m.groups[4])}`}</T>
      </Fig>
      <Slider label="Temperature" value={t} min={1} max={8} step={0.1} onChange={setT} show={t.toFixed(1)} />
    </div>
  );
}

// Temperature the lab picks on the first half of the items
const FIT_T = 2.8;
const TEST = NEWS.slice(NEWS.length / 2);
const BEFORE = measure(TEST, 1);
const AFTER = measure(TEST, FIT_T);
const SplitFig = () => (
  <Fig h={262} label={`Chọn temperature ${FIT_T} trên 150 tin đầu, đo trên 150 tin sau: ECE từ ${BEFORE.ece.toFixed(3)} xuống ${AFTER.ece.toFixed(3)}`}>
    <Box x={20} y={24} w={210} h={66} t="150 tin đầu" sub="để chọn temperature" size={17} />
    <Arrow pts={[[242, 57], [316, 57]]} />
    <Box x={330} y={30} w={210} h={54} t={`temperature ${FIT_T}`} tone="blue" size={18} />
    <Arrow pts={[[435, 92], [435, 150]]} color={DEEP_BLUE} />
    <Box x={20} y={150} w={210} h={66} t="150 tin sau" sub="chỉ để đo" size={17} />
    <Arrow pts={[[242, 183], [316, 183]]} />
    <Box x={330} y={156} w={210} h={54} t="đo ECE" tone="gray" size={18} />
    <path d="M 576 18 V 224" stroke="#E2E8F0" strokeWidth={1.6} />
    <T x={604} y={42} anchor="start" size={16} weight={500} color={MUTED}>ECE trên 150 tin sau</T>
    <Bars x={596} y={58} labelW={70} w={150} h={34} gap={14} full={BEFORE.ece} best={1} fmt={(v) => v.toFixed(3)} items={[['Trước', BEFORE.ece], ['Sau', AFTER.ece]]} />
    <T x={604} y={180} anchor="start" size={16} weight={500} color={MUTED}>Nói từ 0.9 mà vẫn sai</T>
    <T x={604} y={208} anchor="start" size={18}>{`${wrongIn(BEFORE.groups[4])} trong ${BEFORE.groups[4].n} tin, còn `}<tspan fill={DEEP_BLUE} style={{ fontWeight: 800 }}>{`${wrongIn(AFTER.groups[4])} trong ${AFTER.groups[4].n}`}</tspan></T>
    <Note y={254}>{`${FIT_T} chọn trên 150 tin đầu, nên khác số ở trang trước, nơi ta kéo trên cả 300 tin`}</Note>
  </Fig>
);

// Table 21 prints the calibration score of choice questions, 58.6 and 84.0; section 3 defines it as 100 (1 - ECE / 0.5)
const eceOf = (score: number) => 0.5 * (1 - score / 100);
const GEMMA_ECE = [['Chưa chia', eceOf(58.6)], ['Chia cho 6.0', eceOf(84)]] as const;
const GemmaFig = () => (
  <Fig h={196} label="ECE của Gemma 4 31B từ 0.207 xuống 0.080 khi chia điểm cho 6.0">
    <T x={60} y={24} anchor="start" size={18}>ECE của Gemma 4 31B, càng thấp càng khớp</T>
    <Bars x={60} y={42} labelW={130} w={560} h={42} gap={16} full={GEMMA_ECE[0][1]} best={1} fmt={(v) => v.toFixed(3)} items={GEMMA_ECE} />
    <Note y={184}>Đo trên bộ OpenDecisions của chính nhóm tác giả. ECE tính lại từ điểm trong Bảng 21, arXiv 2610.17205v2</Note>
  </Fig>
);

const JEV_ECE = [['SST-2, khen hay chê', 0.015], ['CLINC150, 151 ý định', 0.025], ['AG News, mục của tin', 0.077], ['Banking77, 77 ý định', 0.087], ['Emotion, cảm xúc', 0.279]] as const;
const JevFig = () => (
  <Fig h={250} label="ECE của Jev: SST-2 0.015, CLINC150 0.025, AG News 0.077, Banking77 0.087, Emotion 0.279">
    <Bars x={60} y={6} labelW={200} w={500} h={30} gap={12} full={0.279} best={4} tone="gray" bestTone="blue" fmt={(v) => v.toFixed(3)} items={JEV_ECE} />
    <Note y={242}>ECE của jev-1.13.0, càng thấp càng khớp. Trung vị trên 22 bộ chọn đáp án là 0.028. arXiv 2609.37647</Note>
  </Fig>
);

const NextFig = () => (
  <Fig h={258} label="Tin này Jev chỉ nói Thanh toán 0.54, chưa biết nên làm gì">
    <Message x={6} y={6} />
    <Arrow pts={[[368, 70], [476, 70]]} />
    <Options x={490} y={6} items={TICKET.team} hot={[2]} w={190} pitch={46} />
    <path d="M 6 154 H 894" stroke="#E2E8F0" strokeWidth={1.6} />
    <Box x={150} y={174} w={210} h={48} t="Thanh toán 0.54" tone="blue" size={18} />
    <Arrow pts={[[372, 198], [474, 198]]} />
    <Box x={490} y={174} w={330} h={48} t="??" dash size={20} />
    <Note y={250}>Kết quả ghi trong tài liệu của Jev</Note>
  </Fig>
);

const LabEndFig = () => (
  <Fig h={234} label="Chưa chia: 137 tin nói từ 0.9, sai 28. Chia cho 2.8: 70 tin nói từ 0.9, sai 4">
    {([['Chưa chia', BEFORE], [`Chia cho ${FIT_T}`, AFTER]] as const).map(([t, m], i) => {
      const g = m.groups[4];
      const x = 30 + i * 450;
      return (
        <g key={t}>
          <T x={x} y={22} anchor="start" size={18} weight={800} color={i ? DEEP_BLUE : undefined}>{t}</T>
          <T x={x + 390} y={22} anchor="end" size={16} weight={500}>{`ECE ${m.ece.toFixed(3)}`}</T>
          <Squares x={x} y={38} n={g.n} right={g.n - wrongIn(g)} cols={20} cell={16} gap={3.6} />
          <T x={x} y={200} anchor="start" size={17}>{`${g.n} tin nói từ 0.9, sai ${wrongIn(g)}`}</T>
        </g>
      );
    })}
    <path d="M 450 8 V 206" stroke="#E2E8F0" strokeWidth={1.6} />
    <Note y={230}>Mỗi ô là một tin mà mô hình nói từ 0.9, ô đỏ là chọn sai</Note>
  </Fig>
);

export const CALIBRATION_SLIDES = {
  'jev-cal-shop': slide(<>Một LLM mở chọn phòng Thanh toán với xác suất 0.93. Cửa hàng muốn <B>tự hoàn tiền</B> cho những tin như vậy, nên phải biết 0.93 đúng tới đâu.</>, <ShopFig />),
  'jev-cal-hundred': slide(<>Con số 0.93 chỉ có ích khi nó báo đúng mức sai. Trong 100 tin mà mô hình nói 0.93, phải có <B>khoảng 93 tin</B> nó chọn đúng.</>, <HundredFig />),
  'jev-cal-group': slide(<>Nhìn một tin thì chỉ biết đúng hoặc sai. Muốn kiểm con số, ta lấy nhiều câu đã có đáp án, <B>xếp theo số</B> mô hình nói, rồi đếm số câu đúng.</>, <PilesFig />),
  'jev-cal-extremes': slide(<>Đặt số mô hình nói cạnh tỉ lệ đúng thật. Tốt nhất là hai cột <B>cao bằng nhau</B> ở mọi nhóm, xấu nhất là câu nào cũng nói 1 mà sai hết.</>, <ExtremesFig />),
  'jev-cal-real': slide(<>Thử với một LLM mở nhỏ, đọc xác suất của các chữ A, B, C, D. Gần như tin nào nó cũng <B>nói rất chắc</B>, dù nhiều tin nó chọn sai.</>, <RealFig />),
  'jev-cal-ece': slide(<><B>ECE</B> gộp mọi độ lệch thành một số. Mỗi nhóm lấy khoảng cách giữa nói và đúng, nhân với phần câu của nhóm đó, rồi cộng lại.</>, <EceFig />),
  'jev-cal-divide': slide(<>Cách sửa là chia mọi điểm thô cho cùng một số, gọi là <B>temperature</B>. Các điểm xích lại gần nhau nên xác suất bớt dồn, còn thứ tự giữ nguyên.</>, <DivideFig />),
  'jev-cal-slider': slide(<>Kéo temperature để sửa LLM mở ở trên, và tìm chỗ <B>ECE nhỏ nhất</B>. Kéo quá tay thì nó lại nói thấp hơn mức nó làm được.</>, <TemperatureDemo />),
  'jev-cal-split': slide(<>Temperature phải chọn trên những câu đã có đáp án, rồi đo lại trên <B>những câu khác</B>. Ở đó ECE giảm, và số tin nói chắc mà sai giảm từ 28 xuống 4.</>, <SplitFig />),
  'jev-cal-gemma': slide(<>Có LLM lớn cũng nói quá chắc. Một nhóm ở Harvard chia điểm của Gemma 4 31B cho 6.0, đáp án không đổi mà ECE <B>giảm hơn một nửa</B>.</>, <GemmaFig />),
  'jev-cal-jev': slide(<>TypeSafe nói họ train Jev để xác suất khớp với tỉ lệ đúng. Đo độc lập thì nhiều bộ lệch rất ít, nhưng <B>có việc lệch nhiều</B>, nên vẫn phải tự kiểm.</>, <JevFig />),
  'jev-cal-next': slide(<>Kiểm xong thì cửa hàng dám tự xử lý các tin 0.93. Nhưng với tin này, Jev chỉ nói 0.54, tức <B>gần một nửa</B> khả năng là sai. Lúc đó nên làm gì?</>, <NextFig />),
  'jev-cal-sources': slide(<>Các paper dưới đây đều đọc bản trên arXiv. Phần đo trên AG News do bài này tự chạy, code nằm ở lab kế tiếp.</>, (
    <Sources items={[
      ['Geuter và cộng sự, 2026, arXiv 2610.17205v2', 'Điểm thô của tin số 4411 (Bảng 6), Gemma 4 31B trước và sau temperature (Bảng 19 và 21)'],
      ['Deußer và cộng sự, 2026, arXiv 2609.37647v2', 'ECE của Jev trên từng bộ dữ liệu (mục 4.3, Bảng 11)'],
      ['Guo và cộng sự, 2017, arXiv 1706.04599', 'Chia điểm cho temperature để xác suất bớt chắc'],
      ['TypeSafe AI, tài liệu Jev', 'Mục tiêu khi train (trang AI primer), và tin nhắn 0.54 (trang Choice)'],
    ]} />
  )),
  'jev-cal-lab-start': slide(<>Lab này đo xem một LLM mở nói 0.99 thì đúng bao nhiêu, rồi <B>chỉnh lại</B> bằng một phép chia. Mô hình được dùng theo cách của Jev, không phải Jev.</>, (
    <LabStart
      data={['300 tin AG News', '4 mục, có đáp án']}
      model={['Qwen2.5-0.5B', 'đọc điểm của A, B, C, D']}
      measure={['Số nói, tỉ lệ đúng', 'theo nhóm, và ECE']}
      see="Số tin nói từ 0.9 mà vẫn sai giảm từ 28 xuống 4, chỉ nhờ một phép chia"
    />
  )),
  'jev-cal-lab-end': slide(<>Trên 150 tin không dùng để chọn temperature, số lần nó nói từ 0.9 mà vẫn sai giảm từ 28 <B>xuống còn 4</B>. Mô hình không được train thêm chút nào.</>, <LabEndFig />),
} satisfies Record<string, SlideFn>;
