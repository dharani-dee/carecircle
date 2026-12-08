import type {
  Patient, FamilyMember, VitalSign, Appointment, Medicine, TimelineEvent,
  ReportFile, ChatMessage, Notification, HealthReading,
} from './types';

export const PATIENT: Patient = {
  id: 'p1',
  name: 'Robert Hale',
  age: 72,
  gender: 'Male',
  photo: 'https://images.pexels.com/photos/27269933/pexels-photo-27269933.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  bloodGroup: 'B+',
  condition: 'Stable — recovering from mild stroke, supervised care at home',
  height: '5\' 9"',
  weight: '74 kg',
  allergies: 'Penicillin, peanuts',
  chronicConditions: 'Hypertension, Type 2 Diabetes',
  emergencyName: 'Maya Hale',
  emergencyPhone: '+1 (555) 014-2298',
  emergencyRelation: 'Daughter',
  doctor: 'Dr. Anita Rao',
  room: 'Home care — Room 2',
};

const r = (id: string, value: number, secondary: number | undefined, date: string, time: string, status: HealthReading['status']): HealthReading =>
  ({ id, value, secondary, date, time, status });

export const VITALS: VitalSign[] = [
  {
    id: 'bp', name: 'Blood Pressure', short: 'BP', unit: 'mmHg', icon: 'activity', accent: 'text-rose-500 bg-rose-50',
    min: 60, max: 140,
    latest: r('bp0', 128, 82, 'Dec 08', '8:02 AM', 'elevated'),
    history: [
      r('bp1', 132, 86, 'Dec 07', '8:05 AM', 'elevated'),
      r('bp2', 126, 80, 'Dec 06', '8:00 AM', 'normal'),
      r('bp3', 121, 78, 'Dec 05', '7:58 AM', 'normal'),
      r('bp4', 138, 90, 'Dec 04', '8:10 AM', 'high'),
      r('bp5', 124, 79, 'Dec 03', '8:01 AM', 'normal'),
      r('bp6', 119, 76, 'Dec 02', '8:03 AM', 'normal'),
      r('bp7', 129, 84, 'Dec 01', '8:04 AM', 'elevated'),
    ],
  },
  {
    id: 'temp', name: 'Body Temperature', short: 'Temp', unit: '°F', icon: 'thermometer', accent: 'text-amber-500 bg-amber-50',
    min: 96, max: 102,
    latest: r('t0', 98.6, undefined, 'Dec 08', '7:40 AM', 'normal'),
    history: [
      r('t1', 99.1, undefined, 'Dec 07', '7:45 AM', 'elevated'),
      r('t2', 98.4, undefined, 'Dec 06', '7:42 AM', 'normal'),
      r('t3', 98.2, undefined, 'Dec 05', '7:50 AM', 'normal'),
      r('t4', 100.2, undefined, 'Dec 04', '7:44 AM', 'high'),
      r('t5', 98.7, undefined, 'Dec 03', '7:39 AM', 'normal'),
      r('t6', 98.1, undefined, 'Dec 02', '7:41 AM', 'normal'),
      r('t7', 98.5, undefined, 'Dec 01', '7:46 AM', 'normal'),
    ],
  },
  {
    id: 'pulse', name: 'Heart Pulse Rate', short: 'Pulse', unit: 'bpm', icon: 'heart', accent: 'text-red-500 bg-red-50',
    min: 50, max: 110,
    latest: r('h0', 76, undefined, 'Dec 08', '8:02 AM', 'normal'),
    history: [
      r('h1', 82, undefined, 'Dec 07', '8:06 AM', 'normal'),
      r('h2', 74, undefined, 'Dec 06', '8:00 AM', 'normal'),
      r('h3', 71, undefined, 'Dec 05', '7:58 AM', 'normal'),
      r('h4', 94, undefined, 'Dec 04', '8:12 AM', 'elevated'),
      r('h5', 78, undefined, 'Dec 03', '8:00 AM', 'normal'),
      r('h6', 69, undefined, 'Dec 02', '8:02 AM', 'normal'),
      r('h7', 80, undefined, 'Dec 01', '8:05 AM', 'normal'),
    ],
  },
  {
    id: 'spo2', name: 'Oxygen Level (SpO2)', short: 'SpO2', unit: '%', icon: 'wind', accent: 'text-sky-500 bg-sky-50',
    min: 88, max: 100,
    latest: r('o0', 97, undefined, 'Dec 08', '8:03 AM', 'normal'),
    history: [
      r('o1', 96, undefined, 'Dec 07', '8:07 AM', 'normal'),
      r('o2', 98, undefined, 'Dec 06', '8:01 AM', 'normal'),
      r('o3', 97, undefined, 'Dec 05', '8:00 AM', 'normal'),
      r('o4', 92, undefined, 'Dec 04', '8:14 AM', 'low'),
      r('o5', 97, undefined, 'Dec 03', '8:01 AM', 'normal'),
      r('o6', 98, undefined, 'Dec 02', '8:03 AM', 'normal'),
      r('o7', 96, undefined, 'Dec 01', '8:06 AM', 'normal'),
    ],
  },
  {
    id: 'sugar', name: 'Blood Sugar Level', short: 'Sugar', unit: 'mg/dL', icon: 'droplet', accent: 'text-brand bg-brand-50',
    min: 70, max: 180,
    latest: r('s0', 142, undefined, 'Dec 08', '7:30 AM', 'elevated'),
    history: [
      r('s1', 155, undefined, 'Dec 07', '7:32 AM', 'elevated'),
      r('s2', 138, undefined, 'Dec 06', '7:28 AM', 'elevated'),
      r('s3', 126, undefined, 'Dec 05', '7:35 AM', 'normal'),
      r('s4', 188, undefined, 'Dec 04', '7:40 AM', 'high'),
      r('s5', 131, undefined, 'Dec 03', '7:30 AM', 'normal'),
      r('s6', 118, undefined, 'Dec 02', '7:29 AM', 'normal'),
      r('s7', 149, undefined, 'Dec 01', '7:33 AM', 'elevated'),
    ],
  },
];

