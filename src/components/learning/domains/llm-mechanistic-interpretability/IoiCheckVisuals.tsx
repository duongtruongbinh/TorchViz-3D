// Lesson 4.8: switching off the groups of the IOI circuit, then keeping only the circuit.
// Numbers without a cited paper were measured on the 32 sentences of lab 4.9.
import { Arrow, B, Bars, Box, DARK_INK, DEEP_BLUE, Fig, heat, MUTED, slide, Sources, T, Table, TONES, type ToneName } from '../deep-learning/transformer/kit';
import { MapBody } from './IoiVisuals';
import { Hot, Known, Note, num, TableNote } from './shared';

type Result = readonly [diff: number, right: string];
const OFF = ['Không tắt', 'Tắt nhóm tìm tên lặp', 'Tắt nhóm loại tên', 'Tắt nhóm nói tên'] as const;
const RESULTS: readonly Result[] = [[2.66, '100%'], [-0.06, '50%'], [0.03, '53%'], [2.18, '94%']];

/** The map of lesson 4.7 without its arcs, moved up so the measurements fit below. */
const CheckMap = ({ off, h, label, children }: { off?: readonly number[]; h: number; label: string; children: React.ReactNode }) => (
  <Fig h={h} label={label}>
    <g transform="translate(0 -104)"><MapBody known={3} first="7 head" off={off} /></g>
    {children}
  </Fig>
);

/** Logit difference per group switched off, the first `known` rows filled in. */
const GroupsFig = ({ known, off, guess, note }: { known: 1 | 3 | 4; off?: readonly number[]; guess?: boolean; note: string }) => (
  <CheckMap off={off} h={390} label={`Hiệu logit khi ${OFF.map((t, i) => `${t.toLowerCase()} ${i < known ? num(RESULTS[i][0], 2) : 'chưa biết'}`).join(', ')}`}>
    <T x={840} y={196} size={14} weight={600} color={MUTED}>chọn đúng</T>
    {guess && <T x={344} y={196} anchor="start" size={14} weight={600} color={DEEP_BLUE}>nhóm này cần thì về gần 0</T>}
    {guess && <T x={680} y={196} size={14} weight={600} color={MUTED}>không cần thì vẫn 2.66</T>}
    <path d="M 340 206 V 356" stroke="#94A3B8" strokeWidth={1.8} />
    {guess && <path d="M 680 206 V 356" stroke="#CBD5E1" strokeWidth={1.8} strokeDasharray="6 5" />}
    {OFF.map((t, i) => {
      const [v, right] = RESULTS[i];
      const y = 210 + i * 37;
      const w = Math.max(3, (Math.abs(v) / 2.66) * 340);
      const hot = i > 0 && i < known;
      return (
        <g key={t}>
          <T x={328} y={y + 20} anchor="end" size={15} weight={hot ? 800 : 600}>{t}</T>
          {i < known ? (
            <g>
              <rect x={v < 0 ? 339 - w : 341} y={y} width={w} height={28} rx={Math.min(7, w / 2)} fill={hot ? TONES.red.stroke : '#94A3B8'} opacity={hot ? 0.85 : 0.6} />
              <T x={351 + w} y={y + 20} anchor="start" size={16} weight={800} color={hot ? TONES.red.text : MUTED}>{num(v, 2)}</T>
              <T x={840} y={y + 20} size={16} weight={700}>{right}</T>
            </g>
          ) : <Box x={350} y={y} w={56} h={28} rx={8} t="??" dash size={16} />}
        </g>
      );
    })}
    <Note y={382}>{note}</Note>
  </CheckMap>
);

const NAMED = [['John', 'Paul', 'store', 'Jack', 'a drink'], ['Anna', 'Laura', 'park', 'Simon', 'a ball'], ['Dan', 'Anna', 'office', 'James', 'a book']] as const;

