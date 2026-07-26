import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import {
  CheckSquare,
  Plus,
  Filter,
  Clock,
  User,
  AlertCircle,
  Tag,
  CheckCircle2,
  TrendingUp,
  SlidersHorizontal,
} from 'lucide-react';
import { StaffTask } from '../types';
import { NewTaskModal } from './NewTaskModal';

export const StaffTaskLogger: React.FC = () => {
  const {
    staffTasks,
    addStaffTask,
    updateTaskStatus,
    setIsTaskModalOpen,
    currentRole,
  } = useAppContext();

  const [staffFilter, setStaffFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  // Filter tasks
  const filteredTasks = staffTasks.filter((t) => {
    if (staffFilter !== 'All' && t.staffName !== staffFilter) {
      return false;
    }

    if (statusFilter !== 'All' && t.status !== statusFilter) {
      return false;
    }

    return true;
  });

  const staffList = [
    'Nurse Priya',
    'Admin Rahul',
    'Staff Amit',
    'Sanitation Staff Ramesh',
    'Lab Tech Ananya',
  ];

  const completedCount = staffTasks.filter((t) => t.status === 'Completed').length;
  const inProgressCount = staffTasks.filter((t) => t.status === 'In Progress').length;
  const pendingCount = staffTasks.filter((t) => t.status === 'Pending').length;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-200">
            Staff Work Tracker
          </span>
          <h2 className="text-lg font-bold text-slate-900 mt-2">
            Center Staff Daily Tasks & Activity Logs
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Log work updates, adjust task progress, and keep Center Director Dr. Nikhil Ashok Gharat updated in real-time.
          </p>
        </div>

        <button
          onClick={() => setIsTaskModalOpen(true)}
          className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5 shrink-0"
        >
          <Plus className="w-4 h-4" />
          Log New Staff Task
        </button>
      </div>

      {/* Staff Operational Metrics Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 uppercase font-bold">Tasks Completed</p>
            <p className="text-2xl font-black text-teal-700 mt-1">{completedCount}</p>
          </div>
          <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center text-teal-800 font-bold">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 uppercase font-bold">In Progress</p>
            <p className="text-2xl font-black text-blue-600 mt-1">{inProgressCount}</p>
          </div>
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-800 font-bold">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 uppercase font-bold">Pending Tasks</p>
            <p className="text-2xl font-black text-amber-700 mt-1">{pendingCount}</p>
          </div>
          <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-amber-800 font-bold">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Status Filter buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 text-xs font-semibold">
          {['All', 'Pending', 'In Progress', 'Completed'].map((status) => (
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

        {/* Staff Member filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500 shrink-0">Filter Staff:</span>
          <select
            value={staffFilter}
            onChange={(e) => setStaffFilter(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none focus:border-teal-500"
          >
            <option value="All">All Staff Members</option>
            {staffList.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Task List Cards */}
      <div className="space-y-4">
        {filteredTasks.length === 0 ? (
          <div className="bg-white p-10 rounded-xl border border-slate-200 text-center">
            <CheckSquare className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-700">No staff tasks logged for this filter</p>
          </div>
        ) : (
          filteredTasks.map((task) => {
            const isCompleted = task.status === 'Completed';
            const isInProgress = task.status === 'In Progress';

            const priorityBadge = {
              High: 'bg-rose-100 text-rose-800 border-rose-200',
              Medium: 'bg-amber-100 text-amber-800 border-amber-200',
              Normal: 'bg-slate-100 text-slate-600 border-slate-200',
            }[task.priority];

            return (
              <div
                key={task.id}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs hover:border-teal-300 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-200">
                      #{task.id}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${priorityBadge}`}
                    >
                      {task.priority} Priority
                    </span>
                    <span className="text-[10px] bg-teal-50 text-teal-800 px-2 py-0.5 rounded-md font-bold">
                      {task.category}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm">{task.taskTitle}</h3>

                  <p className="text-xs text-slate-500">
                    Logged by <span className="font-bold text-slate-800">{task.staffName}</span> ({task.staffRole}) at{' '}
                    <span className="font-semibold text-slate-700">{task.loggedTime}</span>
                  </p>

                  {task.notes && (
                    <p className="text-xs text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100">
                      Notes: {task.notes}
                    </p>
                  )}

                  {/* Interactive Progress Bar & Slider for Staff */}
                  <div className="pt-2">
                    <div className="flex items-center justify-between text-xs text-slate-500 font-semibold mb-1">
                      <span>Task Completion Progress</span>
                      <span className="font-bold text-teal-700">{task.progressPercentage}%</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={5}
                        value={task.progressPercentage}
                        onChange={(e) => {
                          const val = parseInt(e.target.value);
                          const newStatus = val === 100 ? 'Completed' : val > 0 ? 'In Progress' : 'Pending';
                          updateTaskStatus(task.id, newStatus, val);
                        }}
                        className="w-full accent-teal-600 cursor-pointer h-1.5"
                      />
                    </div>
                  </div>
                </div>

                {/* Quick Status Control Actions */}
                <div className="flex md:flex-col items-center md:items-end justify-between border-t md:border-t-0 md:border-l border-slate-100 pt-3 md:pt-0 md:pl-6 gap-2 shrink-0">
                  <span
                    className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase border ${
                      isCompleted
                        ? 'bg-teal-100 text-teal-800 border-teal-200'
                        : isInProgress
                        ? 'bg-blue-100 text-blue-800 border-blue-200'
                        : 'bg-slate-100 text-slate-600 border-slate-200'
                    }`}
                  >
                    {task.status}
                  </span>

                  <div className="flex items-center gap-1.5 mt-2">
                    {!isCompleted && (
                      <button
                        onClick={() => updateTaskStatus(task.id, 'Completed', 100)}
                        className="bg-teal-600 hover:bg-teal-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1 shadow-2xs"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Complete Task
                      </button>
                    )}
                    {task.status === 'Pending' && (
                      <button
                        onClick={() => updateTaskStatus(task.id, 'In Progress', 50)}
                        className="bg-blue-100 hover:bg-blue-200 text-blue-900 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
                      >
                        Start Task
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <NewTaskModal />
    </div>
  );
};
