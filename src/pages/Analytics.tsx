import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
} from 'recharts';
import { MOCK_ANALYTICS, MOCK_DEPARTMENTS, MOCK_PATIENTS } from '../data/mockData';
import { TrendingUp, Users, DollarSign, Activity } from 'lucide-react';

const PIE_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

const STATUS_DIST = [
  { name: 'Stable', value: MOCK_PATIENTS.filter((p) => p.status === 'Stable').length },
  { name: 'Recovering', value: MOCK_PATIENTS.filter((p) => p.status === 'Recovering').length },
  { name: 'Critical', value: MOCK_PATIENTS.filter((p) => p.status === 'Critical').length },
  { name: 'Discharged', value: MOCK_PATIENTS.filter((p) => p.status === 'Discharged').length },
];

const GENDER_DATA = [
  { name: 'Male', value: MOCK_PATIENTS.filter((p) => p.gender === 'Male').length },
  { name: 'Female', value: MOCK_PATIENTS.filter((p) => p.gender === 'Female').length },
];

const WARD_RADAR = MOCK_DEPARTMENTS.map((d) => ({
  dept: d.name.substring(0, 6),
  occupancy: Math.round((d.patients / d.capacity) * 100),
  fullName: d.name,
}));

const REVENUE_DATA = MOCK_ANALYTICS.map((d) => ({
  ...d,
  revenueK: Math.round(d.revenue / 1000),
}));

function MetricCard({
  icon: Icon,
  label,
  value,
  change,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  change: string;
  color: string;
}) {
  const isPositive = change.startsWith('+');
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2.5 rounded-lg ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
        <span
          className={`text-xs font-semibold px-2 py-1 rounded-full ${
            isPositive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
          }`}
        >
          {change}
        </span>
      </div>
      <p className="text-2xl font-bold text-slate-800">{value}</p>
      <p className="text-sm text-slate-500 mt-0.5">{label}</p>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { name: string; value: number; color: string }[]; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-lg text-sm">
      <p className="font-medium text-slate-700 mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: <span className="font-semibold">{p.value}</span>
        </p>
      ))}
    </div>
  );
};

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-800">Analytics & Insights</h2>
        <p className="text-sm text-slate-500">Hospital performance metrics · Last 6 months</p>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          icon={Users}
          label="Total Admissions"
          value="1,312"
          change="+12.4%"
          color="bg-blue-100 text-blue-600"
        />
        <MetricCard
          icon={TrendingUp}
          label="Patient Throughput"
          value="1,059"
          change="+8.1%"
          color="bg-emerald-100 text-emerald-600"
        />
        <MetricCard
          icon={DollarSign}
          label="Total Revenue"
          value="$2.6M"
          change="+15.3%"
          color="bg-violet-100 text-violet-600"
        />
        <MetricCard
          icon={Activity}
          label="Avg Occupancy"
          value="79%"
          change="-2.1%"
          color="bg-amber-100 text-amber-600"
        />
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Admissions vs Discharges bar */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-semibold text-slate-800 mb-1">Monthly Patient Volume</h3>
          <p className="text-xs text-slate-400 mb-4">Admissions vs. Discharges</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={MOCK_ANALYTICS} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="admissions" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Admissions" />
              <Bar dataKey="discharges" fill="#34d399" radius={[4, 4, 0, 0]} name="Discharges" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue trend */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-semibold text-slate-800 mb-1">Revenue Trend</h3>
          <p className="text-xs text-slate-400 mb-4">Monthly revenue in thousands (USD)</p>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={REVENUE_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}K`} />
              <Tooltip
                formatter={(v) => [`$${v}K`, 'Revenue']}
                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }}
              />
              <Line
                type="monotone"
                dataKey="revenueK"
                stroke="#8b5cf6"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#8b5cf6' }}
                activeDot={{ r: 6 }}
                name="Revenue"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient status pie */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-semibold text-slate-800 mb-1">Patient Status</h3>
          <p className="text-xs text-slate-400 mb-4">Current distribution</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={STATUS_DIST}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {STATUS_DIST.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '8px', fontSize: '12px' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-3">
            {STATUS_DIST.map((s, i) => (
              <div key={s.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: PIE_COLORS[i] }} />
                <span className="text-xs text-slate-600">
                  {s.name}: <strong>{s.value}</strong>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Gender split */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-semibold text-slate-800 mb-1">Gender Distribution</h3>
          <p className="text-xs text-slate-400 mb-4">Current patient population</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={GENDER_DATA}
                cx="50%"
                cy="50%"
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
                label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                labelLine={false}
              >
                <Cell fill="#3b82f6" />
                <Cell fill="#ec4899" />
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '8px', fontSize: '12px' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-3 justify-center">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-xs text-slate-600">Male: <strong>{GENDER_DATA[0].value}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-pink-500" />
              <span className="text-xs text-slate-600">Female: <strong>{GENDER_DATA[1].value}</strong></span>
            </div>
          </div>
        </div>

        {/* Department radar */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-semibold text-slate-800 mb-1">Ward Occupancy Radar</h3>
          <p className="text-xs text-slate-400 mb-4">% capacity by department</p>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={WARD_RADAR}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="dept" tick={{ fontSize: 10, fill: '#64748b' }} />
              <Radar
                name="Occupancy"
                dataKey="occupancy"
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.2}
                strokeWidth={2}
              />
              <Tooltip
                contentStyle={{ borderRadius: '8px', fontSize: '12px' }}
                formatter={(v) => [`${v}%`, 'Occupancy']}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Department table */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h3 className="font-semibold text-slate-800 mb-4">Department Performance</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                {['Department', 'Patients', 'Capacity', 'Occupancy', 'Status'].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider pb-3 pr-4">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {MOCK_DEPARTMENTS.map((dept) => {
                const pct = Math.round((dept.patients / dept.capacity) * 100);
                const status =
                  pct >= 90 ? { label: 'Near Capacity', cls: 'bg-red-100 text-red-700' }
                  : pct >= 75 ? { label: 'High Load', cls: 'bg-amber-100 text-amber-700' }
                  : { label: 'Available', cls: 'bg-emerald-100 text-emerald-700' };
                const barColor = pct >= 90 ? 'bg-red-500' : pct >= 75 ? 'bg-amber-500' : 'bg-emerald-500';
                return (
                  <tr key={dept.name} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 pr-4 font-medium text-slate-800">{dept.name}</td>
                    <td className="py-3 pr-4 text-slate-600">{dept.patients}</td>
                    <td className="py-3 pr-4 text-slate-600">{dept.capacity}</td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-slate-100 rounded-full h-1.5">
                          <div className={`h-1.5 rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-xs text-slate-500">{pct}%</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${status.cls}`}>
                        {status.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
