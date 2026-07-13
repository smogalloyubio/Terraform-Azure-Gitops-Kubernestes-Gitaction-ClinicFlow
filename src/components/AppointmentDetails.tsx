import { Appointment, Patient, Doctor, NotificationLog } from '../types';
import { Calendar, User, Stethoscope, Bell, ArrowLeft, CheckCircle, Clock, CheckCircle2, AlertTriangle, Send } from 'lucide-react';
import { motion } from 'motion/react';

interface AppointmentDetailsProps {
  appointmentId: string;
  appointments: Appointment[];
  patients: Patient[];
  doctors: Doctor[];
  notifications: NotificationLog[];
  onUpdateStatus: (id: string, status: Appointment['status']) => void;
  onBack: () => void;
}

export default function AppointmentDetails({
  appointmentId,
  appointments,
  patients,
  doctors,
  notifications,
  onUpdateStatus,
  onBack
}: AppointmentDetailsProps) {
  const appt = appointments.find(a => a.id === appointmentId);

  if (!appt) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-slate-400">
        <AlertTriangle className="w-8 h-8 text-rose-400 mx-auto mb-3" />
        <h3 className="font-bold text-white mb-1">Appointment Not Found</h3>
        <p className="text-xs mb-4">The requested appointment reference is invalid or has been deleted.</p>
        <button onClick={onBack} className="text-xs font-semibold text-teal-400 underline">Go Back</button>
      </div>
    );
  }

  const patient = patients.find(p => p.id === appt.patientId);
  const doctor = doctors.find(d => d.id === appt.doctorId);
  const apptNotifications = notifications.filter(n => n.appointmentId === appt.id);

  return (
    <div className="space-y-6">
      {/* Back button and status header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm font-semibold transition-colors self-start"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to list
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-mono">Status:</span>
          <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
            appt.status === 'CONFIRMED' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
            appt.status === 'PENDING' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
            appt.status === 'COMPLETED' ? 'bg-sky-500/10 text-sky-400 border-sky-500/20' :
            'bg-slate-800 text-slate-500 border-slate-700'
          }`}>
            {appt.status}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Core Details (Left 2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Main Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="border-b border-slate-800/60 pb-4">
              <span className="text-[10px] uppercase font-mono tracking-wider text-teal-500">Appointment Ledger ID: {appt.id}</span>
              <h2 className="text-lg font-bold text-white mt-1">Visit Purpose & Consultation Notes</h2>
              <p className="text-slate-300 text-sm leading-relaxed mt-2.5 bg-slate-950 p-4 rounded-xl border border-slate-800/50">
                {appt.description || "No specific comments documented."}
              </p>
            </div>

            {/* Demographics Split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Patient Block */}
              <div className="bg-slate-950/60 p-4 border border-slate-800/50 rounded-xl space-y-3">
                <div className="flex items-center gap-2 font-semibold text-slate-200 text-sm">
                  <User className="w-4 h-4 text-teal-400" />
                  Patient Demographic File
                </div>
                {patient ? (
                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="text-slate-500">Name:</span> <span className="font-semibold text-white">{patient.name}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">ID:</span> <span className="font-mono text-slate-400">{patient.id}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Phone:</span> <span className="text-slate-300">{patient.phone}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Email:</span> <span className="text-slate-300">{patient.email}</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-slate-600 text-xs py-2">Demographic details unavailable.</div>
                )}
              </div>

              {/* Doctor Block */}
              <div className="bg-slate-950/60 p-4 border border-slate-800/50 rounded-xl space-y-3">
                <div className="flex items-center gap-2 font-semibold text-slate-200 text-sm">
                  <Stethoscope className="w-4 h-4 text-indigo-400" />
                  Assigned Practitioner
                </div>
                {doctor ? (
                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="text-slate-500">Doctor:</span> <span className="font-semibold text-white">{doctor.name}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Specialty:</span> <span className="text-slate-300">{doctor.specialization}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">License:</span> <span className="font-mono text-slate-400">{doctor.licenseNumber}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Phone:</span> <span className="text-slate-300">{doctor.phone}</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-slate-600 text-xs py-2">Practitioner record unavailable.</div>
                )}
              </div>
            </div>

            {/* Time schedule */}
            <div className="flex items-center gap-3 bg-teal-500/5 border border-teal-500/10 rounded-xl p-4">
              <Calendar className="w-5 h-5 text-teal-400" />
              <div>
                <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Scheduled Consultation Date & Time</div>
                <div className="text-sm font-bold text-slate-200 mt-0.5">
                  {new Date(appt.appointmentTime).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} at{' '}
                  {new Date(appt.appointmentTime).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          </div>

          {/* Microservices interaction workflow overview */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              Microservice Process Flow Details
            </h3>
            <div className="text-xs text-slate-400 leading-relaxed space-y-2">
              <p>When this appointment is active, the system executes the following cascade:</p>
              <ul className="list-disc pl-5 space-y-1 text-slate-500">
                <li><strong className="text-slate-300">Appointment Service</strong> logs the appointment status update.</li>
                <li>Queries <strong className="text-slate-300">Patient Service</strong> via <code className="text-teal-400">GET /api/patients/{appt.patientId}</code> to retrieve recipient contact details.</li>
                <li>Queries <strong className="text-slate-300">Doctor Service</strong> via <code className="text-indigo-400">GET /api/doctors/{appt.doctorId}</code> to fetch roster availability.</li>
                <li>Fires a HTTP POST event to <strong className="text-slate-300">Notification Service</strong> at <code className="text-emerald-400">POST /api/notifications</code> to dispatch transaction receipts.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Action Panel and Notifications (Right Col) */}
        <div className="space-y-6">
          {/* Action Trigger Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-200">Transition Appointment Status</h3>
            <p className="text-xs text-slate-500">Modify appointment state via Appointment Controller, triggering automated alert alerts.</p>

            <div className="space-y-2">
              {appt.status === 'CONFIRMED' || appt.status === 'PENDING' ? (
                <>
                  <button
                    onClick={() => onUpdateStatus(appt.id, 'COMPLETED')}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-xs font-bold text-white transition-all shadow"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Complete Appointment
                  </button>
                  <button
                    onClick={() => onUpdateStatus(appt.id, 'CANCELLED')}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-750 text-xs font-semibold text-slate-300 hover:text-white transition-all border border-slate-700/60"
                  >
                    Cancel Appointment
                  </button>
                </>
              ) : appt.status === 'CANCELLED' ? (
                <button
                  onClick={() => onUpdateStatus(appt.id, 'CONFIRMED')}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-xs font-bold text-white transition-all shadow"
                >
                  <Clock className="w-4 h-4" />
                  Re-schedule Appointment
                </button>
              ) : (
                <div className="text-slate-500 text-xs text-center py-3 bg-slate-950 rounded-xl border border-slate-800/40">
                  This appointment is complete and archived. No further actions required.
                </div>
              )}
            </div>
          </div>

          {/* Alert Logs */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <Bell className="w-4 h-4 text-emerald-400" />
                Notification Logs
              </h3>
              <span className="text-[10px] font-mono text-slate-500 uppercase">Simulated Service</span>
            </div>

            <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1">
              {apptNotifications.length === 0 ? (
                <div className="text-slate-600 text-center py-6 text-xs font-mono">
                  No automated alerts generated for this ledger.
                </div>
              ) : (
                apptNotifications.map((notif) => (
                  <div key={notif.id} className="p-3 bg-slate-950 border border-slate-800/60 rounded-xl space-y-2">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className={`px-1.5 py-0.5 rounded font-bold ${
                        notif.type === 'SMS' ? 'bg-teal-500/10 text-teal-400' : 'bg-indigo-500/10 text-indigo-400'
                      }`}>
                        {notif.type}
                      </span>
                      <span className="text-slate-500 font-mono">
                        {new Date(notif.sentTime).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed font-sans">{notif.message}</p>
                    <div className="flex items-center justify-between text-[10px] border-t border-slate-900 pt-1.5">
                      <span className="text-slate-500 truncate max-w-[120px]">{notif.recipientContact}</span>
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <Send className="w-2.5 h-2.5" />
                        {notif.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
