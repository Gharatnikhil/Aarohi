import React from 'react';
import { MedicalRecord } from '../types';
import { X, Printer, Download, FileText, Stethoscope, Activity, CheckCircle2 } from 'lucide-react';

interface Props {
  record: MedicalRecord | null;
  onClose: () => void;
}

export const MedicalRecordDetailModal: React.FC<Props> = ({ record, onClose }) => {
  if (!record) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Top Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white font-bold">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Aarohi Speciality Care Center</h3>
              <p className="text-xs text-slate-300">Official Clinical Electronic Health Record</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Print Medical Report"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Print Report</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6 print:p-0">
          {/* Metadata Block */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs">
            <div>
              <p className="text-slate-400 uppercase font-bold text-[10px] tracking-wider">Patient</p>
              <p className="font-bold text-slate-900 mt-0.5">{record.patientName}</p>
              <p className="text-[11px] text-slate-500">ID: #{record.patientId}</p>
            </div>
            <div>
              <p className="text-slate-400 uppercase font-bold text-[10px] tracking-wider">Consulting Doctor</p>
              <p className="font-bold text-teal-800 mt-0.5">{record.doctorName}</p>
              <p className="text-[11px] text-slate-500">{record.speciality}</p>
            </div>
            <div>
              <p className="text-slate-400 uppercase font-bold text-[10px] tracking-wider">Record Date</p>
              <p className="font-bold text-slate-900 mt-0.5">{record.date}</p>
              <p className="text-[11px] text-slate-500">{record.type}</p>
            </div>
            <div>
              <p className="text-slate-400 uppercase font-bold text-[10px] tracking-wider">Doc Reference</p>
              <p className="font-mono text-slate-700 mt-0.5">{record.id}</p>
              <span className="inline-block bg-teal-100 text-teal-800 text-[10px] font-bold px-1.5 py-0.5 rounded-xs mt-1">
                Verified
              </span>
            </div>
          </div>

          {/* Record Title & Diagnosis */}
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-1">{record.title}</h2>
            {record.diagnosis && (
              <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-3.5 mt-2">
                <p className="text-xs font-bold text-amber-900 uppercase tracking-wider mb-0.5">Clinical Diagnosis</p>
                <p className="text-sm font-semibold text-slate-800">{record.diagnosis}</p>
              </div>
            )}
          </div>

          {/* Vitals Recorded */}
          {record.vitals && (
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Recorded Vitals</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {record.vitals.bloodPressure && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Blood Pressure</p>
                    <p className="text-base font-bold text-slate-900">{record.vitals.bloodPressure}</p>
                  </div>
                )}
                {record.vitals.heartRate && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Heart Rate</p>
                    <p className="text-base font-bold text-slate-900">{record.vitals.heartRate} bpm</p>
                  </div>
                )}
                {record.vitals.spO2 && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                    <p className="text-[10px] text-slate-500 font-bold uppercase">SpO2 Level</p>
                    <p className="text-base font-bold text-teal-700">{record.vitals.spO2}%</p>
                  </div>
                )}
                {record.vitals.temperature && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Temperature</p>
                    <p className="text-base font-bold text-slate-900">{record.vitals.temperature}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Prescriptions Table if present */}
          {record.prescriptions && record.prescriptions.length > 0 && (
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">
                Prescribed Medications
              </p>
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider">
                      <th className="p-3 border-b border-slate-200">Medicine</th>
                      <th className="p-3 border-b border-slate-200">Dosage</th>
                      <th className="p-3 border-b border-slate-200">Frequency</th>
                      <th className="p-3 border-b border-slate-200">Timing</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs text-slate-800">
                    {record.prescriptions.map((p, idx) => (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="p-3 font-bold text-slate-900">{p.medicineName}</td>
                        <td className="p-3 font-semibold">{p.dosage}</td>
                        <td className="p-3">{p.frequency} ({p.duration})</td>
                        <td className="p-3">
                          <div className="flex gap-1 flex-wrap">
                            {p.timing.map((t) => (
                              <span
                                key={t}
                                className="bg-teal-50 text-teal-700 font-bold text-[10px] px-2 py-0.5 rounded-full border border-teal-200"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Report Summary / Clinical Notes */}
          {record.reportSummary && (
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <p className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Doctor Notes & Clinical Summary
              </p>
              <p className="text-xs leading-relaxed text-slate-700">{record.reportSummary}</p>
            </div>
          )}

          {/* Doctor Signature Stamp */}
          <div className="pt-6 border-t border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <CheckCircle2 className="w-4 h-4 text-teal-600" />
              <span>Electronically signed & authenticated by Aarohi Care System</span>
            </div>
            <div className="text-right">
              <p className="font-serif font-bold text-teal-900 text-sm">{record.doctorName}</p>
              <p className="text-[10px] text-slate-500">{record.speciality}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
          >
            Close Record View
          </button>
        </div>
      </div>
    </div>
  );
};
