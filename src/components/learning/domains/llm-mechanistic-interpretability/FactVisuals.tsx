// Chapter 4, lesson 4.7: where facts are stored. Every number comes from the cited papers.
import { Arrow, B, Bars, Box, DEEP_BLUE, Fig, MUTED, Plus, slide, Sources, T, Table, TONES } from '../deep-learning/transformer/kit';
import { Hot, Note, TableNote, TwoRuns } from './shared';

const TraceFig = () => (
  <Fig h={312} label="Câu The Space Needle is in downtown cho ra Seattle. Cộng nhiễu vào tên tòa tháp rồi chép lại một vector sạch, xem Seattle có trở lại không">
    <TwoRuns copy={{ tone: 'green', label: 'chép một vector' }} rows={[
      { text: 'The Space Needle is in …', vTone: 'green', note: 'lưu lại', out: 'Seattle', outTone: 'green' },
      { text: 'The Space Needle is in …', tone: 'orange', vTone: 'green', note: 'thay vector cũ', out: 'Seattle trở lại?', open: true },
    ]} />
    <T x={124} y={268} size={15} color={TONES.orange.text}>cộng nhiễu vào cái tên</T>
    <Note y={304}>Số trong vector chỉ để minh họa</Note>
  </Fig>
);

const SitesFig = () => {
  const px = (l: number) => 200 + l * 13.6;
  return (
    <Fig h={312} label="Lưới token theo lớp của GPT-2 XL. Hai vùng nổi lên là token cuối của tên ở các lớp giữa, cao nhất 8.7% ở lớp 15, và token cuối của câu ở các lớp cuối">
      {['đầu tên', 'giữa tên', 'cuối tên', 'ngay sau tên', 'các token sau', 'cuối câu'].map((t, i) => {
        const hot = i === 2 || i === 5;
        return (
          <g key={t}>
            <T x={186} y={28 + i * 38} anchor="end" size={16} weight={hot ? 800 : 600} color={hot ? DEEP_BLUE : MUTED}>{t}</T>
            <rect x={px(0)} y={8 + i * 38} width={px(47) - px(0)} height={30} rx={8} fill="#F1F5F9" />
          </g>
        );
      })}
      <rect x={px(10)} y={84} width={px(20) - px(10)} height={30} rx={8} fill={DEEP_BLUE} opacity={0.72} />
      <T x={px(21)} y={105} anchor="start" size={16} weight={800} color={DEEP_BLUE}>cao nhất 8.7% ở lớp 15</T>
      <rect x={px(33)} y={198} width={px(47) - px(33)} height={30} rx={8} fill={DEEP_BLUE} opacity={0.72} />
      {[0, 15, 30, 47].map((l) => <T key={l} x={px(l)} y={254} size={14} weight={600} color={MUTED}>{l}</T>)}
      <T x={px(47) + 14} y={254} anchor="start" size={14} weight={600} color={MUTED}>lớp</T>
      <Note y={284}>Phác lại hình 2 của Meng và cộng sự, 2022, ranh giới vùng đọc bằng mắt. Mô hình GPT-2 XL</Note>
      <Note y={304}>8.7% là xác suất trung bình được trả lại, trong khi nhiễu làm mất trung bình 18.6%</Note>
    </Fig>
  );
};

