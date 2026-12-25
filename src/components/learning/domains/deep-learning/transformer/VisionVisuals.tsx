// Lesson 1.5.21: vision and multimodal Transformers (AIO2026 section 3.6)
import { Arrow, B, Box, Chain, DEEP_BLUE, Down, Fig, Grid, MUTED, slide, Sources, T, Table, Tokens, TONES, type ToneName } from './kit';
import { patchTokens } from './researchNumbers';

/** A small landscape drawn as 8 × 8 pixels: sky, sun, hill. */
const pixel = (i: number, j: number): string => {
  if (Math.hypot(i - 1.5, j - 6) < 1.2) return '#F6C453';
  if (i >= 5 - Math.max(0, 2 - Math.abs(j - 2))) return i >= 6 ? '#5E9A63' : '#86B98A';
  return i < 3 ? '#BBD9F2' : '#D6E9F7';
};
function Picture({ x, y, c = 24, cut = 0, hide }: { x: number; y: number; c?: number; cut?: number; hide?: (p: number) => boolean }) {
  return (
    <g>
      {Array.from({ length: 64 }).map((_, k) => {
        const i = Math.floor(k / 8);
        const j = k % 8;
        const p = Math.floor(i / 2) * 4 + Math.floor(j / 2);
        const off = cut ? cut : 0;
        return <rect key={k} x={x + j * c + Math.floor(j / 2) * off} y={y + i * c + Math.floor(i / 2) * off} width={c + 0.4} height={c + 0.4} fill={hide?.(p) ? '#E2E8F0' : pixel(i, j)} />;
      })}
    </g>
  );
}
const Patch = ({ x, y, p, c = 16 }: { x: number; y: number; p: number; c?: number }) => (
  <g>{[0, 1, 2, 3].map((k) => <rect key={k} x={x + (k % 2) * c} y={y + Math.floor(k / 2) * c} width={c + 0.4} height={c + 0.4} fill={pixel(Math.floor(p / 4) * 2 + Math.floor(k / 2), (p % 4) * 2 + (k % 2))} />)}</g>
);

function Patches() {
  return (
    <Fig h={330} label="Ảnh được cắt thành các mảnh, xếp thành một hàng token">
      <Picture x={340} y={8} cut={9} />
      <T x={600} y={100} anchor="start" size={15} weight={600} color={MUTED}>ảnh 224 × 224</T>
      <T x={600} y={126} anchor="start" size={15} weight={600} color={MUTED}>mảnh 16 × 16</T>
      <Down x={450} y1={238} y2={268} />
      {Array.from({ length: 16 }).map((_, p) => <Patch key={p} x={98 + p * 44} y={276} p={p} />)}
      <T x={600} y={152} anchor="start" size={16} weight={800} color={DEEP_BLUE}>{`${patchTokens(224, 16)} token`}</T>
    </Fig>
  );
}

function Windows() {
  const col = ['#BBD9F2', '#CFE3CC', '#FBE3C4', '#E3DAF2'];
  return (
    <Fig h={272} label="ViT cho mọi mảnh nhìn nhau, Swin chỉ nhìn trong cửa sổ và gộp dần">
      <T x={230} y={24} size={17} weight={800} color={DEEP_BLUE}>ViT</T>
      <Grid x={140} y={42} rows={8} cols={8} cw={20} ch={20} gap={2.6} cell={() => ({ fill: '#BBD9F2' })} />
      <T x={230} y={254} size={14.5} weight={600} color={MUTED}>mọi mảnh nhìn nhau</T>
      <T x={650} y={24} size={17} weight={800} color={DEEP_BLUE}>Swin</T>
      <Grid x={500} y={42} rows={8} cols={8} cw={20} ch={20} gap={2.6} cell={(i, j) => ({ fill: col[(Math.floor(i / 4) * 2 + Math.floor(j / 4)) % 4] })} />
      <Arrow pts={[[692, 132], [724, 132]]} />
      <Grid x={736} y={87} rows={4} cols={4} cw={20} ch={20} gap={2.6} cell={() => ({ fill: '#BBD9F2' })} />
      <T x={650} y={254} size={14.5} weight={600} color={MUTED}>nhìn trong từng cửa sổ, rồi gộp mảnh lại</T>
    </Fig>
  );
}

