// Chapter 7: transcoders, attribution graphs, and three circuits found with them in Claude 3.5 Haiku.
// Paper numbers are printed in the papers unless a note says they were read by eye. Worked examples are labelled as such.
import { Arrow, B, Bars, Box, Compare, DEEP_BLUE, Fig, Grid, heat, MUTED, slide, Sources, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { Hot, ILLUSTRATIVE, Note, sentenceParts, TableNote } from './shared';

type Node = { x: number; y: number; w: number; h?: number; t: string; sub?: string; tone?: ToneName; dash?: boolean; strong?: boolean; op?: number };
type Link = { from: string; to: string; tone?: ToneName; dash?: string; width?: number; op?: number; via?: ReadonlyArray<readonly [number, number]> };

/** Graph drawn upwards. A link leaves the top of `from` and enters the bottom of `to`; with `via` it leaves and enters on the side nearest to the first and last point. */
function Graph({ nodes, links }: { nodes: Readonly<Record<string, Node>>; links: readonly Link[] }) {
  const side = (n: Node, [px, py]: readonly [number, number], gap: number) => {
    const h = n.h ?? 44;
    if (px > n.x + n.w) return [n.x + n.w + gap, py > n.y && py < n.y + h ? py : n.y + h / 2] as const;
    if (px < n.x) return [n.x - gap, py > n.y && py < n.y + h ? py : n.y + h / 2] as const;
    return [px, py < n.y ? n.y - gap : n.y + h + gap] as const;
  };
  return (
    <g>
      {links.map((l) => {
        const [a, b] = [nodes[l.from], nodes[l.to]];
        const pts = l.via
          ? [side(a, l.via[0], 3), ...l.via, side(b, l.via[l.via.length - 1], 4)]
          : [[a.x + a.w / 2, a.y - 3], [b.x + b.w / 2, b.y + (b.h ?? 44) + 4]] as const;
        return <Arrow key={`${l.from} ${l.to}`} pts={pts} color={TONES[l.tone ?? 'gray'].stroke} width={l.width ?? (l.tone ? 3.4 : 2.2)} dash={l.dash} op={l.op} />;
      })}
      {Object.entries(nodes).map(([k, n]) => <Box key={k} x={n.x} y={n.y} w={n.w} h={n.h ?? 44} t={n.t} sub={n.sub} tone={n.tone ?? 'gray'} size={16} dash={n.dash} strong={n.strong} op={n.op} />)}
    </g>
  );
}

// ── 7.1 Transcoder ──

const MiddleFig = () => (
  <Fig h={244} label="Feature A trước MLP và feature B sau MLP đọc được, ở giữa là 3 072 neuron">
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <g key={i}>
        <path d={`M 214 110 L 300 ${36 + i * 30}`} stroke="#CBD5E1" strokeWidth={1.8} />
        <path d={`M 686 110 L 600 ${36 + i * 30}`} stroke="#CBD5E1" strokeWidth={1.8} />
      </g>
    ))}
    <rect x={300} y={14} width={300} height={192} rx={14} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.8} />
    {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={328 + (i % 10) * 27} cy={36 + Math.floor(i / 10) * 30} r={7} fill="#CBD5E1" />)}
    <Box x={24} y={80} w={190} h={60} t="feature A" sub="trước MLP" tone="blue" size={18} />
    <Box x={686} y={80} w={190} h={60} t="feature B" sub="sau MLP" tone="blue" size={18} />
    <T x={450} y={232} size={16} color={MUTED}>3 072 neuron của một khối MLP trong GPT-2 small</T>
  </Fig>
);

const ReplaceFig = () => {
  const row = (y: number, from: string, name: string, tone: ToneName, goal: string) => (
    <g key={name}>
      <Vec x={24} y={y + 14} v={['2', '−1', '…']} pitch={50} />
      <T x={99} y={y + 2} size={15} color={MUTED}>{from}</T>
      <Arrow pts={[[184, y + 35], [262, y + 35]]} />
      <Box x={270} y={y + 6} w={250} h={58} t={name} tone={tone} size={19} />
      {Array.from({ length: 24 }, (_, i) => <rect key={i} x={284 + i * 9.6} y={y + 72} width={4} height={20} rx={2} fill={[4, 11, 19].includes(i) ? DEEP_BLUE : '#E2E8F0'} />)}
      <Arrow pts={[[528, y + 35], [606, y + 35]]} />
      <Vec x={614} y={y + 14} v={tone === 'blue' ? ['0', '3', '…'] : ['2', '−1', '…']} pitch={50} tone={tone === 'blue' ? 'blue' : 'gray'} />
      <T x={690} y={y + 82} size={16} weight={800} color={tone === 'blue' ? DEEP_BLUE : MUTED}>{goal}</T>
    </g>
  );
  return (
    <Fig h={262} label="SAE dựng lại vector đi vào. Transcoder nhận vector vào MLP và dựng ra output của MLP. Cả hai đều thưa">
      {row(8, 'một vector', 'SAE', 'sky', 'phải giống vector đi vào')}
      {row(132, 'vào MLP', 'Transcoder', 'blue', 'phải giống output của MLP')}
      <Note y={256}>{ILLUSTRATIVE}</Note>
    </Fig>
  );
};

const ReadWriteFig = () => (
  <Fig h={286} label="Vector 3, 1 đi vào. Chỉ feature thứ nhất bật 3 và ghi ra 0, 3. Output của MLP thật là 0.2, 3.1">
    <Vec x={14} y={106} v={['3', '1']} pitch={48} />
    <T x={62} y={92} color={MUTED}>vào MLP</T>
    <T x={262} y={20} color={MUTED}>hướng đọc</T>
    <T x={436} y={20} color={MUTED}>độ mạnh</T>
    <T x={582} y={20} color={MUTED}>hướng ghi</T>
    {([[['1', '0'], '3', ['0', '1'], true], [['0', '1'], '−1 → 0', ['1', '1'], false], [['−1', '1'], '−2 → 0', ['1', '0'], false]] as const).map(([r, a, w, on], i) => {
      const y = 36 + i * 72;
      return (
        <g key={a} opacity={on ? 1 : 0.5}>
          <Arrow pts={[[116, 127], [204, y + 21]]} />
          <Vec x={212} y={y} v={r} pitch={50} tone={on ? 'blue' : 'gray'} />
          <Arrow pts={[[318, y + 21], [380, y + 21]]} />
          <Box x={388} y={y} w={96} h={42} t={a} tone={on ? 'blue' : 'gray'} size={17} strong={on} />
          <T x={508} y={y + 27} size={18}>×</T>
          <Vec x={532} y={y} v={w} pitch={50} tone={on ? 'blue' : 'gray'} />
          <Arrow pts={[[638, y + 21], [724, 98]]} op={on ? 1 : 0.6} />
        </g>
      );
    })}
    <Vec x={736} y={78} v={['0', '3']} pitch={60} tone="blue" />
    <T x={796} y={66} color={DEEP_BLUE}>transcoder</T>
    <Vec x={736} y={166} v={['0.2', '3.1']} pitch={60} />
    <T x={796} y={154} color={MUTED}>MLP thật</T>
    <Note y={276}>Số chỉ để minh họa. Feature thứ hai có ngưỡng 2 nên 1 − 2 = −1</Note>
  </Fig>
);

