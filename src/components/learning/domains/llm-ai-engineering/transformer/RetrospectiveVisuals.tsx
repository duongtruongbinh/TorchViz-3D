// Remaking GPT-3 today: five parts of the 2020 recipe, then a more accurate and a faster branch.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Down, Fig, MUTED, percent, Plus, slide, Sources, T, Tokens, TONES, type ToneName } from './kit';
import { ACTIVE_PARAMS, chinchillaSplit, DSA_KEPT, GPT3, KIMI_LINEAR_MS } from './researchNumbers';
import { thousands } from './tokenization';

const H = 372;
const REMADE = chinchillaSplit(GPT3.operations);
const billions = (v: number) => Math.round(v / 1e9);

/** Part, GPT-3 in 2020, and the remade model. */
const RECIPE = [
  ['Khung', 'các khối Decoder xếp chồng', 'giữ nguyên'],
  ['Vị trí của token', 'mỗi số một vector', 'RoPE'],
  ['MLP', 'GELU', 'SwiGLU'],
  ['Cỡ mô hình và dữ liệu', '175 tỉ tham số, 300 tỉ token', '51 tỉ, 1\u00a0000 tỉ token'],
  ['Cách giao việc', 'ví dụ trong prompt', 'nói thẳng yêu cầu'],
] as const;
/** Three words whose order decides the meaning, used on every page about position. */
const START = ['chó', 'cắn', 'người'];

const BRANCHES = [
  { t: 'Chính xác hơn', tone: 'violet', items: [['Mỗi head một cổng', 'MMLU 58.8 lên 60.1'], ['Mỗi lớp tự chọn lớp trước', 'GPQA 36.9 lên 44.4'], ['Viết ra cách giải', 'AIME 39.2% lên 79.8%']] },
  { t: 'Nhanh hơn', tone: 'teal', items: [['Chỉ nhìn 2\u00a0048 token', '1.6% của 128\u00a0000 token'], ['3 lớp rẻ, 1 lớp đầy đủ', 'nhanh khoảng 6 lần ở 1 triệu token'], ['Mỗi token dùng một phần', '3 trong 80 tỉ tham số']] },
] as const satisfies ReadonlyArray<{ t: string; tone: ToneName; items: ReadonlyArray<readonly [string, string]> }>;

/** Opening question: the five parts of 2020, and an empty column for today. */
function Recipe() {
  return (
    <Fig h={H} label="Năm phần của GPT-3, bản làm lại còn để trống">
      <T x={385} y={26} size={17} weight={800}>GPT-3, 2020</T>
      <T x={735} y={26} size={17} weight={800} color={DEEP_BLUE}>Bản làm lại</T>
      {RECIPE.map(([part, old], i) => {
        const y = 44 + i * 65;
        return (
          <g key={part}>
            <T x={196} y={y + 32} anchor="end" size={16}>{part}</T>
            {i === 1 ? (
              <g>
                <Box x={214} y={y} w={342} h={52} tone="gray" />
                {START.map((t, k) => (
                  <g key={t}>
                    <Box x={222 + k * 53} y={y + 6} w={50} h={22} rx={8} t={t} size={13.5} />
                    <T x={247 + k * 53} y={y + 45} size={14.5} color={DEEP_BLUE}>{k + 1}</T>
                  </g>
                ))}
                <T x={391} y={y + 32} anchor="start" size={16} color={TONES.gray.text}>{old}</T>
              </g>
            ) : <Box x={214} y={y} w={342} h={52} t={old} tone="gray" size={16} />}
            <Arrow pts={[[562, y + 26], [588, y + 26]]} />
            <Box x={594} y={y} w={282} h={52} t="??" dash size={16} />
          </g>
        );
      })}
    </Fig>
  );
}

/** Figure of one step: the remade model stays on the left, the step itself is drawn on the right in a 620-wide area. */
function Step({ label, strip, children }: { label: string; strip: React.ReactNode; children: React.ReactNode }) {
  return (
    <Fig h={H} label={label}>
      {strip}
      <line x1={246} y1={8} x2={246} y2={H - 8} stroke="#E2E8F0" strokeWidth="1.6" />
      <g transform="translate(275, 0)">{children}</g>
    </Fig>
  );
}

/** Part `at` is the one being studied; `open` leaves it as a question. */
function RecipeStrip({ at, open }: { at: number; open?: boolean }) {
  return (
    <g>
      {RECIPE.map(([part, , now], i) => {
        const known = i < at || (i === at && !open);
        return (
          <g key={part}>
            <T x={8} y={22 + i * 74} anchor="start" size={14} color={i === at ? DEEP_BLUE : MUTED}>{part}</T>
            <Box x={4} y={30 + i * 74} w={216} h={36} t={known ? now : '??'} tone={i === at ? 'blue' : known ? 'gray' : 'plain'} strong={i === at} dash={!known} size={14.5} />
          </g>
        );
      })}
    </g>
  );
}

function BranchStrip({ at, open }: { at: number; open?: boolean }) {
  return (
    <g>
      {BRANCHES.map((b, k) => (
        <g key={b.t}>
          <T x={8} y={22 + k * 186} anchor="start" size={16} weight={800} color={TONES[b.tone].text}>{b.t}</T>
          {b.items.map(([name], i) => {
            const n = k * 3 + i;
            const known = n < at || (n === at && !open);
            return <Box key={name} x={4} y={34 + k * 186 + i * 47} w={216} h={38} t={known ? name : '??'} tone={n === at || known ? b.tone : 'plain'} strong={n === at} dash={!known} size={14.5} op={known && n !== at ? 0.65 : 1} />;
          })}
        </g>
      ))}
    </g>
  );
}

