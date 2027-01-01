// Lesson 2.1: sorting text into fixed classes, with an LLM that writes, a model that picks, and a small trained classifier. Lab 2.2 runs all three.
import { useState } from 'react';
import { Arrow, B, Box, DARK_INK, DEEP_BLUE, Fig, MUTED, slide, Sources, T, TONES } from '../llm-ai-engineering/transformer/kit';
import { ADDED, LAB_RESULT, LABELS_NEEDED, LLM_PICK, MANY_LABELS, NEWS, NO_ACCENTS, PICKED, SAME_REQUESTS, SECTIONS, SMALL_MODEL, SWAPPED, VIETNAMESE, WRITTEN } from './classifyData';
import { Slider } from './Demo';
import { LabBars, LabStart } from './Lab';
import { Message, Note } from './Ticket';

const LINE = '#E2E8F0';

/** A news item: up to three lines of Vietnamese, one size everywhere. */
const News = ({ x, y, w = 330, lines, h = 26 + lines.length * 23 }: { x: number; y: number; w?: number; lines: readonly string[]; h?: number }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={13} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.8} />
    {lines.map((t, i) => <T key={t} x={x + 16} y={y + h / 2 + 5.5 + (i - (lines.length - 1) / 2) * 23} anchor="start" size={16} weight={500}>{t}</T>)}
  </g>
);

const CALLS = [
  ['Tin này thuộc phòng nào?', 'Jev, Choice'],
  ['Khách giận tới mức nào?', 'Jev, Score'],
  ['Có đòi gặp người thật không?', 'Jev, Noul'],
  ['Viết thư trả lời khách', 'LLM viết'],
] as const;
/** The last figure of lesson 1.5 with its four "??" answered. */
const CallsFig = () => (
  <Fig h={256} label={CALLS.map(([q, by]) => `${q} ${by}`).join('. ')}>
    <Message x={6} y={64} w={330} size={16} />
    <T x={788} y={16} size={15} weight={500} color={MUTED}>Nay giao cho</T>
    {CALLS.map(([q, by], i) => {
      const y = 28 + i * 58;
      const jev = i < 3;
      return (
        <g key={q}>
          <Arrow pts={[[346, 128], [392, y + 23]]} width={1.8} />
          <Box x={402} y={y} w={264} h={46} t={q} size={16} strong={i === 0} />
          <Arrow pts={[[674, y + 23], [706, y + 23]]} width={1.8} color={jev ? DEEP_BLUE : undefined} />
          <Box x={716} y={y} w={144} h={46} t={by} tone={jev ? 'blue' : 'gray'} size={16} />
        </g>
      );
    })}
  </Fig>
);

const JobFig = () => (
  <Fig h={266} label={NEWS.map((n) => `${n.lines.join(' ')}: ${SECTIONS[n.section]}`).join('. ')}>
    {NEWS.map((n, i) => {
      const y = 6 + i * 66;
      const to = 29 + n.section * 66;
      return (
        <g key={n.lines[0]}>
          <News x={6} y={y} w={470} h={54} lines={n.lines} />
          <Arrow pts={[[484, y + 27], [530, y + 27], [640, to + 4], [682, to + 4]]} color={TONES[TONE[n.section]].stroke} width={2.6} />
        </g>
      );
    })}
    {SECTIONS.map((t, k) => <Box key={t} x={690} y={9 + k * 66} w={190} h={48} t={t} tone={TONE[k]} size={18} />)}
  </Fig>
);
const TONE = ['sky', 'green', 'orange', 'violet'] as const;

/** Four little bars, the shape of "a probability per option". */
const MiniBars = ({ x, y, w = 110 }: { x: number; y: number; w?: number }) => (
  <g>
    {[0.12, 0.16, 1, 0.22].map((v, i) => (
      <g key={i}>
        <rect x={x} y={y + i * 15} width={w} height={10} rx={4} fill="#F1F5F9" />
        <rect x={x} y={y + i * 15} width={w * v} height={10} rx={4} fill={i === 2 ? DEEP_BLUE : '#94A3B8'} opacity={i === 2 ? 0.85 : 0.6} />
      </g>
    ))}
  </g>
);