const MemoryFig = () => (
  <Fig h={262} label="MLP như một bảng tra. Câu Stay with you for a khớp với key nhận khoảng thời gian kết thúc bằng a, nên value while được cộng vào output">
    <T x={400} y={18} size={16} weight={800} color={DEEP_BLUE}>key</T>
    <T x={560} y={18} size={16} weight={800} color={DEEP_BLUE}>độ khớp</T>
    <T x={692} y={18} size={16} weight={800} color={DEEP_BLUE}>value</T>
    <Box x={6} y={96} w={190} h={54} t="Stay with you for a" size={16} />
    {([['khoảng thời gian', 'kết thúc bằng "a"', 84, '"while"', 1], ['mẫu khác', '', 8, 'từ khác', 0], ['mẫu khác', '', 5, 'từ khác', 0]] as const).map(([k, sub, w, v, on], i) => {
      const y = 34 + i * 70;
      return (
        <g key={i}>
          <Arrow pts={[[202, 123], [292, y + 27]]} color={on ? TONES.orange.stroke : '#CBD5E1'} width={on ? 3.6 : 2} />
          <Box x={298} y={y} w={204} h={54} t={k} sub={sub || undefined} tone={on ? 'orange' : 'gray'} size={16} op={on ? 1 : 0.6} />
          <rect x={518} y={y + 15} width={w} height={24} rx={Math.min(8, w / 2)} fill={on ? TONES.orange.stroke : '#B6C2D2'} />
          <Box x={636} y={y} w={112} h={54} t={v} tone={on ? 'orange' : 'gray'} size={16} op={on ? 1 : 0.6} />
          {on === 1 && <Arrow pts={[[754, y + 27], [830, y + 27], [830, 108]]} color={TONES.orange.stroke} width={3.6} />}
        </g>
      );
    })}
    <Plus x={830} y={123} />
    <Arrow pts={[[830, 138], [830, 172]]} />
    <Box x={772} y={176} w={116} h={48} t='"while"' tone="blue" size={17} />
    <Note y={254}>Ví dụ theo hình 1 của Geva và cộng sự, 2020. Độ dài thanh chỉ để minh họa</Note>
  </Fig>
);

