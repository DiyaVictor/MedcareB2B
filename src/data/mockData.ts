import type { Patient, Notification, DashboardStats, AnalyticsData, DepartmentData } from '../types';

export const MOCK_PATIENTS: Patient[] = [
  { id: 'P001', name: 'Sarah Johnson', age: 52, gender: 'Female', condition: 'Hypertension', status: 'Stable', doctor: 'Dr. Michael Chen', admissionDate: '2026-04-15', ward: 'Cardiology', room: '301A', phone: '+1 (555) 234-5678', email: 'sarah.j@email.com', bloodType: 'A+', lastVisit: '2026-04-25', nextAppointment: '2026-05-10', insurance: 'BlueCross BlueShield', alerts: [] },
  { id: 'P002', name: 'Robert Martinez', age: 67, gender: 'Male', condition: 'Type 2 Diabetes', status: 'Recovering', doctor: 'Dr. Emily Walsh', admissionDate: '2026-04-10', ward: 'Endocrinology', room: '215B', phone: '+1 (555) 345-6789', email: 'r.martinez@email.com', bloodType: 'O+', lastVisit: '2026-04-22', nextAppointment: '2026-05-05', insurance: 'Aetna', alerts: ['Blood sugar elevated'] },
  { id: 'P003', name: 'Jennifer Lee', age: 34, gender: 'Female', condition: 'Appendicitis', status: 'Critical', doctor: 'Dr. James Thompson', admissionDate: '2026-04-28', ward: 'Surgery', room: '412C', phone: '+1 (555) 456-7890', email: 'j.lee@email.com', bloodType: 'B-', lastVisit: '2026-04-28', nextAppointment: '2026-05-01', insurance: 'UnitedHealth', alerts: ['Post-op monitoring required', 'Fever monitoring'] },
  { id: 'P004', name: 'William Davis', age: 78, gender: 'Male', condition: 'COPD', status: 'Stable', doctor: 'Dr. Rachel Kim', admissionDate: '2026-04-20', ward: 'Pulmonology', room: '318D', phone: '+1 (555) 567-8901', email: 'w.davis@email.com', bloodType: 'AB+', lastVisit: '2026-04-26', nextAppointment: '2026-05-12', insurance: 'Medicare', alerts: [] },
  { id: 'P005', name: 'Maria Garcia', age: 45, gender: 'Female', condition: 'Rheumatoid Arthritis', status: 'Recovering', doctor: 'Dr. Daniel Park', admissionDate: '2026-04-18', ward: 'Rheumatology', room: '226A', phone: '+1 (555) 678-9012', email: 'm.garcia@email.com', bloodType: 'O-', lastVisit: '2026-04-24', nextAppointment: '2026-05-08', insurance: 'Cigna', alerts: [] },
  { id: 'P006', name: 'Thomas Wilson', age: 61, gender: 'Male', condition: 'Coronary Artery Disease', status: 'Critical', doctor: 'Dr. Michael Chen', admissionDate: '2026-04-27', ward: 'Cardiology', room: '305B', phone: '+1 (555) 789-0123', email: 't.wilson@email.com', bloodType: 'A-', lastVisit: '2026-04-28', nextAppointment: '2026-05-02', insurance: 'BlueCross BlueShield', alerts: ['Cardiac monitoring', 'Low BP alert'] },
  { id: 'P007', name: 'Linda Brown', age: 29, gender: 'Female', condition: 'Migraine', status: 'Discharged', doctor: 'Dr. Susan Patel', admissionDate: '2026-04-12', ward: 'Neurology', room: '-', phone: '+1 (555) 890-1234', email: 'l.brown@email.com', bloodType: 'B+', lastVisit: '2026-04-15', nextAppointment: '2026-06-01', insurance: 'Humana', alerts: [] },
  { id: 'P008', name: 'Charles Anderson', age: 55, gender: 'Male', condition: 'Kidney Stones', status: 'Stable', doctor: 'Dr. Kevin Nguyen', admissionDate: '2026-04-22', ward: 'Urology', room: '140A', phone: '+1 (555) 901-2345', email: 'c.anderson@email.com', bloodType: 'AB-', lastVisit: '2026-04-27', nextAppointment: '2026-05-15', insurance: 'Aetna', alerts: ['Hydration monitoring'] },
  { id: 'P009', name: 'Patricia Taylor', age: 72, gender: 'Female', condition: 'Osteoporosis', status: 'Stable', doctor: 'Dr. Daniel Park', admissionDate: '2026-04-16', ward: 'Orthopedics', room: '275C', phone: '+1 (555) 012-3456', email: 'p.taylor@email.com', bloodType: 'O+', lastVisit: '2026-04-25', nextAppointment: '2026-05-20', insurance: 'Medicare', alerts: [] },
  { id: 'P010', name: 'James Jackson', age: 41, gender: 'Male', condition: 'Acute Pancreatitis', status: 'Critical', doctor: 'Dr. Emily Walsh', admissionDate: '2026-04-26', ward: 'Gastroenterology', room: '190B', phone: '+1 (555) 123-4567', email: 'j.jackson@email.com', bloodType: 'A+', lastVisit: '2026-04-28', nextAppointment: '2026-05-03', insurance: 'UnitedHealth', alerts: ['NPO status', 'IV fluid monitoring'] },
  { id: 'P011', name: 'Barbara White', age: 38, gender: 'Female', condition: 'Asthma', status: 'Recovering', doctor: 'Dr. Rachel Kim', admissionDate: '2026-04-19', ward: 'Pulmonology', room: '320A', phone: '+1 (555) 234-5670', email: 'b.white@email.com', bloodType: 'B+', lastVisit: '2026-04-26', nextAppointment: '2026-05-07', insurance: 'Cigna', alerts: [] },
  { id: 'P012', name: 'David Harris', age: 84, gender: 'Male', condition: 'Heart Failure', status: 'Critical', doctor: 'Dr. Michael Chen', admissionDate: '2026-04-25', ward: 'Cardiology', room: '310C', phone: '+1 (555) 345-6780', email: 'd.harris@email.com', bloodType: 'O-', lastVisit: '2026-04-28', nextAppointment: '2026-05-01', insurance: 'Medicare', alerts: ['Daily weight monitoring', 'Fluid restriction'] },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'N001', title: 'Critical Patient Alert', message: 'Jennifer Lee (P003) requires immediate attention. Post-op complications detected.', type: 'alert', timestamp: '2026-04-29T08:32:00', read: false, patientId: 'P003' },
  { id: 'N002', title: 'Appointment Reminder', message: '5 patients have appointments scheduled for today.', type: 'info', timestamp: '2026-04-29T08:00:00', read: false },
  { id: 'N003', title: 'Lab Results Ready', message: 'Blood panel results for Robert Martinez are now available.', type: 'success', timestamp: '2026-04-29T07:45:00', read: true, patientId: 'P002' },
  { id: 'N004', title: 'Bed Capacity Warning', message: 'Cardiology ward is at 92% capacity. Consider patient transfers.', type: 'warning', timestamp: '2026-04-28T18:00:00', read: true },
  { id: 'N005', title: 'Medication Alert', message: 'Thomas Wilson (P006) is due for cardiac medication in 30 minutes.', type: 'alert', timestamp: '2026-04-29T09:00:00', read: false, patientId: 'P006' },
];