const ToolsFig = () => (
  <Fig h={294} label="Mô hình phân loại cần nhiều tin đã gắn mục rồi train. LLM viết chỉ cần prompt, trả về câu chữ. Jev chỉ cần prompt, trả về xác suất của từng mục">
    {[['Mô hình phân loại', 'train riêng cho việc này'], ['LLM', 'viết tên mục ra'], ['Jev', 'chọn trong danh sách']].map(([t, sub], i) => (
      <g key={t}>
        <rect x={6 + i * 302} y={6} width={284} height={282} rx={18} fill={i === 2 ? TONES.blue.fill : '#FFFFFF'} stroke={i === 2 ? DEEP_BLUE : '#CBD5E1'} strokeWidth={1.8} />
        <T x={148 + i * 302} y={38} size={19} weight={700} color={i === 2 ? DEEP_BLUE : DARK_INK}>{t}</T>
        <T x={148 + i * 302} y={60} size={15} weight={500} color={MUTED}>{sub}</T>
        <Arrow pts={[[148 + i * 302, 152], [148 + i * 302, 186]]} />
      </g>
    ))}
    {[2, 1, 0].map((k) => <rect key={k} x={58 + k * 7} y={82 + k * 7} width={166} height={50} rx={10} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={1.6} />)}
    <T x={141} y={112} size={16}>Tin đã gắn mục</T>
    <Box x={350} y={86} w={200} h={54} t="Tin và một prompt" size={16.5} />
    <Box x={652} y={86} w={200} h={54} t="Tin và danh sách mục" size={16.5} />
    <MiniBars x={94} y={200} />
    <T x={148} y={271} size={14.5} weight={500} color={MUTED}>xác suất của từng mục</T>
    <Box x={334} y={200} w={232} h={46} t="Tin này nói về kinh…" size={16.5} />
    <T x={450} y={271} size={14.5} weight={500} color={MUTED}>một đoạn chữ</T>
    <MiniBars x={698} y={200} />
    <T x={752} y={271} size={14.5} weight={500} color={MUTED}>xác suất của từng mục</T>
  </Fig>
);

/** Two prompts, the real answer to one item, and how many of 40 answers are exactly a name in the list. */
const WritesFig = () => (
  <Fig h={282} label={WRITTEN.map((w) => `Prompt ${w.prompt}: ${w.exact} trên 40 câu trả lời khớp một tên, mỗi tin chạy ${w.runs} lần`).join('. ')}>
    {WRITTEN.map((w, i) => {
      const y = 6 + i * 138;
      const good = i === 1;
      return (
        <g key={w.prompt}>
          <Box x={6} y={y} w={268} h={42} t={w.prompt} tone="gray" size={16} />
          <Arrow pts={[[140, y + 45], [140, y + 62]]} />
          <Box x={6} y={y + 65} w={268} h={42} t={`“${w.answer}”`} size={15.5} />
          {Array.from({ length: 40 }, (_, j) => (
            <rect key={j} x={318 + (j % 20) * 17} y={y + 33 + Math.floor(j / 20) * 22} width={14} height={18} rx={3.5} fill={j < w.exact ? TONES.green.stroke : TONES.red.fill} stroke={j < w.exact ? undefined : TONES.red.stroke} strokeWidth={1} />
          ))}
          <T x={318} y={y + 20} anchor="start" size={15} weight={500} color={MUTED}>40 tin, ô xanh là khớp một tên</T>
          <T x={690} y={y + 48} anchor="start" size={22} weight={800} color={good ? TONES.green.text : TONES.red.text}>{`${w.exact} trên 40`}</T>
          <T x={690} y={y + 74} anchor="start" size={16} weight={500}>{`mỗi tin ${w.runs} lần chạy`}</T>
        </g>
      );
    })}
    <path d="M 6 128 H 894" stroke={LINE} strokeWidth={1.6} />
    <Note y={276}>Số đo của Qwen2.5-0.5B trong lab ở bài sau</Note>
  </Fig>
);

const PickFig = () => (
  <Fig h={214} label={SECTIONS.map((t, k) => `${t} ${PICKED.p[k].toFixed(2)}`).join(', ')}>
    <News x={6} y={24} w={366} h={92} lines={PICKED.lines} />
    <Box x={6} y={128} w={366} h={46} t="Tin này nói về chuyện gì?" size={17} />
    <Arrow pts={[[382, 99], [414, 99]]} />
    <Box x={420} y={66} w={92} h={66} t="LLM" sub="chỉ chọn" tone="gray" size={18} />
    <Arrow pts={[[518, 99], [548, 99]]} />
    {SECTIONS.map((t, k) => {
      const on = PICKED.p[k] === Math.max(...PICKED.p);
      return (
        <g key={t}>
          <Box x={556} y={9 + k * 46} w={130} h={38} rx={11} t={t} size={16} tone={on ? 'blue' : 'plain'} />
          <rect x={698} y={17 + k * 46} width={136} height={22} rx={7} fill="#F1F5F9" />
          <rect x={698} y={17 + k * 46} width={Math.max(3, 136 * PICKED.p[k])} height={22} rx={7} fill={on ? DEEP_BLUE : '#94A3B8'} opacity={on ? 0.85 : 0.6} />
          <T x={846} y={35 + k * 46} anchor="start" size={18} weight={on ? 800 : 600} color={on ? DEEP_BLUE : DARK_INK}>{PICKED.p[k].toFixed(2)}</T>
        </g>
      );
    })}
    <Note y={210}>Số thật của Qwen2.5-0.5B trong lab ở bài sau</Note>
  </Fig>
);