/** Anchor of the second half: one basic version, two branches. */
function Fork({ filled }: { filled?: boolean }) {
  return (
    <Fig h={H} label="Từ bản cơ bản rẽ ra hai nhánh, chính xác hơn và nhanh hơn">
      <Box x={335} y={8} w={230} h={62} t="Bản cơ bản" sub={filled ? '51 tỉ tham số, 1\u00a0000 tỉ token' : 'đủ năm phần ở trên'} tone="blue" strong size={17} />
      {BRANCHES.map((b, k) => {
        const x = 40 + k * 450;
        const mid = x + 185;
        return (
          <g key={b.t}>
            <Arrow pts={[[k ? 565 : 335, 39], [mid, 39], [mid, 84]]} color={TONES[b.tone].stroke} width={2.6} />
            <T x={mid} y={110} size={19} weight={800} color={TONES[b.tone].text}>{b.t}</T>
            {b.items.map(([name, result], i) => (
              <Box key={name} x={x} y={126 + i * 77} w={370} h={62} t={filled ? name : '??'} sub={filled ? result : undefined} tone={filled ? b.tone : 'plain'} dash={!filled} size={17} />
            ))}
          </g>
        );
      })}
      {filled && <T x={450} y={368} size={14} weight={600} color={MUTED}>kết quả do chính các nhóm làm ra kỹ thuật công bố, đo trên những mô hình khác nhau</T>}
    </Fig>
  );
}

function TwoCases() {
  return (
    <Fig h={H} label="Tốt nhất là gần như giữ nguyên năm phần, xấu nhất là phải thay cả năm">
      {[
        { t: 'Tốt nhất', tone: 'green' as ToneName, swap: [1], note: 'hiểu GPT-3 là gần hiểu mô hình hôm nay' },
        { t: 'Xấu nhất', tone: 'orange' as ToneName, swap: [0, 1, 2, 3, 4], note: 'phải học lại gần như từ đầu' },
      ].map((c, k) => (
        <g key={c.t} transform={`translate(${60 + k * 430}, 0)`}>
          <T x={175} y={26} size={18} weight={800} color={TONES[c.tone].text}>{c.t}</T>
          {RECIPE.map(([part], i) => {
            const swap = c.swap.includes(i);
            return (
              <g key={part}>
                <T x={190} y={71 + i * 56} anchor="end" size={15}>{part}</T>
                <Box x={208} y={44 + i * 56} w={130} h={44} t={swap ? 'thay' : 'giữ'} tone={swap ? 'orange' : 'green'} size={16} />
              </g>
            );
          })}
          <T x={175} y={352} size={15} weight={600} color={MUTED}>{c.note}</T>
        </g>
      ))}
    </Fig>
  );
}

function SameFrame() {
  const stacks = [
    { t: 'GPT-3, 2020', items: [['Chuẩn hóa', 'LayerNorm'], ['Attention', 'xen kẽ nhìn xa, nhìn gần'], ['Chuẩn hóa', 'LayerNorm'], ['MLP', 'một MLP chung']] },
    { t: 'gpt-oss, 2025', items: [['Chuẩn hóa', 'RMSNorm'], ['Attention', 'xen kẽ nhìn xa, nhìn gần'], ['Chuẩn hóa', 'RMSNorm'], ['MLP', 'chia thành 128 expert']] },
  ] as const;
  return (
    <Step label="Một khối của GPT-3 và một khối của gpt-oss có cùng thứ tự các ô" strip={<RecipeStrip at={0} />}>
      {stacks.map((s, k) => (
        <g key={s.t} transform={`translate(${k * 320}, 0)`}>
          <T x={135} y={24} size={17} weight={800}>{s.t}</T>
          {s.items.map(([t, sub], i) => {
            const y = 44 + i * 76 + (i > 1 ? 12 : 0);
            return (
              <g key={i}>
                <Box x={30} y={y} w={210} h={54} t={t} sub={sub} tone={i % 2 ? 'sky' : 'gray'} size={16} />
                {i < 3 && <Down x={135} y1={y + 57} y2={y + (i === 1 ? 85 : 73)} width={2} />}
              </g>
            );
          })}
          {[0, 1].map((r) => <Arrow key={r} pts={[[135, 38 + r * 164], [262, 38 + r * 164], [262, 186 + r * 164], [151, 186 + r * 164]]} color="#B8C4D4" width={1.8} />)}
          {[0, 1].map((r) => <g key={r}><Plus x={135} y={186 + r * 164} /></g>)}
        </g>
      ))}
    </Step>
  );
}

const cells = (x: number, y: number, tone: ToneName, w = 28) => Array.from({ length: 4 }).map((_, j) => <rect key={j} x={x + j * (w + 4)} y={y} width={w} height="30" rx="8" fill={TONES[tone].fill} stroke={TONES[tone].stroke} strokeWidth="1.5" />);

function WordOrder() {
  return (
    <Step label="Chó cắn người và người cắn chó có cùng ba từ, nên mỗi token được cộng thêm vector của số thứ tự" strip={<RecipeStrip at={1} open />}>
      <Tokens x={0} y={4} items={START} w={76} gap={8} h={38} size={16} />
      <T x={300} y={29} size={15} color={MUTED}>khác nghĩa</T>
      <Tokens x={356} y={4} items={[...START].reverse()} w={76} gap={8} h={38} size={16} />
      <line x1={0} y1={64} x2={600} y2={64} stroke="#E2E8F0" strokeWidth="1.6" />
      {START.map((t, i) => {
        const x = 40 + i * 200;
        return (
          <g key={t}>
            <Box x={x + 22} y={82} w={80} h={36} t={t} size={16} />
            {cells(x, 126, 'gray')}
            <T x={x + 62} y={182} size={22} weight={800} color={DEEP_BLUE}>+</T>
            {cells(x, 194, 'orange')}
            <T x={x + 62} y={246} size={15.5} color={TONES.orange.text}>{`vector của số ${i + 1}`}</T>
            <Down x={x + 62} y1={256} y2={282} />
            <Box x={x - 8} y={286} w={140} h={54} t={`"${t}"`} sub={`đứng thứ ${i + 1}`} tone="blue" size={16} />
          </g>
        );
      })}
    </Step>
  );
}

