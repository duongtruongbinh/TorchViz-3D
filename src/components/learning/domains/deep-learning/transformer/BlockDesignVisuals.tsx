// Changes inside the Transformer block (AIO2026 section 3.1)
import { Arrow, B, Bars, Box, type Cell, DEEP_BLUE, Down, Fig, Frame, Grid, MUTED, Plus, slide, Sources, T, Table, TONES, type ToneName } from './kit';
import { alibi, DEEPSEEK_V2 as V2, kvPerToken, ropeAngle } from './researchNumbers';
import { thousands } from './tokenization';
import { show } from './transformerNumbers';

function BlockMap() {
  const rows = [
    ['LayerNorm', 'amber', 'đã đổi sang Pre-LN và RMSNorm'],
    ['Self-Attention', 'green', 'dùng chung K, V và nhìn ít token hơn'],
    ['+', 'plain', 'nhiều đường residual thay vì một'],
    ['LayerNorm', 'amber', ''],
    ['MLP', 'orange', 'thay bằng Mixture of Experts, có bài riêng'],
  ] as const;
  return (
    <Fig h={336} label="Các bộ phận của khối Transformer và hướng thay đổi của chúng">
      <Box x={130} y={6} w={240} h={40} t="Embedding" tone="gray" />
      <T x={410} y={31} anchor="start" size={15.5} weight={600} color={DEEP_BLUE}>vị trí chuyển vào trong attention</T>
      {rows.map(([t, tone, note], i) => {
        const y = 66 + i * 54;
        return (
          <g key={i}>
            <Down x={250} y1={y - 18} y2={y - 1} width={2} />
            {t === '+' ? <Plus x={250} y={y + 14} /> : <Box x={130} y={y} w={240} h={34} t={t} tone={tone as ToneName} />}
            {note && <T x={410} y={y + 23} anchor="start" size={15.5} weight={600} color={DEEP_BLUE}>{note}</T>}
          </g>
        );
      })}
    </Fig>
  );
}

const HEAD_TONES: ToneName[] = ['green', 'sky', 'violet', 'orange', 'amber', 'pink', 'teal', 'gray'];
function Sharing({ groups }: { groups: 8 | 2 | 1 }) {
  const per = 8 / groups;
  return (
    <Fig h={196} label={`Tám Query dùng ${groups} cặp Key và Value`}>
      <T x={92} y={36} anchor="end" size={16} weight={800}>Query</T>
      <T x={92} y={150} anchor="end" size={16} weight={800}>K, V</T>
      {HEAD_TONES.map((tone, i) => {
        const g = Math.floor(i / per);
        const gx = 106 + (g * per + per / 2) * 96;
        return (
          <g key={tone}>
            <Arrow pts={[[154 + i * 96, 54], [gx + (154 + i * 96 - gx) * 0.35, 120]]} />
            <Box x={112 + i * 96} y={12} w={84} h={38} t={`Q${i + 1}`} tone={groups === 8 ? tone : HEAD_TONES[g]} />
          </g>
        );
      })}
      {Array.from({ length: groups }).map((_, g) => {
        const w = groups === 8 ? 84 : 200;
        return <Box key={g} x={106 + (g * per + per / 2) * 96 - w / 2} y={124} w={w} h={44} t={groups === 1 ? 'K, V dùng chung' : `K${g + 1}, V${g + 1}`} tone={HEAD_TONES[g]} strong />;
      })}
    </Fig>
  );
}

function Mla() {
  return (
    <Fig h={318} label="MLA lưu một vector nén, rồi khôi phục K và V của từng head khi cần">
      <Box x={330} y={8} w={240} h={42} t="Vector của token" tone="green" />
      <Down x={450} y1={54} y2={84} />
      <T x={466} y={74} anchor="start" color={MUTED}>nén</T>
      <Frame x={230} y={86} w={440} h={76} tone="blue" />
      <Box x={360} y={100} w={180} h={46} t={`${V2.latent} số`} tone="blue" strong size={17} />
      <T x={690} y={130} anchor="start" size={15.5} weight={800} color={DEEP_BLUE}>phần được lưu</T>
      <Down x={450} y1={166} y2={208} />
      <T x={466} y={192} anchor="start" color={MUTED}>khôi phục</T>
      {['K₁, V₁', 'K₂, V₂', '…', `K₁₂₈, V₁₂₈`].map((t, i) => <Box key={t} x={170 + i * 145} y={212} w={125} h={42} t={t} tone={t === '…' ? 'plain' : 'violet'} />)}
      <T x={450} y={292} size={14.5} weight={600} color={MUTED}>{`MLA còn lưu thêm một Key nhỏ ${V2.ropeKey} số để giữ thông tin vị trí`}</T>
    </Fig>
  );
}

