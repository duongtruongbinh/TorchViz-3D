// Chapter 4, lesson 4.3: copying one vector from the "Window" sentence into the "Bridge" sentence.
// Every number was measured on GPT-2 small, and lab 4.5 prints it again.
import { Arrow, B, Box, DEEP_BLUE, Fig, heat, MUTED, slide, Sources, T, Table, TONES } from '../deep-learning/transformer/kit';
import { PATCH_GRID } from './causalData';
import { Hot, Note, SENTENCE, SentenceRow, TableNote, tokenX } from './shared';

const NAME = [3, 10];
const LAST = 15;

const PairFig = () => (
  <Fig h={226} label="Câu sạch có chữ Window ở token 3 và 10, GPT-2 đoán Window 48.5%. Câu hỏng thay hai chữ đó bằng Bridge, GPT-2 đoán Bridge 54.7%">
    {([['Câu sạch', 'đoán "Window" 48.5%', 'green', 'Window', 0], ['Câu hỏng', 'đoán "Bridge" 54.7%', 'orange', 'Bridge', 104]] as const).map(([t, out, tone, w, y]) => (
      <g key={t}>
        <T x={tokenX(0) - 18} y={y + 24} anchor="start" size={17} weight={800} color={TONES[tone].text}>{t}</T>
        <T x={tokenX(15) + 30} y={y + 24} anchor="end" size={17} weight={800} color={TONES[tone].text}>{out}</T>
        <SentenceRow y={y + 36} tones={{ 3: tone, 10: tone }} swap={{ 3: w, 10: w }} />
      </g>
    ))}
    <Note y={214}>"Hỏng" ở đây chỉ có nghĩa là dẫn tới câu trả lời khác</Note>
  </Fig>
);

type Look = 'clean' | 'again' | 'orange' | 'blue' | undefined;
const FILL: Record<Exclude<Look, undefined>, string> = { clean: '#8CC084', again: '#F3FAF0', orange: '#F6C48C', blue: DEEP_BLUE };
const cellY = (l: number) => 46 + l * 17;

/** What was measured: recovery at the first "Window", the second one and the last "Oliver", by layer. */
const measured = (t: number, l: number): number => (t === 3 ? PATCH_GRID[l][1] : t === 10 ? PATCH_GRID[l][2] : t === LAST ? PATCH_GRID[l][3] : 0);

/** In the "Bridge" run a cell differs from the clean run at the two names, and from layer 1 on at every token after the first name. */
const differs = (l: number, t: number): Look => ((l === 0 ? NAME.includes(t) : t >= 3) ? 'orange' : undefined);

/** The same run after the clean vector of token `at` is put in before layer `from`: later cells to the right are computed again. */
const patched = (from: number, at: number) => (l: number, t: number): Look => (l === from && t === at ? 'clean' : l > from && t >= at ? 'again' : differs(l, t));

type Ball = { v: number; say: string; guess?: boolean };

/** How far the answer leans from "Bridge" to "Window". `raw` names the ends with the logit difference, `unit` with 0 and 1. */
const Lean = ({ balls = [], ends, ask, span }: { balls?: readonly Ball[]; ends?: 'raw' | 'unit'; ask?: boolean; span?: string }) => {
  const x = (v: number) => 220 + v * 460;
  const names = ends === 'raw' ? ['−13.51', '7.18'] : ['0', '1'];
  return (
    <g>
      <path d={`M ${x(0)} 300 H ${x(1)}`} stroke="#CBD5E1" strokeWidth={6} strokeLinecap="round" />
      <T x={x(0) - 22} y={306} anchor="end" size={16} weight={800} color={TONES.orange.text}>"Bridge"</T>
      <T x={x(1) + 22} y={306} anchor="start" size={16} weight={800} color={TONES.green.text}>"Window"</T>
      {([[0, 'orange'], [1, 'green']] as const).map(([v, tone]) => (
        <g key={v}>
          <circle cx={x(v)} cy={300} r={9} fill={TONES[tone].stroke} />
          {ends && <T x={x(v)} y={331} size={17} weight={800} color={TONES[tone].text}>{names[v]}</T>}
        </g>
      ))}
      {ask && <Box x={x(0.5) - 32} y={283} w={64} h={34} rx={10} t="??" dash size={18} />}
      {balls.map(({ v, say, guess }) => (
        <g key={say}>
          <circle cx={x(v)} cy={300} r={10} fill={guess ? '#FFFFFF' : DEEP_BLUE} stroke={DEEP_BLUE} strokeWidth={2.4} strokeDasharray={guess ? '4 3' : undefined} />
          <T x={x(v)} y={331} size={guess ? 15 : 18} weight={800} color={DEEP_BLUE}>{say}</T>
        </g>
      ))}
      {span && <path d={`M ${x(0)} 344 V 352 H ${x(1)} V 344`} fill="none" stroke="#94A3B8" strokeWidth={2} />}
      {span && <T x={x(0.5)} y={372} size={16} weight={800} color={DEEP_BLUE}>{span}</T>}
    </g>
  );
};

