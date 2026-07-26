import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { X, Calendar, Clock, User, Stethoscope, Video, Building2 } from 'lucide-react';

export const NewAppointmentModal: React.FC = () => {
  const {
    isAppointmentModalOpen,
    setIsAppointmentModalOpen,
    doctors,
    patients,
    addAppointment,
    currentRole,
    selectedPatientId,
  } = useAppContext();

  const activePatient = patients.find((p) => p.id === selectedPatientId) || patients[0];

  const [patientId, setPatientId] = useState(
    currentRole === 'patient' ? activePatient.id : patients[0].id
  );
  const [doctorId, setDoctorId] = useState(doctors[0].id);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('10:30 AM');
  const [consultationType, setConsultationType] = useState<'In-Person' | 'Teleconsultation'>('In-Person');
  const [reason, setReason] = useState('');
  const [symptoms, setSymptoms] = useState('');

  if (!isAppointmentModalOpen) return null;

  const selectedDoctor = doctors.find((d) => d.id === doctorId) || doctors[0];
  const selectedPatientObj = patients.find((p) => p.id === patientId) || activePatient;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) return;

    addAppointment({
      patientId: selectedPatientObj.id,
      patientName: selectedPatientObj.name,
      patientPhone: selectedPatientObj.phone,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      speciality: selectedDoctor.speciality,
      date,
      time,
      consultationType,
      status: 'Confirmed',
      reason,
      symptoms,
    });

    setIsAppointmentModalOpen(false);
    setReason('');
    setSymptoms('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-xl w-full overflow-hidden animate-slide-up">
        {/* Modal Header */}
        <div className="bg-slate-50 p-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-base">Book New Appointment</h2>
              <p className="text-xs text-slate-500">Aarohi Speciality Care Consultation</p>
            </div>
          </div>
          <button
            onClick={() => setIsAppointmentModalOpen(false)}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Patient Selection */}
          {currentRole !== 'patient' ? (
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Patient Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <select
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:border-teal-500"
                >
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.phone})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : (
            <div className="bg-teal-50 border border-teal-100 rounded-xl p-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-teal-200 text-teal-800 font-bold text-xs flex items-center justify-center">
                {activePatient.avatar}
              </div>
              <div>
                <p className="text-xs text-teal-700 font-semibold">Booking as Patient:</p>
                <p className="text-sm font-bold text-slate-900">{activePatient.name} ({activePatient.phone})</p>
              </div>
            </div>
          )}

          {/* Doctor Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Select Specialist Doctor
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {doctors.map((doc) => {
                const isSelected = doctorId === doc.id;
                return (
                  <button
                    type="button"
                    key={doc.id}
                    onClick={() => setDoctorId(doc.id)}
                    className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
                      isSelected
                        ? 'border-teal-600 bg-teal-50/60 ring-2 ring-teal-500/20'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <img
                      src={doc.avatar}
                      alt={doc.name}
                      className="w-10 h-10 rounded-lg object-cover shrink-0"
                    />
                    <div className="overflow-hidden">
                      <p className="text-xs font-bold text-slate-900 truncate">{doc.name}</p>
                      <p className="text-[11px] text-teal-700 font-medium truncate">{doc.speciality}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">{doc.experienceYears} yrs exp • ★ {doc.rating}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Consultation Type Switcher */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Consultation Mode
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setConsultationType('In-Person')}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                  consultationType === 'In-Person'
                    ? 'bg-teal-600 text-white border-teal-600 shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Building2 className="w-4 h-4" />
                In-Person Clinic Visit
              </button>
              <button
                type="button"
                onClick={() => setConsultationType('Teleconsultation')}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                  consultationType === 'Teleconsultation'
                    ? 'bg-teal-600 text-white border-teal-600 shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Video className="w-4 h-4" />
                Online Teleconsultation
              </button>
            </div>
          </div>

          {/* Date & Time Slot selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Preferred Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Available Time Slot
              </label>
              <div className="relative">
                <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:border-teal-500"
                >
                  {selectedDoctor.slots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Reason for Visit */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Reason for Visit / Main Concern *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Routine Hypertension checkup, Chest tightness, Joint pain"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-teal-500"
            />
          </div>

          {/* Symptoms or Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Additional Symptoms or Medical History Notes (Optional)
            </label>
            <textarea
              rows={2}
              placeholder="Describe any symptoms or previous medication responses..."
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-teal-500 resize-none"
            />
          </div>

          {/* Action buttons */}
          <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsAppointmentModalOpen(false)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5"
            >
              Confirm Appointment Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