const CACHE = [
  ['MHA', kvPerToken(V2.heads, V2.headDim)],
  ['GQA, 8 nhóm', kvPerToken(8, V2.headDim)],
  ['MLA', V2.latent + V2.ropeKey],
  ['MQA', kvPerToken(1, V2.headDim)],
] as const;

// ── RoPE ──
const THETA = 25; // degrees per position, for one pair of dimensions
function Dial({ cx, cy, r = 92, arrows, arc }: { cx: number; cy: number; r?: number; arrows: ReadonlyArray<{ pos: number; tone: ToneName; t: string }>; arc?: string }) {
  const at = (pos: number, k = 1): readonly [number, number] => {
    const a = ((ropeAngle(pos, THETA) + 8) * Math.PI) / 180;
    return [cx + r * k * Math.cos(a), cy - r * k * Math.sin(a)];
  };
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.6" />
      {arrows.map((a) => {
        const [tx, ty] = at(a.pos, 1.22);
        return (
          <g key={a.t}>
            <Arrow pts={[[cx, cy], at(a.pos, 0.97)]} color={TONES[a.tone].stroke} width={3.4} />
            <T x={tx} y={ty + 5} size={15} weight={800} color={TONES[a.tone].text}>{a.t}</T>
          </g>
        );
      })}
      {arc && (() => {
        const [p, q] = arrows;
        const [x1, y1] = at(p.pos, 0.45);
        const [x2, y2] = at(q.pos, 0.45);
        const [lx, ly] = at((p.pos + q.pos) / 2, 0.66);
        return <g><path d={`M ${x1} ${y1} A ${r * 0.45} ${r * 0.45} 0 0 0 ${x2} ${y2}`} fill="none" stroke={DEEP_BLUE} strokeWidth="2.4" /><T x={lx} y={ly + 5} size={14.5} weight={800} color={DEEP_BLUE}>{arc}</T></g>;
      })()}
    </g>
  );
}
const Rope = () => (
  <Fig h={276} label="Cùng một vector q được xoay thêm 25 độ mỗi khi vị trí tăng 1">
    <Dial cx={300} cy={140} arrows={[{ pos: 0, tone: 'gray', t: '0' }, { pos: 1, tone: 'sky', t: '1' }, { pos: 2, tone: 'violet', t: '2' }, { pos: 3, tone: 'orange', t: '3' }]} />
    <T x={520} y={112} anchor="start" size={16} weight={800} color={DEEP_BLUE}>{`góc xoay = vị trí × ${THETA}°`}</T>
    <T x={520} y={142} anchor="start" size={15} weight={600} color={MUTED}>độ dài của vector giữ nguyên</T>
    <T x={520} y={170} anchor="start" size={15} weight={600} color={MUTED}>mỗi cặp chiều xoay một tốc độ khác nhau</T>
    <T x={300} y={268} size={14.5} weight={600} color={MUTED}>số cạnh mũi tên là vị trí</T>
  </Fig>
);
const RopeRelative = () => (
  <Fig h={290} label="Hai cặp từ cách nhau hai vị trí có cùng góc giữa q và k">
    <Dial cx={230} cy={140} arrows={[{ pos: 1, tone: 'orange', t: 'k' }, { pos: 3, tone: 'blue', t: 'q' }]} arc="50°" />
    <Dial cx={670} cy={140} arrows={[{ pos: 4, tone: 'orange', t: 'k' }, { pos: 6, tone: 'blue', t: 'q' }]} arc="50°" />
    <T x={230} y={272} size={15.5} weight={800}>vị trí 1 và 3</T>
    <T x={670} y={272} size={15.5} weight={800}>vị trí 4 và 6</T>
  </Fig>
);

