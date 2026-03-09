export type Role = 'super_admin' | 'school_admin' | 'teacher' | 'student' | 'parent';

export interface School {
  id: string;
  name: string;
  address?: string;
  phone?: string;
  email?: string;
  logo_url?: string;
  config: Record<string, any>;
  created_at: string;
}

export interface User {
  id: string;
  school_id: string | null;
  email: string;
  full_name: string;
  role: Role;
  avatar_url?: string;
}

export interface Teacher {
  id: string;
  school_id: string;
  specialization?: string;
  bio?: string;
  joining_date: string;
}

export interface Class {
  id: string;
  school_id: string;
  name: string;
  level: string;
  teacher_id: string | null;
  room_number?: string;
}

export interface Student {
  id: string;
  school_id: string;
  class_id: string | null;
  parent_id: string | null;
  date_of_birth?: string;
  enrollment_number: string;
  status: 'active' | 'inactive' | 'graduated';
}

export interface Subject {
  id: string;
  school_id: string;
  name: string;
  code?: string;
}

export interface Attendance {
  id: string;
  student_id: string;
  class_id: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  remarks?: string;
}

export interface Grade {
  id: string;
  student_id: string;
  exam_id: string;
  subject_id: string;
  score: number;
  grade_letter?: string;
  remarks?: string;
}

export interface Invoice {
  id: string;
  school_id: string;
  student_id: string;
  amount: number;
  description?: string;
  due_date?: string;
  status: 'pending' | 'paid' | 'overdue' | 'cancelled';
}