export const FACT_SLIDES = {
  'fr-not-there': slide(<>"Window" và "Mary" đều có sẵn trong câu để chép. Còn "Seattle" không có trong câu, mô hình phải <B>nhớ từ lúc train</B>.</>, (
    <div>
      <Table size={17} head={['Câu', 'Từ kế tiếp', 'Lấy ở đâu']} rows={[
        ['… Today Oliver', 'Window', 'chép từ câu'],
        ['… John gave a drink to', 'Mary', 'chép từ câu'],
        ['The Space Needle is in downtown', 'Seattle', <Hot key="s">nhớ từ lúc train</Hot>],
      ]} />
      <TableNote>Space Needle là một tòa tháp ở Seattle. Ví dụ của Meng và cộng sự, 2022</TableNote>
    </div>
  )),
  'fr-tracing': slide(<>Ta cộng <B>nhiễu</B> vào embedding của tên tòa tháp để mô hình trả lời sai, rồi chép lại từng vector sạch xem vector nào đưa "Seattle" trở về. Cách này gọi là <B>causal tracing</B>.</>, <TraceFig />),
  'fr-two-sites': slide(<>Trên 1000 sự kiện, có hai chỗ chép lại thì đáp án trở về nhiều. Đó là <B>token cuối của tên</B> ở các lớp giữa, và <B>token cuối của câu</B> ở các lớp cuối.</>, <SitesFig />),
  'fr-mlp': slide(<>Ở token cuối của tên, chép riêng output của MLP rồi của attention. <B>MLP</B> đưa đáp án về nhiều hơn hẳn.</>, (
    <Fig h={132} label="MLP đưa về 6.6%, attention 1.6%">
      <Bars x={120} y={8} labelW={120} w={470} h={34} gap={12} full={6.6} best={0} tone="green" bestTone="orange" fmt={(v) => `${v}%`} items={[['MLP', 6.6], ['Attention', 1.6]]} />
      <Note y={122}>Phần xác suất được trả lại, Meng và cộng sự, 2022</Note>
    </Fig>
  )),
  'fr-memory': slide(<>Geva và cộng sự (2020) xem mỗi MLP là một <B>bảng tra</B>. Mỗi key kiểm input có đúng mẫu của nó không, đúng thì value đi kèm được cộng vào output.</>, <MemoryFig />),
  'fr-patterns': slide(<>Nhóm tác giả lấy ngẫu nhiên 160 key và xem những câu làm mỗi key bật mạnh nhất. <B>Key nào cũng có</B> ít nhất một mẫu mà người nhìn ra được.</>, (
    <div>
      <Table size={16} head={['Lớp', 'Mẫu của key', 'Một câu làm nó bật']} rows={[
        ['1', 'kết thúc bằng "substitutes"', 'In German service, they were used as substitutes'],
        ['6', 'quân sự, kết thúc bằng "base"', 'Aircraft from all four carriers attacked the Australian base'],
        ['13', 'kết thúc bằng một khoảng giờ', 'Weekend tolls are in effect from 7:00 pm Friday until'],
        ['16', 'chương trình TV', "Time shifting viewing added 57 percent to the episode's"],
      ]} />
      <TableNote>Mô hình 16 lớp train trên WikiText-103</TableNote>
    </div>
  )),
  'fr-rome': slide(<>Nếu MLP là bảng tra thì có thể ghi đè một dòng. <B>ROME</B> sửa một MLP để mô hình tin rằng tháp Eiffel ở Rome, và các câu hỏi viết khác đi cũng đổi theo.</>, (
    <div>
      <Table size={17} head={['Sau khi sửa GPT-2 XL', 'Tỉ lệ đạt']} rows={[
        ['Câu vừa sửa cho đáp án mới', <Hot key="a">100%</Hot>],
        ['Câu viết khác đi cũng cho đáp án mới', <Hot key="b">96.4%</Hot>],
        ['Sự kiện gần giống vẫn đúng như cũ', '75.4%, trước khi sửa là 78.1%'],
      ]} />
      <TableNote>7500 lần sửa sang đáp án giả, Meng và cộng sự, 2022. Đạt là khi đáp án mong đợi có xác suất cao hơn đáp án còn lại</TableNote>
    </div>
  )),
  'fr-not-the-place': slide(<>Hase và cộng sự (2023) kiểm trên từng sự kiện. Causal tracing chỉ ra lớp nào <B>không giúp đoán</B> sửa ở lớp nào thì thành công.</>, (
    <div>
      <Table size={17} head={['Dùng gì để đoán kết quả sửa', 'Giải thích được']} rows={[
        ['Lớp được sửa là lớp nào', '94.7%'],
        ['Kết quả causal tracing tại lớp đó', <Hot key="t" tone="orange">1.6%</Hot>],
      ]} />
      <TableNote>652 sự kiện, GPT-J, sửa bằng ROME. Tỉ lệ là phần khác biệt giữa các lần sửa được giải thích (R²)</TableNote>
    </div>
  )),
  'fr-other-corruption': slide(<>Zhang và Nanda (2023) thay nhiễu bằng <B>một tên khác</B> rồi đo lại các MLP. Đỉnh ở các lớp giữa thấp đi nhiều.</>, (
    <div>
      <Table size={17} head={['Cách tạo câu hỏng', 'Đỉnh của MLP ở token cuối của tên']} rows={[
        ['Cộng nhiễu vào tên', <Hot key="n" tone="orange">cao hơn 2 đến 5 lần</Hot>],
        ['Thay "The Eiffel Tower" bằng "The Colosseum"', 'làm mốc so sánh'],
      ]} />
      <TableNote>GPT-2 XL, mỗi lần chép vài lớp MLP liền nhau. Giống bài 4.1, cách can thiệp ảnh hưởng tới kết luận</TableNote>
    </div>
  )),
  'fr-sources': slide(<>Mọi số trong bài <B>lấy từ các nguồn này</B>, khóa học không đo lại.</>, (
    <Sources items={[
      ['Meng và cộng sự, 2022', 'Locating and Editing Factual Associations in GPT'],
      ['Geva và cộng sự, 2020', 'Transformer Feed-Forward Layers Are Key-Value Memories'],
      ['Hase và cộng sự, 2023', 'Does Localization Inform Editing?'],
      ['Zhang và Nanda, 2023', 'Towards Best Practices of Activation Patching in Language Models'],
    ]} />
  )),
};
