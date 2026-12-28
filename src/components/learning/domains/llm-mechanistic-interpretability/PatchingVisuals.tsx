// Chapter 4, lesson 4.3: copying one vector between two runs.
// Every number without the note "chỉ để minh họa" was measured on GPT-2 small, and lab 4.4 prints it again.
import { Arrow, B, Bars, Box, DEEP_BLUE, Fig, Formula, heat, MUTED, slide, Sources, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { PATCH_GRID } from './causalData';
import { Hot, ILLUSTRATIVE, Known, LayerLines, Note, SENTENCE, SentenceRow, TableNote, tokenX } from './shared';

const NAME = [3, 10];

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

type CellTone = 'sky' | 'orange' | 'blue' | undefined;

/** One run drawn as 12 layers by 16 tokens. Each cell is the vector of one token just before one layer. */
const Cells = ({ x, y, cw, ch, tone, stroke = '#CBD5E1' }: { x: (t: number) => number; y: number; cw: number; ch: number; tone: (l: number, t: number) => CellTone; stroke?: string }) => (
  <g>
    {Array.from({ length: 12 }, (_, l) => SENTENCE.map((_t, t) => {
      const c = tone(l, t);
      return <rect key={`${l}-${t}`} x={x(t) - cw / 2} y={y + l * (ch + 3)} width={cw} height={ch} rx={3} fill={c === 'blue' ? DEEP_BLUE : c ? TONES[c].stroke : '#F1F5F9'} opacity={c === 'sky' ? 0.55 : 1} stroke={c ? undefined : stroke} strokeWidth={c ? 0 : 0.8} />;
    }))}
  </g>
);

const GridFig = ({ diff }: { diff?: boolean }) => (
  <Fig h={286} label={diff ? 'Lưới 12 lớp và 16 token. Trước lớp 0 chỉ hai ô của cái họ khác nhau giữa hai câu, từ lớp 1 mọi ô từ token 3 trở đi đều khác' : 'Lưới 12 lớp và 16 token, mỗi ô là một vector 768 số của một token, ngay trước một lớp'}>
    <SentenceRow y={2} tones={{ 3: 'green', 10: 'green' }} />
    <Cells x={tokenX} y={48} cw={32} ch={14} tone={(l, t) => (diff ? (l === 0 ? NAME.includes(t) : t >= 3) ? 'orange' : undefined : l === 7 && t === 10 ? 'blue' : undefined)} />
    <T x={tokenX(0) - 34} y={60} anchor="end" size={13} weight={500} color={MUTED}>0</T>
    <T x={tokenX(0) - 34} y={247} anchor="end" size={13} weight={500} color={MUTED}>11</T>
    <Note y={278}>{diff ? 'Ô cam là ô có vector khác nhau giữa hai câu' : 'Lớp và token đều đếm từ 0. Ô đậm là 768 số của "Window" thứ hai, ngay trước lớp 7'}</Note>
  </Fig>
);

const small = (x0: number) => (t: number) => x0 + t * 25;

const CopyFig = () => {
  const [L, R] = [small(20), small(500)];
  return (
    <Fig h={290} label="Hai lưới. Vector ở token 10 trước lớp 7 của câu sạch được chép sang đúng ô đó của câu hỏng. Các ô ở lớp sau, từ token 10 trở đi, được tính lại">
      <T x={208} y={18} size={17} weight={800} color={TONES.green.text}>Câu sạch, đã lưu</T>
      <T x={688} y={18} size={17} weight={800} color={TONES.orange.text}>Câu hỏng, đang chạy</T>
      <Cells x={L} y={34} cw={21} ch={14} tone={(l, t) => (l === 7 && t === 10 ? 'blue' : undefined)} />
      <Cells x={R} y={34} cw={21} ch={14} tone={(l, t) => (l === 7 && t === 10 ? 'blue' : l > 7 && t >= 10 ? 'sky' : undefined)} />
      <Arrow pts={[[L(10) + 14, 160], [R(10) - 14, 160]]} color={DEEP_BLUE} width={4} />
      <T x={450} y={148} size={16} weight={800} color={DEEP_BLUE}>chép</T>
      <T x={L(10)} y={256} size={14} weight={500} color={MUTED}>"Window"</T>
      <T x={R(10)} y={256} size={14} weight={500} color={MUTED}>"Bridge"</T>
      <Note y={282}>Hàng trên cùng là lớp 0. Ô nhạt là các ô được tính lại sau khi chép</Note>
    </Fig>
  );
};

const PatchFig = () => (
  <Fig h={272} label="Vector của câu hỏng bị gạch đi, vector của câu sạch thế vào chỗ đó, rồi GPT-2 tính tiếp ra câu trả lời">
    {([['Câu sạch', 'green', ['2', '−1', '0', '3'], 34], ['Câu hỏng', 'orange', ['−1', '2', '1', '0'], 170]] as const).map(([t, tone, v, y]) => (
      <g key={t}>
        <Box x={8} y={y} w={170} h={50} t={t} tone={tone} size={17} />
        <Arrow pts={[[184, y + 25], [262, y + 25]]} width={4} head={false} />
        <Vec x={258} y={y + 2} v={v} pitch={42} tone={tone} />
      </g>
    ))}
    <path d="M 262 206 L 426 184" stroke={TONES.red.stroke} strokeWidth={3.4} />
    <Arrow pts={[[430, 59], [682, 59]]} width={4} />
    <Box x={688} y={34} w={204} h={50} t='"Window"' tone="green" size={17} />
    <Arrow pts={[[344, 84], [344, 122], [560, 122], [560, 166]]} color={DEEP_BLUE} width={4} />
    <T x={452} y={112} size={16} weight={800} color={DEEP_BLUE}>chép vào thay</T>
    <Vec x={476} y={172} v={['2', '−1', '0', '3']} pitch={42} tone="green" />
    <Arrow pts={[[648, 195], [682, 195]]} color={TONES.green.stroke} width={4} />
    <Box x={688} y={170} w={204} h={50} t='"Bridge" hay "Window"' size={16} dash />
    <Note y={262}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const EasyFig = () => (
  <Fig h={214} label="Chép ô của token 10 trước lớp 0 cho cùng kết quả như sửa chữ Bridge thứ hai thành Window trong câu hỏng">
    <T x={tokenX(0) - 18} y={24} anchor="start" size={16}>Câu hỏng</T>
    <SentenceRow y={36} tones={{ 3: 'orange', 10: 'orange' }} swap={{ 3: 'Bridge', 10: 'Bridge' }} />
    <Arrow pts={[[tokenX(10), 76], [tokenX(10), 126]]} color={DEEP_BLUE} width={4} />
    <T x={tokenX(10) - 16} y={106} anchor="end" size={16} weight={800} color={DEEP_BLUE}>chép ô của token này, trước lớp 0</T>
    <SentenceRow y={132} tones={{ 3: 'orange', 10: 'green' }} swap={{ 3: 'Bridge' }} />
    <T x={tokenX(0) - 18} y={196} anchor="start" size={16}>GPT-2 đọc y như câu này</T>
  </Fig>
);

const lx = (v: number) => 450 + (v + 2.5) * 30;
const MID = -9.69;

/** Axis of the logit difference. `mid` adds the patched run, `scale` the 0 to 1 scale below. */
const DiffAxis = ({ mid, scale }: { mid?: boolean; scale?: boolean }) => (
  <Fig h={scale ? 184 : 156} label={scale ? 'Hiệu logit −13.51 ứng với 0, 7.18 ứng với 1, −9.69 ứng với 0.18' : 'Trục hiệu logit. Câu hỏng ở −13.51, nghiêng về Bridge. Câu sạch ở 7.18, nghiêng về Window'}>
    {!scale && <T x={300} y={18} size={16} color={TONES.orange.text}>nghiêng về "Bridge"</T>}
    {!scale && <T x={665} y={18} size={16} color={TONES.green.text}>nghiêng về "Window"</T>}
    {scale && <T x={892} y={40} anchor="end" size={14} weight={600} color={MUTED}>hiệu logit</T>}
    {scale && <T x={892} y={138} anchor="end" size={14} weight={600} color={MUTED}>mức khôi phục</T>}
    <path d={`M ${lx(-15)} 82 H ${lx(10)}`} stroke="#94A3B8" strokeWidth={2.4} />
    {!scale && <path d={`M ${lx(0)} 34 V 108`} stroke="#94A3B8" strokeWidth={1.8} strokeDasharray="6 5" />}
    {!scale && <T x={lx(0)} y={128} color={MUTED}>0</T>}
    {([[-13.51, 'câu hỏng', '−13.51', '0', 'orange'], [7.18, 'câu sạch', '7.18', '1', 'green']] as const).map(([v, t, s, r, tone]) => (
      <g key={t}>
        <circle cx={lx(v)} cy={82} r={11} fill={TONES[tone].stroke} />
        <T x={lx(v)} y={60} size={18} weight={800} color={TONES[tone].text}>{s}</T>
        <T x={lx(v)} y={scale ? 168 : 114} size={15} color={TONES[tone].text}>{t}</T>
        {scale && <T x={lx(v)} y={138} size={20} weight={800} color={TONES[tone].text}>{r}</T>}
      </g>
    ))}
    {(mid || scale) && (
      <g>
        {scale && <path d={`M ${lx(-13.51)} 100 H ${lx(MID)}`} stroke={DEEP_BLUE} strokeWidth={5} />}
        <circle cx={lx(MID)} cy={82} r={10} fill={DEEP_BLUE} />
        <T x={lx(MID)} y={60} size={18} weight={800} color={DEEP_BLUE}>−9.69</T>
        <T x={lx(MID)} y={scale ? 168 : 114} size={15} color={DEEP_BLUE}>sau khi chép</T>
        {scale && <T x={lx(MID)} y={138} size={20} weight={800} color={DEEP_BLUE}>0.18</T>}
      </g>
    )}
  </Fig>
);

const WINDOW2 = PATCH_GRID.map((r) => r[2]);
const LAST = PATCH_GRID.map((r) => r[3]);

const SweepFig = ({ last }: { last?: boolean }) => (
  <Fig h={296} label={last ? 'Mức khôi phục theo lớp. Chữ Window thứ hai giảm từ 0.69 xuống 0.03, token cuối tăng từ 0 lên 0.78' : 'Mức khôi phục khi chép ô của chữ Window thứ hai, từ 0.69 trước lớp 0 giảm dần còn 0.03 trước lớp 11'}>
    <LayerLines lines={[
      { t: '"Window" thứ hai', at: [2.2, 0.68], tone: last ? 'gray' : 'blue', v: WINDOW2 },
      ...(last ? [{ t: '"Oliver" cuối', at: [9.4, 0.66] as const, tone: 'blue' as const, v: LAST }] : []),
    ]} />
    <Note y={290}>Trục đứng là mức khôi phục khi chép một ô</Note>
  </Fig>
);

const FirstFig = () => (
  <Fig h={296} label="Mức khôi phục theo lớp. Chữ Window thứ nhất tăng từ 0.37 lên 0.58 ở lớp 5 và 6, trước lớp 10 vẫn còn 0.35. Chữ thứ hai giảm từ 0.69 xuống 0.03">
    <LayerLines lines={[
      { t: '"Window" thứ hai', at: [1.4, 0.78], tone: 'gray', v: WINDOW2 },
      { t: '"Window" thứ nhất', at: [7.6, 0.66], tone: 'blue', v: PATCH_GRID.map((r) => r[1]) },
    ]} />
    <Note y={290}>Trục đứng là mức khôi phục khi chép một ô</Note>
  </Fig>
);

const HeatFig = () => (
  <Fig h={286} label="Mức khôi phục của cả 192 ô. Chỉ ba cột có màu là hai chữ Window và chữ Oliver cuối, từ lớp 7 màu chuyển dần sang cột cuối">
    <SentenceRow y={2} tones={{ 3: 'green', 10: 'green' }} />
    {PATCH_GRID.map((r, l) => SENTENCE.map((_t, t) => {
      const v = t === 3 ? r[1] : t === 10 ? r[2] : t === 15 ? r[3] : 0;
      return (
        <g key={`${l}-${t}`}>
          <rect x={tokenX(t) - 17} y={46 + l * 17} width={34} height={15} rx={3} fill={v > 0.02 ? heat(v * 1.2) : '#F1F5F9'} />
          {v > 0.02 && <T x={tokenX(t)} y={58 + l * 17} size={12} weight={700} color={v > 0.6 ? '#FFFFFF' : undefined}>{v.toFixed(2)}</T>}
        </g>
      );
    }))}
    <T x={tokenX(0) - 34} y={58} anchor="end" size={13} weight={500} color={MUTED}>0</T>
    <T x={tokenX(0) - 34} y={245} anchor="end" size={13} weight={500} color={MUTED}>11</T>
    <Note y={278}>Mỗi ô là một lần chép. Ô không ghi số thì gần bằng 0</Note>
  </Fig>
);

const PartFig = () => (
  <Fig h={272} label="Vector trong một ô là tổng của nhiều phần. Chép cả ô thì thay hết, chép riêng một head thì chỉ thay phần head đó ghi">
    {([['Chép cả ô', false, 40], ['Chép phần một head', true, 490]] as const).map(([t, one, x]) => (
      <g key={t}>
        <T x={x + 185} y={20} size={18} color={one ? DEEP_BLUE : undefined}>{t}</T>
        {(['các khối ở lớp trước ghi', 'head 7.10 ghi', 'các khối khác ghi'] as const).map((p, i) => <Box key={p} x={x} y={40 + i * 60} w={370} h={50} rx={8} t={p} tone={!one || i === 1 ? 'green' : 'orange'} size={16} />)}
      </g>
    ))}
    <path d="M 450 8 V 226" stroke="#E2E8F0" strokeWidth={2} />
    <Note y={264}>Xanh lá là phần lấy từ câu sạch, cam là phần của câu hỏng</Note>
  </Fig>
);

const WaysFig = ({ on }: { on?: 0 | 1 }) => (
  <Fig h={250} label="Hai chiều chép. Denoising chép từ câu sạch sang câu hỏng, noising chép từ câu hỏng sang câu sạch">
    {([[10, 'Denoising', 'green', true], [470, 'Noising', 'orange', false]] as const).map(([x, t, tone, down], i) => (
      <g key={t} opacity={on === undefined || on === i ? 1 : 0.22}>
        <T x={x + 210} y={22} size={19} weight={800} color={DEEP_BLUE}>{t}</T>
        {([['Câu sạch', 'green', 44], ['Câu hỏng', 'orange', 178]] as const).map(([name, c, y], k) => (
          <g key={name}>
            <Box x={x} y={y} w={120} h={50} t={name} tone={c} size={16} />
            <Arrow pts={[[x + 126, y + 25], [x + 420, y + 25]]} width={4} />
            <Box x={x + 176} y={y} w={90} h={50} t="5 head" tone={(k === 1) === down ? tone : c} size={16} strong={(k === 1) === down} />
          </g>
        ))}
        <Arrow pts={down ? [[x + 221, 98], [x + 221, 172]] : [[x + 221, 174], [x + 221, 100]]} color={TONES[tone].stroke} width={5} />
      </g>
    ))}
    <path d="M 450 8 V 240" stroke="#E2E8F0" strokeWidth={2} />
  </Fig>
);

const Scale = ({ from, to, tone, a, b, note }: { from: number; to: number; tone: ToneName; a: string; b: string; note: string }) => {
  const px = (v: number) => 130 + v * 640;
  return (
    <Fig h={150} label={`${a} ${from}, ${b} ${to.toFixed(2)}`}>
      <path d={`M ${px(0)} 76 H ${px(1)}`} stroke="#CBD5E1" strokeWidth={6} strokeLinecap="round" />
      <Arrow pts={[[px(from), 76], [px(to), 76]]} color={TONES[tone].stroke} width={7} />
      <T x={px(0)} y={110} size={15} color={TONES.orange.text}>0, như câu hỏng</T>
      <T x={px(1)} y={110} size={15} color={TONES.green.text}>1, như câu sạch</T>
      <T x={px(to)} y={48} size={24} weight={800} color={DEEP_BLUE}>{to.toFixed(2)}</T>
      <Note y={142}>{note}</Note>
    </Fig>
  );
};

/** A lock with two keys, before and after one key is given back or taken away. `both` needs both keys. */
const KeysFig = ({ both }: { both?: boolean }) => {
  const key = (x: number, y: number, on: boolean) => (
    <g opacity={on ? 1 : 0.22}>
      <circle cx={x} cy={y} r={12} fill="none" stroke={on ? TONES.amber.stroke : '#94A3B8'} strokeWidth={6} />
      <path d={`M ${x + 13} ${y} H ${x + 46} M ${x + 35} ${y} v 11 M ${x + 44} ${y} v 11`} fill="none" stroke={on ? TONES.amber.stroke : '#94A3B8'} strokeWidth={6} />
    </g>
  );
  const rows = [
    ['Đưa lại một chìa', 'như denoising', 0, both ? 'vẫn không mở được' : 'mở được'],
    ['Lấy đi một chìa', 'như noising', 2, both ? 'không mở được nữa' : 'vẫn mở được'],
  ] as const;
  return (
    <Fig h={222} label={both ? 'Két cần đủ hai chìa. Từ không chìa đưa lại một thì vẫn không mở được, từ hai chìa lấy đi một thì không mở được nữa' : 'Cửa chỉ cần một trong hai chìa. Từ không chìa đưa lại một là mở được, từ hai chìa lấy đi một thì vẫn mở được'}>
      <T x={450} y={18} size={17} color={MUTED}>{both ? 'Két sắt cần đủ hai chìa' : 'Cửa chỉ cần một trong hai chìa'}</T>
      {rows.map(([t, sub, had, out], i) => {
        const y = 72 + i * 84;
        const seen = both ? i === 1 : i === 0;
        return (
          <g key={t}>
            <T x={196} y={y} anchor="end" size={17}>{t}</T>
            <T x={196} y={y + 21} anchor="end" size={14} weight={500} color={MUTED}>{sub}</T>
            {key(230, y, had > 0)}
            {key(306, y, had > 1)}
            <Arrow pts={[[366, y], [418, y]]} />
            {key(446, y, true)}
            {key(522, y, false)}
            <Arrow pts={[[582, y], [634, y]]} />
            <Box x={642} y={y - 27} w={220} h={54} t={out} tone={seen ? 'blue' : 'gray'} size={17} />
          </g>
        );
      })}
      <Note y={214}>Ô xanh dương là lúc ta thấy rõ một chìa có tác dụng</Note>
    </Fig>
  );
};

/** The same two edits, read with two rulers. */
const RulersFig = () => (
  <Fig h={236} label="Tắt bằng trung bình cho xác suất 2.5% và mức khôi phục 0.83. Chép từ câu hỏng cho xác suất 13.4% và mức khôi phục 0.76">
    {([['Xác suất "Window"', 'so với mọi token khác', 330], ['Mức khôi phục', 'chỉ so với "Bridge"', 640]] as const).map(([t, sub, x]) => (
      <g key={t}>
        <T x={x + 110} y={22} size={18} color={DEEP_BLUE}>{t}</T>
        <T x={x + 110} y={44} size={14} weight={500} color={MUTED}>{sub}</T>
      </g>
    ))}
    {([['Không sửa', ['48.5%', '1.00'], [0.485, 1]], ['Điền trung bình (bài 4.1)', ['2.5%', '0.83'], [0.025, 0.83]], ['Chép từ câu "Bridge"', ['13.4%', '0.76'], [0.134, 0.76]]] as const).map(([t, says, v], i) => (
      <g key={t}>
        <T x={300} y={82 + i * 48} anchor="end" size={16}>{t}</T>
        {v.map((p, k) => (
          <g key={k}>
            <rect x={330 + k * 310} y={62 + i * 48} width={Math.max(p * 170, 3)} height={30} rx={6} fill={i ? TONES.blue.stroke : '#B6C2D2'} />
            <T x={338 + k * 310 + p * 170} y={83 + i * 48} anchor="start" size={16}>{says[k]}</T>
          </g>
        ))}
      </g>
    ))}
    <Note y={226}>Hai dòng dưới đều sửa cả năm induction head. Xác suất chuyển sang những từ như "is" và "was", không sang "Bridge"</Note>
  </Fig>
);

/** What one direction gives back and the other takes away, for the two toy locks and the real heads. */
const GiveTakeFig = () => (
  <Fig h={250} label="Đưa lại và lấy đi. Cửa 1 và 0, két 0 và 1, riêng 7.10 là 0.06 và 0.09, năm induction head là 0.20 và 0.24">
    <T x={430} y={20} size={17}>đưa lại thì được</T>
    <T x={710} y={20} size={17}>lấy đi thì mất</T>
    {([['Cửa, một chìa', 1, 0], ['Két, một chìa', 0, 1], ['Riêng head 7.10', 0.06, 0.09], ['Năm induction head', 0.2, 0.24]] as const).map(([t, a, b], i) => (
      <g key={t}>
        <T x={300} y={58 + i * 46} anchor="end" size={17} color={i > 1 ? DEEP_BLUE : MUTED}>{t}</T>
        {[a, b].map((v, k) => (
          <g key={k}>
            <rect x={340 + k * 280} y={38 + i * 46} width={Math.max(v * 180, 3)} height={28} rx={6} fill={i > 1 ? TONES.blue.stroke : '#CBD5E1'} />
            <T x={348 + k * 280 + v * 180} y={58 + i * 46} anchor="start" size={16} color={i > 1 ? undefined : MUTED}>{i > 1 ? v.toFixed(2) : v}</T>
          </g>
        ))}
      </g>
    ))}
    <Note y={242}>Tính theo mức khôi phục. "Lấy đi thì mất" là 1 trừ mức còn lại, ví dụ 1 − 0.76 = 0.24</Note>
  </Fig>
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
  'ap-pair': slide(<>Tắt head thì xóa nhiều thứ cùng lúc. Muốn chỉ đổi một thứ, ta dùng hai câu <B>chỉ khác cái họ</B>. Mọi khác biệt bên trong GPT-2 giữa hai câu đều bắt đầu từ cái họ đó.</>, <PairFig />),
  'ap-grid': slide(<>Khi GPT-2 đọc một câu, mỗi token có một vector 768 số trên residual stream, ngay trước mỗi lớp. Xếp chúng lại, ta được <B>một lưới 12 lớp và 16 token</B>.</>, <GridFig />),
  'ap-diff': slide(<>Hai câu cho hai lưới. Từ lớp 1, <B>mọi ô từ token 3 trở đi đều khác nhau</B>, vì các head đã chuyển thông tin sang bên phải. Vậy ô nào thật sự mang cái họ tới câu trả lời?</>, <GridFig diff />),
  'ap-copy': slide(<>Ta chạy câu sạch và lưu cả lưới. Sau đó chạy câu hỏng, tới một ô thì <B>thay vector ở đó bằng vector của câu sạch</B>, rồi để GPT-2 tính tiếp.</>, <CopyFig />),
  'ap-name': slide(<>Nếu ô đó mang cái họ, câu trả lời phải nghiêng về "Window". Nếu không, GPT-2 vẫn đoán "Bridge". Cách này gọi là <B>activation patching</B>.</>, <PatchFig />),
  'ap-easiest': slide(<>Thử với ô dễ hiểu nhất. Trước lớp 0, vector mới chỉ gồm token và vị trí. Vì vậy chép ô của token 10 cũng <B>giống hệt như sửa chữ đó</B> trong câu.</>, <EasyFig />),
  'ap-logit': slide(<>Để đo, ta lấy logit của "Window" trừ logit của "Bridge", gọi là <B>hiệu logit</B>. Số dương là GPT-2 nghiêng về "Window", số âm là nghiêng về "Bridge".</>, <DiffAxis />),
  'ap-prob': slide(<>Vì sao không đo bằng xác suất? Chép ô "Window" thứ hai trước lớp 8 thì xác suất vẫn gần 0, dù hiệu logit đã <B>tăng rõ</B>. Xác suất che mất bước tiến này.</>, (
    <div>
      <Table size={17} head={['Chạy câu hỏng', 'Trước khi chép', 'Sau khi chép']} rows={[['Xác suất "Window"', '0.00007%', '0.004%'], ['Hiệu logit', '−13.51', <Hot key="d">−9.69</Hot>]]} />
      <TableNote>Xác suất cũng tăng nhiều lần, nhưng nhiều lần của một số gần 0 thì vẫn gần 0</TableNote>
    </div>
  )),
  'ap-score': slide(<>Ta đặt câu hỏng là 0, câu sạch là 1. Lần chép vừa rồi đi được 3.82 trên quãng đường 20.69, tức là 0.18. Số này gọi là <B>mức khôi phục</B>.</>, (
    <div className="space-y-4">
      <DiffAxis scale />
      <Formula tex="\frac{-9.69 - (-13.51)}{7.18 - (-13.51)} = \frac{3.82}{20.69} = 0.18" />
    </div>
  )),
  'ap-sweep': slide(<>Giờ ta chép ô "Window" thứ hai ở từng lớp. Càng chép muộn càng ít tác dụng, vì các head ở những lớp trước <B>đã đọc xong ô này</B>.</>, <SweepFig />),
  'ap-sweep-last': slide(<>Vậy cái họ đi đâu? Làm lại với chữ "Oliver" cuối thì ngược hẳn, chép càng muộn càng được nhiều. Từ khoảng lớp 7, cái họ <B>được chuyển dần sang token cuối</B>.</>, <SweepFig last />),
  'ap-heat': slide(<>Chép thử cả 192 ô thì chỉ <B>ba cột</B> có tác dụng, là hai chữ "Window" và chữ "Oliver" cuối. Mọi ô khác gần như không đổi gì.</>, <HeatFig />),
  'ap-first': slide(<>Chữ "Window" thứ nhất hơi khác. Chép nó được nhiều nhất ở lớp 5 và 6, tới trước lớp 10 vẫn còn 0.35, có lẽ vì <B>các lớp sau vẫn còn đọc nó</B>.</>, <FirstFig />),
  'ap-part': slide(<>Một ô là tổng của nhiều phần cộng lại. Ta cũng có thể chỉ thay <B>phần một head ghi</B> và giữ nguyên các phần khác, để hỏi riêng về head đó.</>, <PartFig />),
  'ap-heads': slide(<>Chép riêng phần của 7.10 được 0.06, chép cả năm induction head được 0.20. Nhiều head ở ba lớp cuối cũng góp vào, nên <B>không nhóm nào làm một mình</B>.</>, (
    <Fig h={222} label="Mức khôi phục. Head 7.10 0.06, năm induction head 0.20, năm head khác ở cùng lớp khoảng 0, cả 36 head ở lớp 9 đến 11 0.69">
      <Bars x={40} y={6} labelW={310} w={440} h={34} gap={12} best={[0, 1]} tone="gray" bestTone="blue" items={[['Head 7.10', 0.06], ['5 induction head', 0.2], ['5 head khác ở lớp 5 đến 7', 0], ['Cả 36 head ở lớp 9 đến 11', 0.69]]} />
      <Note y={214}>Mức khôi phục, chép ở mọi token. Chưa rõ 36 head cuối tự tìm ra cái họ hay chỉ chuyển tiếp thứ head trước ghi</Note>
    </Fig>
  )),
  'ap-ways': slide(<>Tới giờ ta chép phần của câu sạch vào câu hỏng, gọi là <B>denoising</B>. Ta cũng có thể chép phần của câu hỏng vào câu sạch, gọi là <B>noising</B>.</>, <WaysFig />),
  'ap-denoise': slide(<>Chép phần sạch sang câu hỏng là hỏi phần này <B>có đủ</B> để đưa câu trả lời về "Window" không. Năm induction head chỉ đưa về được 0.20, nên chưa đủ.</>, (
    <div className="space-y-4"><WaysFig on={0} /><Scale from={0} to={0.2} tone="green" a="trước khi chép" b="sau khi chép" note="Mức khôi phục của câu hỏng, khi năm induction head lấy output của câu sạch" /></div>
  )),
  'ap-noise': slide(<>Chép phần hỏng sang câu sạch là hỏi thiếu phần này thì câu trả lời <B>có giữ được không</B>. Ở đây mức khôi phục vẫn còn 0.76, nên phần lớn vẫn giữ được.</>, (
    <div className="space-y-4"><WaysFig on={1} /><Scale from={1} to={0.76} tone="orange" a="trước khi chép" b="sau khi chép" note="Mức khôi phục của câu sạch, khi năm induction head lấy output của câu hỏng" /></div>
  )),
  'ap-rulers': slide(<>Bài 4.1 tắt năm head này thì "Window" chỉ còn 2.5%, sao ở đây vẫn còn 0.76? Xác suất so "Window" với mọi token, còn mức khôi phục <B>chỉ so với "Bridge"</B>.</>, <RulersFig />),
  'ap-or': slide(<>Vì sao nên thử cả hai chiều? Hình dung một cái cửa chỉ cần một trong hai chìa. Đưa lại một chìa là mở được, nhưng lấy đi một chìa thì <B>không thấy gì đổi</B>.</>, <KeysFig />),
  'ap-and': slide(<>Với két sắt cần đủ hai chìa thì ngược lại. Đưa lại một chìa chưa mở được gì, còn <B>lấy đi một chìa là hỏng ngay</B>. Mỗi chiều có thể bỏ sót điều mà chiều kia thấy.</>, <KeysFig both />),
  'ap-keys-heads': slide(<>Đưa lại được bao nhiêu thì lấy đi cũng mất gần bấy nhiêu. Vậy năm induction head không giống cửa hay két, mà chỉ <B>góp một phần</B> vào câu trả lời.</>, <GiveTakeFig />),
  'ap-limits': slide(<>Patching chỉ thấy phần <B>khác nhau giữa hai câu</B>. Phần nào làm việc giống hệt ở cả hai câu thì chép qua lại không đổi gì, dù phần đó rất cần.</>, <LimitFig />),
  'ap-known': slide(<>Ta đã theo được cái họ đi từ hai chữ "Window" <B>tới token cuối</B>. Còn từng head phối hợp với nhau ra sao thì hai bài về circuit IOI sẽ làm kỹ hơn.</>, (
    <Known rows={[
      ['Cái họ nằm ở hai chữ "Window" trước, rồi chuyển dần sang token cuối từ khoảng lớp 7', 'Head nào chuyển nó, và lấy tín hiệu từ đâu'],
      ['7.10 góp 0.06, năm induction head góp 0.20', 'Các head ở ba lớp cuối chia việc với nhau thế nào'],
      ['Hai chiều chép trả lời hai câu hỏi khác nhau', 'Vì sao "Window" thứ nhất có tác dụng lâu hơn chữ thứ hai'],
    ]} />
  )),
  'ap-sources': slide(<>Dùng hiệu logit và thay bằng từ khác cùng loại là <B>khuyến nghị</B> của hai nguồn đầu. Ví dụ hai chìa khóa phỏng theo nguồn thứ hai. Các số do khóa học đo.</>, (
    <Sources items={[
      ['Zhang và Nanda, 2023', 'Towards Best Practices of Activation Patching in Language Models'],
      ['Heimersheim và Nanda, 2024', 'How to use and interpret activation patching'],
      ['Vig và cộng sự, 2020', 'Causal Mediation Analysis for Interpreting Neural NLP: The Case of Gender Bias'],
    ]} />
  )),
};
