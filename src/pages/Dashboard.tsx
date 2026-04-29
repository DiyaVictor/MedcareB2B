import { useNavigate } from 'react-router-dom';
import {
  Users,
  AlertTriangle,
  Calendar,
  BedDouble,
  TrendingUp,
  TrendingDown,
  UserCheck,
  Clock,
  ArrowRight,
  Activity,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useAppStore } from '../store/appStore';
import { MOCK_STATS, MOCK_PATIENTS, MOCK_ANALYTICS, MOCK_DEPARTMENTS } from '../data/mockData';
import { schedulePatientAlertNotification } from '../services/notifications';
import { format } from 'date-fns';

const STATUS_CONFIG = {
  Stable: { bg: 'bg-emerald-100', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  Recovering: { bg: 'bg-blue-100', text: 'text-blue-700', dot: 'bg-blue-500' },
  Critical: { bg: 'bg-red-100', text: 'text-red-700', dot: 'bg-red-500' },
  Discharged: { bg: 'bg-slate-100', text: 'text-slate-600', dot: 'bg-slate-400' },
};

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  trend,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  sub: string;
  trend?: 'up' | 'down';
  color: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2.5 rounded-lg ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
        {trend === 'up' && <TrendingUp className="w-4 h-4 text-emerald-500" />}
        {trend === 'down' && <TrendingDown className="w-4 h-4 text-red-500" />}
      </div>
      <p className="text-2xl font-bold text-slate-800">{value}</p>
      <p className="text-sm font-medium text-slate-600 mt-0.5">{label}</p>
      <p className="text-xs text-slate-400 mt-1">{sub}</p>
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { addNotification } = useAppStore();
  const stats = MOCK_STATS;
  const criticalPatients = MOCK_PATIENTS.filter((p) => p.status === 'Critical');

  const triggerTestAlert = () => {
    const patient = criticalPatients[0];
    if (patient) {
      schedulePatientAlertNotification(patient.name, 'Vital signs require immediate attention');
      addNotification({
        title: 'Live Alert Triggered',
        message: `Test alert sent for ${patient.name}`,
        type: 'alert',
        patientId: patient.id,
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome bar */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Good morning, Admin</h2>
          <p className="text-sm text-slate-500">
            {format(new Date(), "EEEE, MMMM d")} · Here's your hospital overview
          </p>
        </div>
        <button
          onClick={triggerTestAlert}
          className="flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-200 text-red-700 text-sm font-medium rounded-lg hover:bg-red-100 transition-colors"
        >
          <Activity className="w-4 h-4" />
          Trigger Test Alert
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Users}
          label="Total Patients"
          value={stats.totalPatients}
          sub={`${stats.admissionsThisWeek} admitted this week`}
          trend="up"
          color="bg-blue-100 text-blue-600"
        />
        <StatCard
          icon={AlertTriangle}
          label="Critical Patients"
          value={stats.criticalPatients}
          sub="Requiring immediate care"
          trend="down"
          color="bg-red-100 text-red-600"
        />
        <StatCard
          icon={Calendar}
          label="Appointments Today"
          value={stats.appointmentsToday}
          sub="Scheduled consultations"
          trend="up"
          color="bg-purple-100 text-purple-600"
        />
        <StatCard
          icon={BedDouble}
          label="Bed Occupancy"
          value={`${stats.bedOccupancyRate}%`}
          sub="Across all wards"
          color="bg-amber-100 text-amber-600"
        />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={TrendingUp}
          label="Admissions (Week)"
          value={stats.admissionsThisWeek}
          sub="vs 41 last week"
          trend="up"
          color="bg-emerald-100 text-emerald-600"
        />
        <StatCard
          icon={TrendingDown}
          label="Discharges (Week)"
          value={stats.dischargesThisWeek}
          sub="vs 42 last week"
          trend="down"
          color="bg-sky-100 text-sky-600"
        />
        <StatCard
          icon={Clock}
          label="Avg Stay (Days)"
          value={stats.avgStayDays}
          sub="Per patient admission"
          color="bg-violet-100 text-violet-600"
        />
        <StatCard
          icon={UserCheck}
          label="Staff On Duty"
          value={stats.staffOnDuty}
          sub="Across all departments"
          color="bg-teal-100 text-teal-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Admissions trend */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-slate-800">Admissions & Discharges</h3>
              <p className="text-xs text-slate-400 mt-0.5">6-month trend</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-slate-500">Admissions</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                <span className="text-slate-500">Discharges</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={MOCK_ANALYTICS}>
              <defs>
                <linearGradient id="admGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="disGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34d399" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }}
              />
              <Area type="monotone" dataKey="admissions" stroke="#3b82f6" strokeWidth={2} fill="url(#admGrad)" dot={false} />
              <Area type="monotone" dataKey="discharges" stroke="#34d399" strokeWidth={2} fill="url(#disGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Department occupancy */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="font-semibold text-slate-800 mb-4">Department Occupancy</h3>
          <div className="space-y-3">
            {MOCK_DEPARTMENTS.slice(0, 6).map((dept) => {
              const pct = Math.round((dept.patients / dept.capacity) * 100);
              const color = pct >= 90 ? 'bg-red-500' : pct >= 75 ? 'bg-amber-500' : 'bg-emerald-500';
              return (
                <div key={dept.name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600 font-medium">{dept.name}</span>
                    <span className="text-slate-400">
                      {dept.patients}/{dept.capacity}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full ${color} transition-all`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Critical patients */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-slate-800">Critical Patients</h3>
            <p className="text-xs text-slate-400 mt-0.5">Requiring immediate attention</p>
          </div>
          <button
            onClick={() => navigate('/patients')}
            className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            View all <ArrowRight className="w-3 h-3" />
          </button>
        </div>
        <div className="divide-y divide-slate-50">
          {criticalPatients.map((p) => {
            const cfg = STATUS_CONFIG[p.status];
            return (
              <div
                key={p.id}
                className="flex items-center justify-between py-3 hover:bg-slate-50 -mx-5 px-5 transition-colors cursor-pointer"
                onClick={() => navigate('/patients')}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">
                      {p.name.split(' ').map((n) => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">{p.name}</p>
                    <p className="text-xs text-slate-400">
                      {p.condition} · {p.ward} · {p.room}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div>
                    <p className="text-xs text-right text-slate-500">{p.doctor}</p>
                    {p.alerts.length > 0 && (
                      <p className="text-xs text-right text-amber-600">{p.alerts[0]}</p>
                    )}
                  </div>
                  <span
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cfg.bg} ${cfg.text}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                    {p.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
