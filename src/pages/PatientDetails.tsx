import { useState, useMemo } from 'react';
import {
  LayoutGrid,
  List,
  Phone,
  Mail,
  Calendar,
  MapPin,
  Droplets,
  User,
  Filter,
  ChevronDown,
  Bell,
} from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { MOCK_PATIENTS } from '../data/mockData';
import type { Patient } from '../types';
import { schedulePatientAlertNotification } from '../services/notifications';

const STATUS_CONFIG = {
  Stable: { bg: 'bg-emerald-100', text: 'text-emerald-700', dot: 'bg-emerald-500', border: 'border-emerald-200' },
  Recovering: { bg: 'bg-blue-100', text: 'text-blue-700', dot: 'bg-blue-500', border: 'border-blue-200' },
  Critical: { bg: 'bg-red-100', text: 'text-red-700', dot: 'bg-red-500', border: 'border-red-200' },
  Discharged: { bg: 'bg-slate-100', text: 'text-slate-600', dot: 'bg-slate-400', border: 'border-slate-200' },
};

const AVATAR_GRADIENTS = [
  'from-blue-400 to-blue-600',
  'from-violet-400 to-violet-600',
  'from-emerald-400 to-emerald-600',
  'from-rose-400 to-rose-600',
  'from-amber-400 to-amber-600',
  'from-cyan-400 to-cyan-600',
];

function Avatar({ name, index, size = 'md' }: { name: string; index: number; size?: 'sm' | 'md' | 'lg' }) {
  const initials = name.split(' ').map((n) => n[0]).join('').substring(0, 2);
  const gradient = AVATAR_GRADIENTS[index % AVATAR_GRADIENTS.length];
  const sizeClass = size === 'sm' ? 'w-8 h-8 text-xs' : size === 'lg' ? 'w-14 h-14 text-lg' : 'w-10 h-10 text-sm';
  return (
    <div className={`${sizeClass} rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0`}>
      <span className="text-white font-bold">{initials}</span>
    </div>
  );
}

