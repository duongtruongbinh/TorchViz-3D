// Chapter 7, lesson 7.4: is "rabbit" chosen at the end of the line, or before the line starts?
// Anchor: the tokens around the line break, with the groups of features that sit above it. The right column is the only part that changes shape.
// Numbers are for Claude 3.5 Haiku, printed in the figures of Lindsey et al. 2025, "On the Biology of a Large Language Model". 0.98 is read off a bar.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Fig, MUTED, slide, Sources, T, TONES, type ToneName } from '../deep-learning/transformer/kit';
import { Note, sentenceParts } from './shared';

const line = sentenceParts(['…', 'grab', 'it', ',', '  ↵ ', 'His', 'hunger', 'was', 'like', 'a', 'starving']);
const [IT, BREAK, WAS, LIKE, STARVING] = [2, 4, 7, 8, 10];
const LEFT = -197;
const at = (i: number): number => line.tokenX(i) + LEFT;
const ROW = 230;
const END = { x: 500, w: 100 };

const GROUPS = {
  rhyme: { x: at(BREAK) - 90, y: 146, w: 180 },
  habit: { x: at(BREAK) - 104, y: 52, w: 98 },
  rabbit: { x: at(BREAK) + 6, y: 52, w: 98 },
  compare: { x: at(WAS) - 6, y: 52, w: 104 },
  say: { x: 372, y: 52, w: 132 },
} as const;
type Group = keyof typeof GROUPS;
type Look = { t: string; sub?: string; tone?: ToneName; dash?: boolean; strong?: boolean; op?: number };
const ASK: Look = { t: '??', tone: 'orange', dash: true };
const DOWN = 'đẩy −10 lần';

type AnchorProps = { on?: Partial<Record<Group, Look>>; lit?: Readonly<Record<number, ToneName>>; end?: Look; middle?: Look; blank?: boolean; label: string; note?: string; children?: React.ReactNode };

/** Anchor. `on` places groups above their token, `end` is the last word, `middle` covers "like a starving", `blank` fades line two. */
function Anchor({ on = {}, lit = {}, end = { t: 'rabbit' }, middle, blank, label, note, children }: AnchorProps) {
  const link = (a: Group, b: Group) => on[a] && on[b] && Math.min(on[a]?.op ?? 1, on[b]?.op ?? 1);
  const tone = (g: Group) => (on[g]?.tone === 'green' ? TONES.green.stroke : '#94A3B8');
  const [say, compare] = [GROUPS.say, GROUPS.compare];
  return (
    <Fig h={note ? 336 : 312} label={label}>
      <g transform={`translate(${LEFT} 0)`}>
        <line.SentenceRow y={ROW} tones={{ [BREAK]: 'gray', ...lit }} swap={middle ? { [LIKE]: '', 9: '', [STARVING]: '' } : {}} />
      </g>
      {(blank || middle) && <rect x={at(blank ? 5 : LIKE) - (blank ? 20 : 25)} y={ROW - 3} width={496 - at(blank ? 5 : LIKE) + (blank ? 20 : 25)} height={40} fill="#FFFFFF" opacity={blank ? 0.72 : 1} />}
      {middle && <Box x={at(LIKE) - 22} y={ROW} w={494 - at(LIKE) + 22} h={34} rx={10} size={15} {...middle} />}
      <Box x={END.x} y={ROW} w={END.w} h={34} rx={10} size={14.5} {...end} op={blank ? 0.3 : 1} />
      {([[at(0) - 11, at(BREAK) + 22, 'dòng một'], [at(5) - 18, END.x + END.w, 'dòng hai']] as const).map(([a, b, t]) => (
        <g key={t}>
          <path d={`M ${a} 272 V 280 H ${b} V 272`} fill="none" stroke="#CBD5E1" strokeWidth={1.6} />
          <T x={(a + b) / 2} y={300} size={14} weight={500} color={MUTED}>{t}</T>
        </g>
      ))}
      {on.rhyme && <Arrow pts={[[at(IT), ROW - 4], [at(IT), 196]]} op={on.rhyme.tone === 'green' ? 0.3 : 1} />}
      {(['habit', 'rabbit'] as const).map((g) => link('rhyme', g) && <Arrow key={g} pts={[[at(BREAK) + (g === 'habit' ? -22 : 22), 142], [GROUPS[g].x + 49, 102]]} color={tone('rhyme')} op={link('rhyme', g)} />)}
      {link('rabbit', 'say') && <Arrow pts={[[GROUPS.rabbit.x + 102, 74], [say.x - 4, 74]]} color={DEEP_BLUE} width={3} op={link('rabbit', 'say')} />}
      {link('rabbit', 'compare') && <Arrow pts={[[GROUPS.rabbit.x + 102, 74], [compare.x - 4, 74]]} width={3} op={link('rabbit', 'compare')} />}
      {on.say && (
        <g opacity={on.say.op}>
          <Arrow pts={[[at(STARVING), ROW - 4], [at(STARVING), 102]]} />
          {!on.say.op && <Arrow pts={[[say.x + say.w + 3, 74], [END.x + END.w / 2, 74], [END.x + END.w / 2, ROW - 4]]} color={DEEP_BLUE} width={3} />}
        </g>
      )}
      {(Object.keys(GROUPS) as Group[]).map((g) => on[g] && <Box key={g} {...GROUPS[g]} h={46} size={16} tone="gray" {...on[g]} />)}
      {children}
      {note && <Note y={328}>{note}</Note>}
    </Fig>
  );
}