const SEEN = [2, 5, 8, 15]; // 4 of 16 patches stay visible
function Mae() {
  return (
    <Fig h={534} label="MAE che 75% mảnh ảnh rồi vẽ lại phần bị che">
      <Picture x={377} y={4} c={16} cut={6} hide={(p) => !SEEN.includes(p)} />
      <T x={556} y={82} anchor="start" size={15} weight={800}>che 12 trong 16 mảnh</T>
      <Down x={450} y1={156} y2={184} />
      {SEEN.map((p, i) => <Patch key={p} x={371 + i * 42} y={190} p={p} />)}
      <T x={556} y={211} anchor="start" size={14.5} weight={600} color={MUTED}>chỉ 4 mảnh còn lại</T>
      <Down x={450} y1={228} y2={252} />
      <Box x={330} y={256} w={240} h={50} t="Encoder" tone="enc" size={17} />
      <Down x={450} y1={310} y2={334} />
      <Box x={330} y={338} w={240} h={50} t="Decoder nhỏ" tone="dec" size={17} />
      <T x={590} y={368} anchor="start" size={14.5} weight={600} color={MUTED}>nhận thêm chỗ trống của 12 mảnh</T>
      <Down x={450} y1={392} y2={416} />
      <Picture x={394} y={420} c={13} cut={2} />
      <T x={556} y={478} anchor="start" size={15} weight={800} color={TONES.green.text}>vẽ lại cả ảnh</T>
    </Fig>
  );
}

function Dino() {
  return (
    <Fig h={286} label="Hai góc cắt của cùng một ảnh, mô hình học trò phải ra kết quả giống mô hình thầy">
      {[
        { x: 120, t: 'Học trò', tone: 'sky' as ToneName, c: 'một góc cắt nhỏ' },
        { x: 540, t: 'Thầy', tone: 'violet' as ToneName, c: 'góc cắt lớn' },
      ].map((p, i) => (
        <g key={p.t}>
          <Box x={p.x} y={8} w={240} h={42} t={p.c} tone="green" />
          <Down x={p.x + 120} y1={54} y2={84} />
          <Box x={p.x} y={88} w={240} h={52} t={p.t} tone={p.tone} strong size={17} />
          <Down x={p.x + 120} y1={144} y2={174} />
          <Box x={p.x + 40} y={178} w={160} h={42} t="vector của ảnh" tone="plain" />
          {i === 0 && <Arrow pts={[[364, 114], [536, 114]]} color={TONES.violet.stroke} dash="6 5" />}
        </g>
      ))}
      <T x={450} y={104} size={14.5} weight={700} color={TONES.violet.text}>trung bình trọng số</T>
      <path d="M 324 199 H 576" stroke={DEEP_BLUE} strokeWidth="2.6" />
      <T x={450} y={190} size={15} weight={800} color={DEEP_BLUE}>phải giống nhau</T>
      <T x={450} y={262} size={14.5} weight={600} color={MUTED}>không cần nhãn nào cho ảnh</T>
    </Fig>
  );
}

