// The two labs that build the techniques of the GPT-3 retrospective in a small Transformer and train it on CIFAR-10.
import { Arrow, B, Bars, Box, DEEP_BLUE, Down, Fig, MUTED, slide, T, TONES, type ToneName } from './kit';
import labImage from './labImage.json';
import { LabSplit } from './LabVisuals';
import { CIFAR_LAB, GSM8K_LAB, meanScore } from './researchNumbers';
import { thousands } from './tokenization';

/** `size` pixels of the horse photo (test image 13) starting at column `px`, row `py`, drawn `w` wide. */
const Photo = ({ x, y, w, px = 0, py = 0, size = 32 }: { x: number; y: number; w: number; px?: number; py?: number; size?: number }) => (
  <svg aria-hidden="true" x={x} y={y} width={w} height={w} viewBox={`${px} ${py} ${size} ${size}`}>
    <image href={labImage.horse} width="32" height="32" style={{ imageRendering: 'pixelated' }} />
  </svg>
);

/** One photo becomes 64 tokens, goes through the small Transformer and leaves as a name. `changed` are the parts the lab swaps. */
function PhotoModel({ parts }: { parts: ReadonlyArray<readonly [string, boolean]> }) {
  const [side, x0, y0] = [160, 40, 6];
  const top = 262;
  const end = top + 44 + parts.length * 50;
  return (
    <Fig w={460} h={end + 92} max="max-w-lg" label={`Một ảnh con ngựa được cắt thành 64 mảnh, qua Transformer nhỏ rồi ra chữ horse. Phần thay đổi là ${parts.filter(([, on]) => on).map(([t]) => t).join(', ')}`}>
      <Photo x={x0} y={y0} w={side} />
      {Array.from({ length: 7 }, (_, i) => (i + 1) * (side / 8)).map((d) => (
        <path key={d} d={`M ${x0 + d} ${y0} V ${y0 + side} M ${x0} ${y0 + d} H ${x0 + side}`} stroke="#fff" strokeWidth="1.4" opacity={0.75} />
      ))}
      <T x={222} y={62} anchor="start" size={15}>một ảnh của CIFAR-10</T>
      <T x={222} y={88} anchor="start" size={15}>cắt thành 8 × 8 mảnh</T>
      <T x={222} y={114} anchor="start" size={15} color={DEEP_BLUE}>mỗi mảnh là một token</T>
      <Down x={230} y1={172} y2={194} />
      {Array.from({ length: 8 }, (_, i) => <Photo key={i} x={26 + i * 47} y={198} w={40} px={i * 4} py={12} size={4} />)}
      <T x={412} y={224} anchor="start" size={18} color={MUTED}>…</T>
      <Down x={230} y1={242} y2={260} />
      <rect x={70} y={top} width={320} height={parts.length * 50 + 40} rx="18" fill="#fff" stroke={TONES.gray.stroke} strokeWidth="1.8" />
      <T x={230} y={top + 26} size={15}>Transformer nhỏ, 4 lớp</T>
      {parts.map(([t, on], i) => <Box key={t} x={90} y={top + 38 + i * 50} w={280} h={40} t={t} tone={on ? 'orange' : 'gray'} strong={on} />)}
      <Down x={230} y1={end + 2} y2={end + 32} />
      <Box x={170} y={end + 36} w={120} h={42} t="horse" tone="green" size={16} />
    </Fig>
  );
}

const RUN_TONE: ToneName[] = ['sky', 'orange'];