/** The same 30 technology items after each edit of the list. Lit squares landed in the new section. */
const AddFig = () => (
  <Fig h={252} label={ADDED.map(([t, , n]) => `${t}: ${n} trên 30 tin công nghệ vào đúng mục`).join('. ')}>
    <T x={6} y={20} anchor="start" size={15} weight={500} color={MUTED}>Danh sách mục</T>
    <T x={322} y={20} anchor="start" size={15} weight={500} color={MUTED}>30 tin công nghệ, ô xanh là tin vào đúng mục</T>
    {ADDED.map(([t, isNew, n], i) => {
      const y = 36 + i * 66;
      return (
        <g key={t}>
          <Box x={6} y={y} w={284} h={48} t={isNew ? `+ ${t}` : t} tone={isNew ? 'blue' : 'plain'} size={17} />
          {Array.from({ length: 30 }, (_, j) => (
            <rect key={j} x={322 + j * 16.6} y={y + 11} width={13} height={26} rx={3.5} fill={j < n ? DEEP_BLUE : '#E2E8F0'} opacity={j < n ? 0.88 : 1} />
          ))}
          <T x={842} y={y + 31} anchor="start" size={20} weight={800} color={n ? DEEP_BLUE : MUTED}>{n}</T>
        </g>
      );
    })}
    <Note y={248}>Số đo của Qwen2.5-0.5B trong lab ở bài sau</Note>
  </Fig>
);

const CLAUSES = ['Có giới hạn trách nhiệm không?', 'Có tự ý đổi điều khoản không?', 'Có tự ý khóa tài khoản không?', 'Có buộc xử ở một nơi không?'];
const ManyFig = () => (
  <Fig h={258} label={`Jev đoán có với xác suất trung bình ${MANY_LABELS.said}%, thật ra chỉ ${MANY_LABELS.real}% số câu có đáp án là có`}>
    <Box x={6} y={8} w={290} h={42} t="Một điều khoản sử dụng" size={17} tone="gray" />
    {CLAUSES.map((t, i) => <Box key={t} x={6} y={64 + i * 43} w={290} h={35} rx={10} t={t} size={15.5} />)}
    <T x={151} y={252} size={14.5} weight={500} color={MUTED}>mỗi nhãn là một câu có hay không</T>
    <Arrow pts={[[308, 129], [352, 129]]} />
    {([['Jev đoán là có', MANY_LABELS.said, true], ['Thật sự là có', MANY_LABELS.real, false]] as const).map(([t, v, jev], i) => (
      <g key={t}>
        <T x={380} y={58 + i * 88} anchor="start" size={17} weight={jev ? 700 : 600} color={jev ? DEEP_BLUE : DARK_INK}>{t}</T>
        <rect x={380} y={70 + i * 88} width={420} height={32} rx={9} fill="#EEF2F7" />
        <rect x={380} y={70 + i * 88} width={420 * (v / 100)} height={32} rx={9} fill={jev ? DEEP_BLUE : '#94A3B8'} opacity={0.88} />
        <T x={814} y={93 + i * 88} anchor="start" size={22} weight={800} color={jev ? DEEP_BLUE : DARK_INK}>{`${v}%`}</T>
      </g>
    ))}
    <T x={590} y={222} size={14.5} weight={500} color={MUTED}>trung bình trên mọi câu hỏi, cả thanh là 100%</T>
  </Fig>
);

