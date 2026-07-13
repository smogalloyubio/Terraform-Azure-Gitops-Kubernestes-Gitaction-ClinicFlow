import React, { useState } from 'react';
import { Doctor } from '../types';
import { Stethoscope, Search, Plus, Trash2, Edit2, X, Check, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface DoctorsProps {
  doctors: Doctor[];
  onAddDoctor: (doctor: Omit<Doctor, 'id'>) => void;
  onUpdateDoctor: (doctor: Doctor) => void;
  onDeleteDoctor: (id: string) => void;
}

export default function Doctors({ doctors, onAddDoctor, onUpdateDoctor, onDeleteDoctor }: DoctorsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [availability, setAvailability] = useState('');

  const handleOpenAdd = () => {
    setName('');
    setEmail('');
    setPhone('');
    setSpecialization('');
    setLicenseNumber('');
    setAvailability('Monday-Friday, 9:00 AM - 5:00 PM');
    setShowAddModal(true);
  };

  const handleOpenEdit = (doctor: Doctor) => {
    setEditingDoctor(doctor);
    setName(doctor.name);
    setEmail(doctor.email);
    setPhone(doctor.phone);
    setSpecialization(doctor.specialization);
    setLicenseNumber(doctor.licenseNumber);
    setAvailability(doctor.availability);
  };

  const handleSubmitAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !specialization) return;
    onAddDoctor({ name, email, phone, specialization, licenseNumber, availability });
    setShowAddModal(false);
  };

  const handleSubmitEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDoctor || !name || !email || !specialization) return;
    onUpdateDoctor({
      ...editingDoctor,
      name,
      email,
      phone,
      specialization,
      licenseNumber,
      availability
    });
    setEditingDoctor(null);
  };

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.licenseNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-100 flex items-center gap-2 tracking-tight">
            <Stethoscope className="w-5 h-5 text-indigo-400" />
            Medical Staff Roster
          </h2>
          <p className="text-xs text-slate-500">Manage doctor files, specialties, and schedules inside Doctor Service container.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-sm font-semibold text-white rounded-xl shadow-md transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Add Doctor Profile
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          placeholder="Filter doctors by name, license number, or specialization (e.g. Diagnostic)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="block w-full rounded-xl border border-slate-800 bg-slate-900 px-10 py-3.5 text-slate-200 placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm"
        />
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredDoctors.length === 0 ? (
          <div className="col-span-full bg-slate-900 border border-slate-800/80 rounded-2xl py-12 text-center text-slate-500 text-sm">
            No doctors found matching criteria.
          </div>
        ) : (
          filteredDoctors.map((doctor) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-sm hover:border-slate-700/80 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/25 uppercase">
                      {doctor.specialization}
                    </span>
                    <h3 className="text-base font-bold text-white">{doctor.name}</h3>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">ID: {doctor.id}</span>
                </div>

                <div className="mt-4 space-y-2.5 text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 font-semibold w-20">License:</span>
                    <span className="font-mono text-slate-300">{doctor.licenseNumber}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 font-semibold w-20">Email:</span>
                    <span className="text-slate-300">{doctor.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 font-semibold w-20">Phone:</span>
                    <span className="font-mono text-slate-300">{doctor.phone}</span>
                  </div>
                  <div className="flex items-start gap-2 pt-1 border-t border-slate-800/60 mt-2">
                    <Clock className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Standard Availability</div>
                      <div className="text-slate-300 font-medium mt-0.5">{doctor.availability}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800/60 flex items-center justify-end gap-2">
                <button
                  onClick={() => handleOpenEdit(doctor)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-750 rounded-lg transition-all"
                >
                  <Edit2 className="w-3 h-3" />
                  Edit Schedule
                </button>
                <button
                  onClick={() => onDeleteDoctor(doctor.id)}
                  className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all"
                  title="Delete doctor profile"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Add / Edit Modal */}
      {(showAddModal || editingDoctor) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
          >
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-200">
                {showAddModal ? 'Add Doctor Profile' : `Edit Profile: ${editingDoctor?.name}`}
              </h3>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setEditingDoctor(null);
                }}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={showAddModal ? handleSubmitAdd : handleSubmitEdit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Doctor Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="block w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-slate-200 text-sm focus:border-indigo-500 focus:outline-none"
                    placeholder="Dr. Gregory House"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-slate-200 text-sm focus:border-indigo-500 focus:outline-none"
                    placeholder="greg.house@clinicflow.org"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Telephone</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="block w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-slate-200 text-sm focus:border-indigo-500 focus:outline-none"
                    placeholder="(555) 901-1234"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Specialization</label>
                  <input
                    type="text"
                    required
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    className="block w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-slate-200 text-sm focus:border-indigo-500 focus:outline-none"
                    placeholder="Diagnostic Medicine"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">License Number</label>
                  <input
                    type="text"
                    value={licenseNumber}
                    onChange={(e) => setLicenseNumber(e.target.value)}
                    className="block w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-slate-200 text-sm focus:border-indigo-500 focus:outline-none"
                    placeholder="LIC-77491-A"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Standard Schedule</label>
                <input
                  type="text"
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                  className="block w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-slate-200 text-sm focus:border-indigo-500 focus:outline-none"
                  placeholder="Mon, Wed, Fri (9 AM - 4 PM)"
                />
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    setEditingDoctor(null);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-xs font-bold text-white rounded-xl shadow-md transition-all flex items-center gap-1"
                >
                  <Check className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
