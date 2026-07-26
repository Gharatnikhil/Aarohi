import React from 'react';
import { useAppContext } from '../context/AppContext';
import {
  LayoutDashboard,
  Calendar,
  FileText,
  Bell,
  CheckSquare,
  Activity,
  User,
  Heart,
  Plus,
  X,
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    currentRole,
    medicationReminders,
    selectedPatientId,
    patients,
    isMobileSidebarOpen,
    setIsMobileSidebarOpen,
  } = useAppContext();

  // Calculate pending medication reminders
  const activePatientReminders = medicationReminders.filter(
    (r) => currentRole !== 'patient' || r.patientId === selectedPatientId
  );
  const pendingRemindersCount = activePatientReminders.filter(
    (r) => r.statusToday === 'Pending'
  ).length;

  const activePatient = patients.find((p) => p.id === selectedPatientId) || patients[0];

  const navItems = [
    {
      id: 'overview',
      label: currentRole === 'director' ? 'Overview' : currentRole === 'staff' ? 'Center Overview' : 'My Health Overview',
      icon: LayoutDashboard,
    },
    {
      id: 'appointments',
      label: 'Appointments',
      icon: Calendar,
    },
    {
      id: 'records',
      label: 'Medical Records',
      icon: FileText,
    },
    {
      id: 'reminders',
      label: 'Medication Reminders',
      icon: Bell,
      badge: pendingRemindersCount > 0 ? pendingRemindersCount : undefined,
    },
    {
      id: 'staff_activity',
      label: 'Staff Activity',
      icon: CheckSquare,
    },
  ];

  return (
    <>
      {/* Mobile Drawer Backdrop */}
      <div
        className={`fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-30 transition-opacity md:hidden ${
          isMobileSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileSidebarOpen(false)}
      />

      {/* Main Responsive Sidebar Drawer */}
      <nav
        className={`fixed md:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200 flex flex-col h-full shrink-0 transform transition-transform duration-200 ease-in-out ${
          isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-teal-600 rounded-xl flex items-center justify-center shadow-xs">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-teal-950 block leading-tight">
                Aarohi Care
              </span>
              <span className="text-[10px] text-slate-500 font-medium tracking-wide uppercase">
                Speciality Center
              </span>
            </div>
          </div>

          {/* Close button on mobile */}
          <button
            onClick={() => setIsMobileSidebarOpen(false)}
            className="md:hidden p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          <div className="px-3 pb-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Main Navigation
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-teal-50 text-teal-800 font-semibold border border-teal-100'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-teal-600' : 'text-slate-400'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span className="bg-amber-100 text-amber-800 text-xs px-2 py-0.5 rounded-full font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Profile Footer */}
        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 p-2.5 bg-slate-50 border border-slate-200/80 rounded-xl">
            {currentRole === 'director' ? (
              <>
                <img
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=100&auto=format&fit=crop&q=80"
                  alt="Dr. Nikhil Ashok Gharat"
                  className="w-10 h-10 rounded-full object-cover border border-teal-300 shrink-0"
                />
                <div className="overflow-hidden">
                  <p className="text-xs font-bold text-slate-900 truncate">Dr. Nikhil Ashok Gharat</p>
                  <p className="text-[10px] text-teal-800 font-bold truncate">MBBS, M.D (INTERNAL MEDICINE)</p>
                  <p className="text-[10px] text-slate-500 font-medium truncate">Center Director</p>
                </div>
              </>
            ) : currentRole === 'staff' ? (
              <>
                <div className="w-9 h-9 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs border border-teal-200 shrink-0">
                  NP
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-bold text-slate-900 truncate">Nurse Priya</p>
                  <p className="text-[11px] text-slate-500 truncate">Head Staff Nurse</p>
                </div>
              </>
            ) : (
              <>
                <div className="w-9 h-9 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs border border-amber-200 shrink-0">
                  {activePatient.avatar}
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-bold text-slate-900 truncate">{activePatient.name}</p>
                  <p className="text-[11px] text-slate-500 truncate">Patient • {activePatient.bloodGroup}</p>
                </div>
              </>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};