const FixedFig = () => (
  <Fig h={232} label="Hướng ghi 2, 1 nhân vô hướng với hướng đọc 1, 0.5 bằng 2.5. Câu 1 A bật 2 thì góp 5, câu 2 A bật 4 thì góp 10">
    <Vec x={190} y={26} v={['2', '1']} tone="blue" pitch={60} />
    <T x={250} y={16} color={DEEP_BLUE}>A ghi</T>
    <T x={350} y={54} size={24}>·</T>
    <Vec x={390} y={26} v={['1', '0.5']} tone="blue" pitch={60} />
    <T x={450} y={16} color={DEEP_BLUE}>B đọc</T>
    <T x={550} y={54} size={22}>=</T>
    <Box x={590} y={22} w={100} h={50} t="2.5" tone="blue" size={21} strong />
    {([['Câu 1, A bật 2', '2 ×', '5'], ['Câu 2, A bật 4', '4 ×', '10']] as const).map(([t, a, out], i) => (
      <g key={t}>
        <T x={400} y={128 + i * 42} anchor="end" size={18}>{t}</T>
        <T x={470} y={128 + i * 42} anchor="end" size={19}>{a}</T>
        <T x={502} y={128 + i * 42} size={19} weight={800} color={DEEP_BLUE}>2.5</T>
        <T x={530} y={128 + i * 42} anchor="start" size={19}>{`= ${out}`}</T>
      </g>
    ))}
    <Note y={206}>Số chỉ để minh họa. Hai feature ở cùng token, B ở lớp sau.</Note>
    <Note y={226}>Kết quả là phần A góp cho B, trước khi so với ngưỡng bật của B</Note>
  </Fig>
);

const CitationFig = () => (
  <Fig h={272} label="Từ các feature ở token trước, đoán feature 355 bật ở dấu chấm phẩy của trích dẫn như (Poeck, 1969; Rinn, 1984)">
    {([[40, 90, '(', '('], [180, 210, 'họ người', 'kowski, chenko, Burnett'], [440, 210, 'năm', '1973, 1971, 1967'], [700, 90, ';', ';']] as const).map(([x, w, t, s]) => (
      <g key={t}>
        <T x={x + w / 2} y={18} size={14} weight={600} color={MUTED}>{s}</T>
        <Box x={x} y={30} w={w} h={46} t={t} tone="blue" size={18} />
        <Arrow pts={[[x + w / 2, 82], [440 + (x + w / 2 - 440) * 0.3, 156]]} color={DEEP_BLUE} width={2.8} />
      </g>
    ))}
    <Box x={280} y={162} w={320} h={52} t="feature 355, transcoder lớp 8" tone="blue" size={18} strong />
    <T x={440} y={242} size={16}>Đoán là dấu chấm phẩy trong trích dẫn. Mở ra xem thì thấy (Poeck, 1969; Rinn, 1984)</T>
    <Note y={266}>Chữ nhỏ ở trên là các token mà feature phía trước phản ứng mạnh nhất</Note>
  </Fig>
);

const CrossLayerFig = () => {
  const c = (l: string, y: number): Node => ({ x: 30, y, w: 180, h: 34, t: `Copenhagen, ${l}` });
  const d = (l: string, y: number): Node => ({ x: 280, y, w: 150, h: 34, t: `Denmark, ${l}` });
  return (
    <Fig h={356} label="Mỗi lớp một transcoder thì Copenhagen hiện ở năm lớp, Denmark ở ba lớp. Cross-layer transcoder chỉ còn một ô mỗi bên">
      <T x={240} y={18} size={17} weight={800} color={MUTED}>mỗi lớp một transcoder</T>
      <Graph
        nodes={{ c1: c('lớp 1', 286), c2: c('lớp 2', 230), c7: c('lớp 7', 154), c8: c('lớp 8', 98), c9: c('lớp 9', 42), d5: d('lớp 5', 192), d8: d('lớp 8', 98), d10: d('lớp 10', 36) }}
        links={[{ from: 'c1', to: 'c2' }, { from: 'c2', to: 'c7' }, { from: 'c7', to: 'c8' }, { from: 'c8', to: 'c9' }, { from: 'c2', to: 'd5', via: [[245, 247], [245, 209]] }, { from: 'c7', to: 'd8', via: [[245, 171], [245, 115]] }, { from: 'd5', to: 'd8' }, { from: 'd8', to: 'd10' }]}
      />
      <T x={690} y={18} size={17} weight={800} color={DEEP_BLUE}>cross-layer transcoder</T>
      <Graph nodes={{ c: { x: 500, y: 286, w: 190, h: 38, t: 'Copenhagen, lớp 1', tone: 'blue' }, d: { x: 720, y: 98, w: 150, h: 38, t: 'Denmark, lớp 8', tone: 'blue' } }} links={[{ from: 'c', to: 'd', tone: 'blue' }]} />
      <Note y={350}>Câu "Zagreb:Croatia::Copenhagen:", đáp án Denmark. Đã lược bớt vài cạnh</Note>
    </Fig>
  );
};

export const TRANSCODER_SLIDES = {
  'tc-middle': slide(<>SAE cho ta feature đọc được ở trước và ở sau một khối MLP. Muốn biết feature trước <B>tạo ra</B> feature sau thế nào thì phải đi qua hàng nghìn neuron ở giữa.</>, <MiddleFig />),
  'tc-varies': slide(<>Mỗi neuron có một ngưỡng bật. Vì vậy cùng tăng feature A một đơn vị, B có thể tăng <B>3 ở câu này và 1 ở câu kia</B>.</>, (
    <div>
      <Table size={17} head={['', 'Câu 1, C = 0', 'Câu 2, C = 3']} rows={[
        ['Feature A', '2', '2'],
        ['Neuron 1 = ReLU(A − C)', '2', <Hot key="o" tone="orange">0, đang tắt</Hot>],
        ['Neuron 2 = ReLU(A + C)', '2', '5'],
        ['B = 2 × neuron 1 + neuron 2', '6', '5'],
        ['A tăng 1 thì B tăng', <Hot key="a">3</Hot>, <Hot key="b">1</Hot>],
      ]} />
      <TableNote>Số chỉ để minh họa. C là một feature khác trong câu</TableNote>
    </div>
  )),
  'tc-name': slide(<>SAE đọc một vector rồi dựng lại chính vector đó. <B>Transcoder</B> đọc vector đi vào MLP rồi dựng ra vector mà MLP sẽ trả về, nên nó có thể thay chỗ MLP.</>, <ReplaceFig />),
  'tc-read-write': slide(<>Mỗi feature của transcoder có một hướng để <B>đọc</B> và một hướng để <B>ghi</B>. Ở đây chỉ một trong ba feature bật, và nó dựng gần đúng output của MLP.</>, <ReadWriteFig />),
  'tc-fixed': slide(<>Hướng ghi của A nhân vô hướng với hướng đọc của B ra <B>2.5, ở câu nào cũng vậy</B>. Câu chỉ quyết định A bật mạnh bao nhiêu.</>, <FixedFig />),
  'tc-blind': slide(<>Dunefsky và cộng sự (2024) đoán nghĩa một feature của GPT-2 small mà <B>không xem câu</B>. Họ chỉ lần ngược về các feature phía trước, và đoán đúng.</>, <CitationFig />),
  'tc-readable': slide(<>Họ trộn 50 feature của transcoder với 50 feature của SAE rồi chấm mà không biết loại nào. Hai bên dễ đọc <B>gần như nhau</B>.</>, (
    <div>
      <Table size={17} head={['', 'Transcoder', 'SAE']} rows={[['Đọc được', <Hot key="t">41</Hot>, <Hot key="s">38</Hot>], ['Có thể đọc được', '8', '8'], ['Không đọc được', '1', '4']]} />
      <TableNote>Pythia-410M, lớp 15. SAE này được train trên vector đi vào MLP</TableNote>
    </div>
  )),
  'tc-cross': slide(<>Khi mỗi lớp có transcoder riêng, một feature hiện lại ở nhiều lớp. <B>Cross-layer transcoder</B> cho một feature ghi vào lớp của nó và mọi lớp sau, nên đồ thị gọn hơn.</>, <CrossLayerFig />),
  'tc-half': slide(<>Ameisen và cộng sự (2025) thay mọi MLP của một mô hình 18 lớp bằng transcoder. Bản lớn nhất đoán ra cùng từ với mô hình gốc ở <B>khoảng một nửa</B> số câu thử.</>, (
    <Fig h={156} label="Cross-layer transcoder giống mô hình gốc 50%, mỗi lớp một transcoder khoảng 28%">
      <Bars x={40} y={8} labelW={290} w={430} h={34} gap={14} full={1} best={0} tone="gray" bestTone="blue" fmt={(v) => `khoảng ${Math.round(v * 100)}%`} items={[['Cross-layer transcoder', 0.5], ['Mỗi lớp một transcoder', 0.28]]} />
      <Note y={124}>Chỉ gồm câu mà mô hình gốc đoán đúng với độ tự tin dưới 80%.</Note>
      <Note y={146}>Số 28% đọc bằng mắt từ hình trong paper</Note>
    </Fig>
  )),
  'tc-sources': slide(<>Ý tưởng transcoder có từ trước đó. Bài thứ nhất dưới đây là bài đầu tiên <B>thử nó kỹ</B>, trên GPT-2 small và Pythia.</>, (
    <Sources items={[
      ['Dunefsky và cộng sự, 2024', 'Transcoders Find Interpretable LLM Feature Circuits'],
      ['Ameisen và cộng sự, 2025', 'Circuit Tracing, Revealing Computational Graphs in Language Models'],
    ]} />
  )),
};

