// Lesson 7.2: the attribution graph behind "to" after "My friend Oliver Window went", traced from feature 5154 of layer 10.
// Anchor: the prompt at the bottom, one feature per step above it, "to" on top. Only the filled steps and the right column change.
// Numbers were measured on GPT-2 small with the transcoders of lesson 7.1. An edge is what one feature adds to the reading of a
// later one, with attention patterns and Layer Norm scales held at their values for this prompt. Edges, replacements and
// switch-offs were computed twice, by two scripts that share no code.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Fig, MUTED, slide, Sources, T, Table, TONES, type ToneName } from '../deep-learning/transformer/kit';
import { Hot, Note, sentenceParts, TableNote } from './shared';

type Step = { layer: string; id: string; t: string; edge?: string };
/** Bottom to top. `edge` is what the step adds to the one above it. */
const STEPS: readonly Step[] = [
  { layer: 'lớp 0', id: '#19119', t: 'chữ "went"', edge: '+1.9' },
  { layer: 'lớp 9', id: '#7659', t: 'người thân, bạn bè "go"', edge: '+2.0' },
  { layer: 'lớp 10', id: '#5154', t: 'có người "go"', edge: '+3.5' },
  { layer: 'lớp 11', id: '#18025', t: 'nói "to"', edge: '+0.69' },
];
const top = (i: number) => 296 - i * 74;
const X = 356;

type GraphProps = {
  /** Steps with their name. The others show `??`. */ known: readonly number[];
  focus?: readonly number[]; /** Strength printed in the steps, instead of the feature number. */ on?: readonly string[]; words?: readonly string[]; end?: readonly [string, string];
  edges?: readonly number[]; people?: boolean; hide?: readonly number[]; label: string; note?: string; children?: React.ReactNode;
};
const ANCHOR = ['My', 'friend', 'Oliver', 'Window', 'went'];
const PathFig = ({ known, focus = [], on, words = ANCHOR, end = ['"to"', '45.1%'], edges = [], people, hide = [], label, note = 'Đo trên GPT-2 small. Hình chỉ giữ một đường, các feature khác đã lược bớt', children }: GraphProps) => {
  const row = sentenceParts(words);
  const last = words.length - 1;
  const shift = X - row.tokenX(last);
  const xs = words.map((_, i) => row.tokenX(i) + shift);
  const tones: Record<number, ToneName> = people ? { 0: 'blue', 1: 'blue', [last]: 'blue' } : { [last]: 'blue' };
  const dead = (i: number) => on?.[i] === '0';
  return (
    <Fig h={438} label={label}>
      <Box x={X - 65} y={8} w={130} h={44} t={end[0]} sub={end[1]} tone={focus.includes(4) ? 'blue' : 'gray'} size={16} />
      {STEPS.map((s, i) => {
        if (hide.includes(i)) return null;
        const open = !known.includes(i);
        const tone: ToneName = open ? 'orange' : focus.includes(i) ? 'blue' : 'gray';
        const y = top(i);
        const up = i === 3 ? 56 : top(i + 1) + 52;
        return (
          <g key={s.id}>
            <T x={X + 134} y={y + 30} anchor="start" size={14} color={MUTED}>{s.layer}</T>
            <Box x={X - 122} y={y} w={244} h={48} t={open ? '??' : s.t} sub={open ? undefined : on ? `${s.id} bật ${on[i]}` : s.id} tone={dead(i) ? 'plain' : tone} dash={open || dead(i)} size={16} op={dead(i) ? 0.75 : 1} />
            {!hide.includes(i + 1) && <Arrow pts={[[X, y - 3], [X, up]]} color={edges.includes(i) ? DEEP_BLUE : '#94A3B8'} width={edges.includes(i) ? 3.4 : 2.2} dash={open || dead(i) ? '5 5' : undefined} />}
            {s.edge && edges.includes(i) && <T x={X + 14} y={(y + up) / 2 + 5} anchor="start" size={16} weight={800} color={DEEP_BLUE}>{s.edge}</T>}
          </g>
        );
      })}
      <g transform={`translate(${shift} 0)`}><row.SentenceRow y={370} tones={tones} /></g>
      {!hide.includes(0) && <Arrow pts={[[X, 367], [X, 348]]} />}
      {people && <Arrow pts={[[(xs[0] + xs[1]) / 2, 366], [(xs[0] + xs[1]) / 2, top(1) + 24], [X - 128, top(1) + 24]]} color={DEEP_BLUE} width={3} />}
      {people && <T x={(xs[0] + xs[1]) / 2 + 12} y={top(0) + 14} anchor="start" size={14} weight={700} color={DEEP_BLUE}>attention</T>}
      {people && <T x={(xs[0] + xs[1]) / 2 + 12} y={top(1) + 16} anchor="start" size={16} weight={800} color={DEEP_BLUE}>+4.2</T>}
      {children}
      <Note y={430}>{note}</Note>
    </Fig>
  );
};