type MapProps = {
  label: string; look?: (l: number, t: number) => Look;
  /** Columns whose measurements are filled in. */
  cols?: readonly number[];
  ask?: readonly number[]; swap?: Readonly<Record<number, string>>; tones?: React.ComponentProps<typeof SentenceRow>['tones']; dim?: boolean; note?: string; h?: number; children?: React.ReactNode;
};

/** The figure that stays still for the whole lesson: one cell per token and layer, the vector of that token just before that layer. */
export const GridMap = ({ label, look, cols = [], ask, swap = { 3: 'Bridge', 10: 'Bridge' }, tones = { 3: 'orange', 10: 'orange' }, dim, note, h = 342, children }: MapProps) => (
  <Fig h={h} label={label}>
    <SentenceRow y={2} tones={tones} swap={swap} />
    <g opacity={dim ? 0.3 : 1}>
      {SENTENCE.map((_t, t) => PATCH_GRID.map((_r, l) => {
        const v = cols.includes(t) ? measured(t, l) : undefined;
        const c = look?.(l, t);
        return (
          <g key={`${l}-${t}`}>
            <rect x={tokenX(t) - 17} y={cellY(l)} width={34} height={15} rx={3} fill={v !== undefined ? heat(v * 1.2) : c ? FILL[c] : '#F1F5F9'} stroke={c === 'again' ? TONES.green.stroke : c === 'clean' ? '#4E8A4B' : 'none'} strokeWidth={c === 'clean' ? 2.4 : 1} strokeDasharray={c === 'again' ? '3 2' : undefined} />
            {v !== undefined && <T x={tokenX(t)} y={cellY(l) + 12} size={12} weight={700} color={v > 0.6 ? '#FFFFFF' : undefined}>{v ? v.toFixed(2) : '0'}</T>}
          </g>
        );
      }))}
      {[0, 11].map((l) => <T key={l} x={tokenX(0) - 24} y={cellY(l) + 12} anchor="end" size={13} weight={500} color={MUTED}>{l}</T>)}
    </g>
    {ask?.map((t) => (
      <g key={t}>
        <rect x={tokenX(t) - 22} y={42} width={44} height={208} rx={8} fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth={2} strokeDasharray="6 5" />
        <T x={tokenX(t)} y={152} size={20} weight={800} color={DEEP_BLUE}>??</T>
      </g>
    ))}
    {children}
    {note && <Note y={h - 6}>{note}</Note>}
  </Fig>
);

/** Label with an arrow to one cell, drawn over the empty middle of the grid. */
const From = ({ t, l, at }: { t: string; l: number; at: number }) => (
  <g>
    <Box x={tokenX(at) - 262} y={cellY(l) + (l ? -26 : 14)} w={190} h={36} rx={10} t={t} tone="green" />
    <Arrow pts={[[tokenX(at) - 68, cellY(l) + (l ? -8 : 32)], [tokenX(at) - 20, cellY(l) + 9]]} color="#4E8A4B" width={3} />
  </g>
);

const CLEAN = { swap: {}, tones: { 3: 'green', 10: 'green', 15: 'blue' } } as const;