function Stretch() {
  const line = (y: number, w: number, labels: readonly string[], color: string) => (
    <g>
      <path d={`M 230 ${y} H ${230 + w}`} stroke={color} strokeWidth="5" strokeLinecap="round" />
      {labels.map((t, i) => (
        <g key={t}>
          <circle cx={230 + (w * i) / (labels.length - 1)} cy={y} r="6" fill={color} />
          <T x={230 + (w * i) / (labels.length - 1)} y={y + 28} size={14.5} weight={600} color={MUTED}>{t}</T>
        </g>
      ))}
    </g>
  );
  return (
    <Fig h={272} label="Position Interpolation co các vị trí mới vào khoảng đã học">
      <rect x="206" y="10" width="334" height="250" rx="16" fill={TONES.green.fill} />
      <T x={194} y={51} anchor="end" size={15.5} weight={800}>Khi train</T>
      {line(46, 280, ['0', '2048', '4096'], '#7FB27A')}
      <T x={194} y={131} anchor="end" size={15.5} weight={800}>Văn bản dài hơn</T>
      {line(126, 560, ['0', '2048', '4096', '6144', '8192'], '#DC6B6B')}
      <T x={194} y={211} anchor="end" size={15.5} weight={800}>Sau khi co lại</T>
      {line(206, 280, ['0', '4096', '8192'], DEEP_BLUE)}
      <T x={556} y={211} anchor="start" size={15} weight={700} color={DEEP_BLUE}>mọi vị trí nằm trong vùng đã học</T>
    </Fig>
  );
}

// ── attention patterns on eight tokens ──
type Pattern = 'full' | 'window' | 'global' | 'chosen';
const seen = (p: Pattern, i: number, j: number): 'near' | 'far' | undefined => {
  if (j > i) return undefined;
  if (p === 'full' || i - j <= 2) return 'near';
  if (p === 'global' && j === 0) return 'far';
  if (p === 'chosen' && (j === 0 || j === 3)) return 'far';
  return undefined;
};
function Pattern({ x, p, t }: { x: number; p: Pattern; t: string }) {
  const cell = (i: number, j: number): Cell => {
    const s = seen(p, i, j);
    return { fill: s === 'far' ? '#F0A04B' : s ? '#6C9BCB' : '#EEF2F7' };
  };
  return (
    <g>
      <T x={x + 119} y={22} size={16} weight={800} color={DEEP_BLUE}>{t}</T>
      <Grid x={x} y={40} rows={8} cols={8} cw={27} ch={27} gap={3.2} cell={cell} />
    </g>
  );
}

function Hyper() {
  const flow = (x: number, n: number, t: string) => (
    <g>
      <T x={x + 130} y={24} size={17} weight={800} color={DEEP_BLUE}>{t}</T>
      {Array.from({ length: n }).map((_, k) => <Arrow key={k} pts={[[x + 20 + k * 22, 44], [x + 20 + k * 22, 292]]} color={['#7FB27A', '#6C9BCB', '#9C86C9', '#F0A04B'][k]} width={3.4} />)}
      {[70, 180].map((y, i) => (
        <g key={y}>
          <Arrow pts={[[x + 26 + (n - 1) * 22, y], [x + 136, y]]} />
          <Box x={x + 140} y={y - 4} w={130} h={44} t={i ? 'MLP' : 'Attention'} tone={i ? 'orange' : 'green'} />
          <Arrow pts={[[x + 205, y + 44], [x + 205, y + 66], [x + 28 + (n - 1) * 22, y + 66]]} />
          {n > 1 && <rect x={x + 8} y={y + 54} width={n * 22 + 2} height="24" rx="9" fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth="2" />}
          {n > 1 && <T x={x + 53} y={y + 71} size={14} weight={800} color={DEEP_BLUE}>trộn</T>}
        </g>
      ))}
    </g>
  );
  return <Fig h={300} label="Một đường residual so với bốn đường residual được trộn với nhau">{flow(80, 1, 'Residual thường')}{flow(520, 4, 'Hyper-connections')}</Fig>;
}