function NoRow() {
  const rows = [...START.map((t, i) => [t, i + 1] as const), ['…', 0], ['từ mới', 2049]] as const;
  return (
    <Step label="Bảng vị trí của GPT-3 có 2048 dòng nên token thứ 2049 không có dòng nào" strip={<RecipeStrip at={1} open />}>
      <T x={62} y={24} size={17} weight={800}>Prompt</T>
      <T x={440} y={24} size={17} weight={800}>{'Bảng 2\u00a0048 dòng của GPT-3'}</T>
      {rows.map(([t, n], i) => {
        const y = 44 + i * 60;
        const out = n > 2048;
        if (!n) return [62, 440].map((x) => <T key={x} x={x} y={y + 26} size={20} color={MUTED}>…</T>);
        return (
          <g key={t}>
            <Box x={10} y={y} w={104} h={42} t={t} size={16} />
            <Arrow pts={[[122, y + 21], [288, y + 21]]} color={out ? TONES.red.stroke : '#94A3B8'} dash={out ? '6 5' : undefined} />
            <T x={204} y={y + 12} size={14.5} color={out ? TONES.red.text : MUTED}>{`đứng thứ ${thousands(n)}`}</T>
            {out ? <Box x={296} y={y} w={290} h={42} t="không có dòng nào" tone="red" dash size={16} /> : (
              <g>
                <Box x={296} y={y} w={290} h={42} tone="gray" />
                <T x={364} y={y + 27} size={15.5}>{`dòng ${n}`}</T>
                {cells(430, y + 6, 'orange')}
              </g>
            )}
          </g>
        );
      })}
      <T x={300} y={358} size={14.5} weight={600} color={MUTED}>Transformer 2017 tính vector này bằng sin và cos, còn GPT-3 tự học cả bảng</T>
    </Step>
  );
}

function Clocks() {
  const notch = 30;
  const at = (cx: number, r: number, n: number) => [cx + r * Math.sin((n * notch * Math.PI) / 180), 122 - r * Math.cos((n * notch * Math.PI) / 180)] as const;
  const items = [...START.map((t, i) => [t, i + 1, 66 + i * 146] as const), ['từ mới', 2049, 534] as const];
  return (
    <Step label="Mỗi token xoay kim thêm một nấc, token thứ 2049 vẫn xoay được" strip={<RecipeStrip at={1} />}>
      {items.map(([t, n, cx]) => (
        <g key={t}>
          <Box x={cx - 46} y={4} w={92} h={36} t={t} size={16} />
          <circle cx={cx} cy={122} r={58} fill={TONES.blue.fill} stroke={TONES.blue.stroke} strokeWidth="1.8" />
          {Array.from({ length: 12 }).map((_, k) => {
            const [[x1, y1], [x2, y2]] = [at(cx, 50, k), at(cx, 56, k)];
            return <path key={k} d={`M ${x1} ${y1} L ${x2} ${y2}`} stroke="#94A3B8" strokeWidth="1.8" />;
          })}
          {n < 2049 && <Arrow pts={[[cx, 122], at(cx, 44, n - 1)]} color="#B8C4D4" width={2} dash="4 4" />}
          <Arrow pts={[[cx, 122], at(cx, 46, n)]} color={DEEP_BLUE} width={3.6} />
          <T x={cx} y={206} size={16} color={DEEP_BLUE}>{`xoay ${thousands(n)} nấc`}</T>
        </g>
      ))}
      <T x={446} y={128} size={20} color={MUTED}>…</T>
      <Box x={20} y={238} w={560} h={62} t="Hai kim lệch nhau 1 nấc là hai token đứng cạnh nhau" sub="lệch càng nhiều nấc thì đứng càng xa" tone="blue" size={16} />
      <T x={300} y={338} size={14.5} weight={600} color={MUTED}>RoPE dùng nhiều kim quay nhanh chậm khác nhau, hình chỉ vẽ một kim</T>
    </Step>
  );
}

function GatedMlp() {
  return (
    <Step label="MLP của GPT-3 có một đường, SwiGLU thêm một đường làm cổng rồi nhân hai đường" strip={<RecipeStrip at={2} />}>
      <T x={120} y={24} size={17} weight={800}>GELU</T>
      <Box x={40} y={44} w={160} h={42} t="Linear" tone="gray" size={16} />
      <Down x={120} y1={90} y2={112} />
      <Box x={40} y={116} w={160} h={42} t="GELU" tone="gray" size={16} />
      <Down x={120} y1={162} y2={208} />
      <Box x={40} y={212} w={160} h={42} t="Linear" tone="gray" size={16} />
      <T x={440} y={24} size={17} weight={800} color={DEEP_BLUE}>SwiGLU</T>
      <Box x={290} y={44} w={140} h={42} t="Linear" tone="gray" size={16} />
      <Down x={360} y1={90} y2={112} />
      <Box x={290} y={116} w={140} h={42} t="Swish" tone="orange" strong size={16} />
      <Box x={460} y={44} w={140} h={42} t="Linear" tone="gray" size={16} />
      <Arrow pts={[[360, 162], [360, 185], [424, 185]]} />
      <Arrow pts={[[530, 90], [530, 185], [456, 185]]} />
      <circle cx="440" cy="185" r="14" fill="#fff" stroke={DEEP_BLUE} strokeWidth="2.4" />
      <T x={440} y={191} size={18} weight={800} color={DEEP_BLUE}>×</T>
      <Down x={440} y1={202} y2={222} />
      <Box x={360} y={226} w={160} h={42} t="Linear" tone="gray" size={16} />
      <T x={345} y={181} anchor="end" size={14} color={TONES.orange.text}>cổng</T>
      <T x={120} y={308} size={26} weight={800}>1.679</T>
      <T x={440} y={308} size={26} weight={800} color={DEEP_BLUE}>1.636</T>
      <T x={280} y={346} size={15} weight={600} color={MUTED}>loss trên văn bản chưa gặp, hai mô hình cùng số tham số</T>
    </Step>
  );
}