/** Sentences where no name comes back, averaged into one output that stands in for a head. */
const MeanFig = () => (
  <Fig h={230} label="Lấy trung bình output của một head trên các câu có ba tên khác nhau, rồi điền vào chỗ head bị tắt">
    {NAMED.map(([a, b, place, c, thing], i) => (
      <text key={place} x={14} y={48 + i * 56} fontSize={16} fill={DARK_INK}>
        When <tspan fill={TONES.green.text} fontWeight={700}>{a}</tspan> and <tspan fill={TONES.violet.text} fontWeight={700}>{b}</tspan> went to the {place}, <tspan fill={TONES.orange.text} fontWeight={700}>{c}</tspan> gave {thing} to
      </text>
    ))}
    <path d="M 508 24 H 522 V 172 H 508" fill="none" stroke="#94A3B8" strokeWidth={2} />
    <Arrow pts={[[522, 98], [612, 98]]} width={3} />
    <T x={566} y={84} size={14} weight={700} color={DEEP_BLUE}>trung bình</T>
    <Box x={620} y={66} w={260} h={64} t="output của head bị tắt" sub='không biết tên nào bị lặp' tone="blue" size={16} />
    <Note y={218}>Câu lấy trung bình cùng khuôn với câu cần đo, chỉ khác là không tên nào xuất hiện hai lần</Note>
  </Fig>
);

/** Where the logit difference should land if nothing takes over from the three Name Movers. */
const ExpectFig = () => {
  const px = (v: number) => 250 + v * 150;
  return (
    <CheckMap off={[2]} h={350} label="Hiệu logit 2.66, trừ phần ba Name Mover đẩy là 3.16 thì còn −0.50. Kết quả đo chưa biết">
      <path d={`M ${px(-1)} 262 H ${px(3)}`} stroke="#94A3B8" strokeWidth={2} />
      {([[0, '0'], [2.66, '2.66'], [-0.5, '−0.50']] as const).map(([v, t]) => (
        <g key={t}>
          <circle cx={px(v)} cy={262} r={v === 0 ? 4 : 8} fill={v < 0 ? TONES.orange.stroke : '#94A3B8'} />
          <T x={px(v)} y={288} size={16} weight={800} color={v < 0 ? TONES.orange.text : MUTED}>{t}</T>
        </g>
      ))}
      <Arrow pts={[[px(2.66), 246], [px(2.66), 226], [px(-0.5), 226], [px(-0.5), 250]]} color={TONES.orange.stroke} width={3.4} />
      <T x={px(1.08)} y={216} size={15} weight={800} color={TONES.orange.text}>mất 1.67 + 0.87 + 0.62 = 3.16</T>
      <T x={px(-0.5)} y={308} size={14} weight={500} color={MUTED}>điều ta chờ</T>
      <T x={px(2.66)} y={308} size={14} weight={500} color={MUTED}>không tắt</T>
      <T x={788} y={228} size={14} weight={600} color={MUTED}>đo được</T>
      <Box x={748} y={240} w={80} h={42} t="??" dash size={18} />
      <Note y={342}>Đơn vị là hiệu logit, trung bình 32 câu</Note>
    </CheckMap>
  );
};

/** Running total of the logit difference after three heads are switched off. `filled` shows what made up for them. */
const LedgerFig = ({ filled }: { filled?: boolean }) => {
  const steps: ReadonlyArray<readonly [string, string, number, number, ToneName]> = [
    ['ban đầu', '2.66', 0, 2.66, 'gray'], ['3 Name Mover', '−3.12', 2.66, -0.46, 'orange'], ['10.7 thôi kéo', '+1.18', -0.46, 0.72, 'blue'], ['8 head đẩy thêm', '+1.28', 0.72, 1.99, 'blue'], ['các phần còn lại', '+0.19', 1.99, 2.18, 'gray'], ['sau khi tắt', '2.18', 0, 2.18, 'gray'],
  ];
  const py = (v: number) => 186 - v * 56;
  const known = (i: number) => filled || i < 2 || i === 5;
  return (
    <Fig h={288} label={filled ? 'Hiệu logit 2.66, mất ba Name Mover trừ 3.12, head 10.7 thôi kéo xuống cộng 1.18, tám head dự phòng cộng 1.28, phần còn lại cộng 0.19, còn 2.18' : 'Hiệu logit 2.66, mất ba Name Mover trừ 3.12, một phần chưa biết bù vào, còn 2.18'}>
      <path d={`M 30 ${py(0)} H 880`} stroke="#94A3B8" strokeWidth={1.8} />
      {steps.map(([t, by, a, b, tone], i) => {
        const x = 46 + i * 142;
        const top = Math.min(py(a), py(b));
        return known(i) && (
          <g key={t}>
            <rect x={x} y={top} width={96} height={Math.abs(py(a) - py(b))} rx={7} fill={TONES[tone].stroke} opacity={0.78} />
            <T x={x + 48} y={i === 1 ? py(-0.46) + 20 : top - 9} size={17} weight={800} color={TONES[tone].text}>{by}</T>
            <T x={x + 48} y={250} size={14} weight={600} color={MUTED}>{t}</T>
            {i < 5 && (filled || i === 0) && <path d={`M ${x + 96} ${py(b)} H ${x + 142}`} stroke="#94A3B8" strokeWidth={1.4} strokeDasharray="4 4" />}
          </g>
        );
      })}
      {!filled && (
        <g>
          <rect x={330} y={py(2.18)} width={380} height={py(-0.46) - py(2.18)} rx={12} fill="#FFFFFF" stroke={DEEP_BLUE} strokeWidth={2} strokeDasharray="6 5" />
          <T x={520} y={148} size={24} weight={800} color={DEEP_BLUE}>??</T>
          <T x={520} y={250} size={14} weight={600} color={MUTED}>phần nào bù vào</T>
        </g>
      )}
      <Note y={280}>Mất 3.12 thay vì 3.16, vì mức trung bình điền vào vẫn đẩy 0.04. Các số đã làm tròn</Note>
    </Fig>
  );
};

