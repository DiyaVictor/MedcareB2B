export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  condition: string;
  status: 'Stable' | 'Critical' | 'Recovering' | 'Discharged';
  doctor: string;
  admissionDate: string;
  ward: string;
  room: string;
  phone: string;
  email: string;
  bloodType: string;
  lastVisit: string;
  nextAppointment: string;
  avatar?: string;
  insurance: string;
  alerts: string[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'alert' | 'info' | 'success' | 'warning';
  timestamp: string;
  read: boolean;
  patientId?: string;
}

export interface DashboardStats {
  totalPatients: number;
  criticalPatients: number;
  appointmentsToday: number;
  bedOccupancyRate: number;
  admissionsThisWeek: number;
  dischargesThisWeek: number;
  avgStayDays: number;
  staffOnDuty: number;
}

export interface AnalyticsData {
  month: string;
  admissions: number;
  discharges: number;
  revenue: number;
}

export interface DepartmentData {
  name: string;
  patients: number;
  capacity: number;
}

export type ViewMode = 'grid' | 'list';