/** Training cost as an area: parameters up, tokens across. */
function Budget({ open }: { open?: boolean }) {
  const [sx, sy] = [0.4, 1.3];
  const base = 300;
  const old = { w: billions(GPT3.tokens) * sx, h: billions(GPT3.params) * sy };
  const area = old.w * old.h;
  const now = { w: 1000 * sx, h: billions(REMADE.params) * sy };
  return (
    <Step label="Chi phí train là diện tích, cao là số tham số, rộng là số token" strip={<RecipeStrip at={3} open={open} />}>
      <T x={0} y={24} anchor="start" size={14.5} weight={600} color={MUTED}>cao: số tham số, rộng: số token, diện tích: chi phí train</T>
      <rect x={10} y={base - old.h} width={old.w} height={old.h} rx="10" fill={TONES.gray.fill} stroke={TONES.gray.stroke} strokeWidth="2" />
      <T x={10 + old.w / 2} y={base - old.h / 2} size={17} weight={800}>GPT-3</T>
      <T x={10 + old.w / 2} y={base + 26} size={15}>300 tỉ token</T>
      <T x={10 + old.w / 2} y={base - old.h - 10} size={15}>175 tỉ tham số</T>
      {open ? (
        <g>
          <T x={466} y={120} size={17} weight={800} color={DEEP_BLUE}>Cùng diện tích, nên chọn dáng nào</T>
          <rect x={190} y={base - area / 104} width={104} height={area / 104} rx="10" fill="#fff" stroke={DEEP_BLUE} strokeWidth="2" strokeDasharray="6 5" />
          <T x={242} y={base - 124} size={20} weight={800} color={DEEP_BLUE}>??</T>
          <rect x={326} y={base - area / 280} width={280} height={area / 280} rx="10" fill="#fff" stroke={DEEP_BLUE} strokeWidth="2" strokeDasharray="6 5" />
          <T x={466} y={base - 42} size={20} weight={800} color={DEEP_BLUE}>??</T>
          <T x={242} y={base + 26} size={15}>nhiều tham số</T>
          <T x={466} y={base + 26} size={15}>nhiều dữ liệu</T>
        </g>
      ) : (
        <g>
          <rect x={190} y={base - now.h} width={now.w} height={now.h} rx="10" fill={TONES.blue.fill} stroke={DEEP_BLUE} strokeWidth="2.6" />
          <T x={190 + now.w / 2} y={base - now.h / 2 + 6} size={17} weight={800} color={DEEP_BLUE}>Bản làm lại</T>
          <T x={190 + now.w / 2} y={base + 26} size={15} color={DEEP_BLUE}>{'khoảng 1\u00a0000 tỉ token'}</T>
          <T x={190 + now.w / 2} y={base - now.h - 10} size={15} color={DEEP_BLUE}>{`khoảng ${billions(REMADE.params)} tỉ tham số`}</T>
          <T x={190 + now.w / 2} y={356} size={14.5} weight={600} color={MUTED}>ước lượng, theo mức 20 token cho mỗi tham số</T>
        </g>
      )}
    </Step>
  );
}

function TwoPrompts() {
  const lines = [['cat', 'mèo'], ['dog', 'chó'], ['bird', '']] as const;
  return (
    <Step label="Prompt của GPT-3 cần vài ví dụ, prompt hôm nay chỉ cần nói yêu cầu" strip={<RecipeStrip at={4} />}>
      <T x={140} y={24} size={17} weight={800}>2020, cho ví dụ</T>
      <Box x={20} y={42} w={240} h={150} tone="gray" />
      {lines.map(([a, b], i) => (
        <g key={a}>
          <T x={110} y={78 + i * 40} anchor="end" size={17}>{a}</T>
          <Arrow pts={[[122, 72 + i * 40], [152, 72 + i * 40]]} />
          <T x={164} y={78 + i * 40} anchor="start" size={17}>{b || '…'}</T>
        </g>
      ))}
      <T x={450} y={24} size={17} weight={800} color={DEEP_BLUE}>Hôm nay, nói yêu cầu</T>
      <Box x={320} y={42} w={260} h={150} t={'Dịch "bird" sang tiếng Việt.'} tone="blue" size={16} />
      <T x={300} y={236} size={15} weight={600} color={MUTED}>người chấm thích bản train theo yêu cầu hơn GPT-3 gốc, cả hai cỡ 175 tỉ</T>
      <Bars x={20} y={258} items={[['GPT-3 không có ví dụ', 0.85], ['GPT-3 có ví dụ', 0.71]]} labelW={180} w={360} h={34} gap={14} tone="blue" fmt={(v) => `${percent(v)} số lần`} />
    </Step>
  );
}

const CAT = ['The', 'cat', 'sat', 'on', 'the', 'mat', 'and', 'slept'];
const SINK = 0.467;