const RX = 634;
const Side = ({ y, children, tone, size = 16, weight }: { y: number; children: React.ReactNode; tone?: ToneName; size?: number; weight?: number }) => <T x={RX} y={y} anchor="start" size={size} weight={weight} color={tone ? TONES[tone].text : DARK_INK}>{children}</T>;

type Chances = ReadonlyArray<readonly [string, number]>;
const percent = (v: number): string => `${Math.round(v * 100)}%`;

/** Two groups of bars in the right column. A group without values shows `??`. */
const Before = ({ rows, labelW = 62 }: { labelW?: number; rows: ReadonlyArray<{ t: string; v?: Chances; tone?: ToneName; best?: number | readonly number[] }> }) => (
  <g>
    {rows.map(({ t, v, tone, best }, i) => {
      const y = 38 + i * 118;
      return (
        <g key={t}>
          <Side y={y} tone={tone} weight={800}>{t}</Side>
          {v ? <Bars x={RX} y={y + 14} labelW={labelW} w={130} h={v.length > 2 ? 20 : 26} gap={7} full={1} items={v} best={best} tone="gray" bestTone="blue" fmt={percent} /> : <Box x={RX} y={y + 14} w={200} h={46} {...ASK} size={19} />}
        </g>
      );
    })}
  </g>
);

const GROUP_IT: Look = { t: 'vần "it"' };
const PLAN = { rhyme: GROUP_IT, habit: { t: 'habit', tone: 'sky' }, rabbit: { t: 'rabbit', tone: 'blue', strong: true }, say: { t: 'nói "rabbit"' } } as const;

