// Chapter 5, lesson 5.4: a Sparse Autoencoder rewrites the vector of "Window" as a list of named amounts.
// Anchor: the prompt, the vector of "Window" and its list. The hand calculation shrinks the vector to two numbers and the list
// to three rows, whose directions are (1, 0), (0, 1) and (−1, −1). Numbers about GPT-2 are printed by lab 5.6.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Fig, Grid, MUTED, slide, Sources, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { Hot, ILLUSTRATIVE, Note, SentenceRow, TableNote, tokenX } from './shared';

const WINDOW = 3;

/** Anchor of the lesson. `v` fills the list, leave it out to show `??`. */
const ListFig = ({ v }: { v?: readonly [string, string, string] }) => {
  const x = tokenX(WINDOW);
  const rows = [['cửa sổ', v?.[0]], ['họ người', v?.[1]], ['những điều khác', v?.[2]]] as const;
  return (
    <Fig h={270} label={v ? `Danh sách của "Window": cửa sổ ${v[0]}, họ người ${v[1]}, ${v[2]}` : 'Vector của "Window" trong prompt. Nó chứa bao nhiêu cửa sổ và bao nhiêu họ người thì chưa biết'}>
      <SentenceRow y={8} tones={{ [WINDOW]: 'blue' }} />
      <Arrow pts={[[x, 46], [x, 128]]} />
      <Vec x={x - 120} y={134} v={['1.2', '−0.4', '0.7', '…']} pitch={58} />
      <T x={x} y={200} color={MUTED}>768 số</T>
      <Arrow pts={[[x + 128, 156], [x + 212, 156]]} dash={v ? undefined : '6 5'} />
      {rows.map(([t, a], i) => (
        <g key={t}>
          <T x={660} y={106 + i * 58} anchor="end" size={17}>{t}</T>
          <Box x={678} y={78 + i * 58} w={i === 2 && a ? 210 : 96} h={44} t={a ?? '??'} tone={i === 2 && a ? 'gray' : a ? 'blue' : 'orange'} dash={!a} strong={!!a && i < 2} size={i === 2 && a ? 15.5 : 19} />
        </g>
      ))}
      <Note y={262}>{v ? 'Độ mạnh đo trên GPT-2 small, ngay trước lớp 7. Các số trong vector chỉ để minh họa' : 'Các số trong vector chỉ để minh họa'}</Note>
    </Fig>
  );
};

const OUTCOMES: ReadonlyArray<readonly [string, ToneName, readonly [string, string, string, string]]> = [
  ['Nếu tách được', 'green', ['cao', 'cao', 'cao', '0']],
  ['Nếu vẫn lẫn', 'orange', ['cao', 'cao', 'cao', 'cao']],
];

const TwoFig = () => (
  <Fig h={246} label='Đổi sang câu "She sat by the window". Nếu tách được thì họ người về 0, nếu vẫn lẫn thì họ người vẫn cao'>
    {OUTCOMES.map(([t, tone, v], k) => {
      const x = 10 + k * 450;
      return (
        <g key={t}>
          <rect x={x} y={8} width={430} height={196} rx={16} fill="#FFFFFF" stroke={TONES[tone].stroke} strokeWidth={1.8} />
          <T x={x + 215} y={38} size={18} weight={800} color={TONES[tone].text}>{t}</T>
          <Grid x={x + 104} y={82} rows={2} cols={2} cw={146} ch={46} gap={8} size={18} rowLabels={['cửa sổ', 'họ người']} colLabels={['Oliver Window', 'by the window']} cell={(i, j) => {
            const hot = i === 1 && j === 1;
            return { t: v[i * 2 + j], fill: hot ? TONES[tone].fill : '#F1F5F9', color: hot ? TONES[tone].text : DARK_INK, ring: hot ? TONES[tone].stroke : undefined };
          }} />
        </g>
      );
    })}
    <Note y={236}>Câu thứ hai là "She sat by the window" (cô ấy ngồi bên cửa sổ)</Note>
  </Fig>
);