const NegativeFig = () => (
  <Fig h={226} label="Head 9.9 và 10.7 cùng nhìn Mary 0.66. Head 9.9 đẩy Mary lên 1.67, head 10.7 kéo xuống 1.12">
    <T x={360} y={20} size={15} weight={500} color={MUTED}>nhìn "Mary"</T>
    <T x={660} y={20} size={15} weight={500} color={MUTED}>đẩy hiệu logit</T>
    <path d="M 640 34 V 190" stroke="#94A3B8" strokeWidth={1.8} />
    {([['Head 9.9', 1.67, 'gray'], ['Head 10.7', -1.12, 'blue']] as const).map(([h, v, tone], i) => {
      const y = 44 + i * 78;
      const w = Math.abs(v) * 110;
      return (
        <g key={h}>
          <T x={220} y={y + 32} anchor="end" size={18} weight={800} color={i ? DEEP_BLUE : undefined}>{h}</T>
          <rect x={290} y={y + 4} width={140} height={44} rx={12} fill={heat(0.66)} />
          <T x={360} y={y + 33} size={19} weight={800} color="#FFFFFF">0.66</T>
          <rect x={v > 0 ? 640 : 640 - w} y={y + 6} width={w} height={40} rx={8} fill={TONES[tone].stroke} opacity={0.8} />
          <T x={v > 0 ? 650 + w : 652} y={y + 33} anchor="start" size={18} weight={800} color={TONES[tone].text}>{v > 0 ? '+1.67' : '−1.12'}</T>
        </g>
      );
    })}
    <Note y={218}>Head 11.10 cũng kéo xuống 0.34. Hai head này gọi là Negative Name Mover</Note>
  </Fig>
);

const LessFig = () => (
  <Fig h={190} label="Khi ba Name Mover còn chạy, Mary đã được đẩy lên nên 10.7 kéo xuống. Khi tắt chúng, không còn gì để kéo">
    {([['9.9 và 9.6 còn chạy', '"Mary" đang được đẩy lên', '10.7 đẩy −1.12', true], ['9.9 và 9.6 bị tắt', '"Mary" chưa được đẩy lên', '10.7 đẩy 0.06', false]] as const).map(([a, b, c, on], i) => (
      <g key={a}>
        <Box x={14} y={16 + i * 76} w={246} h={54} t={a} tone="gray" size={16} />
        <Arrow pts={[[266, 43 + i * 76], [314, 43 + i * 76]]} />
        <Box x={320} y={16 + i * 76} w={250} h={54} t={b} tone={on ? 'green' : 'plain'} size={16} />
        <Arrow pts={[[576, 43 + i * 76], [624, 43 + i * 76]]} />
        <Box x={630} y={16 + i * 76} w={256} h={54} t={c} tone={on ? 'gray' : 'blue'} size={16} />
      </g>
    ))}
    <Note y={182}>Hiệu logit được lại 1.18. Name Mover thứ ba, 10.0, cùng lớp với 10.7 nên 10.7 không đọc được nó</Note>
  </Fig>
);

