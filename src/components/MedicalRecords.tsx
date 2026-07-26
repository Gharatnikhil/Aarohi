import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import {
  FileText,
  Search,
  Filter,
  Plus,
  Download,
  Eye,
  Stethoscope,
  Activity,
  Heart,
  Pill,
  Printer,
  ChevronRight,
  UserCheck,
} from 'lucide-react';
import { MedicalRecord } from '../types';
import { MedicalRecordDetailModal } from './MedicalRecordDetailModal';

export const MedicalRecords: React.FC = () => {
  const {
    medicalRecords,
    addMedicalRecord,
    currentRole,
    patients,
    selectedPatientId,
    doctors,
  } = useAppContext();

  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);

  // Form state for adding new record (Doctor / Staff mode)
  const [showAddForm, setShowAddForm] = useState(false);
  const [patientId, setPatientId] = useState(selectedPatientId);
  const [doctorId, setDoctorId] = useState(doctors[0].id);
  const [recordType, setRecordType] = useState<MedicalRecord['type']>('Prescription');
  const [title, setTitle] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [bp, setBp] = useState('120/80 mmHg');
  const [hr, setHr] = useState(72);
  const [spo2, setSpo2] = useState(98);
  const [summary, setSummary] = useState('');

  // Filter records
  const filteredRecords = medicalRecords.filter((rec) => {
    if (currentRole === 'patient' && rec.patientId !== selectedPatientId) {
      return false;
    }

    if (typeFilter !== 'All' && rec.type !== typeFilter) {
      return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchPatient = rec.patientName.toLowerCase().includes(q);
      const matchDoc = rec.doctorName.toLowerCase().includes(q);
      const matchTitle = rec.title.toLowerCase().includes(q);
      if (!matchPatient && !matchDoc && !matchTitle) return false;
    }

    return true;
  });

  const activePatient = patients.find((p) => p.id === selectedPatientId) || patients[0];

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const patientObj = patients.find((p) => p.id === patientId) || activePatient;
    const docObj = doctors.find((d) => d.id === doctorId) || doctors[0];

    addMedicalRecord({
      patientId: patientObj.id,
      patientName: patientObj.name,
      doctorId: docObj.id,
      doctorName: docObj.name,
      speciality: docObj.speciality,
      date: new Date().toISOString().split('T')[0],
      type: recordType,
      title,
      diagnosis,
      vitals: {
        bloodPressure: bp,
        heartRate: hr,
        spO2: spo2,
      },
      reportSummary: summary,
      fileAttachmentName: `Aarohi_${recordType}_${patientObj.name.replace(' ', '')}.pdf`,
    });

    setShowAddForm(false);
    setTitle('');
    setDiagnosis('');
    setSummary('');
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-200">
            Clinical Records Hub
          </span>
          <h2 className="text-lg font-bold text-slate-900 mt-2">
            {currentRole === 'patient'
              ? `Medical Records & History for ${activePatient.name}`
              : 'Electronic Medical Records (EMR) Directory'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Access verified prescriptions, lab reports, clinical visit notes, and vital trends.
          </p>
        </div>

        {currentRole !== 'patient' && (
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5 shrink-0"
          >
            <Plus className="w-4 h-4" />
            {showAddForm ? 'Cancel Entry' : 'Create Clinical Record'}
          </button>
        )}
      </div>

      {/* Patient Health Vital Signs Card (Patient & Staff View) */}
      <div className="bg-gradient-to-r from-teal-900 to-slate-900 rounded-2xl p-6 text-white shadow-md">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-4">
          <div>
            <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest bg-teal-950/80 border border-teal-800 px-2.5 py-1 rounded-full">
              Latest Recorded Vitals
            </span>
            <p className="text-base font-bold text-white mt-1">
              {activePatient.name} ({activePatient.gender}, {activePatient.age} yrs • {activePatient.bloodGroup})
            </p>
          </div>
          <p className="text-xs text-slate-400 font-mono">
            Aarohi EMR Sync • Verified Today
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-xl border border-white/10">
            <p className="text-[10px] text-teal-300 font-bold uppercase tracking-wider">Blood Pressure</p>
            <p className="text-xl font-black text-white mt-0.5">128/82</p>
            <p className="text-[10px] text-slate-300">mmHg • Normal</p>
          </div>

          <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-xl border border-white/10">
            <p className="text-[10px] text-teal-300 font-bold uppercase tracking-wider">Heart Rate</p>
            <p className="text-xl font-black text-white mt-0.5">72</p>
            <p className="text-[10px] text-slate-300">bpm • Resting</p>
          </div>

          <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-xl border border-white/10">
            <p className="text-[10px] text-teal-300 font-bold uppercase tracking-wider">SpO2 Oxygen</p>
            <p className="text-xl font-black text-teal-300 mt-0.5">98%</p>
            <p className="text-[10px] text-slate-300">Oxygen Saturation</p>
          </div>

          <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-xl border border-white/10">
            <p className="text-[10px] text-teal-300 font-bold uppercase tracking-wider">Blood Sugar (F)</p>
            <p className="text-xl font-black text-white mt-0.5">112</p>
            <p className="text-[10px] text-slate-300">mg/dL • Fasting</p>
          </div>
        </div>
      </div>

      {/* Doctor / Staff Add Record Form */}
      {showAddForm && currentRole !== 'patient' && (
        <form
          onSubmit={handleAddSubmit}
          className="bg-white rounded-xl border border-slate-200 p-6 shadow-md space-y-4 animate-slide-up"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Stethoscope className="w-4 h-4 text-teal-600" />
              New Clinical Record Entry
            </h3>
            <span className="text-xs text-slate-400">Dr. Aarohi Verma Speciality System</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Patient</label>
              <select
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
              >
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Attending Doctor</label>
              <select
                value={doctorId}
                onChange={(e) => setDoctorId(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
              >
                {doctors.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.speciality})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Record Type</label>
              <select
                value={recordType}
                onChange={(e) => setRecordType(e.target.value as MedicalRecord['type'])}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
              >
                <option value="Prescription">Prescription</option>
                <option value="Lab Report">Lab Report</option>
                <option value="Diagnosis Note">Diagnosis Note</option>
                <option value="Vaccination">Vaccination</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Record Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. Hypertension & Lipid Control Rx"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Clinical Diagnosis</label>
              <input
                type="text"
                placeholder="e.g. Stage 1 Essential Hypertension"
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
            </div>
          </div>

          {/* Vitals Input */}
          <div className="grid grid-cols-3 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">BP (mmHg)</label>
              <input
                type="text"
                value={bp}
                onChange={(e) => setBp(e.target.value)}
                className="w-full p-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">Heart Rate (bpm)</label>
              <input
                type="number"
                value={hr}
                onChange={(e) => setHr(parseInt(e.target.value) || 70)}
                className="w-full p-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">SpO2 (%)</label>
              <input
                type="number"
                value={spo2}
                onChange={(e) => setSpo2(parseInt(e.target.value) || 98)}
                className="w-full p-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Clinical Notes & Findings</label>
            <textarea
              rows={2}
              placeholder="Clinical evaluation details, diet recommendations..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 border border-slate-200 text-xs font-semibold rounded-lg text-slate-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-lg"
            >
              Save to Patient EMR
            </button>
          </div>
        </form>
      )}

      {/* Filter bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 text-xs font-semibold">
          {['All', 'Prescription', 'Lab Report', 'Diagnosis Note', 'Vaccination'].map((type) => (
            <button
              key={type}
              onClick={() => setTypeFilter(type)}
              className={`px-3 py-1.5 rounded-lg transition-all shrink-0 ${
                typeFilter === type
                  ? 'bg-teal-600 text-white font-bold shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="relative sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search records by title or doctor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-teal-500"
          />
        </div>
      </div>

      {/* Records Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredRecords.length === 0 ? (
          <div className="col-span-full bg-white p-10 rounded-xl border border-slate-200 text-center">
            <FileText className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-700">No medical records match your criteria</p>
          </div>
        ) : (
          filteredRecords.map((rec) => (
            <div
              key={rec.id}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs hover:border-teal-400 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-800 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-200">
                    {rec.type}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">{rec.date}</span>
                </div>

                <h3 className="font-bold text-slate-900 text-sm">{rec.title}</h3>

                <div className="mt-2 text-xs text-slate-600 space-y-1">
                  <p>
                    <span className="font-semibold text-slate-700">Patient:</span> {rec.patientName}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-700">Doctor:</span> {rec.doctorName} (
                    {rec.speciality})
                  </p>
                  {rec.diagnosis && (
                    <p className="text-teal-900 font-semibold bg-teal-50/50 p-2 rounded-lg mt-2">
                      Diagnosis: {rec.diagnosis}
                    </p>
                  )}
                </div>

                {rec.prescriptions && (
                  <div className="mt-3">
                    <p className="text-[11px] font-bold text-slate-500 mb-1">
                      Prescribed Medicines ({rec.prescriptions.length}):
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {rec.prescriptions.map((p, idx) => (
                        <span
                          key={idx}
                          className="bg-slate-100 text-slate-700 text-[11px] font-semibold px-2 py-0.5 rounded-md border border-slate-200"
                        >
                          💊 {p.medicineName} ({p.dosage})
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Bar */}
              <div className="pt-3 mt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-mono">Ref: {rec.id}</span>
                <button
                  onClick={() => setSelectedRecord(rec)}
                  className="bg-teal-600 hover:bg-teal-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  View & Print Report
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Printable/Detail Modal */}
      <MedicalRecordDetailModal
        record={selectedRecord}
        onClose={() => setSelectedRecord(null)}
      />
    </div>
  );
};