const SameFig = () => {
  const px = (v: number) => 330 + ((v - 50) / 50) * 500;
  return (
    <Fig h={296} label={SAME_REQUESTS.map((r) => `${r.set}, ${r.count}: Jev ${r.jev}, Qwen ${r.qwen}, Gemma ${r.gemma}`).join('. ')}>
      {([['Jev', DEEP_BLUE, true], ['Qwen3.8 27B', '#64748B', true], ['Gemma 4 E4B', '#64748B', false]] as const).map(([t, c, full], i) => (
        <g key={t}>
          <circle cx={340 + i * 150} cy={16} r={8} fill={full ? c : '#FFFFFF'} stroke={c} strokeWidth={2.2} />
          <T x={356 + i * 150} y={21} anchor="start" size={15.5} weight={i ? 500 : 700} color={i ? DARK_INK : DEEP_BLUE}>{t}</T>
        </g>
      ))}
      {[50, 60, 70, 80, 90, 100].map((v) => (
        <g key={v}>
          <path d={`M ${px(v)} 40 V 262`} stroke={LINE} strokeWidth={1.4} />
          <T x={px(v)} y={282} size={14} weight={500} color={MUTED}>{`${v}%`}</T>
        </g>
      ))}
      {SAME_REQUESTS.map((r, i) => {
        const y = 62 + i * 45;
        return (
          <g key={r.set}>
            <T x={6} y={y + 1} anchor="start" size={16}>{r.set}</T>
            <T x={6} y={y + 19} anchor="start" size={14} weight={500} color={MUTED}>{r.count}</T>
            <path d={`M ${px(r.gemma)} ${y} H ${px(r.jev)}`} stroke="#CBD5E1" strokeWidth={3} />
            <circle cx={px(r.gemma)} cy={y} r={7.5} fill="#FFFFFF" stroke="#64748B" strokeWidth={2.2} />
            <circle cx={px(r.qwen)} cy={y} r={7.5} fill="#64748B" />
            <circle cx={px(r.jev)} cy={y} r={8.5} fill={DEEP_BLUE} stroke="#FFFFFF" strokeWidth={1.4} />
            <T x={px(r.jev) + 16} y={y + 6} anchor="start" size={16} weight={700} color={DEEP_BLUE}>{r.jev.toFixed(1)}</T>
          </g>
        );
      })}
    </Fig>
  );
};

/** x of the learning curve: one step per recorded number of examples, 0 first. */
const STEPS = [0, ...SMALL_MODEL.map(([n]) => n)];
const curveX = (i: number) => 60 + i * (500 / (STEPS.length - 1));
const curveY = (v: number) => 236 - ((v - 20) / 75) * 206;
const CurveFig = ({ at }: { at: number }) => {
  const small = at ? SMALL_MODEL[at - 1][1] : undefined;
  const wins = small !== undefined && small > LLM_PICK;
  return (
    <Fig h={292} label={`${STEPS[at]} ví dụ mỗi mục: mô hình bé ${small === undefined ? 'chưa train được' : `đúng ${small}%`}, LLM chỉ chọn đúng ${LLM_PICK}%`}>
      {[25, 50, 75].map((v) => (
        <g key={v}>
          <path d={`M 60 ${curveY(v)} H 560`} stroke={LINE} strokeWidth={1.4} />
          <T x={50} y={curveY(v) + 5} anchor="end" size={14} weight={500} color={MUTED}>{`${v}%`}</T>
        </g>
      ))}
      <path d="M 60 236 H 560" stroke="#94A3B8" strokeWidth={1.8} />
      {STEPS.map((n, i) => <T key={n} x={curveX(i)} y={257} size={14.5} weight={i === at ? 800 : 500} color={i === at ? DARK_INK : MUTED}>{n}</T>)}
      <T x={310} y={284} size={14.5} weight={500} color={MUTED}>số ví dụ có nhãn cho mỗi mục</T>
      <path d={`M 60 ${curveY(LLM_PICK)} H 560`} stroke={DEEP_BLUE} strokeWidth={3.4} />
      <T x={64} y={curveY(LLM_PICK) - 11} anchor="start" size={15.5} weight={700} color={DEEP_BLUE}>LLM chỉ chọn, không cần ví dụ</T>
      <polyline points={SMALL_MODEL.map(([, v], i) => `${curveX(i + 1)},${curveY(v)}`).join(' ')} fill="none" stroke={TONES.orange.stroke} strokeWidth={2.4} strokeDasharray="3 6" />
      {at > 0 && <polyline points={SMALL_MODEL.slice(0, at).map(([, v], i) => `${curveX(i + 1)},${curveY(v)}`).join(' ')} fill="none" stroke={TONES.orange.stroke} strokeWidth={4} strokeLinejoin="round" />}
      {small !== undefined && <circle cx={curveX(at)} cy={curveY(small)} r={8.5} fill={TONES.orange.stroke} stroke="#FFFFFF" strokeWidth={2} />}
      {([['Mô hình bé', small, wins, TONES.orange], ['LLM chỉ chọn', LLM_PICK, !wins, TONES.blue]] as const).map(([t, v, on, c], i) => (
        <g key={t} opacity={on ? 1 : 0.62}>
          <rect x={620} y={18 + i * 116} width={264} height={102} rx={16} fill={on ? c.fill : '#FFFFFF'} stroke={on ? c.stroke : '#CBD5E1'} strokeWidth={on ? 2.6 : 1.6} />
          <T x={640} y={46 + i * 116} anchor="start" size={16.5} weight={600} color={c.text}>{t}</T>
          <T x={640} y={94 + i * 116} anchor="start" size={v === undefined ? 20 : 36} weight={700} color={on ? c.text : DARK_INK}>{v === undefined ? 'chưa train được' : `${v.toFixed(1)}%`}</T>
          {on && <T x={866} y={92 + i * 116} anchor="end" size={15.5} weight={700} color={c.text}>đúng hơn</T>}
        </g>
      ))}
    </Fig>
  );
};
function CurveDemo() {
  const [at, setAt] = useState(2);
  return (
    <div>
      <CurveFig at={at} />
      <Slider label="Ví dụ mỗi mục" value={at} min={0} max={STEPS.length - 1} step={1} onChange={setAt} show={String(STEPS[at])} />
    </div>
  );
}

