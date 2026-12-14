import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { BlockMath, InlineMath } from '../../learningMdxComponents';
import { cx, getLearningLabTheme } from '../../theme';

const theme = getLearningLabTheme('light');
const DEEP_BLUE = '#205089';
const ACTION_BLUE = '#517FCB';
const NAVY_INK = '#172A43';
const DARK_INK = '#030509';
const ACCENT_RED = '#DC2626';

type DatasetId = 'badminton' | 'driver';

type DTRow = {
  id: number;
  features: Record<string, string>;
  target: 'Yes' | 'No';
};

type DTDataset = {
  id: DatasetId;
  label: string;
  shortLabel: string;
  problemStatement: string;
  idCol: string;
  features: readonly string[];
  targetCol: string;
  rows: readonly DTRow[];
  pandasInitCode: string;
  pandasInitOutput: string;
  crosstabCode: string;
  crosstabOutput: string;
  entropyCode: string;
  entropyOutput: string;
  igCode: string;
  igOutput: string;
  sklearnCode: string;
  sklearnOutput: string;
  checklistRareValue: string;
  checklistRareCount: number;
  defaultTestSample: Record<string, string>;
  featureOptions: Record<string, readonly string[]>;
  testFeaturesToShow: readonly string[];
  predictTrace: (vals: Record<string, string>) => { path: string; result: 'Yes' | 'No' };
};

const DT_DATASETS: Record<DatasetId, DTDataset> = {
  badminton: {
    id: 'badminton',
    label: 'Play Badminton (Lecture 02)',
    shortLabel: 'Play Badminton',
    problemStatement:
      'Từ dữ liệu thời tiết ghi nhận trong 14 ngày, dự đoán có chơi cầu lông (Play) cho một ngày mới hay không, ví dụ (Sunny, Cool, High, Strong).',
    idCol: 'Day',
    features: ['Weather', 'Temperature', 'Humidity', 'Wind'],
    targetCol: 'Play',
    rows: [
      { id: 1, features: { Weather: 'Sunny', Temperature: 'Hot', Humidity: 'High', Wind: 'Weak' }, target: 'No' },
      { id: 2, features: { Weather: 'Sunny', Temperature: 'Hot', Humidity: 'High', Wind: 'Strong' }, target: 'No' },
      { id: 3, features: { Weather: 'Overcast', Temperature: 'Hot', Humidity: 'High', Wind: 'Weak' }, target: 'Yes' },
      { id: 4, features: { Weather: 'Rain', Temperature: 'Mild', Humidity: 'High', Wind: 'Weak' }, target: 'Yes' },
      { id: 5, features: { Weather: 'Rain', Temperature: 'Cool', Humidity: 'Normal', Wind: 'Weak' }, target: 'Yes' },
      { id: 6, features: { Weather: 'Rain', Temperature: 'Cool', Humidity: 'Normal', Wind: 'Strong' }, target: 'No' },
      { id: 7, features: { Weather: 'Overcast', Temperature: 'Cool', Humidity: 'Normal', Wind: 'Strong' }, target: 'Yes' },
      { id: 8, features: { Weather: 'Sunny', Temperature: 'Mild', Humidity: 'High', Wind: 'Weak' }, target: 'No' },
      { id: 9, features: { Weather: 'Sunny', Temperature: 'Cool', Humidity: 'Normal', Wind: 'Weak' }, target: 'Yes' },
      { id: 10, features: { Weather: 'Rain', Temperature: 'Mild', Humidity: 'Normal', Wind: 'Weak' }, target: 'Yes' },
      { id: 11, features: { Weather: 'Sunny', Temperature: 'Mild', Humidity: 'Normal', Wind: 'Strong' }, target: 'Yes' },
      { id: 12, features: { Weather: 'Overcast', Temperature: 'Mild', Humidity: 'High', Wind: 'Strong' }, target: 'Yes' },
      { id: 13, features: { Weather: 'Overcast', Temperature: 'Hot', Humidity: 'Normal', Wind: 'Weak' }, target: 'Yes' },
      { id: 14, features: { Weather: 'Rain', Temperature: 'Mild', Humidity: 'High', Wind: 'Strong' }, target: 'No' },
    ],
    pandasInitCode: `import pandas as pd

data = [
    ("Sunny",    "Hot",  "High",   "Weak",   "No"),
    ("Sunny",    "Hot",  "High",   "Strong", "No"),
    ("Overcast", "Hot",  "High",   "Weak",   "Yes"),
    ("Rain",     "Mild", "High",   "Weak",   "Yes"),
    ("Rain",     "Cool", "Normal", "Weak",   "Yes"),
    ("Rain",     "Cool", "Normal", "Strong", "No"),
    ("Overcast", "Cool", "Normal", "Strong", "Yes"),
    ("Sunny",    "Mild", "High",   "Weak",   "No"),
    ("Sunny",    "Cool", "Normal", "Weak",   "Yes"),
    ("Rain",     "Mild", "Normal", "Weak",   "Yes"),
    ("Sunny",    "Mild", "Normal", "Strong", "Yes"),
    ("Overcast", "Mild", "High",   "Strong", "Yes"),
    ("Overcast", "Hot",  "Normal", "Weak",   "Yes"),
    ("Rain",     "Mild", "High",   "Strong", "No"),
]

df = pd.DataFrame(data, columns=["Weather", "Temperature", "Humidity", "Wind", "Play"])
print(df.shape, df["Play"].value_counts().to_dict())`,
    pandasInitOutput: `(14, 5) {'Yes': 9, 'No': 5}`,
    crosstabCode: `for col in ["Weather", "Humidity", "Wind", "Temperature"]:
    ct = pd.crosstab(df[col], df["Play"])
    ct["Total"] = ct.sum(axis=1)
    ct["P(v)"] = (ct["Total"] / len(df)).round(3)
    ct["P(Yes|v)"] = (ct["Yes"] / ct["Total"]).round(2)
    ct["P(No|v)"] = (ct["No"] / ct["Total"]).round(2)
    print(f"=== {col} ===")
    print(ct[["Total", "Yes", "No", "P(v)", "P(Yes|v)", "P(No|v)"]], "\\n")`,
    crosstabOutput: `=== Weather ===
Play      Total  Yes  No   P(v)  P(Yes|v)  P(No|v)
Overcast      4    4   0  0.286      1.00     0.00
Rain          5    3   2  0.357      0.60     0.40
Sunny         5    2   3  0.357      0.40     0.60`,
    entropyCode: `import numpy as np

def entropy(y):
    _, counts = np.unique(y, return_counts=True)
    probs = counts / len(y)
    return -np.sum(probs * np.log2(probs))

def conditional_entropy(df, feat, target="Play"):
    total = len(df)
    return sum(
        (len(sub) / total) * entropy(sub[target].to_numpy())
        for _, sub in df.groupby(feat)
    )

H_root = entropy(df["Play"].to_numpy())
print(f"H(Root S) = {H_root:.3f} bits")
for col in ["Weather", "Humidity", "Wind", "Temperature"]:
    print(f"H(S | {col:11s}) = {conditional_entropy(df, col):.3f} bits")`,
    entropyOutput: `H(Root S) = 0.940 bits
H(S | Weather    ) = 0.694 bits
H(S | Humidity   ) = 0.788 bits
H(S | Wind       ) = 0.892 bits
H(S | Temperature) = 0.911 bits`,
    igCode: `ig_scores = {
    col: H_root - conditional_entropy(df, col, target="Play")
    for col in ["Weather", "Humidity", "Wind", "Temperature"]
}
for col, score in sorted(ig_scores.items(), key=lambda x: -x[1]):
    print(f"IG({col:11s}) = {score:.3f} bits")`,
    igOutput: `IG(Weather    ) = 0.247 bits  <-- Root Node
IG(Humidity   ) = 0.152 bits
IG(Wind       ) = 0.048 bits
IG(Temperature) = 0.029 bits`,
    sklearnCode: `from sklearn.tree import DecisionTreeClassifier, export_text

X = pd.get_dummies(df[["Weather", "Temperature", "Humidity", "Wind"]])
y = df["Play"]

clf = DecisionTreeClassifier(criterion="entropy", random_state=0).fit(X, y)
print(export_text(clf, feature_names=list(X.columns)))

sample = pd.DataFrame([{"Weather": "Sunny", "Temperature": "Cool", "Humidity": "High", "Wind": "Strong"}])
sample_enc = pd.get_dummies(sample).reindex(columns=X.columns, fill_value=0)
print("Prediction:", clf.predict(sample_enc)[0])`,
    sklearnOutput: `|--- Weather_Overcast <= 0.50
|   |--- Humidity_High <= 0.50 ...
Prediction: No`,
    checklistRareValue: 'Overcast',
    checklistRareCount: 4,
    defaultTestSample: { Weather: 'Sunny', Humidity: 'High', Wind: 'Strong' },
    testFeaturesToShow: ['Weather', 'Humidity', 'Wind'],
    featureOptions: {
      Weather: ['Sunny', 'Overcast', 'Rain'],
      Humidity: ['High', 'Normal'],
      Wind: ['Strong', 'Weak'],
    },
    predictTrace: (vals) => {
      if (vals.Weather === 'Overcast') {
        return { path: 'Weather = Overcast -> Leaf (H = 0)', result: 'Yes' };
      }
      if (vals.Weather === 'Sunny') {
        return {
          path: `Weather = Sunny -> Humidity = ${vals.Humidity} -> Leaf`,
          result: vals.Humidity === 'High' ? 'No' : 'Yes',
        };
      }
      return {
        path: `Weather = Rain -> Wind = ${vals.Wind} -> Leaf`,
        result: vals.Wind === 'Strong' ? 'No' : 'Yes',
      };
    },
  },
  driver: {
    id: 'driver',
    label: 'Driver Accept (Midterm 2026)',
    shortLabel: 'Driver Accept',
    problemStatement:
      'Một nền tảng giao đồ ăn tại Hà Nội cần dự đoán tài xế có nhận đơn (Accept) trong vòng 1 phút hay không dựa trên thời tiết, khoảng cách tới quán và khung giờ, ví dụ (Sunny, Far, Peak).',
    idCol: '#',
    features: ['Weather', 'Distance', 'Time'],
    targetCol: 'Accept',
    rows: [
      { id: 1, features: { Weather: 'Sunny', Distance: 'Near', Time: 'Peak' }, target: 'No' },
      { id: 2, features: { Weather: 'Sunny', Distance: 'Near', Time: 'Off-peak' }, target: 'Yes' },
      { id: 3, features: { Weather: 'Sunny', Distance: 'Far', Time: 'Off-peak' }, target: 'Yes' },
      { id: 4, features: { Weather: 'Cloudy', Distance: 'Near', Time: 'Peak' }, target: 'Yes' },
      { id: 5, features: { Weather: 'Cloudy', Distance: 'Near', Time: 'Off-peak' }, target: 'Yes' },
      { id: 6, features: { Weather: 'Cloudy', Distance: 'Far', Time: 'Off-peak' }, target: 'No' },
      { id: 7, features: { Weather: 'Rainy', Distance: 'Near', Time: 'Peak' }, target: 'No' },
      { id: 8, features: { Weather: 'Rainy', Distance: 'Near', Time: 'Off-peak' }, target: 'No' },
      { id: 9, features: { Weather: 'Rainy', Distance: 'Far', Time: 'Peak' }, target: 'No' },
      { id: 10, features: { Weather: 'Rainy', Distance: 'Far', Time: 'Off-peak' }, target: 'No' },
    ],
    pandasInitCode: `import pandas as pd

data = [
    ("Sunny",  "Near", "Peak",     "No"),
    ("Sunny",  "Near", "Off-peak", "Yes"),
    ("Sunny",  "Far",  "Off-peak", "Yes"),
    ("Cloudy", "Near", "Peak",     "Yes"),
    ("Cloudy", "Near", "Off-peak", "Yes"),
    ("Cloudy", "Far",  "Off-peak", "No"),
    ("Rainy",  "Near", "Peak",     "No"),
    ("Rainy",  "Near", "Off-peak", "No"),
    ("Rainy",  "Far",  "Peak",     "No"),
    ("Rainy",  "Far",  "Off-peak", "No"),
]

df = pd.DataFrame(data, columns=["Weather", "Distance", "Time", "Accept"])
print(df.shape, df["Accept"].value_counts().to_dict())`,
    pandasInitOutput: `(10, 4) {'No': 6, 'Yes': 4}`,
    crosstabCode: `for col in ["Weather", "Distance", "Time"]:
    ct = pd.crosstab(df[col], df["Accept"])
    ct["Total"] = ct.sum(axis=1)
    ct["P(v)"] = (ct["Total"] / len(df)).round(3)
    ct["P(Yes|v)"] = (ct["Yes"] / ct["Total"]).round(2)
    ct["P(No|v)"] = (ct["No"] / ct["Total"]).round(2)
    print(f"=== {col} ===")
    print(ct[["Total", "Yes", "No", "P(v)", "P(Yes|v)", "P(No|v)"]], "\\n")`,
    crosstabOutput: `=== Weather ===
Accept  Total  Yes  No  P(v)  P(Yes|v)  P(No|v)
Cloudy      3    2   1   0.3      0.67     0.33
Rainy       4    0   4   0.4      0.00     1.00
Sunny       3    2   1   0.3      0.67     0.33`,
    entropyCode: `import numpy as np

def entropy(y):
    _, counts = np.unique(y, return_counts=True)
    probs = counts / len(y)
    return -np.sum(probs * np.log2(probs))

def conditional_entropy(df, feat, target="Accept"):
    total = len(df)
    return sum(
        (len(sub) / total) * entropy(sub[target].to_numpy())
        for _, sub in df.groupby(feat)
    )

H_root = entropy(df["Accept"].to_numpy())
print(f"H(Root S) = {H_root:.3f} bits")
for col in ["Weather", "Distance", "Time"]:
    print(f"H(S | {col:8s}) = {conditional_entropy(df, col):.3f} bits")`,
    entropyOutput: `H(Root S) = 0.971 bits
H(S | Weather ) = 0.551 bits
H(S | Distance) = 0.925 bits
H(S | Time    ) = 0.925 bits`,
    igCode: `ig_scores = {
    col: H_root - conditional_entropy(df, col, target="Accept")
    for col in ["Weather", "Distance", "Time"]
}
for col, score in sorted(ig_scores.items(), key=lambda x: -x[1]):
    print(f"IG({col:8s}) = {score:.3f} bits")`,
    igOutput: `IG(Weather ) = 0.420 bits  <-- Root Node
IG(Distance) = 0.046 bits
IG(Time    ) = 0.046 bits`,
    sklearnCode: `from sklearn.tree import DecisionTreeClassifier, export_text

X = pd.get_dummies(df[["Weather", "Distance", "Time"]])
y = df["Accept"]

clf = DecisionTreeClassifier(criterion="entropy", random_state=0).fit(X, y)
print(export_text(clf, feature_names=list(X.columns)))

sample = pd.DataFrame([{"Weather": "Sunny", "Distance": "Far", "Time": "Peak"}])
sample_enc = pd.get_dummies(sample).reindex(columns=X.columns, fill_value=0)
print("Prediction:", clf.predict(sample_enc)[0])`,
    sklearnOutput: `|--- Weather_Rainy <= 0.50
|   |--- ...
Prediction: No`,
    checklistRareValue: 'Sunny / Cloudy',
    checklistRareCount: 3,
    defaultTestSample: { Weather: 'Sunny', Distance: 'Far', Time: 'Peak' },
    testFeaturesToShow: ['Weather', 'Distance', 'Time'],
    featureOptions: {
      Weather: ['Sunny', 'Cloudy', 'Rainy'],
      Distance: ['Near', 'Far'],
      Time: ['Peak', 'Off-peak'],
    },
    predictTrace: (vals) => {
      if (vals.Weather === 'Rainy') {
        return { path: 'Weather = Rainy -> Leaf (H = 0)', result: 'No' };
      }
      if (vals.Weather === 'Sunny') {
        return {
          path: `Weather = Sunny -> Time = ${vals.Time} -> Leaf`,
          result: vals.Time === 'Off-peak' ? 'Yes' : 'No',
        };
      }
      return {
        path: `Weather = Cloudy -> Distance = ${vals.Distance} -> Leaf`,
        result: vals.Distance === 'Near' ? 'Yes' : 'No',
      };
    },
  },
};

// Shared dataset selection across lesson pages so switching once syncs every page
let sharedDatasetId: DatasetId = 'badminton';
const datasetListeners = new Set<(id: DatasetId) => void>();

function useSharedDataset(): [DatasetId, (id: DatasetId) => void] {
  const [id, setId] = useState<DatasetId>(sharedDatasetId);
  useEffect(() => {
    const listener = (next: DatasetId) => setId(next);
    datasetListeners.add(listener);
    return () => {
      datasetListeners.delete(listener);
    };
  }, []);
  const update = (next: DatasetId) => {
    sharedDatasetId = next;
    for (const fn of datasetListeners) fn(next);
  };
  return [id, update];
}

function binaryEntropy(pos: number, neg: number): number {
  const total = pos + neg;
  if (total === 0 || pos === 0 || neg === 0) return 0;
  const p = pos / total;
  const q = neg / total;
  return -(p * Math.log2(p) + q * Math.log2(q));
}

function computeFeatureStats(dataset: DTDataset, feature: string) {
  const order: string[] = [];
  const counts: Record<string, { yes: number; no: number }> = {};
  for (const row of dataset.rows) {
    const val = row.features[feature];
    if (!counts[val]) {
      counts[val] = { yes: 0, no: 0 };
      order.push(val);
    }
    if (row.target === 'Yes') counts[val].yes += 1;
    else counts[val].no += 1;
  }
  const nTotal = dataset.rows.length;
  const groups = order.map((value) => {
    const { yes, no } = counts[value];
    const total = yes + no;
    const h = binaryEntropy(yes, no);
    return {
      value,
      yes,
      no,
      total,
      weight: total / nTotal,
      h,
      weightedH: (total / nTotal) * h,
    };
  });
  const condH = groups.reduce((acc, g) => acc + g.weightedH, 0);
  return { groups, condH };
}

