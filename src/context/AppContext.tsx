import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  UserRole,
  Appointment,
  MedicalRecord,
  MedicationReminder,
  StaffTask,
  Doctor,
  Patient,
} from '../types';
import {
  initialDoctors,
  initialPatients,
  initialAppointments,
  initialMedicalRecords,
  initialMedicationReminders,
  initialStaffTasks,
} from '../data/mockData';

interface AppContextType {
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedPatientId: string;
  setSelectedPatientId: (id: string) => void;
  
  doctors: Doctor[];
  patients: Patient[];
  
  appointments: Appointment[];
  addAppointment: (newAppt: Omit<Appointment, 'id' | 'createdAt'>) => Appointment;
  updateAppointmentStatus: (id: string, status: Appointment['status']) => void;
  
  medicalRecords: MedicalRecord[];
  addMedicalRecord: (newRec: Omit<MedicalRecord, 'id'>) => void;
  
  medicationReminders: MedicationReminder[];
  toggleReminderTaken: (id: string) => void;
  addMedicationReminder: (newMed: Omit<MedicationReminder, 'id' | 'statusToday'>) => void;
  
  staffTasks: StaffTask[];
  addStaffTask: (newTask: Omit<StaffTask, 'id' | 'loggedTime' | 'progressPercentage' | 'status'>) => void;
  updateTaskStatus: (id: string, status: StaffTask['status'], progress?: number) => void;
  
  toast: { message: string; type: 'success' | 'info' | 'warning' } | null;
  showToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
  clearToast: () => void;
  