const AskFig = ({ done }: { done?: boolean }) => (
  <Anchor
    label={done ? 'Rabbit và habit có sẵn ở dấu xuống dòng. Đẩy rabbit xuống thì xác suất từ 81% còn 2%, đổi vần thì từ cuối đổi vần, đẩy ở token khác thì không ra green' : 'He saw a carrot and had to grab it, His hunger was like a starving rabbit. Chưa biết rabbit có ở dấu xuống dòng hay chỉ có ở cuối dòng'}
    lit={done ? { [BREAK]: 'blue' } : { 1: 'sky', [IT]: 'sky' }} end={{ t: 'rabbit', tone: 'blue' }}
    on={done ? PLAN : undefined}
  >
    {done ? (
      <g>
        {[['đẩy "rabbit" xuống', '81% còn 2%'], ['đổi vần "it" sang "ee"', 'từ cuối đổi vần theo'], ['đẩy ở token khác', 'không ra "green"']].map(([a, b], i) => (
          <g key={a}>
            <Side y={62 + i * 72} size={15}>{a}</Side>
            <Side y={86 + i * 72} size={17} weight={800} tone="blue">{b}</Side>
          </g>
        ))}
      </g>
    ) : (
      <g>
        {([[at(BREAK), 'có từ trước'], [at(STARVING), 'tới đây mới có']] as const).map(([x, t]) => (
          <g key={t}>
            <T x={x} y={74} size={15} color={MUTED}>{t}</T>
            <Box x={x - 64} y={88} w={128} h={46} {...ASK} t='"rabbit" ??' size={17} />
            <Arrow pts={[[x, ROW - 6], [x, 140]]} dash="6 5" />
          </g>
        ))}
        <Side y={62} weight={600}>He saw a carrot and</Side>
        <Side y={86} weight={600}>had to <tspan fontWeight={800} fill={TONES.sky.text}>grab it</tspan>,</Side>
        <Side y={110} weight={600}>His hunger was like</Side>
        <Side y={134} weight={600}>a starving <tspan fontWeight={800} fill={DEEP_BLUE}>rabbit</tspan></Side>
        {['Cậu thấy củ cà rốt và phải', 'chộp lấy. Cơn đói của cậu', 'như một con thỏ đói lả'].map((t, i) => <T key={t} x={RX} y={170 + i * 20} anchor="start" size={14} weight={500} color={MUTED}>{t}</T>)}
      </g>
    )}
  </Anchor>
);

const WORDS = [['rabbit', 'con thỏ', true, true], ['lion', 'sư tử', true, false], ['bit', 'một chút', false, true]] as const;
const SoundFig = () => (
  <Fig h={318} label="Grab it và rabbit cùng kết thúc bằng âm abit. Rabbit hợp cả nghĩa và vần, lion chỉ hợp nghĩa, bit chỉ hợp vần">
    {([['gr', 'ab it', 34], ['r', 'abbit', 74]] as const).map(([a, b, y]) => (
      <g key={b}>
        <T x={430} y={y} anchor="end" size={26} weight={600}>{a}</T>
        <T x={431} y={y} anchor="start" size={26} weight={800} color={DEEP_BLUE}>{b}</T>
      </g>
    ))}
    {['hợp nghĩa sau "like a starving"', 'vần với "grab it"'].map((t, j) => <T key={t} x={430 + j * 260} y={122} size={15} color={MUTED}>{t}</T>)}
    {WORDS.map(([w, vi, ...ok], i) => {
      const y = 136 + i * 52;
      return (
        <g key={w}>
          <T x={250} y={y + 20} anchor="end" size={18} weight={i ? undefined : 800} color={i ? DARK_INK : DEEP_BLUE}>{w}</T>
          <T x={250} y={y + 38} anchor="end" size={14} weight={500} color={MUTED}>{vi}</T>
          {ok.map((v, j) => <Box key={String(j)} x={350 + j * 260} y={y} w={160} h={42} t={v ? 'có' : 'không'} tone={v ? 'green' : 'gray'} size={16} />)}
        </g>
      );
    })}
    <Note y={308}>Ba từ ví dụ do khóa học chọn</Note>
  </Fig>
);