const BackupPushFig = () => (
  <Fig h={286} label="Mức đẩy của ba head dự phòng trước và sau khi tắt Name Mover. 10.10 từ 0.31 lên 0.69, 11.2 từ −0.15 lên 0.22, 10.2 từ 0.02 lên 0.31">
    <path d="M 340 30 V 208" stroke="#94A3B8" strokeWidth={1.8} />
    {([['Head 10.10', 0.31, 0.69, '+0.38'], ['Head 11.2', -0.15, 0.22, '+0.37'], ['Head 10.2', 0.02, 0.31, '+0.29']] as const).map(([h, a, b, more], i) => {
      const y = 52 + i * 62;
      const px = (v: number) => 340 + v * 560;
      return (
        <g key={h}>
          <T x={220} y={y + 6} anchor="end" size={17} weight={800}>{h}</T>
          <Arrow pts={[[px(a) + 9, y], [px(b) - 11, y]]} color={DEEP_BLUE} width={4} />
          <circle cx={px(a)} cy={y} r={8} fill="#94A3B8" />
          <circle cx={px(b)} cy={y} r={9} fill={DEEP_BLUE} />
          <T x={px(a) + (i === 2 ? 22 : -2)} y={y - 15} size={15} weight={600} color={MUTED}>{a.toFixed(2).replace('-', '−')}</T>
          <T x={886} y={y + 6} anchor="end" size={17} weight={800} color={DEEP_BLUE}>{more}</T>
          <T x={px(b) + 18} y={y + 6} anchor="start" size={17} weight={800} color={DEEP_BLUE}>{b.toFixed(2)}</T>
        </g>
      );
    })}
    <T x={886} y={22} anchor="end" size={14} weight={600} color={MUTED}>đẩy thêm</T>
    <T x={220} y={238} anchor="end" size={15} weight={600} color={MUTED}>Năm head còn lại</T>
    <T x={886} y={238} anchor="end" size={17} weight={700} color={MUTED}>+0.24</T>
    <Note y={278}>Xám là mức đẩy trước khi tắt ba Name Mover, xanh là sau khi tắt. Cả tám head đẩy thêm 1.28</Note>
  </Fig>
);

export const WholeFig = () => {
  const main: ReadonlyArray<readonly [string, string, string, number, ToneName]> = [
    ['Tìm tên bị lặp', '7 head', 'ở "John" thứ hai', 14, 'gray'],
    ['Loại tên đó', '4 S-Inhibition', 'ở token cuối', 270, 'gray'],
    ['Nói tên còn lại', '3 Name Mover', 'ở token cuối', 526, 'gray'],
  ];
  return (
    <Fig h={272} label="Circuit IOI gồm 26 head. Bảy head tìm tên bị lặp, bốn S-Inhibition báo tránh tên đó, ba Name Mover chép tên còn lại ra Mary. Phụ thêm hai Previous Token, tám Backup Name Mover và hai Negative Name Mover">
      {main.map(([t, sub, where, x, tone], i) => (
        <g key={t}>
          <T x={x + 98} y={18} size={14} weight={600} color={MUTED}>{where}</T>
          <Box x={x} y={32} w={196} h={76} t={t} sub={sub} tone={tone} size={18} />
          <Arrow pts={[[x + 202, 70], [x + (i === 2 ? 244 : 250), 70]]} color="#94A3B8" width={4} />
        </g>
      ))}
      <Box x={776} y={40} w={112} h={60} t="Mary" tone="green" size={19} />
      {([['2 Previous Token', 'như 4.11 ở bài 3.1', 14, 196, 112], ['8 Backup Name Mover', 'làm thay khi cần', 468, 192, 594], ['2 Negative Name Mover', 'kéo xuống bớt', 676, 216, 832]] as const).map(([t, sub, x, w, ax]) => (
        <g key={t}>
          <Arrow pts={[[ax, 172], [ax, ax === 832 ? 106 : 114]]} dash="6 5" color={DEEP_BLUE} />
          <Box x={x} y={176} w={w} h={62} t={t} sub={sub} tone="blue" size={15} />
        </g>
      ))}
      <Note y={264}>Rút gọn từ hình 2 của Wang và cộng sự, 2022</Note>
    </Fig>
  );
};

