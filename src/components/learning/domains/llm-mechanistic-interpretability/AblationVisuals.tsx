// Chapter 4, lesson 4.1: switching heads off.
// Every number without the note "chỉ để minh họa" was measured on GPT-2 small with the sentence of chapter 1, and lab 4.2 prints it again.
import { Arrow, B, Bars, Box, DEEP_BLUE, Fig, MUTED, slide, Sources, T, Table, TONES, type ToneName, Vec } from '../deep-learning/transformer/kit';
import { ABLATION } from './causalData';
import { GptMap } from './GptMap';
import { Dots, Hot, ILLUSTRATIVE, Known, Look, NamedVec, Note, SentenceRow, tokenX } from './shared';

const pct = (v: number) => `${(v * 100).toFixed(1)}%`;

const LooksRight = () => (
  <Fig h={262} label='Từ chữ Oliver cuối, head 7.10 nhìn hai chữ Window với mức chú ý 0.16 và 0.80. GPT-2 đoán token kế tiếp là Window, 48.5%'>
    <Look from={15} to={3} y={152} h={168} w={2} label="0.16" />
    <Look from={15} to={10} y={152} h={78} w={6} label="0.80" />
    <T x={12} y={40} anchor="start" size={16} color={TONES.green.text}>head 7.10</T>
    <SentenceRow y={154} tones={{ 3: 'green', 10: 'green', 15: 'gray' }} fade />
    <T x={tokenX(15) - 118} y={242} anchor="end" size={15} weight={500} color={MUTED}>GPT-2 đoán token kế tiếp</T>
    <Arrow pts={[[tokenX(15), 192], [tokenX(15), 212]]} />
    <Box x={tokenX(15) - 108} y={216} w={150} h={42} t="Window 48.5%" tone="gray" size={16} />
  </Fig>
);

/** Two explanations of one attention pattern. `on` lights one of them. */
const StoriesFig = ({ on }: { on?: 0 | 1 }) => (
  <Fig h={226} label="Hai khả năng. Hoặc riêng head 7.10 đẩy câu trả lời lên, hoặc nhiều head khác cũng đẩy Window lên">
    {([[20, 'Riêng 7.10 đẩy "Window"', true], [470, 'Nhiều head cùng đẩy "Window"', false]] as const).map(([x, t, own], i) => (
      <g key={x} opacity={on === undefined || on === i ? 1 : 0.22}>
        <T x={x + 205} y={20} size={17} color={on === i ? DEEP_BLUE : undefined}>{t}</T>
        <Box x={x} y={52} w={150} h={52} t="Head 7.10" sub='nhìn "Window"' tone="green" />
        <Box x={x} y={142} w={150} h={52} t="Các head khác" tone="gray" />
        <Box x={x + 280} y={96} w={130} h={52} t="Window" tone="gray" size={17} />
        <Arrow pts={[[x + 156, 78], [x + 274, 112]]} width={own ? 6 : 3} color={TONES.green.stroke} />
        {!own && <Arrow pts={[[x + 156, 168], [x + 274, 132]]} width={6} color="#64748B" />}
      </g>
    ))}
    <path d="M 450 8 V 214" stroke="#E2E8F0" strokeWidth={2} />
  </Fig>
);

/** The stream goes on while one of the twelve heads of layer 7 gets its output replaced. */
const SwitchFig = () => (
  <Fig h={286} label="Lớp 7 có 12 head. Phần head 7.10 ghi bị thay, 11 head kia vẫn cộng vào residual stream, rồi lớp 8 đến 11 chạy tiếp">
    <Arrow pts={[[10, 214], [890, 214]]} width={6} />
    <T x={418} y={242} size={15} weight={500} color={MUTED}>residual stream</T>
    <Box x={40} y={188} w={130} h={52} t="Lớp 0 đến 6" tone="gray" size={16} />
    <rect x={206} y={16} width={424} height={158} rx={16} fill="none" stroke="#CBD5E1" strokeWidth={1.8} strokeDasharray="6 5" />
    <T x={222} y={40} anchor="start" size={15} color={MUTED}>Lớp 7, mười hai head</T>
    {Array.from({ length: 12 }, (_, h) => {
      const x = 222 + h * 33;
      const off = h === 10;
      return (
        <g key={h}>
          <rect x={x} y={58} width={28} height={44} rx={7} fill={off ? '#FFFFFF' : TONES.green.fill} stroke={off ? TONES.red.stroke : TONES.green.stroke} strokeWidth={off ? 2.8 : 1.6} />
          <T x={x + 14} y={85} size={14} color={off ? TONES.red.text : TONES.green.text}>{h}</T>
          <Arrow pts={[[x + 14, 104], [x + 14, 208]]} width={off ? 3.4 : 1.6} color={off ? TONES.red.stroke : TONES.green.stroke} />
        </g>
      );
    })}
    <Arrow pts={[[690, 128], [578, 128]]} color={TONES.red.stroke} width={3.4} />
    <Box x={694} y={102} w={196} h={52} t="vector thay thế" sub="cho phần 7.10 ghi" tone="red" size={16} />
    <Box x={694} y={188} w={150} h={52} t="Lớp 8 đến 11" tone="gray" size={16} />
    <Note y={278}>Làm như vậy ở cả 16 token của câu</Note>
  </Fig>
);

