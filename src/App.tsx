/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DirectorDashboard } from './components/DirectorDashboard';
import { AppointmentBooking } from './components/AppointmentBooking';
import { MedicalRecords } from './components/MedicalRecords';
import { MedicationReminders } from './components/MedicationReminders';
import { StaffTaskLogger } from './components/StaffTaskLogger';
import { NewAppointmentModal } from './components/NewAppointmentModal';
import { NotificationToast } from './components/NotificationToast';

const AppContent: React.FC = () => {
  const { activeTab, currentRole } = useAppContext();

  const renderActiveView = () => {
    switch (activeTab) {
      case 'overview':
        if (currentRole === 'director') return <DirectorDashboard />;
        if (currentRole === 'staff') return <StaffTaskLogger />;
        return <AppointmentBooking />;
      case 'appointments':
        return <AppointmentBooking />;
      case 'records':
        return <MedicalRecords />;
      case 'reminders':
        return <MedicationReminders />;
      case 'staff_activity':
        return <StaffTaskLogger />;
      default:
        return <DirectorDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans antialiased selection:bg-teal-100 selection:text-teal-900">
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Navigation */}
        <Sidebar />

        {/* Main Workspace */}
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          <Header />
          <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto space-y-6">
            {renderActiveView()}
          </main>
        </div>
      </div>

      {/* Global Modals & Notifications */}
      <NewAppointmentModal />
      <NotificationToast />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
