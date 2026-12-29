// Chapter 1, vectors: directions and dot products on a plane (1.6), then the residual stream, where every block adds its part (1.7).
import { Arrow, B, Box, DEEP_BLUE, Down, Fig, MUTED, Plus, slide, Sources, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { ILLUSTRATIVE, Known, Note, num, Plane, Ray, SENTENCE, SentenceRow, TableNote, tokenX } from './shared';
import { addX, MAP_H, STREAM_Y, StreamMap } from './StreamMap';

// ── 1.6 Hướng và tích vô hướng ──

type P2 = readonly [number, number];
const dot = (a: P2, b: P2) => a[0] * b[0] + a[1] * b[1];
const pair = (v: P2, d = 1) => `(${num(v[0], v[0] % 1 ? d : 0)}, ${num(v[1], v[1] % 1 ? d : 0)})`;
/** The two unit directions of the lesson. They are perpendicular. */
const A: P2 = [0.6, 0.8];
const C: P2 = [0.8, -0.6];

/** The three dot products the earlier lessons worked out. Measured. */
const THREE = [
  ['query của "Oliver"', ['−3.07', '−2.73', '0.64', '…'], 'amber', 'key của "Window"', ['−0.35', '4.68', '0.53', '…'], 'pink', '5.74', 'điểm chú ý, bài 1.2'],
  ['neuron 2287', ['0.00', '−0.36', '−0.19', '…'], 'orange', 'vector của "went"', ['−0.36', '−0.27', '0.16', '…'], 'gray', '3.72', 'số tính ra, bài 1.5'],
  ['head 7.10 viết ra', ['0.020', '0.027', '−0.009', '…'], 'green', 'hàng "Window"', ['0.017', '0.095', '0.268', '…'], 'violet', '0.92', 'điểm thêm, bài 1.3'],
] as const;
const ThreeFig = () => (
  <Fig h={320} label="Ba chỗ đã dùng tích vô hướng. Query nhân key ra 5.74, vector để đọc của neuron nhân vector ra 3.72, phần head 7.10 viết ra nhân hàng Window ra 0.92">
    {THREE.map(([a, va, ta, b, vb, tb, out, name], i) => {
      const y = 28 + i * 86;
      return (
        <g key={a}>
          <T x={144} y={y - 10} size={14.5} color={TONES[ta].text}>{a}</T>
          <Vec x={20} y={y} v={va} tone={ta} pitch={60} />
          <T x={292} y={y + 28} size={22}>·</T>
          <T x={438} y={y - 10} size={14.5} color={TONES[tb].text}>{b}</T>
          <Vec x={314} y={y} v={vb} tone={tb} pitch={60} />
          <T x={586} y={y + 28} size={22}>=</T>
          <Box x={608} y={y - 1} w={92} h={44} t={out} tone="blue" size={19} />
          <T x={716} y={y + 27} size={15} anchor="start" color={MUTED}>{name}</T>
        </g>
      );
    })}
    <Note y={290}>Đo trên GPT-2 small. Điểm chú ý đã chia cho 8, neuron đã cộng hằng số −0.13</Note>
    <Note y={312}>Phần head 7.10 viết ra đã qua chuẩn hóa. Trừ đi trung bình mọi chữ là −0.10 thì 0.92 thành 1.02 như ở bài 1.3</Note>
  </Fig>
);

/** The way of the lesson: a pair that can be drawn, then the real pair of 768 numbers. `done` fills in what the second pair is made of. */
const SplitDotFig = ({ done }: { done?: boolean }) => {
  const parts = [['độ dài phần head ghi', done ? '1.92' : '??'], ['độ dài hàng "Window"', done ? '3.64' : '??'], ['hai hướng khớp nhau', done ? '0.132' : '??']] as const;
  const ask = (x: number, y: number, w: number, v: string) => (
    <g key={x}>
      <rect x={x} y={y} width={w} height={46} rx={12} fill={v === '??' ? '#FFFFFF' : TONES.blue.fill} stroke={DEEP_BLUE} strokeWidth={1.8} strokeDasharray={v === '??' ? '5 4' : undefined} />
      <T x={x + w / 2} y={y + 31} size={20} weight={800} color={DEEP_BLUE}>{v}</T>
    </g>
  );
  return (
    <Fig h={316} label={`Bước 1 làm trên hai số, vẽ được. Bước 2 làm trên 768 số của head 7.10, 0.92 bằng tích của ba số${done ? ' 1.92, 3.64 và 0.132' : ' chưa biết'}`}>
      <g opacity={done ? 0.45 : 1}>
        <T x={20} y={20} size={16} weight={800} anchor="start">1. Hai số, vẽ được</T>
        <Vec x={150} y={40} v={['3', '1']} pitch={56} />
        <T x={292} y={68} size={22}>·</T>
        <Vec x={314} y={40} v={['0.6', '0.8']} tone="green" pitch={56} />
        <T x={458} y={68} size={22}>=</T>
        {ask(480, 38, 90, done ? '2.6' : '??')}
        <T x={586} y={67} size={15} anchor="start" color={MUTED}>{done ? 'đi được 2.6 bước theo hướng đó' : 'đo điều gì trên hình'}</T>
      </g>
      <path d="M 20 112 H 880" stroke="#E2E8F0" strokeWidth={2} />
      <T x={20} y={140} size={16} weight={800} anchor="start">2. Vector thật, 768 số</T>
      <T x={144} y={170} size={14.5} color={TONES.green.text}>head 7.10 viết ra</T>
      <Vec x={20} y={180} v={THREE[2][1]} tone="green" pitch={60} />
      <T x={292} y={208} size={22}>·</T>
      <T x={438} y={170} size={14.5} color={TONES.violet.text}>hàng "Window"</T>
      <Vec x={314} y={180} v={THREE[2][4]} tone="violet" pitch={60} />
      <T x={586} y={208} size={22}>=</T>
      <Box x={608} y={178} w={92} h={46} t="0.92" tone="gray" size={19} />
      <T x={86} y={266} size={18} weight={800} anchor="end">0.92 =</T>
      {parts.map(([t, v], i) => (
        <g key={t}>
          {i > 0 && <T x={98 + i * 250 - 40} y={268} size={20}>×</T>}
          {ask(100 + i * 250, 238, 180, v)}
          <T x={190 + i * 250} y={304} size={14.5} color={MUTED}>{t}</T>
        </g>
      ))}
    </Fig>
  );
};

/** Cosine between what head 7.10 wrote and each of the 50 257 rows, bins of 0.01 from −0.12 to 0.12. Measured. */
const COSINES = [2, 7, 33, 101, 275, 748, 1739, 3391, 5563, 7609, 8611, 7998, 6198, 4015, 2227, 1073, 395, 180, 59, 18, 5, 5, 0, 1] as const;
const CosineFig = () => {
  const px = (v: number) => 450 + v * 2600;
  const base = 208;
  return (
    <Fig h={286} label="Phân bố cosine của 50 257 hàng. Phần lớn nằm từ trừ 0.05 tới 0.05, hàng Window nằm ngoài cùng bên phải ở 0.132">
      {COSINES.map((n, i) => {
        const h = n ? Math.max(1.5, n / 48) : 0;
        return <rect key={px(i)} x={px(-0.12 + i * 0.01) + 1} y={base - h} width={24} height={h} rx={2} fill="#AAB8CA" />;
      })}
      <path d={`M ${px(-0.145)} ${base} H ${px(0.155)}`} stroke="#94A3B8" strokeWidth={1.8} />
      {[-0.1, -0.05, 0, 0.05, 0.1].map((v) => <T key={v} x={px(v)} y={base + 22} size={14} weight={500} color={MUTED}>{num(v, v ? 2 : 0)}</T>)}
      <T x={px(0)} y={base + 46} size={15} color={MUTED}>vuông góc</T>
      <path d={`M ${px(0.132)} 128 V ${base}`} stroke={DEEP_BLUE} strokeWidth={3} />
      <circle cx={px(0.132)} cy={base} r={6.5} fill={DEEP_BLUE} />
      <T x={px(0.132)} y={96} size={17} weight={800} color={DEEP_BLUE}>"Window"</T>
      <T x={px(0.132)} y={118} size={17} weight={800} color={DEEP_BLUE}>0.132</T>
      <T x={20} y={62} size={15.5} anchor="start">50 257 hàng của bảng unembedding</T>
      <Note y={278}>Trục ngang là cosine giữa phần head 7.10 viết ra và từng hàng. Đo trên GPT-2 small</Note>
    </Fig>
  );
};

const PointFig = () => {
  const o: P2 = [270, 220];
  return (
    <Fig h={270} label="Vector (3, 2) là điểm nằm ở 3 bước ngang và 2 bước dọc, vẽ bằng mũi tên từ gốc">
      <Plane o={o} u={62} xs={[-1, 4]} ys={[0, 3]} />
      <path d={`M ${o[0] + 186} ${o[1]} V ${o[1] - 124} H ${o[0]}`} fill="none" stroke="#94A3B8" strokeWidth={1.8} strokeDasharray="5 5" />
      <Ray o={o} v={[3, 2]} u={62} tone="blue" label="(3, 2)" at={[3.45, 2.1]} />
      <T x={620} y={110} size={16} anchor="start">Số thứ nhất, 3 bước ngang</T>
      <T x={620} y={142} size={16} anchor="start">Số thứ hai, 2 bước dọc</T>
    </Fig>
  );
};

const LengthFig = () => {
  const o: P2 = [230, 236];
  return (
    <Fig h={280} label="Vector (3, 4) có độ dài 5, là cạnh huyền của tam giác vuông cạnh 3 và 4">
      <Plane o={o} u={48} xs={[0, 4]} ys={[0, 4]} />
      <path d={`M ${o[0] + 144} ${o[1]} V ${o[1] - 192}`} fill="none" stroke="#94A3B8" strokeWidth={2} strokeDasharray="5 5" />
      <Ray o={o} v={[3, 4]} u={48} tone="blue" label="dài 5" at={[0.9, 2.5]} />
      <T x={o[0] + 158} y={o[1] - 92} size={16} anchor="start">4</T>
      <T x={o[0] + 72} y={o[1] - 10} size={16}>3</T>
      <T x={540} y={112} size={18} anchor="start">độ dài = √(3×3 + 4×4)</T>
      <T x={601} y={146} size={18} anchor="start">= √25 = 5</T>
    </Fig>
  );
};

const DirectionFig = () => {
  const o: P2 = [250, 170];
  return (
    <Fig h={280} label="Ba hướng (1, 0), (0,6, 0,8) và (0,8, trừ 0,6) đều là mũi tên dài 1, đầu mũi tên nằm trên một đường tròn">
      <circle cx={o[0]} cy={o[1]} r={110} fill="none" stroke="#CBD5E1" strokeWidth={1.8} strokeDasharray="5 5" />
      <Plane o={o} u={110} xs={[-1.1, 1.3]} ys={[-0.9, 1.2]} ticks={false} />
      <Ray o={o} v={[1, 0]} u={110} tone="gray" />
      <T x={o[0] + 122} y={o[1] - 10} size={16} anchor="start">(1, 0)</T>
      <Ray o={o} v={A} u={110} tone="blue" label="(0.6, 0.8)" at={[0.98, 0.92]} />
      <Ray o={o} v={C} u={110} tone="gray" />
      <T x={o[0] + 98} y={o[1] + 86} size={16} anchor="start">(0.8, −0.6)</T>
      <T x={560} y={110} size={17} anchor="start">0.6×0.6 + 0.8×0.8 = 1</T>
      <T x={560} y={142} size={17} anchor="start">nên độ dài bằng 1</T>
    </Fig>
  );
};

/** Vector `x`, a direction `d`, and how far `x` reaches along it. */
const Shadow = ({ o, u, x, d, tone = 'green' }: { o: P2; u: number; x: P2; d: P2; tone?: ToneName }) => {
  const s = dot(x, d);
  const foot: P2 = [o[0] + s * d[0] * u, o[1] - s * d[1] * u];
  return (
    <g>
      <path d={`M ${o[0] - d[0] * 400} ${o[1] + d[1] * 400} L ${o[0] + d[0] * 400} ${o[1] - d[1] * 400}`} stroke={TONES[tone].stroke} strokeWidth={1.4} strokeDasharray="3 6" opacity={0.7} />
      <path d={`M ${o[0] + x[0] * u} ${o[1] - x[1] * u} L ${foot[0]} ${foot[1]}`} stroke="#64748B" strokeWidth={1.8} strokeDasharray="5 5" />
      <path d={`M ${o[0]} ${o[1]} L ${foot[0]} ${foot[1]}`} stroke={TONES[tone].stroke} strokeWidth={9} strokeLinecap="round" opacity={0.75} />
    </g>
  );
};

/** Keeps the long guide lines of a figure inside its plane. */
const Clip = ({ id, w, h, children }: { id: string; w: number; h: number; children: React.ReactNode }) => (
  <g>
    <clipPath id={id}><rect x={20} y={4} width={w} height={h} /></clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);

const DotFig = ({ uid }: { uid: string }) => {
  const o: P2 = [150, 236];
  return (
    <Fig h={286} label="Vector (3, 1) chiếu lên hướng (0,6, 0,8) đi được 2,6 bước">
      <Clip id={`${uid}-dot`} w={420} h={262}><Shadow o={o} u={68} x={[3, 1]} d={A} /></Clip>
      <Plane o={o} u={68} xs={[-0.6, 3.6]} ys={[0, 3]} />
      <Ray o={o} v={[3, 1]} u={68} tone="gray" label="(3, 1)" at={[3.42, 1.16]} />
      <T x={o[0] + 60} y={o[1] - 142} size={18} weight={800} color={TONES.green.text} anchor="end">2.6</T>
      <T x={o[0] + 178} y={o[1] - 212} size={15.5} color={TONES.green.text} anchor="start">hướng (0.6, 0.8)</T>
      <T x={530} y={108} size={17} anchor="start">(3, 1) · (0.6, 0.8)</T>
      <T x={530} y={142} size={17} anchor="start">= 3×0.6 + 1×0.8</T>
      <T x={530} y={176} size={17} anchor="start">= 1.8 + 0.8 = <tspan fontWeight={800} fill={TONES.green.text}>2.6</tspan></T>
      <Note x={530 + 110} y={226}>Đường đứt vuông góc với hướng, hạ từ đầu mũi tên</Note>
    </Fig>
  );
};

const SignFig = ({ uid }: { uid: string }) => {
  const o: P2 = [450, 176];
  const vs = [[[3, 1], 'cùng phía', [3.3, 1.35], 'start'], [[-2, 1.5], 'vuông góc', [-2.2, 1.7], 'end'], [[-2, -1], 'ngược phía', [-2.3, -1.2], 'end']] as const;
  return (
    <Fig h={296} label="Ba vector so với hướng (0,6, 0,8). Vector cùng phía ra 2,6, vector vuông góc ra 0, vector ngược phía ra trừ 2">
      <Clip id={`${uid}-sign`} w={860} h={290}>{vs.map(([v]) => <Shadow key={v[0] + v[1]} o={o} u={62} x={v} d={A} />)}</Clip>
      <Ray o={o} v={[1.5, 2]} u={62} tone="green" width={2.4} />
      <T x={o[0] + 126} y={o[1] - 146} size={15.5} color={TONES.green.text} anchor="start">hướng (0.6, 0.8)</T>
      {vs.map(([v, t, at, anchor]) => (
        <g key={t}>
          <Ray o={o} v={v} u={62} tone="gray" />
          <T x={o[0] + at[0] * 62} y={o[1] - at[1] * 62} size={16} anchor={anchor}>{`${pair(v)}, ${t}`}</T>
          <T x={o[0] + at[0] * 62} y={o[1] - at[1] * 62 + 24} size={18} weight={800} color={TONES.green.text} anchor={anchor}>{num(dot(v, A), Math.abs(dot(v, A) % 1) > 1e-9 ? 1 : 0)}</T>
        </g>
      ))}
    </Fig>
  );
};

const OrthoFig = ({ uid }: { uid: string }) => {
  const o: P2 = [170, 158];
  const xs: readonly P2[] = [0, 1, 2, 3].map((k) => [2 * A[0] + k * C[0], 2 * A[1] + k * C[1]]);
  return (
    <Fig h={300} label="Bốn điểm cùng đi 2 bước theo hướng thứ nhất và đi 0, 1, 2, 3 bước theo hướng thứ hai. Đo theo hướng thứ nhất thì điểm nào cũng ra 2">
      <Clip id={`${uid}-ortho`} w={470} h={290}>
        <path d={`M ${o[0] - 400 * A[0]} ${o[1] + 400 * A[1]} L ${o[0] + 400 * A[0]} ${o[1] - 400 * A[1]}`} stroke={TONES.green.stroke} strokeWidth={1.4} strokeDasharray="3 6" />
        <path d={`M ${o[0] + xs[0][0] * 66} ${o[1] - xs[0][1] * 66} L ${o[0] + xs[3][0] * 66} ${o[1] - xs[3][1] * 66}`} stroke="#64748B" strokeWidth={1.8} strokeDasharray="5 5" />
      </Clip>
      <path d={`M ${o[0]} ${o[1]} L ${o[0] + 2 * A[0] * 66} ${o[1] - 2 * A[1] * 66}`} stroke={TONES.green.stroke} strokeWidth={9} strokeLinecap="round" opacity={0.45} />
      <Ray o={o} v={A} u={66} tone="green" />
      <T x={o[0] + 34} y={o[1] - 86} size={18} weight={800} color={TONES.green.text} anchor="end">2</T>
      <T x={o[0] + 114} y={o[1] - 122} size={15} color={TONES.green.text} anchor="start">hướng thứ nhất (0.6, 0.8)</T>
      <path d={`M ${o[0]} ${o[1]} L ${o[0] + 3 * C[0] * 66} ${o[1] - 3 * C[1] * 66}`} stroke={TONES.orange.stroke} strokeWidth={1.4} strokeDasharray="3 6" />
      <Ray o={o} v={C} u={66} tone="orange" />
      <T x={o[0] + 130} y={o[1] + 74} size={15} anchor="start" color={TONES.orange.text}>hướng thứ hai (0.8, −0.6)</T>
      {xs.map((x, k) => <circle key={k} cx={o[0] + x[0] * 66} cy={o[1] - x[1] * 66} r={7} fill="#475569" />)}
      <Table2 x={556} y={44} />
      <T x={706} y={240} size={16}>0.6×0.8 + 0.8×(−0.6) = 0</T>
    </Fig>
  );
};
const Table2 = ({ x, y }: { x: number; y: number }) => (
  <g>
    <T x={x + 60} y={y} size={14.5} weight={500} color={MUTED}>đi theo hướng thứ hai</T>
    <T x={x + 242} y={y} size={14.5} weight={500} color={MUTED}>đo theo hướng thứ nhất</T>
    {[0, 1, 2, 3].map((k) => (
      <g key={k}>
        <T x={x + 60} y={y + 38 + k * 36} size={17}>{k}</T>
        <T x={x + 242} y={y + 38 + k * 36} size={17} weight={800} color={TONES.green.text}>2</T>
      </g>
    ))}
  </g>
);

const SUM: P2 = [2 * A[0] + 3 * C[0], 2 * A[1] + 3 * C[1]];

const AddFig = () => {
  const o: P2 = [110, 170];
  const u = 78;
  return (
    <Fig h={286} label="Đi 2 bước theo hướng thứ nhất rồi 3 bước theo hướng thứ hai thì tới điểm (3,6, trừ 0,2)">
      <Plane o={o} u={u} xs={[0, 4]} ys={[-1, 1.8]} />
      <Ray o={o} v={[2 * A[0], 2 * A[1]]} u={u} tone="green" />
      <T x={o[0] + 58} y={o[1] - 44} size={16} weight={800} color={TONES.green.text} anchor="start">2 bước</T>
      <Arrow pts={[[o[0] + 1.2 * u, o[1] - 1.6 * u], [o[0] + SUM[0] * u, o[1] - SUM[1] * u]]} color={TONES.orange.stroke} width={4} />
      <T x={o[0] + 2.55 * u} y={o[1] - 0.95 * u} size={16} weight={800} color={TONES.orange.text} anchor="start">3 bước</T>
      <circle cx={o[0] + SUM[0] * u} cy={o[1] - SUM[1] * u} r={8} fill={DEEP_BLUE} />
      <T x={o[0] + SUM[0] * u + 16} y={o[1] + 48} size={17} weight={800} color={DEEP_BLUE} anchor="start">(3.6, −0.2)</T>
      <T x={560} y={66} size={16.5} anchor="start" color={TONES.green.text}>2 × (0.6, 0.8) = (1.2, 1.6)</T>
      <T x={560} y={98} size={16.5} anchor="start" color={TONES.orange.text}>3 × (0.8, −0.6) = (2.4, −1.8)</T>
      <path d="M 560 114 H 830" stroke="#94A3B8" strokeWidth={1.8} />
      <T x={560} y={142} size={16.5} anchor="start">cộng lại = <tspan fontWeight={800} fill={DEEP_BLUE}>(3.6, −0.2)</tspan></T>
    </Fig>
  );
};

/** Reads one stored vector along the two directions. `rows` carry the direction, the products and the result. */
const ReadOut = ({ v, rows, note }: { v: string; note: string; rows: ReadonlyArray<{ t: string; tone: ToneName; d: string; sum: string; out: string; put: string; bad?: boolean }> }) => (
  <Fig h={228} label={`Vector ${v}. ${rows.map((r) => `Đo theo ${r.t} ra ${r.out}`).join('. ')}`}>
    <Box x={24} y={76} w={150} h={52} t={v} tone="blue" size={18} />
    {rows.map((r, i) => (
      <g key={r.t}>
        <Arrow pts={[[180, 102], [232, 102], [232, 52 + i * 100], [262, 52 + i * 100]]} color={TONES[r.tone].stroke} width={2.6} />
        <T x={272} y={46 + i * 100} size={15.5} anchor="start" color={TONES[r.tone].text}>{`${r.t} ${r.d}`}</T>
        <T x={272} y={72 + i * 100} size={16.5} anchor="start">{r.sum}</T>
        <Box x={612} y={28 + i * 100} w={88} h={48} t={r.out} tone={r.bad ? 'red' : r.tone} size={20} />
        <T x={716} y={57 + i * 100} size={15.5} anchor="start" color={r.bad ? TONES.red.text : MUTED}>{r.put}</T>
      </g>
    ))}
    <Note y={220}>{note}</Note>
  </Fig>
);

const VECTOR_SLIDES = {
  'dr-three': slide(<>Ta đã gặp tích vô hướng ở ba chỗ, và lần nào cũng ra một con số để GPT-2 dùng tiếp. Con số đó <B>đo điều gì</B>?</>, <ThreeFig />),
  'dr-plan': slide(<>768 số thì không vẽ được. Ta xem trước với <B>hai số</B> để thấy nó đo điều gì trên hình, rồi quay lại tách con số 0.92 của head 7.10.</>, <SplitDotFig />),
  'dr-point': slide(<>Vector có hai số là <B>một điểm trên mặt phẳng</B>. Ta vẽ nó bằng mũi tên từ gốc tới điểm đó.</>, <PointFig />),
  'dr-length': slide(<><B>Độ dài</B> của vector là độ dài mũi tên. Theo định lý Pythagoras, lấy tổng các bình phương rồi lấy căn.</>, <LengthFig />),
  'dr-direction': slide(<>Một <B>hướng</B> chỉ cho biết đi về phía nào, không cho biết đi bao xa. Vì vậy ta luôn vẽ hướng bằng mũi tên dài đúng 1.</>, <DirectionFig />),
  'dr-dot': slide(<>Tích vô hướng nhân từng cặp số rồi cộng lại. Khi một bên là hướng dài 1, kết quả cho biết vector kia <B>đi được bao xa theo hướng đó</B>.</>, (uid) => <DotFig uid={uid} />),
  'dr-sign': slide(<>Cùng phía với hướng thì ra số dương, ngược phía thì ra số âm. Ở giữa là vuông góc, vector <B>không đi chút nào</B> theo hướng đó nên ra 0.</>, (uid) => <SignFig uid={uid} />),
  'dr-ortho': slide(<>Hai hướng có tích vô hướng bằng 0 gọi là <B>vuông góc</B>. Đi thêm theo hướng thứ hai bao xa thì số đo theo hướng thứ nhất vẫn là 2.</>, (uid) => <OrthoFig uid={uid} />),
  'dr-add': slide(<>Cất hai con số vào chung một vector, 2 theo hướng thứ nhất và 3 theo hướng thứ hai. Nhìn vào <B>(3.6, −0.2)</B> thì không còn thấy 2 và 3.</>, <AddFig />),
  'dr-read': slide(<>Nhưng lấy tích vô hướng với từng hướng thì <B>đọc lại được đúng 2 và 3</B>. Hai số không lẫn vào nhau vì hai hướng vuông góc.</>, (
    <ReadOut v="(3.6, −0.2)" note="Residual stream ở bài 1.7 dùng đúng cách này để nhiều khối ghi chung một vector" rows={[
      { t: 'hướng thứ nhất', tone: 'green', d: '(0.6, 0.8)', sum: '3.6×0.6 + (−0.2)×0.8 = 2.16 − 0.16', out: '2', put: 'đã cất 2' },
      { t: 'hướng thứ hai', tone: 'orange', d: '(0.8, −0.6)', sum: '3.6×0.8 + (−0.2)×(−0.6) = 2.88 + 0.12', out: '3', put: 'đã cất 3' },
    ]} />
  )),
  'dr-mixed': slide(<>Hai hướng không vuông góc thì số đo <B>bị lẫn</B>. Cất 2 theo hướng (1, 0) và 3 theo hướng (0.6, 0.8), khi đọc lại không còn ra 2 và 3.</>, (
    <ReadOut v="(3.8, 2.4)" note="2×(1, 0) + 3×(0.6, 0.8) = (3.8, 2.4). Hai hướng này có tích vô hướng 0.6, nên mỗi bên lẫn một phần của bên kia" rows={[
      { t: 'hướng', tone: 'green', d: '(1, 0)', sum: '3.8×1 + 2.4×0', out: '3.8', put: 'đã cất 2, lẫn 3 × 0.6', bad: true },
      { t: 'hướng', tone: 'orange', d: '(0.6, 0.8)', sum: '3.8×0.6 + 2.4×0.8 = 2.28 + 1.92', out: '4.2', put: 'đã cất 3, lẫn 2 × 0.6', bad: true },
    ]} />
  )),
  'dr-long': slide(<>Trong GPT-2, cả hai bên thường không dài đúng 1. Chia kết quả cho hai độ dài thì còn lại <B>cosine</B>, chỉ cho biết hai hướng khớp nhau tới đâu.</>, (
    <div>
      <Table size={16} head={['Đo (3, 1) theo', 'Kết quả', 'Chia cho hai độ dài', 'Cosine']} rows={[
        ['(0.6, 0.8)', '2.6', '2.6 / (3.16 × 1)', '0.82'],
        ['(1.2, 1.6), cùng hướng nhưng dài gấp đôi', '5.2', '5.2 / (3.16 × 2)', '0.82'],
      ]} />
      <TableNote>Cosine bằng 1 là cùng hướng, 0 là vuông góc, −1 là ngược hướng</TableNote>
    </div>
  )),
  'dr-real': slide(<>Quay lại head 7.10. Với 768 số, phép tính y hệt. Hai hướng chỉ khớp nhau <B>0.132</B>, tức là gần như vuông góc, nghe có vẻ rất ít.</>, <SplitDotFig done />),
  'dr-rank': slide(<>So với mọi hàng khác thì 0.132 lại là <B>cao nhất</B>. Trong 768 chiều, hai hướng bất kỳ thường gần vuông góc, 99% số hàng có cosine dưới 0.05.</>, <CosineFig />),
  'dr-known': slide(<>Tích vô hướng đo một vector <B>đi bao xa theo một hướng</B>. Nhờ vậy nhiều thông tin nằm chung một vector vẫn đọc riêng được, miễn là các hướng gần vuông góc.</>, (
    <Known rows={[
      ['Đo theo một hướng là lấy tích vô hướng với hướng đó', 'Một khối ghi thông tin vào, nhiều khối khác ghi tiếp, thông tin đó còn không (bài 1.7)'],
      ['Hướng không vuông góc thì bị lẫn', 'Mô hình có chịu bị lẫn để cất được nhiều hơn không (chương Superposition)'],
      ['Phần head 7.10 ghi khớp với hàng "Window" nhất', 'Hướng nào ứng với "là tên người", "là động từ" (chương Probing và Steering)'],
    ]} />
  )),
};

// ── 1.7 Residual stream là kênh chung ──

/** The map of lesson 1.2 with the stretch that carries what layer 4 added until layer 7 reads it. */
const StillThereFig = () => {
  const [from, to] = [addX(4), addX(7) - 17];
  return (
    <Fig h={MAP_H + 52} label="Trên residual stream của chữ Window, phần lớp 4 cộng vào vẫn còn trên đường qua lớp 5, lớp 6 tới lúc lớp 7 đọc">
      <rect x={from} y={STREAM_Y - 11} width={to - from} height={22} fill={TONES.sky.stroke} opacity={0.5} />
      <StreamMap only={[4, 7]} word="Window" />
      <path d={`M ${from} ${MAP_H + 2} v 10 H ${to} v -10`} fill="none" stroke={DEEP_BLUE} strokeWidth={2} />
      <T x={(from + to) / 2} y={MAP_H + 34} size={16} weight={800} color={DEEP_BLUE}>phần lớp 4 cộng vào vẫn còn đây</T>
    </Fig>
  );
};

const ReadWriteFig = () => (
  <Fig h={250} label="Vector 2, trừ 1, 0, 1 cộng phần của Attention ra 3, 0, 3, trừ 1, cộng tiếp phần của MLP ra 2, 2, 4, 0">
    {([[10, ['2', '−1', '0', '1']], [338, ['3', '0', '3', '−1']], [666, ['2', '2', '4', '0']]] as const).map(([x, v]) => (
      <Vec key={x} x={x} y={166} v={v} tone="gray" pitch={54} />
    ))}
    {([[236, 'Attention', 'green', ['1', '1', '3', '−2']], [564, 'MLP', 'orange', ['−1', '2', '1', '1']]] as const).map(([x, t, tone, v]) => (
      <g key={t}>
        <Arrow pts={[[x - 82, 162], [x - 82, 34], [x - 60, 34]]} width={2} />
        <Box x={x - 56} y={10} w={168} h={48} t={t} tone={tone} size={16} />
        <Down x={x + 48} y1={61} y2={80} width={2} />
        <Vec x={x - 62} y={84} v={v} tone={tone} pitch={54} />
        <Arrow pts={[[x + 48, 134], [x + 48, 177]]} color={TONES[tone].stroke} width={2.6} />
        <Plus x={x + 48} y={190} />
      </g>
    ))}
    {[[232, 270], [298, 336], [560, 598], [626, 664]].map(([a, b], i) => <Arrow key={a} pts={[[a, 190], [b, 190]]} color="#94A3B8" width={3} head={i % 2 === 1} />)}
    <Note y={242}>{ILLUSTRATIVE}</Note>
  </Fig>
);

/** The vector of the last "Oliver" read at three points of layer 0. First two and last of its 768 numbers, measured on GPT-2 small. */
const TAPS = [[270, 'sau Embedding', ['−0.05', '−0.07', '…', '−0.11']], [490, 'sau Attention', ['−0.10', '0.53', '…', '−0.21']], [710, 'sau MLP', ['−0.05', '1.55', '…', '−0.14']]] as const;

const ActivationFig = () => (
  <Fig h={366} label="Vector của chữ Oliver đi dọc residual stream. Lấy ra sau Embedding, sau Attention hay sau MLP của lớp 0 đều được 768 số">
    <rect x={318} y={4} width={344} height={82} rx="16" fill="none" stroke="#CBD5E1" strokeWidth="1.8" strokeDasharray="6 5" />
    <T x={490} y={42} size={15} weight={800} color={MUTED}>Lớp 0</T>
    <Box x={4} y={98} w={76} h={40} t="Oliver" />
    <Arrow pts={[[82, 118], [102, 118]]} width={2} />
    <Box x={104} y={94} w={104} h={48} t="Embedding" tone="pink" size={14.5} />
    <Arrow pts={[[210, 118], [790, 118]]} color="#94A3B8" width={6} />
    <T x={800} y={123} anchor="start" size={15} weight={600} color={MUTED}>11 lớp nữa</T>
    <T x={732} y={100} size={15} weight={600}>residual stream</T>
    {([[330, 'Attention', 'green'], [550, 'MLP', 'orange']] as const).map(([x, t, tone]) => (
      <g key={t}>
        <Box x={x} y={14} w={100} h={46} t={t} tone={tone} size={14.5} />
        <Arrow pts={[[x + 22, 113], [x + 22, 64]]} width={2} />
        <Arrow pts={[[x + 78, 62], [x + 78, 105]]} color={TONES[tone].stroke} width={2.6} />
        <Plus x={x + 78} y={118} />
      </g>
    ))}
    {TAPS.map(([x, t, v]) => (
      <g key={t}>
        <circle cx={x} cy={118} r={6} fill="#475569" />
        <Down x={x} y1={126} y2={154} width={2} dash="4 4" />
        <Vec x={x - 38} y={158} v={v} dir="col" pitch={36} />
        <T x={x} y={332} size={15.5}>{t}</T>
      </g>
    ))}
    <path d="M 760 162 H 772 V 306 H 760" fill="none" stroke={DEEP_BLUE} strokeWidth={2} />
    <T x={786} y={240} anchor="start" size={18} weight={800} color={DEEP_BLUE}>768 số</T>
    <Note y={360}>Số đo trên GPT-2 small, ở token "Oliver" cuối câu "Oliver Window"</Note>
  </Fig>
);

/** One residual stream per token, drawn as horizontal lanes. `y` of each lane is LANES[i][1]. */
const LANES = [['Oliver', 40], ['Window', 114], ['Oliver', 188]] as const;
const Lanes = () => LANES.map(([t, y], i) => (
  <g key={i}>
    <Box x={16} y={y - 18} w={88} h={36} t={t} tone={i === 2 ? 'gray' : 'plain'} />
    <Arrow pts={[[108, y], [884, y]]} color="#94A3B8" width={5} />
  </g>
));

type Entry = { who: string; add?: readonly number[]; tone: ToneName };

/** The vector of "Window" as a running total. Each slide of the group shows one more entry and what a later block reads. */
const Ledger = ({ entries, wrong }: { entries: readonly Entry[]; wrong?: boolean }) => {
  const totals = entries.map((_, k) => [0, 1, 0].map((v, i) => v + entries.slice(0, k + 1).reduce((s, e) => s + (e.add?.[i] ?? 0), 0)));
  const h = 40 + entries.length * 56;
  const last = totals[totals.length - 1];
  return (
    <Fig h={h + 110} label={`Vector của Window lần lượt là ${totals.map((t) => `(${t.join(', ')})`).join(', rồi ')}. Đo theo hướng (1, 0, 0) ra ${last[0]}`}>
      <T x={358} y={22} size={14.5} weight={500} color={MUTED}>cộng thêm</T>
      <T x={624} y={22} size={14.5} weight={500} color={MUTED}>vector của "Window" sau đó</T>
      {entries.map((e, i) => (
        <g key={e.who} opacity={i === entries.length - 1 ? 1 : 0.6}>
          <T x={236} y={63 + i * 56} size={16} anchor="end" color={TONES[e.tone].text}>{e.who}</T>
          {e.add && <Vec x={260} y={36 + i * 56} v={e.add.map((v) => num(v))} tone={e.tone} pitch={62} />}
          <Arrow pts={[[e.add ? 462 : 252, 57 + i * 56], [518, 57 + i * 56]]} width={2} />
          <Vec x={526} y={36 + i * 56} v={totals[i].map((v) => num(v))} pitch={62} />
        </g>
      ))}
      <path d={`M 60 ${h} H 840`} stroke="#94A3B8" strokeWidth={1.8} />
      <T x={236} y={h + 34} size={16} anchor="end">Đo theo hướng (1, 0, 0)</T>
      <T x={526} y={h + 34} size={16} anchor="middle">{`${last.map((v, i) => `${v < 0 ? `(${num(v)})` : v}×${i ? 0 : 1}`).join(' + ')} =`}</T>
      <Box x={740} y={h + 8} w={80} h={42} t={num(last[0])} tone={wrong ? 'red' : 'blue'} size={19} />
      <Note y={h + 78}>Ở bài này ba số là "đứng sau Oliver", "đây là Window", chuyện khác</Note>
      <Note y={h + 102}>{ILLUSTRATIVE}</Note>
    </Fig>
  );
};

const START: Entry = { who: 'Lúc đầu', tone: 'plain' };
const HEAD_NOTE: Entry = { who: 'Head ở lớp 4 ghi', add: [2, 0, 0], tone: 'green' };
const OTHER: Entry = { who: 'Khối ở lớp 5 ghi', add: [0, 0, 3], tone: 'violet' };
const MIXED: Entry = { who: 'Khối ở lớp 5 ghi', add: [1, 0, 3], tone: 'violet' };
const ERASE: Entry = { who: 'Khối ở lớp 6 ghi', add: [-2, 0, 0], tone: 'teal' };

/** Head 4.11 writes on the lane of "Window", three layers later head 7.10 reads it. */
const FarFig = () => {
  const x = (l: number) => 180 + (l - 3) * 150;
  const [oliver, window, last] = [LANES[0][1], LANES[1][1], LANES[2][1]];
  return (
    <Fig h={246} label="Ở lớp 4, head 4.11 ghi vào đường của Window. Tới lớp 7, head 7.10 đọc đường đó. Chưa biết phần đã ghi còn lại không">
      <Lanes />
      <path d={`M ${x(4)} ${window} H ${x(7)}`} stroke={DEEP_BLUE} strokeWidth={8} strokeDasharray="12 7" />
      <T x={(x(4) + x(7)) / 2} y={window - 16} size={16} weight={800} color={DEEP_BLUE}>còn không ??</T>
      <Arrow pts={[[x(4), oliver + 3], [x(4), window - 7]]} color={TONES.green.stroke} width={4} />
      <T x={x(4) + 14} y={74} anchor="start" size={16} weight={800} color={TONES.green.text}>head 4.11 ghi</T>
      <Arrow pts={[[x(7), window + 5], [x(7), last - 5]]} color={TONES.green.stroke} width={4} />
      <T x={x(7) - 14} y={158} anchor="end" size={16} weight={800} color={TONES.green.text}>head 7.10 đọc</T>
      {[4, 5, 6, 7].map((l) => <T key={l} x={x(l)} y={232} size={15} weight={600} color={MUTED}>{`Lớp ${l}`}</T>)}
    </Fig>
  );
};

/**
 * What the vector of the second "Window" measures along the direction head 4.11 wrote, from layer 4 to layer 7.
 * The two cases are made up, `done` was measured on GPT-2 small.
 */
const TRACKS = {
  plan: { adds: ['??', '??', '??'], end: '??', says: null, tone: 'blue', note: 'Trước lớp 4, chữ nào cũng có sẵn một mức, từ 15 tới 34, trừ chữ đầu prompt. Đo trên GPT-2 small' },
  best: { adds: ['0', '0', '0'], end: '42.4', says: 'vẫn đủ 42.4, phần đã ghi còn nguyên', tone: 'green', note: 'Ba số cộng thêm và số cuối chỉ để minh họa' },
  worst: { adds: ['0', '−4.0', '−4.2'], end: '34.2', says: 'về lại 34.2, phần đã ghi bị xóa', tone: 'red', note: 'Ba số cộng thêm và số cuối chỉ để minh họa' },
  done: { adds: ['−6.7', '+9.7', '+6.6'], end: '52.0', says: null, tone: 'blue', note: 'Đo trên GPT-2 small, ở chữ "Window" lần hai' },
} as const;
const TrackFig = ({ which }: { which: keyof typeof TRACKS }) => {
  const { adds, end, says, tone, note } = TRACKS[which];
  const y = 168;
  const cell = (x: number, v: string, name: string, lit?: boolean) => {
    const ask = v === '??';
    return (
      <g key={name}>
        <path d={`M ${x} ${y} V ${y + 28}`} stroke="#94A3B8" strokeWidth={1.8} strokeDasharray="4 4" />
        <circle cx={x} cy={y} r={5.5} fill="#475569" />
        <rect x={x - 44} y={y + 30} width={88} height={44} rx={12} fill={ask ? '#FFFFFF' : lit ? TONES[tone].fill : TONES.gray.fill} stroke={ask ? DEEP_BLUE : lit ? TONES[tone].stroke : 'none'} strokeWidth={2} strokeDasharray={ask ? '5 4' : undefined} />
        <T x={x} y={y + 59} size={19} weight={800} color={ask ? DEEP_BLUE : lit ? TONES[tone].text : TONES.gray.text}>{v}</T>
        <T x={x} y={y + 94} size={14} color={MUTED}>{name}</T>
      </g>
    );
  };
  return (
    <Fig h={says ? 356 : 300} label={`Số đo theo hướng head 4.11 ghi là 34.2 trước lớp 4, head 4.11 thêm 8.2 thành 42.4, các khối sau thêm ${adds.join(', ')}, trước lớp 7 là ${end}`}>
      <SentenceRow y={2} tones={{ 10: 'gray' }} fade />
      <Arrow pts={[[tokenX(10), 38], [tokenX(10), 48], [24, 48], [24, y - 22]]} width={2} />
      <Arrow pts={[[80, y], [884, y]]} color="#94A3B8" width={5} />
      <Box x={2} y={y - 20} w={80} h={40} rx={11} t="Window" tone="gray" />
      {([[232, 'head 4.11', '+8.2', 'green', 118], [458, 'còn lại của lớp 4', adds[0], 'gray', 142], [598, 'lớp 5', adds[1], 'gray', 92], [714, 'lớp 6', adds[2], 'gray', 92]] as const).map(([x, t, v, k, w]) => (
        <g key={t}>
          <Box x={x - w / 2} y={62} w={w} h={40} t={t} tone={k} size={14.5} />
          <Arrow pts={[[x, 104], [x, y - 15]]} color={k === 'green' ? TONES.green.stroke : '#94A3B8'} width={2.6} />
          <Plus x={x} y={y} />
          <T x={x + 12} y={134} size={16} anchor="start" weight={800} color={v === '??' ? DEEP_BLUE : TONES[k].text}>{v}</T>
        </g>
      ))}
      {cell(142, '34.2', 'trước lớp 4')}
      {cell(340, '42.4', 'sau head 4.11')}
      {cell(818, end, 'trước lớp 7', true)}
      {says && <Box x={230} y={284} w={440} h={42} t={says} tone={tone} size={16} strong />}
      <Note y={says ? 348 : 292}>{note}</Note>
    </Fig>
  );
};

/** The same measurement before layer 7 for the words of the prompt. The first word, 1646.5, is left out. */
const ALONG = [38.6, 36.1, 43.8, 34.4, 29.5, 36.3, 31.3, 25.4, 36.2, 52.0, 34.5, 29.2, 30.2, 25.6, 36.6] as const;
const PromptAlongFig = () => (
  <Fig h={262} label="Số đo theo hướng head 4.11 ghi ở từng chữ trước lớp 7. Hai chữ Window cao nhất, 43.8 và 52.0">
    {ALONG.map((v, k) => {
      const [i, h] = [k + 1, v * 3];
      const lit = SENTENCE[i] === 'Window';
      return (
        <g key={i}>
          <rect x={tokenX(i) - 14} y={186 - h} width={28} height={h} rx={5} fill={lit ? DEEP_BLUE : '#CBD5E1'} />
          <T x={tokenX(i)} y={178 - h} size={lit ? 16 : 13.5} weight={lit ? 800 : 500} color={lit ? DEEP_BLUE : MUTED}>{num(v, 1)}</T>
        </g>
      );
    })}
    <SentenceRow y={192} tones={{ 0: 'gray', 3: 'blue', 10: 'blue' }} />
    <Note y={254}>Đo trên GPT-2 small. Chữ đầu prompt luôn có số đo bất thường, ở đây là 1646, nên không vẽ</Note>
  </Fig>
);

const STREAM_SLIDES = {
  'rs-question': slide(<>Ở lớp 4, head 4.11 nhìn chữ đứng ngay trước rồi ghi vào vector của "Window". Tới lớp 7, sau nhiều khối khác cùng ghi vào đó, phần này <B>còn không</B>?</>, <FarFig />),
  'rc-read-write': slide(<>Mỗi khối đọc vector hiện tại, tính ra một phần mới rồi <B>cộng</B> vào vector đó. Đây chính là residual connection trong Transformer. Vector cũ không bị thay, nó chỉ được cộng thêm.</>, <ReadWriteFig />),
  'rs-still': slide(<>Mỗi khối chỉ cộng thêm 768 số vào residual stream chứ không thay vector cũ. Vì vậy phần lớp 4 ghi <B>vẫn nằm trong tổng</B> khi lớp 7 đọc.</>, (
    <div>
      <StillThereFig />
      <TableNote>Transformer gọi cách cộng này là residual connection. Khối nào cũng ghi đúng 768 số thì mới cộng được</TableNote>
    </div>
  )),
  'fc-activation': slide(<>Lấy activation ở điểm nào trên residual stream ta cũng được một vector <B>768 số</B>, nhưng mỗi điểm là một phiên bản khác. Vì vậy phải nói rõ lấy ở đâu.</>, <ActivationFig />),
  'rs-plan': slide(<>Nằm trong tổng chưa chắc còn đọc được. Ta đo vector của "Window" theo <B>đúng hướng head 4.11 đã ghi</B>, ngay sau khi ghi rồi trước lớp 7.</>, <TrackFig which="plan" />),
  'rs-best': slide(<>Trường hợp tốt nhất, các khối ở giữa <B>không đụng tới</B> hướng này. Số đo giữ nguyên 42.4, và lớp 7 đọc được đúng thứ lớp 4 đã ghi.</>, <TrackFig which="best" />),
  'rs-worst': slide(<>Trường hợp xấu nhất, có khối <B>ghi ngược lại</B>. Số đo về đúng mức trước khi ghi, và lớp 7 không còn gì của head 4.11 để đọc.</>, <TrackFig which="worst" />),
  'rs-write': slide(<>Vì sao có thể xảy ra cả hai? Thử với ba số. Một head ở lớp 4 cộng (2, 0, 0) vào vector của "Window", đo theo hướng (1, 0, 0) thì <B>đọc được 2</B>.</>, <Ledger entries={[START, HEAD_NOTE]} />),
  'rs-other': slide(<>Khối ở lớp 5 ghi thêm chuyện khác vào cùng vector đó. Phần này vuông góc với hướng (1, 0, 0), nên đo lại <B>vẫn ra 2</B>.</>, <Ledger entries={[START, HEAD_NOTE, OTHER]} />),
  'rs-mixed': slide(<>Nếu phần ghi thêm không vuông góc thì số đo <B>bị lệch</B>, từ 2 thành 3. Mô hình phải học cách ghi sao cho ít làm lệch thông tin của nhau.</>, <Ledger entries={[START, HEAD_NOTE, MIXED]} wrong />),
  'rs-erase': slide(<>Chỉ có phép cộng nhưng vẫn xóa được thông tin. Khối ở lớp 6 <B>cộng (−2, 0, 0)</B> thì số đo về 0.</>, <Ledger entries={[START, HEAD_NOTE, OTHER, ERASE]} />),
  'rs-track': slide(<>Đo thật thì số đo <B>không về mức cũ</B>. Phần còn lại của lớp 4 kéo xuống 6.7, nhưng lớp 5 và lớp 6 lại ghi thêm cùng hướng, nên trước lớp 7 nó là 52.0.</>, <TrackFig which="done" />),
  'rs-prompt': slide(<>Đo cả prompt theo hướng này, hai chữ "Window" cao nhất, và đó cũng là hai chữ <B>đứng ngay sau "Oliver"</B>. Thông tin này đọc lại được ở lớp 7.</>, <PromptAlongFig />),
  'rs-known': slide(<>Residual stream là <B>kênh chung</B>. Khối trước ghi, khối sau đọc. Cuối kênh là output, nơi phần ghi của mọi khối cộng lại thành câu trả lời.</>, (
    <Known rows={[
      ['Phần head 4.11 ghi vẫn đọc được trước lớp 7', 'Còn đó không có nghĩa là được dùng. Head 7.10 có dùng phần này không (chương 3 và 4)'],
      ['Mọi khối đều cộng vào cùng một vector', 'Trong các khối đó, khối nào góp nhiều nhất cho "Window" (bài 1.8)'],
    ]} />
  )),
  'rc-sources': slide(<>Ví dụ ba số do khóa học đặt ra, số đo ở head 4.11 do khóa học tự đo. Cách nhìn residual stream như một kênh chung lấy từ nguồn đầu tiên.</>, <Sources items={[
    ['Elhage và cộng sự, 2021', 'A Mathematical Framework for Transformer Circuits. Bài này gọi residual stream là kênh liên lạc'],
    ['He và cộng sự, 2015', 'Deep Residual Learning for Image Recognition, bài giới thiệu residual connection'],
  ]} />),
};

export const VECTOR_AND_STREAM_SLIDES = { ...VECTOR_SLIDES, ...STREAM_SLIDES };