function Compress() {
  const cell = (x: number, y: number, w: number, fill: string) => <rect x={x} y={y} width={w} height="30" rx="7" fill={fill} />;
  return (
    <Fig h={236} label="CSA gộp bốn token thành một mục trong cache">
      <T x={170} y={36} anchor="end" size={15.5} weight={800}>16 token</T>
      {Array.from({ length: 16 }).map((_, i) => <g key={i}>{cell(190 + i * 41, 16, 35, Math.floor(i / 4) % 2 ? TONES.sky.stroke : TONES.violet.stroke)}</g>)}
      {[0, 1, 2, 3].map((g) => <Down key={g} x={190 + g * 164 + 79} y1={52} y2={92} />)}
      <T x={170} y={118} anchor="end" size={15.5} weight={800}>Trong cache</T>
      {[0, 1, 2, 3].map((g) => <g key={g}>{cell(190 + g * 164 + 58, 98, 42, g % 2 ? TONES.sky.stroke : TONES.violet.stroke)}</g>)}
      <T x={518} y={168} size={16} weight={800} color={DEEP_BLUE}>CSA gộp 4 token thành một mục rồi chỉ nhìn các mục được chọn</T>
      <T x={518} y={198} size={15} weight={600} color={MUTED}>HCA gộp 128 token thành một mục và nhìn mọi mục, hai loại lớp xen kẽ nhau</T>
    </Fig>
  );
}