function PatientGridCard({ patient, index, onAlert }: { patient: Patient; index: number; onAlert: (p: Patient) => void }) {
  const cfg = STATUS_CONFIG[patient.status];
  return (
    <div className={`bg-white rounded-xl border ${patient.status === 'Critical' ? 'border-red-200' : 'border-slate-200'} p-5 hover:shadow-md transition-all group relative overflow-hidden`}>
      {patient.status === 'Critical' && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-red-500 to-red-300" />
      )}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <Avatar name={patient.name} index={index} size="lg" />
          <div>
            <h3 className="font-semibold text-slate-800 text-sm">{patient.name}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{patient.id}</p>
          </div>
        </div>
        <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cfg.bg} ${cfg.text} flex-shrink-0`}>
          <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
          {patient.status}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <User className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{patient.age} yrs · {patient.gender}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{patient.ward} · Room {patient.room}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Droplets className="w-3.5 h-3.5 flex-shrink-0" />
          <span>Blood Type: {patient.bloodType}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
          <span>Next: {patient.nextAppointment}</span>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-100">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-slate-700 truncate">{patient.condition}</span>
        </div>
        <p className="text-xs text-slate-400">{patient.doctor}</p>
      </div>

      {patient.alerts.length > 0 && (
        <div className="mt-3 pt-3 border-t border-red-100">
          {patient.alerts.map((a, i) => (
            <div key={i} className="flex items-center gap-1.5 text-xs text-red-600">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
              {a}
            </div>
          ))}
        </div>
      )}

      <button
        onClick={() => onAlert(patient)}
        className="mt-3 w-full py-1.5 text-xs font-medium text-slate-500 border border-slate-200 rounded-lg hover:bg-slate-50 hover:text-slate-700 transition-colors flex items-center justify-center gap-1"
      >
        <Bell className="w-3 h-3" />
        Send Alert
      </button>
    </div>
  );
}

function PatientListRow({ patient, index, onAlert }: { patient: Patient; index: number; onAlert: (p: Patient) => void }) {
  const cfg = STATUS_CONFIG[patient.status];
  return (
    <tr className="hover:bg-slate-50 transition-colors">
      <td className="py-3 px-4">
        <div className="flex items-center gap-3">
          <Avatar name={patient.name} index={index} size="sm" />
          <div>
            <p className="text-sm font-medium text-slate-800">{patient.name}</p>
            <p className="text-xs text-slate-400">{patient.id}</p>
          </div>
        </div>
      </td>
      <td className="py-3 px-4 text-sm text-slate-600">{patient.age} · {patient.gender}</td>
      <td className="py-3 px-4 text-sm text-slate-600">{patient.condition}</td>
      <td className="py-3 px-4">
        <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium w-fit ${cfg.bg} ${cfg.text}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
          {patient.status}
        </span>
      </td>
      <td className="py-3 px-4 text-sm text-slate-600">{patient.ward}</td>
      <td className="py-3 px-4 text-sm text-slate-600">{patient.room}</td>
      <td className="py-3 px-4 text-sm text-slate-500">{patient.doctor}</td>
      <td className="py-3 px-4">
        <div className="flex items-center gap-2">
          <a href={`tel:${patient.phone}`} className="p-1.5 rounded-md hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
            <Phone className="w-3.5 h-3.5" />
          </a>
          <a href={`mailto:${patient.email}`} className="p-1.5 rounded-md hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
            <Mail className="w-3.5 h-3.5" />
          </a>
          <button
            onClick={() => onAlert(patient)}
            className="p-1.5 rounded-md hover:bg-amber-50 text-slate-400 hover:text-amber-600 transition-colors"
          >
            <Bell className="w-3.5 h-3.5" />
          </button>
        </div>
      </td>
    </tr>
  );
}

const STATUS_FILTERS = ['All', 'Stable', 'Recovering', 'Critical', 'Discharged'];

export default function PatientDetails() {
  const { patientViewMode, setPatientViewMode, searchQuery, addNotification } = useAppStore();
  const [statusFilter, setStatusFilter] = useState('All');
  const [filterOpen, setFilterOpen] = useState(false);

  const filteredPatients = useMemo(() => {
    return MOCK_PATIENTS.filter((p) => {
      const matchesSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.condition.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.ward.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  const handleAlert = (patient: Patient) => {
    schedulePatientAlertNotification(patient.name, `Manual alert triggered for ${patient.condition} in ${patient.ward}`);
    addNotification({
      title: `Alert: ${patient.name}`,
      message: `Manual alert sent for patient in ${patient.ward}, Room ${patient.room}`,
      type: 'alert',
      patientId: patient.id,
    });
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Patient Registry</h2>
          <p className="text-sm text-slate-500">
            {filteredPatients.length} patient{filteredPatients.length !== 1 ? 's' : ''} found
            {statusFilter !== 'All' ? ` · ${statusFilter}` : ''}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Status filter */}
          <div className="relative">
            <button
              onClick={() => setFilterOpen((o) => !o)}
              className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <Filter className="w-3.5 h-3.5" />
              {statusFilter}
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {filterOpen && (
              <div className="absolute right-0 top-10 w-40 bg-white rounded-lg border border-slate-200 shadow-lg py-1 z-20">
                {STATUS_FILTERS.map((f) => (
                  <button
                    key={f}
                    onClick={() => { setStatusFilter(f); setFilterOpen(false); }}
                    className={`w-full text-left px-3 py-2 text-sm transition-colors ${
                      statusFilter === f ? 'bg-blue-50 text-blue-700 font-medium' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* View toggle */}
          <div className="flex items-center bg-slate-100 rounded-lg p-1">
            <button
              onClick={() => setPatientViewMode('grid')}
              className={`p-1.5 rounded-md transition-colors ${
                patientViewMode === 'grid'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
              title="Grid view"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setPatientViewMode('list')}
              className={`p-1.5 rounded-md transition-colors ${
                patientViewMode === 'list'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
              title="List view"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Status summary chips */}
      <div className="flex flex-wrap gap-2">
        {STATUS_FILTERS.slice(1).map((status) => {
          const count = MOCK_PATIENTS.filter((p) => p.status === status).length;
          const cfg = STATUS_CONFIG[status as keyof typeof STATUS_CONFIG];
          return (
            <button
              key={status}
              onClick={() => setStatusFilter(statusFilter === status ? 'All' : status)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                statusFilter === status
                  ? `${cfg.bg} ${cfg.text} ${cfg.border}`
                  : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
              {status}: {count}
            </button>
          );
        })}
      </div>

      {filteredPatients.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-16 text-center">
          <User className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">No patients found</p>
          <p className="text-slate-400 text-sm mt-1">Try adjusting your search or filter</p>
        </div>
      ) : patientViewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredPatients.map((patient, i) => (
            <PatientGridCard key={patient.id} patient={patient} index={i} onAlert={handleAlert} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[900px]">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  {['Patient', 'Age / Gender', 'Condition', 'Status', 'Ward', 'Room', 'Doctor', 'Actions'].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPatients.map((patient, i) => (
                  <PatientListRow key={patient.id} patient={patient} index={i} onAlert={handleAlert} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