const FaithFig = () => (
  <Fig h={190} label="Đủ 144 head hiệu logit 2.66, chỉ giữ 26 head của circuit 2.08, chỉ giữ 26 head ngẫu nhiên 0.05">
    <Bars x={60} y={6} labelW={330} w={380} h={36} gap={12} full={2.66} best={1} tone="gray" bestTone="blue" items={[['Đủ 144 head', 2.66], ['Chỉ 26 head của circuit', 2.08], ['Chỉ 26 head khác, ngẫu nhiên', 0.05]]} />
    <Note y={180}>Chỉ tắt head, mọi MLP vẫn chạy. Thử ngẫu nhiên thêm hai lần được 0.12 và −0.02</Note>
  </Fig>
);

const PredictFig = () => (
  <Fig h={226} label="Câu thêm một lần nhắc Mary ở giữa. Giờ cả hai tên đều xuất hiện hai lần, nên bước tìm tên bị lặp không còn chỉ ra riêng John">
    {([['Câu thường', [['John', 'orange'], ['Mary', 'green'], ['John', 'orange']], 'chỉ "John" bị lặp'], ['Nhắc thêm "Mary"', [['John', 'orange'], ['Mary', 'green'], ['Mary', 'green'], ['John', 'orange']], 'cả hai tên đều lặp']] as const).map(([t, names, note], i) => (
      <g key={t}>
        <T x={236} y={52 + i * 82} anchor="end" size={17}>{t}</T>
        {names.map(([n, tone], j) => <Box key={j} x={262 + j * 104} y={24 + i * 82} w={92} h={46} t={n} tone={tone} size={17} />)}
        <T x={702} y={52 + i * 82} anchor="start" size={16} weight={800} color={i ? DEEP_BLUE : MUTED}>{note}</T>
      </g>
    ))}
    <T x={450} y={192} size={16} weight={500}>"John and Mary went to the store. Mary had a good day. John gave a bottle of milk to"</T>
    <Note y={218}>John và Mary đến cửa hàng. Mary có một ngày vui. John đưa chai sữa cho</Note>
  </Fig>
);