function FirstToken() {
  const full = 600;
  return (
    <Step label="Token đầu tiên nhận 46.7% attention, mọi token còn lại chia nhau 53.3%" strip={<BranchStrip at={0} open />}>
      <T x={0} y={24} anchor="start" size={15} color={MUTED}>Prompt</T>
      <Tokens x={0} y={40} items={CAT} w={69} gap={48 / 7} h={38} size={15} tones={CAT.map((_, i) => (i ? undefined : 'violet'))} />
      <Arrow pts={[[34, 84], [34, 110], [(full * SINK) / 2, 110], [(full * SINK) / 2, 150]]} color={TONES.violet.stroke} width={2.8} />
      <path d={`M 76 88 V 98 H ${full} V 88`} fill="none" stroke="#94A3B8" strokeWidth="2" />
      <Down x={full * (SINK + 1) / 2} y1={98} y2={150} />
      <rect x={0} y={156} width={full * SINK - 3} height={66} rx="12" fill={TONES.violet.fill} stroke={TONES.violet.stroke} strokeWidth="2.6" />
      <rect x={full * SINK + 3} y={156} width={full * (1 - SINK) - 3} height={66} rx="12" fill={TONES.gray.fill} stroke={TONES.gray.stroke} strokeWidth="1.6" />
      <T x={(full * SINK) / 2} y={197} size={22} weight={800} color={TONES.violet.text}>46.7%</T>
      <T x={full * (SINK + 1) / 2} y={197} size={20}>53.3%</T>
      <T x={(full * SINK) / 2} y={250} size={15} color={TONES.violet.text}>token đầu tiên</T>
      <T x={full * (SINK + 1) / 2} y={250} size={15}>mọi token còn lại</T>
      <Box x={60} y={290} w={480} h={56} t="Softmax bắt tổng bằng 100%" sub="head chưa thấy gì cần tìm vẫn phải nhìn vào đâu đó" tone="plain" size={16} />
    </Step>
  );
}

function HeadGate() {
  const heads = [['Head 1', 0.9], ['Head 2', 0.05], ['Head 3', 0.6]] as const;
  return (
    <Step label="Kết quả của mỗi head nhân với một cổng từ 0 đến 1 trước khi ghép lại" strip={<BranchStrip at={0} />}>
      <T x={280} y={24} size={14.5} color={MUTED}>cổng</T>
      {heads.map(([t, g], i) => {
        const y = 38 + i * 62;
        const on = g > 0.1;
        return (
          <g key={t}>
            <Box x={10} y={y} w={150} h={46} t={t} tone={on ? 'sky' : 'gray'} size={16} />
            <T x={196} y={y + 30} size={20}>×</T>
            <Box x={230} y={y} w={100} h={46} t={g.toFixed(2)} tone={on ? 'violet' : 'plain'} strong={on} size={17} />
            <Arrow pts={[[336, y + 23], [418, y + 23]]} color={on ? TONES.violet.stroke : '#CBD5E1'} width={1.5 + g * 6} />
            <T x={436} y={y + 29} anchor="start" size={15.5} color={on ? DARK_INK : MUTED}>{on ? 'giữ lại phần lớn' : 'gần như im lặng'}</T>
          </g>
        );
      })}
      <T x={300} y={240} size={14} weight={600} color={MUTED}>Số của cổng chỉ để minh họa</T>
      <Bars x={0} y={262} items={[['Không có cổng', SINK], ['Có cổng', 0.073]]} labelW={130} w={300} h={32} gap={12} full={0.5} best={1} tone="violet" fmt={(v) => percent(v, 1)} />
      <T x={280} y={360} size={14.5} weight={600} color={MUTED}>attention dồn vào token đầu tiên</T>
    </Step>
  );
}

const LAYERS = ['Embedding', 'Lớp 1', 'Lớp 2', 'Lớp 3', 'Lớp 4'];

function LayerSum({ weights }: { weights?: readonly number[] }) {
  return (
    <Step label={weights ? 'Lớp 5 tự chọn lấy bao nhiêu từ mỗi lớp trước' : 'Lớp 5 nhận tổng của mọi lớp trước, lớp nào cũng nhân 1'} strip={<BranchStrip at={1} open={!weights} />}>
      {LAYERS.map((t, i) => {
        const w = weights?.[i];
        const y = 12 + i * 56;
        return (
          <g key={t}>
            <Box x={0} y={y} w={150} h={42} t={t} tone="sky" size={16} />
            <Arrow pts={[[156, y + 21], [214, y + 21]]} head={false} />
            <Box x={218} y={y} w={90} h={42} t={w === undefined ? '× 1' : `× ${w.toFixed(2)}`} tone={w === undefined ? 'gray' : w > 0.2 ? 'violet' : 'plain'} strong={w !== undefined && w > 0.2} size={16} />
            <Arrow pts={[[312, y + 21], [421, 145]]} color={w === undefined ? '#94A3B8' : TONES.violet.stroke} width={w === undefined ? 2.2 : 1.2 + w * 9} head={false} />
          </g>
        );
      })}
      <circle cx="437" cy="145" r="18" fill="#fff" stroke={DEEP_BLUE} strokeWidth="2.6" />
      <T x={437} y={152} size={22} weight={800} color={DEEP_BLUE}>+</T>
      <Arrow pts={[[457, 145], [490, 145]]} />
      <Box x={494} y={116} w={106} h={58} t="Lớp 5" tone="blue" strong size={17} />
      {weights ? (
        <g>
          <T x={300} y={306} size={14} weight={600} color={MUTED}>Trọng số chỉ để minh họa, tổng bằng 1</T>
          <Box x={40} y={318} w={520} h={46} t="Loss ngang với việc train tốn hơn 1.25 lần" tone="violet" size={16} />
        </g>
      ) : <Box x={40} y={318} w={520} h={46} t="Lớp 5 chỉ thấy một tổng đã trộn sẵn" tone="plain" size={16} />}
    </Step>
  );
}

