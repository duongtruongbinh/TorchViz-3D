// Lesson 1.5.21: the pages on several heads that are drawn like the three-word encoder figure — word columns or one
// wide box on top, results straight below, labels on the left. Every number comes from ENC_HEADS_W.
import { B, DARK_INK, DEEP_BLUE, SA_ROLE, SA_WORD_COLORS, SA_WORDS, saSub, SaVec } from './shared';
import { Down, Grid, MUTED, Plus, slide, T, TONES, type ToneName } from './kit';
import { ENC_HEADS, ENC_HEADS_W, ENC_R, ENC_WO, ENC_X, ENC_ZP, showRows, showWeights } from './transformerNumbers';

const first = (m: ReadonlyArray<ReadonlyArray<number>>, digits = 2) => showRows(m.map((r) => [...r]), digits)[0];
const X = first(ENC_X);
const TONE: ReadonlyArray<ToneName> = ['green', 'pink', 'sky'];
const SUP = ['¹', '²', '³'] as const;
const PARTS = ['q', 'k', 'v'] as const;
const HEADS = ENC_HEADS.map((h) => ({ q: showRows(h.q), k: showRows(h.k), v: showRows(h.v), z: showRows(h.z)[0], attn: showRows([h.attn[0]])[0] }));
const MATS = ENC_HEADS_W.map((w) => ({ q: showWeights(w.q), k: showWeights(w.k), v: showWeights(w.v) }));

/** A weight or value matrix in the colour of its head. */
const Mat = ({ x, y, m, k, cw = 46, ch = 28, rows }: { x: number; y: number; m: ReadonlyArray<ReadonlyArray<string>>; k: number; cw?: number; ch?: number; rows?: ReadonlyArray<string> }) => (
  <Grid x={x} y={y} rows={m.length} cols={m[0].length} cw={cw} ch={ch} gap={3} size={cw < 40 ? 12.5 : 14} rowLabels={rows} cell={(i, j) => ({ t: m[i][j], fill: TONES[TONE[k]].fill, color: TONES[TONE[k]].text })} />
);

// ───────── three heads on the X of "Je" ─────────

const AT = [152, 400, 648] as const; // same column centres as the three-word figure

/** Left label, as on the three-word figure. */
const Side = ({ y, text, sub, color = DARK_INK }: { y: number; text: React.ReactNode; sub?: string; color?: string }) => (
  <g>
    <T x={8} y={y + (sub ? -2 : 5)} anchor="end" size={14.5} weight={800} color={color}>{text}</T>
    {sub && <T x={8} y={y + 16} anchor="end" size={13.5} weight={500} color={MUTED}>{sub}</T>}
  </g>
);

/** X of "Je" going into one wide Self-Attention box. */
function JeFlow({ h, sub, label, children }: { h: number; sub: string; label: string; children: React.ReactNode }) {
  return (
    <svg viewBox={`-165 0 1165 ${h}`} className="w-full max-w-6xl mx-auto h-auto" role="img" aria-label={label}>
      <Side y={29} text="X" sub='của "Je"' color={DEEP_BLUE} />
      <SaVec x={288} y={8} values={X} word={0} pitch={54} />
      <Down x={400} y1={52} y2={71} />
      <rect x={40} y={74} width={720} height={222} rx={18} fill="#FAFDFA" stroke="#3FA34D" strokeWidth={2.2} />
      <T x={400} y={100} size={15} weight={800} color="#2F7D3A">Self-Attention</T>
      <Side y={185} text="Self-Attention" sub={sub} />
      {children}
    </svg>
  );
}

const ThreeBody = () => (
  <g>
    {PARTS.map((r, g) => {
      const gx = 54 + g * 239; // one group per matrix kind, the three heads side by side
      return (
        <g key={r}>
          <T x={gx + 107} y={132} size={19} weight={800} color={SA_ROLE[r].color}>{saSub('W', r.toUpperCase())}</T>
          {[0, 1, 2].map((k) => (
            <g key={k}>
              <T x={gx + k * 73 + 34} y={156} size={13} weight={800} color={TONES[TONE[k]].text}>{`head ${k + 1}`}</T>
              <Mat x={gx + k * 73} y={164} m={MATS[k][r]} k={k} cw={33} ch={26} />
            </g>
          ))}
          <T x={gx + 107} y={292} size={12.5} weight={500} color={MUTED}>4 × 6</T>
        </g>
      );
    })}
    {[0, 1, 2].map((k) => (
      <g key={k}>
        <Down x={AT[k]} y1={299} y2={331} />
        <T x={AT[k] + 12} y={320} anchor="start" size={15} weight={800} color={TONES[TONE[k]].text}>{`Z${SUP[k]}`}</T>
        <SaVec x={AT[k] - 58} y={334} values={HEADS[k].z} word={0} pitch={54} tone={TONES[TONE[k]]} />
      </g>
    ))}
    <Side y={355} text="Z" sub="mỗi head 2 số" color={DEEP_BLUE} />
  </g>
);

export const PER_HEAD_SLIDES = {
  'mh-three-heads': slide(<>Mỗi head nhân X với <B>ba ma trận của riêng nó</B> và ra một Z riêng. Hai từ còn lại cũng đi qua đúng ba head này.</>, (
    <JeFlow h={384} sub="3 head" label="X của Je qua ba head, ra ba Z"><ThreeBody /></JeFlow>
  )),
};

// ───────── joining the heads, for all three words ─────────