// ── 7.2 Attribution graph ──

const acronym = sentenceParts(['The', 'National', 'Digital', 'Analytics', 'Group', '(', 'N']);

const AcronymFig = () => (
  <Fig h={120} label="The National Digital Analytics Group (N, mô hình viết tiếp DAG">
    <acronym.SentenceRow y={24} tones={{ 2: 'blue', 3: 'blue', 4: 'blue' }} />
    <Arrow pts={[[acronym.tokenX(6) + 22, 41], [754, 41]]} color={DEEP_BLUE} width={3} />
    <Box x={762} y={16} w={100} h={50} t="DAG" tone="blue" size={21} strong />
    <Note y={104}>Tên bịa, nghĩa là Nhóm Phân tích Số Quốc gia</Note>
  </Fig>
);

const ErrorNodeFig = () => (
  <Fig h={176} label="Transcoder cho 0, 3. Cộng error node 0.2, 0.1 thì được 0.2, 3.1 đúng bằng MLP thật">
    {([[60, ['0', '3'], 'transcoder', 'đọc được', 'blue'], [360, ['0.2', '0.1'], 'error node', 'không đọc được', 'orange'], [660, ['0.2', '3.1'], 'MLP thật', '', 'gray']] as const).map(([x, v, t, s, tone]) => (
      <g key={t}>
        <T x={x + 90} y={26} size={17} weight={800} color={TONES[tone].text}>{t}</T>
        <Vec x={x} y={42} v={v} pitch={90} tone={tone} size={18} />
        <T x={x + 90} y={110} size={15} color={TONES[tone].text}>{s}</T>
      </g>
    ))}
    <T x={300} y={70} size={24}>+</T>
    <T x={600} y={70} size={24}>=</T>
    <Note y={146}>Số chỉ để minh họa, lấy lại từ bài 7.1.</Note>
    <Note y={166}>Cộng bù ở mọi chỗ thì mô hình thay thế trả lời đúng như bản gốc trên câu này</Note>
  </Fig>
);

const FrozenFig = () => (
  <Fig h={226} label="Giữ nguyên attention 0.8 thì nguồn 2 cho 1.6, nguồn 4 cho 3.2, gấp đúng 2. Để attention tự đổi lên 0.9 thì 3.6, gấp 2.25">
    {([[20, 'giữ nguyên attention', ['0.8', '1.6', '0.8', '3.2'], 'gấp đúng 2', 'blue'], [480, 'để attention tự đổi', ['0.8', '1.6', '0.9', '3.6'], 'gấp 2.25', 'orange']] as const).map(([x, t, v, end, tone]) => (
      <g key={t}>
        <T x={x + 200} y={18} size={17} weight={800} color={TONES[tone].text}>{t}</T>
        {[0, 1].map((i) => {
          const y = 34 + i * 66;
          return (
            <g key={i}>
              <Box x={x} y={y} w={110} h={48} t={`nguồn ${i ? 4 : 2}`} size={17} />
              <Arrow pts={[[x + 116, y + 24], [x + 272, y + 24]]} color={TONES[tone].stroke} width={3} />
              <T x={x + 192} y={y + 16} size={16} color={TONES[tone].text}>{`× ${v[i * 2]}`}</T>
              <Box x={x + 280} y={y} w={110} h={48} t={v[i * 2 + 1]} tone={tone} size={19} />
            </g>
          );
        })}
        <T x={x + 335} y={176} size={17} weight={800} color={TONES[tone].text}>{end}</T>
      </g>
    ))}
    <Note y={214}>Số chỉ để minh họa. Số chia của Layer Norm cũng được giữ như vậy</Note>
  </Fig>
);

const EdgeFig = () => (
  <Fig h={318} label="Bốn nguồn góp 1.5, 2, −1 và 0.5 vào feature nói D_, cộng lại bằng 3">
    {([['nhóm "Digital"', 'bật 3', '3 × 0.5 = 1.5', 'blue'], ['đang viết tên tắt', 'bật 2', '2 × 1 = 2', 'blue'], ['feature khác', 'bật 4', '4 × (−0.25) = −1', 'red'], ['error node', '', '0.5', 'orange']] as const).map(([t, s, e, tone], i) => {
      const y = 8 + i * 70;
      const ly = y + 27 + (79 + i * 18 - y) * 0.4; // height of the arrow at x = 400
      return (
        <g key={t}>
          <Box x={20} y={y} w={220} h={54} t={t} sub={s || undefined} tone={tone === 'red' ? 'gray' : tone} dash={tone === 'orange'} size={16} />
          <Arrow pts={[[246, y + 27], [630, 106 + i * 18]]} color={TONES[tone].stroke} width={3} dash={tone === 'orange' ? '6 5' : undefined} />
          <rect x={400 - e.length * 4.6 - 8} y={ly - 14} width={e.length * 9.2 + 16} height={28} fill="#FFFFFF" />
          <T x={400} y={ly + 6} size={16} weight={800} color={TONES[tone].text}>{e}</T>
        </g>
      );
    })}
    <Box x={638} y={90} w={242} h={86} t={'nói "D_"'} sub="1.5 + 2 − 1 + 0.5 = 3" tone="blue" size={20} strong />
    <Note y={308}>Số chỉ để minh họa. D_ nghĩa là chữ cái đầu là D. Tổng phải vượt ngưỡng thì feature mới bật</Note>
  </Fig>
);

