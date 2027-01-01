// The anchor figure of the course: one customer message, one question, and the options with a probability each.
import { Arrow, Box, DARK_INK, DEEP_BLUE, MUTED, T, TONES, type ToneName } from '../llm-ai-engineering/transformer/kit';

export const Note = ({ x = 450, y, children }: { x?: number; y: number; children: React.ReactNode }) => <T x={x} y={y} size={14} weight={500} color={MUTED}>{children}</T>;

/** A line of a message. A string is plain text, a pair is a phrase drawn in the colour of a tone. */
type Piece = string | readonly [text: string, tone: ToneName];
type Lines = ReadonlyArray<readonly Piece[]>;

export const HARD_TICKET: Lines = [['Giày giao trễ hai tuần, lại sai cỡ.'], ['Thẻ của tôi còn bị trừ hai lần 120 đô.'], ['Bên bạn tính xử lý sao?']];
export const EASY_TICKET: Lines = [['Giày chạy bộ tôi nhận bị sai cỡ.'], ['Đổi sang cỡ 10 được không?']];

/** What a customer wrote. */
export function Message({ x, y, w = 350, lines = HARD_TICKET, size = 17, t = 'Tin nhắn của khách' }: { x: number; y: number; w?: number; lines?: Lines; size?: number; t?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={46 + lines.length * 27} rx={16} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.8} />
      <T x={x + 18} y={y + 24} anchor="start" size={14} weight={500} color={MUTED}>{t}</T>
      {lines.map((line, i) => (
        <T key={i} x={x + 18} y={y + 51 + i * 27} anchor="start" size={size} weight={500}>
          {line.map((p, k) => (typeof p === 'string' ? p : <tspan key={k} fill={TONES[p[1]].text} style={{ fontWeight: 700 }}>{p[0]}</tspan>))}
        </T>
      ))}
    </g>
  );
}

/** One row per option: its name, a track, and the probability. Without `p` a row is only the name. `hot` lights rows. */
export function Options({ x, y, items, w = 150, labelW = 128, pitch = 52, hot, tones, digits = 2 }: {
  x: number; y: number; items: ReadonlyArray<readonly [string, number | undefined]>; w?: number; labelW?: number; pitch?: number; hot?: readonly number[]; tones?: readonly ToneName[]; digits?: number;
}) {
  return (
    <g>
      {items.map(([t, p], i) => {
        const yy = y + i * pitch;
        const on = hot?.includes(i);
        const c = on ? DEEP_BLUE : '#94A3B8';
        return (
          <g key={t}>
            <Box x={x} y={yy} w={labelW} h={38} rx={11} t={t} size={16} tone={tones?.[i] ?? (on ? 'blue' : 'plain')} />
            {p !== undefined && (
              <g>
                <rect x={x + labelW + 12} y={yy + 8} width={w} height={22} rx={7} fill="#F1F5F9" />
                {p > 0 && <rect x={x + labelW + 12} y={yy + 8} width={Math.max(4, w * p)} height={22} rx={7} fill={c} opacity={on ? 0.85 : 0.6} />}
                <T x={x + labelW + 22 + w} y={yy + 26} anchor="start" size={18} weight={on ? 800 : 600} color={on ? DEEP_BLUE : DARK_INK}>{p.toFixed(digits)}</T>
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
}

export const TEAMS = ['Đổi trả', 'Giao hàng', 'Thanh toán'] as const;
const NO_ANSWER = TEAMS.map((t) => [t, undefined] as const);

/** The whole anchor, 900 by 206. `model` names the box between the two sides, `sub` is its second line. */
export function Anchor({ y = 6, lines, answers = NO_ANSWER, hot, tones, model, sub }: {
  y?: number; lines?: Lines; answers?: ReadonlyArray<readonly [string, number | undefined]>; hot?: readonly number[]; tones?: readonly ToneName[]; model?: string; sub?: string;
}) {
  return (
    <g>
      <Message x={6} y={y} lines={lines} />
      <Box x={6} y={y + 146} w={350} h={46} t="Tin này thuộc phòng nào?" size={17} />
      <Arrow pts={[[368, y + 98], [model ? 412 : 524, y + 98]]} />
      {model && <Box x={418} y={y + 66} w={76} h={64} t={model} sub={sub} tone="gray" size={sub ? 18 : 20} />}
      {model && <Arrow pts={[[500, y + 98], [540, y + 98]]} />}
      <Options x={550} y={y + 26} items={answers} hot={hot} tones={tones} />
    </g>
  );
}
