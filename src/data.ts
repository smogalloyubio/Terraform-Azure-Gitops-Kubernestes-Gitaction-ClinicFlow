import { Patient, Doctor, Appointment, NotificationLog } from './types';

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: 'PAT-001',
    name: 'Sarah Connor',
    email: 'sarah.connor@skymail.com',
    phone: '(555) 019-2831',
    dateOfBirth: '1984-11-10',
    gender: 'Female',
    address: '4242 Cyberdyne Blvd, Los Angeles, CA',
    registeredDate: '2026-01-15'
  },
  {
    id: 'PAT-002',
    name: 'Bruce Wayne',
    email: 'bruce@waynecorp.com',
    phone: '(555) 234-5678',
    dateOfBirth: '1972-02-19',
    gender: 'Male',
    address: '1007 Mountain Drive, Gotham City, NJ',
    registeredDate: '2026-02-20'
  },
  {
    id: 'PAT-003',
    name: 'Peter Parker',
    email: 'peter.parker@dailybugle.com',
    phone: '(555) 345-6789',
    dateOfBirth: '2001-08-10',
    gender: 'Male',
    address: '20 Ingram St, Queens, NY',
    registeredDate: '2026-03-05'
  },
  {
    id: 'PAT-004',
    name: 'Diana Prince',
    email: 'diana.prince@themscyra.org',
    phone: '(555) 456-7890',
    dateOfBirth: '1918-05-20',
    gender: 'Female',
    address: 'Gateway City Museum, Gateway City, CA',
    registeredDate: '2026-03-12'
  }
];

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: 'DOC-001',
    name: 'Dr. Gregory House',
    email: 'greg.house@clinicflow.org',
    phone: '(555) 901-1234',
    specialization: 'Diagnostic Medicine',
    licenseNumber: 'LIC-77491-A',
    availability: 'Mon, Wed, Fri (9 AM - 4 PM)'
  },
  {
    id: 'DOC-002',
    name: 'Dr. Meredith Grey',
    email: 'meredith.grey@clinicflow.org',
    phone: '(555) 901-5678',
    specialization: 'General Surgery',
    licenseNumber: 'LIC-88239-B',
    availability: 'Tue, Thu (8 AM - 6 PM)'
  },
  {
    id: 'DOC-003',
    name: 'Dr. Stephen Strange',
    email: 'stephen.strange@clinicflow.org',
    phone: '(555) 901-9012',
    specialization: 'Neurosurgery',
    licenseNumber: 'LIC-10021-X',
    availability: 'Mon, Tue, Wed (10 AM - 5 PM)'
  },
  {
    id: 'DOC-004',
    name: 'Dr. Leonard McCoy',
    email: 'bones.mccoy@clinicflow.org',
    phone: '(555) 901-3456',
    specialization: 'Cardiology',
    licenseNumber: 'LIC-04423-M',
    availability: 'Thu, Fri (9 AM - 5 PM)'
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'APT-1001',
    patientId: 'PAT-001',
    doctorId: 'DOC-001',
    appointmentTime: '2026-07-15T10:30',
    status: 'CONFIRMED',
    description: 'Chronic leg pain evaluation and persistent muscle spasms.',
    createdDate: '2026-07-10T14:22'
  },
  {
    id: 'APT-1002',
    patientId: 'PAT-002',
    doctorId: 'DOC-003',
    appointmentTime: '2026-07-16T14:00',
    status: 'PENDING',
    description: 'Post-trauma spinal scan review and neurological checkup.',
    createdDate: '2026-07-12T09:15'
  },
  {
    id: 'APT-1003',
    patientId: 'PAT-003',
    doctorId: 'DOC-002',
    appointmentTime: '2026-07-14T11:00',
    status: 'COMPLETED',
    description: 'Annual wellness exam and minor spider bite inspection.',
    createdDate: '2026-07-08T16:45'
  },
  {
    id: 'APT-1004',
    patientId: 'PAT-004',
    doctorId: 'DOC-004',
    appointmentTime: '2026-07-17T09:15',
    status: 'CANCELLED',
    description: 'Routine cardiovascular health screening.',
    createdDate: '2026-07-11T11:30'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationLog[] = [
  {
    id: 'NOT-2001',
    appointmentId: 'APT-1001',
    recipientName: 'Sarah Connor',
    recipientContact: '(555) 019-2831',
    type: 'SMS',
    message: 'ClinicFlow: Your appointment with Dr. Gregory House is confirmed for July 15, 2026 at 10:30 AM.',
    sentTime: '2026-07-10T14:23',
    status: 'DELIVERED'
  },
  {
    id: 'NOT-2002',
    appointmentId: 'APT-1003',
    recipientName: 'Peter Parker',
    recipientContact: 'peter.parker@dailybugle.com',
    type: 'EMAIL',
    message: 'Subject: ClinicFlow Appointment Complete. Thank you for visiting Dr. Meredith Grey today. Your treatment notes are updated.',
    sentTime: '2026-07-14T12:05',
    status: 'SENT'
  }
];