const MeanFig = () => (
  <Fig h={256} label="Một head ghi 5, 1 ở câu một, 5, 2 ở câu hai, 5, 0 ở câu ba. Trung bình là 5, 1">
    {([['câu thường 1', ['5', '1']], ['câu thường 2', ['5', '2']], ['câu thường 3', ['5', '0']]] as const).map(([t, v], i) => (
      <g key={t}>
        <T x={236} y={46 + i * 66} anchor="end" size={16}>{t}</T>
        <Vec x={256} y={20 + i * 66} v={v} tone="gray" pitch={62} />
        <Arrow pts={[[396, 42 + i * 66], [560, 108]]} width={2} />
      </g>
    ))}
    <T x={650} y={70} size={16} weight={800} color={DEEP_BLUE}>trung bình</T>
    <Vec x={584} y={84} v={['5', '1']} tone="blue" pitch={64} />
    <Note y={248}>Số chỉ để minh họa. Với GPT-2, ta dùng 4 câu và mỗi vector có 768 số, bỏ token đầu câu</Note>
  </Fig>
);

/** What a head writes on this sentence, with the mean, with zeros. `lit` marks the number that is always there. */
const FillFig = () => (
  <Fig h={236} label="Head ghi 5, 2. Điền trung bình là 5, 1, số 5 còn nguyên. Điền số 0 là 0, 0, số 5 mất">
    {([['Head ghi ở câu này', ['5', '2'], ''], ['Điền trung bình', ['5', '1'], 'số 5 vẫn còn'], ['Điền số 0', ['0', '0'], 'số 5 mất luôn']] as const).map(([t, v, note], i) => (
      <g key={t}>
        <T x={336} y={52 + i * 66} anchor="end" size={17}>{t}</T>
        <Vec x={360} y={24 + i * 66} v={v} tone={i === 2 ? 'orange' : 'gray'} pitch={74} focus={[0]} />
        <T x={534} y={52 + i * 66} anchor="start" size={17} weight={800} color={i === 2 ? TONES.orange.text : MUTED}>{note}</T>
      </g>
    ))}
    <Note y={228}>{ILLUSTRATIVE}</Note>
  </Fig>
);

/** Length of the vector head 5.5 writes at each of the 16 tokens. */
const NORMS = [7.2, 7.2, 7.1, 7.2, 6.8, 7.1, 7.1, 7, 7.1, 13.9, 17.1, 10.3, 8.2, 8.1, 7, 15.1];

const NormsFig = () => (
  <Fig h={278} label="Độ dài vector head 5.5 ghi ra ở từng token. Token nào cũng từ 6.8 trở lên, cao nhất là 17.1 ở chữ Window thứ hai">
    <T x={12} y={16} anchor="start" size={14} weight={600} color={MUTED}>độ dài vector head 5.5 ghi ra</T>
    <T x={12} y={56} anchor="start" size={16} color={MUTED}>Cột xám, gần như cùng một vector (cosine từ 0.91)</T>
    <T x={12} y={82} anchor="start" size={16} color={TONES.green.text}>Cột xanh lá, từ đã gặp ở phía trước nên có thứ để chép</T>
    {NORMS.map((v, i) => (
      <g key={i}>
        <rect x={tokenX(i) - 13} y={198 - v * 9.4} width={26} height={v * 9.4} rx={5} fill={v > 9 ? TONES.green.stroke : '#B6C2D2'} />
        <T x={tokenX(i)} y={190 - v * 9.4} size={13} color={v > 9 ? TONES.green.text : MUTED}>{v.toFixed(1)}</T>
      </g>
    ))}
    <path d="M 12 199 H 888" stroke={TONES.orange.stroke} strokeWidth={2.4} strokeDasharray="7 5" />
    <SentenceRow y={208} />
    <Note y={270}>Đường cam là mức 0. Theo Wang và cộng sự (2022), các lớp sau có thể đã quen với phần luôn có này</Note>
  </Fig>
);