/** Every training run as a dot, so the gap between versions can be compared with the gap between seeds. */
function TwoRuns() {
  const rows = CIFAR_LAB.accuracy;
  const [x0, scale, from, to] = [270, 50, 61, 72];
  const at = (v: number) => x0 + (v - from) * scale;
  const base = rows.length * 48 + 12;
  return (
    <Fig h={base + 64} label={`Tỉ lệ đúng của hai lần train. ${rows.map(([t, ...runs]) => `${t} ${runs.map((v) => `${v}%`).join(' và ')}`).join(', ')}`}>
      {Array.from({ length: to - from + 1 }, (_, i) => from + i).map((v) => (
        <g key={v}>
          <line x1={at(v)} y1={4} x2={at(v)} y2={base} stroke="#E8EDF3" strokeWidth="1.4" />
          {v % 2 === 0 && <T x={at(v)} y={base + 22} size={14} weight={600} color={MUTED}>{`${v}%`}</T>}
        </g>
      ))}
      {rows.map(([t, ...runs], i) => {
        const y = 28 + i * 48;
        return (
          <g key={t}>
            <T x={x0 - 18} y={y + 5} anchor="end" size={16}>{t}</T>
            <line x1={at(Math.min(...runs))} y1={y} x2={at(Math.max(...runs))} y2={y} stroke="#94A3B8" strokeWidth="3" />
            {runs.map((v, k) => <circle key={RUN_TONE[k]} cx={at(v)} cy={y} r="9" fill={TONES[RUN_TONE[k]].stroke} stroke="#fff" strokeWidth="2" />)}
          </g>
        );
      })}
      {['lần đầu, seed 0', 'lần hai, seed 1'].map((t, k) => (
        <g key={t}>
          <circle cx={360 + k * 200} cy={base + 48} r="8" fill={TONES[RUN_TONE[k]].stroke} />
          <T x={376 + k * 200} y={base + 53} anchor="start" size={14.5} weight={600}>{t}</T>
        </g>
      ))}
    </Fig>
  );
}

type Panel = { t: string; items: ReadonlyArray<readonly [string, number]>; labelW: number; full: number; best: readonly number[]; fmt: (v: number) => string };

/** Closing page of a lab that ends with two measurements. */
function TwoPanels({ panels }: { panels: readonly [Panel, Panel] }) {
  const h = Math.max(...panels.map((p) => p.items.length)) * 46 + 48;
  return (
    <Fig h={h} label={panels.map((p) => `${p.t}: ${p.items.map(([t, v]) => `${t} ${p.fmt(v)}`).join(', ')}`).join('. ')}>
      {panels.map((p, k) => (
        <g key={p.t} transform={`translate(${k * 470}, 0)`}>
          <T x={p.labelW} y={20} anchor="start" size={16} weight={800}>{p.t}</T>
          <Bars x={0} y={40} items={p.items} labelW={p.labelW} w={350 - p.labelW} h={34} gap={12} full={p.full} best={p.best} tone="red" bestTone="green" fmt={p.fmt} />
        </g>
      ))}
    </Fig>
  );
}

/** Same three matrices multiplied in two orders: the big table in the middle is what costs time. */
function TwoOrders() {
  const n = 4096;
  const d = 24;
  const rows = [
    { t: 'Attention thường', first: 'Query × Key', side: 124, tone: 'red' as ToneName, size: `${thousands(n)} × ${thousands(n)}`, cells: n * n, last: 'rồi nhân Value' },
    { t: 'Linear attention', first: 'Key × Value', side: 30, tone: 'teal' as ToneName, size: `${d} × ${d}`, cells: d * d, last: 'rồi nhân Query' },
  ];
  return (
    <Fig h={316} label={`Với ${thousands(n)} mảnh, attention thường tạo bảng ${thousands(n * n)} ô, linear attention chỉ tạo bảng ${d * d} ô`}>
      {rows.map((r, i) => {
        const y = 78 + i * 160;
        return (
          <g key={r.t}>
            <T x={0} y={y + 6} anchor="start" size={17} weight={800} color={TONES[r.tone].text}>{r.t}</T>
            <Box x={170} y={y - 26} w={150} h={52} t={r.first} sub="nhân trước" size={16} />
            <Arrow pts={[[326, y], [374, y]]} />
            <rect x={450 - r.side / 2} y={y - r.side / 2} width={r.side} height={r.side} rx="6" fill={TONES[r.tone].fill} stroke={TONES[r.tone].stroke} strokeWidth="2.4" />
            <T x={534} y={y - 6} anchor="start" size={16}>{`bảng ${r.size}`}</T>
            <T x={534} y={y + 18} anchor="start" size={15} weight={600} color={MUTED}>{`${thousands(r.cells)} ô cho mỗi head`}</T>
            <T x={890} y={y + 6} anchor="end" size={15.5}>{r.last}</T>
          </g>
        );
      })}
      <T x={450} y={308} size={14} weight={600} color={MUTED}>hai bảng vẽ không đúng tỉ lệ</T>
    </Fig>
  );
}

const percentText = (v: number) => `${v.toFixed(1)}%`;