/** The measured grid with the way the surname takes. `ask` is a question still open about that way. */
const PathFig = ({ ask, cols, note, label }: { ask?: string; cols: readonly number[]; note: string; label: string }) => (
  <GridMap {...CLEAN} cols={cols} label={label} h={290} note={note}>
    <Arrow pts={[[tokenX(10) + 22, cellY(8) + 8], [tokenX(LAST) - 24, cellY(8) + 8]]} color={DEEP_BLUE} width={5} />
    {ask && <Box x={(tokenX(10) + tokenX(LAST)) / 2 - 62} y={cellY(8) - 12} w={124} h={42} t={ask} dash size={17} />}
  </GridMap>
);

/** The grid before anything is measured. `diff` marks the cells that differ between the two sentences. */
const GridFig = ({ diff }: { diff?: boolean }) => (
  <GridMap {...(diff ? {} : CLEAN)} h={284} label={diff ? 'Lưới 12 lớp và 16 token. Trước lớp 0 chỉ hai ô của cái họ khác nhau giữa hai câu, từ lớp 1 mọi ô từ token 3 trở đi đều khác' : 'Lưới 12 lớp và 16 token, mỗi ô là một vector 768 số của một token, ngay trước một lớp'} look={diff ? differs : (l, t) => (l === 7 && t === 10 ? 'blue' : undefined)} note={diff ? 'Ô cam là ô có vector khác nhau giữa hai câu' : 'Hàng trên cùng là trước lớp 0. Ô đậm là 768 số của "Window" thứ hai, ngay trước lớp 7'} />
);

const LimitFig = () => (
  <Fig h={222} label="Hai câu chỉ khác ở cái họ. Phần biết Oliver là tên người giống nhau ở cả hai câu nên patching không thấy">
    {([['Window', 'green', 8], ['Bridge', 'orange', 58]] as const).map(([w, tone, y]) => <SentenceRow key={w} y={y} tones={{ 2: 'gray', 3: tone, 9: 'gray', 10: tone }} swap={{ 3: w, 10: w }} />)}
    <Box x={60} y={128} w={360} h={56} t='Mang họ "Window" hay "Bridge"' sub="khác nhau, nên thấy được" tone="blue" size={16} />
    <Box x={480} y={128} w={360} h={56} t='Biết "Oliver" là tên người' sub="giống nhau, nên không thấy" tone="gray" size={16} />
    <Note y={214}>Muốn tìm phần thứ hai thì phải chọn một cặp câu khác</Note>
  </Fig>
);

