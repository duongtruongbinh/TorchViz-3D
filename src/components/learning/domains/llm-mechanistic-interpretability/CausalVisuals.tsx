// Chapter 4, lessons 4.1 and 4.2: switching heads off, copying one vector between two runs.
// Every number without the note "chỉ để minh họa" was measured on GPT-2 small with the sentence of chapter 1.
import { Arrow, B, Bars, Box, DEEP_BLUE, Fig, Formula, heat, MUTED, slide, Sources, T, Table, TONES, Vec } from '../deep-learning/transformer/kit';
import { ABLATION } from './causalData';
import { Dots, Hot, ILLUSTRATIVE, Look, Note, SentenceRow, TableNote, tokenX, TwoRuns } from './shared';

const pct = (v: number) => `${(v * 100).toFixed(1)}%`;

// ── 4.1 Quan sát chưa đủ ──

const LooksRight = () => (
  <Fig h={292} label="Head 7.10 nhìn hai chữ Window với 0.96 chú ý, GPT-2 đoán Window 48.5%. Mối nối giữa hai việc này chưa được kiểm">
    <Look from={15} to={3} y={152} h={168} w={2} label="0.16" />
    <Look from={15} to={10} y={152} h={78} w={6} label="0.80" />
    <SentenceRow y={154} tones={{ 3: 'green', 10: 'green', 15: 'blue' }} fade />
    <Arrow pts={[[tokenX(15), 192], [tokenX(15), 238]]} color={TONES.orange.stroke} dash="6 5" />
    <T x={tokenX(15) - 14} y={220} anchor="end" color={TONES.orange.text}>chưa kiểm</T>
    <Box x={tokenX(15) - 110} y={242} w={150} h={44} t="Window 48.5%" tone="blue" size={16} />
  </Fig>
);

const TwoStories = () => (
  <Fig h={250} label="Hai khả năng có cùng một hình attention. Hoặc 7.10 đẩy câu trả lời, hoặc các head khác đẩy còn 7.10 gần như không có tác dụng">
    {([[20, 'Head 7.10 tạo ra câu trả lời', true], [470, 'Head khác tạo ra câu trả lời', false]] as const).map(([x, t, own]) => (
      <g key={x}>
        <T x={x + 205} y={18} size={17} color={DEEP_BLUE}>{t}</T>
        <Box x={x} y={52} w={150} h={50} t="Head 7.10" sub="nhìn Window 0.96" tone="green" />
        <Box x={x} y={142} w={150} h={50} t="Các head khác" tone="gray" op={own ? 0.5 : 1} />
        <Box x={x + 280} y={96} w={130} h={52} t="Window" tone="blue" size={17} />
        <Arrow pts={[[x + 156, 77], [x + 274, 114]]} color={own ? TONES.green.stroke : '#CBD5E1'} width={own ? 6 : 1.8} />
        <Arrow pts={[[x + 156, 167], [x + 274, 132]]} color={own ? '#CBD5E1' : '#64748B'} width={own ? 1.8 : 6} />
      </g>
    ))}
    <Note y={236}>Hai trường hợp cho cùng một hình attention</Note>
  </Fig>
);

const AblateFig = () => (
  <Fig h={312} label="Chạy cùng một câu hai lần. Lần đầu giữ output của head 7.10, GPT-2 đoán Window 48.5%. Lần sau thay output đó bằng 0, GPT-2 đoán Window 53.6%">
    <TwoRuns rows={[
      { text: '… Today Oliver', note: 'output của head 7.10', out: 'Window 48.5%', outTone: 'blue' },
      { text: '… Today Oliver', v: ['0', '0', '0', '0'], vTone: 'red', note: 'thay bằng 0', out: 'Window 53.6%', outTone: 'blue' },
    ]} />
    <Note y={304}>Số trong vector chỉ để minh họa</Note>
  </Fig>
);

/** Length of the vector head 5.5 writes at each of the 16 tokens. */
const NORMS = [7.2, 7.2, 7.1, 7.2, 6.8, 7.1, 7.1, 7, 7.1, 13.9, 17.1, 10.3, 8.2, 8.1, 7, 15.1];

