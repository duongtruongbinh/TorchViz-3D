// First and last figure of a Jev Code Lab.
import { Arrow, Bars, Box, DEEP_BLUE, Fig, MUTED, T } from '../llm-ai-engineering/transformer/kit';

type Part = readonly [text: string, detail: string];

/** What goes in, what runs, what is measured, and the one thing the reader will see at the end. */
export function LabStart({ data, model, measure, see }: { data: Part; model: Part; measure: Part; see: string }) {
  const parts = [['Dữ liệu', data], ['Mô hình', model], ['Đo', measure]] as const;
  return (
    <Fig h={214} label={`${parts.map(([t, [a, b]]) => `${t}: ${a}, ${b}`).join('. ')}. Sẽ thấy: ${see}`}>
      {parts.map(([t, [text, detail]], i) => (
        <g key={t}>
          <T x={6 + i * 306 + 138} y={18} size={15} weight={500} color={MUTED}>{t}</T>
          <Box x={6 + i * 306} y={30} w={276} h={80} t={text} sub={detail} size={17} tone={i === 1 ? 'gray' : 'plain'} />
          {i < 2 && <Arrow pts={[[286 + i * 306, 70], [308 + i * 306, 70]]} />}
        </g>
      ))}
      <rect x={6} y={138} width={888} height={64} rx={14} fill="#EAF1FB" />
      <T x={30} y={176} anchor="start" size={15} weight={500} color={MUTED}>Sẽ thấy</T>
      <T x={110} y={176} anchor="start" size={18} weight={600} color={DEEP_BLUE}>{see}</T>
    </Fig>
  );
}

/** Results of a lab as bars, best one lit, with one grey line that says what was measured. */
const num = (v: number, digits: number) => v.toFixed(digits).replace(/\B(?=(\d{3})+$)/g, '\u00a0');

export function LabBars({ items, best, full, unit = '%', digits = 0, note, labelW = 250 }: {
  items: ReadonlyArray<readonly [string, number]>; best: number; full: number; unit?: string; digits?: number; note: string; labelW?: number;
}) {
  const h = items.length * 54;
  return (
    <Fig h={h + 40} label={`${items.map(([t, v]) => `${t}: ${num(v, digits)}${unit}`).join('. ')}. ${note}`}>
      <Bars x={20} y={6} labelW={labelW} w={760 - labelW} h={38} gap={16} full={full} best={best} fmt={(v) => `${num(v, digits)}${unit}`} items={items} />
      <T x={450} y={h + 28} size={14} weight={500} color={MUTED}>{note}</T>
    </Fig>
  );
}