const DagFig = () => {
  const n = (x: number, y: number, t: string, tone: ToneName = 'blue'): Node => ({ x, y, w: 140, t, tone });
  return (
    <Fig h={392} label="Digital, Analytics, Group đẩy ba chữ cái D, A, G. D và A ghép thành DA_, rồi cùng _G thành DAG">
      <Graph
        nodes={{
          D: n(130, 306, 'Digital', 'gray'), A: n(330, 306, 'Analytics', 'gray'), G: n(530, 306, 'Group', 'gray'),
          d: n(130, 228, 'nói "D_"'), a: n(330, 228, 'nói "_A"'), g: n(530, 228, 'nói "_G"'),
          da: n(230, 150, 'nói "DA_"'), dag: n(380, 74, 'nói "DAG"'), out: { ...n(380, 2, 'DAG'), h: 40, strong: true },
        }}
        links={[['D', 'd'], ['A', 'a'], ['G', 'g'], ['d', 'da'], ['a', 'da'], ['da', 'dag'], ['g', 'dag'], ['dag', 'out']].map(([from, to]) => ({ from, to, tone: 'blue' as const }))}
      />
      <T x={700} y={334} anchor="start" color={MUTED}>từ trong tên</T>
      <T x={700} y={256} anchor="start" color={MUTED}>từng chữ cái</T>
      <T x={700} y={178} anchor="start" color={MUTED}>ghép lại</T>
      <Note y={384}>Đã lược bớt nhóm "đang viết tên tắt" và vài cạnh</Note>
    </Fig>
  );
};

const PERTURB = [[0, 0.77, 0.44, 0], [0.82, 0, 0.42, 0], [0.89, 0.66, 0, 0]];
const PerturbFig = () => (
  <Fig h={236} label="Đẩy ngược Digital thì nói D_ còn 0, đẩy ngược Analytics thì nói _A còn 0, đẩy ngược Group thì nói _G còn 0. Cả ba lần nói DAG đều còn 0">
    <Grid x={300} y={34} rows={3} cols={4} cw={120} ch={44} gap={7} size={17} colLabels={['nói "D_"', 'nói "_A"', 'nói "_G"', 'nói "DAG"']} rowLabels={['đẩy ngược Digital', 'đẩy ngược Analytics', 'đẩy ngược Group']} cell={(i, j) => {
      const v = PERTURB[i][j];
      return { t: v.toFixed(2), fill: v ? heat(v * 0.6) : TONES.orange.fill, color: v ? '#0F172A' : TONES.orange.text, ring: i === j ? TONES.orange.stroke : undefined };
    }} />
    <Note y={208}>Phần độ mạnh còn lại so với lúc đầu, 1 là không đổi. Hai ô khác ở cột "_G" cũng giảm hơn nửa.</Note>
    <Note y={228}>Theo nhóm tác giả, can thiệp nhìn chung khớp với đồ thị, nhưng có chỗ lệch</Note>
  </Fig>
);

const sally = sentenceParts(['visiting', 'Aunt', 'Sally', '.', 'Whenever', 'I', 'was', 'feeling', 'sad', ',', 'Aunt']);
const SallyFig = () => {
  const [a, b] = [sally.tokenX(2), 830];
  return (
    <Fig h={300} label="Đồ thị cho thấy Sally đến từ Sally phía trước. Nó bỏ qua bước tìm chữ đứng sau Aunt lần trước">
      <path d={`M ${a} 122 C ${a} 30 ${b} 30 ${b} 108`} fill="none" stroke={DEEP_BLUE} strokeWidth={4} />
      <Arrow pts={[[b, 104], [b, 118]]} color={DEEP_BLUE} width={4} />
      <T x={(a + b) / 2} y={36} size={17} weight={800} color={DEEP_BLUE}>đồ thị cho thấy</T>
      <sally.SentenceRow y={126} tones={{ 1: 'orange', 2: 'blue', 10: 'orange' }} />
      <Box x={778} y={122} w={104} h={42} t="Sally" tone="blue" size={18} strong />
      <sally.Look from={10} to={1} y={160} h={84} w={3} tone="orange" below />
      <T x={(sally.tokenX(1) + sally.tokenX(10)) / 2} y={250} size={16} weight={800} color={TONES.orange.text}>đồ thị bỏ qua việc tìm chữ đứng sau "Aunt" lần trước</T>
      <Note y={290}>I always loved visiting Aunt Sally. Whenever I was feeling sad, Aunt</Note>
    </Fig>
  );
};

export const GRAPH_SLIDES = {
  'ag-acronym': slide(<>Mô hình 18 lớp viết tiếp tên viết tắt này bằng <B>"DAG"</B>. Tổ chức này không có thật, nên ta muốn biết từng chữ cái đến từ đâu.</>, <AcronymFig />),
  'ag-error': slide(<>Mô hình đã thay MLP còn sai nhiều. Khi xét đúng một câu, ta đo phần còn thiếu ở mỗi token, mỗi lớp rồi cộng bù, gọi là <B>error node</B>.</>, <ErrorNodeFig />),
  'ag-frozen': slide(<>Attention cũng được giữ y như lúc mô hình gốc đọc câu này. Nhờ vậy nguồn mạnh gấp đôi thì phần chép sang <B>cũng gấp đôi</B>.</>, <FrozenFig />),
  'ag-edge': slide(<>Bây giờ độ mạnh của một feature tách được thành các <B>cạnh</B> đi vào nó. Mỗi cạnh bằng độ mạnh của nguồn nhân một trọng số.</>, <EdgeFig />),
  'ag-prune': slide(<>Đồ thị đầy đủ có thể có tới hàng triệu cạnh. Người ta bỏ các nút ít ảnh hưởng tới câu trả lời, và chấp nhận <B>giải thích được ít hơn</B>.</>, (
    <div>
      <Table size={17} head={['Mức cắt', 'Số nút còn lại', 'Phần giải thích được']} rows={[['Nhẹ, 0.95', '236', '0.87'], ['0.9', '137', '0.83'], ['Mặc định, 0.8', <Hot key="n">55</Hot>, <Hot key="s">0.70</Hot>], ['Mạnh, 0.7', '27', '0.58']]} />
      <TableNote>Đo ở một câu khác. Phần thiếu là của error node và các nút đã bỏ. Ameisen và cộng sự, 2025</TableNote>
    </div>
  )),
  'ag-dag': slide(<>Các feature cùng vai được <B>gộp bằng tay</B> thành một ô, gọi là supernode. Digital, Analytics và Group mỗi từ đẩy chữ cái đầu của nó, rồi ba chữ cái ghép lại.</>, <DagFig />),
  'ag-test': slide(<>Đồ thị mô tả bản thay thế nên mới là giả thuyết. Đẩy ngược nhóm của một từ trong <B>mô hình gốc</B> thì chữ cái của từ đó tắt, và nhóm nói "DAG" ở sau cũng tắt.</>, <PerturbFig />),
  'ag-attention': slide(<>Câu này là việc của induction head. Đồ thị chỉ ghi "Sally" đến từ "Sally" phía trước. <B>Vì sao nhìn vào đó</B> thì không có, vì attention đã bị giữ nguyên.</>, <SallyFig />),
  'ag-quarter': slide(<>Nhóm tác giả thấy đồ thị cho họ hiểu biết thỏa đáng ở <B>khoảng một phần tư</B> số câu đã thử. Các ví dụ được đăng đều là những lần thành công.</>, (
    <div>
      <Table size={16} head={['Loại câu', 'Vì sao khó']} rows={[
        ['Có từ hiếm hoặc chữ bị làm rối', 'đồ thị đầy error node'],
        ['Dài hơn khoảng một trăm token', 'chưa chạy được ở độ dài đó'],
        ['Chép lại một từ phía trước', 'chỉ thấy một cạnh nối thẳng'],
        ['Hỏi vì sao mô hình không làm gì đó', 'feature không bật thì không có trong đồ thị'],
      ]} />
      <TableNote>Claude 3.5 Haiku, Lindsey và cộng sự, 2025. Đọc một đồ thị có thể mất hơn một giờ</TableNote>
    </div>
  )),
  'ag-sources': slide(<>Cammarata (2026) vẽ attribution graph từ <B>chính các neuron</B> của Qwen3-32B. Cách này không cần bản thay thế nên không có phần dựng lại sai.</>, (
    <Sources items={[
      ['Ameisen và cộng sự, 2025', 'Circuit Tracing, Revealing Computational Graphs in Language Models'],
      ['Lindsey và cộng sự, 2025', 'On the Biology of a Large Language Model'],
      ['Cammarata, 2026', 'Neural Networks Are Already Clean'],
    ]} />
  )),
};