export const FAMILY: FamilyMember[] = [
  { id: 'f1', name: 'Maya Hale', relation: 'Daughter — Primary Guardian', photo: 'https://images.pexels.com/photos/29995739/pexels-photo-29995739.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', phone: '+1 (555) 014-2298', email: 'maya.hale@email.com', isGuardian: true, connectedTo: 'Robert Hale' },
  { id: 'f2', name: 'James Hale', relation: 'Son', photo: 'https://images.pexels.com/photos/8217715/pexels-photo-8217715.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', phone: '+1 (555) 014-7731', email: 'james.hale@email.com', isGuardian: false, connectedTo: 'Robert Hale' },
  { id: 'f3', name: 'Elena Hale', relation: 'Wife', photo: 'https://images.pexels.com/photos/40529579/pexels-photo-40529579.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', phone: '+1 (555) 014-4410', email: 'elena.h@email.com', isGuardian: false, connectedTo: 'Robert Hale' },
  { id: 'f4', name: 'Dr. Anita Rao', relation: 'Attending Physician', photo: 'https://images.pexels.com/photos/37346123/pexels-photo-37346123.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', phone: '+1 (555) 903-1180', email: 'a.rao@citycare.org', isGuardian: false, connectedTo: 'Robert Hale' },
];

export const APPOINTMENTS: Appointment[] = [
  { id: 'a1', doctor: 'Dr. Anita Rao', specialty: 'Neurologist', hospital: 'CityCare Medical Center', date: 'Dec 11, 2026', time: '10:30 AM', purpose: 'Post-stroke follow-up & mobility review', status: 'upcoming', avatar: 'https://images.pexels.com/photos/37346123/pexels-photo-37346123.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'a2', doctor: 'Dr. Samuel Ortiz', specialty: 'Cardiologist', hospital: 'Heartline Institute', date: 'Dec 18, 2026', time: '2:00 PM', purpose: 'Blood pressure & ECG review', status: 'upcoming', avatar: 'https://images.pexels.com/photos/8217876/pexels-photo-8217876.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'a3', doctor: 'Dr. Priya Nair', specialty: 'Endocrinologist', hospital: 'CityCare Medical Center', date: 'Dec 27, 2026', time: '11:15 AM', purpose: 'Diabetes management consultation', status: 'upcoming', avatar: 'https://images.pexels.com/photos/8727573/pexels-photo-8727573.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'a4', doctor: 'Dr. Anita Rao', specialty: 'Neurologist', hospital: 'CityCare Medical Center', date: 'Nov 27, 2026', time: '9:45 AM', purpose: 'Initial stroke assessment', status: 'completed', avatar: 'https://images.pexels.com/photos/37346123/pexels-photo-37346123.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'a5', doctor: 'Dr. Samuel Ortiz', specialty: 'Cardiologist', hospital: 'Heartline Institute', date: 'Nov 12, 2026', time: '4:30 PM', purpose: 'Holter monitor fitting', status: 'completed', avatar: 'https://images.pexels.com/photos/8217876/pexels-photo-8217876.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
];

export const MEDICINES: Medicine[] = [
  {
    id: 'm1', name: 'Atorvastatin', dosage: '10 mg · 1 tablet', photo: 'https://images.pexels.com/photos/13779112/pexels-photo-13779112.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    times: ['night'], reminderTime: '9:00 PM', course: 'Daily · 60 tablets left',
    todayTaken: [{ slot: 'night', taken: false }],
  },
  {
    id: 'm2', name: 'Metformin', dosage: '500 mg · 1 tablet', photo: 'https://images.pexels.com/photos/13779107/pexels-photo-13779107.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    times: ['morning', 'night'], reminderTime: '8:00 AM · 8:00 PM', course: 'Daily · 120 tablets left',
    todayTaken: [{ slot: 'morning', taken: true, at: '8:12 AM' }, { slot: 'night', taken: false }],
  },
  {
    id: 'm3', name: 'Aspirin', dosage: '75 mg · 1 tablet', photo: 'https://images.pexels.com/photos/35166625/pexels-photo-35166625.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    times: ['morning'], reminderTime: '8:00 AM', course: 'Daily · 40 tablets left',
    todayTaken: [{ slot: 'morning', taken: true, at: '8:05 AM' }],
  },
  {
    id: 'm4', name: 'Vitamin D3', dosage: '1000 IU · 1 capsule', photo: 'https://images.pexels.com/photos/13779114/pexels-photo-13779114.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    times: ['afternoon'], reminderTime: '1:30 PM', course: 'Daily · 90 capsules left',
    todayTaken: [{ slot: 'afternoon', taken: false }],
  },
];

export const TIMELINE: TimelineEvent[] = [
  { id: 'tl1', type: 'condition', title: 'Condition update — Stable', detail: 'Robert slept well through the night. Slight stiffness in left arm in the morning, improved after breakfast.', date: 'Dec 08, 2026', time: '8:30 AM', author: 'Maya Hale' },
  { id: 'tl2', type: 'medicine', title: 'Morning medicines taken', detail: 'Metformin (8:12 AM) and Aspirin (8:05 AM) marked as taken.', date: 'Dec 08, 2026', time: '8:15 AM', author: 'Elena Hale' },
  { id: 'tl3', type: 'doctor', title: 'Nurse visit completed', detail: 'Home nurse checked vitals. Blood pressure slightly elevated, doctor notified.', date: 'Dec 08, 2026', time: '8:05 AM', author: 'Care Nurse Lily' },
  { id: 'tl4', type: 'family', title: 'Family video call', detail: 'James joined from out of town. Robert is in good spirits after the call.', date: 'Dec 07, 2026', time: '6:45 PM', author: 'James Hale' },
  { id: 'tl5', type: 'hospital', title: 'Lab results received', detail: 'Complete blood count and lipid profile uploaded to Health Reports.', date: 'Dec 07, 2026', time: '2:10 PM', author: 'CityCare Lab' },
  { id: 'tl6', type: 'condition', title: 'Condition update — Good day', detail: 'Walked 15 minutes in the garden with support. Appetite normal.', date: 'Dec 07, 2026', time: '11:00 AM', author: 'Maya Hale' },
  { id: 'tl7', type: 'medicine', title: 'Dosage adjusted', detail: 'Dr. Rao reduced evening Aspirin to alternate days after review.', date: 'Dec 05, 2026', time: '5:00 PM', author: 'Dr. Anita Rao' },
  { id: 'tl8', type: 'hospital', title: 'Physiotherapy session', detail: 'Third mobility session at CityCare Rehab. Left-hand grip improving.', date: 'Dec 04, 2026', time: '3:30 PM', author: 'CityCare Rehab' },
];

export const REPORTS: ReportFile[] = [
  { id: 'rp1', name: 'Lipid Profile — Nov 2026.pdf', type: 'pdf', size: '412 KB', date: 'Dec 07, 2026', by: 'CityCare Lab' },
  { id: 'rp2', name: 'Discharge Summary — Stroke Care.pdf', type: 'pdf', size: '1.2 MB', date: 'Nov 30, 2026', by: 'CityCare Medical Center' },
  { id: 'rp3', name: 'Prescription — Dec 05.jpg', type: 'prescription', size: '380 KB', date: 'Dec 05, 2026', by: 'Dr. Anita Rao', preview: 'https://images.pexels.com/photos/13779112/pexels-photo-13779112.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
  { id: 'rp4', name: 'Chest X-Ray Report.png', type: 'image', size: '905 KB', date: 'Nov 28, 2026', by: 'Heartline Institute', preview: 'https://images.pexels.com/photos/13779107/pexels-photo-13779107.jpeg?auto=compress&cs=tinysrgb&h=650&w=940' },
];

export const MESSAGES: ChatMessage[] = [
  { id: 'g1', sender: 'Maya Hale', photo: 'https://images.pexels.com/photos/29995739/pexels-photo-29995739.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', text: 'Good morning everyone. Dad slept well, he is having breakfast now.', time: '7:55 AM' },
  { id: 'g2', sender: 'Care Nurse Lily', photo: 'https://images.pexels.com/photos/37346123/pexels-photo-37346123.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', text: 'Morning vitals done. BP 128/82 — a touch high, within expected range for him. Pulse 76.', time: '8:10 AM', kind: 'update' },
  { id: 'g3', sender: 'Elena Hale', photo: 'https://images.pexels.com/photos/40529579/pexels-photo-40529579.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', text: 'Metformin and Aspirin given. He took them without any trouble.', time: '8:18 AM', kind: 'medicine' },
  { id: 'g4', sender: 'James Hale', photo: 'https://images.pexels.com/photos/8217715/pexels-photo-8217715.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', text: 'Reminder — Dad\'s follow-up with Dr. Rao is this Friday at 10:30 AM. I can drive them there.', time: '9:02 AM', kind: 'appointment' },
  { id: 'g5', sender: 'Maya Hale', photo: 'https://images.pexels.com/photos/29995739/pexels-photo-29995739.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', text: 'That would be great, James. I will confirm the appointment today.', time: '9:10 AM' },
];

export const NOTIFICATIONS: Notification[] = [
  { id: 'n1', kind: 'appointment', title: 'Appointment reminder', body: 'Dr. Anita Rao — post-stroke follow-up on Dec 11 at 10:30 AM.', time: '10 min ago', read: false },
  { id: 'n2', kind: 'medicine', title: 'Medicine reminder', body: 'Vitamin D3 1000 IU due at 1:30 PM today.', time: '25 min ago', read: false },
  { id: 'n3', kind: 'message', title: 'New family message', body: 'James Hale: Reminder — Dad\'s follow-up is this Friday.', time: '1 hr ago', read: false },
  { id: 'n4', kind: 'health', title: 'Health update', body: 'Blood pressure slightly elevated at 128/82. Nurse has notified the doctor.', time: '2 hrs ago', read: true },
  { id: 'n5', kind: 'sos', title: 'SOS alert — resolved', body: 'Test alert triggered from SOS screen on Nov 30. Maya was notified.', time: 'Yesterday', read: true },
  { id: 'n6', kind: 'appointment', title: 'Appointment completed', body: 'Physiotherapy session at CityCare Rehab completed on Dec 04.', time: 'Dec 04', read: true },
];

export const SOS_CONTACTS = [
  { name: 'Maya Hale', relation: 'Daughter · Guardian', phone: '+1 (555) 014-2298' },
  { name: 'James Hale', relation: 'Son', phone: '+1 (555) 014-7731' },
  { name: 'Elena Hale', relation: 'Wife', phone: '+1 (555) 014-4410' },
  { name: 'CityCare Emergency', relation: 'Hospital Ambulance', phone: '+1 (555) 911-0000' },
];