export const SMALL_MODEL_LAB_SLIDES = {
  'lab-accuracy': slide(<>Lab này tự viết từng kỹ thuật ở nhánh <B>chính xác hơn</B>, lắp vào một Transformer nhỏ rồi train lại để xem mỗi thứ giúp được bao nhiêu.</>, (
    <LabSplit rows={{
      problem: 'Nhìn một ảnh màu thật rồi chọn 1 trong 10 tên. Đoán bừa thì đúng 10%',
      keep: 'Số lớp, số bước train, và khoảng 450 nghìn tham số',
      change: 'Bắt đầu từ bản kiểu 2020, rồi lần lượt thêm SwiGLU, RoPE, cổng cho mỗi head và cách chọn lớp trước',
      metric: `Tỉ lệ đúng trên ${thousands(10000)} ảnh chưa gặp`,
      see: [
        'Bốn kỹ thuật cộng lại đưa tỉ lệ đúng từ 63.5% lên 69.9%, nhưng không phải cái nào cũng giúp',
        'Viết ra cách giải không thử được trên ảnh, nên cuối lab dùng một LLM có sẵn và 100 bài toán',
      ],
    }}>
      <PhotoModel parts={[['Attention', true], ['MLP', true], ['Cách cộng các lớp', true]]} />
    </LabSplit>
  )),
  'lab-accuracy-runs': slide(<>Cùng một mô hình mà train lại đã lệch nhau tới gần 2 điểm. Vì vậy ta chỉ tin một kỹ thuật khi nó hơn ở <B>cả hai lần</B>.</>, <TwoRuns />),
  'lab-accuracy-end': slide(<>Ở mô hình nhỏ này, SwiGLU giúp nhiều nhất và cổng giúp thêm một ít. Hai kỹ thuật còn lại <B>chưa cho thấy lợi ích</B>.</>, <TwoPanels panels={[
    { t: 'Nhận đúng ảnh, trung bình hai lần', items: CIFAR_LAB.accuracy.map(([t, ...runs]) => [t, meanScore(runs)] as const), labelW: 176, full: 100, best: [1, 3], fmt: percentText },
    { t: 'Số bài toán đúng trên 100 bài', items: GSM8K_LAB, labelW: 130, full: 50, best: [1], fmt: String },
  ]} />),
  'lab-speed': slide(<>Lab này lấy mô hình của lab trước và thử ba kỹ thuật ở nhánh <B>nhanh hơn</B>. Mỗi lần đổi, ta đo cả tỉ lệ đúng lẫn thời gian chạy.</>, (
    <LabSplit rows={{
      problem: 'Vẫn là CIFAR-10. Riêng phần đo thời gian thì phóng to ảnh để có nhiều mảnh hơn',
      keep: 'Dữ liệu, số lớp và số bước train',
      change: 'Attention chỉ giữ 8 mảnh, ba lớp attention rẻ xen một lớp đầy đủ, và MLP chia thành 4 expert',
      metric: `Tỉ lệ đúng, và số mili giây để chạy một ảnh có 64 tới ${thousands(4096)} mảnh`,
      see: [
        'Ảnh nhỏ thì không cách nào nhanh hơn rõ rệt',
        'Ảnh to thì ba lớp rẻ xen một lớp đầy đủ nhanh hơn nhiều, tỉ lệ đúng chỉ giảm khoảng 1 điểm',
        'Chỉ giữ 8 mảnh mà lại chậm đi, và lab sẽ cho thấy vì sao',
      ],
    }}>
      <PhotoModel parts={[['Attention', true], ['MLP', true]]} />
    </LabSplit>
  )),
  'lab-speed-order': slide(<>Attention thường phải lập một bảng ghi điểm của mọi cặp mảnh. Đổi thứ tự nhân thì bảng ở giữa <B>nhỏ và không lớn lên</B> theo ảnh.</>, <TwoOrders />),
  'lab-speed-end': slide(<>Ba lớp rẻ xen một lớp đầy đủ là cách duy nhất ở đây <B>nhanh hơn rõ</B> khi ảnh to, đổi lại mất khoảng 1 điểm.</>, <TwoPanels panels={[
    { t: 'Nhận đúng ảnh, trung bình hai lần', items: CIFAR_LAB.speed.map(([t, runs]) => [t, meanScore(runs)] as const), labelW: 150, full: 100, best: [0, 2], fmt: percentText },
    { t: `Thời gian một ảnh ${thousands(4096)} mảnh`, items: CIFAR_LAB.speed.map(([t, , ms]) => [t, ms] as const), labelW: 150, full: Math.max(...CIFAR_LAB.speed.map(([, , ms]) => ms)), best: [2], fmt: (v) => `${thousands(Math.round(v))} ms` },
  ]} />),
};