// ── 7.3 Two-step reasoning ──

const RoutesFig = () => (
  <Fig h={262} label="Fact, the capital of the state containing Dallas is, trả lời Austin 98%. Hai bước là Dallas, Texas, Austin. Đường tắt là Dallas thẳng tới Austin">
    <T x={36} y={34} anchor="start" size={18} weight={600}>Fact: the capital of the state containing Dallas is</T>
    <Arrow pts={[[560, 28], [702, 28]]} />
    <Box x={710} y={4} w={150} h={48} t="Austin" sub="98%" tone="blue" size={16} strong />
    <Note x={246} y={62}>Thủ phủ của bang có thành phố Dallas là</Note>
    {([['hai bước', 104], ['đường tắt', 188]] as const).map(([t, y], i) => (
      <g key={t}>
        <T x={36} y={y + 30} anchor="start" size={17} weight={800} color={i ? MUTED : DEEP_BLUE}>{t}</T>
        <Box x={170} y={y} w={150} h={48} t="Dallas" size={18} />
        {i ? <Arrow pts={[[326, y + 24], [702, y + 24]]} width={3} dash="7 6" /> : (
          <>
            <Arrow pts={[[326, y + 24], [432, y + 24]]} color={DEEP_BLUE} width={3.4} />
            <Box x={440} y={y} w={150} h={48} t="Texas" tone="blue" size={18} />
            <Arrow pts={[[596, y + 24], [702, y + 24]]} color={DEEP_BLUE} width={3.4} />
          </>
        )}
        <Box x={710} y={y} w={150} h={48} t="Austin" size={18} />
      </g>
    ))}
  </Fig>
);

const DallasFig = () => (
  <Fig h={344} label="Dallas bật Texas, capital bật nói tên thủ phủ, hai nhóm cùng đẩy nói Austin. Có thêm đường tắt từ Dallas">
    <Graph
      nodes={{
        capital: { x: 130, y: 258, w: 140, t: 'capital' }, state: { x: 330, y: 258, w: 140, t: 'state' }, dallas: { x: 560, y: 258, w: 140, t: 'Dallas', tone: 'blue' },
        say: { x: 210, y: 166, w: 200, t: 'nói tên thủ phủ', tone: 'sky' }, texas: { x: 560, y: 166, w: 140, t: 'Texas', tone: 'blue', strong: true },
        austin: { x: 545, y: 78, w: 170, t: 'nói "Austin"', tone: 'blue' }, out: { x: 560, y: 4, w: 140, h: 40, t: 'Austin', tone: 'blue', strong: true },
      }}
      links={[{ from: 'capital', to: 'say', tone: 'sky' }, { from: 'state', to: 'say', tone: 'sky' }, { from: 'state', to: 'texas' }, { from: 'dallas', to: 'texas', tone: 'blue' }, { from: 'texas', to: 'austin', tone: 'blue' }, { from: 'say', to: 'austin', tone: 'sky', via: [[310, 100]] }, { from: 'austin', to: 'out', tone: 'blue' }, { from: 'dallas', to: 'austin', dash: '7 6', via: [[766, 280], [766, 100]] }]}
    />
    <T x={778} y={196} anchor="start" size={16} color={MUTED}>đường tắt</T>
    <Note y={332}>Đồ thị đã rút gọn nhiều, vẽ lại từ Lindsey và cộng sự, 2025</Note>
  </Fig>
);

const InhibitFig = () => (
  <Fig h={296} label="Đẩy Dallas xuống âm 2 lần thì Texas còn 0%, nói tên thủ phủ còn 88%, nói Austin còn 0%. Từ tiếp theo là Albany 34%, Sacramento 33%, Springfield 3%">
    <Graph
      nodes={{
        capital: { x: 10, y: 206, w: 130, h: 52, t: 'capital', sub: '100%' }, state: { x: 170, y: 206, w: 130, h: 52, t: 'state', sub: '99%' }, dallas: { x: 350, y: 206, w: 140, h: 52, t: 'Dallas', sub: 'đẩy xuống −2 lần', tone: 'red' },
        say: { x: 70, y: 108, w: 180, h: 52, t: 'nói tên thủ phủ', sub: '88%', tone: 'sky' }, texas: { x: 350, y: 108, w: 140, h: 52, t: 'Texas', sub: '0%', dash: true, op: 0.55 },
        austin: { x: 335, y: 10, w: 170, h: 52, t: 'nói "Austin"', sub: '0%', dash: true, op: 0.55 },
      }}
      links={[{ from: 'capital', to: 'say', tone: 'sky' }, { from: 'state', to: 'say', tone: 'sky' }, { from: 'dallas', to: 'texas', op: 0.4 }, { from: 'texas', to: 'austin', op: 0.4 }]}
    />
    <T x={720} y={64} size={16} color={MUTED}>từ tiếp theo</T>
    <Bars x={550} y={84} labelW={120} w={170} h={30} gap={12} full={0.4} best={[0, 1]} tone="gray" bestTone="blue" fmt={(v) => `${Math.round(v * 100)}%`} items={[['Albany', 0.34], ['Sacramento', 0.33], ['Springfield', 0.03]]} />
    <Note y={288}>Phần trăm trong ô là độ mạnh còn lại so với lúc đầu. Albany là thủ phủ bang New York</Note>
  </Fig>
);

const SwapFig = () => (
  <Fig h={302} label="Texas bị đẩy xuống âm 2 lần, California được đưa vào 2 lần, mô hình trả lời Sacramento 97%">
    <Graph
      nodes={{
        capital: { x: 60, y: 208, w: 150, h: 52, t: 'capital' }, dallas: { x: 310, y: 208, w: 150, h: 52, t: 'Dallas' }, oakland: { x: 570, y: 208, w: 260, h: 52, t: 'lấy từ câu về Oakland', dash: true, tone: 'green' },
        say: { x: 40, y: 108, w: 190, h: 52, t: 'nói tên thủ phủ', sub: '91%', tone: 'sky' }, texas: { x: 310, y: 108, w: 150, h: 52, t: 'Texas', sub: 'đẩy xuống −2 lần', tone: 'red', dash: true }, cal: { x: 610, y: 108, w: 180, h: 52, t: 'California', sub: 'đưa vào +2 lần', tone: 'green' },
        out: { x: 295, y: 8, w: 180, h: 54, t: 'Sacramento', sub: '97%', tone: 'blue', strong: true },
      }}
      links={[{ from: 'capital', to: 'say', tone: 'sky' }, { from: 'dallas', to: 'texas' }, { from: 'oakland', to: 'cal', tone: 'green' }, { from: 'say', to: 'out', tone: 'sky', via: [[135, 35]] }, { from: 'cal', to: 'out', tone: 'green', via: [[700, 35]] }]}
    />
    <Note y={294}>Sacramento là thủ phủ bang California</Note>
  </Fig>
);