const NormsFig = () => (
  <Fig h={272} label="Độ dài vector head 5.5 ghi ra ở từng token. Token nào cũng từ 6.8 trở lên, cao nhất là 17.1 ở chữ Window thứ hai">
    <T x={12} y={16} anchor="start" size={14} weight={600} color={MUTED}>độ dài vector head 5.5 ghi ra</T>
    {NORMS.map((v, i) => (
      <g key={i}>
        <rect x={tokenX(i) - 13} y={198 - v * 9.4} width={26} height={v * 9.4} rx={5} fill={v > 9 ? TONES.green.stroke : '#B6C2D2'} />
        <T x={tokenX(i)} y={190 - v * 9.4} size={13} color={v > 9 ? TONES.green.text : MUTED}>{v.toFixed(1)}</T>
      </g>
    ))}
    <path d="M 12 199 H 888" stroke={TONES.red.stroke} strokeWidth={2.4} strokeDasharray="7 5" />
    <SentenceRow y={208} />
    <T x={450} y={264} size={14} color={TONES.red.text}>đường đỏ là mức 0, tức là khi head bị thay bằng 0</T>
  </Fig>
);

const RandomFig = () => {
  const px = (p: number) => 250 + p * 8.4;
  return (
    <Fig h={208} label="Xác suất Window sau khi tắt năm head. Ba mươi lần chọn ngẫu nhiên cho từ 22% đến 63%, còn năm induction head cho 2.5%, nằm ngoài khoảng đó">
      <path d={`M ${px(48.5)} 26 V 148`} stroke="#64748B" strokeWidth={2} strokeDasharray="6 5" />
      <T x={px(48.5)} y={16} color={MUTED}>không tắt 48.5%</T>
      <T x={232} y={62} anchor="end" size={16}>5 head ngẫu nhiên</T>
      <rect x={px(22)} y={42} width={px(63) - px(22)} height={28} rx={14} fill="#B6C2D2" />
      <T x={px(22) - 8} y={62} anchor="end" color={MUTED}>22%</T>
      <T x={px(63) + 8} y={62} anchor="start" color={MUTED}>63%</T>
      <T x={232} y={122} anchor="end" size={16} color={TONES.orange.text}>5 induction head</T>
      <circle cx={px(2.5)} cy={116} r={11} fill={TONES.orange.stroke} />
      <T x={px(2.5) + 20} y={122} anchor="start" size={17} weight={800} color={TONES.orange.text}>2.5%</T>
      <path d={`M ${px(0)} 148 H ${px(70)}`} stroke="#94A3B8" strokeWidth={1.8} />
      {[0, 20, 40, 60].map((v) => <T key={v} x={px(v)} y={168} size={14} weight={600} color={MUTED}>{`${v}%`}</T>)}
      <Note y={200}>Chọn ngẫu nhiên 30 lần trong lớp 4 đến 8, thay bằng output trung bình</Note>
    </Fig>
  );
};

const ScatterFig = () => {
  const px = (v: number) => 120 + v * 690;
  const py = (v: number) => 268 - v * 310;
  return (
    <Fig h={336} label="Mỗi chấm là một head. Trục ngang là chú ý vào Window, trục dọc là xác suất Window sau khi tắt head đó. Mây chấm nằm ngang, head 7.10 nhìn nhiều nhất mà tắt đi vẫn còn 46%">
      <path d={`M 120 14 V 268 H ${px(1) + 20}`} fill="none" stroke="#94A3B8" strokeWidth={1.8} />
      <path d={`M 120 ${py(0.485)} H ${px(1) + 20}`} stroke="#64748B" strokeWidth={2} strokeDasharray="6 5" />
      <T x={px(1) + 28} y={py(0.485) - 2} anchor="start" size={14} color={MUTED}>không</T>
      <T x={px(1) + 28} y={py(0.485) + 15} anchor="start" size={14} color={MUTED}>tắt</T>
      {[0, 0.2, 0.4, 0.6, 0.8].map((v) => <T key={v} x={110} y={py(v) + 5} anchor="end" size={14} weight={600} color={MUTED}>{`${v * 100}%`}</T>)}
      {[0, 0.5, 1].map((v) => <T key={v} x={px(v)} y={288} size={14} weight={600} color={MUTED}>{v}</T>)}
      <T x={132} y={22} anchor="start" size={14} weight={600} color={MUTED}>xác suất "Window" sau khi tắt</T>
      <T x={px(1) + 20} y={308} anchor="end" size={14} weight={600} color={MUTED}>chú ý vào hai chữ "Window"</T>
      <Dots data={ABLATION} px={px} py={py} named={{ '7.10': ['blue', -10, 22], '5.5': ['blue', -12, 6], '11.6': ['orange', 12, 6], '0.9': ['orange', 12, 6], '11.10': ['orange', 12, 6] }} />
      <Note x={420} y={330}>Thay bằng output trung bình. Hệ số tương quan −0.14</Note>
    </Fig>
  );
};