/** Right column: a small table of sentences with one measured number each. */
const Seen = ({ t, rows, y = 96 }: { t: string; rows: ReadonlyArray<readonly [string, string]>; y?: number }) => (
  <g>
    <T x={716} y={y} size={16} weight={800}>{t}</T>
    {rows.map(([s, v], i) => (
      <g key={s}>
        <T x={776} y={y + 40 + i * 46} anchor="end" size={16}>{s}</T>
        <Box x={794} y={y + 17 + i * 46} w={74} h={36} t={v} tone={v === '0' ? 'gray' : v === '??' ? 'orange' : 'blue'} dash={v === '??'} size={17} op={v === '0' ? 0.7 : 1} />
      </g>
    ))}
  </g>
);

const EdgeFig = () => (
  <Fig h={250} label="Feature 5154 bật 14.3, ghi 14.3 lần vector của nó. Feature 18025 nhân phần ghi đó với vector để đọc, được 3.5 trong tổng độ bật 14.0">
    <T x={160} y={22} size={16} color={MUTED}>lớp 10</T>
    <T x={740} y={22} size={16} color={MUTED}>lớp 11</T>
    <Box x={40} y={36} w={240} h={62} t='#5154, có người "go"' sub="bật 14.3" tone="blue" size={17} />
    <Box x={620} y={36} w={240} h={62} t="#18025" sub="bật 14.0" size={17} />
    <Arrow pts={[[286, 67], [612, 67]]} color={DEEP_BLUE} width={3.6} />
    <T x={449} y={54} size={20} weight={800} color={DEEP_BLUE}>+3.5</T>
    <Arrow pts={[[160, 102], [160, 130]]} />
    <Box x={40} y={136} w={240} h={62} t="phần nó ghi" sub="14.3 × vector để ghi" size={16} />
    <T x={326} y={174} size={22}>×</T>
    <Box x={372} y={136} w={210} h={62} t="vector để đọc" sub="của #18025" size={16} />
    <T x={628} y={174} size={22}>=</T>
    <Box x={672} y={136} w={136} h={62} t="3.5" tone="blue" size={22} strong />
    <Note y={242}>Nhân từng cặp số rồi cộng lại, như neuron ở bài 1.5. Đo trên GPT-2 small</Note>
  </Fig>
);

const EdgeTestFig = ({ done }: { done?: boolean }) => (
  <Fig h={270} label={done ? 'Feature 18025 bật 14.0. Cạnh dự đoán còn 10.5, đo trên GPT-2 gốc còn 11.3' : 'Feature 18025 bật 14.0. Cạnh dự đoán còn 10.5 khi tắt 5154, đo trên GPT-2 gốc thì chưa biết'}>
    <T x={450} y={20} size={16}>#18025 ở lớp 11 bật bao nhiêu</T>
    {([['lúc đầu', 14, '14.0', 'gray'], ['tắt #5154, tính từ cạnh', 10.5, '10.5', 'gray'], ['tắt #5154, đo thật', done ? 11.3 : 0, done ? '11.3' : '??', done ? 'blue' : 'orange']] as const).map(([t, v, s, tone], i) => {
      const y = 38 + i * 62;
      return (
        <g key={t}>
          <T x={300} y={y + 28} anchor="end" size={17} weight={i === 2 ? 800 : undefined}>{t}</T>
          {v ? <rect x={320} y={y} width={v * 30} height={44} rx={8} fill={tone === 'blue' ? DEEP_BLUE : TONES.gray.stroke} opacity={tone === 'blue' ? 0.78 : 0.4} /> : <Box x={320} y={y} w={110} h={44} t={s} tone="orange" dash size={19} />}
          {v > 0 && <T x={332 + v * 30} y={y + 29} anchor="start" size={19} weight={800} color={tone === 'blue' ? DEEP_BLUE : DARK_INK}>{s}</T>}
        </g>
      );
    })}
    <Note y={248}>{done ? 'Thử 15 cạnh mạnh như vậy thì lần nào tắt feature trước, feature sau cũng tụt. Lệch nhiều nhất là tính 2.5 mà tụt 4.8' : 'Tắt nghĩa là bỏ đúng phần #5154 ghi vào vector của "went"'}</Note>
  </Fig>
);