const MissingFig = () => (
  <Fig h={246} label="Năm feature Texas đã tìm thấy bị đẩy xuống âm, ba feature chưa tìm thấy vẫn đẩy về Austin">
    {Array.from({ length: 8 }, (_, i) => {
      const [x, miss] = [155 + i * 84, i > 4];
      return (
        <g key={i}>
          <circle cx={x} cy={62} r={22} fill={TONES[miss ? 'orange' : 'red'].fill} stroke={TONES[miss ? 'orange' : 'red'].stroke} strokeWidth={2.4} strokeDasharray={miss ? '5 4' : undefined} />
          <Arrow pts={[[x, 90], [450 + (x - 450) * 0.22, 158]]} color={TONES[miss ? 'orange' : 'red'].stroke} width={2.4} op={miss ? 1 : 0.5} />
        </g>
      );
    })}
    <T x={323} y={24} size={16} color={TONES.red.text}>tìm thấy, đẩy xuống âm</T>
    <T x={659} y={24} size={16} color={TONES.orange.text}>chưa tìm thấy, vẫn đẩy</T>
    <Box x={350} y={166} w={200} h={46} t='nói "Austin"' size={18} />
    <Note y={238}>Số vòng tròn chỉ để minh họa</Note>
  </Fig>
);

export const TWO_STEP_SLIDES = {
  'ts-ask': slide(<>Claude 3.5 Haiku viết tiếp câu này bằng <B>"Austin"</B>. Nó có tìm ra bang Texas trước không, hay chỉ nhớ thẳng từ Dallas sang Austin?</>, <RoutesFig />),
  'ts-groups': slide(<>Vẽ attribution graph cho câu này rồi gộp các feature cùng vai. Có một nhóm nói về <B>Texas</B>, dù chữ "Texas" không hề có trong câu.</>, (
    <Table size={16} head={['Nhóm', 'Bật ở đâu hoặc đẩy từ nào']} rows={[
      [<Hot key="t">Texas</Hot>, 'nhiều ngữ cảnh về bang Texas, không riêng thành phố nào'],
      ['capital', 'chữ "capital", và cả từ thủ đô trong nhiều tiếng khác'],
      ['nói tên thủ phủ', 'đẩy tên thủ phủ của nhiều bang và thủ đô của nước'],
      ['nói "Austin"', 'đẩy chữ "Austin"'],
    ]} />
  )),
  'ts-path': slide(<>"Dallas" bật nhóm Texas, "capital" bật nhóm nói tên thủ phủ, và <B>hai nhóm cùng đẩy</B> Austin. Đồ thị cũng có một đường tắt từ Dallas.</>, <DallasFig />),
  'ts-inhibit': slide(<>Đẩy nhóm Dallas xuống giá trị âm trong mô hình gốc. Nhóm Texas <B>tắt hẳn</B>, còn nhóm nói tên thủ phủ vẫn mạnh, nên mô hình nói tên thủ phủ của bang khác.</>, <InhibitFig />),
  'ts-each': slide(<>Làm lại với từng nhóm còn lại. Mất nhóm nói tên thủ phủ thì mô hình nói tên <B>bang</B>, còn mất Texas thì nó không còn chắc từ nào.</>, (
    <div>
      <Table size={16} head={['Ức chế nhóm', 'Texas còn', 'Nói tên thủ phủ còn', 'Từ đứng đầu']} rows={[
        ['Dallas', '0%', '88%', 'Albany 34%'],
        ['Texas', 'bị ức chế', '100%', <Hot key="b" tone="orange">một ô trống 11%, Austin còn 6%</Hot>],
        ['nói tên thủ phủ', '91%', 'bị ức chế', <Hot key="s">Texas 76%</Hot>],
        ['capital', '67%', '5%', <Hot key="c">Texas 66%</Hot>],
        ['state', '64%', '76%', 'Austin 91%'],
      ]} />
      <TableNote>Chưa can thiệp thì Austin 98%. Mỗi nhóm bị đẩy xuống âm 2 lần. Ô trống là token không hiện chữ</TableNote>
    </div>
  )),
  'ts-swap': slide(<>Ở câu tương tự về Oakland, mô hình bật nhóm California. Ức chế Texas trong câu Dallas rồi <B>đưa California vào</B>, mô hình trả lời "Sacramento".</>, <SwapFig />),
  'ts-places': slide(<>Cả năm nơi được thử đều cho <B>đúng thủ phủ hoặc thủ đô</B> của nó. Nơi không phải bang của Mỹ thì phải đẩy mạnh hơn.</>, (
    <div>
      <Table size={16} head={['Thay Texas bằng', 'Mức đưa vào', 'Trả lời']} rows={[
        ['California', '+2 lần', 'Sacramento 97%'],
        ['Georgia', '+2 lần', 'Atlanta 78%'],
        ['British Columbia, Canada', <Hot key="1" tone="orange">+8 lần</Hot>, 'Victoria 92%'],
        ['Trung Quốc', <Hot key="2" tone="orange">+8 lần</Hot>, 'Bắc Kinh 66%'],
        ['Đế quốc Byzantine', <Hot key="3" tone="orange">+8 lần</Hot>, 'Constantinople 93%'],
      ]} />
      <TableNote>Nhóm tác giả đoán rằng feature không phải bang khớp kém tự nhiên hơn với phần còn lại của circuit</TableNote>
    </div>
  )),
  'ts-strong': slide(<>Tắt về 0 thường chưa đủ để câu trả lời đổi, nên phải đẩy xuống âm. Một lý do có thể là mỗi nhóm được gộp <B>còn thiếu</B> feature cùng vai.</>, <MissingFig />),
  'ts-scope': slide(<>Ở câu này, suy luận hai bước <B>có thật và chạy cùng đường tắt</B>. Chưa thể nói mô hình luôn làm vậy ở câu khác.</>, (
    <div>
      <Table size={16} head={['Điều', 'Bằng chứng']} rows={[
        ['Câu Dallas có bước Texas ở giữa', <Hot key="y">có, ức chế và thay thế đều khớp</Hot>],
        ['Có cả đường tắt', 'có cạnh trong đồ thị'],
        ['Mọi câu hai bước đều như vậy', <Hot key="n" tone="orange">chưa biết, nhóm tác giả không khẳng định</Hot>],
      ]} />
      <TableNote>Yang và cộng sự (2024) thử nhiều loại câu trên các mô hình khác. Có loại thấy dấu vết hai bước ở hơn 80% số câu, nhưng tính trung bình thì bằng chứng cho bước thứ hai chỉ vừa phải</TableNote>
    </div>
  )),
  'ts-sources': slide(<>Mọi số về Dallas lấy từ <B>hai hình can thiệp</B> của bài thứ nhất, trên Claude 3.5 Haiku. Khóa học không đo lại.</>, (
    <Sources items={[
      ['Lindsey và cộng sự, 2025', 'On the Biology of a Large Language Model'],
      ['Ameisen và cộng sự, 2025', 'Circuit Tracing, Revealing Computational Graphs in Language Models'],
      ['Yang và cộng sự, 2024', 'Do Large Language Models Latently Perform Multi-Hop Reasoning'],
    ]} />
  )),
};