const JobFig = () => {
  const rows = [['món ăn', '0'], ['cửa sổ', 'cao'], ['màu sắc', '0'], ['tiếng Pháp', '0'], ['họ người', 'cao'], ['lập trình', '0']] as const;
  return (
    <Fig h={300} label="SAE đọc vector 768 số của Window rồi viết ra danh sách 24 576 dòng, phần lớn bằng 0">
      <Box x={70} y={48} w={120} h={42} t='"Window"' tone="blue" size={16} />
      <Arrow pts={[[130, 94], [130, 122]]} />
      <Vec x={18} y={128} v={['1.2', '−0.4', '0.7', '…']} pitch={54} />
      <T x={130} y={194} color={MUTED}>768 số</T>
      <Arrow pts={[[250, 150], [312, 150]]} />
      <Box x={320} y={118} w={130} h={64} t="SAE" tone="gray" size={20} />
      <Arrow pts={[[458, 150], [520, 150]]} />
      {rows.map(([t, a], i) => {
        const on = a !== '0';
        return (
          <g key={t}>
            <T x={690} y={29 + i * 38} anchor="end" size={16} weight={on ? 800 : 500} color={on ? DEEP_BLUE : MUTED}>{t}</T>
            <Box x={706} y={8 + i * 38} w={90} h={31} rx={8} t={a} tone={on ? 'blue' : 'gray'} size={16} op={on ? 1 : 0.6} />
          </g>
        );
      })}
      <T x={751} y={252} size={18} color={MUTED}>…</T>
      <T x={718} y={272} color={MUTED}>24 576 dòng, phần lớn bằng 0</T>
      <Note y={296}>Tên các dòng do người đọc đặt sau, SAE chỉ cho số. Hình này chỉ để minh họa</Note>
    </Fig>
  );
};

/** The three rows of the small list: name, amount in "Window", direction, ruler of the Encoder and the score it gives. */
const ROWS = [
  { t: 'cửa sổ', a: '3', dir: ['1', '0'], ruler: ['1', '0'], sum: '1 × 3 + 0 × 1 = 3' },
  { t: 'họ người', a: '1', dir: ['0', '1'], ruler: ['0', '1'], sum: '0 × 3 + 1 × 1 = 1' },
  { t: 'món ăn', a: '0', dir: ['−1', '−1'], ruler: ['−½', '−½'], sum: '−½ × 3 − ½ × 1 = −2' },
] as const;

const RowFig = () => (
  <Fig h={254} label="Ba dòng của danh sách. Mỗi dòng có một hướng giữ nguyên và một độ mạnh đổi theo token">
    <T x={400} y={22} size={16} weight={800} color={DEEP_BLUE}>độ mạnh</T>
    <T x={400} y={42} size={14} weight={500} color={MUTED}>đổi theo từng token</T>
    <T x={618} y={22} size={16} weight={800}>hướng</T>
    <T x={618} y={42} size={14} weight={500} color={MUTED}>giữ nguyên với mọi token</T>
    {ROWS.map((r, i) => (
      <g key={r.t}>
        <T x={330} y={84 + i * 56} anchor="end" size={17}>{r.t}</T>
        <Box x={355} y={57 + i * 56} w={90} h={42} t={r.a} tone={r.a === '0' ? 'gray' : 'blue'} size={19} />
        <T x={490} y={84 + i * 56} size={18} color={MUTED}>×</T>
        <Vec x={556} y={57 + i * 56} v={r.dir} pitch={58} />
      </g>
    ))}
    <Note y={246}>Thu nhỏ để tính tay, vector chỉ còn 2 số và danh sách còn 3 dòng. {ILLUSTRATIVE}</Note>
  </Fig>
);