export const IOI_CHECK_SLIDES = {
  'iv-open': slide(<>Bài trước tìm ra ba nhóm head. Nếu mỗi nhóm thật sự cần cho bước của nó, <B>tắt nhóm đó</B> thì GPT-2 phải không còn phân biệt được hai tên.</>, (
    <GroupsFig known={1} guess note="Thanh là hiệu logit trung bình 32 câu. Hiệu logit bằng 0 là hai tên ngang nhau" />
  )),
  'iv-mean': slide(<>Như bài 4.1, tắt là thay output của head bằng <B>mức trung bình</B>. Ta lấy trung bình trên câu có ba tên khác nhau, nên không tên nào bị lặp.</>, <MeanFig />),
  'iv-two': slide(<>Kết quả đúng như đoán. Tắt nhóm tìm tên lặp hoặc nhóm S-Inhibition thì hiệu logit về gần 0, GPT-2 chỉ còn <B>đoán bừa</B> giữa hai tên.</>, (
    <GroupsFig known={3} off={[0, 1]} note="Mỗi lần chỉ tắt một nhóm. Tắt bảy head ngẫu nhiên ngoài circuit thì vẫn từ 2.57 tới 2.65" />
  )),
  'iv-guess': slide(<>Ba Name Mover đẩy "Mary" lên tổng cộng 3.16, nhiều hơn cả 2.66. Nếu không phần nào làm thay, tắt chúng thì hiệu logit phải <B>xuống dưới 0</B>.</>, <ExpectFig />),
  'iv-odd': slide(<>Đo được 2.18, và GPT-2 vẫn chọn đúng 94% số câu. Ba head kia đã thôi đẩy, vậy phải có <B>phần khác bù vào</B> chỗ trống này.</>, <LedgerFig />),
  'iv-negative': slide(<>Ngoài ba head bị tắt, 10.7 là head đổi nhiều nhất. Bình thường nó cũng nhìn "Mary" như 9.9, nhưng lại <B>kéo "Mary" xuống</B>, giống 11.10 ở bài 2.7.</>, <NegativeFig />),
  'iv-less': slide(<>Head 10.7 chỉ kéo xuống tên mà các lớp trước đã đẩy lên. Khi 9.9 và 9.6 tắt rồi, "Mary" chưa được đẩy lên, nên 10.7 <B>hết thứ để kéo</B>.</>, <LessFig />),
  'iv-backup': slide(<>Nguồn bù thứ hai là tám head bình thường đẩy yếu hoặc hơi kéo xuống. Khi ba Name Mover bị tắt, chúng đẩy mạnh hơn hẳn, nên được gọi là <B>Backup Name Mover</B>.</>, <BackupPushFig />),
  'iv-ledger': slide(<>Giờ điền được chỗ trống. Head 10.7 thôi kéo nên được lại 1.18, tám head dự phòng đẩy thêm 1.28, bù <B>phần lớn</B> chỗ ba Name Mover để lại.</>, <LedgerFig filled />),
  'iv-lesson': slide(<>Nếu tám head này đang bù, tắt thêm chúng thì phải hỏng hơn, và hiệu logit xuống 1.09 thật. Vậy tắt một nhóm mà ít hỏng <B>chưa chứng tỏ</B> nhóm đó vô ích.</>, (
    <div>
      <Table size={17} head={['Tắt', 'Hiệu logit', 'Chọn đúng']} rows={[
        ['Không tắt', '2.66', '100%'],
        ['3 Name Mover', '2.18', '94%'],
        ['3 Name Mover và 8 head dự phòng', <Hot key="b">1.09</Hot>, <Hot key="c">81%</Hot>],
      ]} />
      <TableNote>Vẫn còn 1.09, phần lớn nhờ head 10.7 thôi kéo xuống</TableNote>
    </div>
  )),
  'iv-whole': slide(<>Wang và cộng sự thêm hai Previous Token Head, nên circuit có <B>26 trong 144 head</B>. Nếu chừng đó đã đủ, chỉ giữ chúng thì hiệu logit phải gần 2.66.</>, <WholeFig />),
  'iv-faithful': slide(<>Tắt mọi head khác thì hiệu logit còn 2.08, bằng 78% của 2.66. Tỉ lệ này gọi là <B>faithfulness</B>, cho biết circuit làm lại được bao nhiêu phần việc.</>, <FaithFig />),
  'iv-predict': slide(<>Hiểu cách làm rồi thì phải đoán được <B>khi nào GPT-2 nhầm</B>. Bước đầu là tìm tên bị lặp, vậy nếu cả hai tên đều lặp thì bước đó không chỉ ra được ai.</>, <PredictFig />),
  'iv-predicted': slide(<>Wang và cộng sự (2022) đã thử, và đoán đúng. Nhắc thêm tên người nhận thì GPT-2 nhầm <B>23.4% số câu</B>, còn nhắc thêm tên người đưa thì không sao.</>, (
    <Fig h={190} label="Tỉ lệ chọn nhầm người đưa. Không thêm gì 0.7%, nhắc thêm người đưa 0.4%, nhắc thêm người nhận 23.4%">
      <Bars x={60} y={6} labelW={330} w={380} h={36} gap={12} full={25} best={2} tone="gray" bestTone="blue" fmt={(v) => `${v}%`} items={[['Không thêm gì', 0.7], ['Nhắc thêm người đưa', 0.4], ['Nhắc thêm người nhận', 23.4]]} />
      <Note y={180}>Tỉ lệ câu mà GPT-2 chọn nhầm người đưa. Wang và cộng sự, 2022</Note>
    </Fig>
  )),
  'iv-known': slide(<>Tắt hai nhóm đầu thì GPT-2 hỏng, và 26 head giữ được 78% hiệu logit. Vậy bản đồ ba bước là đúng, nhưng <B>chưa phải tất cả</B>.</>, (
    <Known rows={[
      ['Tắt hai nhóm đầu thì GPT-2 chọn bừa', 'Vì sao lại có sẵn head dự phòng'],
      ['26 head giữ được 78% hiệu logit', '22% còn lại do những head nào'],
      ['Đoán trước được kiểu câu làm GPT-2 nhầm', 'Tìm bằng tay lâu như vậy, có cách nào nhanh hơn không'],
    ]} />
  )),
  'iv-sources': slide(<>Wang và cộng sự báo faithfulness 87%, với cách tắt chi tiết hơn tới từng token, nên <B>không so trực tiếp</B> được với 78% của khóa học.</>, (
    <Sources items={[
      ['Wang và cộng sự, 2022', 'Interpretability in the Wild'],
      ['McDougall và cộng sự, 2023', 'Copy Suppression, Comprehensively Understanding an Attention Head'],
    ]} />
  )),
  'iv-groups': slide(<>Tắt từng nhóm rồi đo hiệu logit.</>, <GroupsFig known={4} note="Hiệu logit trung bình 32 câu. Mỗi lần chỉ tắt một nhóm" />),
};
