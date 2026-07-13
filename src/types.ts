/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  registeredDate: string;
}

export interface Doctor {
  id: string;
  name: string;
  email: string;
  phone: string;
  specialization: string;
  licenseNumber: string;
  availability: string; // e.g., "Monday-Friday, 9:00 AM - 5:00 PM"
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  appointmentTime: string;
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  description: string;
  createdDate: string;
}

export interface NotificationLog {
  id: string;
  appointmentId: string;
  recipientName: string;
  recipientContact: string;
  type: 'SMS' | 'EMAIL';
  message: string;
  sentTime: string;
  status: 'SENT' | 'DELIVERED' | 'FAILED';
}
