// The map of the course: GPT-2 small with three of the sixteen tokens ("Then Oliver Window … Today Oliver"), each on its own residual stream.
// Every lesson shows this map and lights up only the part it is about.
import { Arrow, Box, DARK_INK, DEEP_BLUE, Fig, MUTED, T, TONES } from '../deep-learning/transformer/kit';

type GptPart = 'embedding' | 'stream' | 'attention' | 'mlp' | 'unembedding';

const FADED = 0.22;
/** Token read, height of its stream, token GPT-2 predicts next at that place. */
const TOKENS = [['Oliver', 92, 'was'], ['Window', 152, 'went'], ['Oliver', 212, 'Window']] as const;
const LAYERS = [[206, 'Lớp 0'], [482, 'Lớp 11']] as const;

/** `on` empty means everything is lit. `end` renames the last step for a lesson that has not introduced unembedding yet. */
export function GptMap({ on, end = 'Unembedding' }: { on?: readonly GptPart[]; end?: string }) {
  const lit = (p: GptPart) => !on || on.includes(p);
  const op = (p: GptPart) => (lit(p) ? 1 : FADED);
  const stream = !!on && lit('stream') && on.length === 1;
  const column = (part: GptPart, x: number, w: number, t: string, tone: 'pink' | 'green' | 'violet') => (
    <g opacity={op(part)}>
      <rect x={x} y={64} width={w} height={176} rx={13} fill={TONES[tone].fill} stroke={TONES[tone].stroke} strokeWidth={1.8} />
      <T x={x + w / 2} y={54} size={14} weight={800} color={TONES[tone].text}>{t}</T>
    </g>
  );
  return (
    <Fig h={276} label="GPT-2 small. Mỗi token đi qua Embedding rồi theo residual stream của riêng nó qua 12 lớp, mỗi lớp gồm Attention và MLP, cuối cùng qua Unembedding để đoán token kế tiếp">
      {column('embedding', 104, 84, 'Embedding', 'pink')}
      {LAYERS.map(([x, name]) => (
        <g key={name}>
          <rect x={x} y={6} width={208} height={244} rx={16} fill="none" stroke="#CBD5E1" strokeWidth={1.8} strokeDasharray="6 5" />
          <T x={x + 104} y={27} size={15} weight={800} color={MUTED}>{name}</T>
          {column('attention', x + 12, 84, 'Attention', 'green')}
          <g opacity={op('mlp')}>
            <T x={x + 154} y={54} size={14} weight={800} color={TONES.orange.text}>MLP</T>
            {TOKENS.map(([, y]) => <rect key={y} x={x + 112} y={y - 24} width={84} height={48} rx={11} fill={TONES.orange.fill} stroke={TONES.orange.stroke} strokeWidth={1.8} />)}
          </g>
        </g>
      ))}
      {column('unembedding', 706, 96, end, 'violet')}
      {TOKENS.map(([t, y, next]) => (
        <g key={y}>
          <Box x={4} y={y - 18} w={76} h={36} t={t} />
          <Box x={822} y={y - 18} w={74} h={36} t={next} size={14} />
          <Arrow pts={[[83, y], [820, y]]} color={stream ? DEEP_BLUE : '#94A3B8'} width={stream ? 6 : 3.4} op={op('stream')} />
        </g>
      ))}
      <T x={448} y={122} size={24} weight={800} color={MUTED}>…</T>
      <T x={448} y={269} size={15} weight={stream ? 800 : 600} color={stream ? DEEP_BLUE : DARK_INK} op={op('stream')}>residual stream</T>
    </Fig>
  );
}