const SwapFig = () => {
  const groups = [
    ['Bằng hoặc hơn mô hình của họ', SWAPPED.matches, DEEP_BLUE, 0.88],
    ['Kém mô hình của họ, không kém LLM viết', SWAPPED.between, '#6C9BCB', 0.75],
    ['Kém cả LLM viết', SWAPPED.below, '#CBD5E1', 1],
  ] as const;
  const colour = (j: number) => (j < SWAPPED.matches ? groups[0] : j < SWAPPED.matches + SWAPPED.between ? groups[1] : groups[2]);
  return (
    <Fig h={246} label={`46 bộ kiểm tra: ${groups.map(([t, n]) => `${t} ${n}`).join(', ')}`}>
      {Array.from({ length: 46 }, (_, j) => {
        const [, , c, op] = colour(j);
        return <rect key={j} x={20 + Math.floor(j / 5) * 39} y={24 + (j % 5) * 39} width={33} height={33} rx={7} fill={c} opacity={op} />;
      })}
      {groups.map(([t, n, c, op], i) => (
        <g key={t}>
          <rect x={452} y={26 + i * 48} width={26} height={26} rx={6} fill={c} opacity={op} />
          <T x={524} y={47 + i * 48} anchor="end" size={22} weight={800} color={i ? DARK_INK : DEEP_BLUE}>{n}</T>
          <T x={540} y={45 + i * 48} anchor="start" size={16.5} weight={i ? 500 : 700} color={i ? DARK_INK : DEEP_BLUE}>{t}</T>
        </g>
      ))}
      <rect x={440} y={172} width={456} height={50} rx={13} fill="#F1F5F9" />
      <T x={668} y={203} size={15}>{`${SWAPPED.trainedOnLabels} bộ có mô hình train trên nhãn thật: Jev thay được ${SWAPPED.matchesTrained}`}</T>
    </Fig>
  );
};

const NeedFig = () => {
  const px = (n: number) => 330 + (Math.log10(n / 100) / Math.log10(200)) * 520;
  return (
    <Fig h={320} label={LABELS_NEEDED.map((r) => `${r.set}, ${r.classes} loại: ${r.to ? `từ ${r.from} đến ${r.to} ví dụ` : `${r.from} ví dụ vẫn chưa hơn rõ`}`).join('. ')}>
      {[100, 1000, 10000].map((n) => (
        <g key={n}>
          <path d={`M ${px(n)} 6 V 246`} stroke={LINE} strokeWidth={1.4} />
          <T x={px(n)} y={264} size={14.5} weight={500} color={MUTED}>{n.toLocaleString('fr-FR').replace(/\s/g, '\u00a0')}</T>
        </g>
      ))}
      <T x={852} y={298} anchor="end" size={14} weight={500} color={MUTED}>số ví dụ có nhãn</T>
      <T x={6} y={298} anchor="start" size={14} weight={500} color={MUTED}>Năm bộ dữ liệu có sẵn. Ở hai bộ ý định, mỗi câu chỉ chọn trong 18 đến 22 loại</T>
      <T x={6} y={317} anchor="start" size={14} weight={500} color={MUTED}>Train thêm một LLM 4 tỉ tham số thì cần ít hơn, nhiều nhất 2 500 ví dụ</T>
      <T x={px(290)} y={33} anchor="start" size={15.5} weight={700} color={TONES.orange.text}>bắt đầu hơn Jev trong khoảng này</T>
      {LABELS_NEEDED.map((r, i) => {
        const y = 10 + i * 48;
        const hard = r.to === undefined;
        const end = px(r.to ?? 20000);
        return (
          <g key={r.set}>
            <T x={6} y={y + 23} anchor="start" size={16}>{r.set}</T>
            <T x={304} y={y + 23} anchor="end" size={16} weight={700} color={MUTED}>{`${r.classes} loại`}</T>
            <rect x={px(100)} y={y + (hard ? 4 : 9)} width={px(r.from) - px(100)} height={hard ? 28 : 18} rx={hard ? 8 : 5} fill="#DFE7F1" />
            {!hard && <rect x={px(r.from)} y={y + 4} width={end - px(r.from)} height={28} rx={8} fill={TONES.orange.stroke} opacity={0.85} />}
            {hard && <T x={px(r.from) - 12} y={y + 24} anchor="end" size={15.5} weight={700} color={DEEP_BLUE}>dùng hết 14&nbsp;939 ví dụ vẫn chưa hơn rõ</T>}
          </g>
        );
      })}
    </Fig>
  );
};

