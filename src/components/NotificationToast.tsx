import React from 'react';
import { useAppContext } from '../context/AppContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const NotificationToast: React.FC = () => {
  const { toast, clearToast } = useAppContext();

  if (!toast) return null;

  const bgStyles = {
    success: 'bg-teal-900 text-white border-teal-700',
    info: 'bg-slate-900 text-white border-slate-700',
    warning: 'bg-amber-900 text-white border-amber-700',
  }[toast.type];

  const Icon = {
    success: CheckCircle2,
    info: Info,
    warning: AlertCircle,
  }[toast.type];

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-md animate-slide-up">
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg ${bgStyles}`}
      >
        <Icon className="w-5 h-5 shrink-0 text-teal-400" />
        <p className="text-sm font-medium flex-1">{toast.message}</p>
        <button
          onClick={clearToast}
          className="p-1 text-slate-400 hover:text-white rounded-lg transition-colors"
          aria-label="Close toast"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