// ── 7.4 Planning and arithmetic ──

const PoemFig = () => (
  <Fig h={250} label="He saw a carrot and had to grab it, His hunger was like a starving rabbit. Chọn vần ở cuối dòng, hay ngay từ đầu dòng">
    <T x={450} y={28} size={20} weight={600}>He saw a carrot and had to <tspan fontWeight={800} fill={DEEP_BLUE}>grab it</tspan>,</T>
    <T x={450} y={60} size={20} weight={600}>His hunger was like a starving <tspan fontWeight={800} fill={DEEP_BLUE}>rabbit</tspan></T>
    <Note y={90}>Cậu thấy củ cà rốt và phải chộp lấy. Cơn đói của cậu như một con thỏ đói lả</Note>
    {([['chọn ở cuối dòng', 730, 142], ['chọn trước khi viết dòng hai', 300, 196]] as const).map(([t, x, y]) => (
      <g key={t}>
        <T x={270} y={y + 6} anchor="end" size={16}>{t}</T>
        <path d={`M 300 ${y} H 730`} stroke="#CBD5E1" strokeWidth={5} strokeLinecap="round" />
        <circle cx={x} cy={y} r={11} fill={DEEP_BLUE} />
      </g>
    ))}
    <T x={300} y={236} size={15} color={MUTED}>dấu xuống dòng</T>
    <T x={730} y={236} size={15} color={MUTED}>"rabbit"</T>
  </Fig>
);

const plan = sentenceParts(['grab', 'it', ',', '↵', 'His', 'hunger', 'was', 'like', 'a', 'starving']);
const PlanFig = () => {
  const [nl, last] = [plan.tokenX(3), plan.tokenX(9)];
  return (
    <Fig h={344} label="Ở dấu xuống dòng, feature vần với it bật rabbit và habit. Rabbit đẩy feature nói rabbit ở token cuối">
      <Graph
        nodes={{
          rhyme: { x: nl - 100, y: 196, w: 200, t: 'vần với "it"', tone: 'sky' },
          rabbit: { x: nl - 142, y: 110, w: 130, t: 'rabbit', tone: 'blue', strong: true }, habit: { x: nl + 12, y: 110, w: 130, t: 'habit', tone: 'blue' },
          say: { x: last - 80, y: 24, w: 160, t: 'nói "rabbit"', tone: 'blue' }, out: { x: 770, y: 24, w: 116, t: 'rabbit', tone: 'blue', strong: true },
        }}
        links={[{ from: 'rhyme', to: 'rabbit', tone: 'blue' }, { from: 'rhyme', to: 'habit', tone: 'blue' }, { from: 'rabbit', to: 'say', tone: 'blue', via: [[nl - 77, 46]] }, { from: 'say', to: 'out', tone: 'blue', via: [[last + 90, 46]] }]}
      />
      <plan.SentenceRow y={276} tones={{ 1: 'sky', 3: 'blue', 9: 'blue' }} />
      <Arrow pts={[[plan.tokenX(1), 272], [plan.tokenX(1), 246]]} color={TONES.sky.stroke} width={3} />
      <Arrow pts={[[last, 272], [last, 74]]} width={2.2} />
      <Note y={336}>↵ là dấu xuống dòng</Note>
    </Fig>
  );
};

const poem = sentenceParts(['He', 'saw', 'a', 'car', 'rot', 'and', 'had', 'to', 'grab', 'it', ',', '↵', 'His', 'hunger', 'was', 'like', 'a', 'star', 'ving']);
const WhereFig = () => (
  <Fig h={258} label="Can thiệp ở từng token. Chỉ ở dấu xuống dòng thì xác suất từ cuối là green lên khoảng 0.98, ở token khác gần 0">
    <T x={450} y={16} color={MUTED}>xác suất từ cuối là "green"</T>
    <path d="M 50 184 H 850" stroke="#94A3B8" strokeWidth={1.8} />
    {Array.from({ length: 19 }, (_, i) => (i === 11
      ? <rect key={i} x={poem.tokenX(i) - 13} y={38} width={26} height={146} rx={5} fill={DEEP_BLUE} opacity={0.8} />
      : <rect key={i} x={poem.tokenX(i) - 8} y={181} width={16} height={3} fill="#94A3B8" />))}
    <T x={poem.tokenX(11) + 22} y={56} anchor="start" size={18} weight={800} color={DEEP_BLUE}>khoảng 0.98</T>
    <poem.SentenceRow y={192} tones={{ 11: 'blue' }} />
    <Note y={250}>Đọc bằng mắt từ hình của Lindsey và cộng sự, 2025. Các token trước "He" cũng gần 0</Note>
  </Fig>
);

const RewriteFig = () => (
  <Fig h={222} label="Không can thiệp thì viết like a starving rabbit. Ức chế rabbit thì viết a powerful habit">
    {([['không can thiệp', 'like a starving', 'rabbit', '100%', 'gray'], ['ức chế "rabbit"', 'a powerful', 'habit', '0%', 'red']] as const).map(([t, mid, end, c, tone], i) => {
      const y = 50 + i * 80;
      return (
        <g key={t}>
          <T x={176} y={y + 30} anchor="end" size={16} weight={800} color={TONES[tone].text}>{t}</T>
          <Box x={194} y={y} w={160} h={48} t="His hunger was" size={16} tone="gray" />
          <Box x={364} y={y} w={170} h={48} t={mid} size={16} tone="sky" />
          <Box x={544} y={y} w={104} h={48} t={end} size={17} tone="blue" strong />
          <T x={770} y={y + 31} size={19} weight={800} color={i ? TONES.red.text : DEEP_BLUE}>{c}</T>
        </g>
      );
    })}
    <T x={770} y={30} size={15} color={MUTED}>nhóm so sánh, "like a"</T>
    <Note y={212}>Câu dưới nghĩa là "Cơn đói của cậu là một thói quen mạnh mẽ"</Note>
  </Fig>
);

const SumFig = () => {
  const px = (v: number) => 180 + (v - 80) * 21;
  return (
    <Fig h={352} label="Đường ước lượng cho tổng khoảng 92, đường chữ số cuối cho tận cùng 5. Trong vùng quanh 92 chỉ có 95 tận cùng 5">
      {([[4, 'sky', 'khoảng 36', 'khoảng 60', 'khoảng 36 + khoảng 60', 'tổng khoảng 92'], [124, 'blue', 'tận cùng 6', 'tận cùng 9', 'tận cùng 6 + tận cùng 9', 'tổng tận cùng 5']] as const).map(([y, tone, a, b, c, d]) => (
        <g key={d}>
          <Box x={10} y={y} w={130} h={42} t={a} tone={tone} size={16} />
          <Box x={10} y={y + 52} w={130} h={42} t={b} tone={tone} size={16} />
          <Arrow pts={[[146, y + 21], [212, y + 42]]} color={TONES[tone].stroke} width={3} />
          <Arrow pts={[[146, y + 73], [212, y + 52]]} color={TONES[tone].stroke} width={3} />
          <Box x={220} y={y + 24} w={230} h={46} t={c} tone={tone} size={16} />
          <Arrow pts={[[456, y + 47], [512, y + 47]]} color={TONES[tone].stroke} width={3} />
          <Box x={520} y={y + 24} w={170} h={46} t={d} tone={tone} size={17} />
          <Arrow pts={[[696, y + 47], [762, y < 50 ? 100 : 124]]} color={TONES[tone].stroke} width={3} />
        </g>
      ))}
      <Box x={770} y={82} w={116} h={60} t="95" tone="blue" size={24} strong />
      <rect x={px(87)} y={252} width={px(97) - px(87)} height={34} rx={8} fill={TONES.sky.fill} />
      <T x={px(97) + 10} y={262} anchor="start" size={14} weight={600} color={TONES.sky.text}>khoảng 92</T>
      <path d={`M ${px(80)} 286 H ${px(108)}`} stroke="#94A3B8" strokeWidth={2} />
      {[85, 95, 105].map((v) => (
        <g key={v}>
          <circle cx={px(v)} cy={286} r={v === 95 ? 11 : 7} fill={v === 95 ? DEEP_BLUE : '#94A3B8'} />
          <T x={px(v)} y={316} size={16} weight={v === 95 ? 800 : 600} color={v === 95 ? DEEP_BLUE : MUTED}>{v}</T>
        </g>
      ))}
      <Note y={344}>Độ rộng của vùng "khoảng 92" chỉ để minh họa. Hai đường ước lượng của paper được gộp làm một</Note>
    </Fig>
  );
};