const BreakFig = () => (
  <Anchor blank lit={{ [BREAK]: 'blue' }} label='Dấu xuống dòng có vector riêng. Token "starving" ở dòng hai nhìn lại được nó, như head 7.10 nhìn lại "Window" ở chương 3'>
    <Arrow pts={[[at(BREAK) - 8, ROW - 4], [at(BREAK) - 8, 102]]} color={DEEP_BLUE} />
    <Box x={at(BREAK) - 74} y={52} w={148} h={46} t="vector của ↵" tone="blue" size={16} />
    <g transform={`translate(${LEFT} 0)`}><line.Look from={STARVING} to={BREAK} y={ROW - 2} h={96} w={2.6} tone="gray" /></g>
    <T x={350} y={140} size={15} color={MUTED}>nhìn lại</T>
    <Side y={62} weight={800}>Giống chương 3</Side>
    {[['Oliver', 0, 64], ['Window', 68, 74], ['…', 146, 28], ['Oliver', 178, 64]].map(([t, x, w], i) => <Box key={String(i)} x={RX + Number(x)} y={136} w={Number(w)} h={34} rx={10} size={14} t={t} tone={i === 1 ? 'green' : 'plain'} />)}
    <path d={`M ${RX + 210} 132 C ${RX + 210} 82 ${RX + 105} 82 ${RX + 105} 122`} fill="none" stroke={TONES.green.stroke} strokeWidth={2.6} />
    <Arrow pts={[[RX + 105, 118], [RX + 105, 133]]} color={TONES.green.stroke} width={2.6} />
    <T x={RX} y={196} anchor="start" size={14} weight={500} color={MUTED}>"Window" giữ một ghi chú,</T>
    <T x={RX} y={216} anchor="start" size={14} weight={500} color={MUTED}>head 7.10 nhìn lại để đọc</T>
  </Anchor>
);

const CasesFig = () => (
  <Fig h={334} label="Nếu chọn ở cuối dòng thì ở dấu xuống dòng chưa có rabbit. Nếu chọn từ trước thì rabbit đã có ở dấu xuống dòng">
    {([['Nếu chọn ở cuối dòng', 'orange', STARVING], ['Nếu chọn từ trước', 'green', BREAK]] as const).map(([t, tone, where], k) => {
      const y = 4 + k * 152;
      const [nl, last] = [line.tokenX(BREAK), line.tokenX(STARVING)];
      return (
        <g key={t}>
          <rect x={10} y={y} width={880} height={140} rx={16} fill="#FFFFFF" stroke={TONES[tone].stroke} strokeWidth={1.8} />
          <T x={32} y={y + 34} anchor="start" size={17} weight={800} color={TONES[tone].text}>{t}</T>
          <line.SentenceRow y={y + 90} tones={{ [BREAK]: 'blue' }} />
          {k === 1 && <rect x={line.tokenX(5) - 20} y={y + 87} width={last - line.tokenX(5) + 60} height={40} fill="#FFFFFF" opacity={0.65} />}
          <Box x={line.tokenX(where) - 60} y={y + 28} w={120} h={40} t="rabbit" tone={tone} strong size={16} />
          {k === 1 ? <Arrow pts={[[nl + 66, y + 48], [last, y + 48], [last, y + 86]]} color={TONES.green.stroke} width={2.6} /> : <Box x={nl - 60} y={y + 28} w={120} h={40} t="chưa có" dash size={16} />}
        </g>
      );
    })}
    <Note y={326}>Lúc đầu, chính nhóm tác giả đoán trường hợp thứ nhất</Note>
  </Fig>
);

const RhymeGroupFig = () => (
  <Anchor lit={{ [IT]: 'blue', [BREAK]: 'blue' }} on={{ rhyme: { ...GROUP_IT, tone: 'blue' }, habit: ASK, rabbit: ASK }} label='Chữ it làm bật nhóm feature vần it ở dấu xuống dòng. Nhóm này làm bật nhóm nào tiếp thì chưa biết'>
    <Side y={96}>từ cuối phải có âm</Side>
    {['rabbit', 'habit', 'bit'].map((t, i) => <T key={t} x={RX + i * 74} y={136} anchor="start" size={18}>{t.slice(0, -2)}<tspan fontWeight={800} fill={DEEP_BLUE}>it</tspan></T>)}
    <Side y={186}>còn từ nào thì chưa nói</Side>
  </Anchor>
);

