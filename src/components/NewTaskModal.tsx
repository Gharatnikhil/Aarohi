import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { X, CheckSquare, User, Tag, AlertCircle } from 'lucide-react';
import { StaffTask } from '../types';

export const NewTaskModal: React.FC = () => {
  const { isTaskModalOpen, setIsTaskModalOpen, addStaffTask } = useAppContext();

  const [staffName, setStaffName] = useState('Nurse Priya');
  const [staffRole, setStaffRole] = useState('Head Staff Nurse');
  const [taskTitle, setTaskTitle] = useState('');
  const [category, setCategory] = useState<StaffTask['category']>('Inventory');
  const [priority, setPriority] = useState<StaffTask['priority']>('Normal');
  const [notes, setNotes] = useState('');

  if (!isTaskModalOpen) return null;

  const staffOptions = [
    { name: 'Nurse Priya', role: 'Head Staff Nurse' },
    { name: 'Admin Rahul', role: 'Front Desk & Billing Executive' },
    { name: 'Staff Amit', role: 'Patient Care Coordinator' },
    { name: 'Sanitation Staff Ramesh', role: 'Facility Maintenance' },
    { name: 'Lab Tech Ananya', role: 'Pathology Lab Assistant' },
  ];

  const handleStaffChange = (name: string) => {
    setStaffName(name);
    const matched = staffOptions.find((s) => s.name === name);
    if (matched) setStaffRole(matched.role);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;

    addStaffTask({
      staffName,
      staffRole,
      taskTitle,
      category,
      priority,
      notes,
    });

    setIsTaskModalOpen(false);
    setTaskTitle('');
    setNotes('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-lg w-full overflow-hidden animate-slide-up">
        {/* Modal Header */}
        <div className="bg-slate-50 p-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center">
              <CheckSquare className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-base">Log Staff Daily Task</h2>
              <p className="text-xs text-slate-500">Track operations & update Center work logs</p>
            </div>
          </div>
          <button
            onClick={() => setIsTaskModalOpen(false)}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Staff Member */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Staff Member Logging Activity
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <select
                value={staffName}
                onChange={(e) => handleStaffChange(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:border-teal-500"
              >
                {staffOptions.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name} — {s.role}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Task Title */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Task Title / Description *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Disinfect OPD Room 101, Batch medication reminder calls"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-teal-500"
            />
          </div>

          {/* Category & Priority Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Category
              </label>
              <div className="relative">
                <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as StaffTask['category'])}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:border-teal-500"
                >
                  <option value="Inventory">Inventory</option>
                  <option value="Patient Records">Patient Records</option>
                  <option value="Medication Batch">Medication Batch</option>
                  <option value="Sterilization">Sterilization</option>
                  <option value="Consultation Prep">Consultation Prep</option>
                  <option value="Lab Sample">Lab Sample</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Priority
              </label>
              <div className="relative">
                <AlertCircle className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as StaffTask['priority'])}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:outline-none focus:border-teal-500"
                >
                  <option value="Normal">Normal</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="High">High Priority</option>
                </select>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Initial Notes or Handover Comments
            </label>
            <textarea
              rows={2}
              placeholder="Add details for Dr. Aarohi Verma and staff tracking..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-teal-500 resize-none"
            />
          </div>

          {/* Action buttons */}
          <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsTaskModalOpen(false)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5"
            >
              Log Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