function Disagree() {
  const rows = [
    { who: 'Kimi, 48 tỉ tham số', test: 'GPQA', v: 7.5 },
    { who: 'Kimi, 48 tỉ tham số', test: 'MMLU', v: 1.1 },
    { who: 'Tencent, 1.2 tỉ', test: 'trung bình 12 bài đo', v: -6.1 },
    { who: 'Tencent, 3 tỉ', test: 'trung bình 12 bài đo', v: -6.7 },
  ];
  const zero = 410;
  return (
    <Step label="Nhóm Kimi thấy điểm tăng ở mô hình lớn, nhóm Tencent thấy điểm giảm ở mô hình nhỏ" strip={<BranchStrip at={1} />}>
      <T x={zero - 80} y={24} size={15} color={TONES.red.text}>giảm</T>
      <T x={zero + 80} y={24} size={15} color={TONES.green.text}>tăng</T>
      <line x1={zero} y1={36} x2={zero} y2={318} stroke="#94A3B8" strokeWidth="1.8" />
      {rows.map((r, i) => {
        const y = 46 + i * 70;
        const up = r.v > 0;
        const w = Math.abs(r.v) * 17;
        return (
          <g key={r.who + r.test}>
            <T x={0} y={y + 18} anchor="start" size={15.5}>{r.who}</T>
            <T x={0} y={y + 38} anchor="start" size={14} weight={500} color={MUTED}>{r.test}</T>
            <rect x={up ? zero : zero - w} y={y} width={w} height={44} rx="8" fill={TONES[up ? 'green' : 'red'].stroke} opacity={0.75} />
            <T x={up ? zero + w + 10 : zero - w - 10} y={y + 28} anchor={up ? 'start' : 'end'} size={17} weight={800} color={TONES[up ? 'green' : 'red'].text}>{`${up ? '+' : '−'}${Math.abs(r.v)}`}</T>
          </g>
        );
      })}
      <T x={300} y={352} size={14.5} weight={600} color={MUTED}>chênh lệch điểm so với residual thường, hai nhóm dùng bài đo khác nhau</T>
    </Step>
  );
}

function WriteOut() {
  return (
    <Step label="Cùng mô hình gốc, trả lời ngay đúng 39.2%, viết ra cách giải đúng 79.8%" strip={<BranchStrip at={2} />}>
      <T x={120} y={24} size={17} weight={800}>Trả lời ngay</T>
      <Box x={20} y={40} w={200} h={44} t="17 × 24" tone="gray" size={17} />
      <Down x={120} y1={88} y2={204} />
      <Box x={20} y={208} w={200} h={44} t="??" tone="plain" dash size={17} />
      <T x={440} y={24} size={17} weight={800} color={TONES.violet.text}>Viết ra cách giải</T>
      <Box x={320} y={40} w={240} h={44} t="17 × 24" tone="gray" size={17} />
      <Down x={440} y1={88} y2={104} />
      <Box x={320} y={108} w={240} h={80} tone="violet" />
      <T x={440} y={140} size={16} color={TONES.violet.text}>17 × 20 = 340, 17 × 4 = 68</T>
      <T x={440} y={166} size={16} color={TONES.violet.text}>340 + 68 = 408</T>
      <Down x={440} y1={190} y2={204} />
      <Box x={320} y={208} w={240} h={44} t="408" tone="violet" strong size={17} />
      <Bars x={0} y={276} items={[['DeepSeek-V3', 0.392], ['DeepSeek-R1', 0.798]]} labelW={130} w={400} h={30} gap={10} best={1} tone="violet" fmt={(v) => percent(v, 1)} />
      <T x={300} y={366} size={14.5} weight={600} color={MUTED}>tỉ lệ đúng trên đề toán AIME 2024</T>
    </Step>
  );
}

const LONG = 128000;
/** Fixed, uneven spots along the text for the tokens that sparse attention keeps. */
const SPOTS = [4, 31, 38, 92, 97, 141, 188, 193, 251, 304, 311, 367, 402, 409, 468, 505, 512, 541, 556, 571, 580, 587];

function LongLook({ sparse }: { sparse?: boolean }) {
  return (
    <Step label={sparse ? 'Token mới chỉ nhìn 2048 token được chọn' : 'Token mới có cần nhìn đủ 128 000 token trước nó không'} strip={<BranchStrip at={3} open={!sparse} />}>
      <T x={0} y={24} anchor="start" size={15}>{`${thousands(LONG)} token đã đọc`}</T>
      <rect x={0} y={38} width={600} height={52} rx="10" fill={TONES.gray.fill} stroke={TONES.gray.stroke} strokeWidth="1.6" />
      {sparse && SPOTS.map((x) => <rect key={x} x={x} y={40} width="5" height="48" fill={TONES.teal.stroke} />)}
      {(sparse ? SPOTS : Array.from({ length: 31 }, (_, i) => i * 20)).map((x) => <path key={x} d={`M ${x + 2} 94 L 300 178`} stroke={sparse ? TONES.teal.stroke : '#CBD5E1'} strokeWidth={sparse ? 1.6 : 1.3} />)}
      <Box x={215} y={180} w={170} h={46} t="token mới" tone="blue" strong size={16} />
      {sparse ? (
        <g>
          <Box x={0} y={262} w={250} h={56} t="Bộ chọn rẻ" sub="chấm điểm nhanh cả câu" tone="gray" size={16} />
          <Arrow pts={[[256, 290], [306, 290]]} />
          <Box x={312} y={262} w={288} h={56} t={`Attention trên ${thousands(DSA_KEPT)} token`} sub={`${percent(DSA_KEPT / LONG, 1)} số token đã đọc`} tone="teal" strong size={16} />
        </g>
      ) : (
        <g>
          <Box x={0} y={262} w={288} h={56} t="Nhìn đủ" sub={`${thousands(LONG)} token`} tone="plain" dash size={17} />
          <Box x={312} y={262} w={288} h={56} t="Chỉ nhìn một phần" sub="?? token" tone="plain" dash size={17} />
        </g>
      )}
      {sparse && <T x={300} y={352} size={14.5} weight={600} color={MUTED}>vạch trong hình chỉ để minh họa, không đúng tỉ lệ</T>}
    </Step>
  );
}