const CAPS = ['chó', 'mèo', 'xe đạp', 'cây'];
function Clip() {
  const sim = [[0.92, 0.35, 0.08, 0.12], [0.31, 0.9, 0.05, 0.1], [0.07, 0.04, 0.94, 0.15], [0.1, 0.12, 0.18, 0.89]];
  return (
    <Fig h={292} label="Ma trận độ giống giữa bốn ảnh và bốn câu mô tả, đường chéo là cặp đúng">
      <T x={470} y={22} size={15} weight={800} color={TONES.violet.text}>câu mô tả</T>
      <T x={118} y={164} size={15} weight={800} color={TONES.green.text}>ảnh</T>
      <Grid x={270} y={56} rows={4} cols={4} cw={94} ch={48} gap={7} rowLabels={CAPS.map((c) => `ảnh ${c}`)} colLabels={CAPS.map((c) => `"${c}"`)}
        cell={(i, j) => ({ t: sim[i][j].toFixed(2), fill: i === j ? TONES.blue.fill : '#F8FAFC', color: i === j ? DEEP_BLUE : '#94A3B8', ring: i === j ? DEEP_BLUE : undefined })} />
    </Fig>
  );
}

function ZeroShot() {
  const names = ['ảnh một con chó', 'ảnh một con mèo', 'ảnh một chiếc xe đạp'];
  const s = [0.18, 0.91, 0.06];
  return (
    <Fig h={256} label="So vector của ảnh với vector của từng câu mô tả nhãn, chọn câu giống nhất">
      <Box x={350} y={6} w={200} h={46} t="Vector của ảnh mới" tone="green" strong />
      {names.map((t, i) => (
        <g key={t}>
          <Arrow pts={[[450, 56], [170 + i * 280, 104]]} color={i === 1 ? DEEP_BLUE : '#94A3B8'} width={i === 1 ? 3 : 2} />
          <Box x={60 + i * 280} y={108} w={220} h={46} t={`"${t}"`} tone="violet" />
          <Down x={170 + i * 280} y1={158} y2={186} />
          <Box x={115 + i * 280} y={190} w={110} h={44} t={s[i].toFixed(2)} tone={i === 1 ? 'blue' : 'gray'} strong={i === 1} size={16} />
        </g>
      ))}
    </Fig>
  );
}

function Llava() {
  return (
    <Fig h={378} label="Vision encoder, lớp nối và mô hình ngôn ngữ">
      <Picture x={186} y={6} c={9} cut={1} />
      <Down x={224} y1={88} y2={110} />
      <Chain x={94} y={114} w={260} h={44} gap={26} items={[['Vision encoder có sẵn', 'green'], ['Lớp nối', 'orange']]} />
      <T x={370} y={212} anchor="start" size={14.5} weight={700} color={TONES.orange.text}>phần cần học</T>
      <Down x={224} y1={232} y2={256} />
      <Box x={530} y={184} w={280} h={44} t="Con vật nào trong ảnh" tone="plain" />
      <Down x={670} y1={232} y2={256} />
      <Tokens x={80} y={260} items={['ảnh', 'ảnh', '…', 'ảnh']} w={66} gap={8} tones={['green', 'green', 'green', 'green']} />
      <Tokens x={520} y={260} items={['Con', 'vật', 'nào', '…']} w={66} gap={8} />
      <T x={450} y={284} size={20} weight={800} color={MUTED}>+</T>
      {[224, 670].map((x) => <Down key={x} x={x} y1={298} y2={322} />)}
      <rect x="60" y="326" width="780" height="44" rx="13" fill={TONES.blue.fill} stroke={TONES.blue.stroke} strokeWidth="2.6" />
      <T x={450} y={354} size={16} weight={800} color={DEEP_BLUE}>Mô hình ngôn ngữ có sẵn</T>
    </Fig>
  );
}

function Unified() {
  return (
    <Fig h={270} label="Transfusion cho text và mảnh ảnh đi qua cùng một Transformer, mỗi loại một loss">
      {['Một', 'con', 'mèo'].map((t, i) => <Box key={t} x={90 + i * 92} y={10} w={84} h={42} t={t} />)}
      <Box x={366} y={10} w={84} h={42} t="<BOI>" tone="orange" />
      {[1, 6, 9].map((p, i) => <Patch key={p} x={470 + i * 68} y={8} p={p} c={23} />)}
      <Box x={674} y={10} w={84} h={42} t="<EOI>" tone="orange" />
      {[228, 552].map((x) => <Down key={x} x={x} y1={58} y2={88} />)}
      <Box x={80} y={92} w={690} h={54} t="Một Transformer" tone="blue" strong size={18} />
      {[228, 552].map((x) => <Down key={x} x={x} y1={150} y2={180} />)}
      <Box x={98} y={184} w={260} h={56} t="Loss của text" sub="đoán từ kế tiếp" tone="sky" size={16} />
      <Box x={422} y={184} w={260} h={56} t="Loss của ảnh" sub="khử nhiễu, kiểu diffusion" tone="violet" size={16} />
    </Fig>
  );
}