const Z_BY_HEAD = ENC_HEADS.map((h) => showRows(h.z));
const XS = showRows(ENC_X);
const ZPS = showRows(ENC_ZP);
const RS = showRows(ENC_R);

// six numbers per word need wider columns than the other pages
const WIDE = [170, 480, 790] as const;

const WordChip = ({ c }: { c: number }) => (
  <g>
    <rect x={WIDE[c] - 60} y={8} width={120} height={34} rx={12} fill={SA_WORD_COLORS[c].fill} />
    <T x={WIDE[c]} y={31} size={16} weight={800} color={SA_WORD_COLORS[c].text}>{SA_WORDS[c]}</T>
  </g>
);

/** The three Z of one word placed end to end. */
const Joined = ({ c, y }: { c: number; y: number }) => (
  <g>
    {[0, 1, 2].map((k) => <SaVec key={k} x={WIDE[c] - 150 + k * 100} y={y} values={Z_BY_HEAD[k][c]} word={c} pitch={46} size={12} tone={TONES[TONE[k]]} />)}
  </g>
);

const Columns = ({ h, label, children }: { h: number; label: string; children: React.ReactNode }) => (
  <svg viewBox={`-165 0 1165 ${h}`} className="w-full max-w-6xl mx-auto h-auto" role="img" aria-label={label}>
    {[0, 1, 2].map((c) => <WordChip key={c} c={c} />)}
    <Side y={25} text="Câu" />
    {children}
  </svg>
);

export const JOIN_SLIDES = {
  'mh-heads-concat': slide(<>Ở mỗi từ, ba Z cỡ 1 × 2 được <B>ghép lại</B> thành một vector 1 × 6.</>, (
    <Columns h={290} label="Ba Z của mỗi từ được ghép thành một vector 6 số">
      {[0, 1, 2].map((c) => (
        <g key={c}>
          <Down x={WIDE[c]} y1={46} y2={60} />
          {[0, 1, 2].map((k) => <SaVec key={k} x={WIDE[c] - 58} y={64 + k * 47} values={Z_BY_HEAD[k][c]} word={c} pitch={54} tone={TONES[TONE[k]]} />)}
          <Down x={WIDE[c]} y1={204} y2={238} />
          <Joined c={c} y={242} />
        </g>
      ))}
      <Side y={132} text="Z¹, Z², Z³" sub="mỗi head 2 số" color={DEEP_BLUE} />
      <Side y={263} text="ghép lại" sub="6 số mỗi từ" color={DEEP_BLUE} />
    </Columns>
  )),
  'mh-heads-wo': slide(<>Vector 6 số nhân W<sub>O</sub> cỡ 6 × 4 ra <B>Z′ có 4 số</B>, cùng cỡ với X. Ba từ dùng chung một W<sub>O</sub>.</>, (
    <Columns h={450} label="Vector 6 số của mỗi từ nhân W O ra Z phẩy 4 số">
      {[0, 1, 2].map((c) => (
        <g key={c}>
          <Down x={WIDE[c]} y1={46} y2={60} />
          <Joined c={c} y={64} />
          <Down x={WIDE[c]} y1={108} y2={127} />
          <Down x={WIDE[c]} y1={362} y2={396} />
          <SaVec x={WIDE[c] - 112} y={400} values={ZPS[c]} word={c} pitch={54} />
        </g>
      ))}
      <rect x={20} y={130} width={920} height={229} rx={18} fill="#F8FAFC" stroke="#64748B" strokeWidth={2} />
      <T x={480} y={154} size={15} weight={800}>{saSub('W', 'O')}, 6 × 4</T>
      <Grid x={372} y={166} rows={6} cols={4} cw={52} ch={26} gap={3} size={13} cell={(i, j) => ({ t: showWeights(ENC_WO)[i][j], fill: TONES[TONE[Math.floor(i / 2)]].fill, color: TONES[TONE[Math.floor(i / 2)]].text })} />
      <Side y={85} text="ghép lại" sub="6 số mỗi từ" color={DEEP_BLUE} />
      <Side y={244} text={<>× {saSub('W', 'O')}</>} sub="6 × 4" />
      <Side y={421} text="Z′" sub="4 số mỗi từ" color={DEEP_BLUE} />
    </Columns>
  )),
  'mh-heads-summary': slide(<>Cộng Z′ vào X ta được R. Cả cụm ba head, ghép lại và W<sub>O</sub> gọi là <B>Multi-Head Attention</B>.</>, (
    <Columns h={246} label="X cộng Z phẩy ra R cho cả ba từ">
      {[0, 1, 2].map((c) => (
        <g key={c}>
          <Down x={WIDE[c]} y1={46} y2={60} />
          <SaVec x={WIDE[c] - 112} y={64} values={XS[c]} word={c} pitch={54} />
          <Plus x={WIDE[c]} y={119} />
          <SaVec x={WIDE[c] - 112} y={132} values={ZPS[c]} word={c} pitch={54} />
          <Down x={WIDE[c]} y1={178} y2={198} />
          <SaVec x={WIDE[c] - 112} y={200} values={RS[c]} word={c} pitch={54} strong />
        </g>
      ))}
      <Side y={85} text="X" sub="từ + vị trí" color={DEEP_BLUE} />
      <Side y={153} text="Z′" color={DEEP_BLUE} />
      <Side y={221} text="R = X + Z′" sub="output mới" color={DEEP_BLUE} />
    </Columns>
  )),
};