function CheapLayers() {
  return (
    <Step label="Cứ ba lớp rẻ thì có một lớp attention đầy đủ, ở 1 triệu token nhanh hơn khoảng 6 lần" strip={<BranchStrip at={4} />}>
      {Array.from({ length: 8 }).map((_, i) => {
        const full = i % 4 === 3;
        return <Box key={i} x={0} y={8 + i * 42} w={190} h={34} rx={9} t={full ? 'nhìn mọi token' : 'trạng thái cố định'} tone={full ? 'blue' : 'teal'} strong={full} size={14.5} />;
      })}
      <T x={230} y={30} anchor="start" size={16} weight={800}>{'Câu dài 1\u00a0000\u00a0000 token'}</T>
      <Bars x={230} y={46} items={[['Đầy đủ', KIMI_LINEAR_MS.full], ['Kimi Linear', KIMI_LINEAR_MS.hybrid]]} labelW={100} w={180} h={36} gap={12} full={KIMI_LINEAR_MS.full} best={1} tone="teal" fmt={(v) => `${v.toFixed(2)} ms`} />
      <T x={230} y={164} anchor="start" size={14.5} weight={600} color={MUTED}>thời gian sinh một token</T>
      <T x={230} y={228} anchor="start" size={16} weight={800}>{'Câu dài 4\u00a0000 đến 16\u00a0000 token'}</T>
      <Box x={230} y={244} w={370} h={50} t="hai bên nhanh gần như nhau" tone="gray" size={16} />
      <T x={230} y={326} anchor="start" size={14.5} weight={600} color={MUTED}>lợi ích chỉ hiện ra khi câu rất dài</T>
    </Step>
  );
}

function ActiveShare() {
  const full = 560;
  return (
    <Step label="Mỗi token chỉ đi qua khoảng 3 đến 4 phần trăm tham số" strip={<BranchStrip at={5} />}>
      {ACTIVE_PARAMS.map(([t, all, active], i) => {
        const y = 14 + i * 112;
        return (
          <g key={t}>
            <T x={0} y={y + 16} anchor="start" size={17} weight={800}>{t}</T>
            <T x={full} y={y + 16} anchor="end" size={15} weight={600} color={MUTED}>{`${thousands(all)} tỉ tham số`}</T>
            <rect x={0} y={y + 28} width={full} height={34} rx="8" fill={TONES.gray.fill} stroke="#CBD5E1" strokeWidth="1.4" />
            <rect x={0} y={y + 28} width={(full * active) / all} height={34} rx="4" fill={TONES.teal.stroke} />
            <T x={0} y={y + 84} anchor="start" size={15.5} color={TONES.teal.text}>{`mỗi token dùng ${active} tỉ, bằng ${percent(active / all, 1)}`}</T>
          </g>
        );
      })}
    </Step>
  );
}

function Tradeoff() {
  const [ox, oy] = [450, 262];
  return (
    <Fig h={H} label="Viết ra cách giải thì chính xác hơn nhưng chậm hơn, Kimi Linear được cả hai">
      <path d="M 60 340 H 850" stroke="#94A3B8" strokeWidth="2" />
      <path d="M 60 340 V 24" stroke="#94A3B8" strokeWidth="2" />
      <T x={850} y={364} anchor="end" size={15} color={TONES.teal.text}>nhanh hơn</T>
      <T x={74} y={36} anchor="start" size={15} color={TONES.violet.text}>chính xác hơn</T>
      <Arrow pts={[[ox - 60, oy - 34], [300, 128]]} color={TONES.violet.stroke} width={3.4} />
      <Arrow pts={[[ox + 60, oy - 34], [610, 178]]} color={TONES.green.stroke} width={3.4} />
      <Arrow pts={[[ox + 86, oy]  , [606, oy]]} color={TONES.teal.stroke} width={3.4} />
      <Box x={ox - 80} y={oy - 28} w={160} h={56} t="Bản cơ bản" tone="blue" strong size={17} />
      <Box x={96} y={56} w={330} h={68} t="Viết ra cách giải" sub="gpt-oss nghĩ ít 50.4%, nghĩ nhiều 92.5%" tone="violet" size={17} />
      <Box x={560} y={106} w={300} h={68} t="Kimi Linear" sub="MMLU-Pro 47.2 lên 51.0" tone="green" size={17} />
      <Box x={612} y={oy - 34} w={248} h={68} t={BRANCHES[1].items[0][0]} sub="chất lượng giảm không đáng kể" tone="teal" size={16} />
      <T x={300} y={328} size={14.5} weight={600} color={MUTED}>mũi tên chỉ hướng, không đúng tỉ lệ</T>
    </Fig>
  );
}