const DIGITS = [[0, 0, 0.9, 0.51], [0, 0, 1.03, 0.68]];
const DigitFig = () => (
  <Fig h={214} label="Ức chế tận cùng 6 thì đường chữ số cuối còn 0, đường ước lượng còn 0.90 và 0.51, trả lời 98. Ức chế tận cùng 9 thì 0, 0, 1.03, 0.68, trả lời 91">
    <T x={356} y={18} size={15} weight={800} color={DEEP_BLUE}>đường chữ số cuối</T>
    <T x={612} y={18} size={15} weight={800} color={TONES.sky.text}>đường ước lượng</T>
    <Grid x={232} y={56} rows={2} cols={4} cw={120} ch={50} gap={8} size={18} colLabels={['bảng 6 + 9', 'tận cùng 5', 'bảng 36 + 60', 'khoảng 92']} rowLabels={['ức chế "tận cùng 6"', 'ức chế "tận cùng 9"']} cell={(i, j) => {
      const v = DIGITS[i][j];
      return { t: v.toFixed(2), fill: v ? heat(Math.min(v, 1) * 0.6) : TONES.orange.fill, color: v ? '#0F172A' : TONES.orange.text };
    }} />
    <T x={818} y={46} size={14}>trả lời</T>
    {['98', '91'].map((t, i) => <Box key={t} x={768} y={56 + i * 58} w={100} h={50} t={t} tone="orange" size={21} strong />)}
    <Note y={184}>Phần độ mạnh còn lại so với lúc đầu, 1 là không đổi.</Note>
    <Note y={204}>Hai đường tách nhau khá rõ nhưng chưa hoàn toàn, vì "khoảng 92" cũng giảm</Note>
  </Fig>
);

export const PLAN_SLIDES = {
  'pa-poem': slide(<>Claude 3.5 Haiku viết dòng thơ thứ hai và kết thúc bằng "rabbit", vần với "grab it". Nó <B>chọn vần lúc nào</B>, khi tới cuối dòng hay từ trước?</>, <PoemFig />),
  'pa-newline': slide(<>Feature của "rabbit" và "habit" đã bật ở <B>dấu xuống dòng</B>, trước khi dòng hai bắt đầu. Chúng do nhóm feature về vần "it" bật lên.</>, <PlanFig />),
  'pa-remove': slide(<>Giữ nguyên dòng "His hunger was like a starving" và chỉ can thiệp ở dấu xuống dòng. Ức chế "rabbit" thì từ cuối <B>đổi sang "habit"</B>.</>, (
    <div>
      <Table size={17} head={['Can thiệp ở dấu xuống dòng', 'Từ cuối']} rows={[
        ['Không can thiệp', 'rabbit 81%, habit 19%'],
        ['Ức chế "rabbit"', <Hot key="h">habit 95%, rabbit 2%</Hot>],
        ['Ức chế "rabbit" và "habit"', '"crab, it" 7%, rat 6%, savage 3%, bandit 3%'],
        ['Ức chế cả nhóm vần "it"', <Hot key="j" tone="orange">jaguar 35%, cobra 21%</Hot>],
      ]} />
      <TableNote>Hai từ ở hàng cuối không còn vần với "grab it"</TableNote>
    </div>
  )),
  'pa-where': slide(<>Thử ức chế "rabbit", "habit" và đưa "green" vào ở <B>từng token</B> của câu. Chỉ khi làm ở dấu xuống dòng thì từ cuối mới thành "green".</>, <WhereFig />),
  'pa-rewrite': slide(<>Để mô hình tự viết tiếp từ "His hunger was". Khi "rabbit" bị ức chế, nó đổi cả <B>đoạn giữa câu</B> để kết thúc bằng "habit".</>, <RewriteFig />),
  'pa-half': slide(<>Nhóm tác giả chỉ thấy feature của từ định viết ở <B>khoảng một nửa</B> số bài thơ. Khi họ tự đưa một từ vào, mô hình viết theo ở 70% số lần.</>, (
    <div>
      <Table size={17} head={['Câu hỏi', 'Kết quả']} rows={[['Có feature của từ định viết', 'khoảng một nửa số bài đã xem'], ['Đưa "rabbit" hoặc "green" vào 25 bài', <Hot key="h">70% dòng kết thúc bằng từ đó</Hot>]]} />
      <TableNote>Nửa còn lại có thể do mô hình không lên kế hoạch, hoặc do bộ transcoder thiếu feature của từ đó</TableNote>
    </div>
  )),
  'pa-sum': slide(<>Ở "calc: 36+59=", mô hình chạy <B>hai đường song song</B>. Một đường ước lượng tổng, đường kia nhớ sẵn rằng 6 cộng 9 thì tận cùng là 5.</>, <SumFig />),
  'pa-digit': slide(<>Ức chế một trong hai feature về chữ số cuối thì câu trả lời vẫn ở gần 95, chỉ <B>chữ số cuối bị sai</B>.</>, <DigitFig />),
  'pa-story': slide(<>Hỏi cách tính, Claude kể đúng <B>cách học ở trường</B>. Nhưng ở câu hỏi đó, bên trong vẫn là các feature của hai đường vừa thấy.</>, (
    <div>
      <Compare cols={[
        { t: 'Claude kể', tone: 'gray', rows: [['Hàng đơn vị', '6 + 9 = 15, nhớ 1'], ['Hàng chục', '3 + 5 + 1 = 9'], ['Kết quả', '95']] },
        { t: 'Đồ thị cho thấy', tone: 'blue', rows: [['Đường ước lượng', 'tổng khoảng 92'], ['Đường chữ số cuối', 'tận cùng là 5'], ['Kết quả', '95']] },
      ]} />
      <TableNote>Nhóm tác giả giải thích rằng mô hình học cách kể từ lời giải trong dữ liệu train, còn cách tính thì hình thành riêng</TableNote>
    </div>
  )),
  'pa-sources': slide(<>Nhóm tác giả <B>không khẳng định</B> mô hình luôn lên kế hoạch hay luôn cộng như vậy. Họ chỉ cho thấy các cơ chế này có mặt trong những câu đã xem.</>, (
    <Sources items={[
      ['Lindsey và cộng sự, 2025', 'On the Biology of a Large Language Model'],
      ['Ameisen và cộng sự, 2025', 'Circuit Tracing, Revealing Computational Graphs in Language Models'],
    ]} />
  )),
};