export const ABLATION_SLIDES = {
  'ab-looks-right': slide(<>Ở chữ "Oliver" cuối, head 7.10 dành <B>96% chú ý</B> cho hai chữ "Window", rồi GPT-2 đoán "Window". Ta dễ kết luận rằng head này tạo ra câu trả lời.</>, <LooksRight />),
  'ab-two-stories': slide(<>Attention chỉ cho biết head <B>đọc ở đâu</B>. Thứ nó ghi ra có thể quyết định câu trả lời, cũng có thể không được dùng tới.</>, <TwoStories />),
  'ab-ablation': slide(<>Muốn biết, ta <B>tắt</B> head đó rồi chạy lại đúng câu ấy. Cách này gọi là <B>ablation</B>. Ở đây tắt xong thì GPT-2 còn đoán "Window" chắc hơn một chút.</>, <AblateFig />),
  'ab-five': slide(<>Có thể bốn induction head còn lại đã làm thay 7.10, nên ta <B>tắt cả năm</B>. Kết quả lạ hơn nữa, "Window" lên gần 100%.</>, (
    <Fig h={150} label="Xác suất Window. Không tắt 48.5%, tắt 7.10 53.6%, tắt cả năm induction head 97.5%">
      <Bars x={60} y={6} labelW={230} w={480} h={30} gap={10} best={2} tone="gray" bestTone="orange" fmt={pct} items={[['Không tắt', 0.485], ['Tắt 7.10', 0.536], ['Tắt cả 5 induction head', 0.975]]} />
      <Note y={142}>Tắt bằng cách thay output của head bằng 0</Note>
    </Fig>
  )),
  'ab-mean': slide(<>Giờ thay vì số 0, ta điền <B>output trung bình</B> của head trên vài câu tiếng Anh bình thường. Vẫn năm head đó, kết quả đảo ngược.</>, (
    <div>
      <Table size={17} head={['Thay output bằng', 'Tắt 7.10', 'Tắt cả 5 induction head']} rows={[
        ['Số 0', '53.6%', <Hot key="z" tone="orange">97.5%</Hot>],
        ['Trung bình trên văn bản thường', '46.0%', <Hot key="m">2.5%</Hot>],
      ]} />
      <TableNote>Xác suất "Window". Khi không tắt gì là 48.5%</TableNote>
    </div>
  )),
  'ab-why-zero': slide(<>Dù không có gì để chép, head 5.5 vẫn luôn ghi ra một vector. Theo Wang và cộng sự (2022), các lớp sau có thể đã <B>quen với phần luôn có đó</B>, nên số 0 là một tín hiệu lạ.</>, <NormsFig />),
  'ab-random': slide(<>Tắt năm head bất kỳ cũng có thể làm câu trả lời đổi nhiều. Kết quả chỉ có nghĩa khi nó <B>khác hẳn</B> năm head chọn ngẫu nhiên.</>, <RandomFig />),
  'ab-scatter': slide(<>Làm vậy với từng head trong 144 head. Một head nhìn "Window" nhiều hay ít <B>gần như không cho biết</B> tắt nó đi thì câu trả lời đổi bao nhiêu.</>, <ScatterFig />),
  'ab-fill': slide(<>Output trung bình xóa mọi thứ riêng của câu này, không chỉ cái tên. Muốn hỏi head nào mang chữ "Window", ta chỉ nên <B>đổi đúng chữ đó</B>.</>, (
    <div>
      <Table size={16} head={['Điền vào', 'Thứ bị xóa', 'Tắt 5 head ngẫu nhiên']} rows={[
        ['Số 0', 'Mọi thứ, cả phần head luôn ghi', '21% đến 70%'],
        ['Trung bình trên văn bản thường', 'Mọi thứ riêng của câu này', '22% đến 63%'],
        ['Output của head đó ở câu "Oliver Bridge"', 'Chỉ chữ "Window"', <Hot key="b">43% đến 54%</Hot>],
      ]} />
      <TableNote>Xác suất "Window" qua 30 lần chọn. Khi không tắt là 48.5%, khoảng càng hẹp thì đối chứng càng ổn định</TableNote>
    </div>
  )),
  'ab-sources': slide(<>Các số về GPT-2 trong bài được <B>đo bằng code</B>. Vì sao thay bằng 0 lại đẩy "Window" lên tới 97.5% thì khóa học chưa tìm ra.</>, (
    <Sources items={[
      ['Wang và cộng sự, 2022', 'Interpretability in the Wild'],
      ['Zhang và Nanda, 2023', 'Towards Best Practices of Activation Patching in Language Models'],
      ['Heimersheim và Nanda, 2024', 'How to use and interpret activation patching'],
    ]} />
  )),
};