const px5 = (p: number) => 250 + p * 8.4;

const RandomFig = () => (
  <Fig h={208} label="Xác suất Window sau khi tắt năm head. Ba mươi lần chọn ngẫu nhiên cho từ 22% đến 63%, còn năm induction head cho 2.5%, nằm ngoài khoảng đó">
    <path d={`M ${px5(48.5)} 26 V 148`} stroke="#64748B" strokeWidth={2} strokeDasharray="6 5" />
    <T x={px5(48.5)} y={16} color={MUTED}>không tắt 48.5%</T>
    <T x={232} y={62} anchor="end" size={16}>5 head ngẫu nhiên, 30 lần</T>
    <rect x={px5(22)} y={42} width={px5(63) - px5(22)} height={28} rx={14} fill="#B6C2D2" />
    <T x={px5(22) - 8} y={62} anchor="end" color={MUTED}>22%</T>
    <T x={px5(63) + 8} y={62} anchor="start" color={MUTED}>63%</T>
    <T x={232} y={122} anchor="end" size={16} color={DEEP_BLUE}>5 induction head</T>
    <circle cx={px5(2.5)} cy={116} r={11} fill={DEEP_BLUE} />
    <T x={px5(2.5) + 20} y={122} anchor="start" size={17} weight={800} color={DEEP_BLUE}>2.5%</T>
    <path d={`M ${px5(0)} 148 H ${px5(70)}`} stroke="#94A3B8" strokeWidth={1.8} />
    {[0, 20, 40, 60].map((v) => <T key={v} x={px5(v)} y={168} size={14} weight={600} color={MUTED}>{`${v}%`}</T>)}
    <Note y={200}>Xác suất "Window" sau khi tắt</Note>
  </Fig>
);

const CHANGE = ABLATION.map(([h, look, p]) => [h, look, p - 0.485] as const);

const ScatterFig = () => {
  const px = (v: number) => 130 + v * 640;
  const py = (v: number) => 150 - v * 290;
  return (
    <Fig h={318} label="Mỗi chấm là một head. Trục ngang là mức chú ý vào Window, trục dọc là xác suất Window tăng hay giảm khi tắt head đó. Head 7.10 nhìn nhiều nhất mà gần mức 0. Head 0.9 nhìn ít mà giảm 42 điểm phần trăm. Head 11.10 làm tăng 27 điểm">
      <path d="M 130 24 V 284" stroke="#94A3B8" strokeWidth={1.8} />
      <path d={`M 130 ${py(0)} H ${px(1) + 24}`} stroke="#64748B" strokeWidth={2} />
      {([[0.2, '+20'], [0, '0'], [-0.2, '−20'], [-0.4, '−40']] as const).map(([v, t]) => <T key={t} x={118} y={py(v) + 5} anchor="end" size={14} weight={600} color={MUTED}>{t}</T>)}
      <T x={142} y={18} anchor="start" size={14} weight={600} color={MUTED}>xác suất "Window" đổi bao nhiêu điểm phần trăm khi tắt</T>
      {[0, 0.5, 1].map((v) => <T key={v} x={px(v)} y={302} size={14} weight={600} color={MUTED}>{v}</T>)}
      <T x={px(1) + 24} y={280} anchor="end" size={14} weight={600} color={MUTED}>mức chú ý vào hai chữ "Window"</T>
      <Dots data={CHANGE} px={px} py={py} named={{ '7.10': ['blue', 12, -10], '0.9': ['orange', 12, 6], '11.10': ['green', 12, 6] }} />
      <T x={px(0.26) + 44} y={py(-0.415) + 6} anchor="start" size={14} weight={500} color={MUTED}>head này nhìn ít mà tắt thì hỏng</T>
      <T x={px(0.54) + 62} y={py(0.265) + 6} anchor="start" size={14} weight={500} color={MUTED}>head kéo "Window" xuống (bài 2.7)</T>
    </Fig>
  );
};