export const MOCK_STATS: DashboardStats = {
  totalPatients: 248,
  criticalPatients: 12,
  appointmentsToday: 34,
  bedOccupancyRate: 78,
  admissionsThisWeek: 47,
  dischargesThisWeek: 39,
  avgStayDays: 4.2,
  staffOnDuty: 86,
};

export const MOCK_ANALYTICS: AnalyticsData[] = [
  { month: 'Nov', admissions: 198, discharges: 185, revenue: 420000 },
  { month: 'Dec', admissions: 215, discharges: 202, revenue: 480000 },
  { month: 'Jan', admissions: 187, discharges: 190, revenue: 395000 },
  { month: 'Feb', admissions: 223, discharges: 215, revenue: 512000 },
  { month: 'Mar', admissions: 241, discharges: 228, revenue: 548000 },
  { month: 'Apr', admissions: 248, discharges: 39, revenue: 260000 },
];

export const MOCK_DEPARTMENTS: DepartmentData[] = [
  { name: 'Cardiology', patients: 42, capacity: 50 },
  { name: 'Pulmonology', patients: 28, capacity: 35 },
  { name: 'Neurology', patients: 31, capacity: 40 },
  { name: 'Surgery', patients: 38, capacity: 45 },
  { name: 'Orthopedics', patients: 25, capacity: 30 },
  { name: 'Gastroenterology', patients: 19, capacity: 25 },
  { name: 'Endocrinology', patients: 22, capacity: 30 },
  { name: 'Urology', patients: 15, capacity: 20 },
];