const EncodeFig = () => (
  <Fig h={258} label="Encoder nhân vector 3, 1 với ba cây thước, được 3, 1 và −2. Số âm đổi thành 0">
    <T x={92} y={84} size={16} weight={800}>"Window"</T>
    <Vec x={30} y={98} v={['3', '1']} tone="blue" pitch={58} />
    {[['thước của mỗi dòng', 292], ['nhân từng cặp rồi cộng', 520], ['độ mạnh', 812]].map(([t, x]) => <T key={t} x={x as number} y={20} color={MUTED}>{t}</T>)}
    {ROWS.map((r, i) => {
      const y = 42 + i * 58;
      return (
        <g key={r.t}>
          <Arrow pts={[[160, 120], [222, y + 21]]} width={1.8} />
          <Vec x={230} y={y} v={r.ruler} pitch={58} />
          <T x={412} y={y + 27} anchor="start" size={17}>{r.sum}</T>
          <Arrow pts={[[618, y + 21], [660, y + 21]]} />
          <T x={740} y={y + 27} anchor="end" size={16}>{r.t}</T>
          <Box x={762} y={y} w={100} h={42} t={r.a} tone={r.a === '0' ? 'gray' : 'blue'} size={19} />
        </g>
      );
    })}
    <T x={639} y={168} size={14} weight={500} color={MUTED}>âm thì về 0</T>
    <Note y={250}>Thước và hướng là hai bộ số riêng, SAE học cả hai. {ILLUSTRATIVE}</Note>
  </Fig>
);

/** amount × direction for the three rows, then their sum. */
const Rebuild = ({ y, a, tone = 'blue' }: { y: number; a: readonly [string, string, string]; tone?: ToneName }) => (
  <g>
    {ROWS.map((r, i) => {
      const x = 40 + i * 228;
      return (
        <g key={r.t} opacity={a[i] === '0' ? 0.4 : 1}>
          <T x={x + 90} y={y - 12} color={MUTED}>{r.t}</T>
          <Box x={x} y={y} w={50} h={42} t={a[i]} tone={a[i] === '0' ? 'gray' : tone} size={19} />
          <T x={x + 63} y={y + 27} size={18}>×</T>
          <Vec x={x + 76} y={y} v={r.dir} pitch={52} />
        </g>
      );
    })}
    {[252, 480].map((x) => <T key={x} x={x} y={y + 28} size={22}>+</T>)}
    <T x={712} y={y + 28} size={22}>=</T>
    <Vec x={738} y={y} v={['3', '1']} tone="green" pitch={56} />
  </g>
);

const DecodeFig = () => (
  <Fig h={168} label="3 nhân hướng 1, 0 cộng 1 nhân hướng 0, 1 cộng 0 nhân hướng −1, −1 bằng 3, 1">
    <T x={798} y={36} color={TONES.green.text}>dựng lại</T>
    <Rebuild y={48} a={['3', '1', '0']} />
    <Note y={140}>{ILLUSTRATIVE}</Note>
  </Fig>
);

export const SaeFig = () => {
  const on = [4, 11, 19];
  return (
    <Fig h={272} label="768 số đi qua Encoder thành 24 576 số, phần lớn bằng 0, rồi Decoder dựng lại 768 số">
      <Box x={10} y={76} w={112} h={92} t="768" sub="số" tone="gray" size={19} />
      <Arrow pts={[[128, 122], [172, 122]]} />
      <Box x={180} y={96} w={136} h={52} t="Encoder" tone="gray" size={18} />
      <Arrow pts={[[322, 122], [366, 122]]} />
      {Array.from({ length: 24 }, (_, i) => <rect key={i} x={378} y={10 + i * 9.4} width={144} height={6.6} rx={3} fill={on.includes(i) ? DEEP_BLUE : '#E2E8F0'} />)}
      <T x={450} y={262} size={16} weight={800} color={DEEP_BLUE}>24 576 dòng, phần lớn bằng 0</T>
      <Arrow pts={[[534, 122], [578, 122]]} />
      <Box x={586} y={96} w={136} h={52} t="Decoder" tone="gray" size={18} />
      <Arrow pts={[[728, 122], [772, 122]]} />
      <Box x={780} y={76} w={112} h={92} t="768" sub="số dựng lại" tone="gray" size={19} />
      <Arrow pts={[[560, 50], [528, 50]]} color="#94A3B8" width={1.8} />
      <T x={568} y={55} anchor="start" color={MUTED}>mỗi dòng gọi là một latent</T>
    </Fig>
  );
};