// ── 4.2 Activation Patching ──

const PairFig = () => (
  <Fig h={220} label="Câu sạch có chữ Window ở token 3 và 10, GPT-2 đoán Window 48.5%. Câu hỏng thay hai chữ đó bằng Bridge, GPT-2 đoán Bridge 54.7%">
    {([['Câu sạch', 'đoán "Window" 48.5%', 'green', 'Window', 0], ['Câu hỏng', 'đoán "Bridge" 54.7%', 'orange', 'Bridge', 100]] as const).map(([t, out, tone, w, y]) => (
      <g key={t}>
        <T x={tokenX(0) - 18} y={y + 24} anchor="start" size={17} weight={800} color={TONES[tone].text}>{t}</T>
        <T x={tokenX(15) + 30} y={y + 24} anchor="end" size={17} weight={800} color={TONES[tone].text}>{out}</T>
        <SentenceRow y={y + 36} tones={{ 3: tone, 10: tone }} swap={{ 3: w, 10: w }} />
      </g>
    ))}
    <Note y={208}>"Hỏng" ở đây nghĩa là dẫn tới câu trả lời khác</Note>
  </Fig>
);

const PatchFig = () => (
  <Fig h={312} label="Lưu một vector của câu sạch rồi chép sang đúng chỗ đó của câu hỏng, xem câu trả lời có đổi từ Bridge về Window không">
    <TwoRuns copy={{ tone: 'green', label: 'chép' }} rows={[
      { text: '… Oliver Window …', tone: 'green', vTone: 'green', note: 'lưu lại', out: 'Window', outTone: 'green' },
      { text: '… Oliver Bridge …', tone: 'orange', vTone: 'green', note: 'thay vector cũ', out: 'Bridge hay Window', open: true },
    ]} />
    <Note y={304}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const lx = (v: number) => 450 + (v + 2.5) * 30;

/** Axis of the logit difference; `scale` adds the 0 to 1 scale below it. */
const DiffAxis = ({ scale }: { scale?: boolean }) => (
  <Fig h={scale ? 172 : 156} label={scale ? 'Hiệu logit −13.51 ứng với 0, 7.18 ứng với 1. Sau khi chép head 7.10 được −12.20, ứng với 0.06' : 'Trục hiệu logit. Câu hỏng ở −13.51, nghiêng về Bridge. Câu sạch ở 7.18, nghiêng về Window'}>
    {!scale && <T x={300} y={18} size={16} color={TONES.orange.text}>nghiêng về "Bridge"</T>}
    {!scale && <T x={665} y={18} size={16} color={TONES.green.text}>nghiêng về "Window"</T>}
    {scale && <T x={892} y={40} anchor="end" size={14} weight={600} color={MUTED}>hiệu logit</T>}
    {scale && <T x={892} y={142} anchor="end" size={14} weight={600} color={MUTED}>mức khôi phục</T>}
    <path d={`M ${lx(-15)} 82 H ${lx(10)}`} stroke="#94A3B8" strokeWidth={2.4} />
    {!scale && <path d={`M ${lx(0)} 34 V 108`} stroke="#94A3B8" strokeWidth={1.8} strokeDasharray="6 5" />}
    {!scale && <T x={lx(0)} y={128} color={MUTED}>0</T>}
    {([[-13.51, 'câu hỏng', '−13.51', '0', 'orange'], [7.18, 'câu sạch', '7.18', '1', 'green']] as const).map(([v, t, s, r, tone]) => (
      <g key={t}>
        <circle cx={lx(v)} cy={82} r={11} fill={TONES[tone].stroke} />
        <T x={lx(v)} y={60} size={18} weight={800} color={TONES[tone].text}>{s}</T>
        <T x={lx(v)} y={scale ? 164 : 114} size={15} color={TONES[tone].text}>{t}</T>
        {scale && <T x={lx(v)} y={142} size={18} weight={800} color={TONES[tone].text}>{r}</T>}
      </g>
    ))}
    {scale && (
      <g>
        <circle cx={lx(-12.2)} cy={82} r={9} fill={DEEP_BLUE} />
        <path d={`M ${lx(-12.2) + 5} 74 L ${lx(-12.2) + 28} 30`} stroke={DEEP_BLUE} strokeWidth={1.8} />
        <T x={lx(-12.2) + 34} y={30} anchor="start" size={17} weight={800} color={DEEP_BLUE}>−12.20 khi chép 7.10</T>
        <path d={`M ${lx(-12.2) + 5} 90 L ${lx(-12.2) + 28} 124`} stroke={DEEP_BLUE} strokeWidth={1.8} />
        <T x={lx(-12.2) + 34} y={138} anchor="start" size={18} weight={800} color={DEEP_BLUE}>0.06</T>
      </g>
    )}
  </Fig>
);

const WhereFig = () => (
  <Fig h={262} label="Mức khôi phục khi chép một vector. Trước lớp 0, hai chữ Window cho 0.37 và 0.69, token cuối cho 0. Trước lớp 11, hai chữ Window còn 0.09 và 0.03, token cuối cho 0.78">
    {([['trước lớp 0', 330], ['trước lớp 11', 730]] as const).map(([t, x]) => <T key={t} x={x} y={18} size={16} color={MUTED}>{t}</T>)}
    {([['"Window" thứ nhất', 0.37, 0.09], ['"Window" thứ hai', 0.69, 0.03], ['"Oliver" cuối', 0, 0.78]] as const).map(([t, a, b], i) => {
      const y = 58 + i * 72;
      return (
        <g key={t}>
          <T x={232} y={y + 6} anchor="end" size={16}>{t}</T>
          <Arrow pts={[[248, y], [860, y]]} width={3} color="#CBD5E1" />
          {([[330, a], [730, b]] as const).map(([x, v]) => (
            <g key={x}>
              <rect x={x - 46} y={y - 24} width={92} height={48} rx={12} fill="#FFFFFF" />
              <rect x={x - 46} y={y - 24} width={92} height={48} rx={12} fill={heat(v)} />
              <T x={x} y={y + 7} size={19} weight={800} color={v > 0.6 ? '#FFFFFF' : DEEP_BLUE}>{v.toFixed(2)}</T>
            </g>
          ))}
        </g>
      );
    })}
    <Arrow pts={[[384, 136], [674, 196]]} color={DEEP_BLUE} width={3.6} />
    <Note y={254}>Số trong ô là mức khôi phục</Note>
  </Fig>
);

const BothWays = () => (
  <Fig h={296} label="Denoising chép từ câu sạch sang câu hỏng, mức khôi phục từ 0 lên 0.20. Noising chép từ câu hỏng sang câu sạch, từ 1 xuống 0.76">
    {([[4, 'Denoising', 'chép sang câu hỏng', 'green', '0', '0.20', true], [466, 'Noising', 'chép sang câu sạch', 'orange', '1', '0.76', false]] as const).map(([x, t, sub, tone, a, b, down]) => (
      <g key={t}>
        <T x={x + 215} y={20} size={19} weight={800} color={DEEP_BLUE}>{t}</T>
        <T x={x + 215} y={42} size={15} weight={600} color={MUTED}>{sub}</T>
        {([['Câu sạch', 'green', 62], ['Câu hỏng', 'orange', 192]] as const).map(([name, c, y], i) => {
          const target = (i === 1) === down;
          return (
            <g key={name}>
              <Box x={x} y={y} w={104} h={46} t={name} tone={c} />
              <Arrow pts={[[x + 108, y + 23], [x + 160, y + 23]]} head={false} width={3.4} />
              <Vec x={x + 158} y={y} v={['2', '−1', '3']} pitch={36} tone={tone} size={14} />
              {target && <Arrow pts={[[x + 276, y + 23], [x + 312, y + 23]]} color={TONES[tone].stroke} width={3.4} />}
              {target && <T x={x + 372} y={y + 30} size={18} weight={800} color={TONES[tone].text}>{`${a} → ${b}`}</T>}
            </g>
          );
        })}
        <Arrow pts={down ? [[x + 216, 114], [x + 216, 186]] : [[x + 216, 186], [x + 216, 114]]} color={TONES[tone].stroke} width={4.4} />
      </g>
    ))}
    <path d="M 450 14 V 246" stroke="#E2E8F0" strokeWidth={2} />
    <Note y={282}>Chép output của năm induction head, đo mức khôi phục. Số trong vector chỉ để minh họa</Note>
  </Fig>
);

export const PATCHING_SLIDES = {
  'ap-pair': slide(<>Đổi "Window" thành "Bridge" thì GPT-2 đoán "Bridge". Hai câu giống nhau ở mọi chỗ khác, nên khác biệt trong câu trả lời <B>chỉ có thể đến từ chữ đó</B>.</>, <PairFig />),
  'ap-copy': slide(<>Chạy câu sạch và lưu lại các vector, sau đó chạy câu hỏng và <B>chép đúng một vector</B> sang. Cách này gọi là <B>activation patching</B>.</>, <PatchFig />),
  'ap-logit': slide(<>Ta đo bằng <B>hiệu logit</B>, tức là điểm (logit) của "Window" trừ điểm của "Bridge". Số dương là nghiêng về "Window", số âm là nghiêng về "Bridge".</>, <DiffAxis />),
  'ap-prob': slide(<>Chép riêng output của head 7.10 sang câu hỏng. Nhìn xác suất thì như không có gì, nhìn hiệu logit thì thấy nó <B>đã nhích lên</B>.</>, (
    <Table size={17} head={['Câu hỏng', 'Trước khi chép', 'Sau khi chép 7.10']} rows={[['Xác suất "Window"', '0.00007%', '0.0003%'], ['Hiệu logit', '−13.51', <Hot key="d">−12.20</Hot>]]} />
  )),
  'ap-score': slide(<>Đặt câu hỏng là <B>0</B> và câu sạch là <B>1</B>. Chép 7.10 được 0.06, tức là đi được 6% quãng đường về "Window". Ta gọi số này là <B>mức khôi phục</B>.</>, (
    <div className="space-y-5">
      <Formula tex="\text{mức khôi phục} = \frac{\text{sau khi chép} - \text{câu hỏng}}{\text{câu sạch} - \text{câu hỏng}} = \frac{-12.20 - (-13.51)}{7.18 - (-13.51)} = 0.06" />
      <DiffAxis scale />
    </div>
  )),
  'ap-where': slide(<>Chép chữ "Window" thứ hai trước lớp 0 thì có tác dụng lớn, chép trước lớp 11 thì gần như không. Lúc đó cái tên <B>đã được chuyển sang token cuối</B>.</>, <WhereFig />),
  'ap-both-ways': slide(<>Chép từ câu sạch sang câu hỏng để hỏi phần đó có <B>đủ</B> để đưa câu trả lời về không. Chép ngược lại để hỏi mô hình có <B>cần</B> nó không.</>, <BothWays />),
  'ap-and-or': slide(<>Nếu đáp án cần cả A và B thì làm hỏng A là đã sai, nhưng sửa riêng A thì chưa đủ. Nếu chỉ cần A hoặc B thì <B>ngược lại</B>.</>, (
    <div>
      <Table size={17} head={['Đáp án cần', 'Chép A sạch vào câu hỏng', 'Chép A hỏng vào câu sạch']} rows={[
        ['cả A và B', 'vẫn sai', <Hot key="a">thành sai</Hot>],
        ['A hoặc B', <Hot key="b">thành đúng</Hot>, 'vẫn đúng'],
      ]} />
      <TableNote>Ô màu xanh là lúc ta thấy được A quan trọng. Ví dụ của Heimersheim và Nanda, 2024</TableNote>
    </div>
  )),
  'ap-pair-limits': slide(<>Patching chỉ thấy phần mang <B>thứ khác nhau</B> giữa hai câu. Phần nào làm việc giống hệt ở cả hai câu thì không hiện ra.</>, (
    <Table size={16} head={['Đổi trong câu', 'Tìm được', 'Không thấy']} rows={[
      ['"Window" thành "Bridge"', 'phần mang cái tên', 'phần biết đây là tên người'],
      ['Tên ở câu đầu, để tên không còn lặp', 'phần nhận ra tên đã gặp', 'phần biết đây là câu tiếng Anh'],
    ]} />
  )),
  'ap-sources': slide(<>Hiệu logit và cách đổi câu trong bài theo <B>khuyến nghị</B> của hai bài đầu.</>, (
    <Sources items={[
      ['Zhang và Nanda, 2023', 'Towards Best Practices of Activation Patching in Language Models'],
      ['Heimersheim và Nanda, 2024', 'How to use and interpret activation patching'],
      ['Vig và cộng sự, 2020', 'Causal Mediation Analysis for Interpreting Neural NLP: The Case of Gender Bias'],
    ]} />
  )),
};