const ErrorFig = () => (
  <Fig h={254} label="Error node bằng output thật của MLP trừ các feature. Thay cả 12 lớp thì to 3.3%, cộng thêm error node thì về 45.1%">
    {([['error node', 'không đọc được', 30, 'orange', true], ['output của MLP', 'thật', 340, 'gray', false], ['các feature', 'đọc được', 650, 'blue', false]] as const).map(([t, s, x, tone, dash]) => <Box key={t} x={x} y={14} w={220} h={64} t={t} sub={s} tone={tone} dash={dash} size={17} />)}
    <T x={295} y={54} size={24}>=</T>
    <T x={605} y={54} size={24}>−</T>
    <Bars x={60} y={116} labelW={340} w={330} h={36} gap={14} full={50} best={1} tone="gray" fmt={(v) => `${v.toFixed(1)}%`} items={[['thay cả 12 lớp', 3.3], ['thay cả 12 lớp, cộng error node', 45.1]]} />
    <Note y={244}>Xác suất "to" trên GPT-2 small. Với cách tính này, cộng lại tất nhiên về đúng 45.1%. Mỗi token ở mỗi lớp có một error node</Note>
  </Fig>
);

const GROUP = ['#5154', '#20939', '#21723', '#12431', '#19657'] as const;
const GroupFig = () => (
  <Fig h={272} label="Năm feature lớp 10 và hai feature lớp 11 gộp thành một nhóm nâng to">
    <T x={150} y={68} anchor="end" size={16} color={MUTED}>lớp 10</T>
    {GROUP.map((t, i) => <Box key={t} x={170 + i * 92} y={42} w={84} h={42} t={t} size={14.5} />)}
    <T x={150} y={148} anchor="end" size={16} color={MUTED}>lớp 11</T>
    {['#18025', '#6875'].map((t, i) => <Box key={t} x={170 + i * 92} y={122} w={84} h={42} t={t} size={14.5} />)}
    <rect x={84} y={22} width={562} height={164} rx={18} fill="none" stroke={TONES.blue.stroke} strokeWidth={1.8} strokeDasharray="6 5" />
    <Arrow pts={[[654, 104], [704, 104]]} />
    <Box x={712} y={62} w={170} h={84} t='nâng "to"' sub='bật ở "went"' tone="blue" size={18} strong />
    <Note y={220}>Nhóm feature như vậy còn gọi là supernode. Người đọc tự gộp và tự đặt tên</Note>
    <Note y={246}>#7659 và #19119 ở các lớp dưới, không nằm trong nhóm này</Note>
  </Fig>
);

const PruneFig = () => (
  <Fig h={214} label="Đồ thị đầy đủ 2 778 feature. Giữ 80% ảnh hưởng cần 298 feature, giữ 50% cần 53 feature">
    <Bars x={60} y={12} labelW={260} w={460} h={40} gap={14} full={2778} best={1} tone="gray" bestTone="blue" fmt={(v) => (v > 999 ? '2 778 feature' : `${v} feature`)} items={[['đồ thị đầy đủ', 2778], ['đủ 80% ảnh hưởng', 298], ['đủ 50% ảnh hưởng', 53]]} />
    <Note y={196}>Ảnh hưởng của một feature là phần nó góp tới "to", cộng qua mọi đường đi lên. Đo trên GPT-2 small</Note>
  </Fig>
);