  isAppointmentModalOpen: boolean;
  setIsAppointmentModalOpen: (open: boolean) => void;
  isTaskModalOpen: boolean;
  setIsTaskModalOpen: (open: boolean) => void;
  isReminderModalOpen: boolean;
  setIsReminderModalOpen: (open: boolean) => void;
  isMobileSidebarOpen: boolean;
  setIsMobileSidebarOpen: (open: boolean) => void;
  toggleMobileSidebar: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY_PREFIX = 'aarohi_care_center_v1_';

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentRole, setCurrentRoleState] = useState<UserRole>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_PREFIX + 'role');
    return (saved as UserRole) || 'director';
  });

  const [activeTab, setActiveTabState] = useState<string>('overview');

  const [selectedPatientId, setSelectedPatientId] = useState<string>('pat-1');

  const [doctors] = useState<Doctor[]>(initialDoctors);
  const [patients] = useState<Patient[]>(initialPatients);

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_PREFIX + 'appointments');
    return saved ? JSON.parse(saved) : initialAppointments;
  });

  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_PREFIX + 'medical_records');
    return saved ? JSON.parse(saved) : initialMedicalRecords;
  });

  const [medicationReminders, setMedicationReminders] = useState<MedicationReminder[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_PREFIX + 'medication_reminders');
    return saved ? JSON.parse(saved) : initialMedicationReminders;
  });

  const [staffTasks, setStaffTasks] = useState<StaffTask[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_PREFIX + 'staff_tasks');
    return saved ? JSON.parse(saved) : initialStaffTasks;
  });

  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'warning' } | null>(null);

  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isReminderModalOpen, setIsReminderModalOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const toggleMobileSidebar = () => setIsMobileSidebarOpen((prev) => !prev);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_PREFIX + 'role', currentRole);
  }, [currentRole]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_PREFIX + 'appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_PREFIX + 'medical_records', JSON.stringify(medicalRecords));
  }, [medicalRecords]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_PREFIX + 'medication_reminders', JSON.stringify(medicationReminders));
  }, [medicationReminders]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_PREFIX + 'staff_tasks', JSON.stringify(staffTasks));
  }, [staffTasks]);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'info') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const clearToast = () => setToast(null);

  const setCurrentRole = (role: UserRole) => {
    setCurrentRoleState(role);
    setIsMobileSidebarOpen(false);
    if (role === 'director') {
      setActiveTab('overview');
      showToast('Switched to Director Dashboard (Dr. Nikhil Ashok Gharat, MBBS, M.D)', 'info');
    } else if (role === 'staff') {
      setActiveTab('staff_activity');
      showToast('Switched to Staff Workspace', 'info');
    } else if (role === 'patient') {
      setActiveTab('overview');
      showToast('Switched to Patient Portal (Rajesh Prasad)', 'info');
    }
  };

  const setActiveTab = (tab: string) => {
    setActiveTabState(tab);
    setIsMobileSidebarOpen(false);
  };

  // Appointment actions
  const addAppointment = (newApptData: Omit<Appointment, 'id' | 'createdAt'>): Appointment => {
    const id = `apt-${Math.floor(1000 + Math.random() * 9000)}`;
    const newAppt: Appointment = {
      ...newApptData,
      id,
      createdAt: new Date().toISOString(),
    };
    setAppointments((prev) => [newAppt, ...prev]);
    showToast(`Appointment #${id} successfully booked for ${newAppt.patientName}`, 'success');
    return newAppt;
  };

  const updateAppointmentStatus = (id: string, status: Appointment['status']) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === id ? { ...apt, status } : apt))
    );
    showToast(`Appointment #${id} status updated to ${status}`, 'success');
  };

  // Medical Record actions
  const addMedicalRecord = (newRecData: Omit<MedicalRecord, 'id'>) => {
    const id = `rec-${Math.floor(100 + Math.random() * 900)}`;
    const newRec: MedicalRecord = {
      ...newRecData,
      id,
    };
    setMedicalRecords((prev) => [newRec, ...prev]);
    showToast(`Medical record added for ${newRec.patientName}`, 'success');
  };

  // Medication Reminder actions
  const toggleReminderTaken = (id: string) => {
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMedicationReminders((prev) =>
      prev.map((med) => {
        if (med.id === id) {
          const newStatus = med.statusToday === 'Taken' ? 'Pending' : 'Taken';
          const newPills = newStatus === 'Taken' ? Math.max(0, med.pillsRemaining - 1) : med.pillsRemaining + 1;
          
          if (newStatus === 'Taken') {
            showToast(`Marked ${med.medicineName} as Taken at ${nowStr}!`, 'success');
          }
          return {
            ...med,
            statusToday: newStatus,
            pillsRemaining: newPills,
            lastTakenTime: newStatus === 'Taken' ? nowStr : undefined,
          };
        }
        return med;
      })
    );
  };

  const addMedicationReminder = (newMedData: Omit<MedicationReminder, 'id' | 'statusToday'>) => {
    const id = `med-${Math.floor(10 + Math.random() * 90)}`;
    const newMed: MedicationReminder = {
      ...newMedData,
      id,
      statusToday: 'Pending',
    };
    setMedicationReminders((prev) => [...prev, newMed]);
    showToast(`Medication reminder set for ${newMed.medicineName}`, 'success');
  };

  // Staff Task actions
  const addStaffTask = (newTaskData: Omit<StaffTask, 'id' | 'loggedTime' | 'progressPercentage' | 'status'>) => {
    const id = `task-${Math.floor(500 + Math.random() * 400)}`;
    const nowTimeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newTask: StaffTask = {
      ...newTaskData,
      id,
      status: 'Pending',
      progressPercentage: 0,
      loggedTime: nowTimeStr,
    };
    setStaffTasks((prev) => [newTask, ...prev]);
    showToast(`New task "${newTask.taskTitle}" logged by ${newTask.staffName}`, 'success');
  };

  const updateTaskStatus = (id: string, status: StaffTask['status'], progress?: number) => {
    const nowTimeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setStaffTasks((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          const newProgress = progress !== undefined ? progress : status === 'Completed' ? 100 : status === 'Pending' ? 0 : 50;
          const completedTime = status === 'Completed' ? nowTimeStr : task.completedTime;
          return {
            ...task,
            status,
            progressPercentage: newProgress,
            completedTime,
          };
        }
        return task;
      })
    );
    showToast(`Task status updated to ${status}`, 'info');
  };

  return (
    <AppContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        activeTab,
        setActiveTab,
        selectedPatientId,
        setSelectedPatientId,
        doctors,
        patients,
        appointments,
        addAppointment,
        updateAppointmentStatus,
        medicalRecords,
        addMedicalRecord,
        medicationReminders,
        toggleReminderTaken,
        addMedicationReminder,
        staffTasks,
        addStaffTask,
        updateTaskStatus,
        toast,
        showToast,
        clearToast,
        isAppointmentModalOpen,
        setIsAppointmentModalOpen,
        isTaskModalOpen,
        setIsTaskModalOpen,
        isReminderModalOpen,
        setIsReminderModalOpen,
        isMobileSidebarOpen,
        setIsMobileSidebarOpen,
        toggleMobileSidebar,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
