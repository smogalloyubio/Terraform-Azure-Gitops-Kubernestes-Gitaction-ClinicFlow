/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Patient, Doctor, Appointment, NotificationLog } from './types';
import {
  INITIAL_PATIENTS,
  INITIAL_DOCTORS,
  INITIAL_APPOINTMENTS,
  INITIAL_NOTIFICATIONS
} from './data';

// Components
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Patients from './components/Patients';
import Doctors from './components/Doctors';
import Appointments from './components/Appointments';
import AppointmentDetails from './components/AppointmentDetails';

// Icons
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  CalendarCheck,
  LogOut,
  RefreshCw,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [user, setUser] = useState<string | null>(() => {
    return localStorage.getItem('clinicflow_user');
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'patients' | 'doctors' | 'appointments' | 'appointment-details'>('dashboard');
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string | null>(null);

  // Core simulated databases
  const [patients, setPatients] = useState<Patient[]>(() => {
    const saved = localStorage.getItem('clinicflow_patients');
    return saved ? JSON.parse(saved) : INITIAL_PATIENTS;
  });

  const [doctors, setDoctors] = useState<Doctor[]>(() => {
    const saved = localStorage.getItem('clinicflow_doctors');
    return saved ? JSON.parse(saved) : INITIAL_DOCTORS;
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('clinicflow_appointments');
    return saved ? JSON.parse(saved) : INITIAL_APPOINTMENTS;
  });

  const [notifications, setNotifications] = useState<NotificationLog[]>(() => {
    const saved = localStorage.getItem('clinicflow_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('clinicflow_patients', JSON.stringify(patients));
  }, [patients]);

  useEffect(() => {
    localStorage.setItem('clinicflow_doctors', JSON.stringify(doctors));
  }, [doctors]);

  useEffect(() => {
    localStorage.setItem('clinicflow_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('clinicflow_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const handleLogin = (username: string) => {
    setUser(username);
    localStorage.setItem('clinicflow_user', username);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('clinicflow_user');
  };

  const handleResetData = () => {
    if (window.confirm('Reset local mock database to default clinic records?')) {
      setPatients(INITIAL_PATIENTS);
      setDoctors(INITIAL_DOCTORS);
      setAppointments(INITIAL_APPOINTMENTS);
      setNotifications(INITIAL_NOTIFICATIONS);
    }
  };

  // Nav helper
  const handleNavigate = (tab: typeof activeTab, appointmentId?: string) => {
    setActiveTab(tab);
    if (appointmentId) {
      setSelectedAppointmentId(appointmentId);
    }
    setMobileMenuOpen(false);
  };

  // Patients
  const handleAddPatient = (newPatient: Omit<Patient, 'id' | 'registeredDate'>) => {
    const id = `PAT-0${patients.length + 1}`;
    const registeredDate = new Date().toISOString().split('T')[0];
    const patientRecord: Patient = { ...newPatient, id, registeredDate };

    // Update state
    setPatients(prev => [...prev, patientRecord]);
  };

  const handleUpdatePatient = (updatedPatient: Patient) => {
    setPatients(prev => prev.map(p => p.id === updatedPatient.id ? updatedPatient : p));
  };

  const handleDeletePatient = (id: string) => {
    if (window.confirm(`Are you sure you want to delete patient ${id}?`)) {
      setPatients(prev => prev.filter(p => p.id !== id));
    }
  };

  // Doctors
  const handleAddDoctor = (newDoctor: Omit<Doctor, 'id'>) => {
    const id = `DOC-0${doctors.length + 1}`;
    const doctorRecord: Doctor = { ...newDoctor, id };
    setDoctors(prev => [...prev, doctorRecord]);
  };

  const handleUpdateDoctor = (updatedDoctor: Doctor) => {
    setDoctors(prev => prev.map(d => d.id === updatedDoctor.id ? updatedDoctor : d));
  };

  const handleDeleteDoctor = (id: string) => {
    if (window.confirm(`Are you sure you want to delete doctor ${id}?`)) {
      setDoctors(prev => prev.filter(d => d.id !== id));
    }
  };

  // Appointments (Coordinates across services!)
  const handleBookAppointment = (newAppt: Omit<Appointment, 'id' | 'createdDate'>) => {
    const apptId = `APT-${appointments.length + 1001}`;
    const createdDate = new Date().toISOString();
    const apptRecord: Appointment = { ...newAppt, id: apptId, createdDate };

    // 1. Save appointment
    setAppointments(prev => [...prev, apptRecord]);

    // Simulate Notification dispatch
    setTimeout(() => {
      const patient = patients.find(p => p.id === newAppt.patientId);
      const doctor = doctors.find(d => d.id === newAppt.doctorId);
      const recipientName = patient?.name || 'Patient';
      const docName = doctor?.name || 'Practitioner';

      const notifId = `NOT-${notifications.length + 2001}`;
      const message = `ClinicFlow: Appointment with ${docName} is BOOKED for ${new Date(newAppt.appointmentTime).toLocaleString()}. ID: ${apptId}`;

      const notifRecord: NotificationLog = {
        id: notifId,
        appointmentId: apptId,
        recipientName,
        recipientContact: patient?.phone || patient?.email || '(555) Unknown',
        type: patient?.email ? 'EMAIL' : 'SMS',
        message,
        sentTime: new Date().toISOString(),
        status: 'DELIVERED'
      };

      setNotifications(prev => [notifRecord, ...prev]);
    }, 1200);
  };

  const handleCancelAppointment = (id: string) => {
    if (window.confirm(`Cancel scheduled appointment ${id}?`)) {
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'CANCELLED' } : a));

      // Dispatch alert cancellation
      setTimeout(() => {
        const appt = appointments.find(a => a.id === id);
        if (!appt) return;
        const patient = patients.find(p => p.id === appt.patientId);

        const notifId = `NOT-${notifications.length + 2001}`;
        const notifRecord: NotificationLog = {
          id: notifId,
          appointmentId: id,
          recipientName: patient?.name || 'Patient',
          recipientContact: patient?.phone || patient?.email || '(555) Unknown',
          type: 'SMS',
          message: `ClinicFlow Notice: Your scheduled appointment ${id} has been CANCELLED.`,
          sentTime: new Date().toISOString(),
          status: 'DELIVERED'
        };

        setNotifications(prev => [notifRecord, ...prev]);
      }, 500);
    }
  };

  const handleUpdateAppointmentStatus = (id: string, status: Appointment['status']) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));

    // Send dispatch log
    setTimeout(() => {
      const appt = appointments.find(a => a.id === id);
      if (!appt) return;
      const patient = patients.find(p => p.id === appt.patientId);
      const doctor = doctors.find(d => d.id === appt.doctorId);

      const notifId = `NOT-${notifications.length + 2001}`;
      const message = status === 'COMPLETED'
        ? `ClinicFlow: Your consultation with ${doctor?.name} is marked as COMPLETED. Your medical file is updated.`
        : `ClinicFlow Alert: Appointment with ${doctor?.name} rescheduled to status: ${status}.`;

      const notifRecord: NotificationLog = {
        id: notifId,
        appointmentId: id,
        recipientName: patient?.name || 'Patient',
        recipientContact: patient?.phone || patient?.email || '(555) Unknown',
        type: 'SMS',
        message,
        sentTime: new Date().toISOString(),
        status: 'DELIVERED'
      };

      setNotifications(prev => [notifRecord, ...prev]);
    }, 600);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard
            patients={patients}
            doctors={doctors}
            appointments={appointments}
            notifications={notifications}
            onNavigate={handleNavigate}
          />
        );
      case 'patients':
        return (
          <Patients
            patients={patients}
            onAddPatient={handleAddPatient}
            onUpdatePatient={handleUpdatePatient}
            onDeletePatient={handleDeletePatient}
          />
        );
      case 'doctors':
        return (
          <Doctors
            doctors={doctors}
            onAddDoctor={handleAddDoctor}
            onUpdateDoctor={handleUpdateDoctor}
            onDeleteDoctor={handleDeleteDoctor}
          />
        );
      case 'appointments':
        return (
          <Appointments
            appointments={appointments}
            patients={patients}
            doctors={doctors}
            onBookAppointment={handleBookAppointment}
            onCancelAppointment={handleCancelAppointment}
            onNavigate={handleNavigate}
          />
        );
      case 'appointment-details':
        return (
          <AppointmentDetails
            appointmentId={selectedAppointmentId || ''}
            appointments={appointments}
            patients={patients}
            doctors={doctors}
            notifications={notifications}
            onUpdateStatus={handleUpdateAppointmentStatus}
            onBack={() => handleNavigate('appointments')}
          />
        );
      default:
        return <div>Not Found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col font-sans antialiased text-slate-200 selection:bg-teal-500/30">
      {/* Top navbar */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavigate('dashboard')}>
              <div className="bg-gradient-to-tr from-teal-500 to-indigo-600 p-2 rounded-lg">
                <Stethoscope className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Clinic<span className="text-teal-400">Flow</span>
              </span>
              <span className="hidden sm:inline-block bg-teal-500/10 text-teal-400 border border-teal-500/20 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Microservices Core
              </span>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden md:flex space-x-1">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { id: 'patients', label: 'Patients', icon: Users },
                { id: 'doctors', label: 'Doctors', icon: Stethoscope },
                { id: 'appointments', label: 'Appointments', icon: CalendarCheck }
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id || (tab.id === 'appointments' && activeTab === 'appointment-details');
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleNavigate(tab.id as any)}
                    className={`flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-lg transition-all ${
                      isActive
                        ? 'bg-slate-800 text-teal-400 border border-slate-700/80 shadow-inner'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            <div className="hidden md:flex items-center gap-4">
              {/* Reset Data Button */}
              <button
                onClick={handleResetData}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-all"
                title="Reseed databases"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reseed DB
              </button>

              <div className="h-6 w-px bg-slate-800"></div>

              {/* Profile */}
              <div className="flex items-center gap-2.5 text-xs">
                <div className="text-right">
                  <div className="font-semibold text-slate-300">{user}</div>
                  <div className="text-[10px] text-slate-500 font-mono">System Admin</div>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-rose-400 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Mobile menu trigger */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={handleResetData}
                className="p-2 text-slate-400 hover:text-white"
                title="Reseed databases"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-400 hover:text-white rounded-lg focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-3 space-y-2">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'patients', label: 'Patients', icon: Users },
              { id: 'doctors', label: 'Doctors', icon: Stethoscope },
              { id: 'appointments', label: 'Appointments', icon: CalendarCheck }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id || (tab.id === 'appointments' && activeTab === 'appointment-details');
              return (
                <button
                  key={tab.id}
                  onClick={() => handleNavigate(tab.id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold rounded-xl transition-all ${
                    isActive
                      ? 'bg-slate-850 text-teal-400 border border-slate-750'
                      : 'text-slate-400 hover:text-white hover:bg-slate-850/60'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              );
            })}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs px-2">
              <span className="text-slate-400 font-semibold">{user} (Admin)</span>
              <button onClick={handleLogout} className="flex items-center gap-1 text-rose-400 hover:text-rose-300 font-bold">
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main interactive content layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.15 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-6 text-center text-slate-600 text-xs mt-auto font-mono">
        <div className="max-w-7xl mx-auto px-4 text-center">
          ClinicFlow Core Microservices Architecture © 2026. Made for Local & Cloud Run Simulation.
        </div>
      </footer>
    </div>
  );
}