const TooMuchFig = () => (
  <Fig h={272} label="Head ghi 5, 3, 4. Điền trung bình thì hai số sau đều đổi. Ta chỉ muốn đổi số nói về cái họ">
    {([['Head ghi ở câu này', ['5', '3', '4'], undefined], ['Điền trung bình', ['5', '0', '1'], [1, 2]], ['Điều ta muốn', ['5', '0', '4'], [1]]] as const).map(([t, v, hot], i) => (
      <g key={t}>
        <T x={286} y={66 + i * 72} anchor="end" size={17} color={i === 2 ? DEEP_BLUE : undefined}>{t}</T>
        <NamedVec x={310} y={38 + i * 72} v={v} names={i ? undefined : ['luôn có', 'họ "Window"', 'từ trước là tên']} tone={i === 1 ? 'orange' : i === 2 ? 'blue' : 'gray'} pitch={118} focus={hot} />
        <T x={690} y={66 + i * 72} anchor="start" size={16} weight={600} color={MUTED}>{['', 'hai số bị đổi', 'chỉ đổi cái họ'][i]}</T>
      </g>
    ))}
    <Note y={264}>{ILLUSTRATIVE}</Note>
  </Fig>
);

const Three = ({ items, best, tone, label }: { items: ReadonlyArray<readonly [string, number]>; best: number; tone: ToneName; label: string }) => (
  <Fig h={items.length * 48 + 34} label={label}>
    <Bars x={60} y={6} labelW={270} w={440} h={36} gap={12} best={best} tone="gray" bestTone={tone} fmt={pct} items={items} />
    <Note y={items.length * 48 + 28}>Xác suất "Window" là token kế tiếp</Note>
  </Fig>
);