export const RETROSPECTIVE_SLIDES = {
  'gr-recipe': slide(<>GPT-3 ra mắt năm 2020 và có thể tóm lại bằng năm phần. Nếu hôm nay train lại nó, ta nên <B>giữ phần nào</B> và thay phần nào.</>, <Recipe />),
  'gr-cases': slide(<>Trước khi xem từng phần, thử nghĩ tới hai đầu. Sự thật nằm ở đâu đó <B>giữa hai trường hợp</B> này.</>, <TwoCases />),
  'gr-frame': slide(<>gpt-oss của OpenAI ra mắt sau GPT-3 năm năm và ghi rõ là xây trên GPT-2, GPT-3. Bên trong từng ô đã khác, nhưng <B>thứ tự các ô vẫn vậy</B>.</>, <SameFrame />),
  'gr-order': slide(<>Attention tự nó không biết từ nào đứng trước, nên hai câu dưới đây trông như nhau. GPT-3 cộng vào mỗi token một vector cho biết nó <B>đứng thứ mấy</B>.</>, <WordOrder />),
  'gr-position': slide(<>Các vector đó nằm sẵn trong một bảng có {thousands(2048)} dòng. Prompt dài hơn thế thì token tiếp theo <B>không còn dòng nào</B> để lấy.</>, <NoRow />),
  'gr-rope': slide(<>RoPE không cộng gì vào token. Nó xoay Query và Key như kim đồng hồ, token đứng sau <B>xoay thêm một nấc</B>, nên prompt dài mấy cũng xoay tiếp được.</>, <Clocks />),
  'gr-mlp': slide(<>SwiGLU thêm một đường làm cổng, quyết định mỗi con số được giữ nhiều hay ít. Loss chỉ <B>giảm một chút</B>, nhưng Llama 3, Qwen3 và gpt-oss đều dùng.</>, <GatedMlp />),
  'gr-budget': slide(<>Chi phí train tăng theo số tham số nhân số token. Với <B>đúng chi phí</B> đã train GPT-3, bạn đoán nên thêm tham số hay thêm dữ liệu.</>, <Budget open />),
  'gr-split': slide(<>Nghiên cứu Chinchilla cho thấy GPT-3 quá lớn so với lượng dữ liệu nó đọc. Cùng chi phí đó, mô hình nên <B>nhỏ hơn và đọc nhiều hơn</B>.</>, <Budget />),
  'gr-ask': slide(<>GPT-3 chỉ biết viết tiếp nên cần vài ví dụ để hiểu việc. Train thêm để làm theo yêu cầu thì chỉ cần <B>nói điều mình muốn</B>.</>, <TwoPrompts />),
  'gr-fork': slide(<>Năm phần đã đủ, ta có bản cơ bản. Từ đây Qwen, DeepSeek và Kimi đi tiếp theo <B>hai hướng</B>, và ta sẽ điền từng ô.</>, <Fork />),
  'gr-sink': slide(<>Nhóm Qwen đo xem attention đi đâu. Trung bình gần một nửa dồn vào <B>token đầu tiên</B>, dù token đó thường không chứa điều cần tìm.</>, <FirstToken />),
  'gr-gate': slide(<>Qwen đặt sau mỗi head một cổng từ 0 đến 1. Head không có gì để nói thì <B>tự đóng lại</B>, và MMLU tăng từ 58.8 lên 60.1.</>, <HeadGate />),
  'gr-residual': slide(<>Residual cộng output của mọi lớp trước, lớp nào cũng <B>tính như nhau</B>. Lớp sau chỉ nhận được một tổng đã trộn, khó lấy riêng thứ nó cần.</>, <LayerSum />),
  'gr-choose': slide(<>Kimi cho mỗi lớp dùng attention để <B>tự chọn lớp trước</B> nào đáng lấy. Trên bộ câu hỏi khoa học GPQA, điểm tăng từ 36.9 lên 44.4.</>, <LayerSum weights={[0.05, 0.1, 0.6, 0.05, 0.2]} />),
  'gr-disagree': slide(<>Một nhóm ở Tencent thử lại ý tưởng này trên mô hình nhỏ thì điểm lại giảm. Có thể nó cần mô hình lớn, nhưng hiện <B>chưa ai chắc</B>.</>, <Disagree />),
  'gr-think': slide(<>DeepSeek-R1 cùng mô hình gốc với DeepSeek-V3, nhưng được train để viết ra cách giải. Nó đúng <B>gấp đôi</B>, đổi lại phải sinh nhiều token hơn nên chậm hơn.</>, <WriteOut />),
  'gr-look': slide(<>Lời giải càng dài thì mỗi token mới càng phải nhìn lại nhiều. Ở token thứ {thousands(LONG)}, bạn đoán nó cần nhìn <B>bao nhiêu token</B>.</>, <LongLook />),
  'gr-sparse': slide(<>DeepSeek-V3.2 chọn trước {thousands(DSA_KEPT)} token đáng xem rồi mới tính attention. Nhóm này báo cáo chất lượng <B>không giảm đáng kể</B>.</>, <LongLook sparse />),
  'gr-hybrid': slide(<>Kimi Linear để ba lớp chỉ giữ một trạng thái cố định, rồi mới tới một lớp nhìn mọi token. Câu <B>rất dài</B> thì nhanh hơn khoảng 6 lần.</>, <CheapLayers />),
  'gr-active': slide(<>Mixture of Experts chia MLP thành nhiều phần và mỗi token chỉ đi qua vài phần. Mô hình rất lớn, nhưng mỗi token chỉ dùng <B>khoảng 3 đến 4%</B>.</>, <ActiveShare />),
  'gr-tradeoff': slide(<>Hai hướng đôi khi kéo ngược nhau, vì nghĩ lâu hơn thì chậm hơn. Cũng có kỹ thuật <B>được cả hai</B>, như Kimi Linear khi câu dài.</>, <Tradeoff />),
  'gr-answer': slide(<>Bản làm lại giữ khung cũ, nhỏ đi và đọc nhiều hơn khoảng 3 lần, rồi thêm <B>hai nhóm kỹ thuật</B>. Lab tiếp theo sẽ tự đo hai hướng này trên một mô hình thật.</>, <Fork filled />),
  'gr-sources': slide(<>GPT-3 ghi là theo GPT-2, GPT-2 ghi là theo GPT-1, và chỉ GPT-1 nêu rõ GELU cùng vector vị trí học được.</>, <Sources items={[
    ['Radford 2018, 2019; Brown 2020', 'GPT-1, GPT-2 và GPT-3'], ['OpenAI, 2025', 'gpt-oss-120b và gpt-oss-20b'],
    ['Su 2021; Shazeer, 2020', 'RoPE và SwiGLU'], ['Hoffmann 2022; Ouyang 2022', 'Chinchilla và InstructGPT'],
    ['Qiu và cộng sự, 2025', 'Gated Attention của Qwen, bảng 1 và 4'], ['Qwen, 2025', 'Qwen3 và thẻ mô hình Qwen3-Next'],
    ['Kimi Team, 2026', 'Attention Residuals'], ['Zhao và cộng sự, 2026', 'Thử lại 20 sửa đổi ở 1.2 tỉ và 3 tỉ tham số, bản preprint'],
    ['DeepSeek-AI, 2025, 2026', 'DeepSeek-R1, V3.2 và V4'], ['Kimi Team, 2025', 'Kimi K2 và Kimi Linear'],
  ]} />),
};
