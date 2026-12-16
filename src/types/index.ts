export type Role = 'invigilator' | 'admin';

export interface AuthUser {
  id: string;
  username: string;
  name: string;
  role: Role;
  designation: string;
  department: string;
  phone: string;
  email: string;
}

export type DetectionLabel =
  | 'Normal'
  | 'Looking Around'
  | 'Passing Note'
  | 'Phone Usage'
  | 'Head Down';

export interface StudentDetection {
  id: string;
  seatNo: number;
  rollNo: string;
  label: DetectionLabel;
  confidence: number;
  flagged: boolean;
  box: { left: number; top: number; width: number; height: number };
}

export interface AlertEvent {
  id: string;
  timestamp: string;
  seatNo: number;
  rollNo: string;
  studentName: string;
  label: DetectionLabel;
  confidence: number;
}

export interface BehaviorEvent {
  id: string;
  timestamp: string;
  label: DetectionLabel;
  confidence: number;
  note: string;
}

export interface Candidate {
  id: string;
  seatNo: number;
  rollNo: string;
  studentName: string;
  flaggedCount: number;
  events: BehaviorEvent[];
}
