import React from 'react';
import { useAppContext } from '../context/AppContext';
import {
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus,
  TrendingUp,
  User,
  Users,
  Activity,
  ChevronRight,
  ShieldAlert,
} from 'lucide-react';

export const DirectorDashboard: React.FC = () => {
  const {
    appointments,
    medicationReminders,
    staffTasks,
    setIsAppointmentModalOpen,
    setIsTaskModalOpen,
    updateAppointmentStatus,
    updateTaskStatus,
    setActiveTab,
  } = useAppContext();

  // Metrics calculations
  const dailyBookingsCount = appointments.length;
  const pendingRemindersCount = medicationReminders.filter((r) => r.statusToday === 'Pending').length;
  const completedTasks = staffTasks.filter((t) => t.status === 'Completed').length;
  const staffProductivity = staffTasks.length > 0 ? Math.round((completedTasks / staffTasks.length) * 100) : 100;

  return (
    <div className="space-y-6">
      {/* Top Banner Alert / Director Greeting */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-200">
              Director Overview
            </span>
            <span className="text-xs font-extrabold text-teal-800 bg-teal-100 px-2.5 py-1 rounded-md border border-teal-200">
              MBBS, M.D (INTERNAL MEDICINE)
            </span>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 mt-2">
            Welcome back, Dr. Nikhil Ashok Gharat
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time operational summary & Internal Medicine clinical metrics for Aarohi Speciality Care Center.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setIsTaskModalOpen(true)}
            className="border border-slate-300 hover:border-teal-500 hover:text-teal-700 text-slate-700 bg-slate-50 hover:bg-white px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4 text-teal-600" />
            Assign Staff Task
          </button>
          <button
            onClick={() => setIsAppointmentModalOpen(true)}
            className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Book Appointment
          </button>
        </div>
      </div>

      {/* Top Stats Bar - 4 Cards matching design theme */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col justify-between shadow-2xs">
          <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Daily Bookings</p>
          <div className="flex items-baseline justify-between mt-2">
            <p className="text-3xl font-extrabold text-slate-900">{dailyBookingsCount}</p>
            <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full">
              +12% vs yesterday
            </span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col justify-between shadow-2xs">
          <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Pending Reminders</p>
          <div className="flex items-baseline justify-between mt-2">
            <p className="text-3xl font-extrabold text-slate-900">{pendingRemindersCount}</p>
            <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
              Awaiting dosage
            </span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col justify-between shadow-2xs">
          <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Staff Productivity</p>
          <div className="flex items-baseline justify-between mt-2">
            <p className="text-3xl font-extrabold text-teal-600">{staffProductivity}%</p>
            <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full">
              {completedTasks}/{staffTasks.length} tasks done
            </span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col justify-between shadow-2xs">
          <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Patient Satisfaction</p>
          <div className="flex items-center justify-between mt-2">
            <div className="flex gap-1.5 items-center">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-3 h-3 rounded-full bg-teal-500" />
              ))}
              <div className="w-3 h-3 rounded-full bg-teal-200" />
            </div>
            <span className="text-xs font-extrabold text-slate-900">4.8 / 5.0</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid: Patient Queue (Left 7/12) & Staff Task Tracker (Right 5/12) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Today's Appointments Queue (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 flex flex-col shadow-2xs">
          <div className="p-5 border-b border-slate-100 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Today's Appointment Queue</h3>
              <p className="text-xs text-slate-500">Live OPD check-in & consultation status</p>
            </div>
            <button
              onClick={() => setActiveTab('appointments')}
              className="text-teal-700 hover:text-teal-800 text-xs font-bold flex items-center gap-1 transition-colors"
            >
              View All <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-4 space-y-3 flex-1 overflow-y-auto max-h-[420px]">
            {appointments.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-8">No appointments scheduled today.</p>
            ) : (
              appointments.map((apt) => {
                const badgeStyle = {
                  Confirmed: 'bg-teal-100 text-teal-800',
                  Waiting: 'bg-amber-100 text-amber-800',
                  Scheduled: 'bg-slate-100 text-slate-600',
                  Completed: 'bg-emerald-100 text-emerald-800',
                  Cancelled: 'bg-rose-100 text-rose-800',
                }[apt.status];

                const avatarLetter = apt.patientName
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2);

                return (
                  <div
                    key={apt.id}
                    className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50/70 transition-all gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 bg-teal-100 text-teal-800 rounded-full flex items-center justify-center font-extrabold text-xs shrink-0 border border-teal-200">
                        {avatarLetter}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">{apt.patientName}</p>
                        <p className="text-xs text-slate-500 truncate">
                          {apt.reason} • <span className="font-semibold text-teal-700">{apt.doctorName}</span>
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-xs font-bold text-slate-900">{apt.time}</p>
                      <div className="flex items-center gap-1.5 justify-end mt-1">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${badgeStyle}`}>
                          {apt.status}
                        </span>
                        {/* Status switcher for Director */}
                        {apt.status === 'Confirmed' && (
                          <button
                            onClick={() => updateAppointmentStatus(apt.id, 'Waiting')}
                            className="text-[10px] bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-amber-800 font-bold px-2 py-0.5 rounded-md transition-colors"
                            title="Mark as Waiting in OPD"
                          >
                            Mark Waiting
                          </button>
                        )}
                        {apt.status === 'Waiting' && (
                          <button
                            onClick={() => updateAppointmentStatus(apt.id, 'Completed')}
                            className="text-[10px] bg-teal-600 hover:bg-teal-700 text-white font-bold px-2 py-0.5 rounded-md transition-colors"
                            title="Complete Consultation"
                          >
                            Done
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Staff Task Activity Timeline Tracker (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 flex flex-col shadow-2xs">
          <div className="p-5 border-b border-slate-100 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Staff Task Activity Stream</h3>
              <p className="text-xs text-slate-500">Live operational logs updated by staff</p>
            </div>
            <button
              onClick={() => setActiveTab('staff_activity')}
              className="text-teal-700 hover:text-teal-800 text-xs font-bold transition-colors"
            >
              Staff Workspace
            </button>
          </div>

          <div className="p-5 flex-1 overflow-y-auto max-h-[420px]">
            <div className="space-y-5">
              {staffTasks.map((task) => {
                const isCompleted = task.status === 'Completed';
                const isInProgress = task.status === 'In Progress';

                return (
                  <div key={task.id} className="relative pl-7">
                    {/* Circle Dot on Timeline */}
                    <div
                      className={`absolute left-0 top-1 w-3.5 h-3.5 rounded-full border-2 border-white shadow-2xs z-10 ${
                        isCompleted
                          ? 'bg-teal-600'
                          : isInProgress
                          ? 'bg-blue-600 animate-pulse'
                          : 'bg-slate-300'
                      }`}
                    />
                    {/* Vertical Line */}
                    <div className="absolute left-[6px] top-4 w-0.5 h-full bg-slate-100" />

                    <div className="flex items-center justify-between">
                      <p
                        className={`text-[10px] font-bold uppercase tracking-wider ${
                          isCompleted
                            ? 'text-teal-600'
                            : isInProgress
                            ? 'text-blue-600'
                            : 'text-slate-400'
                        }`}
                      >
                        {task.status} • {isCompleted ? task.completedTime || task.loggedTime : task.loggedTime}
                      </p>
                      <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded-md border border-slate-200">
                        {task.category}
                      </span>
                    </div>

                    <p className="text-xs font-bold text-slate-900 mt-0.5">{task.taskTitle}</p>
                    <p className="text-[11px] text-slate-500">
                      Logged by <span className="font-semibold text-slate-700">{task.staffName}</span> ({task.staffRole})
                    </p>

                    {isInProgress && (
                      <div className="mt-2">
                        <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                          <span>Progress</span>
                          <span className="font-bold text-blue-600">{task.progressPercentage}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div
                            className="bg-blue-500 h-full transition-all duration-300"
                            style={{ width: `${task.progressPercentage}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-4 bg-slate-50 border-t border-slate-100">
            <button
              onClick={() => setIsTaskModalOpen(true)}
              className="w-full border-2 border-dashed border-slate-300 py-2.5 rounded-lg text-slate-600 text-xs font-bold hover:border-teal-500 hover:text-teal-700 hover:bg-teal-50/50 transition-all flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              + Assign New Task To Staff
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