export const BLOCK_DESIGN_SLIDES = {
  'bd-map': slide(<>Khung của khối Transformer gần như giữ nguyên từ năm 2017. Nghiên cứu mới <B>thay từng bộ phận</B> bên trong.</>, <BlockMap />),
  'bd-mha': slide(<>Trong <B>Multi-Head Attention</B> (MHA), mỗi head có K và V riêng. KV cache phải lưu tất cả.</>, <Sharing groups={8} />),
  'bd-mqa': slide(<><B>Multi-Query Attention</B> (MQA) cho mọi head dùng chung một cặp K, V. Cache nhỏ đi 8 lần, chất lượng giảm nhẹ.</>, <Sharing groups={1} />),
  'bd-gqa': slide(<><B>Grouped-Query Attention</B> (GQA) chọn mức ở giữa, mỗi nhóm head dùng chung một cặp K, V.</>, <Sharing groups={2} />),
  'bd-mla': slide(<><B>Multi-head Latent Attention</B> (MLA) của DeepSeek-V2 không bớt head. Nó lưu <B>một bản nén</B> dùng chung cho K và V.</>, <Mla />),
  'bd-cache': slide(<>Với kích thước của DeepSeek-V2, đây là <B>số lượng số</B> phải lưu cho mỗi token ở mỗi lớp.</>, (
    <Fig h={180} label="Số lượng số phải lưu cho mỗi token ở mỗi lớp">
      <Bars x={90} y={12} items={CACHE} full={CACHE[0][1]} labelW={150} w={520} best={2} fmt={thousands} />
    </Fig>
  )),
  'bd-rope': slide(<><B>Rotary Position Embedding</B> (RoPE) không cộng vị trí vào embedding. Nó <B>xoay</B> q và k theo vị trí của từ.</>, <Rope />),
  'bd-rope-rel': slide(<>Tích q · k chỉ phụ thuộc góc giữa hai vector, tức chỉ phụ thuộc <B>khoảng cách</B> giữa hai từ.</>, <RopeRelative />),
  'bd-alibi': slide(<><B>ALiBi</B> đơn giản hơn nữa. Nó trừ điểm chú ý theo khoảng cách, từ càng xa bị <B>trừ càng nhiều</B>.</>, (
    <Fig h={286} label="Ma trận điểm trừ của ALiBi với độ dốc 0.5">
      <Grid x={262} y={36} rows={5} cols={5} cw={82} ch={40} gap={6} rowLabels={['từ 1', 'từ 2', 'từ 3', 'từ 4', 'từ 5']} colLabels={['từ 1', 'từ 2', 'từ 3', 'từ 4', 'từ 5']}
        cell={(i, j) => (j > i ? { fill: '#F8FAFC' } : { t: show(alibi(i, j), 1), fill: `rgba(220,107,107,${0.06 + 0.16 * (i - j)})` })} />
    </Fig>
  )),
  'bd-context': slide(<>Mô hình thường yếu ở vị trí chưa gặp khi train. <B>Position Interpolation</B> co các vị trí mới về khoảng đã học.</>, <Stretch />),
  'bd-window': slide(<>Để bớt phép tính, <B>Sliding Window</B> chỉ cho nhìn vài từ gần nhất. Longformer thêm một ít token toàn cục mà mọi từ đều nhìn được.</>, (
    <Fig h={296} label="Nhìn mọi token, nhìn cửa sổ gần, và cửa sổ cộng token toàn cục"><Pattern x={30} p="full" t="Đầy đủ" /><Pattern x={331} p="window" t="Cửa sổ" /><Pattern x={632} p="global" t="Cửa sổ và toàn cục" /></Fig>
  )),
  'bd-sparse': slide(<>Các mẫu cố định không quan tâm nội dung. Hướng mới là để mô hình <B>tự chọn</B> token đáng nhìn.</>, (
    <Fig h={296} label="So sánh mẫu cố định với mẫu được chọn theo nội dung"><Pattern x={180} p="global" t="Cố định" /><Pattern x={482} p="chosen" t="Chọn theo nội dung" /></Fig>
  )),
  'bd-sparse-table': slide(<>Ba phương pháp năm 2025 đều chọn theo nội dung, nhưng <B>cách chọn khác nhau</B>.</>, (
    <Table head={['Phương pháp', 'Cách chọn']} rows={[
      ['MoBA', 'Chia token thành từng khối, mỗi Query chọn vài khối phù hợp nhất'],
      ['NSA', 'Ba nhánh chạy song song gồm bản tóm tắt cả câu, các khối được chọn và cửa sổ gần, rồi gộp lại'],
      ['DSA', 'Một bộ chấm điểm nhẹ xếp hạng mọi token trước đó, chỉ giữ những token cao điểm nhất'],
    ]} />
  )),
  'bd-v4': slide(<>DeepSeek-V4 (2026) còn nén cache <B>theo chiều dài câu</B>, gộp nhiều token liền nhau thành một mục.</>, <Compress />),
  'bd-hyper': slide(<><B>Hyper-connections</B> thay một đường residual bằng vài đường song song, và học cách trộn chúng.</>, <Hyper />),
  'bd-mhc': slide(<>Trộn tự do dễ làm việc huấn luyện mất ổn định. <B>mHC</B> buộc mỗi hàng và mỗi cột của ma trận trộn có <B>tổng bằng 1</B>. Các số ở đây chỉ để minh họa.</>, (
    <Fig h={252} label="Ma trận trộn 4 nhân 4 có mỗi hàng và mỗi cột cộng lại bằng 1">
      <Grid x={270} y={40} rows={4} cols={4} cw={82} ch={40} gap={6} colLabels={['đường 1', 'đường 2', 'đường 3', 'đường 4']}
        cell={(i, j) => { const v = [[0.7, 0.1, 0.1, 0.1], [0.1, 0.6, 0.2, 0.1], [0.1, 0.2, 0.6, 0.1], [0.1, 0.1, 0.1, 0.7]][i][j]; return { t: v.toFixed(1), fill: `rgba(32,80,137,${0.05 + 0.5 * v})` }; }} />
      {[0, 1, 2, 3].map((i) => <T key={i} x={640} y={66 + i * 46} anchor="start" size={15} weight={600} color={MUTED}>tổng 1</T>)}
      {[0, 1, 2, 3].map((i) => <T key={i} x={311 + i * 88} y={240} size={15} weight={600} color={MUTED}>tổng 1</T>)}
    </Fig>
  )),
  'bd-pos-sources': slide(<>Các nguồn dùng trong node này.</>, <Sources items={[
    ['Su và cộng sự, 2021', 'RoFormer, giới thiệu RoPE'], ['Press và cộng sự, 2021', 'ALiBi'],
    ['Chen và cộng sự, 2023', 'Position Interpolation'], ['Peng và cộng sự, 2023', 'YaRN, co từng nhóm tần số theo cách riêng'],
  ]} />),
  'bd-sources': slide(<>Các nguồn dùng trong node này.</>, <Sources items={[
    ['Shazeer, 2019', 'Multi-Query Attention'], ['Ainslie và cộng sự, 2023', 'GQA'],
    ['DeepSeek-AI, 2024', 'DeepSeek-V2, giới thiệu MLA'], ['Beltagy và cộng sự, 2020', 'Longformer'],
    ['Lu và cộng sự, 2025', 'MoBA'], ['Yuan và cộng sự, 2025', 'Native Sparse Attention (NSA)'],
    ['DeepSeek-AI, 2025 và 2026', 'DeepSeek-V3.2 (DSA) và DeepSeek-V4 (CSA, HCA)'], ['Zhu và cộng sự, 2024; Xie và cộng sự, 2025', 'Hyper-Connections và mHC'],
  ]} />),
};