const VietFig = () => {
  const px = (v: number) => 224 + ((v - 50) / 50) * 300;
  return (
    <Fig h={268} label={`${VIETNAMESE.map((r) => `${r.set}: Jev ${r.jev}, PhoBERT ${r.trained}`).join('. ')}. Bỏ dấu: từ ${NO_ACCENTS.before} xuống ${NO_ACCENTS.after}`}>
      {([['Jev, không train', DEEP_BLUE], ['PhoBERT, đã train', TONES.orange.stroke]] as const).map(([t, c], i) => (
        <g key={t}>
          <circle cx={234 + i * 164} cy={16} r={8} fill={c} />
          <T x={250 + i * 164} y={21} anchor="start" size={15} weight={600}>{t}</T>
        </g>
      ))}
      {VIETNAMESE.map((r, i) => {
        const y = 62 + i * 48;
        return (
          <g key={r.set}>
            <T x={6} y={y + 5} anchor="start" size={16}>{r.set}</T>
            <path d={`M ${px(50)} ${y} H ${px(100)}`} stroke={LINE} strokeWidth={1.4} />
            <path d={`M ${px(r.jev)} ${y} H ${px(r.trained)}`} stroke="#CBD5E1" strokeWidth={4} />
            <circle cx={px(r.jev)} cy={y} r={8.5} fill={DEEP_BLUE} />
            <circle cx={px(r.trained)} cy={y} r={8.5} fill={TONES.orange.stroke} />
            <T x={px(r.jev) - 14} y={y + 5} anchor="end" size={15} weight={700} color={DEEP_BLUE}>{r.jev.toFixed(1)}</T>
            <T x={px(r.trained) + 14} y={y + 5} anchor="start" size={15} weight={700} color={TONES.orange.text}>{r.trained.toFixed(1)}</T>
          </g>
        );
      })}
      <path d="M 588 8 V 240" stroke={LINE} strokeWidth={1.6} />
      <T x={746} y={21} size={16} weight={600}>Jev khi khách gõ không dấu</T>
      <T x={746} y={42} size={14} weight={500} color={MUTED}>Trung bình 12 bộ</T>
      {([['có dấu', NO_ACCENTS.before, 1], ['không dấu', NO_ACCENTS.after, 0.5]] as const).map(([t, v, op], i) => {
        const h = v * 1.95;
        return (
          <g key={t}>
            <rect x={660 + i * 100} y={216 - h} width={70} height={h} rx={9} fill={DEEP_BLUE} opacity={0.85 * op} />
            <T x={695 + i * 100} y={208 - h} size={18} weight={800} color={DEEP_BLUE}>{v.toFixed(1)}</T>
            <T x={695 + i * 100} y={236} size={15} weight={500}>{t}</T>
          </g>
        );
      })}
      <Note y={264}>Điểm Macro-F1: độ đúng tính đều cho từng loại, cao nhất là 100</Note>
    </Fig>
  );
};

