import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Video,
  Building2,
  Phone,
  Check,
  XCircle,
  AlertCircle,
} from 'lucide-react';
import { Appointment } from '../types';

export const AppointmentBooking: React.FC = () => {
  const {
    appointments,
    doctors,
    updateAppointmentStatus,
    setIsAppointmentModalOpen,
    currentRole,
    selectedPatientId,
  } = useAppContext();

  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('All');

  // Filter appointments
  const filteredAppointments = appointments.filter((apt) => {
    // Role filter: if Patient role, only show this patient's appointments
    if (currentRole === 'patient' && apt.patientId !== selectedPatientId) {
      return false;
    }

    if (statusFilter !== 'All' && apt.status !== statusFilter) {
      return false;
    }

    if (selectedDoctorId !== 'All' && apt.doctorId !== selectedDoctorId) {
      return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchPatient = apt.patientName.toLowerCase().includes(q);
      const matchDoc = apt.doctorName.toLowerCase().includes(q);
      const matchReason = apt.reason.toLowerCase().includes(q);
      const matchId = apt.id.toLowerCase().includes(q);
      if (!matchPatient && !matchDoc && !matchReason && !matchId) return false;
    }

    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-200">
            Appointments Management
          </span>
          <h2 className="text-lg font-bold text-slate-900 mt-2">
            {currentRole === 'patient' ? 'My Scheduled Consultations' : 'Center OPD Appointments Queue'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Book, reschedule, or manage OPD and Teleconsultation slots at Aarohi Speciality Care Center.
          </p>
        </div>
        <button
          onClick={() => setIsAppointmentModalOpen(true)}
          className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5 shrink-0"
        >
          <Plus className="w-4 h-4" />
          Book New Appointment
        </button>
      </div>

      {/* Doctor Roster Banner (Scrollable) */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
          Available Speciality Doctors
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {doctors.map((doc) => (
            <div
              key={doc.id}
              className="bg-white p-4 rounded-xl border border-slate-200 flex items-center gap-3 shadow-2xs hover:border-teal-300 transition-all"
            >
              <img
                src={doc.avatar}
                alt={doc.name}
                className="w-12 h-12 rounded-xl object-cover shrink-0 border border-slate-200"
              />
              <div className="overflow-hidden min-w-0">
                <p className="text-xs font-bold text-slate-900 truncate">{doc.name}</p>
                <p className="text-[11px] text-teal-700 font-semibold truncate">{doc.speciality}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] text-slate-500">★ {doc.rating}</span>
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-md font-medium">
                    {doc.slots.length} slots today
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Status Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 text-xs font-semibold">
          {['All', 'Confirmed', 'Waiting', 'Scheduled', 'Completed', 'Cancelled'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-lg transition-all shrink-0 ${
                statusFilter === status
                  ? 'bg-teal-600 text-white font-bold shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Doctor & Search Select */}
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1 sm:w-48">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search patient or doctor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-teal-500"
            />
          </div>

          <select
            value={selectedDoctorId}
            onChange={(e) => setSelectedDoctorId(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-800 focus:outline-none focus:border-teal-500"
          >
            <option value="All">All Doctors</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Appointments List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredAppointments.length === 0 ? (
          <div className="col-span-full bg-white p-10 rounded-xl border border-slate-200 text-center">
            <CalendarIcon className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-700">No appointments found matching your filter</p>
            <p className="text-xs text-slate-500 mt-1">Try resetting the status filter or booking a new appointment.</p>
          </div>
        ) : (
          filteredAppointments.map((apt) => {
            const badgeStyle = {
              Confirmed: 'bg-teal-100 text-teal-800 border-teal-200',
              Waiting: 'bg-amber-100 text-amber-800 border-amber-200',
              Scheduled: 'bg-slate-100 text-slate-700 border-slate-200',
              Completed: 'bg-emerald-100 text-emerald-800 border-emerald-200',
              Cancelled: 'bg-rose-100 text-rose-800 border-rose-200',
            }[apt.status];

            return (
              <div
                key={apt.id}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs hover:border-teal-300 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar inside card */}
                  <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-200">
                        #{apt.id}
                      </span>
                      <span
                        className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase border ${badgeStyle}`}
                      >
                        {apt.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-xs font-bold text-slate-800">
                      {apt.consultationType === 'Teleconsultation' ? (
                        <span className="flex items-center gap-1 text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md">
                          <Video className="w-3.5 h-3.5" /> Teleconsult
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                          <Building2 className="w-3.5 h-3.5" /> In-Clinic
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Patient & Doctor details */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Patient</p>
                        <p className="text-sm font-bold text-slate-900">{apt.patientName}</p>
                        <p className="text-xs text-slate-500">{apt.patientPhone}</p>
                      </div>

                      <div className="text-right">
                        <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Specialist Doctor</p>
                        <p className="text-sm font-bold text-teal-900">{apt.doctorName}</p>
                        <p className="text-xs text-slate-500">{apt.speciality}</p>
                      </div>
                    </div>

                    {/* Date & Time block */}
                    <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 flex items-center justify-between text-xs mt-3">
                      <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
                        <CalendarIcon className="w-3.5 h-3.5 text-teal-600" />
                        <span>{apt.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-900 font-bold">
                        <Clock className="w-3.5 h-3.5 text-teal-600" />
                        <span>{apt.time}</span>
                      </div>
                    </div>

                    {/* Reason */}
                    <div className="mt-2">
                      <p className="text-[11px] font-bold text-slate-500">Reason for Consultation:</p>
                      <p className="text-xs text-slate-800 font-medium">{apt.reason}</p>
                      {apt.symptoms && (
                        <p className="text-[11px] text-slate-500 italic mt-0.5">Symptoms: {apt.symptoms}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Status action controls for Doctor / Staff */}
                {currentRole !== 'patient' && apt.status !== 'Completed' && apt.status !== 'Cancelled' && (
                  <div className="pt-3 mt-4 border-t border-slate-100 flex items-center justify-end gap-2 text-xs">
                    <span className="text-[11px] text-slate-400 font-semibold mr-auto">Update status:</span>
                    {apt.status === 'Confirmed' && (
                      <button
                        onClick={() => updateAppointmentStatus(apt.id, 'Waiting')}
                        className="bg-amber-100 hover:bg-amber-200 text-amber-900 px-2.5 py-1 rounded-lg font-bold transition-colors"
                      >
                        Patient Waiting
                      </button>
                    )}
                    <button
                      onClick={() => updateAppointmentStatus(apt.id, 'Completed')}
                      className="bg-teal-600 hover:bg-teal-700 text-white px-2.5 py-1 rounded-lg font-bold transition-colors flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Mark Completed
                    </button>
                    <button
                      onClick={() => updateAppointmentStatus(apt.id, 'Cancelled')}
                      className="text-slate-400 hover:text-rose-600 p-1 rounded-lg transition-colors"
                      title="Cancel appointment"
                    >
                      <XCircle className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