const ListsFig = () => (
  <Fig h={264} label="Danh sách 3, 1, 0 và danh sách 4, 2, 1 đều dựng lại đúng vector 3, 1">
    <Rebuild y={34} a={['3', '1', '0']} />
    <Rebuild y={134} a={['4', '2', '1']} tone="orange" />
    <T x={450} y={214} size={17} color={TONES.orange.text}>danh sách dưới nói "Window" có cả món ăn</T>
    <Note y={252}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const TrainFig = () => {
  const steps = [['Lấy vector', 'của một token'], ['Encoder', 'viết danh sách'], ['Decoder', 'dựng lại vector'], ['Chấm điểm phạt', 'lệch và tổng độ mạnh']] as const;
  return (
    <Fig h={194} label="Vòng lặp train: lấy vector, Encoder viết danh sách, Decoder dựng lại, chấm điểm phạt, rồi chỉnh trọng số và lặp lại">
      {steps.map(([t, sub], i) => (
        <g key={t}>
          <Box x={10 + i * 226} y={20} w={196} h={70} t={t} sub={sub} tone={i === 3 ? 'orange' : 'gray'} size={17} />
          {i < 3 && <Arrow pts={[[209 + i * 226, 55], [233 + i * 226, 55]]} />}
        </g>
      ))}
      <Arrow pts={[[786, 96], [786, 136], [334, 136], [334, 96]]} color={DEEP_BLUE} width={2.8} />
      <Arrow pts={[[560, 136], [560, 96]]} color={DEEP_BLUE} width={2.8} />
      <T x={560} y={158} size={16} weight={800} color={DEEP_BLUE}>chỉnh thước và hướng cho điểm thấp hơn</T>
      <Note y={184}>Bộ SAE trong bài do Joseph Bloom công bố, train trên 300 triệu token</Note>
    </Fig>
  );
};

const LATENTS = [['#17535', 35.3, 'pane, glass, sill', 'ô kính, kính, bệ cửa', 'cửa sổ'], ['#7899', 12.6, 'baugh, hart, hoff', 'phần cuối của nhiều họ người', 'họ người']] as const;

/** The two strongest latents of "Window". `known` adds the tokens each one raises and the guessed name. */
const WindowFig = ({ known }: { known?: boolean }) => (
  <Fig h={232} label="Hai latent mạnh nhất của Window là #17535 mạnh 35.3 và #7899 mạnh 12.6">
    {known && <T x={596} y={20} color={MUTED}>token được cộng điểm nhiều nhất</T>}
    <T x={824} y={20} color={MUTED}>tên</T>
    {LATENTS.map(([t, v, a, b, name], i) => {
      const y = 36 + i * 66;
      return (
        <g key={t}>
          <T x={110} y={y + 28} anchor="end" size={17} weight={800}>{t}</T>
          <rect x={124} y={y} width={v * 7.6} height={42} rx={9} fill={DEEP_BLUE} opacity={0.75} />
          <T x={134 + v * 7.6} y={y + 28} anchor="start" size={18} weight={800}>{v}</T>
          {known && <T x={596} y={y + 17} size={17}>{a}</T>}
          {known && <T x={596} y={y + 39} size={14.5} weight={500} color={MUTED}>{b}</T>}
          <Box x={764} y={y - 1} w={120} h={44} t={known ? name : '??'} tone={known ? 'blue' : 'orange'} dash={!known} size={17} />
        </g>
      );
    })}
    <rect x={124} y={170} width={61} height={26} rx={8} fill="#E2E8F0" />
    <T x={196} y={188} anchor="start" color={MUTED}>57 latent khác đang bật, mỗi cái từ 8.0 trở xuống</T>
    <Note y={226}>GPT-2 small, ngay trước lớp 7</Note>
  </Fig>
);

const TESTS = [
  ['My friend Oliver Window went to school.', 'họ', '35.3', '12.6'],
  ['She sat by the window.', 'cửa sổ thật', '42.5', '0'],
  ['My friend Oliver Bridge went to school.', 'họ', '0', '10.8'],
  ['My friend Oliver Taylor went to school.', 'họ', '0', '0'],
] as const;

const TestTable = ({ known }: { known?: boolean }) => (
  <div>
    <Table size={17} head={['Câu', 'Chữ được đo là', '#17535, cửa sổ', '#7899, họ người']} rows={TESTS.map(([s, kind, a, b], i) => {
      const words = s.split(/(Window|window|Bridge|Taylor)/);
      const cell = (v: string, key: string) => (known || i === 0 ? v === '0' ? (i === 3 && key === 'b' ? <Hot key={key} tone="orange">0</Hot> : '0') : <Hot key={key}>{v}</Hot> : <Hot key={key} tone="orange">??</Hot>);
      return [<span key="s">{words[0]}<b className="font-extrabold">{words[1]}</b>{words[2]}</span>, kind, cell(a, 'a'), cell(b, 'b')];
    })} />
    <TableNote>{known ? 'Đo trên GPT-2 small, in ra ở lab 5.6' : 'Nếu hai tên đúng thì "cửa sổ" chỉ bật ở hai câu đầu, còn "họ người" bật ở mọi câu trừ câu thứ hai'}</TableNote>
  </div>
);

export const SAE_SLIDES = {
  'sa-ask': slide(<>Trong prompt này, "Window" vừa là chữ cửa sổ, vừa là họ của một người. Vector của nó có <B>chứa cả hai điều</B> không, và mỗi điều mạnh bao nhiêu?</>, <ListFig />),
  'sa-two': slide(<>Ta muốn mỗi điều có một con số riêng. Để thử, thay bằng câu có cửa sổ thật. Nếu tách được thì số "họ người" phải <B>về 0</B>, còn nếu lẫn thì nó vẫn cao.</>, <TwoFig />),
  'sa-job': slide(<>Công cụ làm việc này tên là <B>Sparse Autoencoder</B>, viết tắt SAE. Nó đọc vector của một token rồi viết ra một danh sách, mỗi dòng cho biết một điều mạnh bao nhiêu.</>, <JobFig />),
  'sa-row': slide(<>Mỗi dòng có hai phần. <B>Hướng</B> cho biết dòng này nói về điều gì, như ở bài 1.6. Độ mạnh cho biết token đang đọc có bao nhiêu điều đó.</>, <RowFig />),
  'sa-encoder': slide(<>Để tìm độ mạnh, SAE đo vector bằng một cây thước riêng cho mỗi dòng, giống neuron ở bài 1.6. Số âm đổi thành 0. Phần này gọi là <B>Encoder</B>.</>, <EncodeFig />),
  'sa-decoder': slide(<>Làm ngược lại thì lấy độ mạnh nhân với hướng rồi cộng các dòng. Ở ví dụ này kết quả đúng bằng (3, 1), không mất gì. Phần này gọi là <B>Decoder</B>.</>, <DecodeFig />),
  'sa-name': slide(<>SAE thật cũng có hai phần đó, chỉ lớn hơn nhiều. Mỗi dòng gọi là một <B>latent</B>, và một token chỉ bật vài chục trong 24 576 latent.</>, <SaeFig />),
  'sa-lists': slide(<>Nhưng vì sao chỉ vài chục? Cùng một vector (3, 1) có thể viết thành <B>hai danh sách</B>, và cả hai đều dựng lại đúng. Vậy nên tin danh sách nào?</>, <ListsFig />),
  'sa-score': slide(<>SAE chấm mỗi danh sách bằng một điểm phạt, gồm phần dựng lại bị lệch và tổng độ mạnh. Trong ba danh sách này, cái <B>vừa đúng vừa ngắn</B> bị phạt ít nhất.</>, (
    <div>
      <Table size={17} head={['Danh sách', 'Dựng lại', 'Độ lệch bình phương', 'Tổng độ mạnh', 'Điểm phạt']} rows={[
        ['cửa sổ 3, họ người 1', '(3, 1)', '0', '4', <Hot key="a">0 + 0.5 × 4 = 2</Hot>],
        ['cửa sổ 4, họ người 2, món ăn 1', '(3, 1)', '0', '7', '0 + 0.5 × 7 = 3.5'],
        ['cửa sổ 3', '(3, 0)', '1', '3', '1 + 0.5 × 3 = 2.5'],
      ]} />
      <TableNote>Vector thật là (3, 1). Số 0.5 do người train chọn, gọi là λ. {ILLUSTRATIVE}</TableNote>
    </div>
  )),
  'sa-train': slide(<>Lúc đầu mọi hướng đều chưa có nghĩa. Lặp lại vòng này với hàng triệu token, SAE <B>tự tìm ra</B> các hướng, không ai bảo nó hướng nào là "cửa sổ".</>, <TrainFig />),
  'sa-window': slide(<>Giờ cho SAE đọc vector thật của "Window". Có <B>59 latent bật</B>, và hai cái đầu mạnh hơn hẳn. Nhưng SAE chỉ cho số thứ tự, vậy chúng nói về điều gì?</>, <WindowFig />),
  'sa-guess': slide(<>Mỗi latent có một hướng, nên ta xem hướng đó <B>cộng điểm</B> cho token nào, như ở bài 1.8. Từ đó đoán #17535 là cửa sổ, còn #7899 là họ người.</>, <WindowFig known />),
  'sa-test': slide(<>Tên mới chỉ là đoán. Để thử, ta đổi câu rồi <B>nói trước</B> latent nào phải bật. Câu thứ hai là cửa sổ thật, hai câu cuối là họ khác.</>, <TestTable />),
  'sa-result': slide(<>Hai latent bật tắt riêng nhau, nên "cửa sổ" và "họ người" <B>đã tách được</B>. Nhưng #7899 bỏ sót họ "Taylor", vậy nó không nhận ra mọi họ.</>, <TestTable known />),
  'sa-readable': slide(<>Bricken và cộng sự (2023) chấm mức dễ hiểu ở một mô hình nhỏ. Trên thang 14, một neuron điển hình được 0 điểm, còn một latent <B>được 12</B>.</>, (
    <Fig h={156} label="Điểm giữa bảng của neuron là 0, của latent SAE là 12, tối đa 14">
      {[8, 54].map((y) => <rect key={y} x={280} y={y} width={470} height={34} rx={8} fill="#F1F5F9" />)}
      <Bars x={110} y={8} labelW={170} w={470} h={34} gap={12} full={14} best={1} tone="gray" bestTone="blue" fmt={(v) => String(v)} items={[['Neuron', 0], ['Latent của SAE', 12]]} />
      <Note y={120}>Điểm là trung vị, 162 mục gồm cả latent lẫn neuron. Người chấm là một tác giả,</Note>
      <Note y={140}>không biết mình đang chấm loại nào</Note>
    </Fig>
  )),
  'sa-answer': slide(<>Vậy vector của "Window" chứa cả hai điều, <B>35.3 và 12.6</B>. Nhưng nếu token nào cũng chỉ còn lại danh sách của nó, GPT-2 có đoán được "Window" ở cuối prompt không?</>, <ListFig v={['35.3', '12.6', '57 dòng, yếu hơn']} />),
  'sa-sources': slide(<>Các số về "Window" được <B>đo ở lab 5.6</B>, dùng bộ SAE do Bloom train sẵn.</>, (
    <Sources items={[
      ['Bricken và cộng sự, 2023', 'Towards Monosemanticity'],
      ['Cunningham và cộng sự, 2023', 'Sparse Autoencoders Find Highly Interpretable Features in Language Models'],
      ['Bloom, 2024', 'Bộ SAE cho mọi lớp của GPT-2 small'],
    ]} />
  )),
};