export const ABLATION_SLIDES = {
  'ab-so-far': slide(<>Ba chương vừa rồi ta chủ yếu đọc trọng số và mức chú ý. Muốn biết phần nào <B>thật sự quyết định câu trả lời</B>, chương này ta sửa thử từng phần khi GPT-2 đang chạy.</>, <GptMap on={['attention']} />),
  'ab-looks-right': slide(<>Ở chữ "Oliver" cuối, head 7.10 dành <B>96% chú ý</B> cho hai chữ "Window", rồi GPT-2 đoán "Window". Nhìn vậy, ta dễ kết luận rằng chính head này tạo ra câu trả lời.</>, <LooksRight />),
  'ab-two-stories': slide(<>Nhưng mức chú ý chỉ cho biết head <B>nhìn vào đâu</B>. Có hai khả năng đều cho ra đúng hình chú ý vừa rồi.</>, <StoriesFig />),
  'ab-story-own': slide(<>Khả năng thứ nhất là câu trả lời dựa hẳn vào 7.10. Nếu đúng, bỏ phần 7.10 ghi đi thì xác suất "Window" phải <B>giảm mạnh</B>.</>, <StoriesFig on={0} />),
  'ab-story-others': slide(<>Khả năng thứ hai là nhiều head cùng đẩy "Window" lên. Nếu đúng, bỏ riêng 7.10 thì câu trả lời <B>gần như không đổi</B>.</>, <StoriesFig on={1} />),
  'ab-switch': slide(<>Để kiểm, ta <B>tắt</B> head 7.10. Phần nó ghi vào residual stream bị thay bằng một vector khác, còn mọi head và mọi lớp khác vẫn chạy như thường. Cách này gọi là ablation.</>, <SwitchFig />),
  'ab-mean': slide(<>Vector thay thế không được nói gì về câu Oliver. Ta lấy <B>trung bình</B> những gì chính head đó ghi khi đọc vài câu tiếng Anh bình thường.</>, <MeanFig />),
  'ab-one': slide(<>Tắt riêng 7.10 thì xác suất "Window" chỉ giảm từ 48.5% xuống 46.0%. Vậy ở câu này, câu trả lời <B>không dựa vào một mình 7.10</B>, đúng như khả năng thứ hai.</>, (
    <Three best={1} tone="blue" label="Không tắt 48.5%, tắt 7.10 còn 46.0%" items={[['Không tắt', 0.485], ['Tắt 7.10', 0.46]]} />
  )),
  'ab-five': slide(<>Ở chương 2, bốn induction head khác cũng nhìn "Window". Có thể chúng làm cùng việc với 7.10, nên ta tắt cả năm. Lần này "Window" <B>gần như biến mất</B>.</>, (
    <Three best={2} tone="blue" label="Không tắt 48.5%, tắt 7.10 còn 46.0%, tắt cả năm induction head còn 2.5%" items={[['Không tắt', 0.485], ['Tắt 7.10', 0.46], ['Tắt cả 5 induction head', 0.025]]} />
  )),
  'ab-random': slide(<>Có thể tắt năm head nào GPT-2 cũng hỏng như vậy. Ta chọn ngẫu nhiên năm head khác ở lớp 4 đến 8 rồi tắt, làm 30 lần, và <B>không lần nào</B> xuống gần 2.5%.</>, <RandomFig />),
  'ab-names': slide(<>Một câu thì chưa đủ. Với 16 họ khác nhau, tắt cả năm head làm xác suất trung bình giảm <B>khoảng một nửa</B>. "Window" là họ hỏng nặng nhất.</>, (
    <Fig h={176} label="Trung bình 16 họ. Không tắt 54%, tắt năm induction head còn 26%, riêng Window còn 2.5%">
      <Bars x={60} y={6} labelW={290} w={440} h={36} gap={12} best={1} tone="gray" bestTone="blue" fmt={(v) => `${+(v * 100).toFixed(1)}%`} items={[['Không tắt, trung bình 16 họ', 0.54], ['Tắt 5 head, trung bình 16 họ', 0.26], ['Tắt 5 head, họ "Window"', 0.025]]} />
      <Note y={170}>Xác suất họ của Oliver là token kế tiếp. Sau khi tắt, 10 trên 16 họ vẫn đứng đầu</Note>
    </Fig>
  )),
  'ab-scatter': slide(<>Giờ ta tắt lần lượt cả 144 head, vẫn điền trung bình. Head 7.10 nhìn "Window" nhiều nhất mà tắt đi gần như không sao, vậy nhìn nhiều <B>chưa chắc quan trọng</B>.</>, <ScatterFig />),
  'ab-zero': slide(<>Cũng có người tắt head bằng cách đơn giản hơn, là điền toàn số 0. Ta thử với đúng năm head đó thì "Window" không giảm mà lại <B>tăng lên 97.5%</B>.</>, (
    <Three best={2} tone="orange" label="Không tắt 48.5%, tắt năm head bằng trung bình còn 2.5%, tắt năm head bằng số 0 lên 97.5%" items={[['Không tắt', 0.485], ['Tắt 5 head, điền trung bình', 0.025], ['Tắt 5 head, điền số 0', 0.975]]} />
  )),
  'ab-why-zero': slide(<>Hai cách điền khác nhau ở phần mà head lúc nào cũng ghi. Trong ví dụ nhỏ này, đó là số 5 ở mọi câu. Điền trung bình thì giữ được nó, còn điền số 0 thì <B>xóa luôn cả nó</B>.</>, <FillFig />),
  'ab-norms': slide(<>GPT-2 cũng có một phần như vậy. Khi chưa có gì để chép, head 5.5 vẫn ghi ra <B>gần như cùng một vector</B> ở mọi token.</>, <NormsFig />),
  'ab-report': slide(<>Cùng năm head, đổi cách điền thì kết luận ngược hẳn. Vì vậy một kết quả tắt head chỉ có nghĩa khi <B>nói rõ ba điều</B> này.</>, (
    <Table size={17} head={['Cần nói rõ', 'Ở bài này']} rows={[
      [<Hot key="a">Tắt gì</Hot>, 'năm induction head, ở mọi token'],
      [<Hot key="b">Điền gì vào</Hot>, 'trung bình trên 4 câu tiếng Anh bình thường'],
      [<Hot key="c">So với gì</Hot>, '30 lần tắt năm head chọn ngẫu nhiên'],
    ]} />
  )),
  'ab-too-much': slide(<>Điền trung bình vẫn xóa <B>mọi thứ riêng của câu này</B>, không chỉ cái họ. Ta cần một cách chỉ đổi đúng phần nói về "Window", và bài 4.3 sẽ làm việc đó.</>, <TooMuchFig />),
  'ab-known': slide(<>Ta đã có câu trả lời đầu tiên về 7.10. Nó thuộc <B>một nhóm cùng làm một việc</B>, và tắt cả nhóm mới thấy câu trả lời hỏng.</>, (
    <Known rows={[
      ['Tắt riêng 7.10 gần như không sao, tắt cả năm induction head thì "Window" gần như biến mất', 'Phần nào trong những thứ bị xóa đã làm hỏng câu trả lời'],
      ['Với 16 họ, tắt cả năm làm xác suất trung bình giảm khoảng một nửa', 'Vì sao tắt riêng head 0.9 lại hỏng nặng'],
      ['Điền số 0 xóa cả phần head luôn ghi', 'Vì sao điền số 0 lại đẩy "Window" lên 97.5%'],
    ]} />
  )),
  'ab-sources': slide(<>Mọi số trong bài do khóa học đo trên GPT-2 small, và bạn sẽ <B>chạy lại chúng ở lab 4.2</B>.</>, (
    <Sources items={[
      ['Wang và cộng sự, 2022', 'Interpretability in the Wild'],
      ['Zhang và Nanda, 2023', 'Towards Best Practices of Activation Patching in Language Models'],
      ['Heimersheim và Nanda, 2024', 'How to use and interpret activation patching'],
    ]} />
  )),
};
