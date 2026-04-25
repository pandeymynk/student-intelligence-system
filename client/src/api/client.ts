// src/api/client.ts

import axios, { AxiosInstance, AxiosResponse } from "axios";
import { AuthResponse } from "../types";

const API_URL =
  (import.meta as any).env?.VITE_API_URL || "http://localhost:5000";

class APIClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Add auth token to requests
    this.client.interceptors.request.use((config: any) => {
      const token = localStorage.getItem("authToken");
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Handle responses
    this.client.interceptors.response.use(
      (response: AxiosResponse) => response.data,
      (error: any) => {
        if (error.response?.status === 401) {
          localStorage.removeItem("authToken");
          localStorage.removeItem("user");
          window.location.href = "/login";
        }
        throw error.response?.data || error;
      },
    );
  }

  // Auth
  async signup(
    email: string,
    password: string,
    phone: string,
    role: string,
  ): Promise<AuthResponse> {
    return this.client.post("/auth/signup", { email, password, phone, role });
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    return this.client.post("/auth/login", { email, password });
  }

  async getMe(): Promise<any> {
    return this.client.get("/auth/me");
  }

  // Students
  async getStudent(id: string): Promise<any> {
    return this.client.get(`/students/${id}`);
  }

  async getStudentProfile(id: string): Promise<any> {
    return this.client.get(`/students/${id}/profile`);
  }

  async createStudent(
    schoolId: string,
    grade: string,
    stream: string,
    parentId?: string,
    rollNumber?: string,
  ): Promise<any> {
    return this.client.post("/students", {
      schoolId,
      grade,
      stream,
      parentId,
      rollNumber,
    });
  }

  async getSchoolStudents(
    schoolId: string,
    limit = 100,
    offset = 0,
  ): Promise<any> {
    return this.client.get(`/students/school/${schoolId}`, {
      params: { limit, offset },
    });
  }

  async updateStudent(
    studentId: string,
    payload: { grade?: string; stream?: string; parentId?: string },
  ): Promise<any> {
    return this.client.put(`/students/${studentId}`, payload);
  }

  async deleteStudent(studentId: string): Promise<any> {
    return this.client.delete(`/students/${studentId}`);
  }

  // Performance/Marks
  async recordMarks(
    studentId: string,
    schoolId: string,
    subject: string,
    marks: number,
    totalMarks: number,
    examType: string,
    examDate: Date,
  ): Promise<any> {
    return this.client.post("/marks", {
      studentId,
      schoolId,
      subject,
      marks,
      totalMarks,
      examType,
      examDate,
    });
  }

  async getStudentMarks(
    studentId: string,
    limit = 50,
    offset = 0,
  ): Promise<any> {
    return this.client.get(`/marks/student/${studentId}`, {
      params: { limit, offset },
    });
  }

  async getMarksComparison(schoolId: string, subject?: string): Promise<any> {
    return this.client.get(`/marks/school/${schoolId}/comparison`, {
      params: { subject },
    });
  }

  async bulkImportMarks(schoolId: string, csvContent: string): Promise<any> {
    return this.client.post("/marks/bulk/import", { schoolId, csvContent });
  }

  // Behavior
  async recordBehavior(
    studentId: string,
    tag: string,
    severity: string,
    description?: string,
  ): Promise<any> {
    return this.client.post("/behavior", {
      studentId,
      tag,
      severity,
      description,
    });
  }

  async getStudentBehavior(
    studentId: string,
    limit = 20,
    offset = 0,
  ): Promise<any> {
    return this.client.get(`/behavior/${studentId}`, {
      params: { limit, offset },
    });
  }

  async getBehaviorSummary(studentId: string): Promise<any> {
    return this.client.get(`/behavior/${studentId}/summary`);
  }

  // Skills
  async recordSkillTest(
    studentId: string,
    skillName: string,
    category: string,
    score: number,
  ): Promise<any> {
    return this.client.post("/skills", {
      studentId,
      skillName,
      category,
      score,
    });
  }

  async getSkillProfile(studentId: string): Promise<any> {
    return this.client.get(`/skills/${studentId}/profile`);
  }

  async getMonthlySkillProgress(studentId: string): Promise<any> {
    return this.client.get(`/skills/${studentId}/progress`);
  }

  // Guidance
  async generateGuidance(studentId: string): Promise<any> {
    return this.client.post("/guidance/generate", { studentId });
  }

  async getGuidanceHistory(studentId: string, limit = 20): Promise<any> {
    return this.client.get(`/guidance/${studentId}/history`, {
      params: { limit },
    });
  }

  async getLatestGuidance(studentId: string): Promise<any> {
    return this.client.get(`/guidance/${studentId}/latest`);
  }

  async getNextActions(studentId: string): Promise<any> {
    return this.client.get(`/guidance/${studentId}/next-actions`);
  }

  async getStrengthsWeaknesses(studentId: string): Promise<any> {
    return this.client.get(`/guidance/${studentId}/strengths-weaknesses`);
  }

  async getSuggestedDomains(studentId: string): Promise<any> {
    return this.client.get(`/guidance/${studentId}/domains`);
  }

  async createReport(
    studentId: string,
    reportType = "Monthly",
    isPremium = false,
  ): Promise<any> {
    return this.client.post("/guidance/report/create", {
      studentId,
      reportType,
      isPremium,
    });
  }

  async getReports(studentId: string, limit = 10): Promise<any> {
    return this.client.get(`/guidance/${studentId}/reports`, {
      params: { limit },
    });
  }

  // School
  async getSchool(id: string): Promise<any> {
    return this.client.get(`/school/${id}`);
  }

  async getSchoolDashboard(schoolId: string): Promise<any> {
    return this.client.get(`/school/${schoolId}/dashboard`);
  }

  async getAtRiskStudents(schoolId: string): Promise<any> {
    return this.client.get(`/school/${schoolId}/at-risk`);
  }

  async getClassPerformance(schoolId: string, grade?: string): Promise<any> {
    return this.client.get(`/school/${schoolId}/performance`, {
      params: { grade },
    });
  }

  async getWeeklyReport(schoolId: string): Promise<any> {
    return this.client.get(`/school/${schoolId}/weekly-report`);
  }

  // Notifications
  async getNotifications(limit = 20): Promise<any> {
    return this.client.get("/notifications", { params: { limit } });
  }

  async markNotificationAsRead(notificationId: string): Promise<any> {
    return this.client.put(`/notifications/${notificationId}/read`);
  }

  async markAllNotificationsAsRead(): Promise<any> {
    return this.client.put("/notifications/read/all");
  }

  async getNotificationPreferences(): Promise<any> {
    return this.client.get("/notifications/preferences");
  }

  async updateNotificationPreferences(preferences: any): Promise<any> {
    return this.client.put("/notifications/preferences", preferences);
  }

  // Payments
  async getSubscriptionTiers(): Promise<any> {
    return this.client.get("/payments/subscription-tiers");
  }

  async getUserSubscription(): Promise<any> {
    return this.client.get("/payments/subscription");
  }

  async createCheckoutSession(tier: string, priceId: string): Promise<any> {
    return this.client.post("/payments/checkout", { tier, priceId });
  }

  async getPaymentHistory(limit = 10): Promise<any> {
    return this.client.get("/payments/history", { params: { limit } });
  }

  async upgradeSubscription(newTier: string): Promise<any> {
    return this.client.post("/payments/upgrade", { newTier });
  }

  async cancelSubscription(): Promise<any> {
    return this.client.post("/payments/cancel");
  }

  async checkPremiumAccess(): Promise<any> {
    return this.client.get("/payments/premium-access");
  }
}

export const apiClient = new APIClient();