function Whisper() {
  const bars = Array.from({ length: 60 }, (_, i) => 6 + 26 * Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.23)));
  return (
    <Fig h={350} label="Âm thanh thành phổ tần số, qua Encoder và Decoder rồi thành chữ">
      {bars.map((h, i) => <rect key={i} x={300 + i * 5} y={34 - h / 2} width="3" height={h} rx="1.5" fill="#6C9BCB" />)}
      <T x={280} y={39} anchor="end" weight={800}>Âm thanh</T>
      <Down x={450} y1={56} y2={80} />
      {Array.from({ length: 160 }).map((_, k) => { const i = Math.floor(k / 40); const j = k % 40; const v = Math.abs(Math.sin(j * 0.35 + i) * Math.cos(i * 0.9 + j * 0.11)); return <rect key={k} x={300 + j * 7.5} y={86 + i * 12} width="6.6" height="11" rx="2" fill={`rgba(94,75,146,${(0.12 + 0.7 * v).toFixed(2)})`} />; })}
      <T x={280} y={114} anchor="end" weight={800}>Phổ tần số</T>
      <Down x={450} y1={138} y2={164} />
      <Chain x={310} y={168} w={280} h={44} gap={26} items={[['Encoder', 'green'], ['Decoder', 'blue']]} size={16} />
      <Down x={450} y1={286} y2={306} />
      <T x={450} y={334} size={17} weight={800}>Xin chào các bạn</T>
    </Fig>
  );
}

