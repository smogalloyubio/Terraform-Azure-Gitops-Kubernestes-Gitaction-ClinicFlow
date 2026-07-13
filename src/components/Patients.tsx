import React, { useState } from 'react';
import { Patient } from '../types';
import { Users, Search, Plus, Trash2, Edit2, X, Check, Eye } from 'lucide-react';
import { motion } from 'motion/react';

interface PatientsProps {
  patients: Patient[];
  onAddPatient: (patient: Omit<Patient, 'id' | 'registeredDate'>) => void;
  onUpdatePatient: (patient: Patient) => void;
  onDeletePatient: (id: string) => void;
}

export default function Patients({ patients, onAddPatient, onUpdatePatient, onDeletePatient }: PatientsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState('Male');
  const [address, setAddress] = useState('');

  const handleOpenAdd = () => {
    setName('');
    setEmail('');
    setPhone('');
    setDateOfBirth('');
    setGender('Male');
    setAddress('');
    setShowAddModal(true);
  };

  const handleOpenEdit = (patient: Patient) => {
    setEditingPatient(patient);
    setName(patient.name);
    setEmail(patient.email);
    setPhone(patient.phone);
    setDateOfBirth(patient.dateOfBirth);
    setGender(patient.gender);
    setAddress(patient.address);
  };

  const handleSubmitAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    onAddPatient({ name, email, phone, dateOfBirth, gender, address });
    setShowAddModal(false);
  };

  const handleSubmitEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPatient || !name || !email) return;
    onUpdatePatient({
      ...editingPatient,
      name,
      email,
      phone,
      dateOfBirth,
      gender,
      address
    });
    setEditingPatient(null);
  };

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.phone.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-100 flex items-center gap-2 tracking-tight">
            <Users className="w-5 h-5 text-teal-400" />
            Patient Registry
          </h2>
          <p className="text-xs text-slate-500">Add, edit, or remove patient files from Patient Service container.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-sm font-semibold text-white rounded-xl shadow-md transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Register Patient
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          placeholder="Filter patients by name, email, or telephone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="block w-full rounded-xl border border-slate-800 bg-slate-900 px-10 py-3.5 text-slate-200 placeholder-slate-500 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500 text-sm"
        />
      </div>

      {/* Patients Table */}
      <div className="bg-slate-900 border border-slate-800/80 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-800/60 text-sm text-left">
            <thead className="bg-slate-950 text-xs font-bold text-slate-400 uppercase tracking-wider">
              <tr>
                <th scope="col" className="px-6 py-4">ID</th>
                <th scope="col" className="px-6 py-4">Full Name</th>
                <th scope="col" className="px-6 py-4">Contact Info</th>
                <th scope="col" className="px-6 py-4">Gender & DOB</th>
                <th scope="col" className="px-6 py-4">Residential Address</th>
                <th scope="col" className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40 text-slate-300">
              {filteredPatients.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    No matching patient profiles found.
                  </td>
                </tr>
              ) : (
                filteredPatients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-slate-950/40 transition-colors">
                    <td className="px-6 py-4 font-mono text-xs text-teal-400">{patient.id}</td>
                    <td className="px-6 py-4 font-semibold text-white">{patient.name}</td>
                    <td className="px-6 py-4 space-y-0.5 text-xs">
                      <div className="text-slate-300">{patient.email}</div>
                      <div className="text-slate-500 font-mono">{patient.phone}</div>
                    </td>
                    <td className="px-6 py-4 text-xs space-y-0.5">
                      <div>{patient.gender}</div>
                      <div className="text-slate-500 font-mono">DOB: {patient.dateOfBirth}</div>
                    </td>
                    <td className="px-6 py-4 text-xs max-w-xs truncate text-slate-400">{patient.address}</td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEdit(patient)}
                        className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
                        title="Edit profile"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDeletePatient(patient.id)}
                        className="inline-flex items-center justify-center p-2 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
                        title="Delete patient record"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal Overlay */}
      {(showAddModal || editingPatient) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
          >
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-200">
                {showAddModal ? 'Register New Patient' : `Edit Profile: ${editingPatient?.name}`}
              </h3>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setEditingPatient(null);
                }}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={showAddModal ? handleSubmitAdd : handleSubmitEdit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="block w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-slate-200 text-sm focus:border-teal-500 focus:outline-none"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-slate-200 text-sm focus:border-teal-500 focus:outline-none"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Telephone</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="block w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-slate-200 text-sm focus:border-teal-500 focus:outline-none"
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Date of Birth</label>
                  <input
                    type="date"
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="block w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-slate-200 text-sm focus:border-teal-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Gender Identity</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="block w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-slate-200 text-sm focus:border-teal-500 focus:outline-none"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Residential Address</label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={2}
                  className="block w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-slate-200 text-sm focus:border-teal-500 focus:outline-none"
                  placeholder="Street name, City, State, Zip"
                />
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    setEditingPatient(null);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-teal-500 hover:bg-teal-600 text-xs font-bold text-white rounded-xl shadow-md transition-all flex items-center gap-1"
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
