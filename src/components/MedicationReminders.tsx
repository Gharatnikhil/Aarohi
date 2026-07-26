import React from 'react';
import { useAppContext } from '../context/AppContext';
import {
  Bell,
  CheckCircle2,
  Clock,
  Pill,
  Plus,
  AlertTriangle,
  RotateCcw,
  Volume2,
  Sparkles,
  Heart,
} from 'lucide-react';
import { NewReminderModal } from './NewReminderModal';

export const MedicationReminders: React.FC = () => {
  const {
    medicationReminders,
    toggleReminderTaken,
    setIsReminderModalOpen,
    currentRole,
    selectedPatientId,
    patients,
    showToast,
  } = useAppContext();

  const activePatient = patients.find((p) => p.id === selectedPatientId) || patients[0];

  // Filter for patient if in patient role
  const filteredReminders = medicationReminders.filter(
    (r) => currentRole !== 'patient' || r.patientId === selectedPatientId
  );

  const takenCount = filteredReminders.filter((r) => r.statusToday === 'Taken').length;
  const totalCount = filteredReminders.length;
  const progressPct = totalCount > 0 ? Math.round((takenCount / totalCount) * 100) : 0;

  // Group by timing period
  const periods: ('Morning' | 'Afternoon' | 'Evening' | 'Night')[] = [
    'Morning',
    'Afternoon',
    'Evening',
    'Night',
  ];

  // Simulate audio chime and toast alert
  const testAlarmSound = () => {
    try {
      // Create Web Audio synth chime
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.3); // A5
      gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.6);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.6);
    } catch (e) {
      console.log('Audio Context unavailable', e);
    }

    showToast('🔔 Alarm Ringing! Time to take Metformin SR 500mg - 1 Tablet with water.', 'warning');
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-200">
            Timely Medication Reminders
          </span>
          <h2 className="text-lg font-bold text-slate-900 mt-2">
            {currentRole === 'patient'
              ? `Daily Prescription Schedule for ${activePatient.name}`
              : 'Center Patient Medication Alarm Schedule'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Never miss a dose. Timely notifications, refill alerts, and daily adherence tracking.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={testAlarmSound}
            className="border border-slate-300 hover:border-amber-500 hover:text-amber-800 text-slate-700 bg-slate-50 hover:bg-amber-50 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
            title="Test reminder alarm sound & toast alert"
          >
            <Volume2 className="w-4 h-4 text-amber-600" />
            Test Alarm Chime
          </button>
          <button
            onClick={() => setIsReminderModalOpen(true)}
            className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Add Reminder
          </button>
        </div>
      </div>

      {/* Adherence Streak Progress Bar Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-600" />
              Today's Medication Adherence Progress
            </h3>
            <p className="text-xs text-slate-500">
              {takenCount} of {totalCount} scheduled doses completed today
            </p>
          </div>
          <span className="text-2xl font-black text-teal-700">{progressPct}% Done</span>
        </div>

        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden p-0.5 border border-slate-200">
          <div
            className="bg-teal-600 h-full rounded-full transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Timely Schedule Grouped by Morning, Afternoon, Evening, Night */}
      <div className="space-y-6">
        {periods.map((period) => {
          const periodReminders = filteredReminders.filter((r) => r.timeOfDay === period);
          if (periodReminders.length === 0) return null;

          const periodIcons = {
            Morning: '🌅 Morning Doses',
            Afternoon: '☀️ Afternoon Doses',
            Evening: '🌆 Evening Doses',
            Night: '🌙 Night Doses',
          }[period];

          return (
            <div key={period} className="space-y-3">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                <h3 className="font-bold text-slate-800 text-sm">{periodIcons}</h3>
                <span className="text-xs text-slate-400 font-medium">({periodReminders.length})</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {periodReminders.map((med) => {
                  const isTaken = med.statusToday === 'Taken';
                  const isLowSupply = med.pillsRemaining <= 10;

                  return (
                    <div
                      key={med.id}
                      className={`p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                        isTaken
                          ? 'bg-teal-50/40 border-teal-200'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div>
                        {/* Card Header */}
                        <div className="flex items-start justify-between gap-2 border-b border-slate-100/80 pb-3 mb-3">
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs ${
                                isTaken
                                  ? 'bg-teal-600 text-white'
                                  : 'bg-slate-100 text-slate-600 border border-slate-200'
                              }`}
                            >
                              <Pill className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                                Scheduled {med.scheduledTime}
                              </p>
                              <h4 className="font-extrabold text-slate-900 text-sm">{med.medicineName}</h4>
                            </div>
                          </div>

                          <span
                            className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase border ${
                              isTaken
                                ? 'bg-teal-100 text-teal-800 border-teal-200'
                                : 'bg-amber-100 text-amber-800 border-amber-200'
                            }`}
                          >
                            {isTaken ? 'Taken' : 'Pending'}
                          </span>
                        </div>

                        {/* Details */}
                        <div className="space-y-1.5 text-xs text-slate-700">
                          <div className="flex justify-between">
                            <span className="text-slate-500">Dosage:</span>
                            <span className="font-bold text-slate-900">{med.dosage}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Instructions:</span>
                            <span className="font-semibold text-slate-800">{med.instructions}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">Prescribed by:</span>
                            <span className="font-semibold text-teal-800">{med.doctorName}</span>
                          </div>

                          {/* Pill Supply & Refill Alert */}
                          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                            <span className="text-slate-500 font-medium">
                              Supply: {med.pillsRemaining} of {med.totalPills} left
                            </span>
                            {isLowSupply && (
                              <span className="flex items-center gap-1 text-amber-800 font-bold bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                                <AlertTriangle className="w-3 h-3" /> Refill Soon
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Interactive Action Button */}
                      <div className="pt-4 mt-3 border-t border-slate-100">
                        <button
                          onClick={() => toggleReminderTaken(med.id)}
                          className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 ${
                            isTaken
                              ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                              : 'bg-teal-600 hover:bg-teal-700 text-white shadow-xs'
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          {isTaken ? `Marked as Taken (${med.lastTakenTime || 'Done'}) — Undo` : 'Mark Dose as Taken'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <NewReminderModal />
    </div>
  );
};
