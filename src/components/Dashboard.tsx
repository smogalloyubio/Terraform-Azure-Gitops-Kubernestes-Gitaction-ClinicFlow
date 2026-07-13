import { Patient, Doctor, Appointment, NotificationLog } from '../types';
import { Users, CalendarCheck, FileSpreadsheet, BellRing, ArrowRight, UserPlus, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardProps {
  patients: Patient[];
  doctors: Doctor[];
  appointments: Appointment[];
  notifications: NotificationLog[];
  onNavigate: (page: 'dashboard' | 'patients' | 'doctors' | 'appointments' | 'appointment-details', id?: string) => void;
}

export default function Dashboard({ patients, doctors, appointments, notifications, onNavigate }: DashboardProps) {
  const activeAppointments = appointments.filter(a => a.status === 'CONFIRMED' || a.status === 'PENDING');

  const stats = [
    { label: 'Total Patients', value: patients.length, icon: Users },
    { label: 'Active Doctors', value: doctors.length, icon: Clock },
    { label: 'Appointments', value: appointments.length, icon: CalendarCheck },
    { label: 'Alerts', value: notifications.length, icon: BellRing }
  ];

  return (
    <div className="grid grid-cols-4 grid-rows-3 gap-6 h-[650px]">
      {/* Clinic Performance - Featured Card */}
      <div className="col-span-2 row-span-1 bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-8 text-white flex flex-col justify-between shadow-lg">
        <div>
          <div className="text-sm font-bold opacity-80 uppercase tracking-widest">Clinic Overview</div>
          <div className="text-3xl font-bold mt-2">Welcome back, Dr. Miller</div>
        </div>
        <div className="flex gap-8">
          <div>
            <div className="text-sm opacity-80">Active Patients</div>
            <div className="text-2xl font-bold">{patients.length}</div>
          </div>
          <div>
            <div className="text-sm opacity-80">Pending Appointments</div>
            <div className="text-2xl font-bold">{activeAppointments.length}</div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      {stats.map((stat, i) => (
        <div key={stat.label} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label}</div>
          <div className="text-4xl font-bold text-slate-950 mt-2">{stat.value}</div>
          <div className="mt-2 text-blue-600">
            <stat.icon className="w-6 h-6" />
          </div>
        </div>
      ))}

      {/* Appointments List */}
      <div className="col-span-3 row-span-2 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm flex flex-col">
        <div className="text-lg font-bold text-slate-950 mb-6">Upcoming Appointments</div>
        <div className="space-y-4 overflow-y-auto pr-2 flex-1">
          {activeAppointments.map((appt) => {
            const patient = patients.find(p => p.id === appt.patientId);
            const doctor = doctors.find(d => d.id === appt.doctorId);
            return (
              <div key={appt.id} className="grid grid-cols-4 gap-4 items-center border-b border-slate-100 pb-4 text-sm text-slate-700">
                <div className="font-semibold text-slate-950">{patient?.name}</div>
                <div>{doctor?.name}</div>
                <div>{new Date(appt.appointmentTime).toLocaleDateString()}</div>
                <div className="text-blue-600 font-medium">{appt.status}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row-span-2 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm flex flex-col gap-4">
        <div className="text-lg font-bold text-slate-950 mb-2">Actions</div>
        <button onClick={() => onNavigate('patients')} className="w-full p-4 bg-slate-50 rounded-2xl text-sm font-semibold text-slate-950 hover:bg-slate-100 text-left">Register Patient</button>
        <button onClick={() => onNavigate('appointments')} className="w-full p-4 bg-slate-50 rounded-2xl text-sm font-semibold text-slate-950 hover:bg-slate-100 text-left">Book Appointment</button>
        <button onClick={() => onNavigate('doctors')} className="w-full p-4 bg-slate-50 rounded-2xl text-sm font-semibold text-slate-950 hover:bg-slate-100 text-left">Manage Doctors</button>
      </div>
    </div>
  );
}