const ASKS = [
  { q: ['Phải có lời', 'giải thích?'], yes: 'LLM viết', why: 'Jev chỉ trả về số', tone: 'plain' },
  { q: ['Danh sách loại', 'hay thay đổi?'], yes: 'Chọn', by: 'Jev, LLM mở', why: 'sửa chữ, không train', tone: 'blue' },
  { q: ['Có nhiều ví dụ', 'đã gắn nhãn?'], yes: 'Train mô hình', why: 'thường đúng hơn khi đủ ví dụ', tone: 'orange' },
] as const;
const DecideFig = () => (
  <Fig h={250} label="Phải có lời giải thích thì để LLM viết. Danh sách hay đổi thì chọn. Có nhiều ví dụ đã gắn nhãn thì train mô hình. Còn lại thì chọn">
    {ASKS.map((a, i) => {
      const x = 6 + i * 238;
      return (
        <g key={a.yes}>
          <rect x={x} y={14} width={176} height={76} rx={16} fill="#F8FAFC" stroke="#94A3B8" strokeWidth={1.8} />
          {a.q.map((t, k) => <T key={t} x={x + 88} y={46 + k * 23} size={17}>{t}</T>)}
          <Arrow pts={[[x + 88, 96], [x + 88, 158]]} />
          <T x={x + 100} y={132} anchor="start" size={15} weight={600} color={MUTED}>có</T>
          <Box x={x} y={164} w={176} h={50} t={a.yes} sub={'by' in a ? a.by : undefined} tone={a.tone} size={18} />
          <T x={x + 88} y={238} size={15} weight={500} color={MUTED}>{a.why}</T>
          <Arrow pts={[[x + 182, 52], [x + 234, 52]]} />
          <T x={x + 206} y={42} size={15} weight={600} color={MUTED}>không</T>
        </g>
      );
    })}
    <Box x={724} y={14} w={168} h={76} rx={16} t="Chọn" sub="Jev, LLM mở" tone="blue" size={17} />
    <T x={808} y={114} size={15} weight={500} color={MUTED}>không cần nhãn nào</T>
  </Fig>
);

const NextFig = () => (
  <Fig h={218} label="Phân loại: đọc một lần, chọn một lần. Agent: chọn, làm, đọc kết quả, rồi lại phải chọn">
    <T x={6} y={48} anchor="start" size={17} weight={700}>Phân loại</T>
    <Box x={130} y={18} w={130} h={48} t="Một tin" size={16.5} />
    <Arrow pts={[[268, 42], [306, 42]]} />
    <Box x={312} y={18} w={110} h={48} t="Chọn" tone="blue" size={18} />
    <Arrow pts={[[428, 42], [466, 42]]} />
    <T x={478} y={48} anchor="start" size={17}>xong</T>
    <path d="M 6 92 H 894" stroke={LINE} strokeWidth={1.6} />
    <T x={6} y={158} anchor="start" size={17} weight={700}>Agent</T>
    <Box x={130} y={128} w={130} h={48} t="Yêu cầu" size={16.5} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <Arrow pts={[[268 + i * 208, 152], [294 + i * 208, 152]]} />
        <Box x={300 + i * 208} y={128} w={64} h={48} t="??" tone="blue" size={20} />
        <Arrow pts={[[370 + i * 208, 152], [394 + i * 208, 152]]} />
        <Box x={400 + i * 208} y={128} w={70} h={48} t={`Bước ${i + 1}`} size={15.5} />
      </g>
    ))}
    <T x={600} y={206} size={15} weight={500} color={MUTED}>kết quả của bước trước là input của lần chọn sau</T>
  </Fig>
);

