import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Plus, UserCheck, Shield, HeartPulse, ClipboardList, Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const {
    currentRole,
    setCurrentRole,
    setIsAppointmentModalOpen,
    setIsTaskModalOpen,
    patients,
    selectedPatientId,
    setSelectedPatientId,
    isMobileSidebarOpen,
    toggleMobileSidebar,
  } = useAppContext();

  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const getHeaderTitle = () => {
    switch (currentRole) {
      case 'director':
        return 'Center Management Dashboard';
      case 'staff':
        return 'Staff Daily Task Workspace';
      case 'patient':
        return 'Patient Health Portal';
      default:
        return 'Aarohi Speciality Care Center';
    }
  };

  const activePatient = patients.find((p) => p.id === selectedPatientId) || patients[0];

  return (
    <header className="bg-white border-b border-slate-200 py-3.5 px-4 md:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sticky top-0 z-20">
      <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
        <div className="flex items-center gap-2.5">
          {/* Hamburger Menu Toggle Button for Mobile / Small Screens */}
          <button
            onClick={toggleMobileSidebar}
            className="md:hidden p-2 rounded-xl text-slate-600 hover:text-teal-700 hover:bg-teal-50 border border-slate-200 transition-colors shrink-0"
            aria-label="Toggle Navigation Menu"
            title="Menu"
          >
            {isMobileSidebarOpen ? <X className="w-5 h-5 text-teal-700" /> : <Menu className="w-5 h-5" />}
          </button>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base md:text-lg font-bold text-slate-900 tracking-tight">{getHeaderTitle()}</h1>
              <span className="text-[10px] md:text-xs bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full font-semibold border border-teal-200">
                Aarohi Care
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">{formattedDate}</p>
          </div>
        </div>
      </div>

      {/* Role Selector & Quick Action Controls */}
      <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
        {/* Role Toggle Switcher */}
        <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 border border-slate-200 text-xs font-semibold">
          <button
            onClick={() => setCurrentRole('director')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              currentRole === 'director'
                ? 'bg-white text-teal-800 shadow-xs font-bold border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Shield className="w-3.5 h-3.5 text-teal-600" />
            Director
          </button>
          <button
            onClick={() => setCurrentRole('staff')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              currentRole === 'staff'
                ? 'bg-white text-teal-800 shadow-xs font-bold border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ClipboardList className="w-3.5 h-3.5 text-teal-600" />
            Staff
          </button>
          <button
            onClick={() => setCurrentRole('patient')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              currentRole === 'patient'
                ? 'bg-white text-teal-800 shadow-xs font-bold border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <HeartPulse className="w-3.5 h-3.5 text-teal-600" />
            Patient
          </button>
        </div>

        {/* Patient Selection Dropdown when in Patient mode */}
        {currentRole === 'patient' && (
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-xl text-xs">
            <UserCheck className="w-3.5 h-3.5 text-teal-600" />
            <span className="text-slate-500">Patient:</span>
            <select
              value={selectedPatientId}
              onChange={(e) => setSelectedPatientId(e.target.value)}
              className="bg-transparent font-semibold text-slate-800 focus:outline-none cursor-pointer"
            >
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.gender}, {p.age}y)
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Quick Action Primary Button */}
        {currentRole === 'staff' ? (
          <button
            onClick={() => setIsTaskModalOpen(true)}
            className="bg-teal-600 hover:bg-teal-700 text-white px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Plus className="w-4 h-4" />
            Log Staff Task
          </button>
        ) : (
          <button
            onClick={() => setIsAppointmentModalOpen(true)}
            className="bg-teal-600 hover:bg-teal-700 text-white px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Plus className="w-4 h-4" />
            Book Appointment
          </button>
        )}
      </div>
    </header>
  );
};
