// The anchor of the course: GPT-2 small seen along its residual stream.
// Every lesson shows this map and lights up only the part it is about.
import { Arrow, Box, DARK_INK, DEEP_BLUE, Fig, MUTED, Plus, T, TONES } from '../deep-learning/transformer/kit';

type GptPart = 'embedding' | 'stream' | 'attention' | 'mlp' | 'unembedding';

const FADED = 0.22;
const Y = 176;
const LAYERS = [[232, 'Lớp 0'], [478, 'Lớp 11']] as const;

/** `on` empty means everything is lit. */
export function GptMap({ on }: { on?: readonly GptPart[] }) {
  const lit = (p: GptPart) => !on || on.includes(p);
  const op = (p: GptPart) => (lit(p) ? 1 : FADED);
  const strong = (p: GptPart) => !!on && lit(p);
  return (
    <Fig h={224} label="GPT-2 small. Token đi qua Embedding, vào residual stream, qua 12 lớp gồm attention và MLP, rồi qua Unembedding để ra từ kế tiếp">
      <Box x={4} y={Y - 20} w={76} h={40} t="Oliver" tone="plain" />
      <Arrow pts={[[82, Y], [102, Y]]} width={2} />
      <Box x={104} y={Y - 24} w={104} h={48} t="Embedding" tone="pink" size={14.5} op={op('embedding')} strong={strong('embedding')} />
      <Arrow pts={[[210, Y], [688, Y]]} color={strong('stream') ? DEEP_BLUE : '#94A3B8'} width={strong('stream') ? 9 : 6} op={op('stream')} />
      <Box x={690} y={Y - 24} w={118} h={48} t="Unembedding" tone="violet" size={14.5} op={op('unembedding')} strong={strong('unembedding')} />
      <Arrow pts={[[810, Y], [824, Y]]} width={2} />
      <Box x={825} y={Y - 20} w={73} h={40} t="Window" tone="plain" size={13.5} />
      {LAYERS.map(([x, name]) => (
        <g key={name}>
          <rect x={x} y={4} width={204} height={138} rx="16" fill="none" stroke="#CBD5E1" strokeWidth="1.8" strokeDasharray="6 5" />
          <T x={x + 102} y={27} size={15} weight={800} color={MUTED}>{name}</T>
          {([['attention', 'Attention', 'green', x + 8, '12 head'], ['mlp', 'MLP', 'orange', x + 108, undefined]] as const).map(([part, t, tone, bx, sub]) => (
            <g key={part} opacity={op(part)}>
              <Box x={bx} y={40} w={90} h={52} t={t} sub={sub} tone={tone} size={14.5} strong={strong(part)} />
              <Arrow pts={[[bx + 20, Y - 5], [bx + 20, 96]]} width={2} />
              <Arrow pts={[[bx + 70, 94], [bx + 70, Y - 13]]} color={TONES[tone].stroke} width={2.6} />
              <Plus x={bx + 70} y={Y} />
            </g>
          ))}
        </g>
      ))}
      <T x={457} y={76} size={24} weight={800} color={MUTED}>…</T>
      <T x={457} y={214} size={15} weight={strong('stream') ? 800 : 600} color={strong('stream') ? DEEP_BLUE : DARK_INK} op={op('stream')}>residual stream</T>
    </Fig>
  );
}