export const PATCHING_SLIDES = {
  'ap-ask': slide(<>"Window" nằm ở giữa câu, còn GPT-2 đoán ở "Oliver" cuối. Muốn đoán đúng, cái họ phải sang được tới đó. Nó sang <B>ở lớp nào</B>?</>, (
    <GridMap {...CLEAN} h={284} look={(l, t) => (l === 0 && NAME.includes(t) ? 'clean' : l === 11 && t === LAST ? 'blue' : undefined)} label="Lưới 12 lớp. Cái họ bắt đầu ở hai cột Window trước lớp 0, phải sang tới cột Oliver cuối trước lớp 11, chưa biết ở lớp nào" note="Mỗi cột là một token, mỗi hàng là một lớp, trên cùng là lớp 0">
      <Arrow pts={[[tokenX(10), cellY(0) + 18], [tokenX(10), cellY(5) + 8], [tokenX(LAST), cellY(5) + 8], [tokenX(LAST), cellY(11) - 4]]} color={DEEP_BLUE} width={4} dash="8 6" />
      <Box x={(tokenX(10) + tokenX(LAST)) / 2 - 62} y={cellY(5) - 14} w={124} h={44} t="lớp nào ??" dash size={17} />
    </GridMap>
  )),
  'ap-grid': slide(<>Mỗi ô là vector 768 số của một token, ngay trước một lớp. Có 16 token và 12 lớp nên có <B>192 ô</B>. Ta cần tìm ô nào đang mang cái họ.</>, <GridFig />),
  'ap-pair': slide(<>Để lần theo riêng cái họ, ta thêm một câu <B>chỉ khác cái họ</B>. Câu có "Window" gọi là câu sạch, câu có "Bridge" gọi là câu hỏng.</>, <PairFig />),
  'ap-diff': slide(<>So thẳng hai lưới thì từ lớp 1, <B>mọi ô từ "Bridge" thứ nhất</B> trở đi đều khác nhau. Khác nhau chưa có nghĩa là ô đó mang cái họ tới câu trả lời.</>, <GridFig diff />),
  'ap-copy': slide(<>Vậy ta thử từng ô. GPT-2 đọc câu hỏng, tới một ô thì ta <B>chép vector của câu sạch</B> vào, rồi để nó tính tiếp. Đây là activation patching.</>, (
    <GridMap h={356} note="Ô nét đứt là ô GPT-2 tính lại sau khi chép" look={patched(0, 10)} label="GPT-2 đọc câu có Bridge. Ô của token 10 trước lớp 0 được thay bằng vector của câu sạch, các ô sau đó được tính lại, chưa biết câu trả lời nghiêng về đâu" >
      <From t="lấy từ câu sạch" l={0} at={10} />
      <Lean ask />
    </GridMap>
  )),
  'ap-two': slide(<>Nếu lớp sau còn lấy cái họ từ ô này, câu trả lời phải <B>ngả về "Window"</B>. Nếu không, GPT-2 vẫn đoán "Bridge" như khi chưa chép.</>, (
    <GridMap look={patched(0, 10)} label="Hai kết quả có thể thấy. Hoặc câu trả lời ngả về Window, hoặc vẫn ở gần Bridge">
      <From t="lấy từ câu sạch" l={0} at={10} />
      <Lean balls={[{ v: 0.12, say: 'không còn dùng', guess: true }, { v: 0.85, say: 'còn dùng', guess: true }]} />
    </GridMap>
  )),
  'ap-logit': slide(<>Để đo, ta lấy logit của "Window" trừ logit của "Bridge". Câu hỏng cho −13.51, câu sạch cho 7.18, nên cả <B>quãng đường</B> dài 20.69.</>, (
    <GridMap dim h={382} look={patched(0, 10)} label="Câu hỏng ở −13.51, câu sạch ở 7.18, quãng đường dài 20.69">
      <Lean ends="raw" span="quãng đường 20.69" />
    </GridMap>
  )),
  'ap-score': slide(<>Cho dễ đọc, ta gọi câu hỏng là 0 và câu sạch là 1. Một lần chép đi được mấy phần quãng đường thì đó là <B>mức khôi phục</B> của nó.</>, (
    <GridMap look={patched(0, 10)} label="Câu hỏng là 0, câu sạch là 1, lần chép ở token 10 trước lớp 0 chưa biết được bao nhiêu">
      <From t="lấy từ câu sạch" l={0} at={10} />
      <Lean ends="unit" ask />
    </GridMap>
  )),
  'ap-easiest': slide(<>Chép "Window" thứ hai trước lớp 0 được <B>0.69</B>. Lúc này chưa lớp nào chạy, nên việc này y như sửa thẳng chữ "Bridge" đó thành "Window".</>, (
    <GridMap h={366} look={patched(0, 10)} swap={{ 3: 'Bridge' }} tones={{ 3: 'orange', 10: 'green' }} note='Hiệu logit từ −13.51 lên 0.67. Chưa tới mức 1 vì "Bridge" thứ nhất vẫn còn' label="Chép ô của token 10 trước lớp 0 được mức khôi phục 0.69">
      <Lean ends="unit" balls={[{ v: 0.69, say: '0.69' }]} />
    </GridMap>
  )),
  'ap-sweep': slide(<>Vẫn chữ đó, chép trước lớp 8 chỉ còn 0.18, trước lớp 11 còn 0.03. Các head ở lớp trước <B>đã đọc "Bridge"</B> từ đây rồi, chép muộn không kịp.</>, (
    <GridMap cols={[10]} label="Mức khôi phục khi chép ô của token 10 ở từng lớp, từ 0.69 trước lớp 0 giảm còn 0.03 trước lớp 11">
      <Lean ends="unit" balls={[{ v: 0.69, say: '0.69' }, { v: 0.18, say: '0.18' }]} />
    </GridMap>
  )),
  'ap-where': slide(<>Ô này hết tác dụng vì cái họ đã được mang sang chỗ khác. Nếu chỗ đó là "Oliver" cuối, thì chép ô ở đó <B>càng muộn càng được nhiều</B>.</>, (
    <GridMap cols={[10]} ask={[LAST]} tones={{ 3: 'orange', 10: 'orange', 15: 'blue' }} label="Cột của token 10 đã đo, cột của Oliver cuối chưa biết">
      <Lean ends="unit" ask />
    </GridMap>
  )),
  'ap-sweep-last': slide(<>Đúng vậy. Trước lớp 6 vẫn là 0, trước lớp 7 mới được 0.05, nên cái họ bắt đầu sang <B>ở lớp 6</B>. Càng về sau càng nhiều, trước lớp 11 được 0.78.</>, (
    <GridMap cols={[10, LAST]} tones={{ 3: 'orange', 10: 'orange', 15: 'blue' }} h={356} note='Mỗi hàng là ngay trước một lớp. Bước tăng lớn nhất do lớp 10 ghi, từ 0.36 lên 0.78' label="Cột Oliver cuối là 0 tới trước lớp 6, rồi 0.05, 0.18, 0.20, 0.36 và 0.78">
      <Lean ends="unit" balls={[{ v: 0.78, say: '0.78' }]} />
    </GridMap>
  )),
  'ap-heat': slide(<>Chép thử cả 192 ô thì 13 token còn lại đều gần 0. Cái họ ở hai chữ "Window", rồi từ lớp 6 sang dần <B>"Oliver" cuối</B>.</>, (
    <PathFig cols={[3, 10, LAST]} label="Mức khôi phục của cả 192 ô. Chỉ ba cột có màu là hai chữ Window và chữ Oliver cuối, từ lớp 6 màu chuyển dần sang cột cuối" note='Ô không ghi số thì gần bằng 0. Vì sao cột "Window" thứ nhất tăng tới lớp 5 rồi mới giảm thì bài chưa đo' />
  )),
  'ap-prob': slide(<>Vì sao không đo bằng xác suất? Chép trước lớp 8 được 0.18, mà xác suất "Window" vẫn gần 0. Nhìn xác suất thì ta đã <B>tưởng không có gì</B> xảy ra.</>, (
    <div>
      <Table size={17} head={['Chạy câu hỏng', 'Trước khi chép', 'Chép trước lớp 8']} rows={[['Xác suất "Window"', '0.00007%', '0.004%'], ['Mức khôi phục', '0', <Hot key="d">0.18</Hot>]]} />
      <TableNote>Xác suất cũng tăng nhiều lần, nhưng nhiều lần của một số gần 0 thì vẫn gần 0</TableNote>
    </div>
  )),
  'ap-limits': slide(<>Cách này chỉ thấy phần <B>khác nhau giữa hai câu</B>. Phần nào làm việc giống hệt ở cả hai câu thì chép qua lại không đổi gì, dù nó rất cần.</>, <LimitFig />),
  'ap-carrier': slide(<>Ta đã biết cái họ bắt đầu sang "Oliver" cuối ở lớp 6. Nhưng một ô gộp mọi thứ các lớp trước đã ghi, nên chưa biết <B>head nào</B> mang nó sang.</>, (
    <PathFig ask="head nào ??" cols={[3, 10, LAST]} label="Cái họ sang cột Oliver cuối từ lớp 6, chưa biết head nào mang nó sang" note="Bài 4.4 thử lần lượt từng head trong 144 head" />
  )),
  'ap-sources': slide(<>Dùng hiệu logit và thay bằng một từ cùng loại là <B>khuyến nghị</B> của hai nguồn đầu. Các số trong bài do khóa học đo trên GPT-2 small.</>, (
    <Sources items={[
      ['Zhang và Nanda, 2023', 'Towards Best Practices of Activation Patching in Language Models'],
      ['Heimersheim và Nanda, 2024', 'How to use and interpret activation patching'],
      ['Vig và cộng sự, 2020', 'Causal Mediation Analysis for Interpreting Neural NLP: The Case of Gender Bias'],
    ]} />
  )),
};