export const CLASSIFY_SLIDES = {
  'jev-cls-calls': slide(<>Ba trong bốn lần gọi chỉ cần chọn, nên thay được. Riêng thư trả lời <B>vẫn phải viết</B>. Bài này xét việc đầu tiên: thay rồi có còn chọn đúng không?</>, <CallsFig />),
  'jev-cls-job': slide(<>Chọn phòng cho tin nhắn là một việc <B>phân loại</B>. Muốn đo thì cần dữ liệu có sẵn đáp án, nên ta dùng tin tức, mỗi tin thuộc một trong bốn mục.</>, <JobFig />),
  'jev-cls-tools': slide(<>Có ba công cụ làm được việc này. Mô hình phân loại phải <B>train bằng ví dụ</B>, còn LLM và Jev chỉ cần ta viết yêu cầu.</>, <ToolsFig />),
  'jev-cls-writes': slide(<>LLM khỏi phải train, nhưng nó viết tự do. <B>Không dặn kỹ</B> thì hầu như không khớp được tên mục. Dặn kỹ thì khớp, nhưng ta vẫn chưa biết nó chắc tới đâu.</>, <WritesFig />),
  'jev-cls-pick': slide(<>Vẫn LLM đó, nay ta đọc luôn xác suất của bốn đáp án như Jev làm. Một lần chạy là xong, đáp án luôn có trong danh sách và <B>kèm xác suất</B>.</>, <PickFig />),
  'jev-cls-add': slide(<>Giả sử cần thêm mục Công nghệ. Ta chỉ <B>thêm một dòng chữ</B>, không train lại. Tên càng nói rõ thì mô hình xếp càng đúng, dù mô hình nhỏ này còn sót nhiều.</>, <AddFig />),
  'jev-cls-many': slide(<>Một văn bản mang nhiều nhãn thì ta hỏi mỗi nhãn một Noul. Khi đó Jev <B>hay nói có quá tay</B>, nên phải đặt ngưỡng cao hơn và thử lại trên dữ liệu của mình.</>, <ManyFig />),
  'jev-cls-same': slide(<>Đại học Bonn hỏi ba mô hình cùng những câu hỏi, không train thêm. Jev đúng ngang <B>một LLM mở 27 tỉ tham số</B>, và hơn hẳn Gemma bản nhỏ khi có nhiều loại.</>, <SameFig />),
  'jev-cls-curve': slide(<>Khi đã có sẵn ví dụ gắn nhãn thì sao? Hãy kéo số ví dụ và xem lúc nào một mô hình bé, train trong vài giây, <B>vượt qua</B> LLM.</>, <CurveDemo />),
  'jev-cls-swap': slide(<>Một nhóm lấy 24 bài nghiên cứu có mô hình riêng rồi thay bằng Jev. Trên 46 bộ kiểm tra, Jev thay được <B>khoảng một phần tư</B>.</>, <SwapFig />),
  'jev-cls-need': slide(<>Cần bao nhiêu ví dụ để một mô hình nhỏ tự train (DeBERTa) hơn Jev? Với 3 loại chỉ cần vài trăm, còn <B>càng nhiều loại</B> thì càng cần nhiều.</>, <NeedFig />),
  'jev-cls-viet': slide(<>Trên dữ liệu tiếng Việt, Jev vẫn <B>kém một mô hình nhỏ đã train</B> (PhoBERT) ở nhiều việc. Khách gõ không dấu thì Jev còn giảm gần 10 điểm.</>, <VietFig />),
  'jev-cls-decide': slide(<>Vậy ba câu hỏi này đủ để chọn công cụ. Jev hợp nhất khi <B>chưa có ví dụ</B>, hoặc khi danh sách loại còn thay đổi.</>, <DecideFig />),
  'jev-cls-next': slide(<>Phân loại chỉ cần chọn một lần. Một agent thì phải <B>chọn lại sau mỗi bước</B>. Những lần chọn đó có giao cho Jev được không?</>, <NextFig />),
  'jev-cls-sources': slide(<>Các bài nghiên cứu đều chưa qua phản biện, phần lớn đo bản jev-1.13. Số của LLM mở và mô hình bé là số tự đo trong lab ở bài sau.</>, (
    <Sources items={[
      ['Đại học Bonn, arXiv 2609.37647', 'Jev, Qwen, Gemma trên 37 bộ dữ liệu (Bảng 2), và nhiều nhãn một lúc (mục 4.3)'],
      ['Šuppa và Kopčan, arXiv 2611.20191', 'Thay mô hình của 24 bài nghiên cứu bằng Jev, 46 bộ kiểm tra (mục 4). Bộ nào không có LLM để so thì lấy mốc 80% điểm của bài gốc'],
      ['Iqbal và cộng sự, arXiv 2610.26325', 'Số ví dụ để DeBERTa hơn Jev và để Qwen3.5-4B train thêm hơn Jev (mục 5.4, Bảng 7). Ở CLINC150, Qwen chỉ hơn rất ít'],
      ['Ha và cộng sự, arXiv 2610.31422', 'Jev và PhoBERT trên dữ liệu tiếng Việt (Bảng 1), với mô tả loại bằng tiếng Anh. Thử bỏ dấu (mục 5.2) dùng mô tả Anh và Việt, gồm cả các bộ suy luận'],
      ['AG News', 'Các tin trong hình, dịch và rút gọn từ tiếng Anh'],
    ]} />
  )),
  'jev-cls-lab-start': slide(<>Lab này xếp cùng một loạt tin theo ba cách, rồi so tỉ lệ đúng và thời gian. LLM mở ở đây được dùng <B>theo cách của Jev</B>, không phải Jev.</>, (
    <LabStart data={['200 tin tức thật', 'AG News, 4 mục']} model={['Qwen2.5-0.5B', 'và một mô hình bé tự train']} measure={['Tỉ lệ xếp đúng', 'và thời gian mỗi tin']} see="Không có ví dụ thì LLM chọn thắng. Có đủ ví dụ thì mô hình bé thắng." />
  )),
  'jev-cls-lab-result': slide(<>Không cần ví dụ nào, LLM chọn đã đúng 79%. Mô hình bé chỉ vượt lên khi có <B>đủ ví dụ</B>, khoảng 100 đến 200 cho mỗi mục.</>, <LabBars items={LAB_RESULT} best={LAB_RESULT.length - 1} full={100} digits={1} labelW={330} note="Cách viết đo trên 40 tin đầu, ở đó cách chọn đúng 77.5%. Các cách còn lại đo trên cả 200 tin" />),
};