export const VISION_SLIDES = {
  'vs-patch': slide(<>Transformer cần một dãy token. <B>Vision Transformer</B> (ViT) cắt ảnh thành các mảnh vuông, mỗi mảnh là một token.</>, <Patches />),
  'vs-vit': slide(<>Sau đó mọi thứ giống hệt text. Mỗi mảnh được đổi thành vector, <B>cộng vị trí</B>, rồi qua các khối Encoder.</>, (
    <Fig h={308} label="Các bước của ViT" max="max-w-3xl"><Chain x={270} y={6} w={360} h={42} gap={22} items={[['Các mảnh ảnh', 'green'], ['Lớp Linear thành vector', 'sky'], ['Cộng Positional Encoding', 'violet'], ['Các khối Encoder', 'blue'], ['Nhãn của ảnh', 'orange']]} /></Fig>
  )),
  'vs-swin': slide(<>Ảnh lớn có rất nhiều mảnh. <B>Swin</B> chỉ cho các mảnh nhìn nhau trong một cửa sổ, rồi gộp mảnh dần qua các tầng.</>, <Windows />),
  'vs-mae': slide(<><B>Masked Autoencoder</B> (MAE) tự học từ ảnh không nhãn. Nó che 75% số mảnh rồi tập <B>vẽ lại phần bị che</B>.</>, <Mae />),
  'vs-dino': slide(<><B>DINO</B> học bằng cách khác. Một mô hình học trò phải cho kết quả giống mô hình thầy trên <B>cùng một ảnh</B>.</>, <Dino />),
  'vs-clip': slide(<><B>CLIP</B> học từ 400 triệu cặp ảnh và câu mô tả. Cặp đúng nằm trên đường chéo và được <B>kéo lại gần nhau</B>. Các số chỉ để minh họa.</>, <Clip />),
  'vs-zero': slide(<>Nhờ đó CLIP phân loại được ảnh mà không cần train thêm. Ta viết mỗi nhãn thành một câu, rồi chọn <B>câu giống ảnh nhất</B>. Các số chỉ để minh họa.</>, <ZeroShot />),
  'vs-llava': slide(<>Để mô hình ngôn ngữ nhìn được ảnh, <B>LLaVA</B> thêm một <B>lớp nối</B>. Lớp này đổi vector ảnh thành token mà mô hình đọc được.</>, <Llava />),
  'vs-connect': slide(<>Các mô hình khác nhau chủ yếu ở <B>cách nối</B> ảnh vào mô hình ngôn ngữ.</>, (
    <Table head={['Mô hình', 'Cách nối']} rows={[
      ['Flamingo (2022)', 'Nén ảnh thành một số token cố định, rồi chèn thêm lớp cross-attention vào mô hình ngôn ngữ'],
      ['BLIP-2 (2023)', 'Một Transformer nhỏ có sẵn các Query học được, đứng giữa hai mô hình đóng băng'],
      ['LLaVA (2023)', 'Một lớp Linear, cộng với dữ liệu hỏi đáp về ảnh do GPT-4 viết'],
      ['LLaVA-1.5 (2023)', 'Thay lớp Linear bằng một MLP nhỏ'],
    ]} />
  )),
  'vs-count': slide(<>Một bức ảnh tốn rất nhiều token. Giảm số token này là một <B>bài toán còn mở</B>.</>, (
    <Table head={['Ảnh', 'Mảnh', 'Phép tính', 'Số token']} hl={3} rows={[['224 × 224', '16 × 16', '14 × 14', patchTokens(224, 16)], ['336 × 336', '14 × 14', '24 × 24', <B key="b">{patchTokens(336, 14)}</B>]]} />
  )),
  'vs-unified': slide(<>Một hướng mới là để <B>một mô hình</B> vừa hiểu vừa tạo ảnh. Transfusion (2024) đặt ảnh giữa token mở và token đóng, rồi dùng hai loss.</>, <Unified />),
  'vs-generate': slide(<>Có nhiều cách đưa việc tạo ảnh vào Transformer.</>, (
    <Table head={['Mô hình', 'Ý chính']} rows={[
      ['DiT (2022)', 'Thay U-Net trong diffusion bằng Transformer trên các mảnh ảnh đã nén'],
      ['Chameleon (2024)', 'Đổi ảnh thành token rời rạc, rồi đoán token kế tiếp như text'],
      ['Transfusion (2024)', 'Giữ ảnh ở dạng số liên tục, dùng loss của diffusion'],
      ['Janus (2024)', 'Hai bộ mã hóa ảnh riêng cho việc hiểu và việc tạo'],
    ]} />
  )),
  'vs-whisper': slide(<>Âm thanh cũng vậy. <B>Whisper</B> train trên 680 nghìn giờ ghi âm và dùng đúng khung Encoder, Decoder của chương này.</>, <Whisper />),
  'vs-sources': slide(<>Các nguồn dùng trong node này.</>, <Sources items={[
    ['Dosovitskiy và cộng sự, 2020', 'Vision Transformer'], ['Liu và cộng sự, 2021', 'Swin Transformer'],
    ['He và cộng sự, 2021', 'Masked Autoencoders'], ['Caron và cộng sự, 2021', 'DINO'],
    ['Radford và cộng sự, 2021', 'CLIP'], ['Alayrac và cộng sự, 2022', 'Flamingo'],
    ['Li và cộng sự, 2023', 'BLIP-2'], ['Liu và cộng sự, 2023', 'LLaVA và LLaVA-1.5'],
    ['Peebles và Xie, 2022', 'Diffusion Transformer (DiT)'], ['Chameleon Team, 2024; Zhou và cộng sự, 2024', 'Chameleon và Transfusion'],
    ['Wu và cộng sự, 2024', 'Janus'], ['Radford và cộng sự, 2022', 'Whisper'],
  ]} />),
};