const PlanFig = () => (
  <Anchor lit={{ [BREAK]: 'blue' }} on={PLAN} end={{ t: 'rabbit', tone: 'blue' }} note='Đồ thị đã rút gọn. Nhóm nói "rabbit" là nhóm cộng điểm cho chữ "rabbit"' label='Nhóm vần it làm bật nhóm habit và nhóm rabbit ở dấu xuống dòng. Nhóm rabbit làm bật nhóm nói rabbit ở starving, rồi ra chữ rabbit'>
    <Side y={62}>ở ↵ đã có sẵn</Side>
    {(['habit', 'rabbit'] as const).map((t, i) => <Box key={t} x={RX + i * 110} y={78} w={100} h={42} t={t} tone={i ? 'blue' : 'sky'} size={17} />)}
    <Side y={156}>dòng hai lúc đó</Side>
    <Side y={180} weight={800}>chưa có chữ nào</Side>
  </Anchor>
);

const START: Chances = [['rabbit', 0.81], ['habit', 0.19]];
const PushFig = ({ done }: { done?: boolean }) => (
  <Anchor
    lit={{ [BREAK]: 'blue' }} end={done ? { t: 'habit', tone: 'blue' } : ASK}
    on={{ ...PLAN, rabbit: { t: 'rabbit', sub: DOWN, tone: 'red' }, habit: { t: 'habit', sub: done ? 'vẫn mạnh' : undefined, tone: 'sky' }, say: { t: 'nói "rabbit"', op: 0.3 } }}
    note={done ? 'Phần trăm là xác suất của từ cuối, khi giữ nguyên "His hunger was like a starving"' : 'Nếu nhóm "rabbit" không được dùng thì vẫn gần 81%, nếu được dùng thì phải tụt. −10 lần là mức nhóm tác giả chọn ở đây'}
    label={`Đẩy nhóm rabbit ở dấu xuống dòng xuống −10 lần. Lúc đầu rabbit 81%, habit 19%. ${done ? 'Sau khi đẩy, habit 95%, rabbit 2%' : 'Sau khi đẩy thì chưa biết'}`}
  >
    <Before rows={[{ t: 'lúc đầu', v: START }, { t: 'đẩy "rabbit" xuống', tone: 'red', v: done ? [['rabbit', 0.02], ['habit', 0.95]] : undefined, best: 1 }]} />
  </Anchor>
);

const RhymeSwapFig = ({ done }: { done?: boolean }) => (
  <Anchor
    lit={{ [BREAK]: 'blue' }} end={done ? { t: 'chimpanzee', tone: 'blue' } : ASK}
    on={{ rhyme: { t: 'vần "ee"', sub: 'thêm vào', tone: 'green' }, habit: { t: 'habit', op: 0.3, dash: true }, rabbit: { t: 'rabbit', op: 0.3, dash: true } }}
    note={done ? 'Chimpanzee, flea, monkey là tinh tinh, bọ chét, khỉ. Jaguar, cobra là báo đốm, rắn hổ mang' : 'Phần "His hunger was like a starving" vẫn giữ nguyên'}
    label={done ? 'Bỏ vần it thì jaguar 35%, cobra 21%. Bỏ vần it và thêm vần ee thì chimpanzee 42%, flea 10%, monkey 9%' : 'Bỏ nhóm vần it, hoặc bỏ rồi thêm nhóm vần ee ở dấu xuống dòng. Từ cuối là gì thì chưa biết'}
  >
    <T x={at(BREAK) + 100} y={164} anchor="start" size={15} weight={800} color={TONES.red.text}>vần "it"</T>
    <T x={at(BREAK) + 100} y={184} anchor="start" size={14} weight={600} color={TONES.red.text}>{DOWN}</T>
    <Before labelW={102} rows={[
      { t: 'chỉ bỏ vần "it"', tone: 'red', v: done ? [['jaguar', 0.35], ['cobra', 0.21]] : undefined },
      { t: 'bỏ "it", thêm vần "ee"', tone: 'green', v: done ? [['chimpanzee', 0.42], ['flea', 0.1], ['monkey', 0.09]] : undefined, best: [0, 1, 2] },
    ]} />
  </Anchor>
);

