// src/types/index.ts

export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  role: "ADMIN" | "SCHOOL" | "STUDENT" | "PARENT" | "COUNSELOR";
  schoolId?: string;
  createdAt: Date;
  isActive: boolean;
}

export interface AuthResponse {
  success: boolean;
  statusCode: number;
  data: {
    user: Omit<User, "createdAt" | "isActive">;
    token: string;
  };
  timestamp: string;
}

export interface Student {
  id: string;
  userId: string;
  schoolId: string;
  grade: string;
  stream: string;
  rollNumber?: string;
  email?: string;
  performanceRecords: PerformanceRecord[];
  behaviorRecords: BehaviorRecord[];
  skillTests: SkillTest[];
}

export interface PerformanceRecord {
  id: string;
  subject: string;
  marks: number;
  percentage: number;
  examType: string;
  examDate: Date;
  totalMarks: number;
}

export interface BehaviorRecord {
  id: string;
  tag: string;
  severity: "Positive" | "Normal" | "Warning" | "Incident";
  description?: string;
  incidentDate: Date;
}

export interface SkillTest {
  id: string;
  skillName: string;
  category: string;
  score: number;
  testDate: Date;
}

export interface GuidanceData {
  strengths: string[];
  weaknesses: string[];
  learning_style: string;
  growth_score: number;
  reasoning: string;
  domains: string[];
  next_actions: string[];
}

export interface Report {
  id: string;
  studentId: string;
  reportType: string;
  generatedDate: Date;
  content: GuidanceData;
  isPremium: boolean;
}

export interface School {
  id: string;
  name: string;
  location: string;
  city: string;
  state: string;
  adminId: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  statusCode: number;
  data?: T;
  error?: string;
  details?: any[];
  timestamp: string;
}
