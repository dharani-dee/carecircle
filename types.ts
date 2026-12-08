export type Role = 'login' | 'register';

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  photo: string;
  bloodGroup: string;
  condition: string;
  height: string;
  weight: string;
  allergies: string;
  chronicConditions: string;
  emergencyName: string;
  emergencyPhone: string;
  emergencyRelation: string;
  doctor: string;
  room: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  photo: string;
  phone: string;
  email: string;
  isGuardian: boolean;
  connectedTo: string;
}

export interface HealthReading {
  id: string;
  value: number;
  secondary?: number;
  date: string;
  time: string;
  status: 'normal' | 'elevated' | 'high' | 'low';
}

export interface VitalSign {
  id: string;
  name: string;
  short: string;
  unit: string;
  icon: 'heart' | 'thermometer' | 'activity' | 'wind' | 'droplet';
  accent: string;
  latest: HealthReading;
  history: HealthReading[];
  min: number;
  max: number;
}

export interface Appointment {
  id: string;
  doctor: string;
  specialty: string;
  hospital: string;
  date: string;
  time: string;
  purpose: string;
  status: 'upcoming' | 'completed';
  avatar: string;
}

export interface Medicine {
  id: string;
  name: string;
  dosage: string;
  photo: string;
  times: ('morning' | 'afternoon' | 'night')[];
  reminderTime: string;
  course: string;
  todayTaken: { slot: string; taken: boolean; at?: string }[];
}

export interface TimelineEvent {
  id: string;
  type: 'condition' | 'doctor' | 'medicine' | 'hospital' | 'family';
  title: string;
  detail: string;
  date: string;
  time: string;
  author: string;
}

export interface ReportFile {
  id: string;
  name: string;
  type: 'pdf' | 'image' | 'prescription';
  size: string;
  date: string;
  by: string;
  preview?: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  photo: string;
  text: string;
  time: string;
  mine?: boolean;
  kind?: 'text' | 'update' | 'medicine' | 'appointment';
}

export interface Notification {
  id: string;
  kind: 'appointment' | 'medicine' | 'message' | 'health' | 'sos';
  title: string;
  body: string;
  time: string;
  read: boolean;
}