const OffFig = ({ done }: { done?: boolean }) => (
  <Fig h={262} label={done ? 'GPT-2 gốc 45.1%. Tắt nhóm nâng to còn 32.8%. Tắt bảy feature khác trung bình 45.4%' : 'GPT-2 gốc 45.1%. Tắt nhóm nâng to và tắt bảy feature khác thì chưa biết'}>
    <T x={450} y={20} size={16}>xác suất "to" trên GPT-2 gốc</T>
    {([['không tắt gì', 45.1, '45.1%', 'gray'], ['tắt bảy feature khác', 45.4, '45.4%', 'gray'], ['tắt nhóm nâng "to"', 32.8, '32.8%', 'blue']] as const).map(([t, v, s, tone], i) => {
      const y = 38 + i * 60;
      const open = !done && i > 0;
      return (
        <g key={t}>
          <T x={300} y={y + 28} anchor="end" size={17} weight={i === 2 ? 800 : undefined}>{t}</T>
          {open ? <Box x={320} y={y} w={110} h={42} t="??" tone="orange" dash size={19} /> : (
            <g>
              <rect x={320} y={y} width={v * 9} height={42} rx={8} fill={tone === 'blue' ? DEEP_BLUE : TONES.gray.stroke} opacity={tone === 'blue' ? 0.78 : 0.4} />
              <T x={334 + v * 9} y={y + 28} anchor="start" size={19} weight={800} color={tone === 'blue' ? DEEP_BLUE : DARK_INK}>{s}</T>
            </g>
          )}
        </g>
      );
    })}
    <Note y={250}>{done ? 'Bốc ngẫu nhiên bảy feature đang bật ở lớp 10 và 11, 30 lần, ra 43.9% tới 47.0%. Hai feature ở lớp 0 và 9 thì chưa thử ở đây' : 'Bảy feature khác là bảy feature bất kỳ cũng đang bật ở lớp 10 và 11'}</Note>
  </Fig>
);

const dallas = sentenceParts(['Fact', ':', 'the', 'capital', 'of', 'the', 'state', 'containing', 'Dallas', 'is']);
const DallasFig = () => (
  <Fig h={262} label="Prompt Fact: the capital of the state containing Dallas is. Giữa Dallas và Austin có Texas hay không thì chưa biết">
    <Box x={dallas.tokenX(8) - 70} y={10} w={140} h={46} t='"Austin"' tone="gray" size={18} />
    <Arrow pts={[[dallas.tokenX(8), 92], [dallas.tokenX(8), 62]]} dash="5 5" />
    <Box x={dallas.tokenX(8) - 85} y={96} w={170} h={50} t="Texas ??" tone="orange" dash size={18} />
    <Arrow pts={[[dallas.tokenX(8), 182], [dallas.tokenX(8), 152]]} dash="5 5" />
    <dallas.SentenceRow y={186} tones={{ 8: 'blue' }} />
    <Note y={248}>Thủ phủ của bang có thành phố Dallas là. Dallas ở bang Texas, thủ phủ của Texas là Austin</Note>
  </Fig>
);

const PRICE = ['The', 'price', 'went'];

