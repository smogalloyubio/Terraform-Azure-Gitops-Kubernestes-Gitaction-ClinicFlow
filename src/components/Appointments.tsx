import React, { useState } from 'react';
import { Appointment, Patient, Doctor } from '../types';
import { CalendarCheck, Search, Plus, Trash2, Eye, X, Check, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

interface AppointmentsProps {
  appointments: Appointment[];
  patients: Patient[];
  doctors: Doctor[];
  onBookAppointment: (appointment: Omit<Appointment, 'id' | 'createdDate'>) => void;
  onCancelAppointment: (id: string) => void;
  onNavigate: (page: 'dashboard' | 'patients' | 'doctors' | 'appointments' | 'appointment-details', id?: string) => void;
}

export default function Appointments({
  appointments,
  patients,
  doctors,
  onBookAppointment,
  onCancelAppointment,
  onNavigate
}: AppointmentsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [showBookModal, setShowBookModal] = useState(false);

  // Form states
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');
  const [description, setDescription] = useState('');

  const handleOpenBook = () => {
    setSelectedPatientId(patients[0]?.id || '');
    setSelectedDoctorId(doctors[0]?.id || '');
    // Default to tomorrow at 10 AM
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(10, 0, 0, 0);
    // Format to local ISO format yyyy-MM-ddThh:mm
    const year = tomorrow.getFullYear();
    const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const day = String(tomorrow.getDate()).padStart(2, '0');
    const hours = String(tomorrow.getHours()).padStart(2, '0');
    const minutes = String(tomorrow.getMinutes()).padStart(2, '0');
    setAppointmentTime(`${year}-${month}-${day}T${hours}:${minutes}`);
    setDescription('');
    setShowBookModal(true);
  };

  const handleSubmitBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatientId || !selectedDoctorId || !appointmentTime) return;
    onBookAppointment({
      patientId: selectedPatientId,
      doctorId: selectedDoctorId,
      appointmentTime,
      status: 'CONFIRMED', // Set to confirmed by default to trigger the confirm SMS/email simulations immediately
      description
    });
    setShowBookModal(false);
  };

  // Filter logic
  const filteredAppointments = appointments.filter(appt => {
    const patient = patients.find(p => p.id === appt.patientId);
    const doctor = doctors.find(d => d.id === appt.doctorId);
    const patientName = patient?.name.toLowerCase() || '';
    const doctorName = doctor?.name.toLowerCase() || '';
    const searchMatch = patientName.includes(searchTerm.toLowerCase()) || doctorName.includes(searchTerm.toLowerCase()) || appt.id.includes(searchTerm);
    const statusMatch = statusFilter === 'ALL' || appt.status === statusFilter;
    return searchMatch && statusMatch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-100 flex items-center gap-2 tracking-tight">
            <CalendarCheck className="w-5 h-5 text-cyan-400" />
            Appointment Schedulers
          </h2>
          <p className="text-xs text-slate-500">Book, review, or cancel appointments inside the Appointment Service container.</p>
        </div>
        <button
          onClick={handleOpenBook}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-sm font-semibold text-white rounded-xl shadow-md transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Book Appointment
        </button>
      </div>

      {/* Search & Filter Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search by Patient, Doctor or Appointment ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full rounded-xl border border-slate-800 bg-slate-900 px-10 py-3 text-slate-200 placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-sm"
          />
        </div>
        <div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="block w-full rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-300 text-sm focus:border-cyan-500 focus:outline-none"
          >
            <option value="ALL">Filter status: All Appointments</option>
            <option value="PENDING">PENDING</option>
            <option value="CONFIRMED">CONFIRMED</option>
            <option value="COMPLETED">COMPLETED</option>
            <option value="CANCELLED">CANCELLED</option>
          </select>
        </div>
      </div>

      {/* Appointments List */}
      <div className="bg-slate-900 border border-slate-800/80 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-800/60 text-sm text-left">
            <thead className="bg-slate-950 text-xs font-bold text-slate-400 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Patient</th>
                <th className="px-6 py-4">Assigned Doctor</th>
                <th className="px-6 py-4">Appointment Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40 text-slate-300">
              {filteredAppointments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    No scheduled appointments match filters.
                  </td>
                </tr>
              ) : (
                filteredAppointments.map((appt) => {
                  const patient = patients.find(p => p.id === appt.patientId);
                  const doctor = doctors.find(d => d.id === appt.doctorId);

                  return (
                    <tr key={appt.id} className="hover:bg-slate-950/40 transition-colors">
                      <td className="px-6 py-4 font-mono text-xs text-cyan-400">{appt.id}</td>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-white">{patient?.name || 'Unknown Patient'}</div>
                        <div className="text-xs text-slate-500 font-mono">{patient?.id}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-slate-200">{doctor?.name || 'Unknown Doctor'}</div>
                        <div className="text-xs text-slate-500 font-mono">{doctor?.specialization}</div>
                      </td>
                      <td className="px-6 py-4 text-xs space-y-0.5">
                        <div className="font-semibold text-slate-300">
                          {new Date(appt.appointmentTime).toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                        <div className="text-slate-500 font-mono flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-slate-600" />
                          {new Date(appt.appointmentTime).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                          appt.status === 'CONFIRMED' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                          appt.status === 'PENDING' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                          appt.status === 'COMPLETED' ? 'bg-sky-500/10 text-sky-400 border-sky-500/20' :
                          'bg-slate-800 text-slate-500 border-slate-700'
                        }`}>
                          {appt.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right space-x-1.5">
                        <button
                          onClick={() => onNavigate('appointment-details', appt.id)}
                          className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {appt.status !== 'CANCELLED' && appt.status !== 'COMPLETED' && (
                          <button
                            onClick={() => onCancelAppointment(appt.id)}
                            className="inline-flex items-center justify-center p-2 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
                            title="Cancel Appointment"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Book Appointment Modal */}
      {showBookModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
          >
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-200">Book New Appointment</h3>
              <button
                onClick={() => setShowBookModal(false)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitBook} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Select Patient Profile</label>
                <select
                  required
                  value={selectedPatientId}
                  onChange={(e) => setSelectedPatientId(e.target.value)}
                  className="block w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-slate-200 text-sm focus:border-cyan-500 focus:outline-none"
                >
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.id})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Select Specialist</label>
                <select
                  required
                  value={selectedDoctorId}
                  onChange={(e) => setSelectedDoctorId(e.target.value)}
                  className="block w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-slate-200 text-sm focus:border-cyan-500 focus:outline-none"
                >
                  {doctors.map(d => (
                    <option key={d.id} value={d.id}>{d.name} — {d.specialization}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Appointment Date & Time</label>
                <input
                  type="datetime-local"
                  required
                  value={appointmentTime}
                  onChange={(e) => setAppointmentTime(e.target.value)}
                  className="block w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-slate-200 text-sm focus:border-cyan-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Reason for Visit / Treatment Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  required
                  className="block w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-slate-200 text-sm focus:border-cyan-500 focus:outline-none"
                  placeholder="Primary complaints or medical consultation notes..."
                />
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowBookModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-cyan-500 hover:bg-cyan-600 text-xs font-bold text-white rounded-xl shadow-md transition-all flex items-center gap-1"
                >
                  <Check className="w-4 h-4" />
                  Confirm Booking
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