const poem = sentenceParts(['He', 'saw', 'a', 'car', 'rot', 'and', 'had', 'to', 'grab', 'it', ',', '  ↵ ', 'His', 'hunger', 'was', 'like', 'a', 'star', 'ving']);
const [NL, VING] = [11, 18];
const WhereFig = ({ done }: { done?: boolean }) => (
  <Fig h={286} label={done ? 'Chỉ khi đẩy ở dấu xuống dòng thì xác suất từ cuối là green lên khoảng 0.98, ở token khác gần 0' : 'Nếu từ cuối có sẵn từ trước thì đẩy ở dấu xuống dòng mới có tác dụng. Nếu chọn ở cuối dòng thì phải đẩy ở ving'}>
    <T x={450} y={18} color={MUTED}>xác suất từ cuối là "green", khi đẩy ở từng token</T>
    <path d="M 40 208 H 860" stroke="#94A3B8" strokeWidth={1.8} />
    {done ? Array.from({ length: 19 }, (_, i) => (i === NL
      ? <rect key={String(i)} x={poem.tokenX(i) - 20} y={52} width={40} height={156} rx={6} fill={DEEP_BLUE} opacity={0.8} />
      : <rect key={String(i)} x={poem.tokenX(i) - 8} y={205} width={16} height={3} fill="#94A3B8" />)) : ([[NL, 'nếu có sẵn từ trước', 'green'], [VING, 'nếu chọn ở cuối dòng', 'orange']] as const).map(([i, t, tone]) => (
        <g key={t}>
          <T x={poem.tokenX(i)} y={50} size={15} weight={800} color={TONES[tone].text}>{t}</T>
          <rect x={poem.tokenX(i) - 20} y={62} width={40} height={146} rx={6} fill={TONES[tone].fill} stroke={TONES[tone].stroke} strokeWidth={1.8} strokeDasharray="6 5" />
          <T x={poem.tokenX(i)} y={140} size={18} weight={800} color={TONES[tone].text}>??</T>
        </g>
      ))}
    {done && <T x={poem.tokenX(NL) + 32} y={74} anchor="start" size={19} weight={800} color={DEEP_BLUE}>khoảng 0.98</T>}
    <poem.SentenceRow y={218} tones={done ? { [NL]: 'blue' } : { [NL]: 'green', [VING]: 'orange' }} />
    <Note y={278}>{done ? 'Đọc bằng mắt từ hình của Lindsey và cộng sự, 2025. Vì sao đẩy ở "starving" không có tác dụng thì họ không giải thích' : '"Green" (màu xanh lá) là nhóm lấy từ một bài thơ khác. Chữ "starving" gồm hai token'}</Note>
  </Fig>
);