export const GRAPH_SLIDES = {
  'ag-ask': slide(<>Ở bài trước, feature #5154 bật khi có người "go", và nó nâng "to". Điều gì ở các lớp trước <B>làm nó bật</B>, và sau nó còn feature nào giúp "to" nữa?</>, (
    <PathFig known={[2]} focus={[2]} label="Đường từ went lên to. Feature 5154 ở lớp 10 đã biết, các bước trước và sau còn là dấu hỏi" note="Đo trên GPT-2 small" />
  )),
  'ag-edge': slide(<>#5154 ghi một vector ở lớp 10. Lên lớp 11, feature #18025 đọc vector đó, nên ta tính được #5154 góp cho nó <B>3.5</B>. Số này gọi là một <B>cạnh</B>.</>, <EdgeFig />),
  'ag-guess': slide(<>Cạnh mới là số tính ra từ hai vector. Nếu nó đúng, khi <B>tắt #5154</B> trong GPT-2 gốc thì #18025 phải tụt khoảng 3.5, tức là từ 14.0 còn chừng 10.5.</>, <EdgeTestFig />),
  'ag-check': slide(<>Nó tụt 2.7 chứ không phải 3.5. <B>Đúng chiều, lệch độ lớn</B>, vì khi tính cạnh ta giữ nguyên attention và Layer Norm, còn trong GPT-2 thật hai thứ đó đổi theo.</>, <EdgeTestFig done />),
  'ag-up': slide(<>Vậy sau #5154 là #18025. Feature này cũng bật khi có người "go", và trong mọi chữ, chữ nó nâng nhiều nhất là <B>"to"</B>. Nửa trên của đường đã nối xong.</>, (
    <PathFig known={[2, 3]} focus={[3, 4]} edges={[2, 3]} label="Feature 5154 góp 3.5 cho feature 18025 ở lớp 11, feature này nâng to 0.69" note="+3.5 là phần góp vào độ bật của #18025. +0.69 là điểm thêm cho chữ to. Đo trên GPT-2 small">
      <Seen t="#18025 bật ở chữ cuối" rows={[['My sister went', '18.7'], ['The price went', '0']]} y={76} />
      <T x={716} y={236} size={16} weight={800}>chữ nó nâng nhiều nhất</T>
      {['"to"', '"out"'].map((t, i) => <Box key={t} x={630 + i * 92} y={252} w={80} h={38} t={t} tone={i ? 'gray' : 'blue'} size={17} />)}
    </PathFig>
  )),
  'ag-down': slide(<>Giờ đi xuống. Trong các feature góp cho #5154 có #7659 ở lớp 9, góp 2.0. Trong các câu đã thử, nó bật khi người "go" là <B>người thân, bạn bè</B>.</>, (
    <PathFig known={[1, 2, 3]} focus={[1]} edges={[1]} label="Feature 7659 ở lớp 9 góp 2.0 cho feature 5154">
      <Seen t="#7659 bật ở chữ cuối" rows={[['My friend ... went', '5.3'], ['My father went', '5.7'], ['The teacher went', '0'], ['The price went', '0']]} />
    </PathFig>
  )),
  'ag-tokens': slide(<>Xuống tiếp thì gặp hai nguồn. Feature #19119 ở lớp 0 bật vì <B>chữ "went"</B>, còn "My" và "friend" được attention mang sang. Vậy là đã chạm tới prompt.</>, (
    <PathFig known={[0, 1, 2, 3]} focus={[0]} edges={[0]} people label="Feature 19119 ở lớp 0 bật vì chữ went. My và friend được attention mang sang vị trí của went" note="#19119 tắt ở goes, nên câu My sister goes phải đi đường khác. Hình chỉ giữ một đường, đo trên GPT-2 small">
      <Seen t="#19119 bật ở chữ cuối" rows={[['My sister went', '13.0'], ['The price went', '12.9'], ['My sister goes', '0'], ['My sister ate', '0']]} />
    </PathFig>
  )),
  'ag-name': slide(<>Đọc từ dưới lên: có chữ "went", người đi là bạn bè, vậy là có người "go", nên nói "to". Hình nối các feature như thế này gọi là <B>attribution graph</B>.</>, (
    <PathFig known={[0, 1, 2, 3]} focus={[0, 1, 2, 3, 4]} edges={[0, 1, 2, 3]} people label="Đường đầy đủ: chữ went, người thân bạn bè đi, có người go, nói to, rồi to 45.1%">
      {(['người đi là bạn bè', 'có chữ "went"'] as const).map((t, i) => <T key={t} x={566} y={top(1 - i) + 30} anchor="start" size={16} color={MUTED}>{t}</T>)}
      {(['nên nói "to"', 'vậy là có người "go"'] as const).map((t, i) => <T key={t} x={566} y={top(3 - i) + 30} anchor="start" size={16} color={MUTED}>{t}</T>)}
    </PathFig>
  )),
  'ag-price': slide(<>Với "The price went", GPT-2 đoán "up" chứ không phải "to". Đường vừa vẽ cũng đứt: lớp 0 vẫn nhận ra "went", nhưng <B>ba feature phía trên</B> đều tắt.</>, (
    <PathFig known={[0, 1, 2, 3]} focus={[0]} words={PRICE} on={['12.9', '0', '0', '0']} end={['"to"', '1.1%']} label="Prompt The price went. Feature 19119 bật 12.9, ba feature trên bật 0. up 66.7%, to 1.1%" note="The price went nghĩa là giá đã, rồi tới tăng hay giảm. Đo trên GPT-2 small">
      <Bars x={560} y={150} labelW={70} w={170} h={40} gap={16} full={70} best={0} tone="gray" bestTone="orange" fmt={(v) => `${v.toFixed(1)}%`} items={[['"up"', 66.7], ['"to"', 1.1]]} />
    </PathFig>
  )),
  'ag-error': slide(<>Đồ thị còn thiếu phần transcoder làm chưa đúng. Ta lấy output thật của MLP trừ đi các feature, phần còn lại là một ô riêng gọi là <B>error node</B>, để đồ thị khớp với GPT-2.</>, <ErrorFig />),
  'ag-prune': slide(<>Đồ thị đầy đủ của năm chữ này có 2 778 feature và hơn 2.3 triệu cạnh. Trong toàn bộ ảnh hưởng của các feature, <B>298 feature</B> đã mang 80%, nên ta bỏ bớt phần còn lại.</>, <PruneFig />),
  'ag-group': slide(<>Vẫn còn nhiều, nên ta gộp những feature có cùng tác dụng. Bảy feature này ở hai lớp cuối, đều bật ở "went" và nâng "to", nên được xếp vào <B>một nhóm</B>.</>, <GroupFig />),
  'ag-off-ask': slide(<>Đồ thị này vẽ trên bản thay thế, nên phải thử lại trên <B>GPT-2 gốc</B>. Nếu nhóm này thật sự nâng "to" thì tắt nó, "to" phải tụt nhiều hơn khi tắt bảy feature khác.</>, <OffFig />),
  'ag-off': slide(<>"to" tụt từ 45.1% còn <B>32.8%</B>, còn tắt bảy feature khác thì gần như không đổi. Nhóm này có giúp thật, nhưng "to" vẫn còn được nâng từ những chỗ khác.</>, <OffFig done />),
  'ag-limits': slide(<>Đồ thị cho ta một đường để thử, nhưng nó <B>không nói hết</B>. Ba điều sau cần nhớ mỗi khi đọc một attribution graph.</>, (
    <div>
      <Table size={16} head={['Điều đồ thị không cho biết', 'Lý do']} rows={[
        [<Hot key="a">Vì sao "went" nhìn "My"</Hot>, 'attention bị giữ nguyên, nên đồ thị chỉ ghi có nhìn'],
        ['Error node chứa gì', 'không đọc được, mà khoảng 41% ảnh hưởng bắt đầu từ ô này chứ không từ chữ trong prompt'],
        ['Prompt khác có đi đường này không', 'mỗi đồ thị chỉ vẽ cho một prompt'],
      ]} />
      <TableNote>Ameisen và cộng sự (2025) thấy đồ thị giúp họ hiểu được khoảng một phần tư số prompt đã thử</TableNote>
    </div>
  )),
  'ag-next': slide(<>Claude 3.5 Haiku đoán "Austin" cho prompt này. Đồ thị của nó có đi qua <B>bang Texas</B> không, hay nhảy thẳng từ Dallas tới Austin?</>, <DallasFig />),
  'ag-sources': slide(<>Khóa học <B>tự đo</B> các số của GPT-2 small. Bài thứ nhất dùng transcoder ghi được vào nhiều lớp sau, gọi là cross-layer transcoder, còn ở đây mỗi lớp dùng một transcoder.</>, (
    <Sources items={[
      ['Ameisen và cộng sự, 2025', 'Circuit Tracing, Revealing Computational Graphs in Language Models'],
      ['Dunefsky và cộng sự, 2024', 'Transcoders Find Interpretable LLM Feature Circuits'],
    ]} />
  )),
};
