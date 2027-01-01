// Controls for the one interactive page of each Jev lesson. The figure above them redraws from `value`.
import { useId } from 'react';
import { cx } from '../../theme';

/** One labelled slider. `show` is the value as the reader should see it. */
export function Slider({ label, value, min, max, step, onChange, show }: {
  label: string; value: number; min: number; max: number; step: number; onChange: (value: number) => void; show: string;
}) {
  const id = useId();
  return (
    <div className="mx-auto mt-4 flex w-full max-w-xl items-center gap-4">
      <label htmlFor={id} className="shrink-0 text-[16px] font-medium text-[#172A43]">{label}</label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="h-2 w-full cursor-pointer accent-[#205089]" />
      <span className="w-14 shrink-0 text-right text-[18px] font-bold tabular-nums text-[#205089]">{show}</span>
    </div>
  );
}

/** A row of buttons, one of them on. */
export function Pick({ label, options, value, onChange }: { label: string; options: readonly string[]; value: number; onChange: (index: number) => void }) {
  return (
    <fieldset className="mx-auto mt-4 flex flex-wrap justify-center gap-2 border-0 p-0">
      <legend className="sr-only">{label}</legend>
      {options.map((t, i) => (
        <button
          key={t}
          type="button"
          aria-pressed={i === value}
          onClick={() => onChange(i)}
          className={cx('cursor-pointer rounded-xl border px-4 py-2 text-[15.5px] font-medium transition-colors', i === value ? 'border-[#205089] bg-[#205089] text-white' : 'border-[#CBD5E1] bg-white text-[#172A43] hover:bg-[#F1F5F9]')}
        >
          {t}
        </button>
      ))}
    </fieldset>
  );
}