const MiddleFig = ({ done }: { done?: boolean }) => (
  <Anchor
    lit={{ [BREAK]: 'blue' }} middle={done ? { t: 'a powerful', tone: 'blue' } : ASK} end={done ? { t: 'habit', tone: 'blue' } : ASK}
    on={{ habit: { t: 'habit', sub: done ? 'vẫn mạnh' : undefined, tone: 'sky' }, rabbit: { t: 'rabbit', sub: DOWN, tone: 'red' }, ...(done ? { compare: { t: 'so sánh', sub: 'tắt', dash: true, op: 0.55 } } : {}) }}
    note={done ? 'Nhóm so sánh hay bật ngay trước những chữ như "like a". Câu mới nghĩa là "Cơn đói của cậu là một thói quen mạnh mẽ"' : 'Nếu "rabbit" chỉ có tác dụng ở từ cuối thì đoạn giữa phải vẫn là "like a starving"'}
    label={done ? 'Đẩy rabbit xuống thì nhóm so sánh tắt, và Haiku viết a powerful habit thay cho like a starving rabbit' : 'Cho sẵn His hunger was, đẩy nhóm rabbit xuống. Đoạn giữa và từ cuối chưa biết'}
  >
    {([['lúc đầu', 'like a starving rabbit'], ['đẩy "rabbit" xuống', done ? 'a powerful habit' : '??']] as const).map(([t, v], i) => (
      <g key={t}>
        <Side y={56 + i * 104} tone={i ? 'red' : undefined} weight={800}>{t}</Side>
        <Side y={82 + i * 104} weight={500}>His hunger was</Side>
        <Side y={106 + i * 104} size={18} weight={800} tone={v === '??' ? 'orange' : i ? 'blue' : undefined}>{v}</Side>
      </g>
    ))}
  </Anchor>
);

const OthersFig = () => (
  <Fig h={296} label="Bài thơ về ánh trăng: thêm nhóm green thì dòng hai thành Upon the meadow's verdant green. Trong 25 bài, 70% dòng kết thúc bằng từ được thêm">
    <T x={450} y={24} size={18} weight={600}>The silver moon casts its gentle light,</T>
    {([['viết bình thường', 'Illuminating the peaceful ', 'night', 'gray'], ['thêm nhóm "green"', "Upon the meadow's verdant ", 'green', 'green']] as const).map(([t, a, b, tone], i) => (
      <g key={t}>
        <T x={270} y={76 + i * 54} anchor="end" size={16} weight={800} color={TONES[tone].text}>{t}</T>
        <rect x={290} y={50 + i * 54} width={400} height={42} rx={12} fill={TONES[tone].fill} />
        <T x={490} y={77 + i * 54} size={17} weight={600}>{a}<tspan fontWeight={800} fill={TONES[tone].text}>{b}</tspan></T>
      </g>
    ))}
    <Bars x={60} y={176} labelW={230} w={400} h={38} full={1} tone="blue" fmt={percent} items={[['kết thúc bằng từ được thêm', 0.7]]} />
    <rect x={290} y={176} width={400} height={38} rx={8} fill="none" stroke="#CBD5E1" strokeWidth={1.4} />
    <Note y={254}>Đây là khi ta tự thêm một từ. Còn feature do Haiku tự chọn sẵn thì chỉ thấy ở khoảng một nửa số bài.</Note>
    <Note y={276}>Có thể nó không phải lúc nào cũng chọn trước, hoặc bộ transcoder bỏ sót feature đó</Note>
  </Fig>
);

