import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, Cell, LabelList,
} from 'recharts';
import { PROVIDERS, LINE_ITEMS } from '../data/pricing';
import { fmt } from '../utils/calculations';

const ITEM_COLORS = {
  vm:       '#58a6ff',
  storage:  '#3fb950',
  egress:   '#d29922',
  database: '#bc8cff',
};

const ITEM_LABELS = {
  vm:       'VMs',
  storage:  'Storage',
  egress:   'Egress',
  database: 'Database',
};

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const total = payload.reduce((s, e) => s + (e.value || 0), 0);
  return (
    <div className="chart-tooltip">
      <p className="tooltip-title">{label}</p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="tooltip-row">
          <span className="tooltip-dot" style={{ background: entry.fill }} />
          <span className="tooltip-name">{ITEM_LABELS[entry.dataKey]}</span>
          <span className="tooltip-value">{fmt(entry.value)}</span>
        </div>
      ))}
      <div className="tooltip-total">
        <span>Total</span>
        <span>{fmt(total)}</span>
      </div>
    </div>
  );
}

function CustomBarLabel({ x, y, width, value }) {
  if (!value || value < 1) return null;
  return (
    <text
      x={x + width / 2}
      y={y - 6}
      textAnchor="middle"
      fill="#e6edf3"
      fontSize={12}
      fontWeight={600}
    >
      {fmt(value)}
    </text>
  );
}

export default function ComparisonChart({ costs, enabledItems }) {
  const chartData = Object.values(PROVIDERS).map((p) => ({
    name: p.name,
    ...LINE_ITEMS.reduce((acc, item) => {
      acc[item.id] = enabledItems[item.id] ? costs[p.id][item.id] : 0;
      return acc;
    }, {}),
    total: costs[p.id].total,
  }));

  const activeItems = LINE_ITEMS.filter((item) => enabledItems[item.id]);
  const maxVal = Math.max(...chartData.map((d) => d.total));
  const yMax = Math.ceil((maxVal * 1.25) / 100) * 100;

  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={chartData} margin={{ top: 28, right: 24, left: 16, bottom: 4 }} barCategoryGap="28%">
        <CartesianGrid vertical={false} stroke="#30363d" strokeDasharray="3 3" />
        <XAxis
          dataKey="name"
          axisLine={false}
          tickLine={false}
          tick={{ fill: '#8b949e', fontSize: 14, fontWeight: 600 }}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: '#8b949e', fontSize: 12 }}
          tickFormatter={(v) => `$${v}`}
          domain={[0, yMax]}
          width={64}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
        <Legend
          wrapperStyle={{ paddingTop: 16, fontSize: 12, color: '#8b949e' }}
          formatter={(value) => ITEM_LABELS[value] ?? value}
        />
        {activeItems.map((item, idx) => (
          <Bar
            key={item.id}
            dataKey={item.id}
            stackId="stack"
            fill={ITEM_COLORS[item.id]}
            radius={idx === activeItems.length - 1 ? [4, 4, 0, 0] : [0, 0, 0, 0]}
          >
            {idx === activeItems.length - 1 && (
              <LabelList dataKey="total" content={<CustomBarLabel />} />
            )}
          </Bar>
        ))}
        {activeItems.length === 0 && (
          <Bar dataKey="total" fill="#30363d" radius={[4, 4, 0, 0]} />
        )}
      </BarChart>
    </ResponsiveContainer>
  );
}