function CollapsibleCodeBlock({
  label,
  code,
  output,
}: {
  label: string;
  code: string;
  output?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="pt-1">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cx(
          'inline-flex items-center gap-1.5 text-xs font-semibold text-[#205089] hover:text-[#172A43] cursor-pointer transition-colors',
          theme.focusRing,
        )}
      >
        <span>{open ? '▾' : '▸'}</span>
        <span>{open ? `Ẩn ${label.toLowerCase()}` : `Xem ${label.toLowerCase()}`}</span>
      </button>
      {open && (
        <div className="mt-2.5 rounded-xl bg-[#0F172A] p-4 text-xs text-[#E2E8F0] overflow-x-auto space-y-3">
          <pre className="font-mono leading-relaxed whitespace-pre">{code}</pre>
          {output && (
            <div className="pt-2.5 border-t border-white/10">
              <div className="text-[11px] uppercase tracking-wider text-[#94A3B8] mb-1">Output</div>
              <pre className="font-mono text-[#93C5FD] leading-relaxed whitespace-pre">{output}</pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function DatasetSwitcher({
  datasetId,
  onChange,
}: {
  datasetId: DatasetId;
  onChange: (id: DatasetId) => void;
}) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {(Object.keys(DT_DATASETS) as DatasetId[]).map((id) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          className={cx(
            'px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors',
            theme.focusRing,
            datasetId === id
              ? 'bg-[#205089] text-[#EBEFF4]'
              : 'bg-[#EBEFF4] text-[#172A43] hover:bg-[#CAD6E5]',
          )}
        >
          {DT_DATASETS[id].label}
        </button>
      ))}
    </div>
  );
}

// ============================================================
// 1. Parametric vs Non-parametric Diagram (Slide 1)
// ============================================================
export function DtParametricVsNonParametric() {
  const linearPoints = [
    [72, 128],
    [96, 108],
    [118, 114],
    [136, 92],
    [176, 74],
    [254, 62],
    [272, 46],
    [286, 56],
  ];

  return (
    <div className="my-6 grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
      <div className="rounded-xl border border-[#B8C8DA]/70 bg-white p-4 space-y-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <div className="text-xs font-semibold text-[#205089]">
            Mô hình tham số (Parametric)
          </div>
          <div className="text-[11px] text-[#475569]">Linear Regression</div>
        </div>
        <svg
          viewBox="0 0 340 185"
          className="w-full h-auto"
          role="img"
          aria-label="Đường thẳng hồi quy tuyến tính f(x) = wx + b minh họa mô hình tham số với hai tham số cố định w và b"
        >
          <line x1="46" y1="22" x2="46" y2="160" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="46" y1="160" x2="308" y2="160" stroke="#94A3B8" strokeWidth="1.2" />
          <text x="314" y="163" fontSize="11" fill="#172A43" fontStyle="italic">
            x
          </text>
          <text x="33" y="29" fontSize="11" fill="#172A43" fontStyle="italic">
            y
          </text>
          <text x="64" y="34" fontSize="11" fontWeight="600" fill={DEEP_BLUE}>
            f(x) = wx + b
          </text>
          {linearPoints.map(([px, py]) => (
            <circle key={`${px}-${py}`} cx={px} cy={py} r="3.8" fill="#64748B" />
          ))}
          <line x1="46" y1="134" x2="294" y2="42" stroke={DEEP_BLUE} strokeWidth="2.2" />
          <circle cx="46" cy="134" r="4" fill={ACTION_BLUE} />
          <text x="32" y="138" fontSize="11" fontWeight="700" fill={ACTION_BLUE}>
            b
          </text>
          <line
            x1="148"
            y1="96.2"
            x2="228"
            y2="96.2"
            stroke={ACTION_BLUE}
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
          <line
            x1="228"
            y1="96.2"
            x2="228"
            y2="66.5"
            stroke={ACTION_BLUE}
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
          <text x="188" y="109" textAnchor="middle" fontSize="10" fill="#172A43">
            1
          </text>
          <text x="235" y="85" fontSize="11" fontWeight="700" fill={ACTION_BLUE}>
            w
          </text>
        </svg>
        <p className="text-xs text-[#030509] leading-relaxed">
          Lưu <strong>số tham số cố định</strong> (<InlineMath formula="w, b" />), không đổi khi tăng số mẫu <InlineMath formula="N" />.
        </p>
      </div>

      <div className="rounded-xl border border-[#B8C8DA]/70 bg-white p-4 space-y-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <div className="text-xs font-semibold text-[#205089]">
            Mô hình phi tham số (Non-parametric)
          </div>
          <div className="text-[11px] text-[#475569]">Decision Tree</div>
        </div>
        <svg
          viewBox="0 0 340 185"
          className="w-full h-auto"
          role="img"
          aria-label="Cấu trúc cây quyết định mở rộng số nút và lá theo dữ liệu minh họa mô hình phi tham số"
        >
          <line x1="170" y1="38" x2="90" y2="74" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="170" y1="38" x2="250" y2="74" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="112" y="54" fontSize="9.5" fill="#475569">Yes</text>
          <text x="218" y="54" fontSize="9.5" fill="#475569">No</text>

          <line x1="90" y1="100" x2="48" y2="136" stroke="#94A3B8" strokeWidth="1.4" />
          <line x1="90" y1="100" x2="132" y2="136" stroke="#94A3B8" strokeWidth="1.4" />
          <line x1="250" y1="100" x2="208" y2="136" stroke="#94A3B8" strokeWidth="1.4" />
          <line
            x1="250"
            y1="100"
            x2="292"
            y2="136"
            stroke={DEEP_BLUE}
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />
          <text x="53" y="121" fontSize="9" fill="#64748B">Yes</text>
          <text x="116" y="121" fontSize="9" fill="#64748B">No</text>
          <text x="213" y="121" fontSize="9" fill="#64748B">Yes</text>
          <text x="276" y="121" fontSize="9" fill="#64748B">No</text>

          <rect x="128" y="12" width="84" height="26" rx="6" fill={DEEP_BLUE} />

          <rect x="48" y="74" width="84" height="26" rx="6" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.2" />

          <rect x="208" y="74" width="84" height="26" rx="6" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.2" />

          <rect x="24" y="136" width="48" height="24" rx="12" fill={ACTION_BLUE} />

          <rect x="108" y="136" width="48" height="24" rx="12" fill="#CAD6E5" />

          <rect x="184" y="136" width="48" height="24" rx="12" fill={ACTION_BLUE} />

          <rect
            x="268"
            y="136"
            width="48"
            height="24"
            rx="12"
            fill="#FFFFFF"
            stroke={DEEP_BLUE}
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
          <text x="292" y="151" textAnchor="middle" fontSize="11" fontWeight="700" fill={DEEP_BLUE}>
            ...
          </text>
        </svg>
        <p className="text-xs text-[#030509] leading-relaxed">
          Không giả định dạng hàm cố định.
        </p>
      </div>
    </div>
  );
}

// ============================================================
// 2. Staged Decision Tree Intro / Annotated / Classification vs Regression
// ============================================================
export function DtSimpleStructure({
  stage = 'intro',
}: {
  stage?:
    | 'intro'
    | 'annotated'
    | 'classification'
    | 'regression'
    | 'complex-mixed'
    | 'complex-thresholds'
    | 'complex-leaves'
    | 'term-root'
    | 'term-internal'
    | 'term-leaf'
    | 'tabular-to-tree'
    | 'example-goal'
    | 'example-root-choice'
    | 'example-eval-popcorn'
    | 'example-popcorn-yes'
    | 'example-popcorn-no'
    | 'example-eval-soda'
    | 'example-soda-yes'
    | 'example-soda-no'
    | 'example-compare-popcorn-soda'
    | 'example-impure-leaves'
    | 'example-pure-leaf'
    | 'example-impure-vs-pure'
    | 'example-intuition-soda-better'
    | 'example-impurity-metrics'
    | 'example-impurity-intuition'
    | 'example-gini-popcorn-leaves'
    | 'example-gini-formula'
    | 'example-gini-left-yes'
    | 'example-gini-left-no'
    | 'example-gini-right-leaf'
    | 'example-gini-total-intro'
    | 'example-gini-total-left-weight'
    | 'example-gini-total-left-num'
    | 'example-gini-total-left-den'
    | 'example-gini-total-left-mul'
    | 'example-gini-total-popcorn-final'
    | 'example-gini-popcorn-summary'
    | 'example-gini-soda-summary'
    | 'example-gini-soda-better-need-age'
    | 'example-age-numeric-intro'
    | 'example-age-sort'
    | 'example-age-midpoints'
    | 'example-age-all-gini'
    | 'example-age-95-root'
    | 'example-age-95-left-leaf'
    | 'example-age-95-right-leaf'
    | 'example-age-95-left-gini'
    | 'example-age-95-left-gini-why'
    | 'example-age-95-right-and-total'
    | 'example-age-remaining-thresholds'
    | 'example-age-tie-15-44'
    | 'example-final-root-soda'
    | 'example-soda-right-pure'
    | 'example-soda-left-split-options'
    | 'example-soda-left-popcorn-counts'
    | 'example-soda-left-popcorn-gini'
    | 'example-soda-left-age-midpoints'
    | 'example-soda-left-age-3-thresholds'
    | 'example-soda-left-choose-age-125'
    | 'example-soda-final-pure-tree'
    | 'example-leaf-majority-intro'
    | 'example-leaf-output-no'
    | 'example-leaf-output-yes'
    | 'example-predict-new-sample-intro'
    | 'example-predict-new-sample-soda'
    | 'example-predict-new-sample-age'
    | 'example-dt-wrapup'
    | 'example-entropy-same-dataset'
    | 'example-entropy-popcorn-left'
    | 'example-entropy-popcorn-right'
    | 'example-ig-popcorn-total'
    | 'example-ig-soda-total'
    | 'example-ig-same-winner-soda';
}) {
  const uid = useId().replaceAll(':', '');

  const iceCreamRows = [
    ['Yes', 'Yes', '7', 'No'],
    ['Yes', 'No', '12', 'No'],
    ['No', 'Yes', '18', 'Yes'],
    ['No', 'Yes', '35', 'Yes'],
    ['Yes', 'Yes', '38', 'Yes'],
    ['Yes', 'No', '50', 'No'],
    ['No', 'No', '83', 'No'],
  ] as const;

  if (stage === 'example-impurity-metrics') {
    const metrics = ['Entropy', 'Gini Impurity', 'Information Gain'];

    return (
      <div className="my-10 flex min-h-[240px] flex-col items-center justify-center gap-4 text-center">
        <p className="text-base text-[#172A43]">
          Để đo độ thuần khiết và chọn cây tốt hơn, ta có ba thước đo phổ biến:
        </p>
        <ol className="grid gap-2.5 text-left text-lg font-bold text-[#205089]">
          {metrics.map((name, idx) => (
            <li key={name} className="flex items-center gap-2.5">
              <span className="text-[#172A43]">{idx + 1}.</span>
              <span>{name}</span>
            </li>
          ))}
        </ol>
        <p className="max-w-xl text-sm text-[#475569] leading-relaxed">
          Thực ra Entropy và Gini không khác nhau là mấy, dùng cái nào cũng được — Entropy phổ biến về mặt lý thuyết, còn các thư viện thực tế như <code className="font-semibold text-[#172A43]">scikit-learn</code> thường mặc định dùng Gini, nên chúng ta sẽ học cả hai.
        </p>
      </div>
    );
  }

  if (stage === 'example-entropy-same-dataset') {
    return (
      <div className="my-6 flex flex-col items-center justify-center gap-4 text-center">
        <p className="max-w-2xl text-base text-[#172A43] leading-relaxed">
          Bên cạnh <strong className="text-[#205089]">Gini Impurity</strong>, ta cũng có thể dùng <strong className="text-[#205089]">Entropy</strong> và <strong className="text-[#205089]">Information Gain (IG)</strong> trên chính bảng 7 dòng <strong className="text-[#2E8A5A]">Thích Kem</strong> (<code>3 Yes</code>, <code>4 No</code>) vừa rồi:
        </p>
        <div className="grid w-full max-w-2xl grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          <div className="rounded-xl border border-[#B8C8DA] bg-[#EFF3F8] px-4 py-3">
            <p className="text-xs font-bold uppercase tracking-wide text-[#205089]">Gini Impurity</p>
            <p className="mt-1 text-sm text-[#172A43]">Đo xác suất phân loại sai nếu gán nhãn ngẫu nhiên theo phân bố lớp.</p>
          </div>
          <div className="rounded-xl border border-[#2E8A5A] bg-[#ECFDF5] px-4 py-3">
            <p className="text-xs font-bold uppercase tracking-wide text-[#2E8A5A]">Entropy H(S)</p>
            <p className="mt-1 text-sm text-[#14532D]">Đo mức độ hỗn loạn / bất định trung bình của tập dữ liệu (đơn vị <code>bit</code>).</p>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'example-ig-same-winner-soda') {
    const rows = [
      { feat: 'Thích Soda?', gini: '0.214 (thấp nhất)', ig: '0.522 bit (cao nhất)', best: true },
      { feat: 'Tuổi < 15?', gini: '0.343', ig: '0.292 bit', best: false },
      { feat: 'Thích Bắp rang?', gini: '0.405', ig: '0.128 bit', best: false },
    ];

    return (
      <div className="my-6 flex flex-col items-center justify-center gap-4 text-center">
        <p className="max-w-2xl text-base text-[#172A43]">
          So sánh cả hai tiêu chí trên 3 ứng viên Root Node:
        </p>
        <div className="w-full max-w-2xl overflow-hidden rounded-xl border border-[#CBD5E1] bg-white text-left">
          <table className="w-full text-sm">
            <thead className="bg-[#EFF3F8] text-[#205089]">
              <tr>
                <th className="px-4 py-2.5 font-bold">Đặc trưng</th>
                <th className="px-4 py-2.5 font-bold">Gini Impurity (nhỏ nhất thắng)</th>
                <th className="px-4 py-2.5 font-bold">Information Gain (lớn nhất thắng)</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr
                  key={r.feat}
                  className={`border-t border-[#E2E8F0] ${r.best ? 'bg-[#ECFDF5] font-semibold text-[#14532D]' : 'text-[#172A43]'}`}
                >
                  <td className="px-4 py-2.5">{r.feat}</td>
                  <td className="px-4 py-2.5 font-mono">{r.gini}</td>
                  <td className="px-4 py-2.5 font-mono">{r.ig}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-xl text-sm text-[#475569] leading-relaxed">
          Cả Gini và Entropy/IG đều cho <strong className="text-[#205089]">cùng một kết quả</strong>: chọn <strong className="text-[#2E8A5A]">Thích Soda?</strong> làm Root Node. Ở các trang sau, ta đi chi tiết vào thuật toán <strong className="text-[#172A43]">ID3</strong> dùng Entropy và IG.
        </p>
      </div>
    );
  }

  if (stage === 'example-dt-wrapup') {
    const steps = [
      '1. Đo độ hỗn loạn (Gini / Entropy)',
      '2. Chọn đặc trưng chia thuần khiết nhất',
      '3. Dừng khi Pure & lấy Majority',
    ];

    return (
      <div className="my-10 flex min-h-[240px] flex-col items-center justify-center gap-5 text-center">
        <span className="rounded-full bg-[#ECFDF5] border border-[#2E8A5A] px-4 py-1 text-sm font-bold text-[#2E8A5A]">
          Đã xong idea của Decision Tree — Quá dễ!
        </span>
        <p className="max-w-xl text-base text-[#172A43] leading-relaxed">
          Toàn bộ trực giác xây dựng và suy luận của <strong className="text-[#205089]">Decision Tree</strong> chỉ gói gọn trong đúng 3 bước lặp:
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {steps.map((step) => (
            <span
              key={step}
              className="rounded-xl border border-[#B8C8DA] bg-[#EFF3F8] px-3.5 py-2 text-sm font-semibold text-[#205089]"
            >
              {step}
            </span>
          ))}
        </div>
        <p className="max-w-xl text-sm text-[#475569] leading-relaxed">
          Ở các trang tiếp theo, chúng ta sẽ hệ thống hóa lại bằng thuật toán <strong className="text-[#172A43]">ID3</strong> với công thức <strong className="text-[#172A43]">Entropy</strong> và <strong className="text-[#172A43]">Information Gain</strong> trên các bộ dữ liệu chuẩn.
        </p>
      </div>
    );
  }

  if (
    stage === 'example-predict-new-sample-intro' ||
    stage === 'example-predict-new-sample-soda' ||
    stage === 'example-predict-new-sample-age'
  ) {
    const isIntro = stage === 'example-predict-new-sample-intro';
    const isSodaStep = stage === 'example-predict-new-sample-soda';
    const isAgeStep = stage === 'example-predict-new-sample-age';
    const leafFill = '#2E8A5A';

    const colX = [16, 86, 156, 226];
    const colW = 70;
    const headerY = 64;
    const headerH = 54;
    const rowH = 44;

    const sodaFalseOp = isIntro ? 1 : 0.25;
    const ageTrueOp = isIntro ? 1 : 0.25;
    const ageFalseOp = isIntro || isAgeStep ? 1 : 0.25;

    return (
      <div className="my-6 w-full flex items-center justify-center">
        <svg
          viewBox="0 0 920 355"
          className="w-full max-w-4xl h-auto"
          role="img"
          aria-label="Phân loại một mẫu dữ liệu mới bằng cách đi từ trên xuống dưới theo Decision Tree"
        >
          <defs>
            <marker
              id={`dt-pred-dark-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={DARK_INK} />
            </marker>
            <marker
              id={`dt-pred-red-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={ACCENT_RED} />
            </marker>
          </defs>

          {/* Left: 1-row New Sample Table */}
          <rect x={colX[0]} y={headerY} width={colW * 4} height={headerH + rowH} rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          {[
            { lines: ['Thích', 'Bắp rang'], isTarget: false },
            { lines: ['Thích', 'Soda'], isTarget: false },
            { lines: ['Tuổi'], isTarget: false },
            { lines: ['Thích', 'Kem'], isTarget: true },
          ].map((col, ci) => (
            <g key={ci}>
              <rect x={colX[ci]} y={headerY} width={colW} height={headerH} fill={col.isTarget ? leafFill : DEEP_BLUE} />
              {col.lines.length === 1 ? (
                <text x={colX[ci] + colW / 2} y={headerY + 32} textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">{col.lines[0]}</text>
              ) : (
                <>
                  <text x={colX[ci] + colW / 2} y={headerY + 23} textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">{col.lines[0]}</text>
                  <text x={colX[ci] + colW / 2} y={headerY + 41} textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">{col.lines[1]}</text>
                </>
              )}
            </g>
          ))}
          <rect x={colX[0]} y={headerY + headerH} width={colW * 4} height={rowH} fill="#F8FAFC" />
          <line x1={colX[0]} y1={headerY + headerH} x2={colX[0] + colW * 4} y2={headerY + headerH} stroke="#E2E8F0" strokeWidth="1" />
          {['Yes', 'Yes', '15', '???'].map((val, ci) => (
            <text
              key={ci}
              x={colX[ci] + colW / 2}
              y={headerY + headerH + 27}
              textAnchor="middle"
              fontSize="14.5"
              fontWeight="700"
              fill={ci === 3 ? leafFill : DARK_INK}
            >
              {val}
            </text>
          ))}

          {/* Red curved arrow from sample into Root Node */}
          <path
            d="M 304 140 C 440 180, 560 0, 696 36"
            fill="none"
            stroke={ACCENT_RED}
            strokeWidth="2.5"
            strokeLinecap="round"
            markerEnd={`url(#dt-pred-red-${uid})`}
          />

          {/* Right: Decision Tree */}
          <line x1="686" y1="86" x2="604" y2="124" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-pred-dark-${uid})`} />
          <text x="626" y="104" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>True</text>
          <g opacity={sodaFalseOp}>
            <line x1="714" y1="86" x2="796" y2="124" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-pred-dark-${uid})`} />
            <text x="774" y="104" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>False</text>
            <rect x="736" y="128" width="144" height="56" rx="10" fill={leafFill} />
            <text x="808" y="151" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Không thích</text>
            <text x="808" y="171" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Kem</text>
          </g>

          <rect x="624" y="44" width="152" height="42" rx="10" fill={DEEP_BLUE} />
          <text x="700" y="70" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">Thích Soda?</text>

          {/* Tuổi < 12.5 */}
          <g opacity={ageTrueOp}>
            <line x1="570" y1="170" x2="504" y2="226" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-pred-dark-${uid})`} />
            <text x="518" y="198" textAnchor="middle" fontSize="13" fontWeight="600" fill={NAVY_INK}>True</text>
            <rect x="418" y="230" width="144" height="56" rx="10" fill={leafFill} />
            <text x="490" y="253" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Không thích</text>
            <text x="490" y="273" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Kem</text>
          </g>
          <g opacity={ageFalseOp}>
            <line x1="598" y1="170" x2="664" y2="226" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-pred-dark-${uid})`} />
            <text x="650" y="198" textAnchor="middle" fontSize="13" fontWeight="600" fill={NAVY_INK}>False</text>
            <rect x="606" y="230" width="128" height="46" rx="10" fill={leafFill} />
            <text x="670" y="258" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">Thích Kem</text>
          </g>

          <rect x="512" y="128" width="144" height="42" rx="10" fill={ACTION_BLUE} />
          <text x="584" y="154" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Tuổi &lt; 12.5</text>

          {/* Step-specific annotations */}
          {isIntro && (
            <>
              <text x="175" y="246" textAnchor="middle" fontSize="17" fill={DARK_INK}>
                Khi có một <tspan fontWeight="700" fill={DEEP_BLUE}>mẫu mới</tspan> cần phân loại,
              </text>
              <text x="175" y="274" textAnchor="middle" fontSize="17" fill={DARK_INK}>
                ta chỉ cần cho dữ liệu đi từ trên xuống dưới
              </text>
              <text x="175" y="302" textAnchor="middle" fontSize="17" fill={DARK_INK}>
                theo <tspan fontWeight="700" fill={DEEP_BLUE}>Decision Tree</tspan>.
              </text>
            </>
          )}

          {isSodaStep && (
            <>
              <path d="M 195 236 L 126 168" fill="none" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-pred-dark-${uid})`} />
              <path d="M 195 236 L 502 154" fill="none" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-pred-dark-${uid})`} />
              <text x="195" y="264" textAnchor="middle" fontSize="17" fill={DARK_INK}>
                Vì người này <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Soda (Yes)</tspan>,
              </text>
              <text x="195" y="292" textAnchor="middle" fontSize="17" fill={DARK_INK}>
                ta đi theo nhánh <tspan fontWeight="700">True</tspan> bên trái...
              </text>
            </>
          )}

          {isAgeStep && (
            <>
              <path d="M 195 228 L 192 168" fill="none" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-pred-dark-${uid})`} />
              <path d="M 245 302 Q 445 348 650 284" fill="none" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-pred-dark-${uid})`} />
              <text x="195" y="256" textAnchor="middle" fontSize="17" fill={DARK_INK}>
                ...và vì <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi = 15</tspan> (<tspan fontWeight="700">Tuổi &lt; 12.5</tspan> là <tspan fontWeight="700">False</tspan>),
              </text>
              <text x="195" y="284" textAnchor="middle" fontSize="17" fill={DARK_INK}>
                ta đi sang phải và dự đoán là <tspan fontWeight="700" fill={leafFill}>Thích Kem</tspan>.
              </text>
            </>
          )}
        </svg>
      </div>
    );
  }

  if (
    stage === 'example-leaf-majority-intro' ||
    stage === 'example-leaf-output-no' ||
    stage === 'example-leaf-output-yes'
  ) {
    const isMajorityIntro = stage === 'example-leaf-majority-intro';
    const isOutNo = stage === 'example-leaf-output-no';
    const isOutYes = stage === 'example-leaf-output-yes';
    const leafFill = '#2E8A5A';

    const noLeafOp = isOutYes ? 0.25 : 1;
    const yesLeafOp = isOutYes ? 1 : 0.25;

    const renderCountLeaf = (x: number, y: number, w: number, yes: string, no: string, op: number) => (
      <g opacity={op}>
        <rect x={x} y={y} width={w} height="72" rx="10" fill={leafFill} />
        <text x={x + w / 2} y={y + 20} textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
        <line x1={x + 8} y1={y + 28} x2={x + w - 8} y2={y + 28} stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
        <line x1={x + w / 2} y1={y + 28} x2={x + w / 2} y2={y + 66} stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
        <text x={x + w * 0.25} y={y + 45} textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#FFFFFF">Yes</text>
        <text x={x + w * 0.25} y={y + 62} textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">{yes}</text>
        <text x={x + w * 0.75} y={y + 45} textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#FFFFFF">No</text>
        <text x={x + w * 0.75} y={y + 62} textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">{no}</text>
      </g>
    );

    const renderLabelLeaf = (x: number, y: number, w: number, line1: string, line2: string | null, op: number) => (
      <g opacity={op}>
        <rect x={x} y={y} width={w} height={line2 ? 56 : 46} rx="10" fill={leafFill} />
        {line2 ? (
          <>
            <text x={x + w / 2} y={y + 23} textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">{line1}</text>
            <text x={x + w / 2} y={y + 43} textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">{line2}</text>
          </>
        ) : (
          <text x={x + w / 2} y={y + 28} textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">{line1}</text>
        )}
      </g>
    );

    return (
      <div className="my-6 w-full flex items-center justify-center">
        <svg
          viewBox="0 0 760 365"
          className="w-full max-w-3xl h-auto"
          role="img"
          aria-label="Chuyển đổi kết quả đếm tại các nút lá thành quyết định đầu ra cuối cùng"
        >
          <defs>
            <marker
              id={`dt-out-dark-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={DARK_INK} />
            </marker>
          </defs>

          {/* Root: Thích Soda? */}
          <line x1="426" y1="54" x2="344" y2="92" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-out-dark-${uid})`} />
          <text x="366" y="72" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>True</text>
          <g opacity={noLeafOp}>
            <line x1="454" y1="54" x2="536" y2="92" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-out-dark-${uid})`} />
            <text x="514" y="72" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>False</text>
          </g>

          <rect x="364" y="12" width="152" height="42" rx="10" fill={DEEP_BLUE} />
          <text x="440" y="38" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">Thích Soda?</text>

          {/* Tuổi < 12.5 */}
          <g opacity={noLeafOp}>
            <line x1="310" y1="136" x2="244" y2="194" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-out-dark-${uid})`} />
            <text x="258" y="166" textAnchor="middle" fontSize="13" fontWeight="600" fill={NAVY_INK}>True</text>
          </g>
          <g opacity={yesLeafOp}>
            <line x1="338" y1="136" x2="404" y2="194" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-out-dark-${uid})`} />
            <text x="390" y="166" textAnchor="middle" fontSize="13" fontWeight="600" fill={NAVY_INK}>False</text>
          </g>

          <rect x="252" y="94" width="144" height="42" rx="10" fill={ACTION_BLUE} />
          <text x="324" y="120" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Tuổi &lt; 12.5</text>

          {/* Leaves */}
          {isMajorityIntro ? (
            <>
              {renderCountLeaf(476, 94, 140, '0', '3', noLeafOp)}
              {renderCountLeaf(162, 198, 136, '0', '1', noLeafOp)}
              {renderCountLeaf(342, 198, 136, '3', '0', yesLeafOp)}
            </>
          ) : isOutNo ? (
            <>
              {renderLabelLeaf(476, 94, 144, 'Không thích', 'Kem', noLeafOp)}
              {renderLabelLeaf(158, 198, 144, 'Không thích', 'Kem', noLeafOp)}
              {renderCountLeaf(342, 198, 136, '3', '0', yesLeafOp)}
            </>
          ) : (
            <>
              {renderLabelLeaf(476, 94, 144, 'Không thích', 'Kem', noLeafOp)}
              {renderLabelLeaf(158, 198, 144, 'Không thích', 'Kem', noLeafOp)}
              {renderLabelLeaf(346, 198, 128, 'Thích Kem', null, yesLeafOp)}
            </>
          )}

          {/* Arrows + Caption */}
          {isMajorityIntro && (
            <>
              <path d="M 380 296 Q 310 278 246 278" fill="none" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-out-dark-${uid})`} />
              <path d="M 380 296 Q 485 268 544 176" fill="none" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-out-dark-${uid})`} />
              <text x="380" y="324" textAnchor="middle" fontSize="17" fill={DARK_INK}>
                Mục tiêu cuối cùng là đưa ra <tspan fontWeight="700" fill={DEEP_BLUE}>quyết định đầu ra</tspan> chứ không phải số đếm —
              </text>
              <text x="380" y="350" textAnchor="middle" fontSize="17" fill={DARK_INK}>
                vì đa số ở hai Nút lá này đều <tspan fontWeight="700">Không thích Kem</tspan>...
              </text>
            </>
          )}

          {isOutNo && (
            <>
              <path d="M 380 296 Q 310 278 246 264" fill="none" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-out-dark-${uid})`} />
              <path d="M 380 296 Q 485 268 544 160" fill="none" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-out-dark-${uid})`} />
              <text x="380" y="326" textAnchor="middle" fontSize="17.5" fill={DARK_INK}>
                ...nên giá trị đầu ra của hai Nút lá này là <tspan fontWeight="700" fill={leafFill}>Không thích Kem</tspan>.
              </text>
            </>
          )}

          {isOutYes && (
            <>
              <path d="M 380 302 L 404 252" fill="none" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-out-dark-${uid})`} />
              <text x="380" y="330" textAnchor="middle" fontSize="17.5" fill={DARK_INK}>
                ...còn Nút lá còn lại (<tspan fontWeight="700">3 Yes, 0 No</tspan>) có giá trị đầu ra là <tspan fontWeight="700" fill={leafFill}>Thích Kem</tspan>.
              </text>
            </>
          )}
        </svg>
      </div>
    );
  }

  if (stage === 'example-soda-left-age-3-thresholds') {
    const thresholds = [
      { label: 'Tuổi < 12.5', left: '0 Yes, 1 No', right: '3 Yes, 0 No', gini: '0', best: true },
      { label: 'Tuổi < 26.5', left: '1 Yes, 1 No', right: '2 Yes, 0 No', gini: '0.25', best: false },
      { label: 'Tuổi < 36.5', left: '2 Yes, 1 No', right: '1 Yes, 0 No', gini: '0.333', best: false },
    ];

    return (
      <div className="my-8 flex flex-col items-center justify-center gap-5 text-center">
        <p className="text-base text-[#172A43] leading-relaxed">
          Tính <strong className="text-[#205089]">Total Gini Impurity</strong> cho 3 ngưỡng của cột <strong className="text-[#205089]">Tuổi</strong> (trên 4 người Thích Soda):
        </p>
        <div className="grid w-full max-w-2xl gap-3 text-left">
          {thresholds.map((t) => (
            <div
              key={t.label}
              className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border px-4 py-3 ${
                t.best
                  ? 'border-[#2E8A5A] bg-[#ECFDF5] text-[#14532D]'
                  : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#172A43]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`rounded-lg px-3 py-1 text-sm font-bold text-white ${
                    t.best ? 'bg-[#205089]' : 'bg-[#64748B]'
                  }`}
                >
                  {t.label}
                </span>
                <span className="text-xs text-[#475569]">
                  True ({t.left}) · False ({t.right})
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold">
                  Total Gini = <span className={t.best ? 'text-[#2E8A5A]' : ''}>{t.gini}</span>
                </span>
                {t.best && (
                  <span className="rounded-full bg-[#2E8A5A] px-2.5 py-0.5 text-xs font-semibold text-white">
                    Thấp nhất
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
        <p className="max-w-xl text-sm text-[#475569] leading-relaxed">
          Ngưỡng <strong className="text-[#205089]">Tuổi &lt; 12.5</strong> có Total Gini Impurity thấp nhất (<strong className="text-[#2E8A5A]">0</strong>), nên đây là ứng viên đại diện cho cột Tuổi.
        </p>
      </div>
    );
  }

  if (stage === 'example-soda-left-popcorn-gini') {
    const leafFill = '#2E8A5A';
    return (
      <div className="my-5 w-full flex items-center justify-center">
        <svg
          viewBox="0 0 820 310"
          className="w-full max-w-3xl h-auto"
          role="img"
          aria-label="Tính Gini Impurity cho hai nút lá và Total Gini của Thích Bắp rang trong nhánh Thích Soda = True"
        >
          <defs>
            <marker
              id={`dt-spg-dark-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={DARK_INK} />
            </marker>
          </defs>

          {/* Dimmed Thích Soda? parent */}
          <g opacity="0.35">
            <line x1="466" y1="54" x2="394" y2="86" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-spg-dark-${uid})`} />
            <text x="412" y="70" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>True</text>
            <line x1="494" y1="54" x2="566" y2="86" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-spg-dark-${uid})`} />
            <text x="548" y="70" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>False</text>
            <rect x="404" y="12" width="152" height="42" rx="10" fill={DEEP_BLUE} />
            <text x="480" y="38" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">Thích Soda?</text>
            <rect x="512" y="90" width="144" height="72" rx="10" fill={leafFill} />
            <text x="584" y="110" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
            <text x="548" y="148" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">0 Yes</text>
            <text x="620" y="148" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">3 No</text>
          </g>

          {/* Active Thích Bắp rang? subtree */}
          <line x1="354" y1="130" x2="294" y2="180" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-spg-dark-${uid})`} />
          <text x="306" y="154" textAnchor="middle" fontSize="13" fontWeight="600" fill={NAVY_INK}>True</text>
          <line x1="382" y1="130" x2="442" y2="180" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-spg-dark-${uid})`} />
          <text x="432" y="154" textAnchor="middle" fontSize="13" fontWeight="600" fill={NAVY_INK}>False</text>

          <rect x="292" y="90" width="152" height="40" rx="9" fill={DEEP_BLUE} />
          <text x="368" y="115" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Thích Bắp rang?</text>

          {/* Left leaf: 1 Yes | 1 No */}
          <rect x="216" y="184" width="136" height="72" rx="10" fill={leafFill} />
          <text x="284" y="204" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
          <line x1="224" y1="212" x2="344" y2="212" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
          <line x1="284" y1="212" x2="284" y2="250" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
          <text x="250" y="229" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#FFFFFF">Yes</text>
          <text x="250" y="246" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">1</text>
          <text x="318" y="229" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#FFFFFF">No</text>
          <text x="318" y="246" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">1</text>
          <text x="284" y="280" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={DARK_INK}>Gini = 0.5</text>

          {/* Right leaf: 2 Yes | 0 No */}
          <rect x="388" y="184" width="136" height="72" rx="10" fill={leafFill} />
          <text x="456" y="204" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
          <line x1="396" y1="212" x2="516" y2="212" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
          <line x1="456" y1="212" x2="456" y2="250" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
          <text x="422" y="229" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#FFFFFF">Yes</text>
          <text x="422" y="246" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">2</text>
          <text x="490" y="229" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#FFFFFF">No</text>
          <text x="490" y="246" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">0</text>
          <text x="456" y="280" textAnchor="middle" fontSize="15.5" fontWeight="700" fill={leafFill}>Gini = 0</text>
        </svg>
      </div>
    );
  }

  if (
    stage === 'example-soda-right-pure' ||
    stage === 'example-soda-left-split-options' ||
    stage === 'example-soda-left-popcorn-counts' ||
    stage === 'example-soda-left-age-midpoints' ||
    stage === 'example-soda-left-choose-age-125' ||
    stage === 'example-soda-final-pure-tree'
  ) {
    const isRightPure = stage === 'example-soda-right-pure';
    const isPopcornUnderSoda = stage === 'example-soda-left-popcorn-counts';
    const isAgeMidpointsUnderSoda = stage === 'example-soda-left-age-midpoints';
    const isChooseAge125 = stage === 'example-soda-left-choose-age-125';
    const isFinalPureTree = stage === 'example-soda-final-pure-tree';
    const leafFill = '#2E8A5A';
    const colX = [16, 86, 156, 226];
    const colW = 70;
    const headerY = 62;
    const headerH = 54;
    const rowH = 42;
    const tableH = headerH + iceCreamRows.length * rowH;

    return (
      <div className="my-6 w-full flex items-center justify-center">
        <svg
          viewBox="0 0 920 432"
          className="w-full max-w-4xl h-auto"
          role="img"
          aria-label={
            isRightPure
              ? 'Cây Thích Soda với nhánh phải thuần khiết ứng với các dòng Thích Soda = No'
              : 'Nhánh trái Thích Soda chưa thuần khiết ứng với các dòng Thích Soda = Yes'
          }
        >
          <defs>
            <marker
              id={`dt-s2-dark-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={DARK_INK} />
            </marker>
            <marker
              id={`dt-s2-red-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={ACCENT_RED} />
            </marker>
          </defs>

          {/* Left: 7-row Table */}
          <rect x={colX[0]} y={headerY} width={colW * 4} height={tableH} rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          {[
            { lines: ['Thích', 'Bắp rang'], isTarget: false },
            { lines: ['Thích', 'Soda'], isTarget: false },
            { lines: ['Tuổi'], isTarget: false },
            { lines: ['Thích', 'Kem'], isTarget: true },
          ].map((col, ci) => {
            const fill = col.isTarget ? leafFill : DEEP_BLUE;
            return (
              <g key={ci}>
                <rect x={colX[ci]} y={headerY} width={colW} height={headerH} fill={fill} />
                {col.lines.length === 1 ? (
                  <text x={colX[ci] + colW / 2} y={headerY + 32} textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">
                    {col.lines[0]}
                  </text>
                ) : (
                  <>
                    <text x={colX[ci] + colW / 2} y={headerY + 23} textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">
                      {col.lines[0]}
                    </text>
                    <text x={colX[ci] + colW / 2} y={headerY + 41} textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">
                      {col.lines[1]}
                    </text>
                  </>
                )}
              </g>
            );
          })}

          {iceCreamRows.map((row, ri) => {
            const ry = headerY + headerH + ri * rowH;
            const bg = ri % 2 === 0 ? '#F8FAFC' : '#FFFFFF';
            const matches = isRightPure ? row[1] === 'No' : row[1] === 'Yes';
            return (
              <g key={ri}>
                <rect x={colX[0]} y={ry} width={colW * 4} height={rowH} fill={bg} />
                <line x1={colX[0]} y1={ry} x2={colX[0] + colW * 4} y2={ry} stroke="#E2E8F0" strokeWidth="1" />
                {row.map((val, ci) => (
                  <text
                    key={ci}
                    x={colX[ci] + colW / 2}
                    y={ry + 26}
                    textAnchor="middle"
                    fontSize="13.5"
                    fontWeight={ci === 3 ? '700' : '500'}
                    fill={DARK_INK}
                    opacity={matches ? 1 : 0.25}
                  >
                    {val}
                  </text>
                ))}
                {matches && !isAgeMidpointsUnderSoda && (
                  <rect
                    x={colX[0]}
                    y={ry}
                    width={colW * 4}
                    height={rowH}
                    fill="none"
                    stroke={ACCENT_RED}
                    strokeWidth="2.5"
                  />
                )}
              </g>
            );
          })}

          {isAgeMidpointsUnderSoda && (
            <>
              <rect x={colX[2]} y={headerY + headerH} width={colW} height={rowH} fill="none" stroke={ACCENT_RED} strokeWidth="2.5" />
              <rect x={colX[2]} y={headerY + headerH + 2 * rowH} width={colW} height={3 * rowH} fill="none" stroke={ACCENT_RED} strokeWidth="2.5" />
              {[
                { label: '12.5', y: headerY + headerH + 1.5 * rowH - 13 },
                { label: '26.5', y: headerY + headerH + 3 * rowH - 13 },
                { label: '36.5', y: headerY + headerH + 4 * rowH - 13 },
              ].map((mp) => (
                <g key={mp.label}>
                  <rect x={120} y={mp.y} width={48} height={26} rx="4" fill="#FFFFFF" stroke={DARK_INK} strokeWidth="1.8" />
                  <text x={144} y={mp.y + 18} textAnchor="middle" fontSize="13.5" fontWeight="700" fill={DARK_INK}>
                    {mp.label}
                  </text>
                </g>
              ))}
            </>
          )}

          {isRightPure ? (
            <>
              {/* Right: Thích Soda? tree highlighting right pure leaf */}
              <g opacity="0.3">
                <line x1="626" y1="84" x2="554" y2="122" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-s2-dark-${uid})`} />
                <text x="572" y="102" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>True</text>
                <rect x="458" y="126" width="144" height="76" rx="10" fill={leafFill} />
                <text x="530" y="146" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
                <line x1="466" y1="154" x2="594" y2="154" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
                <line x1="530" y1="154" x2="530" y2="196" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
                <text x="494" y="172" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">Yes</text>
                <text x="494" y="192" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">3</text>
                <text x="566" y="172" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">No</text>
                <text x="566" y="192" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">1</text>
              </g>

              <line x1="654" y1="84" x2="726" y2="122" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-s2-dark-${uid})`} />
              <text x="708" y="102" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>False</text>

              <rect x="564" y="42" width="152" height="42" rx="10" fill={DEEP_BLUE} />
              <text x="640" y="68" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">Thích Soda?</text>

              <rect x="672" y="126" width="144" height="76" rx="10" fill={leafFill} />
              <text x="744" y="146" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
              <line x1="680" y1="154" x2="808" y2="154" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <line x1="744" y1="154" x2="744" y2="196" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <text x="708" y="172" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">Yes</text>
              <text x="708" y="192" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">0</text>
              <text x="780" y="172" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">No</text>
              <text x="780" y="192" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">3</text>

              <text x="636" y="264" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Giờ ta viết lại cây <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Soda?</tspan>.
              </text>
              <text x="636" y="294" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Nút lá bên phải (<tspan fontWeight="700" fill={leafFill}>0 Yes, 3 No</tspan>) đã
              </text>
              <text x="636" y="324" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                <tspan fontWeight="700" fill={leafFill}>thuần khiết (Pure)</tspan>, nên ta không cần
              </text>
              <text x="636" y="354" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                chia thêm gì ở nhánh đó nữa.
              </text>
            </>
          ) : isPopcornUnderSoda ? (
            <>
              {/* Right: Thích Soda? -> Thích Bắp rang? with counted leaves (1|1 and 2|0) */}
              <line x1="656" y1="54" x2="584" y2="86" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-s2-dark-${uid})`} />
              <text x="602" y="70" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>True</text>
              <g opacity="0.25">
                <line x1="684" y1="54" x2="756" y2="86" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-s2-dark-${uid})`} />
                <text x="738" y="70" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>False</text>
              </g>

              <rect x="594" y="12" width="152" height="42" rx="10" fill={DEEP_BLUE} />
              <text x="670" y="38" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">Thích Soda?</text>

              {/* Left impure node: 3 Yes | 1 No */}
              <rect x="488" y="90" width="144" height="72" rx="10" fill={ACTION_BLUE} />
              <text x="560" y="110" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
              <line x1="496" y1="118" x2="624" y2="118" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <line x1="560" y1="118" x2="560" y2="156" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <text x="524" y="135" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">Yes</text>
              <text x="524" y="153" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">3</text>
              <text x="596" y="135" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">No</text>
              <text x="596" y="153" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">1</text>

              {/* Right pure leaf (dimmed): 0 Yes | 3 No */}
              <g opacity="0.25">
                <rect x="702" y="90" width="144" height="72" rx="10" fill={leafFill} />
                <text x="774" y="110" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
                <line x1="710" y1="118" x2="838" y2="118" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
                <line x1="774" y1="118" x2="774" y2="156" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
                <text x="738" y="135" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">Yes</text>
                <text x="738" y="153" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">0</text>
                <text x="810" y="135" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">No</text>
                <text x="810" y="153" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">3</text>
              </g>

              {/* Red arrow from left node into Thích Bắp rang? */}
              <path d="M 488 142 Q 456 164 456 196" fill="none" stroke={ACCENT_RED} strokeWidth="2.4" markerEnd={`url(#dt-s2-red-${uid})`} />

              {/* Thích Bắp rang? internal split */}
              <line x1="444" y1="242" x2="394" y2="292" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-s2-dark-${uid})`} />
              <text x="404" y="266" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={NAVY_INK}>True</text>
              <line x1="472" y1="242" x2="522" y2="292" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-s2-dark-${uid})`} />
              <text x="514" y="266" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={NAVY_INK}>False</text>

              <rect x="382" y="202" width="152" height="40" rx="9" fill={DEEP_BLUE} />
              <text x="458" y="227" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Thích Bắp rang?</text>

              {/* Left leaf under Popcorn: 1 Yes | 1 No */}
              <rect x="316" y="296" width="136" height="72" rx="10" fill={leafFill} />
              <text x="384" y="316" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
              <line x1="324" y1="324" x2="444" y2="324" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <line x1="384" y1="324" x2="384" y2="362" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <text x="350" y="341" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#FFFFFF">Yes</text>
              <text x="350" y="358" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">1</text>
              <text x="418" y="341" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#FFFFFF">No</text>
              <text x="418" y="358" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">1</text>

              {/* Right leaf under Popcorn: 2 Yes | 0 No */}
              <rect x="468" y="296" width="136" height="72" rx="10" fill={leafFill} />
              <text x="536" y="316" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
              <line x1="476" y1="324" x2="596" y2="324" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <line x1="536" y1="324" x2="536" y2="362" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <text x="502" y="341" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#FFFFFF">Yes</text>
              <text x="502" y="358" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">2</text>
              <text x="570" y="341" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#FFFFFF">No</text>
              <text x="570" y="358" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">0</text>

              {/* Dimmed Age < ??? placeholder & caption */}
              <g opacity="0.25">
                <rect x="614" y="202" width="144" height="40" rx="9" fill={ACTION_BLUE} />
                <text x="686" y="227" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Tuổi &lt; ???</text>
              </g>
              <text x="760" y="310" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
                Đếm 4 người <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Soda</tspan> theo
              </text>
              <text x="760" y="336" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
                <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Bắp rang</tspan>: <tspan fontWeight="700">1 Yes, 1 No</tspan>
              </text>
              <text x="760" y="362" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
                và <tspan fontWeight="700" fill={leafFill}>2 Yes, 0 No</tspan>.
              </text>
            </>
          ) : isAgeMidpointsUnderSoda ? (
            <>
              {/* Right: Thích Soda? -> Tuổi < ??? with dimmed Popcorn Gini = 0.25 */}
              <line x1="656" y1="54" x2="584" y2="86" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-s2-dark-${uid})`} />
              <text x="602" y="70" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>True</text>
              <g opacity="0.25">
                <line x1="684" y1="54" x2="756" y2="86" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-s2-dark-${uid})`} />
                <text x="738" y="70" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>False</text>
              </g>

              <rect x="594" y="12" width="152" height="42" rx="10" fill={DEEP_BLUE} />
              <text x="670" y="38" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">Thích Soda?</text>

              {/* Left impure node: 3 Yes | 1 No */}
              <rect x="488" y="90" width="144" height="72" rx="10" fill={ACTION_BLUE} />
              <text x="560" y="110" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
              <line x1="496" y1="118" x2="624" y2="118" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <line x1="560" y1="118" x2="560" y2="156" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <text x="524" y="135" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">Yes</text>
              <text x="524" y="153" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">3</text>
              <text x="596" y="135" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">No</text>
              <text x="596" y="153" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">1</text>

              {/* Right pure leaf (dimmed): 0 Yes | 3 No */}
              <g opacity="0.25">
                <rect x="702" y="90" width="144" height="72" rx="10" fill={leafFill} />
                <text x="774" y="110" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
                <line x1="710" y1="118" x2="838" y2="118" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
                <line x1="774" y1="118" x2="774" y2="156" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
                <text x="738" y="135" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">Yes</text>
                <text x="738" y="153" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">0</text>
                <text x="810" y="135" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">No</text>
                <text x="810" y="153" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">3</text>
              </g>

              {/* Dimmed Popcorn (Gini = 0.25) */}
              <g opacity="0.3">
                <rect x="382" y="202" width="152" height="40" rx="9" fill={DEEP_BLUE} />
                <text x="458" y="227" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Thích Bắp rang?</text>
                <text x="458" y="264" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={DARK_INK}>Gini = 0.25</text>
              </g>

              {/* Active Tuổi < ??? */}
              <path d="M 632 142 Q 666 164 676 196" fill="none" stroke={ACCENT_RED} strokeWidth="2.4" markerEnd={`url(#dt-s2-red-${uid})`} />
              <rect x="614" y="202" width="144" height="40" rx="9" fill={ACTION_BLUE} />
              <text x="686" y="227" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Tuổi &lt; ???</text>
              <line x1="676" y1="242" x2="638" y2="276" stroke={DARK_INK} strokeWidth="2" opacity="0.3" markerEnd={`url(#dt-s2-dark-${uid})`} />
              <line x1="696" y1="242" x2="734" y2="276" stroke={DARK_INK} strokeWidth="2" opacity="0.3" markerEnd={`url(#dt-s2-dark-${uid})`} />

              {/* Bottom caption + arrow back to Age column */}
              <text x="610" y="330" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
                Đối với cột <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi</tspan>, lần này ta chỉ tính
              </text>
              <text x="610" y="356" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
                trung bình cho 4 người <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Soda</tspan> (<tspan fontWeight="700">12.5, 26.5, 36.5</tspan>).
              </text>
              <path
                d="M 430 356 Q 310 420 198 334"
                fill="none"
                stroke={DARK_INK}
                strokeWidth="2.4"
                strokeLinecap="round"
                markerEnd={`url(#dt-s2-dark-${uid})`}
              />
            </>
          ) : isChooseAge125 ? (
            <>
              {/* Right: Thích Soda? -> 3|1 -> Popcorn (0.25) vs Age < 12.5 (0) */}
              <line x1="656" y1="54" x2="584" y2="86" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-s2-dark-${uid})`} />
              <text x="602" y="70" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>True</text>
              <g opacity="0.25">
                <line x1="684" y1="54" x2="756" y2="86" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-s2-dark-${uid})`} />
                <text x="738" y="70" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>False</text>
              </g>

              <rect x="594" y="12" width="152" height="42" rx="10" fill={DEEP_BLUE} />
              <text x="670" y="38" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">Thích Soda?</text>

              <rect x="488" y="90" width="144" height="72" rx="10" fill={ACTION_BLUE} />
              <text x="560" y="110" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
              <line x1="496" y1="118" x2="624" y2="118" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <line x1="560" y1="118" x2="560" y2="156" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <text x="524" y="135" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">Yes</text>
              <text x="524" y="153" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">3</text>
              <text x="596" y="135" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">No</text>
              <text x="596" y="153" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">1</text>

              <g opacity="0.25">
                <rect x="702" y="90" width="144" height="72" rx="10" fill={leafFill} />
                <text x="774" y="110" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
                <text x="738" y="148" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">0 Yes</text>
                <text x="810" y="148" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">3 No</text>
              </g>

              <path d="M 480 142 Q 452 164 454 196" fill="none" stroke={ACCENT_RED} strokeWidth="2.4" markerEnd={`url(#dt-s2-red-${uid})`} />
              <path d="M 640 142 Q 668 164 666 196" fill="none" stroke={ACCENT_RED} strokeWidth="2.4" markerEnd={`url(#dt-s2-red-${uid})`} />

              <rect x="378" y="202" width="152" height="40" rx="9" fill={DEEP_BLUE} />
              <text x="454" y="227" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Thích Bắp rang?</text>
              <text x="454" y="264" textAnchor="middle" fontSize="15" fontWeight="700" fill={DARK_INK}>Gini = 0.25</text>

              <text x="564" y="227" textAnchor="middle" fontSize="16" fontWeight="600" fill={NAVY_INK}>hay</text>

              <rect x="598" y="202" width="144" height="40" rx="9" fill={ACTION_BLUE} />
              <text x="670" y="227" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Tuổi &lt; 12.5</text>
              <text x="670" y="264" textAnchor="middle" fontSize="15" fontWeight="700" fill={leafFill}>Gini = 0</text>

              <path d="M 550 322 L 480 272" fill="none" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-s2-dark-${uid})`} />
              <path d="M 550 322 L 656 272" fill="none" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-s2-dark-${uid})`} />

              <text x="570" y="348" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
                Vì <tspan fontWeight="700" fill={leafFill}>0</tspan> nhỏ hơn <tspan fontWeight="700">0.25</tspan>, ta dùng <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi &lt; 12.5</tspan>
              </text>
              <text x="570" y="374" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
                để chia nhánh này thành các <tspan fontWeight="700" fill={leafFill}>Nút lá</tspan>.
              </text>
            </>
          ) : isFinalPureTree ? (
            <>
              {/* Right: Complete Pure Tree */}
              <line x1="656" y1="54" x2="574" y2="92" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-s2-dark-${uid})`} />
              <text x="596" y="72" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>True</text>
              <line x1="684" y1="54" x2="766" y2="92" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-s2-dark-${uid})`} />
              <text x="744" y="72" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>False</text>

              <rect x="594" y="12" width="152" height="42" rx="10" fill={DEEP_BLUE} />
              <text x="670" y="38" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">Thích Soda?</text>

              {/* Tuổi < 12.5 internal node */}
              <line x1="540" y1="136" x2="474" y2="196" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-s2-dark-${uid})`} />
              <text x="488" y="166" textAnchor="middle" fontSize="13" fontWeight="600" fill={NAVY_INK}>True</text>
              <line x1="568" y1="136" x2="634" y2="196" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-s2-dark-${uid})`} />
              <text x="620" y="166" textAnchor="middle" fontSize="13" fontWeight="600" fill={NAVY_INK}>False</text>

              <rect x="482" y="94" width="144" height="42" rx="10" fill={ACTION_BLUE} />
              <text x="554" y="120" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Tuổi &lt; 12.5</text>

              {/* Right pure leaf under Soda: 0 Yes | 3 No */}
              <rect x="706" y="94" width="140" height="72" rx="10" fill={leafFill} />
              <text x="776" y="114" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
              <line x1="714" y1="122" x2="838" y2="122" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <line x1="776" y1="122" x2="776" y2="160" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <text x="742" y="139" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#FFFFFF">Yes</text>
              <text x="742" y="156" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">0</text>
              <text x="810" y="139" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#FFFFFF">No</text>
              <text x="810" y="156" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">3</text>

              {/* Left pure leaf under Age < 12.5: 0 Yes | 1 No */}
              <rect x="392" y="200" width="136" height="72" rx="10" fill={leafFill} />
              <text x="460" y="220" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
              <line x1="400" y1="228" x2="520" y2="228" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <line x1="460" y1="228" x2="460" y2="266" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <text x="426" y="245" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#FFFFFF">Yes</text>
              <text x="426" y="262" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">0</text>
              <text x="494" y="245" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#FFFFFF">No</text>
              <text x="494" y="262" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">1</text>

              {/* Right pure leaf under Age < 12.5: 3 Yes | 0 No */}
              <rect x="572" y="200" width="136" height="72" rx="10" fill={leafFill} />
              <text x="640" y="220" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
              <line x1="580" y1="228" x2="700" y2="228" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <line x1="640" y1="228" x2="640" y2="266" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <text x="606" y="245" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#FFFFFF">Yes</text>
              <text x="606" y="262" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">3</text>
              <text x="674" y="245" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#FFFFFF">No</text>
              <text x="674" y="262" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">0</text>

              <text x="605" y="336" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
                Đến đây, tất cả các <tspan fontWeight="700" fill={leafFill}>Nút lá</tspan> (<tspan fontWeight="700">0|1, 3|0, 0|3</tspan>) đều đã
              </text>
              <text x="605" y="364" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
                <tspan fontWeight="700" fill={leafFill}>thuần khiết (Pure)</tspan>, nên ta dừng lại và không chia tiếp nữa.
              </text>
            </>
          ) : (
            <>
              {/* Right: Thích Soda? with left impure split options */}
              <line x1="626" y1="58" x2="554" y2="90" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-s2-dark-${uid})`} />
              <text x="572" y="74" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>True</text>
              <g opacity="0.25">
                <line x1="654" y1="58" x2="726" y2="90" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-s2-dark-${uid})`} />
                <text x="708" y="74" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>False</text>
              </g>

              <rect x="564" y="16" width="152" height="42" rx="10" fill={DEEP_BLUE} />
              <text x="640" y="42" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">Thích Soda?</text>

              {/* Left impure node: 3 Yes | 1 No */}
              <rect x="458" y="94" width="144" height="76" rx="10" fill={ACTION_BLUE} />
              <text x="530" y="114" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
              <line x1="466" y1="122" x2="594" y2="122" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <line x1="530" y1="122" x2="530" y2="164" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <text x="494" y="140" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">Yes</text>
              <text x="494" y="160" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">3</text>
              <text x="566" y="140" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">No</text>
              <text x="566" y="160" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">1</text>

              {/* Right pure leaf (dimmed): 0 Yes | 3 No */}
              <g opacity="0.25">
                <rect x="672" y="94" width="144" height="76" rx="10" fill={leafFill} />
                <text x="744" y="114" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
                <line x1="680" y1="122" x2="808" y2="122" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
                <line x1="744" y1="122" x2="744" y2="164" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
                <text x="708" y="140" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">Yes</text>
                <text x="708" y="160" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">0</text>
                <text x="780" y="140" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">No</text>
                <text x="780" y="160" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">3</text>
              </g>

              {/* Candidate splits below left node */}
              <path d="M 450 144 Q 422 168 424 202" fill="none" stroke={ACCENT_RED} strokeWidth="2.4" markerEnd={`url(#dt-s2-red-${uid})`} />
              <text x="402" y="160" textAnchor="middle" fontSize="16" fontWeight="700" fill={DARK_INK}>???</text>

              <path d="M 610 144 Q 638 168 636 202" fill="none" stroke={ACCENT_RED} strokeWidth="2.4" markerEnd={`url(#dt-s2-red-${uid})`} />
              <text x="658" y="160" textAnchor="middle" fontSize="16" fontWeight="700" fill={DARK_INK}>???</text>

              <rect x="348" y="210" width="152" height="40" rx="9" fill={DEEP_BLUE} />
              <text x="424" y="235" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Thích Bắp rang?</text>
              <line x1="414" y1="250" x2="376" y2="284" stroke={DARK_INK} strokeWidth="2" opacity="0.3" markerEnd={`url(#dt-s2-dark-${uid})`} />
              <line x1="434" y1="250" x2="472" y2="284" stroke={DARK_INK} strokeWidth="2" opacity="0.3" markerEnd={`url(#dt-s2-dark-${uid})`} />

              <text x="530" y="236" textAnchor="middle" fontSize="17" fontWeight="600" fill={NAVY_INK}>hay</text>

              <rect x="564" y="210" width="144" height="40" rx="9" fill={ACTION_BLUE} />
              <text x="636" y="235" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Tuổi &lt; ???</text>
              <line x1="626" y1="250" x2="588" y2="284" stroke={DARK_INK} strokeWidth="2" opacity="0.3" markerEnd={`url(#dt-s2-dark-${uid})`} />
              <line x1="646" y1="250" x2="684" y2="284" stroke={DARK_INK} strokeWidth="2" opacity="0.3" markerEnd={`url(#dt-s2-dark-${uid})`} />

              {/* Bottom caption */}
              <text x="615" y="346" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
                Nhánh trái (<tspan fontWeight="700">3 Yes, 1 No</tspan>) chưa thuần khiết (<tspan fontWeight="700" fill={ACCENT_RED}>Impure</tspan>),
              </text>
              <text x="615" y="374" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
                ta thử chia tiếp theo <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Bắp rang</tspan> hay <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi</tspan>.
              </text>
            </>
          )}
        </svg>
      </div>
    );
  }

  if (stage === 'example-final-root-soda') {
    const candidates = [
      { name: 'Thích Bắp rang?', gini: '0.405', best: false },
      { name: 'Thích Soda?', gini: '0.214', best: true },
      { name: 'Tuổi < 15?', gini: '0.343', best: false },
    ];

    return (
      <div className="my-8 flex flex-col items-center justify-center gap-6 text-center">
        <p className="text-base text-[#172A43] leading-relaxed">
          Nhắc lại <strong className="text-[#205089]">Gini Impurity</strong> của cả 3 ứng viên cho <strong className="text-[#205089]">Root Node</strong>:
        </p>
        <div className="grid w-full max-w-2xl grid-cols-1 sm:grid-cols-3 gap-3">
          {candidates.map((c) => (
            <div
              key={c.name}
              className={`flex flex-col items-center justify-center gap-2 rounded-xl border px-4 py-4 ${
                c.best
                  ? 'border-[#2E8A5A] bg-[#ECFDF5] shadow-sm'
                  : 'border-[#CBD5E1] bg-[#F8FAFC]'
              }`}
            >
              <span
                className={`rounded-lg px-3 py-1.5 text-sm font-bold text-white ${
                  c.best ? 'bg-[#205089]' : 'bg-[#64748B]'
                }`}
              >
                {c.name}
              </span>
              <span className="text-sm font-semibold text-[#172A43]">
                Gini = <strong className={c.best ? 'text-[#2E8A5A] text-base' : ''}>{c.gini}</strong>
              </span>
              {c.best && (
                <span className="rounded-full bg-[#2E8A5A] px-2.5 py-0.5 text-xs font-semibold text-white">
                  Thấp nhất → Root Node
                </span>
              )}
            </div>
          ))}
        </div>
        <p className="max-w-xl text-sm text-[#475569] leading-relaxed">
          Vì <strong className="text-[#205089]">Thích Soda</strong> có Gini Impurity thấp nhất (<strong className="text-[#2E8A5A]">0.214</strong>), ta chọn <strong className="text-[#205089]">Thích Soda</strong> làm <strong className="text-[#172A43]">Root Node</strong> cuối cùng cho cả bảng dữ liệu.
        </p>
      </div>
    );
  }

  if (stage === 'example-impurity-intuition') {
    const cases = [
      {
        bits: '00000  /  11111',
        badge: 'Thuần khiết',
        accent: 'border-[#2E8A5A] bg-[#ECFDF5] text-[#14532D]',
        pill: 'bg-[#2E8A5A] text-white',
      },
      {
        bits: '01000',
        badge: 'Ít hỗn loạn',
        accent: 'border-[#B8C8DA] bg-[#EFF3F8] text-[#172A43]',
        pill: 'bg-[#205089] text-white',
      },
      {
        bits: '010101',
        badge: 'Hỗn loạn cao',
        accent: 'border-[#FCA5A5] bg-[#FEF2F2] text-[#7F1D1D]',
        pill: 'bg-[#DC2626] text-white',
      },
    ];

    return (
      <div className="my-8 flex flex-col items-center justify-center gap-5 text-center">
        <p className="text-base text-[#172A43] leading-relaxed">
          Có thể hiểu đơn giản <strong className="text-[#205089]">Entropy</strong> hay <strong className="text-[#205089]">Gini</strong> là thước đo <strong className="text-[#205089]">độ hỗn loạn</strong> của dữ liệu:
        </p>
        <div className="grid w-full max-w-md gap-3">
          {cases.map((item) => (
            <div
              key={item.bits}
              className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 ${item.accent}`}
            >
              <code className="rounded-md bg-white/90 px-2.5 py-1 font-mono text-base font-bold tracking-wider text-[#172A43] border border-[#CBD5E1]">
                {item.bits}
              </code>
              <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${item.pill}`}>
                {item.badge}
              </span>
            </div>
          ))}
        </div>
        <p className="max-w-xl text-sm text-[#475569] leading-relaxed">
          Như vậy, <strong className="text-[#172A43]">Entropy</strong> hay <strong className="text-[#172A43]">Gini càng cao thì càng hỗn loạn</strong> — ví dụ chuỗi <code className="font-semibold text-[#172A43]">01000</code> sẽ có Entropy và Gini thấp hơn <code className="font-semibold text-[#172A43]">010101</code>.
        </p>
      </div>
    );
  }

  if (
    stage === 'example-compare-popcorn-soda' ||
    stage === 'example-impure-leaves' ||
    stage === 'example-pure-leaf' ||
    stage === 'example-impure-vs-pure' ||
    stage === 'example-intuition-soda-better' ||
    stage === 'example-gini-popcorn-leaves' ||
    stage === 'example-gini-formula' ||
    stage === 'example-gini-left-yes' ||
    stage === 'example-gini-left-no' ||
    stage === 'example-gini-right-leaf' ||
    stage === 'example-gini-total-intro' ||
    stage === 'example-gini-total-left-weight' ||
    stage === 'example-gini-total-left-num' ||
    stage === 'example-gini-total-left-den' ||
    stage === 'example-gini-total-left-mul' ||
    stage === 'example-gini-total-popcorn-final' ||
    stage === 'example-gini-popcorn-summary' ||
    stage === 'example-gini-soda-summary' ||
    stage === 'example-gini-soda-better-need-age' ||
    stage === 'example-entropy-popcorn-left' ||
    stage === 'example-entropy-popcorn-right' ||
    stage === 'example-ig-popcorn-total' ||
    stage === 'example-ig-soda-total'
  ) {
    const isCompare = stage === 'example-compare-popcorn-soda';
    const isImpure = stage === 'example-impure-leaves';
    const isPure = stage === 'example-pure-leaf';
    const isTerms = stage === 'example-impure-vs-pure';
    const isIntuition = stage === 'example-intuition-soda-better';
    const isGiniLeaves = stage === 'example-gini-popcorn-leaves';
    const isGiniFormula = stage === 'example-gini-formula';
    const isGiniYes = stage === 'example-gini-left-yes';
    const isGiniNo = stage === 'example-gini-left-no';
    const isGiniRight = stage === 'example-gini-right-leaf';
    const isGiniTotalIntro = stage === 'example-gini-total-intro';
    const isGiniTotalLeftWeight = stage === 'example-gini-total-left-weight';
    const isGiniTotalLeftNum = stage === 'example-gini-total-left-num';
    const isGiniTotalLeftDen = stage === 'example-gini-total-left-den';
    const isGiniTotalLeftMul = stage === 'example-gini-total-left-mul';
    const isGiniTotalPopcornFinal = stage === 'example-gini-total-popcorn-final';
    const isGiniPopcornSummary = stage === 'example-gini-popcorn-summary';
    const isGiniSodaSummary = stage === 'example-gini-soda-summary';
    const isGiniSodaBetterNeedAge = stage === 'example-gini-soda-better-need-age';
    const isEntropyPopLeft = stage === 'example-entropy-popcorn-left';
    const isEntropyPopRight = stage === 'example-entropy-popcorn-right';
    const isIgPopTotal = stage === 'example-ig-popcorn-total';
    const isIgSodaTotal = stage === 'example-ig-soda-total';
    const isGiniStage =
      isGiniLeaves ||
      isGiniFormula ||
      isGiniYes ||
      isGiniNo ||
      isGiniRight ||
      isGiniTotalIntro ||
      isGiniTotalLeftWeight ||
      isGiniTotalLeftNum ||
      isGiniTotalLeftDen ||
      isGiniTotalLeftMul ||
      isGiniTotalPopcornFinal ||
      isGiniPopcornSummary ||
      isEntropyPopLeft ||
      isEntropyPopRight ||
      isIgPopTotal ||
      isIgSodaTotal;
    const leafFill = '#2E8A5A';

    const renderMiniTree = (
      offsetY: number,
      rootLabel: string,
      leftCounts: [string, string],
      rightCounts: [string, string],
      opts?: {
        rootOpacity?: number;
        leftOpacity?: number;
        rightOpacity?: number;
        leftRing?: string;
        rightRing?: string;
        leftSubLabel?: string;
        rightSubLabel?: string;
        leftSubOpacity?: number;
        rightSubOpacity?: number;
      },
    ) => {
      const rootOpacity = opts?.rootOpacity ?? 1;
      const leftOpacity = opts?.leftOpacity ?? 1;
      const rightOpacity = opts?.rightOpacity ?? 1;

    return (
        <g transform={`translate(0, ${offsetY})`}>
          <g opacity={leftOpacity}>
            <line x1="696" y1="48" x2="624" y2="92" stroke={DARK_INK} strokeWidth="2.3" markerEnd={`url(#dt-cmp2-dark-${uid})`} />
            <text x="644" y="68" textAnchor="middle" fontSize="13" fontWeight="600" fill={NAVY_INK}>True</text>
          </g>
          <g opacity={rightOpacity}>
            <line x1="724" y1="48" x2="796" y2="92" stroke={DARK_INK} strokeWidth="2.3" markerEnd={`url(#dt-cmp2-dark-${uid})`} />
            <text x="776" y="68" textAnchor="middle" fontSize="13" fontWeight="600" fill={NAVY_INK}>False</text>
          </g>

          <g opacity={rootOpacity}>
            <rect x="634" y="6" width="152" height="42" rx="10" fill={DEEP_BLUE} />
            <text x="710" y="32" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">{rootLabel}</text>
          </g>

          {/* Left leaf */}
          <g opacity={leftOpacity}>
            <rect x="536" y="96" width="144" height="76" rx="10" fill={leafFill} />
            <text x="608" y="116" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
            <line x1="544" y1="124" x2="672" y2="124" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
            <line x1="608" y1="124" x2="608" y2="166" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
            <text x="572" y="142" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">Yes</text>
            <text x="572" y="162" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">{leftCounts[0]}</text>
            <text x="644" y="142" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">No</text>
            <text x="644" y="162" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">{leftCounts[1]}</text>
            {opts?.leftRing && (
              <rect x="532" y="92" width="152" height="84" rx="13" fill="none" stroke={opts.leftRing} strokeWidth="3" />
            )}
          </g>

          {/* Right leaf */}
          <g opacity={rightOpacity}>
            <rect x="740" y="96" width="144" height="76" rx="10" fill={leafFill} />
            <text x="812" y="116" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
            <line x1="748" y1="124" x2="876" y2="124" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
            <line x1="812" y1="124" x2="812" y2="166" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
            <text x="776" y="142" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">Yes</text>
            <text x="776" y="162" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">{rightCounts[0]}</text>
            <text x="848" y="142" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">No</text>
            <text x="848" y="162" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">{rightCounts[1]}</text>
            {opts?.rightRing && (
              <rect x="736" y="92" width="152" height="84" rx="13" fill="none" stroke={opts.rightRing} strokeWidth="3" />
            )}
          </g>

          {opts?.leftSubLabel && (
            <text
              x="608"
              y="196"
              textAnchor="middle"
              fontSize="14"
              fontWeight="600"
              fill="#64748B"
              opacity={opts.leftSubOpacity ?? leftOpacity}
            >
              {opts.leftSubLabel}
            </text>
          )}
          {opts?.rightSubLabel && (
            <text
              x="812"
              y="196"
              textAnchor="middle"
              fontSize="14"
              fontWeight="600"
              fill="#64748B"
              opacity={opts.rightSubOpacity ?? rightOpacity}
            >
              {opts.rightSubLabel}
            </text>
          )}
        </g>
      );
    };

      if (isGiniStage) {
      return (
        <div className="my-5 w-full flex items-center justify-center">
          <svg
            viewBox="0 0 920 265"
            className="w-full max-w-4xl h-auto"
            role="img"
            aria-label="Tính Gini Impurity cho cây Thích Bắp rang bắt đầu từ từng nút lá"
          >
            <defs>
              <marker
                id={`dt-cmp2-dark-${uid}`}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill={DARK_INK} />
              </marker>
              <marker
                id={`dt-cmp2-red-${uid}`}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill={ACCENT_RED} />
              </marker>
            </defs>

            {isGiniLeaves && (
              <>
                <text x="215" y="138" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  Để tính <tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan> cho <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Bắp rang</tspan>,
                </text>
                <text x="215" y="166" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  ta bắt đầu tính <tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan>
                </text>
                <text x="215" y="194" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  cho từng <tspan fontWeight="700" fill={leafFill}>Nút lá (Leaf)</tspan> riêng lẻ.
                </text>
                <path
                  d="M 382 170 L 526 154"
                  fill="none"
                  stroke={ACCENT_RED}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  markerEnd={`url(#dt-cmp2-red-${uid})`}
                />
                <path
                  d="M 382 178 Q 600 232 792 200"
                  fill="none"
                  stroke={ACCENT_RED}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  markerEnd={`url(#dt-cmp2-red-${uid})`}
                />
              </>
            )}

            {isGiniFormula && (
              <>
                <text x="225" y="138" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  Chỉ số <tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan> cho
                </text>
                <text x="225" y="166" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  <tspan fontWeight="700" fill={leafFill}>Nút lá bên trái</tspan> được tính bằng:
                </text>
                <path
                  d="M 366 154 Q 450 166 524 154"
                  fill="none"
                  stroke={ACCENT_RED}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  markerEnd={`url(#dt-cmp2-red-${uid})`}
                />
              </>
            )}

            {isGiniYes && (
              <>
                <text x="225" y="124" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  Xác suất <tspan fontWeight="700" fill={leafFill}>Yes</tspan> bằng số mẫu <tspan fontWeight="700">Yes (1)</tspan>
                </text>
                <text x="225" y="152" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  chia cho tổng số mẫu trong nút lá là <tspan fontWeight="700" fill={DEEP_BLUE}>4 (1 + 3)</tspan>:
                </text>
              </>
            )}

            {isGiniNo && (
              <>
                <text x="225" y="124" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  Cuối cùng, ta trừ đi bình phương xác suất
                </text>
                <text x="225" y="152" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  mẫu <tspan fontWeight="700" fill={DEEP_BLUE}>No (3 / 4)</tspan> trong nút lá này:
                </text>
              </>
            )}

            {isGiniRight && (
              <>
                <text x="225" y="124" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  Tính tương tự cho <tspan fontWeight="700" fill={leafFill}>Nút lá bên phải</tspan>
                </text>
                <text x="225" y="152" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  (những người <tspan fontWeight="700" fill={DEEP_BLUE}>không thích Bắp rang</tspan>):
                </text>
              </>
            )}

            {isGiniTotalIntro && (
              <>
                <text x="225" y="114" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  Để tính <tspan fontWeight="700" fill={DEEP_BLUE}>Total Gini Impurity</tspan> cho
                </text>
                <text x="225" y="142" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Bắp rang</tspan>, ta tổng hợp Gini Impurity
                </text>
                <text x="225" y="170" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  của cả hai <tspan fontWeight="700" fill={leafFill}>Nút lá</tspan> theo số mẫu mỗi nhánh:
                </text>
              </>
            )}

            {isGiniTotalLeftWeight && (
              <>
                <text x="215" y="102" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  Ta bắt đầu bằng cách tính
                </text>
                <text x="215" y="130" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  <tspan fontWeight="700" fill={DEEP_BLUE}>trọng số (weight)</tspan> cho
                </text>
                <text x="215" y="158" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  <tspan fontWeight="700" fill={leafFill}>Nút lá bên trái</tspan>.
                </text>
                <path
                  d="M 285 162 C 335 215, 425 148, 524 148"
                  fill="none"
                  stroke={DARK_INK}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  markerEnd={`url(#dt-cmp2-dark-${uid})`}
                />
              </>
            )}

            {isGiniTotalLeftNum && (
              <>
                <text x="215" y="102" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  Trọng số của <tspan fontWeight="700" fill={leafFill}>Nút lá bên trái</tspan> có tử số
                </text>
                <text x="215" y="130" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  là tổng số người trong nút lá đó, <tspan fontWeight="700" fill={DEEP_BLUE}>4</tspan>...
                </text>
              </>
            )}

            {isGiniTotalLeftDen && (
              <>
                <text x="215" y="102" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  ...chia cho tổng số người trong cả hai
                </text>
                <text x="215" y="130" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  <tspan fontWeight="700" fill={leafFill}>Nút lá</tspan>, <tspan fontWeight="700" fill={DEEP_BLUE}>7 (4 + 3)</tspan>.
                </text>
              </>
            )}

            {isGiniTotalLeftMul && (
              <>
                <text x="215" y="102" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  Sau đó ta nhân trọng số đó với
                </text>
                <text x="215" y="130" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  <tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan> tương ứng của nó, <tspan fontWeight="700" fill={DEEP_BLUE}>0.375</tspan>.
                </text>
              </>
            )}

            {isGiniTotalPopcornFinal && (
              <>
                <text x="225" y="102" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  Tính tương tự cho <tspan fontWeight="700" fill={leafFill}>Nút lá bên phải</tspan> (<tspan fontWeight="700" fill={DEEP_BLUE}>3 / 7 × 0.444</tspan>)
                </text>
                <text x="225" y="130" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  rồi cộng hai nhánh lại để được <tspan fontWeight="700" fill={DEEP_BLUE}>Total Gini Impurity</tspan>:
                </text>
              </>
            )}

            {isGiniPopcornSummary && (
              <>
                <text x="215" y="132" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  Vậy <tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan> của
                </text>
                <text x="215" y="160" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Bắp rang</tspan> là <tspan fontWeight="700">0.405</tspan>.
                </text>
                <path
                  d="M 325 148 L 520 144"
                  fill="none"
                  stroke={DARK_INK}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  markerEnd={`url(#dt-cmp2-dark-${uid})`}
                />
              </>
            )}

            {isEntropyPopLeft && (
              <>
                <text x="225" y="124" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  Tương tự Gini, ta tính <tspan fontWeight="700" fill={DEEP_BLUE}>Entropy</tspan> cho
                </text>
                <text x="225" y="152" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  <tspan fontWeight="700" fill={leafFill}>Nút lá bên trái</tspan> (<tspan fontWeight="700">1 Yes, 3 No</tspan>):
                </text>
              </>
            )}

            {isEntropyPopRight && (
              <>
                <text x="225" y="124" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  Tính tương tự <tspan fontWeight="700" fill={DEEP_BLUE}>Entropy</tspan> cho
                </text>
                <text x="225" y="152" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  <tspan fontWeight="700" fill={leafFill}>Nút lá bên phải</tspan> (<tspan fontWeight="700">2 Yes, 1 No</tspan>):
                </text>
              </>
            )}

            {isIgPopTotal && (
              <>
                <text x="225" y="114" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  Tính <tspan fontWeight="700" fill={DEEP_BLUE}>Conditional Entropy</tspan> và
                </text>
                <text x="225" y="142" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  <tspan fontWeight="700" fill={DEEP_BLUE}>Information Gain</tspan> cho <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Bắp rang</tspan>:
                </text>
                <text x="225" y="170" textAnchor="middle" fontSize="16" fill={NAVY_INK}>
                  (với H(S) gốc = 0.985 bit)
                </text>
              </>
            )}

            {isIgSodaTotal && (
              <>
                <text x="225" y="114" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  Tính tương tự <tspan fontWeight="700" fill={DEEP_BLUE}>Information Gain</tspan>
                </text>
                <text x="225" y="142" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                  cho cây <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Soda</tspan>:
                </text>
                <text x="225" y="170" textAnchor="middle" fontSize="16" fill={leafFill} fontWeight="700">
                  Nhánh phải thuần khiết nên H = 0!
                </text>
              </>
            )}

            {renderMiniTree(
              14,
              isIgSodaTotal ? 'Thích Soda?' : 'Thích Bắp rang?',
              isIgSodaTotal ? ['3', '1'] : ['1', '3'],
              isIgSodaTotal ? ['0', '3'] : ['2', '1'],
              isGiniLeaves || isGiniPopcornSummary
                ? undefined
                : isGiniRight || isEntropyPopRight
                  ? {
                      leftOpacity: 0.25,
                    }
                  : isIgPopTotal
                    ? {
                        leftSubLabel: 'H = 0.811',
                        rightSubLabel: 'H = 0.918',
                      }
                    : isIgSodaTotal
                      ? {
                          leftSubLabel: 'H = 0.811',
                          rightSubLabel: 'H = 0',
                        }
                      : isGiniTotalIntro
                    ? {
                        leftSubLabel: 'Gini = 0.375',
                        rightSubLabel: 'Gini = 0.444',
                      }
                    : isGiniTotalLeftWeight || isGiniTotalLeftNum
                      ? {
                          rightOpacity: 0.25,
                          leftSubLabel: 'Gini Impurity = 0.375',
                          rightSubLabel: '0.444',
                          leftSubOpacity: 0.55,
                          rightSubOpacity: 0.4,
                        }
                      : isGiniTotalLeftDen
                        ? {
                            leftSubLabel: 'Gini Impurity = 0.375',
                            rightSubLabel: '0.444',
                            leftSubOpacity: 0.55,
                            rightSubOpacity: 0.55,
                          }
                        : isGiniTotalLeftMul
                          ? {
                              leftSubLabel: 'Gini Impurity = 0.375',
                              rightSubLabel: '0.444',
                              leftSubOpacity: 1,
                              rightSubOpacity: 0.4,
                            }
                          : isGiniTotalPopcornFinal
                            ? {
                                leftSubLabel: 'Gini Impurity = 0.375',
                                rightSubLabel: '0.444',
                                leftSubOpacity: 0.55,
                                rightSubOpacity: 1,
                              }
                            : {
                                rightOpacity: 0.25,
                              },
            )}
          </svg>
        </div>
      );
    }

    return (
      <div className="my-6 w-full flex items-center justify-center">
        <svg
          viewBox="0 0 920 455"
          className="w-full max-w-4xl h-auto"
          role="img"
          aria-label={
            isCompare
              ? 'So sánh hai cây 2 nút lá: Thích Bắp rang và Thích Soda'
              : isImpure
                ? 'Ba nút lá chứa lẫn người Thích Kem và Không thích Kem'
                : isPure
                  ? 'Một nút lá thuần nhất chỉ chứa người Không thích Kem'
                  : isIntuition
                    ? 'Trực giác cho thấy cây Thích Soda chia tốt hơn nhờ tạo được một nút lá thuần khiết'
                    : 'Thuật ngữ Impure (không thuần khiết) và Pure (thuần khiết) cho nút lá'
          }
        >
          <defs>
            <marker
              id={`dt-cmp2-dark-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={DARK_INK} />
            </marker>
            <marker
              id={`dt-cmp2-red-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={ACCENT_RED} />
            </marker>
            <marker
              id={`dt-cmp2-green-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={leafFill} />
            </marker>
          </defs>

          {isCompare && (
            <>
              <text x="210" y="164" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Nhìn vào hai cây nhỏ này,
              </text>
              <text x="210" y="192" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                không cây nào phân loại hoàn hảo
              </text>
              <text x="210" y="220" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                100% ai <tspan fontWeight="700" fill={leafFill}>Thích Kem</tspan> và ai
              </text>
              <text x="210" y="248" textAnchor="middle" fontSize="18" fontWeight="700" fill={DEEP_BLUE}>
                Không thích Kem.
              </text>
              <path
                d="M 382 192 Q 465 180 520 124"
                fill="none"
                stroke={ACCENT_RED}
                strokeWidth="2.8"
                strokeLinecap="round"
                markerEnd={`url(#dt-cmp2-red-${uid})`}
              />
              <path
                d="M 382 192 Q 465 215 520 326"
                fill="none"
                stroke={ACCENT_RED}
                strokeWidth="2.8"
                strokeLinecap="round"
                markerEnd={`url(#dt-cmp2-red-${uid})`}
              />
            </>
          )}

          {isImpure && (
            <>
              <text x="200" y="162" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Cụ thể, ba <tspan fontWeight="700" fill={DEEP_BLUE}>Nút lá (Leaves)</tspan> này
              </text>
              <text x="200" y="190" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                đều chứa lẫn cả người
              </text>
              <text x="200" y="218" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                <tspan fontWeight="700" fill={leafFill}>Thích Kem</tspan> và{' '}
                <tspan fontWeight="700" fill={DEEP_BLUE}>Không thích Kem</tspan>.
              </text>
              <path
                d="M 358 205 Q 468 205 566 190"
                fill="none"
                stroke={ACCENT_RED}
                strokeWidth="2.6"
                strokeLinecap="round"
                markerEnd={`url(#dt-cmp2-red-${uid})`}
              />
              <path
                d="M 358 205 Q 600 226 766 190"
                fill="none"
                stroke={ACCENT_RED}
                strokeWidth="2.6"
                strokeLinecap="round"
                markerEnd={`url(#dt-cmp2-red-${uid})`}
              />
              <path
                d="M 358 205 Q 465 256 546 318"
                fill="none"
                stroke={ACCENT_RED}
                strokeWidth="2.6"
                strokeLinecap="round"
                markerEnd={`url(#dt-cmp2-red-${uid})`}
              />
            </>
          )}

          {isPure && (
            <>
              <text x="210" y="176" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Ngược lại, <tspan fontWeight="700" fill={leafFill}>Nút lá (Leaf)</tspan> này
              </text>
              <text x="210" y="204" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                chỉ toàn những người
              </text>
              <text x="210" y="232" textAnchor="middle" fontSize="18" fontWeight="700" fill={DEEP_BLUE}>
                Không thích Kem (0 Yes, 3 No).
              </text>
              <path
                d="M 210 250 C 280 445, 620 455, 808 416"
                fill="none"
                stroke={ACCENT_RED}
                strokeWidth="2.8"
                strokeLinecap="round"
                markerEnd={`url(#dt-cmp2-red-${uid})`}
              />
            </>
          )}

          {isTerms && (
            <>
              <text x="200" y="136" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Nút lá còn lẫn nhiều nhãn gọi là
              </text>
              <text x="200" y="164" textAnchor="middle" fontSize="18" fontWeight="700" fill={ACCENT_RED}>
                Không thuần khiết (Impure).
              </text>

              <text x="200" y="246" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Nút lá chỉ chứa 1 nhãn duy nhất gọi là
              </text>
              <text x="200" y="274" textAnchor="middle" fontSize="18" fontWeight="700" fill={leafFill}>
                Thuần khiết (Pure).
              </text>

              {/* Red arrows to 3 impure leaves */}
              <path
                d="M 356 154 Q 445 154 528 148"
                fill="none"
                stroke={ACCENT_RED}
                strokeWidth="2.4"
                strokeLinecap="round"
                markerEnd={`url(#dt-cmp2-red-${uid})`}
              />
              <path
                d="M 356 154 Q 565 215 765 190"
                fill="none"
                stroke={ACCENT_RED}
                strokeWidth="2.4"
                strokeLinecap="round"
                markerEnd={`url(#dt-cmp2-red-${uid})`}
              />
              <path
                d="M 356 154 Q 465 242 548 320"
                fill="none"
                stroke={ACCENT_RED}
                strokeWidth="2.4"
                strokeLinecap="round"
                markerEnd={`url(#dt-cmp2-red-${uid})`}
              />

              {/* Green arrow to the pure leaf (cleanly underneath bottom-left leaf) */}
              <path
                d="M 200 290 C 260 448, 620 455, 810 416"
                fill="none"
                stroke={leafFill}
                strokeWidth="2.8"
                strokeLinecap="round"
                markerEnd={`url(#dt-cmp2-green-${uid})`}
              />
            </>
          )}

          {isIntuition && (
            <>
              <text x="205" y="138" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Tuy nhiên, ta ngờ ngợ rằng cây
              </text>
              <text x="205" y="166" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Soda</tspan> chia tốt hơn vì tạo được
              </text>
              <text x="205" y="194" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                một nhánh <tspan fontWeight="700" fill={leafFill}>Thuần khiết (Pure)</tspan>.
              </text>
              <text x="205" y="236" textAnchor="middle" fontSize="17" fill={NAVY_INK}>
                Nhưng làm sao đo chính xác cây nào tốt hơn
              </text>
              <text x="205" y="262" textAnchor="middle" fontSize="17" fill={NAVY_INK}>
                thay vì chỉ nhìn bằng mắt?
              </text>
              <path
                d="M 205 282 C 260 448, 620 455, 810 416"
                fill="none"
                stroke={leafFill}
                strokeWidth="2.8"
                strokeLinecap="round"
                markerEnd={`url(#dt-cmp2-green-${uid})`}
              />
            </>
          )}

          {isGiniSodaSummary && (
            <>
              <text x="225" y="104" textAnchor="middle" fontSize="17.5" fill={DARK_INK} opacity="0.35">
                Gini Impurity của Thích Bắp rang = 0.405
              </text>
              <text x="215" y="302" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Tính tương tự, <tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan>
              </text>
              <text x="215" y="330" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                của <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Soda</tspan> là <tspan fontWeight="700">0.214</tspan>.
              </text>
              <path
                d="M 332 314 L 620 272"
                fill="none"
                stroke={DARK_INK}
                strokeWidth="2.4"
                strokeLinecap="round"
                markerEnd={`url(#dt-cmp2-dark-${uid})`}
              />
            </>
          )}

          {isGiniSodaBetterNeedAge && (
            <>
              <text x="220" y="96" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Dựa trên hai con số này (<tspan fontWeight="700" fill={leafFill}>0.214</tspan> &lt; <tspan fontWeight="700">0.405</tspan>),
              </text>
              <text x="220" y="124" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                dùng <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Soda</tspan> làm <tspan fontWeight="700">Root Node</tspan>
              </text>
              <text x="220" y="152" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                sẽ tốt hơn dùng <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Bắp rang</tspan>.
              </text>
              <text x="220" y="274" textAnchor="middle" fontSize="17.5" fill={NAVY_INK}>
                Tuy nhiên, ta vẫn cần tính <tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan>
              </text>
              <text x="220" y="302" textAnchor="middle" fontSize="17.5" fill={NAVY_INK}>
                cho cả cột thứ 3 là <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi</tspan>.
              </text>
              <text x="710" y="208" textAnchor="middle" fontSize="14.5" fontWeight="600" fill="#64748B" opacity="0.5">
                Gini = 0.405
              </text>
              <text x="710" y="428" textAnchor="middle" fontSize="14.5" fontWeight="700" fill={leafFill}>
                Gini = 0.214
              </text>
              <path
                d="M 355 138 Q 470 210 618 262"
                fill="none"
                stroke={leafFill}
                strokeWidth="2.5"
                strokeLinecap="round"
                markerEnd={`url(#dt-cmp2-green-${uid})`}
              />
            </>
          )}

          {/* Top tree: Thích Bắp rang? */}
          {renderMiniTree(
            12,
            'Thích Bắp rang?',
            ['1', '3'],
            ['2', '1'],
            isPure
              ? { rootOpacity: 0.22, leftOpacity: 0.22, rightOpacity: 0.22 }
              : isIntuition || isGiniSodaSummary || isGiniSodaBetterNeedAge
                ? { rootOpacity: 0.3, leftOpacity: 0.3, rightOpacity: 0.3 }
                : undefined,
          )}

          {/* Bottom tree: Thích Soda? */}
          {renderMiniTree(
            232,
            'Thích Soda?',
            ['3', '1'],
            ['0', '3'],
            isImpure
              ? { rightOpacity: 0.22 }
              : isPure || isIntuition
                ? { leftOpacity: 0.35 }
                : undefined,
          )}
        </svg>
      </div>
    );
  }


  if (
    stage === 'example-goal' ||
    stage === 'example-root-choice' ||
    stage === 'example-eval-popcorn' ||
    stage === 'example-popcorn-yes' ||
    stage === 'example-popcorn-no' ||
    stage === 'example-eval-soda' ||
    stage === 'example-soda-yes' ||
    stage === 'example-soda-no' ||
    stage === 'example-age-numeric-intro' ||
    stage === 'example-age-sort'
  ) {
    const isGoal = stage === 'example-goal';
    const isEvalPopcorn = stage === 'example-eval-popcorn';
    const isPopcornYes = stage === 'example-popcorn-yes';
    const isPopcornNo = stage === 'example-popcorn-no';
    const isPopcornCount = isPopcornYes || isPopcornNo;
    const isEvalSoda = stage === 'example-eval-soda';
    const isSodaYes = stage === 'example-soda-yes';
    const isSodaNo = stage === 'example-soda-no';
    const isSodaCount = isSodaYes || isSodaNo;
    const isAgeNumericIntro = stage === 'example-age-numeric-intro';
    const isAgeSort = stage === 'example-age-sort';
    const isAgeColOnly = isAgeNumericIntro || isAgeSort;
    const highlightPopcornTarget = isEvalPopcorn || isPopcornCount;
    const highlightSodaTarget = isEvalSoda || isSodaCount;
    const leafFill = '#2E8A5A';

    const colX = [16, 86, 156, 226];
    const colW = 70;
    const headerY = 62;
    const headerH = 54;
    const rowH = 42;
    const tableH = headerH + iceCreamRows.length * rowH;

    return (
      <div className="my-6 w-full flex items-center justify-center">
        <svg
          viewBox="0 0 920 432"
          className="w-full max-w-4xl h-auto"
          role="img"
          aria-label={
            isGoal
              ? 'Ví dụ bảng dữ liệu 7 dòng với mục tiêu dự đoán cột Thích Kem bằng Decision Tree'
              : isEvalPopcorn
                ? 'Kiểm tra mức độ dự đoán của đặc trưng đầu tiên Thích Bắp rang đối với cột Thích Kem'
                : isPopcornYes
                  ? 'Đếm số người Thích Bắp rang (Yes) có thích kem hay không: 1 Yes, 3 No'
                  : isPopcornNo
                    ? 'Đếm số người Không thích Bắp rang (No) có thích kem hay không: 2 Yes, 1 No'
                    : isEvalSoda
                      ? 'Kiểm tra mức độ dự đoán của đặc trưng thứ hai Thích Soda đối với cột Thích Kem'
                      : isSodaYes
                        ? 'Đếm số người Thích Soda (Yes) có thích kem hay không: 3 Yes, 1 No'
                        : isSodaNo
                          ? 'Đếm số người Không thích Soda (No) có thích kem hay không: 0 Yes, 3 No'
                          : 'Xây dựng Decision Tree từ đầu: chọn đặc trưng nào trong Thích Bắp rang, Thích Soda hoặc Tuổi làm Root Node'
          }
        >
          <defs>
            <marker
              id={`dt-ex-dark-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={DARK_INK} />
            </marker>
            <marker
              id={`dt-ex-red-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={ACCENT_RED} />
            </marker>
          </defs>

          {/* Left: 7-row Table */}
          <rect x={colX[0]} y={headerY} width={colW * 4} height={tableH} rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />

          {/* Column Headers */}
          {[
            { lines: ['Thích', 'Bắp rang'], isTarget: false },
            { lines: ['Thích', 'Soda'], isTarget: false },
            { lines: ['Tuổi'], isTarget: false },
            { lines: ['Thích', 'Kem'], isTarget: true },
          ].map((col, ci) => {
            const active = isGoal
              ? col.isTarget
              : isAgeColOnly
                ? ci === 2
                : highlightPopcornTarget
                  ? ci === 0 || col.isTarget
                  : highlightSodaTarget
                    ? ci === 1 || col.isTarget
                    : !col.isTarget;
            const fill = col.isTarget ? leafFill : DEEP_BLUE;
            return (
              <g key={ci} opacity={active ? 1 : 0.25}>
                <rect x={colX[ci]} y={headerY} width={colW} height={headerH} fill={fill} />
                {col.lines.length === 1 ? (
                  <text x={colX[ci] + colW / 2} y={headerY + 32} textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">
                    {col.lines[0]}
                  </text>
                ) : (
                  <>
                    <text x={colX[ci] + colW / 2} y={headerY + 23} textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">
                      {col.lines[0]}
                    </text>
                    <text x={colX[ci] + colW / 2} y={headerY + 41} textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">
                      {col.lines[1]}
                    </text>
                  </>
                )}
              </g>
            );
          })}

          {/* Table Rows */}
          {iceCreamRows.map((row, ri) => {
            const ry = headerY + headerH + ri * rowH;
            const bg = ri % 2 === 0 ? '#F8FAFC' : '#FFFFFF';
            return (
              <g key={ri}>
                <rect x={colX[0]} y={ry} width={colW * 4} height={rowH} fill={bg} />
                <line x1={colX[0]} y1={ry} x2={colX[0] + colW * 4} y2={ry} stroke="#E2E8F0" strokeWidth="1" />
                {row.map((val, ci) => {
                  const isTarget = ci === 3;
                  const colActive = isGoal
                    ? isTarget
                    : isAgeColOnly
                      ? ci === 2
                      : highlightPopcornTarget
                        ? ci === 0 || isTarget
                        : highlightSodaTarget
                          ? ci === 1 || isTarget
                          : !isTarget;
                  const rowMatches = isPopcornYes
                    ? row[0] === 'Yes'
                    : isPopcornNo
                      ? row[0] === 'No'
                      : isSodaYes
                        ? row[1] === 'Yes'
                        : isSodaNo
                          ? row[1] === 'No'
                          : true;
                  const active = colActive && rowMatches;
                  return (
                    <text
                      key={ci}
                      x={colX[ci] + colW / 2}
                      y={ry + 26}
                      textAnchor="middle"
                      fontSize="13.5"
                      fontWeight={isTarget ? '700' : '500'}
                      fill={DARK_INK}
                      opacity={active ? 1 : 0.25}
                    >
                      {val}
                    </text>
                  );
                })}
              </g>
            );
          })}

          {/* Column highlight outlines */}
          {isGoal ? (
            <rect x={colX[3]} y={headerY} width={colW} height={tableH} fill="none" stroke={ACCENT_RED} strokeWidth="3" />
          ) : isAgeColOnly ? (
            <rect x={colX[2]} y={headerY} width={colW} height={tableH} fill="none" stroke={ACCENT_RED} strokeWidth="3" />
          ) : highlightPopcornTarget ? (
            <>
              <rect x={colX[0]} y={headerY} width={colW} height={tableH} fill="none" stroke={ACCENT_RED} strokeWidth="3" />
              <rect x={colX[3]} y={headerY} width={colW} height={tableH} fill="none" stroke={ACCENT_RED} strokeWidth="3" />
            </>
          ) : highlightSodaTarget ? (
            <>
              <rect x={colX[1]} y={headerY} width={colW} height={tableH} fill="none" stroke={ACCENT_RED} strokeWidth="3" />
              <rect x={colX[3]} y={headerY} width={colW} height={tableH} fill="none" stroke={ACCENT_RED} strokeWidth="3" />
            </>
          ) : (
            <rect x={colX[0]} y={headerY} width={colW * 3} height={tableH} fill="none" stroke={ACCENT_RED} strokeWidth="3" />
          )}

          {/* Middle Annotation + Arrow */}
          {isGoal ? (
            <>
              <text x="455" y="90" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Mục tiêu là dự đoán xem
              </text>
              <text x="455" y="116" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                một người có <tspan fontWeight="700" fill={leafFill}>Thích Kem</tspan>
              </text>
              <text x="455" y="142" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                hay không.
              </text>
              <path
                d="M 380 160 Q 340 183 308 183"
                fill="none"
                stroke={DARK_INK}
                strokeWidth="2.4"
                markerEnd={`url(#dt-ex-dark-${uid})`}
              />
              <path
                d="M 465 160 Q 525 200 582 210"
                fill="none"
                stroke={DARK_INK}
                strokeWidth="2.4"
                markerEnd={`url(#dt-ex-dark-${uid})`}
              />
            </>
          ) : isEvalPopcorn ? (
            <>
              <text x="456" y="128" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Để quyết định, ta kiểm tra xem
              </text>
              <text x="456" y="156" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                cột đầu tiên <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Bắp rang</tspan>
              </text>
              <text x="456" y="184" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                dự đoán <tspan fontWeight="700" fill={leafFill}>Thích Kem</tspan> tốt đến đâu.
              </text>
              <path
                d="M 442 104 Q 265 -18 56 50"
                fill="none"
                stroke={DARK_INK}
                strokeWidth="2.6"
                strokeLinecap="round"
                markerEnd={`url(#dt-ex-dark-${uid})`}
              />
              <path
                d="M 442 104 Q 372 64 304 76"
                fill="none"
                stroke={DARK_INK}
                strokeWidth="2.6"
                strokeLinecap="round"
                markerEnd={`url(#dt-ex-dark-${uid})`}
              />
            </>
          ) : isPopcornYes ? (
            <>
              <text x="456" y="168" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Đếm 4 người <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Bắp rang</tspan>:
              </text>
              <text x="456" y="198" textAnchor="middle" fontSize="17.5" fill={NAVY_INK}>
                có <tspan fontWeight="700" fill={leafFill}>1 Yes</tspan> và <tspan fontWeight="700" fill={leafFill}>3 No</tspan> ở nhánh trái.
              </text>
              <path
                d="M 304 92 Q 490 42 668 106"
                fill="none"
                stroke={DARK_INK}
                strokeWidth="2.4"
                strokeLinecap="round"
                markerEnd={`url(#dt-ex-dark-${uid})`}
              />
            </>
          ) : isPopcornNo ? (
            <>
              <text x="456" y="168" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Đếm 3 người <tspan fontWeight="700" fill={DEEP_BLUE}>Không thích Bắp rang</tspan>:
              </text>
              <text x="456" y="198" textAnchor="middle" fontSize="17.5" fill={NAVY_INK}>
                có <tspan fontWeight="700" fill={leafFill}>2 Yes</tspan> và <tspan fontWeight="700" fill={leafFill}>1 No</tspan> ở nhánh phải.
              </text>
              <path
                d="M 304 92 Q 490 42 668 106"
                fill="none"
                stroke={DARK_INK}
                strokeWidth="2.4"
                strokeLinecap="round"
                markerEnd={`url(#dt-ex-dark-${uid})`}
              />
            </>
          ) : isEvalSoda ? (
            <>
              <text x="456" y="128" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Tiếp theo, ta kiểm tra xem
              </text>
              <text x="456" y="156" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                cột thứ hai <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Soda</tspan>
              </text>
              <text x="456" y="184" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                dự đoán <tspan fontWeight="700" fill={leafFill}>Thích Kem</tspan> tốt đến đâu.
              </text>
              <path
                d="M 442 104 Q 290 -8 122 50"
                fill="none"
                stroke={DARK_INK}
                strokeWidth="2.6"
                strokeLinecap="round"
                markerEnd={`url(#dt-ex-dark-${uid})`}
              />
              <path
                d="M 442 104 Q 372 64 304 76"
                fill="none"
                stroke={DARK_INK}
                strokeWidth="2.6"
                strokeLinecap="round"
                markerEnd={`url(#dt-ex-dark-${uid})`}
              />
            </>
          ) : isSodaYes ? (
            <>
              <text x="456" y="168" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Đếm 4 người <tspan fontWeight="700" fill={DEEP_BLUE}>Thích Soda</tspan>:
              </text>
              <text x="456" y="198" textAnchor="middle" fontSize="17.5" fill={NAVY_INK}>
                có <tspan fontWeight="700" fill={leafFill}>3 Yes</tspan> và <tspan fontWeight="700" fill={leafFill}>1 No</tspan> ở nhánh trái.
              </text>
              <path
                d="M 304 92 Q 490 42 668 106"
                fill="none"
                stroke={DARK_INK}
                strokeWidth="2.4"
                strokeLinecap="round"
                markerEnd={`url(#dt-ex-dark-${uid})`}
              />
            </>
          ) : isSodaNo ? (
            <>
              <text x="456" y="168" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Đếm 3 người <tspan fontWeight="700" fill={DEEP_BLUE}>Không thích Soda</tspan>:
              </text>
              <text x="456" y="198" textAnchor="middle" fontSize="17.5" fill={NAVY_INK}>
                có <tspan fontWeight="700" fill={leafFill}>0 Yes</tspan> và <tspan fontWeight="700" fill={leafFill}>3 No</tspan> (thuần nhất!).
              </text>
              <path
                d="M 304 92 Q 490 42 668 106"
                fill="none"
                stroke={DARK_INK}
                strokeWidth="2.4"
                strokeLinecap="round"
                markerEnd={`url(#dt-ex-dark-${uid})`}
              />
            </>
          ) : isAgeNumericIntro ? (
            <>
              <text x="468" y="88" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
                Tuy nhiên, vì cột <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi</tspan> chứa
              </text>
              <text x="468" y="114" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
                <tspan fontWeight="700">dữ liệu số (numeric)</tspan> chứ không chỉ
              </text>
              <text x="468" y="140" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
                là <tspan fontWeight="700">Yes/No</tspan>, nên cách tính <tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan>
              </text>
              <text x="468" y="166" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
                sẽ phức tạp hơn một chút.
              </text>
              <path
                d="M 380 178 Q 312 204 232 162"
                fill="none"
                stroke={ACCENT_RED}
                strokeWidth="2.6"
                strokeLinecap="round"
                markerEnd={`url(#dt-ex-red-${uid})`}
              />
            </>
          ) : isAgeSort ? (
            <>
              <text x="468" y="92" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
                Bước đầu tiên là <tspan fontWeight="700">sắp xếp</tspan>
              </text>
              <text x="468" y="118" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
                các dòng theo cột <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi</tspan>, từ
              </text>
              <text x="468" y="144" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
                giá trị nhỏ nhất đến lớn nhất.
              </text>
              <path
                d="M 342 122 L 234 134"
                fill="none"
                stroke={DARK_INK}
                strokeWidth="2.5"
                strokeLinecap="round"
                markerEnd={`url(#dt-ex-dark-${uid})`}
              />
              <path
                d="M 342 122 L 234 384"
                fill="none"
                stroke={DARK_INK}
                strokeWidth="2.5"
                strokeLinecap="round"
                markerEnd={`url(#dt-ex-dark-${uid})`}
              />
            </>
          ) : (
            <>
              <text x="442" y="96" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Ta nên chọn đặc trưng
              </text>
              <text x="442" y="122" textAnchor="middle" fontSize="18" fontWeight="700" fill={DEEP_BLUE}>
                Thích Bắp rang, Thích Soda
              </text>
              <text x="442" y="148" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                hay <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi</tspan> làm Root Node?
              </text>
              <path
                d="M 584 114 Q 632 70 674 78"
                fill="none"
                stroke={ACCENT_RED}
                strokeWidth="2.8"
                markerEnd={`url(#dt-ex-red-${uid})`}
              />
            </>
          )}

          {/* Right: Decision Tree */}
          {isGoal ? (
            <g>
              <line x1="742" y1="88" x2="672" y2="146" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-ex-dark-${uid})`} />
              <line x1="768" y1="88" x2="836" y2="146" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-ex-dark-${uid})`} />
              <text x="692" y="114" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>True</text>
              <text x="818" y="114" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>False</text>

              <line x1="654" y1="198" x2="604" y2="256" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-ex-dark-${uid})`} />
              <line x1="680" y1="198" x2="736" y2="256" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-ex-dark-${uid})`} />
              <text x="612" y="226" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>True</text>
              <text x="724" y="226" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>False</text>

              <rect x="692" y="38" width="126" height="48" rx="11" fill={DEEP_BLUE} />
              <text x="755" y="67" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">Thích Soda?</text>

              <rect x="598" y="148" width="136" height="48" rx="11" fill={ACTION_BLUE} />
              <text x="666" y="177" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">Tuổi &lt; 12.5?</text>

              <rect x="782" y="148" width="126" height="54" rx="11" fill={leafFill} />
              <text x="845" y="171" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">Không thích</text>
              <text x="845" y="190" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">Kem</text>

              <rect x="528" y="260" width="132" height="54" rx="11" fill={leafFill} />
              <text x="594" y="283" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">Không thích</text>
              <text x="594" y="302" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">Kem</text>

              <rect x="684" y="260" width="128" height="48" rx="11" fill={leafFill} />
              <text x="748" y="289" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Thích Kem</text>
            </g>
          ) : isEvalPopcorn || isEvalSoda ? (
            <g>
              <line x1="742" y1="138" x2="664" y2="210" stroke={DARK_INK} strokeWidth="2.5" markerEnd={`url(#dt-ex-dark-${uid})`} />
              <line x1="768" y1="138" x2="846" y2="210" stroke={DARK_INK} strokeWidth="2.5" markerEnd={`url(#dt-ex-dark-${uid})`} />
              <text x="686" y="172" textAnchor="middle" fontSize="14" fontWeight="600" fill={NAVY_INK}>True</text>
              <text x="824" y="172" textAnchor="middle" fontSize="14" fontWeight="600" fill={NAVY_INK}>False</text>

              <rect x="678" y="88" width="154" height="50" rx="11" fill={DEEP_BLUE} />
              <text x="755" y="118" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">
                {isEvalSoda ? 'Thích Soda?' : 'Thích Bắp rang?'}
              </text>

              <rect x="590" y="214" width="142" height="72" rx="11" fill={leafFill} opacity="0.3" />
              <rect x="778" y="214" width="142" height="72" rx="11" fill={leafFill} opacity="0.3" />
            </g>
          ) : isPopcornCount || isSodaCount ? (
            <g>
              <line x1="742" y1="138" x2="664" y2="210" stroke={DARK_INK} strokeWidth="2.5" markerEnd={`url(#dt-ex-dark-${uid})`} />
              <line x1="768" y1="138" x2="846" y2="210" stroke={DARK_INK} strokeWidth="2.5" markerEnd={`url(#dt-ex-dark-${uid})`} />
              <text x="686" y="172" textAnchor="middle" fontSize="14" fontWeight="600" fill={NAVY_INK}>True</text>
              <text x="824" y="172" textAnchor="middle" fontSize="14" fontWeight="600" fill={NAVY_INK}>False</text>

              <rect x="678" y="88" width="154" height="50" rx="11" fill={DEEP_BLUE} />
              <text x="755" y="118" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">
                {isSodaCount ? 'Thích Soda?' : 'Thích Bắp rang?'}
              </text>

              {/* Left leaf */}
              <g opacity={isPopcornYes || isSodaYes ? 1 : 0.72}>
                <rect x="590" y="214" width="142" height="84" rx="11" fill={leafFill} />
                <text x="661" y="236" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
                <line x1="598" y1="245" x2="724" y2="245" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
                <line x1="661" y1="245" x2="661" y2="292" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
                <text x="625" y="264" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#FFFFFF">Yes</text>
                <text x="625" y="286" textAnchor="middle" fontSize="16" fontWeight="700" fill="#FFFFFF">
                  {isSodaCount ? '3' : '1'}
                </text>
                <text x="696" y="264" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#FFFFFF">No</text>
                <text x="696" y="286" textAnchor="middle" fontSize="16" fontWeight="700" fill="#FFFFFF">
                  {isSodaCount ? '1' : '3'}
                </text>
              </g>

              {/* Right leaf */}
              {isPopcornNo || isSodaNo ? (
                <g>
                  <rect x="774" y="214" width="142" height="84" rx="11" fill={leafFill} />
                  <text x="845" y="236" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
                  <line x1="782" y1="245" x2="908" y2="245" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
                  <line x1="845" y1="245" x2="845" y2="292" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
                  <text x="809" y="264" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#FFFFFF">Yes</text>
                  <text x="809" y="286" textAnchor="middle" fontSize="16" fontWeight="700" fill="#FFFFFF">
                    {isSodaCount ? '0' : '2'}
                  </text>
                  <text x="880" y="264" textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#FFFFFF">No</text>
                  <text x="880" y="286" textAnchor="middle" fontSize="16" fontWeight="700" fill="#FFFFFF">
                    {isSodaCount ? '3' : '1'}
                  </text>
                </g>
              ) : (
                <rect x="774" y="214" width="142" height="84" rx="11" fill={leafFill} opacity="0.3" />
              )}
            </g>
          ) : (
            <g>
              <line x1="742" y1="88" x2="672" y2="146" stroke={DARK_INK} strokeWidth="2.2" opacity="0.35" markerEnd={`url(#dt-ex-dark-${uid})`} />
              <line x1="768" y1="88" x2="836" y2="146" stroke={DARK_INK} strokeWidth="2.2" opacity="0.35" markerEnd={`url(#dt-ex-dark-${uid})`} />
              <line x1="654" y1="198" x2="604" y2="256" stroke={DARK_INK} strokeWidth="2.2" opacity="0.35" markerEnd={`url(#dt-ex-dark-${uid})`} />
              <line x1="680" y1="198" x2="736" y2="256" stroke={DARK_INK} strokeWidth="2.2" opacity="0.35" markerEnd={`url(#dt-ex-dark-${uid})`} />

              <rect x="685" y="38" width="140" height="48" rx="11" fill={DEEP_BLUE} />
              <text x="755" y="68" textAnchor="middle" fontSize="18" fontWeight="700" fill="#FFFFFF">???</text>

              <rect x="606" y="148" width="120" height="48" rx="11" fill={ACTION_BLUE} opacity="0.28" />
              <rect x="784" y="148" width="120" height="48" rx="11" fill={leafFill} opacity="0.28" />
              <rect x="536" y="260" width="120" height="48" rx="11" fill={leafFill} opacity="0.28" />
              <rect x="688" y="260" width="120" height="48" rx="11" fill={leafFill} opacity="0.28" />
            </g>
          )}
        </svg>
      </div>
    );
  }

  if (
    stage === 'example-age-midpoints' ||
    stage === 'example-age-all-gini' ||
    stage === 'example-age-95-root' ||
    stage === 'example-age-95-left-leaf' ||
    stage === 'example-age-95-right-leaf' ||
    stage === 'example-age-95-left-gini' ||
    stage === 'example-age-95-left-gini-why' ||
    stage === 'example-age-95-right-and-total' ||
    stage === 'example-age-remaining-thresholds' ||
    stage === 'example-age-tie-15-44'
  ) {
    const isMidpoints = stage === 'example-age-midpoints';
    const isAllGini = stage === 'example-age-all-gini';
    const isRoot95 = stage === 'example-age-95-root';
    const isLeft95 = stage === 'example-age-95-left-leaf';
    const isRight95 = stage === 'example-age-95-right-leaf';
    const isLeftGini = stage === 'example-age-95-left-gini';
    const isLeftGiniWhy = stage === 'example-age-95-left-gini-why';
    const isRightAndTotal95 = stage === 'example-age-95-right-and-total';
    const isRemainingAgeThresholds = stage === 'example-age-remaining-thresholds';
    const isAgeTie1544 = stage === 'example-age-tie-15-44';
    const leafFill = '#2E8A5A';

    const midpoints = ['9.5', '15', '26.5', '36.5', '44', '66.5'];
    const allGinis = ['0.429', '0.343', '0.476', '0.476', '0.343', '0.429'];

    const colX0 = 92;
    const colW = 80;
    const headerY = 42;
    const headerH = 52;
    const rowH = 42;
    const tableH = headerH + iceCreamRows.length * rowH;

    const tableOpacity = isLeftGini || isLeftGiniWhy || isRightAndTotal95 ? 0.3 : 1;
    const targetColOpacity = isAllGini || isRemainingAgeThresholds ? 0.25 : 1;
    const activeMidIdx = isAllGini ? 5 : isMidpoints || isRoot95 || isLeft95 || isRight95 ? 0 : -1;
    const redRowRange: [number, number] | null =
      isMidpoints || isLeft95 ? [0, 1] : isRight95 ? [1, 7] : null;

    const renderAgeTree = (opts: {
      showLeft?: boolean;
      showRight?: boolean;
      leftOpacity?: number;
      rightOpacity?: number;
      leftGiniLabel?: string;
      rightGiniLabel?: string;
    }) => {
      const leftOp = opts.leftOpacity ?? 1;
      const rightOp = opts.rightOpacity ?? 1;
      return (
        <g>
          {opts.showLeft && (
            <g opacity={leftOp}>
              <line x1="696" y1="72" x2="624" y2="122" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-age-dark-${uid})`} />
              <text x="644" y="96" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>True</text>
              <rect x="536" y="126" width="144" height="76" rx="10" fill={leafFill} />
              <text x="608" y="146" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
              <line x1="544" y1="154" x2="672" y2="154" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <line x1="608" y1="154" x2="608" y2="196" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <text x="572" y="172" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">Yes</text>
              <text x="572" y="192" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">0</text>
              <text x="644" y="172" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">No</text>
              <text x="644" y="192" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">1</text>
              {opts.leftGiniLabel && (
                <text x="608" y="226" textAnchor="middle" fontSize="16.5" fontWeight="700" fill={DARK_INK}>
                  {opts.leftGiniLabel}
                </text>
              )}
            </g>
          )}
          {opts.showRight && (
            <g opacity={rightOp}>
              <line x1="724" y1="72" x2="796" y2="122" stroke={DARK_INK} strokeWidth="2.4" markerEnd={`url(#dt-age-dark-${uid})`} />
              <text x="776" y="96" textAnchor="middle" fontSize="13.5" fontWeight="600" fill={NAVY_INK}>False</text>
              <rect x="740" y="126" width="144" height="76" rx="10" fill={leafFill} />
              <text x="812" y="146" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Thích Kem?</text>
              <line x1="748" y1="154" x2="876" y2="154" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <line x1="812" y1="154" x2="812" y2="196" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
              <text x="776" y="172" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">Yes</text>
              <text x="776" y="192" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">3</text>
              <text x="848" y="172" textAnchor="middle" fontSize="13" fontWeight="600" fill="#FFFFFF">No</text>
              <text x="848" y="192" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">3</text>
              {opts.rightGiniLabel && (
                <text x="812" y="226" textAnchor="middle" fontSize="16.5" fontWeight="700" fill={DARK_INK}>
                  {opts.rightGiniLabel}
                </text>
              )}
            </g>
          )}
          <rect x="638" y="28" width="144" height="44" rx="10" fill={DEEP_BLUE} />
          <text x="710" y="55" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">Tuổi &lt; 9.5</text>
        </g>
      );
    };

    return (
      <div className="my-6 w-full flex items-center justify-center">
        <svg
          viewBox="0 0 920 420"
          className="w-full max-w-4xl h-auto"
          role="img"
          aria-label="Tính Gini Impurity cho đặc trưng số Tuổi theo các ngưỡng trung bình"
        >
          <defs>
            <marker
              id={`dt-age-dark-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={DARK_INK} />
            </marker>
            <marker
              id={`dt-age-red-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={ACCENT_RED} />
            </marker>
          </defs>

          {/* Compact 2-column table: Tuổi | Thích Kem */}
          <g opacity={tableOpacity}>
            <rect x={colX0} y={headerY} width={colW * 2} height={tableH} rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <rect x={colX0} y={headerY} width={colW} height={headerH} fill={DEEP_BLUE} />
            <text x={colX0 + colW / 2} y={headerY + 31} textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">Tuổi</text>
            <g opacity={targetColOpacity}>
              <rect x={colX0 + colW} y={headerY} width={colW} height={headerH} fill={leafFill} />
              <text x={colX0 + colW * 1.5} y={headerY + 23} textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Thích</text>
              <text x={colX0 + colW * 1.5} y={headerY + 41} textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">Kem</text>
            </g>

            {iceCreamRows.map((row, ri) => {
              const ry = headerY + headerH + ri * rowH;
              const bg = ri % 2 === 0 ? '#F8FAFC' : '#FFFFFF';
              return (
                <g key={ri}>
                  <rect x={colX0} y={ry} width={colW * 2} height={rowH} fill={bg} />
                  <line x1={colX0} y1={ry} x2={colX0 + colW * 2} y2={ry} stroke="#E2E8F0" strokeWidth="1" />
                  <text x={colX0 + colW / 2} y={ry + 26} textAnchor="middle" fontSize="14" fontWeight="600" fill={DARK_INK}>
                    {row[2]}
                  </text>
                  <text
                    x={colX0 + colW * 1.5}
                    y={ry + 26}
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="600"
                    fill={DARK_INK}
                    opacity={targetColOpacity}
                  >
                    {row[3]}
                  </text>
                </g>
              );
            })}

            {redRowRange && (
              <rect
                x={colX0}
                y={headerY + headerH + redRowRange[0] * rowH}
                width={colW * 2}
                height={(redRowRange[1] - redRowRange[0]) * rowH}
                fill="none"
                stroke={ACCENT_RED}
                strokeWidth="3"
              />
            )}

            {/* Midpoint boxes along left edge */}
            {midpoints.map((mp, mi) => {
              const by = headerY + headerH + (mi + 1) * rowH - 15;
              const isAct = isAgeTie1544 ? mi === 1 || mi === 4 : mi === activeMidIdx;
              return (
                <g key={mp} opacity={isAct ? 1 : 0.35}>
                  <rect
                    x={30}
                    y={by}
                    width={54}
                    height={30}
                    rx="4"
                    fill="#FFFFFF"
                    stroke={isAct ? DARK_INK : '#94A3B8'}
                    strokeWidth={isAct ? 2 : 1.2}
                  />
                  <text x={57} y={by + 20} textAnchor="middle" fontSize="14.5" fontWeight={isAct ? '700' : '600'} fill={DARK_INK}>
                    {mp}
                  </text>
                </g>
              );
            })}
          </g>

          {isMidpoints && (
            <>
              <text x="530" y="138" textAnchor="middle" fontSize="18.5" fill={DARK_INK}>
                Tiếp theo, ta tính <tspan fontWeight="700" fill={DEEP_BLUE}>giá trị trung bình (midpoint)</tspan>
              </text>
              <text x="530" y="168" textAnchor="middle" fontSize="18.5" fill={DARK_INK}>
                giữa hai độ tuổi liền kề nhau:
              </text>
              <text x="530" y="210" textAnchor="middle" fontSize="17" fontWeight="600" fill={NAVY_INK}>
                (7 + 12) / 2 = 9.5,  (12 + 18) / 2 = 15, ...
              </text>
            </>
          )}

          {isAllGini && (
            <>
              <text x="590" y="54" textAnchor="middle" fontSize="18.5" fill={DARK_INK}>
                Cuối cùng, ta tính <tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan>
              </text>
              <text x="590" y="82" textAnchor="middle" fontSize="18.5" fill={DARK_INK}>
                cho từng ngưỡng trung bình.
              </text>
              {allGinis.map((g, gi) => {
                const gy = headerY + headerH + (gi + 1) * rowH;
                const isAct = gi === 5;
                return (
                  <g key={gi} opacity={isAct ? 1 : 0.35}>
                    <line
                      x1={86}
                      y1={gy}
                      x2={420}
                      y2={gy}
                      stroke={ACCENT_RED}
                      strokeWidth="2.4"
                      markerEnd={`url(#dt-age-red-${uid})`}
                    />
                    <text x={436} y={gy + 6} fontSize="18" fontWeight={isAct ? '700' : '500'} fill={DARK_INK}>
                      Gini Impurity = {g}
                    </text>
                  </g>
                );
              })}
            </>
          )}

          {isRoot95 && (
            <>
              <text x="415" y="206" textAnchor="middle" fontSize="18.5" fill={DARK_INK}>
                ...ta thử đặt <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi &lt; 9.5</tspan>
              </text>
              <text x="415" y="236" textAnchor="middle" fontSize="18.5" fill={DARK_INK}>
                làm <tspan fontWeight="700">Root Node</tspan>...
              </text>
              <path
                d="M 86 136 C 280 155, 430 48, 626 50"
                fill="none"
                stroke={ACCENT_RED}
                strokeWidth="2.6"
                strokeLinecap="round"
                markerEnd={`url(#dt-age-red-${uid})`}
              />
              {renderAgeTree({})}
            </>
          )}

          {isLeft95 && (
            <>
              <text x="415" y="242" textAnchor="middle" fontSize="18.5" fill={DARK_INK}>
                ...ta điền <tspan fontWeight="700" fill={leafFill}>0</tspan> vào <tspan fontWeight="700">Yes</tspan>
              </text>
              <text x="415" y="272" textAnchor="middle" fontSize="18.5" fill={DARK_INK}>
                và <tspan fontWeight="700" fill={leafFill}>1</tspan> vào <tspan fontWeight="700">No</tspan>.
              </text>
              {renderAgeTree({ showLeft: true })}
            </>
          )}

          {isRight95 && (
            <>
              <text x="410" y="246" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Tiếp theo, tất cả người có
              </text>
              <text x="410" y="274" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi &ge; 9.5</tspan> đi sang <tspan fontWeight="700" fill={leafFill}>Nút lá bên phải</tspan>.
              </text>
              <path
                d="M 262 152 C 390 120, 480 44, 626 48"
                fill="none"
                stroke={DARK_INK}
                strokeWidth="2.4"
                strokeLinecap="round"
                markerEnd={`url(#dt-age-dark-${uid})`}
              />
              <path
                d="M 262 346 C 460 430, 740 360, 816 212"
                fill="none"
                stroke={DARK_INK}
                strokeWidth="2.4"
                strokeLinecap="round"
                markerEnd={`url(#dt-age-dark-${uid})`}
              />
              {renderAgeTree({ showLeft: true, showRight: true, leftOpacity: 0.28 })}
            </>
          )}

          {isLeftGini && (
            <>
              <text x="580" y="340" textAnchor="middle" fontSize="18.5" fill={DARK_INK}>
                Giờ ta tính <tspan fontWeight="700" fill={DEEP_BLUE}>Gini Impurity</tspan> cho <tspan fontWeight="700" fill={leafFill}>Nút lá bên trái</tspan>:
              </text>
              {renderAgeTree({ showLeft: true, showRight: true, rightOpacity: 0.25 })}
            </>
          )}

          {isLeftGiniWhy && (
            <>
              <text x="640" y="310" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Điều này hoàn toàn hợp lý vì mọi người
              </text>
              <text x="640" y="338" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                trong <tspan fontWeight="700" fill={leafFill}>Nút lá này</tspan> đều <tspan fontWeight="700">Không thích Kem</tspan>.
              </text>
              <text x="640" y="366" textAnchor="middle" fontSize="18" fill={NAVY_INK}>
                Khi đó độ hỗn loạn ở mức thấp nhất.
              </text>
              <path
                d="M 636 286 L 614 236"
                fill="none"
                stroke={DARK_INK}
                strokeWidth="2.4"
                strokeLinecap="round"
                markerEnd={`url(#dt-age-dark-${uid})`}
              />
              {renderAgeTree({
                showLeft: true,
                showRight: true,
                rightOpacity: 0.25,
                leftGiniLabel: 'Gini Impurity = 0',
              })}
            </>
          )}

          {isRightAndTotal95 && (
            <>
              <text x="640" y="312" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Tính tương tự cho <tspan fontWeight="700" fill={leafFill}>Nút lá bên phải</tspan> (<tspan fontWeight="700">0.5</tspan>)
              </text>
              <text x="640" y="340" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                rồi tính <tspan fontWeight="700" fill={DEEP_BLUE}>Total Gini Impurity</tspan> cho <tspan fontWeight="700" fill={DEEP_BLUE}>Tuổi &lt; 9.5</tspan>:
              </text>
              {renderAgeTree({
                showLeft: true,
                showRight: true,
                leftOpacity: 0.35,
                leftGiniLabel: 'Gini = 0',
                rightGiniLabel: 'Gini = 0.5',
              })}
            </>
          )}

          {isRemainingAgeThresholds && (
            <>
              <text x="590" y="54" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Lần lượt tính cho các ngưỡng còn lại,
              </text>
              <text x="590" y="82" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                nhỏ nhất là <tspan fontWeight="700" fill={leafFill}>0.343</tspan> (tại <tspan fontWeight="700" fill={DEEP_BLUE}>15</tspan> và <tspan fontWeight="700" fill={DEEP_BLUE}>44</tspan>).
              </text>
              {allGinis.map((g, gi) => {
                const gy = headerY + headerH + (gi + 1) * rowH;
                const isBest = gi === 1 || gi === 4;
                return (
                  <g key={gi} opacity={isBest ? 1 : 0.45}>
                    <line
                      x1={86}
                      y1={gy}
                      x2={420}
                      y2={gy}
                      stroke={isBest ? leafFill : ACCENT_RED}
                      strokeWidth="2.4"
                      markerEnd={`url(#dt-age-red-${uid})`}
                    />
                    <text
                      x={436}
                      y={gy + 6}
                      fontSize="18"
                      fontWeight={isBest ? '700' : '500'}
                      fill={isBest ? leafFill : DARK_INK}
                    >
                      Gini Impurity = {g}
                    </text>
                  </g>
                );
              })}
            </>
          )}

          {isAgeTie1544 && (
            <>
              {allGinis.map((g, gi) => {
                const gy = headerY + headerH + (gi + 1) * rowH;
                const isBest = gi === 1 || gi === 4;
                return (
                  <g key={gi} opacity={isBest ? 1 : 0.35}>
                    <line
                      x1={86}
                      y1={gy}
                      x2={392}
                      y2={gy}
                      stroke={ACCENT_RED}
                      strokeWidth="2.4"
                      markerEnd={`url(#dt-age-red-${uid})`}
                    />
                    <text
                      x={404}
                      y={gy + 6}
                      fontSize="17.5"
                      fontWeight={isBest ? '700' : '500'}
                      fill={DARK_INK}
                    >
                      Gini Impurity = {g}
                    </text>
                  </g>
                );
              })}
              <path
                d="M 670 242 L 606 184"
                fill="none"
                stroke={DARK_INK}
                strokeWidth="2.4"
                strokeLinecap="round"
                markerEnd={`url(#dt-age-dark-${uid})`}
              />
              <path
                d="M 670 242 L 606 300"
                fill="none"
                stroke={DARK_INK}
                strokeWidth="2.4"
                strokeLinecap="round"
                markerEnd={`url(#dt-age-dark-${uid})`}
              />
              <text x="790" y="210" textAnchor="middle" fontSize="17" fill={DARK_INK}>
                Hai ngưỡng <tspan fontWeight="700" fill={DEEP_BLUE}>15</tspan> và <tspan fontWeight="700" fill={DEEP_BLUE}>44</tspan>
              </text>
              <text x="790" y="236" textAnchor="middle" fontSize="17" fill={DARK_INK}>
                cùng thấp nhất (<tspan fontWeight="700">0.343</tspan>) —
              </text>
              <text x="790" y="262" textAnchor="middle" fontSize="17" fill={DARK_INK}>
                chọn <tspan fontWeight="700" fill={leafFill}>1 trong 2</tspan> đều được
              </text>
              <text x="790" y="288" textAnchor="middle" fontSize="17" fill={NAVY_INK}>
                (ví dụ <tspan fontWeight="700">Tuổi &lt; 15</tspan>).
              </text>
            </>
          )}
        </svg>
      </div>
    );
  }

  if (stage === 'term-root' || stage === 'term-internal' || stage === 'term-leaf') {
    const isRoot = stage === 'term-root';
    const isInternal = stage === 'term-internal';
    const isLeaf = stage === 'term-leaf';

    const nodeFill = DEEP_BLUE;
    const leafFill = '#2E8A5A';

    const termInfo = isRoot
      ? 'Root Node (The Root): nút trên cùng của cây — chỉ có mũi tên đi ra, không có mũi tên đi vào.'
      : isInternal
        ? 'Internal Nodes (Branches): các nút nằm giữa — vừa có mũi tên đi vào, vừa có mũi tên đi ra.'
        : 'Leaf Nodes (Leaves): các nút cuối cùng — chỉ có mũi tên đi vào, không có mũi tên đi ra.';

    const renderTermEdge = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      highlight: boolean,
    ) => (
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={highlight ? ACCENT_RED : DARK_INK}
        strokeWidth={highlight ? 3.2 : 2}
        opacity={highlight ? 1 : 0.25}
        markerEnd={`url(#${highlight ? `dt-term-red-${uid}` : `dt-term-dark-${uid}`})`}
      />
    );

    const renderTermBox = (
      x: number,
      y: number,
      w: number,
      h: number,
      fill: string,
      active: boolean,
      ring: boolean,
    ) => (
      <g opacity={active ? 1 : 0.24}>
        <rect x={x} y={y} width={w} height={h} rx="11" fill={fill} />
        {ring && (
          <ellipse
            cx={x + w / 2}
            cy={y + h / 2}
            rx={w / 2 + 9}
            ry={h / 2 + 8}
            fill="none"
            stroke={ACCENT_RED}
            strokeWidth="3"
          />
        )}
      </g>
    );

    return (
      <div className="my-6 w-full flex items-center justify-center">
        <svg
          viewBox="0 0 920 425"
          className="w-full max-w-4xl h-auto"
          role="img"
          aria-label={termInfo}
        >
          <defs>
            <marker
              id={`dt-term-dark-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={DARK_INK} />
            </marker>
            <marker
              id={`dt-term-red-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={ACCENT_RED} />
            </marker>
          </defs>

          {/* Edges: Root -> Level 2 */}
          {renderTermEdge(435, 68, 255, 114, isRoot || isInternal)}
          {renderTermEdge(485, 68, 665, 114, isRoot || isInternal)}

          {/* Edges: Level 2 -> Level 3 */}
          {renderTermEdge(215, 166, 138, 214, isInternal)}
          {renderTermEdge(248, 166, 326, 214, isLeaf)}
          {renderTermEdge(672, 166, 594, 214, isLeaf)}
          {renderTermEdge(705, 166, 782, 214, isInternal)}

          {/* Edges: Level 3 -> Level 4 */}
          {renderTermEdge(108, 266, 88, 318, isLeaf)}
          {renderTermEdge(138, 266, 244, 318, isLeaf)}
          {renderTermEdge(782, 266, 676, 318, isLeaf)}
          {renderTermEdge(812, 266, 832, 318, isLeaf)}

          {/* Root */}
          {renderTermBox(380, 18, 160, 48, nodeFill, isRoot, isRoot)}

          {/* Level 2 (Internal) */}
          {renderTermBox(152, 116, 160, 48, nodeFill, isInternal, isInternal)}
          {renderTermBox(608, 116, 160, 48, nodeFill, isInternal, isInternal)}

          {/* Level 3 (Internal + Leaves) */}
          {renderTermBox(44, 216, 156, 48, nodeFill, isInternal, isInternal)}
          {renderTermBox(266, 216, 146, 48, leafFill, isLeaf, isLeaf)}
          {renderTermBox(508, 216, 146, 48, leafFill, isLeaf, isLeaf)}
          {renderTermBox(720, 216, 156, 48, nodeFill, isInternal, isInternal)}

          {/* Level 4 (Leaves) */}
          {renderTermBox(18, 320, 152, 48, leafFill, isLeaf, isLeaf)}
          {renderTermBox(194, 320, 156, 48, leafFill, isLeaf, isLeaf)}
          {renderTermBox(574, 320, 152, 48, leafFill, isLeaf, isLeaf)}
          {renderTermBox(754, 320, 148, 48, leafFill, isLeaf, isLeaf)}

          {/* Free-style floating annotations */}
          {isRoot && (
            <>
              <text x="185" y="38" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Nút trên cùng gọi là
              </text>
              <text x="185" y="64" textAnchor="middle" fontSize="18" fontWeight="700" fill={DEEP_BLUE}>
                Root Node (The Root).
              </text>
              <text x="735" y="38" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Chỉ có mũi tên đi ra,
              </text>
              <text x="735" y="64" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                không có mũi tên đi vào.
              </text>
            </>
          )}

          {isInternal && (
            <>
              <text x="185" y="38" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Các nút ở giữa gọi là
              </text>
              <text x="185" y="64" textAnchor="middle" fontSize="18" fontWeight="700" fill={DEEP_BLUE}>
                Internal Nodes (Branches).
              </text>
              <text x="735" y="38" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Vừa có mũi tên đi vào,
              </text>
              <text x="735" y="64" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                vừa có mũi tên đi ra.
              </text>
            </>
          )}

          {isLeaf && (
            <>
              <text x="185" y="38" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Các nút cuối cùng gọi là
              </text>
              <text x="185" y="64" textAnchor="middle" fontSize="18" fontWeight="700" fill={leafFill}>
                Leaf Nodes (Leaves).
              </text>
              <text x="735" y="38" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Chỉ có mũi tên đi vào,
              </text>
              <text x="735" y="64" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                không có mũi tên đi ra.
              </text>
              <text x="460" y="406" textAnchor="middle" fontSize="17.5" fill={NAVY_INK}>
                Về sau sẽ định nghĩa kỹ hơn khi nào nút là{' '}
                <tspan fontWeight="700" fill={leafFill}>Leaf Node</tspan>.
              </text>
            </>
          )}
        </svg>
      </div>
    );
  }



  if (stage === 'tabular-to-tree') {
    return (
      <div className="my-6 grid grid-cols-1 lg:grid-cols-[1.05fr_auto_1fr] items-center gap-4 w-full">
        {/* Left: Tabular Data */}
        <div className="rounded-xl border border-[#B8C8DA] bg-white p-4">
          <div className="text-xs font-bold uppercase tracking-wide text-[#205089] mb-2.5">
            Tabular Data (Dữ liệu bảng)
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#B8C8DA] bg-[#EFF3F8] text-[#172A43]">
                  <th className="px-2.5 py-1.5 text-left font-semibold">Thích Bắp rang</th>
                  <th className="px-2.5 py-1.5 text-left font-semibold">Thích Soda</th>
                  <th className="px-2.5 py-1.5 text-left font-semibold">Tuổi</th>
                  <th className="px-2.5 py-1.5 text-left font-semibold text-[#2E8A5A]">Thích Kem</th>
                </tr>
              </thead>
              <tbody>
                {iceCreamRows.map((row, idx) => (
                  <tr key={idx} className="border-b border-slate-200/80 last:border-b-0 text-[#172A43]">
                    <td className="px-2.5 py-1.5">{row[0]}</td>
                    <td className="px-2.5 py-1.5">{row[1]}</td>
                    <td className="px-2.5 py-1.5">{row[2]}</td>
                    <td className="px-2.5 py-1.5 font-semibold text-[#2E8A5A]">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Center arrow */}
        <div className="flex flex-col items-center justify-center gap-1 px-2 py-1 text-[#205089]">
          <span className="rounded-full border border-[#B8C8DA] bg-[#EFF3F8] px-2.5 py-0.5 text-xs font-bold">
            Thuật toán?
          </span>
          <span className="text-2xl font-bold leading-none hidden lg:inline">→</span>
          <span className="text-2xl font-bold leading-none lg:hidden">↓</span>
        </div>

        {/* Right: Decision Tree */}
        <div className="rounded-xl border border-[#B8C8DA] bg-white p-4">
          <div className="text-xs font-bold uppercase tracking-wide text-[#205089] mb-2">
            Decision Tree (Nhiều cây khả dĩ)
          </div>
          <svg
            viewBox="0 0 320 185"
            className="w-full h-auto"
            role="img"
            aria-label="Chuyển đổi từ dữ liệu bảng sang cây quyết định với câu hỏi chọn cây tốt hơn"
          >
            <line x1="160" y1="42" x2="88" y2="86" stroke={DARK_INK} strokeWidth="2" />
            <line x1="160" y1="42" x2="232" y2="86" stroke={DARK_INK} strokeWidth="2" />
            <line x1="88" y1="118" x2="48" y2="152" stroke={DARK_INK} strokeWidth="1.8" />
            <line x1="88" y1="118" x2="128" y2="152" stroke={DARK_INK} strokeWidth="1.8" />

            <rect x="92" y="10" width="136" height="32" rx="8" fill={DEEP_BLUE} />
            <text x="160" y="30" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">
              Chọn Root nào?
            </text>

            <rect x="34" y="86" width="108" height="32" rx="8" fill={ACTION_BLUE} />
            <text x="88" y="106" textAnchor="middle" fontSize="11" fontWeight="600" fill="#FFFFFF">
              Điều kiện tiếp?
            </text>

            <rect x="188" y="86" width="88" height="32" rx="8" fill="#2E8A5A" />
            <text x="232" y="106" textAnchor="middle" fontSize="11" fontWeight="600" fill="#FFFFFF">
              Leaf A
            </text>

            <rect x="14" y="150" width="68" height="28" rx="8" fill="#2E8A5A" />
            <text x="48" y="168" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#FFFFFF">
              Leaf B
            </text>

            <rect x="94" y="150" width="68" height="28" rx="8" fill="#2E8A5A" />
            <text x="128" y="168" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#FFFFFF">
              Leaf C
            </text>
          </svg>
        </div>
      </div>
    );
  }

  if (stage === 'complex-mixed' || stage === 'complex-thresholds' || stage === 'complex-leaves') {
    const isMixed = stage === 'complex-mixed';
    const isThresholds = stage === 'complex-thresholds';
    const isLeaves = stage === 'complex-leaves';

    const nodeFill = DEEP_BLUE;
    const yesNoFill = ACTION_BLUE;
    const leafFill = '#2E8A5A';

    const ariaLabel = isMixed
      ? 'Cây quyết định 4 tầng kết hợp dữ liệu số và dữ liệu Yes/No trong cùng một cây'
      : isThresholds
        ? 'Cây quyết định dùng lại đặc trưng Tập thể dục với các ngưỡng số khác nhau ở từng nhánh'
        : 'Cây quyết định có thể lặp lại cùng một nhãn phân loại ở nhiều nút lá khác nhau';

    const renderEdge = (x1: number, y1: number, x2: number, y2: number, label: 'True' | 'False', lx: number, ly: number, active: boolean) => (
      <g opacity={active ? 1 : 0.25}>
        <line
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={DARK_INK}
          strokeWidth="2.2"
          markerEnd={`url(#dt-cpx-arrow-${uid})`}
        />
        <text x={lx} y={ly} textAnchor="middle" fontSize="13" fontWeight="600" fill={NAVY_INK}>
          {label}
        </text>
      </g>
    );

    const renderBox = (
      x: number,
      y: number,
      w: number,
      h: number,
      fill: string,
      lines: string[],
      active: boolean,
      ring: boolean,
    ) => (
      <g opacity={active ? 1 : 0.22}>
        <rect x={x} y={y} width={w} height={h} rx="12" fill={fill} />
        {lines.length === 1 ? (
          <text x={x + w / 2} y={y + h / 2 + 5} textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#FFFFFF">
            {lines[0]}
          </text>
        ) : (
          <>
            <text x={x + w / 2} y={y + h / 2 - 4} textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">
              {lines[0]}
            </text>
            <text x={x + w / 2} y={y + h / 2 + 15} textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">
              {lines[1]}
            </text>
          </>
        )}
        {ring && (
          <ellipse
            cx={x + w / 2}
            cy={y + h / 2}
            rx={w / 2 + 10}
            ry={h / 2 + 9}
            fill="none"
            stroke={ACCENT_RED}
            strokeWidth="3.2"
          />
        )}
      </g>
    );

    return (
      <div className="my-6 w-full flex items-center justify-center">
        <svg viewBox="0 0 920 445" className="w-full max-w-4xl h-auto" role="img" aria-label={ariaLabel}>
          <defs>
            <marker
              id={`dt-cpx-arrow-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={DARK_INK} />
            </marker>
          </defs>

          {/* Edges */}
          {renderEdge(435, 70, 245, 120, 'True', 325, 90, isMixed)}
          {renderEdge(485, 70, 675, 120, 'False', 595, 90, isMixed)}

          {renderEdge(210, 174, 130, 228, 'True', 155, 198, isMixed || isThresholds)}
          {renderEdge(250, 174, 330, 228, 'False', 306, 198, isLeaves)}

          {renderEdge(670, 174, 590, 228, 'True', 614, 198, isLeaves)}
          {renderEdge(710, 174, 790, 228, 'False', 766, 198, isMixed)}

          {renderEdge(105, 282, 85, 338, 'True', 72, 312, false)}
          {renderEdge(135, 282, 240, 338, 'False', 202, 312, false)}

          {renderEdge(785, 282, 670, 338, 'True', 710, 312, false)}
          {renderEdge(815, 282, 830, 338, 'False', 845, 312, false)}

          {/* Level 1: Root */}
          {renderBox(365, 18, 190, 52, nodeFill, ['Tuổi ≥ 40?'], isMixed, isMixed)}

          {/* Level 2 */}
          {renderBox(142, 122, 176, 52, nodeFill, ['Tập thể dục', '< 20 phút?'], isMixed || isThresholds, isMixed || isThresholds)}
          {renderBox(602, 122, 176, 52, nodeFill, ['Tập thể dục', '> 30 phút?'], isMixed || isThresholds, isMixed || isThresholds)}

          {/* Level 3 */}
          {renderBox(38, 230, 164, 52, nodeFill, ['Tập thể dục', '< 10 phút?'], isMixed || isThresholds, isMixed || isThresholds)}
          {renderBox(265, 230, 150, 52, leafFill, ['Không cần lo!'], isLeaves, isLeaves)}
          {renderBox(505, 230, 150, 52, leafFill, ['Không cần lo!'], isLeaves, isLeaves)}
          {renderBox(712, 230, 176, 52, yesNoFill, ['Hay ăn', 'bánh ngọt?'], isMixed, isMixed)}

          {/* Level 4: Leaves */}
          {renderBox(14, 340, 160, 50, leafFill, ['Nên đi tập gym'], false, false)}
          {renderBox(190, 340, 168, 50, leafFill, ['Tập thêm chút nữa'], false, false)}
          {renderBox(570, 340, 156, 50, leafFill, ['Cần tập thêm'], false, false)}
          {renderBox(752, 340, 148, 50, leafFill, ['Rất tốt!'], false, false)}

          {/* Free-style floating annotations */}
          {isMixed && (
            <>
              <text x="180" y="50" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Kết hợp <tspan fontWeight="700" fill={DEEP_BLUE}>dữ liệu số</tspan>...
              </text>
              <text x="740" y="50" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                ...với <tspan fontWeight="700" fill={ACTION_BLUE}>dữ liệu Yes/No</tspan>.
              </text>
              <text x="460" y="426" textAnchor="middle" fontSize="18" fill={DARK_INK}>
                Trộn nhiều kiểu dữ liệu trong cùng một cây.
              </text>
            </>
          )}

          {isThresholds && (
            <text x="460" y="426" textAnchor="middle" fontSize="18" fill={DARK_INK}>
              Cùng đặc trưng <tspan fontWeight="700" fill={DEEP_BLUE}>Tập thể dục</tspan> nhưng dùng ngưỡng số khác nhau.
            </text>
          )}

          {isLeaves && (
            <text x="460" y="426" textAnchor="middle" fontSize="18" fill={DARK_INK}>
              Nhãn phân loại cuối cùng có thể <tspan fontWeight="700" fill={leafFill}>lặp lại</tspan> ở nhiều nút lá.
            </text>
          )}
        </svg>
      </div>
    );
  }



  if (stage === 'classification' || stage === 'regression') {
    const isCls = stage === 'classification';
    return (
      <div className="my-6 w-full flex items-center justify-center">
        <svg
          viewBox="0 0 920 435"
          className="w-full max-w-4xl h-auto"
          role="img"
          aria-label={
            isCls
              ? 'So sánh Classification Tree nổi bật bên trái với Regression Tree làm mờ bên phải'
              : 'So sánh Regression Tree nổi bật bên phải với Classification Tree làm mờ bên trái'
          }
        >
          <defs>
            <marker
              id={`dt-cmp-arrow-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill={DARK_INK} />
            </marker>
          </defs>

          {/* Left column: Classification Tree */}
          <g opacity={isCls ? 1 : 0.22}>
            <line
              x1="218"
              y1="112"
              x2="138"
              y2="196"
              stroke={DARK_INK}
              strokeWidth="2.8"
              markerEnd={`url(#dt-cmp-arrow-${uid})`}
            />
            <line
              x1="232"
              y1="112"
              x2="312"
              y2="196"
              stroke={DARK_INK}
              strokeWidth="2.8"
              markerEnd={`url(#dt-cmp-arrow-${uid})`}
            />
            <text x="154" y="160" textAnchor="end" fontSize="16" fontWeight="600" fill={DARK_INK}>
              True
            </text>
            <text x="296" y="160" textAnchor="start" fontSize="16" fontWeight="600" fill={DARK_INK}>
              False
            </text>

            <rect x="85" y="24" width="280" height="88" rx="12" fill={DEEP_BLUE} />
            <text x="225" y="61" textAnchor="middle" fontSize="16.5" fontWeight="600" fill="#FFFFFF">
              Giao dịch &gt; 50 triệu và
            </text>
            <text x="225" y="86" textAnchor="middle" fontSize="16.5" fontWeight="600" fill="#FFFFFF">
              từ thiết bị mới?
            </text>

            <rect x="26" y="206" width="190" height="78" rx="12" fill={ACTION_BLUE} />
            <text x="121" y="240" textAnchor="middle" fontSize="15.5" fontWeight="600" fill="#FFFFFF">
              Cảnh báo gian lận
            </text>
            <text x="121" y="263" textAnchor="middle" fontSize="15.5" fontWeight="600" fill="#FFFFFF">
              (Fraud)
            </text>

            <rect x="234" y="206" width="190" height="78" rx="12" fill={ACTION_BLUE} />
            <text x="329" y="240" textAnchor="middle" fontSize="15.5" fontWeight="600" fill="#FFFFFF">
              Duyệt giao dịch
            </text>
            <text x="329" y="263" textAnchor="middle" fontSize="15.5" fontWeight="600" fill="#FFFFFF">
              bình thường
            </text>

            {isCls && (
              <>
                <ellipse cx="121" cy="245" rx="106" ry="50" fill="none" stroke={ACCENT_RED} strokeWidth="3.8" />
                <ellipse cx="329" cy="245" rx="106" ry="50" fill="none" stroke={ACCENT_RED} strokeWidth="3.8" />
              </>
            )}

            <text x="225" y="330" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
              Khi <tspan fontWeight="700" fill={DEEP_BLUE}>Decision Tree</tspan> phân loại mẫu
            </text>
            <text x="225" y="354" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
              vào các nhãn rời rạc...
            </text>
            <text x="225" y="392" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
              ...đó là <tspan fontWeight="700" fill={DEEP_BLUE}>Classification Tree</tspan>.
            </text>
          </g>

          {/* Right column: Regression Tree */}
          <g opacity={isCls ? 0.22 : 1}>
            <line
              x1="688"
              y1="112"
              x2="608"
              y2="196"
              stroke={DARK_INK}
              strokeWidth="2.8"
              markerEnd={`url(#dt-cmp-arrow-${uid})`}
            />
            <line
              x1="702"
              y1="112"
              x2="782"
              y2="196"
              stroke={DARK_INK}
              strokeWidth="2.8"
              markerEnd={`url(#dt-cmp-arrow-${uid})`}
            />
            <text x="624" y="160" textAnchor="end" fontSize="16" fontWeight="600" fill={DARK_INK}>
              True
            </text>
            <text x="766" y="160" textAnchor="start" fontSize="16" fontWeight="600" fill={DARK_INK}>
              False
            </text>

            <rect x="555" y="24" width="280" height="88" rx="12" fill={DEEP_BLUE} />
            <text x="695" y="61" textAnchor="middle" fontSize="16.5" fontWeight="600" fill="#FFFFFF">
              Căn hộ ở quận trung tâm
            </text>
            <text x="695" y="86" textAnchor="middle" fontSize="16.5" fontWeight="600" fill="#FFFFFF">
              và diện tích &gt; 80 m2?
            </text>

            <rect x="496" y="206" width="190" height="78" rx="12" fill={ACTION_BLUE} />
            <text x="591" y="240" textAnchor="middle" fontSize="15.5" fontWeight="600" fill="#FFFFFF">
              Giá dự đoán:
            </text>
            <text x="591" y="263" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">
              5.5 – 7.0 tỷ
            </text>

            <rect x="704" y="206" width="190" height="78" rx="12" fill={ACTION_BLUE} />
            <text x="799" y="240" textAnchor="middle" fontSize="15.5" fontWeight="600" fill="#FFFFFF">
              Giá dự đoán:
            </text>
            <text x="799" y="263" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#FFFFFF">
              2.5 – 4.0 tỷ
            </text>

            {!isCls && (
              <>
                <ellipse cx="591" cy="245" rx="106" ry="50" fill="none" stroke={ACCENT_RED} strokeWidth="3.8" />
                <ellipse cx="799" cy="245" rx="106" ry="50" fill="none" stroke={ACCENT_RED} strokeWidth="3.8" />
              </>
            )}

            <text x="695" y="330" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
              Còn khi <tspan fontWeight="700" fill={DEEP_BLUE}>Decision Tree</tspan> dự đoán
            </text>
            <text x="695" y="354" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
              giá trị số liên tục...
            </text>
            <text x="695" y="392" textAnchor="middle" fontSize="16.5" fill={DARK_INK}>
              ...đó là <tspan fontWeight="700" fill={DEEP_BLUE}>Regression Tree</tspan>.
            </text>
          </g>
        </svg>
      </div>
    );
  }



  return (
    <div className="my-6 w-full flex items-center justify-center">
      <svg
        viewBox="0 0 800 400"
        className="w-full max-w-3xl h-auto"
        role="img"
        aria-label={
          stage === 'intro'
            ? 'Một cấu trúc Decision Tree đơn giản cho bài toán phát hiện gian lận giao dịch'
            : 'Cơ chế Decision Tree đặt mệnh đề điều kiện ở nút gốc và ra quyết định theo nhánh True hoặc False'
        }
      >
        <defs>
          <marker
            id={`dt-arrow-dark-${uid}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill={DARK_INK} />
          </marker>
          <marker
            id={`dt-arrow-callout-${uid}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill={DEEP_BLUE} />
          </marker>
        </defs>

        {stage === 'intro' ? (
          <>
            <text x="24" y="56" fontSize="20" fill={DARK_INK}>
              Một cấu trúc
            </text>
            <text x="24" y="86" fontSize="23" fontWeight="700" fill={DEEP_BLUE}>
              Decision Tree.
            </text>
            <line
              x1="108"
              y1="102"
              x2="338"
              y2="113"
              stroke={DEEP_BLUE}
              strokeWidth="2.4"
              markerEnd={`url(#dt-arrow-callout-${uid})`}
            />
            <line
              x1="108"
              y1="102"
              x2="250"
              y2="298"
              stroke={DEEP_BLUE}
              strokeWidth="2.4"
              markerEnd={`url(#dt-arrow-callout-${uid})`}
            />
          </>
        ) : (
          <>
            <text x="165" y="68" textAnchor="middle" fontSize="19" fill={DARK_INK}>
              Tổng quát, một
            </text>
            <text x="165" y="96" textAnchor="middle" fontSize="21" fontWeight="700" fill={DEEP_BLUE}>
              Decision Tree
            </text>
            <text x="165" y="124" textAnchor="middle" fontSize="19" fill={DARK_INK}>
              đặt ra một mệnh đề
            </text>
            <text x="165" y="152" textAnchor="middle" fontSize="19" fill={DARK_INK}>
              điều kiện...
            </text>

            <text x="124" y="274" textAnchor="middle" fontSize="18" fill={DARK_INK}>
              ...rồi đưa ra quyết định
            </text>
            <text x="124" y="302" textAnchor="middle" fontSize="18" fill={DARK_INK}>
              dựa trên mệnh đề đó là
            </text>
            <text x="124" y="332" textAnchor="middle" fontSize="19" fill={DARK_INK}>
              <tspan fontWeight="700" fill={DEEP_BLUE}>True</tspan> hay{' '}
              <tspan fontWeight="700" fill={DEEP_BLUE}>False</tspan>.
            </text>
          </>
        )}

        <line
          x1="508"
          y1="162"
          x2="416"
          y2="268"
          stroke={DARK_INK}
          strokeWidth="3"
          markerEnd={`url(#dt-arrow-dark-${uid})`}
        />
        <line
          x1="522"
          y1="162"
          x2="614"
          y2="268"
          stroke={DARK_INK}
          strokeWidth="3"
          markerEnd={`url(#dt-arrow-dark-${uid})`}
        />

        <text x="434" y="222" textAnchor="end" fontSize="19" fontWeight="600" fill={DARK_INK}>
          True
        </text>
        <text x="596" y="222" textAnchor="start" fontSize="19" fontWeight="600" fill={DARK_INK}>
          False
        </text>

        <rect x="355" y="64" width="320" height="98" rx="14" fill={DEEP_BLUE} />
        <text x="515" y="106" textAnchor="middle" fontSize="19" fontWeight="600" fill="#FFFFFF">
          Giao dịch &gt; 50 triệu và
        </text>
        <text x="515" y="134" textAnchor="middle" fontSize="19" fontWeight="600" fill="#FFFFFF">
          từ thiết bị mới?
        </text>

        <rect x="265" y="278" width="225" height="88" rx="14" fill={ACTION_BLUE} />
        <text x="377.5" y="316" textAnchor="middle" fontSize="18" fontWeight="600" fill="#FFFFFF">
          Cảnh báo gian lận
        </text>
        <text x="377.5" y="342" textAnchor="middle" fontSize="18" fontWeight="600" fill="#FFFFFF">
          (Fraud)
        </text>

        <rect x="540" y="278" width="225" height="88" rx="14" fill={ACTION_BLUE} />
        <text x="652.5" y="316" textAnchor="middle" fontSize="18" fontWeight="600" fill="#FFFFFF">
          Duyệt giao dịch
        </text>
        <text x="652.5" y="342" textAnchor="middle" fontSize="18" fontWeight="600" fill="#FFFFFF">
          bình thường
        </text>

        {stage === 'annotated' && (
          <>
            <ellipse cx="515" cy="113" rx="180" ry="68" fill="none" stroke={ACCENT_RED} strokeWidth="4" />
            <ellipse cx="377.5" cy="322" rx="128" ry="60" fill="none" stroke={ACCENT_RED} strokeWidth="4" />
            <ellipse cx="652.5" cy="322" rx="128" ry="60" fill="none" stroke={ACCENT_RED} strokeWidth="4" />
          </>
        )}
      </svg>
    </div>
  );
}

// ============================================================
// 3. Interactive Overfitting Simulator (internal helper)
// ============================================================
type Point2D = { x: number; y: number; label: 0 | 1 };

type TreeNode =
  | { isLeaf: true; prediction: 0 | 1 }
  | {
      isLeaf: false;
      prediction: 0 | 1;
      axis: 'x' | 'y';
      threshold: number;
      left: TreeNode;
      right: TreeNode;
    };

function buildTree(points: Point2D[], depth: number, maxDepth: number): TreeNode {
  const ones = points.filter((p) => p.label === 1).length;
  const zeros = points.length - ones;
  const prediction: 0 | 1 = ones >= zeros ? 1 : 0;

  if (depth >= maxDepth || ones === 0 || zeros === 0 || points.length <= 2) {
    return { isLeaf: true, prediction };
  }

  const parentH = binaryEntropy(ones, zeros);
  let bestIG = -1;
  let bestAxis: 'x' | 'y' = 'x';
  let bestThreshold = 0.5;
  let bestLeft: Point2D[] = [];
  let bestRight: Point2D[] = [];

  for (const axis of ['x', 'y'] as const) {
    const sorted = [...points].sort((a, b) => a[axis] - b[axis]);
    for (let i = 0; i < sorted.length - 1; i += 1) {
      if (sorted[i][axis] === sorted[i + 1][axis]) continue;
      const thr = (sorted[i][axis] + sorted[i + 1][axis]) / 2;
      const left = sorted.slice(0, i + 1);
      const right = sorted.slice(i + 1);
      const l1 = left.filter((p) => p.label === 1).length;
      const r1 = right.filter((p) => p.label === 1).length;
      const condH =
        (left.length / points.length) * binaryEntropy(l1, left.length - l1) +
        (right.length / points.length) * binaryEntropy(r1, right.length - r1);
      const ig = parentH - condH;
      if (ig > bestIG) {
        bestIG = ig;
        bestAxis = axis;
        bestThreshold = thr;
        bestLeft = left;
        bestRight = right;
      }
    }
  }

  if (bestIG <= 0.0001) {
    return { isLeaf: true, prediction };
  }

  return {
    isLeaf: false,
    prediction,
    axis: bestAxis,
    threshold: bestThreshold,
    left: buildTree(bestLeft, depth + 1, maxDepth),
    right: buildTree(bestRight, depth + 1, maxDepth),
  };
}

function predictTree(node: TreeNode, xVal: number, yVal: number): 0 | 1 {
  if (node.isLeaf) return node.prediction;
  const val = node.axis === 'x' ? xVal : yVal;
  return val <= node.threshold
    ? predictTree(node.left, xVal, yVal)
    : predictTree(node.right, xVal, yVal);
}

function countLeaves(node: TreeNode): number {
  if (node.isLeaf) return 1;
  return countLeaves(node.left) + countLeaves(node.right);
}

function mulberry32(seedInput: number) {
  let state = seedInput;
  return () => {
    state += 0x6d2b79f5;
    let t = Math.imul(state ^ (state >>> 15), state | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateOverfitDataset(noiseRate: number, seed: number) {
  const rand = mulberry32(seed);
  const makePoints = (count: number, addNoise: boolean): Point2D[] => {
    const arr: Point2D[] = [];
    for (let i = 0; i < count; i += 1) {
      const px = 0.06 + rand() * 0.88;
      const py = 0.06 + rand() * 0.88;
      let label: 0 | 1 = (px > 0.48 && py > 0.35) || (px < 0.35 && py > 0.68) ? 1 : 0;
      if (addNoise && rand() < noiseRate) {
        label = label === 1 ? 0 : 1;
      }
      arr.push({ x: px, y: py, label });
    }
    return arr;
  };
  return { train: makePoints(55, true), test: makePoints(120, false) };
}

function OverfittingSimulator() {
  const [maxDepth, setMaxDepth] = useState(2);
  const [noiseRate, setNoiseRate] = useState(0.18);
  const [showTest, setShowTest] = useState(false);
  const [seed, setSeed] = useState(42);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const { train, test } = useMemo(() => generateOverfitDataset(noiseRate, seed), [noiseRate, seed]);

  const depthCurve = useMemo(() => {
    const res: Array<{ depth: number; trainAcc: number; testAcc: number; leaves: number }> = [];
    for (let d = 1; d <= 7; d += 1) {
      const t = buildTree(train, 0, d);
      const trAcc = train.filter((p) => predictTree(t, p.x, p.y) === p.label).length / train.length;
      const teAcc = test.filter((p) => predictTree(t, p.x, p.y) === p.label).length / test.length;
      res.push({ depth: d, trainAcc: trAcc, testAcc: teAcc, leaves: countLeaves(t) });
    }
    return res;
  }, [train, test]);

  const activeTree = useMemo(() => buildTree(train, 0, maxDepth), [train, maxDepth]);
  const currentStats = depthCurve[maxDepth - 1];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const drawNode = (node: TreeNode, x0: number, x1: number, y0: number, y1: number) => {
      if (node.isLeaf) {
        ctx.fillStyle = node.prediction === 1 ? 'rgba(32, 80, 137, 0.14)' : 'rgba(159, 52, 80, 0.12)';
        ctx.fillRect(x0 * W, (1 - y1) * H, (x1 - x0) * W, (y1 - y0) * H);
        return;
      }
      if (node.axis === 'x') {
        const t = node.threshold;
        drawNode(node.left, x0, t, y0, y1);
        drawNode(node.right, t, x1, y0, y1);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(t * W, (1 - y1) * H);
        ctx.lineTo(t * W, (1 - y0) * H);
        ctx.stroke();
      } else {
        const t = node.threshold;
        drawNode(node.left, x0, x1, y0, t);
        drawNode(node.right, x0, x1, t, y1);
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(x0 * W, (1 - t) * H);
        ctx.lineTo(x1 * W, (1 - t) * H);
        ctx.stroke();
      }
    };

    drawNode(activeTree, 0, 1, 0, 1);

    if (showTest) {
      for (const p of test) {
        ctx.beginPath();
        ctx.arc(p.x * W, (1 - p.y) * H, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = p.label === 1 ? 'rgba(32,80,137,0.4)' : 'rgba(159,52,80,0.4)';
        ctx.fill();
      }
    }

    for (const p of train) {
      const pred = predictTree(activeTree, p.x, p.y);
      const isWrong = pred !== p.label;
      ctx.beginPath();
      ctx.arc(p.x * W, (1 - p.y) * H, 5.2, 0, Math.PI * 2);
      ctx.fillStyle = p.label === 1 ? DEEP_BLUE : '#9F3450';
      ctx.fill();
      ctx.lineWidth = isWrong ? 2.4 : 1.4;
      ctx.strokeStyle = isWrong ? '#F59E0B' : '#FFFFFF';
      ctx.stroke();
    }
  }, [activeTree, train, test, showTest]);

  const fitState =
    maxDepth === 1
      ? { label: 'Underfitting', desc: 'Cây quá nông, chưa học đủ quy luật phân tách.' }
      : maxDepth >= 5 && noiseRate >= 0.1
        ? { label: 'Overfitting', desc: 'Cây chia quá sâu để khớp nhiễu nhãn trên tập Train khiến Test Accuracy giảm.' }
        : { label: 'Cân bằng tốt', desc: 'Đủ sâu để nắm quy luật chính mà không bám theo nhiễu.' };

  return (
    <div className="my-5 space-y-4">
      <div className="flex items-baseline justify-between flex-wrap gap-2">
        <div className="text-sm font-semibold text-[#205089]">
          Mô phỏng Underfitting đến Overfitting theo max_depth
        </div>
        <button
          type="button"
          onClick={() => setSeed((s) => s + 7)}
          className={cx('text-xs text-[#205089] underline underline-offset-4 cursor-pointer', theme.focusRing)}
        >
          Đổi dữ liệu
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 flex flex-col items-center">
          <canvas
            ref={canvasRef}
            width={380}
            height={290}
            className="w-full max-w-[420px] rounded-xl bg-[#EBEFF4]/70"
          />
          <div className="mt-2.5 flex items-center justify-between w-full max-w-[420px] text-xs text-[#030509]">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#205089] inline-block" /> +1
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#9F3450] inline-block" /> -1
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] inline-block" /> Sai
              </span>
            </div>
            <label className="flex items-center gap-1.5 cursor-pointer text-[#030509]">
              <input
                type="checkbox"
                checked={showTest}
                onChange={(e) => setShowTest(e.target.checked)}
                className="accent-[#205089]"
              />
              Hiện điểm Test
            </label>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          <div className="space-y-3.5">
            <div>
              <div className="flex justify-between text-xs text-[#030509] mb-1">
                <span><code>max_depth</code></span>
                <span className="font-mono font-semibold">{maxDepth} ({currentStats.leaves} lá)</span>
              </div>
              <input
                type="range"
                min={1}
                max={7}
                step={1}
                value={maxDepth}
                onChange={(e) => setMaxDepth(Number(e.target.value))}
                className="w-full accent-[#205089] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs text-[#030509] mb-1">
                <span>Nhiễu nhãn tập Train</span>
                <span className="font-mono font-semibold">{Math.round(noiseRate * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={0.3}
                step={0.02}
                value={noiseRate}
                onChange={(e) => setNoiseRate(Number(e.target.value))}
                className="w-full accent-[#205089] cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <div className="text-[#475569]">Train Accuracy</div>
                <div className="text-lg font-bold font-mono text-[#030509]">
                  {(currentStats.trainAcc * 100).toFixed(1)}%
                </div>
              </div>
              <div>
                <div className="text-[#475569]">Test Accuracy</div>
                <div className="text-lg font-bold font-mono text-[#205089]">
                  {(currentStats.testAcc * 100).toFixed(1)}%
                </div>
              </div>
            </div>

            <p className="text-xs text-[#030509] leading-relaxed">
              <strong className="text-[#205089]">{fitState.label}:</strong> {fitState.desc}
            </p>
          </div>

          <div className="pt-1">
            <div className="flex items-center justify-between text-xs text-[#030509] mb-1">
              <span>Accuracy theo max_depth</span>
              <div className="flex items-center gap-3">
                <span className="text-[#172A43]">— Train</span>
                <span className="text-[#517FCB]">— Test</span>
              </div>
            </div>
            <svg
              viewBox="0 0 320 110"
              className="w-full h-auto"
              role="img"
              aria-label="Đồ thị so sánh Train Accuracy và Test Accuracy khi tăng độ sâu max_depth từ 1 đến 7"
            >
              {[0.5, 0.75, 1.0].map((v) => {
                const y = 92 - ((v - 0.45) / 0.58) * 80;
                return (
                  <g key={v}>
                    <line x1="30" y1={y} x2="305" y2={y} stroke="#EBEFF4" />
                    <text x="25" y={y + 3} textAnchor="end" fontSize="8.5" fill="#64748B">
                      {Math.round(v * 100)}%
                    </text>
                  </g>
                );
              })}
              <line
                x1={38 + ((maxDepth - 1) / 6) * 260}
                y1={8}
                x2={38 + ((maxDepth - 1) / 6) * 260}
                y2={94}
                stroke="#CAD6E5"
                strokeDasharray="3 2"
                strokeWidth="1.4"
              />
              <polyline
                fill="none"
                stroke={NAVY_INK}
                strokeWidth="2"
                points={depthCurve
                  .map((d, i) => {
                    const px = 38 + (i / 6) * 260;
                    const py = 92 - ((Math.max(0.45, d.trainAcc) - 0.45) / 0.58) * 80;
                    return `${px},${py}`;
                  })
                  .join(' ')}
              />
              <polyline
                fill="none"
                stroke={ACTION_BLUE}
                strokeWidth="2"
                points={depthCurve
                  .map((d, i) => {
                    const px = 38 + (i / 6) * 260;
                    const py = 92 - ((Math.max(0.45, d.testAcc) - 0.45) / 0.58) * 80;
                    return `${px},${py}`;
                  })
                  .join(' ')}
              />
              {depthCurve.map((d, i) => (
                <text
                  key={d.depth}
                  x={38 + (i / 6) * 260}
                  y="105"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight={d.depth === maxDepth ? 'bold' : 'normal'}
                  fill={d.depth === maxDepth ? DEEP_BLUE : '#64748B'}
                >
                  d={d.depth}
                </text>
              ))}
            </svg>
          </div>
        </div>
      </div>

      <CollapsibleCodeBlock
        label="Code kiểm chứng Overfitting theo max_depth (scikit-learn)"
        code={`from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score
import numpy as np

rng = np.random.default_rng(42)
X_train = rng.uniform(0, 1, size=(60, 2))
y_train = ((X_train[:, 0] > 0.48) & (X_train[:, 1] > 0.35)).astype(int)
flip = rng.random(len(y_train)) < 0.18
y_train[flip] = 1 - y_train[flip]

X_test = rng.uniform(0, 1, size=(200, 2))
y_test = ((X_test[:, 0] > 0.48) & (X_test[:, 1] > 0.35)).astype(int)

for d in range(1, 8):
    clf = DecisionTreeClassifier(criterion="entropy", max_depth=d, random_state=42)
    clf.fit(X_train, y_train)
    tr = accuracy_score(y_train, clf.predict(X_train))
    te = accuracy_score(y_test, clf.predict(X_test))
    print(f"max_depth={d} | leaves={clf.get_n_leaves():2d} | train={tr:.3f} | test={te:.3f}")`}
        output={`max_depth=1 | leaves= 2 | train=0.733 | test=0.815
max_depth=2 | leaves= 4 | train=0.833 | test=0.960  <-- Good Fit
max_depth=3 | leaves= 6 | train=0.867 | test=0.925
max_depth=6 | leaves=15 | train=0.967 | test=0.840  <-- Overfitting`}
      />
    </div>
  );
}

// ============================================================
// 4. Unified Interactive ID3 Workbench (synced Play Badminton / Driver Accept)
// ============================================================
export function DtId3Workbench({
  mode,
  dataset: lockedDataset,
}: {
  mode: 'data' | 'frequency' | 'entropy-root' | 'entropy-feature' | 'ig' | 'overfitting';
  dataset?: DatasetId;
}) {
  const [sharedDatasetId, setDatasetId] = useSharedDataset();
  const datasetId = lockedDataset ?? sharedDatasetId;
  const dataset = DT_DATASETS[datasetId];
  const [selectedFeature, setSelectedFeature] = useState<string>(dataset.features[0]);
  const [testVals, setTestVals] = useState<Record<string, string>>(dataset.defaultTestSample);

  useEffect(() => {
    setSelectedFeature(dataset.features[0]);
    setTestVals(dataset.defaultTestSample);
  }, [dataset]);

  const nTotal = dataset.rows.length;
  const totalYes = dataset.rows.filter((r) => r.target === 'Yes').length;
  const totalNo = nTotal - totalYes;
  const rootH = binaryEntropy(totalYes, totalNo);

  const activeFeature = dataset.features.includes(selectedFeature)
    ? selectedFeature
    : dataset.features[0];

  const featureStats = useMemo(
    () => computeFeatureStats(dataset, activeFeature),
    [dataset, activeFeature],
  );

  const ranking = useMemo(() => {
    return dataset.features
      .map((feat) => {
        const { condH } = computeFeatureStats(dataset, feat);
        return { feat, condH, ig: rootH - condH };
      })
      .sort((a, b) => b.ig - a.ig);
  }, [dataset, rootH]);

  if (mode === 'overfitting') {
    return <OverfittingSimulator />;
  }

  if (mode === 'data') {
    return (
      <div className="my-5 space-y-4">
        {!lockedDataset && <DatasetSwitcher datasetId={datasetId} onChange={setDatasetId} />}
        <p className="text-sm text-[#030509] leading-relaxed">{dataset.problemStatement}</p>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
            <thead>
              <tr className="text-xs text-[#205089] bg-[#EBEFF4]">
                <th className="py-2 px-2.5 font-mono font-semibold">{dataset.idCol}</th>
                {dataset.features.map((f) => (
                  <th key={f} className="py-2 px-2.5 font-semibold">{f}</th>
                ))}
                <th className="py-2 px-2.5 font-semibold">{dataset.targetCol} (y)</th>
              </tr>
            </thead>
            <tbody>
              {dataset.rows.map((row) => (
                <tr key={row.id} className="hover:bg-[#EBEFF4]/50">
                  <td className="py-1.5 px-2.5 font-mono text-[#475569]">{row.id}</td>
                  {dataset.features.map((f) => (
                    <td key={f} className="py-1.5 px-2.5 text-[#030509]">{row.features[f]}</td>
                  ))}
                  <td
                    className={cx(
                      'py-1.5 px-2.5 font-mono font-semibold',
                      row.target === 'Yes' ? 'text-[#205089]' : 'text-[#030509]',
                    )}
                  >
                    {row.target}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <CollapsibleCodeBlock
          key={`init-${dataset.id}`}
          label={`Code tạo bảng dữ liệu ${dataset.shortLabel} (pandas)`}
          code={dataset.pandasInitCode}
          output={dataset.pandasInitOutput}
        />
      </div>
    );
  }

  if (mode === 'frequency') {
    return (
      <div className="my-5 space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          {!lockedDataset && <DatasetSwitcher datasetId={datasetId} onChange={setDatasetId} />}
          <div className="flex items-center gap-1.5 flex-wrap">
            {dataset.features.map((feat) => (
              <button
                key={feat}
                type="button"
                onClick={() => setSelectedFeature(feat)}
                className={cx(
                  'px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer transition-colors',
                  theme.focusRing,
                  activeFeature === feat
                    ? 'bg-[#517FCB] text-white'
                    : 'bg-[#EBEFF4] text-[#172A43] hover:bg-[#CAD6E5]',
                )}
              >
                {feat}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
            <thead>
              <tr className="text-xs text-[#205089] bg-[#EBEFF4]">
                <th className="py-2 px-2.5 font-semibold">{activeFeature} (v)</th>
                <th className="py-2 px-2.5 text-right font-mono">|S_v|</th>
                <th className="py-2 px-2.5 text-right font-mono">Yes</th>
                <th className="py-2 px-2.5 text-right font-mono">No</th>
                <th className="py-2 px-2.5 text-center font-mono">P(v)</th>
                <th className="py-2 px-2.5 text-center font-mono">P(Yes | v)</th>
                <th className="py-2 px-2.5 text-center font-mono">P(No | v)</th>
              </tr>
            </thead>
            <tbody>
              {featureStats.groups.map((g) => (
                <tr key={g.value} className="hover:bg-[#EBEFF4]/40">
                  <td className="py-2.5 px-2.5 font-medium text-[#030509]">{g.value}</td>
                  <td className="py-2.5 px-2.5 text-right font-mono text-[#030509]">{g.total}</td>
                  <td className="py-2.5 px-2.5 text-right font-mono text-[#205089] font-semibold">{g.yes}</td>
                  <td className="py-2.5 px-2.5 text-right font-mono text-[#030509]">{g.no}</td>
                  <td className="py-2.5 px-2.5 text-center">
                    <InlineMath formula={`\\frac{${g.total}}{${nTotal}}`} />
                  </td>
                  <td className="py-2.5 px-2.5 text-center">
                    <InlineMath formula={`\\frac{${g.yes}}{${g.total}}`} />
                  </td>
                  <td className="py-2.5 px-2.5 text-center">
                    <InlineMath formula={`\\frac{${g.no}}{${g.total}}`} />
                  </td>
                </tr>
              ))}
              <tr className="font-semibold bg-[#EBEFF4]/60">
                <td className="py-2.5 px-2.5 text-[#205089]">Tổng (Root S)</td>
                <td className="py-2.5 px-2.5 text-right font-mono text-[#030509]">{nTotal}</td>
                <td className="py-2.5 px-2.5 text-right font-mono text-[#205089]">{totalYes}</td>
                <td className="py-2.5 px-2.5 text-right font-mono text-[#030509]">{totalNo}</td>
                <td className="py-2.5 px-2.5 text-center">
                  <InlineMath formula={`\\frac{${nTotal}}{${nTotal}}`} />
                </td>
                <td className="py-2.5 px-2.5 text-center">
                  <InlineMath formula={`\\frac{${totalYes}}{${nTotal}}`} />
                </td>
                <td className="py-2.5 px-2.5 text-center">
                  <InlineMath formula={`\\frac{${totalNo}}{${nTotal}}`} />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-1 text-xs sm:text-[13px] text-[#030509] leading-relaxed">
          <div className="font-semibold text-[#205089]">Checklist tránh đếm sót</div>
          <ul className="list-disc pl-5 space-y-1">
            <li>Tổng cột <InlineMath formula="|S_v|" /> của mọi feature bằng <InlineMath formula={`N = ${nTotal}`} />.</li>
            <li>Tổng <code>Yes = {totalYes}</code>, <code>No = {totalNo}</code> không đổi ở mọi feature.</li>
            <li>Tổng <InlineMath formula="P(v) = 1" /> và trên từng dòng <InlineMath formula="P(\text{Yes} \mid v) + P(\text{No} \mid v) = 1" />.</li>
            <li>Khi đếm tay, đếm nhóm ít dòng nhất trước (<code>{dataset.checklistRareValue}</code>: {dataset.checklistRareCount} dòng) và đánh dấu dòng đã đếm.</li>
          </ul>
        </div>

        <CollapsibleCodeBlock
          key={`ct-${dataset.id}`}
          label="Code kiểm chứng bảng đếm & xác suất có điều kiện"
          code={dataset.crosstabCode}
          output={dataset.crosstabOutput}
        />
      </div>
    );
  }

  if (mode === 'entropy-root') {
    const rootTex = `H(S) = -\\frac{${totalYes}}{${nTotal}}\\log_2\\frac{${totalYes}}{${nTotal}} - \\frac{${totalNo}}{${nTotal}}\\log_2\\frac{${totalNo}}{${nTotal}} \\approx ${rootH.toFixed(3)}\\text{ bits}`;
    return (
      <div className="my-5 space-y-4">
        {!lockedDataset && <DatasetSwitcher datasetId={datasetId} onChange={setDatasetId} />}

        <div className="space-y-2 text-sm text-[#030509]">
          <div className="font-semibold text-[#205089]">
            Tính Entropy tại Root Node ({dataset.shortLabel})
          </div>
          <p className="text-xs sm:text-[13px] leading-relaxed">
            Từ hàng tổng bảng tần suất (<InlineMath formula={`N = ${nTotal}`} />, <code>{totalYes} Yes</code>, <code>{totalNo} No</code>):
          </p>
          <BlockMath formula={rootTex} />
        </div>
      </div>
    );
  }

  if (mode === 'entropy-feature') {
    const condFormula = featureStats.groups
      .map((g) => `\\frac{${g.total}}{${nTotal}} \\cdot ${g.h.toFixed(3)}`)
      .join(' + ');

    return (
      <div className="my-5 space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          {!lockedDataset && <DatasetSwitcher datasetId={datasetId} onChange={setDatasetId} />}
          <div className="flex items-center gap-1.5 flex-wrap">
            {dataset.features.map((feat) => (
              <button
                key={feat}
                type="button"
                onClick={() => setSelectedFeature(feat)}
                className={cx(
                  'px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer transition-colors',
                  theme.focusRing,
                  activeFeature === feat
                    ? 'bg-[#517FCB] text-white'
                    : 'bg-[#EBEFF4] text-[#172A43] hover:bg-[#CAD6E5]',
                )}
              >
                {feat}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
            <thead>
              <tr className="text-xs text-[#205089] bg-[#EBEFF4]">
                <th className="py-2 px-2.5 font-semibold">{activeFeature} (v)</th>
                <th className="py-2 px-2.5 text-right font-mono">Yes / No</th>
                <th className="py-2 px-2.5 text-center font-mono">Trọng số P(v)</th>
                <th className="py-2 px-2.5 text-right font-mono">H(S_v)</th>
                <th className="py-2 px-2.5 text-right font-mono">P(v) · H(S_v)</th>
              </tr>
            </thead>
            <tbody>
              {featureStats.groups.map((g) => (
                <tr key={g.value} className="hover:bg-[#EBEFF4]/40">
                  <td className="py-2 px-2.5 font-medium text-[#030509]">{g.value}</td>
                  <td className="py-2 px-2.5 text-right font-mono text-[#030509]">
                    {g.yes} / {g.no}
                  </td>
                  <td className="py-2 px-2.5 text-center">
                    <InlineMath formula={`\\frac{${g.total}}{${nTotal}}`} />
                  </td>
                  <td className="py-2 px-2.5 text-right font-mono font-semibold text-[#205089]">
                    {g.h.toFixed(3)}
                    {g.h === 0 ? ' (Leaf)' : ''}
                  </td>
                  <td className="py-2 px-2.5 text-right font-mono text-[#030509]">
                    {g.weightedH.toFixed(3)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <BlockMath
          formula={`H(S \\mid \\text{${activeFeature}}) = ${condFormula} = ${featureStats.condH.toFixed(3)}\\text{ bits}`}
        />

        <CollapsibleCodeBlock
          key={`ent-${dataset.id}`}
          label="Code kiểm chứng Entropy gốc H(S) và H(S | A)"
          code={dataset.entropyCode}
          output={dataset.entropyOutput}
        />
      </div>
    );
  }

  // mode === 'ig'
  const trace = dataset.predictTrace(testVals);
  return (
    <div className="my-5 space-y-5">
      {!lockedDataset && <DatasetSwitcher datasetId={datasetId} onChange={setDatasetId} />}

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
          <thead>
            <tr className="text-xs text-[#205089] bg-[#EBEFF4]">
              <th className="py-2 px-2.5 font-mono">Hạng</th>
              <th className="py-2 px-2.5 font-semibold">Feature A</th>
              <th className="py-2 px-2.5 text-right font-mono">H(S)</th>
              <th className="py-2 px-2.5 text-right font-mono">H(S | A)</th>
              <th className="py-2 px-2.5 text-right font-mono">IG(S, A)</th>
              <th className="py-2 px-2.5 font-semibold">Kết luận</th>
            </tr>
          </thead>
          <tbody>
            {ranking.map((r, idx) => (
              <tr key={r.feat} className={idx === 0 ? 'bg-[#EBEFF4]/70' : ''}>
                <td className="py-2 px-2.5 font-mono text-[#475569]">#{idx + 1}</td>
                <td className="py-2 px-2.5 font-semibold text-[#030509]">{r.feat}</td>
                <td className="py-2 px-2.5 font-mono text-right text-[#030509]">{rootH.toFixed(3)}</td>
                <td className="py-2 px-2.5 font-mono text-right text-[#030509]">{r.condH.toFixed(3)}</td>
                <td className="py-2 px-2.5 font-mono text-right font-bold text-[#205089]">
                  {r.ig.toFixed(3)}
                </td>
                <td className="py-2 px-2.5 text-xs">
                  {idx === 0 ? (
                    <span className="font-semibold text-[#205089]">Chọn làm Root Node</span>
                  ) : (
                    <span className="text-[#475569]">Xét ở tầng dưới</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#205089]">
          Suy luận mẫu mới ({dataset.shortLabel})
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          {dataset.testFeaturesToShow.map((feat) => (
            <div key={feat}>
              <label className="block text-[#475569] font-medium mb-1">
                {feat}
                <select
                  value={testVals[feat] ?? dataset.featureOptions[feat][0]}
                  onChange={(e) => setTestVals((prev) => ({ ...prev, [feat]: e.target.value }))}
                  className={cx(
                    'mt-1 w-full rounded-lg bg-[#EBEFF4] px-2.5 py-1.5 text-[#030509]',
                    theme.focusRing,
                  )}
                >
                  {dataset.featureOptions[feat].map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="font-mono text-[#030509]">{trace.path}</span>
          <span className="font-semibold text-[#172A43]">
            Dự đoán {dataset.targetCol} ={' '}
            <span className={trace.result === 'Yes' ? 'text-[#205089]' : 'text-[#9F3450]'}>
              {trace.result}
            </span>
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <CollapsibleCodeBlock
          key={`ig-${dataset.id}`}
          label="Code kiểm chứng xếp hạng Information Gain"
          code={dataset.igCode}
          output={dataset.igOutput}
        />
        <CollapsibleCodeBlock
          key={`sk-${dataset.id}`}
          label="Code kiểm chứng cây ID3 hoàn chỉnh (scikit-learn)"
          code={dataset.sklearnCode}
          output={dataset.sklearnOutput}
        />
      </div>
    </div>
  );
}

type RootIntuitionCaseId = 'pure-branch' | 'imbalance' | 'id-trap';

type RootIntuitionFeature = {
  id: string;
  label: string;
  branches: { value: string; yes: number; no: number }[];
  feedback: string;
  isCorrect: boolean;
};

const ROOT_INTUITION_CASES: Record<
  RootIntuitionCaseId,
  {
    prompt: string;
    hint: string;
    features: RootIntuitionFeature[];
  }
> = {
  'pure-branch': {
    prompt: 'Tập dữ liệu có 12 mẫu (6 Yes, 6 No). Không cần bấm máy tính Gini hay Entropy, đặc trưng nào nên chọn làm Root Node?',
    hint: 'Ưu tiên đặc trưng tạo được nhánh thuần nhất 100% (chỉ toàn Yes hoặc toàn No), đồng thời loại ngay đặc trưng chia 50/50.',
    features: [
      {
        id: 'A',
        label: 'A — Đặt lịch trước',
        branches: [
          { value: 'Yes', yes: 3, no: 3 },
          { value: 'No', yes: 3, no: 3 },
        ],
        feedback: 'Chưa đúng: cả hai nhánh của A đều chia đúng 50/50 (3 Yes, 3 No), nên Information Gain = 0 và không giúp tách lớp nào.',
        isCorrect: false,
      },
      {
        id: 'B',
        label: 'B — Thành viên VIP',
        branches: [
          { value: 'Yes', yes: 5, no: 0 },
          { value: 'No', yes: 1, no: 6 },
        ],
        feedback: 'Chính xác! Nhánh VIP = Yes thuần khiết 100% (5 Yes, 0 No), còn nhánh No lệch rất mạnh (1 Yes, 6 No) nên B chắc chắn là Root Node tốt nhất.',
        isCorrect: true,
      },
      {
        id: 'C',
        label: 'C — Cuối tuần',
        branches: [
          { value: 'Yes', yes: 4, no: 2 },
          { value: 'No', yes: 2, no: 4 },
        ],
        feedback: 'Chưa tối ưu: C có tách được nhãn nhưng cả hai nhánh vẫn lẫn khá nhiều (4/2 và 2/4), kém hơn hẳn B vốn có một nhánh thuần 5/0.',
        isCorrect: false,
      },
    ],
  },
  imbalance: {
    prompt: 'Tập dữ liệu có 10 mẫu (5 Yes, 5 No), không có đặc trưng nào tạo nhánh thuần 100%. Hãy đoán nhanh Root Node tốt nhất.',
    hint: 'Loại đặc trưng có mọi nhánh 50/50 trước, rồi chọn đặc trưng tạo sự chênh lệch Yes/No mạnh nhất ở các nhánh.',
    features: [
      {
        id: 'X',
        label: 'X — Màu sắc',
        branches: [
          { value: 'Đỏ', yes: 2, no: 2 },
          { value: 'Xanh', yes: 3, no: 3 },
        ],
        feedback: 'Chưa đúng: cả hai nhánh Đỏ (2/2) và Xanh (3/3) đều có tỷ lệ 50/50 — độ hỗn loạn giữ nguyên cực đại.',
        isCorrect: false,
      },
      {
        id: 'Y',
        label: 'Y — Có khuyến mãi',
        branches: [
          { value: 'Có', yes: 4, no: 1 },
          { value: 'Không', yes: 1, no: 4 },
        ],
        feedback: 'Chính xác! Y tách hai nhánh lệch mạnh 80/20 (4/1 và 1/4), giảm độ hỗn loạn nhiều hơn hẳn Z (60/40) và X (50/50).',
        isCorrect: true,
      },
      {
        id: 'Z',
        label: 'Z — Giao nhanh',
        branches: [
          { value: 'Có', yes: 3, no: 2 },
          { value: 'Không', yes: 2, no: 3 },
        ],
        feedback: 'Chưa tối ưu: Z chỉ lệch nhẹ 60/40 (3/2 và 2/3), vẫn hỗn loạn hơn nhiều so với Y (4/1 và 1/4).',
        isCorrect: false,
      },
    ],
  },
  'id-trap': {
    prompt: 'Một bảng 8 đơn hàng (4 Yes, 4 No) có 3 cột sau. Cẩn thận: bạn sẽ chọn cột nào làm Root Node?',
    hint: 'Hãy kiểm tra xem có cột định danh High-Cardinality (mỗi giá trị chỉ xuất hiện 1 lần) gây overfitting hay không!',
    features: [
      {
        id: 'ID',
        label: 'Order ID (#001..#008)',
        branches: [
          { value: '#001..#004 (4 nhánh)', yes: 1, no: 0 },
          { value: '#005..#008 (4 nhánh)', yes: 0, no: 1 },
        ],
        feedback: 'Bẫy High-Cardinality! Mỗi Order ID chỉ khớp đúng 1 mẫu nên mọi nhánh đều có vẻ thuần 100%, nhưng hoàn toàn vô dụng khi gặp đơn hàng #009 mới.',
        isCorrect: false,
      },
      {
        id: 'Area',
        label: 'Khu vực giao hàng',
        branches: [
          { value: 'Nội thành', yes: 3, no: 1 },
          { value: 'Ngoại thành', yes: 1, no: 3 },
        ],
        feedback: 'Chính xác! Sau khi loại bỏ cột định danh Order ID và cột Thanh toán chia 50/50, Khu vực là đặc trưng có ý nghĩa phân tách tốt nhất (3/1 và 1/3).',
        isCorrect: true,
      },
      {
        id: 'Pay',
        label: 'Hình thức thanh toán',
        branches: [
          { value: 'Thẻ', yes: 2, no: 2 },
          { value: 'Tiền mặt', yes: 2, no: 2 },
        ],
        feedback: 'Chưa đúng: cả hai nhánh Thẻ và Tiền mặt đều chia đều 2 Yes, 2 No (50/50), không có giá trị phân loại.',
        isCorrect: false,
      },
    ],
  },
};

export function DtRootIntuitionPractice({ caseId }: { caseId: RootIntuitionCaseId }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const spec = ROOT_INTUITION_CASES[caseId];
  const chosen = spec.features.find((f) => f.id === selectedId) ?? null;

  return (
    <div className="my-5 space-y-4 rounded-2xl border border-[#B8C8DA] bg-white p-5 shadow-sm">
      <div className="space-y-1">
        <p className="text-sm font-semibold text-[#172A43]">{spec.prompt}</p>
        <p className="text-xs text-[#475569]">Gợi ý: {spec.hint}</p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {spec.features.map((feat) => {
          const isPicked = selectedId === feat.id;
          const borderClass = isPicked
            ? feat.isCorrect
              ? 'border-[#2E8A5A] bg-[#ECFDF5] ring-2 ring-[#2E8A5A]/25'
              : 'border-[#DC2626] bg-[#FEF2F2] ring-2 ring-[#DC2626]/20'
            : 'border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#205089] hover:bg-[#EFF3F8]';
          return (
            <button
              key={feat.id}
              type="button"
              onClick={() => setSelectedId(feat.id)}
              className={`rounded-xl border p-3.5 text-left transition ${borderClass}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#205089]">{feat.label}</span>
                <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-[#475569] border border-[#CBD5E1]">
                  Chọn
                </span>
              </div>
              <div className="mt-2.5 space-y-1.5">
                {feat.branches.map((b) => (
                  <div
                    key={b.value}
                    className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1 text-xs border border-[#E2E8F0]"
                  >
                    <span className="font-medium text-[#172A43]">{b.value}</span>
                    <span className="font-mono font-semibold text-[#172A43]">
                      <span className="text-[#2E8A5A]">{b.yes} Yes</span> · <span className="text-[#DC2626]">{b.no} No</span>
                    </span>
                  </div>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {chosen && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm leading-relaxed ${
            chosen.isCorrect
              ? 'border-[#2E8A5A] bg-[#ECFDF5] text-[#14532D]'
              : 'border-[#FCA5A5] bg-[#FEF2F2] text-[#7F1D1D]'
          }`}
        >
          {chosen.feedback}
        </div>
      )}
    </div>
  );
}