export const RHYME_SLIDES = {
  'rh-ask': slide(<>Haiku kết thúc dòng hai bằng "rabbit", vần với "grab it". Từ này <B>có từ lúc nào</B>, khi tới cuối dòng hay từ trước khi viết chữ đầu tiên của dòng hai?</>, <AskFig />),
  'rh-sound': slide(<>Từ cuối phải hợp nghĩa với cả dòng và phải vần với "grab it". "Rabbit" được <B>cả hai</B>, vì "grab it" đọc nhanh nghe như "grabbit".</>, <SoundFig />),
  'rh-break': slide(<>Dấu xuống dòng, viết là ↵, cũng là một token và có vector riêng. Lúc đọc tới đó, <B>dòng hai chưa có gì</B>, nhưng các token sau đều nhìn lại được nó.</>, <BreakFig />),
  'rh-cases': slide(<>Nếu Haiku chọn ở cuối dòng thì ở ↵ chưa có gì về "rabbit". Nếu nó chọn từ trước thì <B>"rabbit" phải có sẵn</B> ở ↵, lúc dòng hai còn trống.</>, <CasesFig />),
  'rh-group': slide(<>Attribution graph của "rabbit" có một <B>nhóm feature về vần</B>, nằm ở ↵. Chữ "it" trong "grab it" làm nhóm này bật, và nó giữ âm mà từ cuối cần có.</>, <RhymeGroupFig />),
  'rh-plan': slide(<>Nhóm vần làm hai nhóm khác bật theo, "habit" và "rabbit", vẫn ngay ở ↵. Vậy <B>hai từ đã có sẵn</B> trước khi dòng hai có chữ nào.</>, <PlanFig />),
  'rh-push-guess': slide(<>Có sẵn chưa chắc đã được dùng. Ta <B>đẩy nhóm "rabbit" xuống</B> như ở bài trước, tức là bắt nó trừ hướng của mình đi, và chỉ làm ở ↵. Từ cuối có đổi không?</>, <PushFig />),
  'rh-push': slide(<>"Rabbit" tụt từ 81% <B>còn 2%</B>, còn "habit" lên 95%. Từ thay thế là "habit" vì nó cũng đã có sẵn ở ↵, và nhóm của nó không bị đẩy.</>, <PushFig done />),
  'rh-swap-guess': slide(<>Giờ lùi thêm một bước, tới nhóm vần. Nếu nhóm này quyết định âm của từ cuối thì bỏ vần "it" và <B>thêm vần "ee"</B> phải cho ra một từ vần với "ee".</>, <RhymeSwapFig />),
  'rh-swap': slide(<>Từ cuối <B>vần đúng "ee"</B>, và khi chỉ bỏ vần "it" thì không còn vần nữa. Nhưng từ nào cũng là một con vật, nên vẫn hợp nghĩa với "like a starving".</>, <RhymeSwapFig done />),
  'rh-where-guess': slide(<>Còn chỗ đẩy thì sao? Ta bỏ "rabbit", "habit" và thêm "green", một từ không hợp vần ở đây, lần lượt ở <B>từng token</B>. Đẩy ở đâu thì từ cuối mới thành "green"?</>, <WhereFig />),
  'rh-where': slide(<>Chỉ khi đẩy ở <B>dấu xuống dòng</B> thì từ cuối mới thành "green", với xác suất khoảng 0.98. Đẩy ở "starving" hay ở token nào khác thì gần như bằng 0.</>, <WhereFig done />),
  'rh-middle-guess': slide(<>Tới giờ ta vẫn giữ nguyên dòng hai. Nếu chỉ cho sẵn "His hunger was" rồi đẩy "rabbit" xuống, <B>đoạn giữa</B> có còn là "like a starving" không?</>, <MiddleFig />),
  'rh-middle': slide(<>Haiku viết "a powerful habit", <B>không so sánh nữa</B>. Bình thường nhóm "rabbit" làm bật nhóm so sánh, nhóm mở đường cho "like", nên cả đoạn giữa đổi theo.</>, <MiddleFig done />),
  'rh-others': slide(<>Nếu không phải chuyện riêng của một bài, thêm "rabbit" hay "green" vào bài khác cũng phải kéo được từ cuối. Thử trên 25 bài thì <B>được 70%</B>.</>, <OthersFig />),
  'rh-answer': slide(<>Ở bài thơ này, "rabbit" <B>đã có ở ↵</B>, trước khi viết dòng hai. Chữ viết ra không để lộ điều đó. Vậy hỏi thẳng Haiku nó làm thế nào thì nó có kể đúng không?</>, <AskFig done />),
  'rh-sources': slide(<>Các số trong bài do <B>nhóm tác giả đo</B> trên Claude 3.5 Haiku. Họ cho thấy việc chọn trước ở vài bài thơ, không khẳng định bài nào cũng vậy.</>, (
    <Sources items={[
      ['Lindsey và cộng sự, 2025', 'On the Biology of a Large Language Model'],
      ['Ameisen và cộng sự, 2025', 'Circuit Tracing, Revealing Computational Graphs in Language Models'],
    ]} />
  )),
};
