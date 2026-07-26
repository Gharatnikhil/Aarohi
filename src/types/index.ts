export type UserRole = 'director' | 'staff' | 'patient';

export interface Doctor {
  id: string;
  name: string;
  speciality: string;
  experienceYears: number;
  rating: number;
  availableDays: string[];
  slots: string[];
  avatar: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  bloodGroup: string;
  email: string;
  avatar: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  speciality: string;
  date: string;
  time: string;
  consultationType: 'In-Person' | 'Teleconsultation';
  status: 'Confirmed' | 'Waiting' | 'Scheduled' | 'Completed' | 'Cancelled';
  reason: string;
  symptoms?: string;
  notes?: string;
  createdAt: string;
}

export interface PrescriptionItem {
  medicineName: string;
  dosage: string; // e.g., "1 tab - 500mg"
  frequency: string; // e.g., "Twice a day (After food)"
  duration: string; // e.g., "7 days"
  timing: ('Morning' | 'Afternoon' | 'Evening' | 'Night')[];
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  speciality: string;
  date: string;
  type: 'Prescription' | 'Lab Report' | 'Diagnosis Note' | 'Vaccination';
  title: string;
  diagnosis?: string;
  prescriptions?: PrescriptionItem[];
  reportSummary?: string;
  vitals?: {
    bloodPressure?: string;
    heartRate?: number;
    spO2?: number;
    temperature?: string;
    weightKg?: number;
  };
  fileAttachmentName?: string;
}

export interface MedicationReminder {
  id: string;
  patientId: string;
  medicineName: string;
  dosage: string;
  timeOfDay: 'Morning' | 'Afternoon' | 'Evening' | 'Night';
  scheduledTime: string; // e.g., "08:00 AM"
  instructions: string;
  pillsRemaining: number;
  totalPills: number;
  doctorName: string;
  statusToday: 'Taken' | 'Pending' | 'Skipped';
  lastTakenTime?: string;
}

export interface StaffTask {
  id: string;
  staffName: string;
  staffRole: string;
  taskTitle: string;
  category: 'Inventory' | 'Patient Records' | 'Medication Batch' | 'Sterilization' | 'Consultation Prep' | 'Lab Sample';
  priority: 'High' | 'Medium' | 'Normal';
  status: 'Pending' | 'In Progress' | 'Completed';
  progressPercentage: number;
  loggedTime: string;
  completedTime?: string;
  notes?: string;
}

export interface DailyMetric {
  dailyBookings: number;
  pendingReminders: number;
  staffProductivityPct: number;
  patientSatisfactionRating: number;
}
