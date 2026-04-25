// src/pages/counselor/CounselorDashboard.tsx

import React, { useState } from "react";
import { Layout, Card } from "@/components";
import CounselorSidebar from "./CounselorSidebar";
import { Routes, Route } from "react-router-dom";
import SessionManagement from "./SessionManagement";
import StudentCaseHistory from "./StudentCaseHistory";
import MessageCenter from "./MessageCenter";
import { Calendar, Users, AlertCircle, MessageSquare } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface SessionSummary {
  completed: number;
  upcoming: number;
  highRiskCases: number;
  averageSessionDuration: number;
}

interface StudentAtRisk {
  id: string;
  name: string;
  grade: string;
  riskLevel: "high" | "medium" | "low";
  lastSession: string;
  nextSession?: string;
}

const CounselorDashboardOverview: React.FC = () => {
  const { user } = useAuth();
  const [sessionsSummary] = useState<SessionSummary>({
    completed: 24,
    upcoming: 5,
    highRiskCases: 3,
    averageSessionDuration: 45,
  });

  const [atRiskStudents] = useState<StudentAtRisk[]>([
    {
      id: "1",
      name: "Rahul Kumar",
      grade: "10A",
      riskLevel: "high",
      lastSession: "2024-03-19",
      nextSession: "2024-03-25",
    },
    {
      id: "2",
      name: "Ananya Verma",
      grade: "10B",
      riskLevel: "medium",
      lastSession: "2024-03-15",
      nextSession: "2024-03-28",
    },
    {
      id: "3",
      name: "Rohan Patel",
      grade: "9A",
      riskLevel: "high",
      lastSession: "2024-03-18",
      nextSession: "2024-03-22",
    },
  ]);

  const sessionTrendData = [
    { month: "Jan", sessions: 18, studentsSeen: 35 },
    { month: "Feb", sessions: 22, studentsSeen: 42 },
    { month: "Mar", sessions: 24, studentsSeen: 45 },
  ];

  return (
    <Layout sidebar={<CounselorSidebar />} title="Counselor Dashboard">
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.firstName}!
          </h2>
          <p className="text-gray-600 mt-1">
            Here's your counseling activities summary
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-primary-50 to-primary-100">
            <p className="text-sm text-gray-600 font-medium">
              Completed Sessions
            </p>
            <p className="text-4xl font-bold text-primary-600 mt-2">
              {sessionsSummary.completed}
            </p>
            <p className="text-xs text-primary-500 mt-1">This month</p>
          </Card>

          <Card className="bg-gradient-to-br from-success-50 to-success-100">
            <p className="text-sm text-gray-600 font-medium">
              Upcoming Sessions
            </p>
            <p className="text-4xl font-bold text-success-600 mt-2">
              {sessionsSummary.upcoming}
            </p>
            <p className="text-xs text-success-500 mt-1">This week</p>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100">
            <p className="text-sm text-gray-600 font-medium">High-Risk Cases</p>
            <p className="text-4xl font-bold text-orange-600 mt-2">
              {sessionsSummary.highRiskCases}
            </p>
            <p className="text-xs text-orange-500 mt-1">Requiring attention</p>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
            <p className="text-sm text-gray-600 font-medium">
              Avg Session Duration
            </p>
            <p className="text-4xl font-bold text-blue-600 mt-2">
              {sessionsSummary.averageSessionDuration}m
            </p>
            <p className="text-xs text-blue-500 mt-1">Per session</p>
          </Card>
        </div>

        {/* Session Trend */}
        <Card
          title="Session Trends"
          subtitle="Sessions and student interactions over time"
        >
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sessionTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="sessions"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  name="Sessions Conducted"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="studentsSeen"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  name="Unique Students"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* At-Risk Students */}
        <Card
          title="⚠️ Students Requiring Attention"
          subtitle="Students with high or medium risk factors"
        >
          <div className="space-y-3">
            {atRiskStudents.map((student) => (
              <div
                key={student.id}
                className={`p-4 rounded-lg border-l-4 ${
                  student.riskLevel === "high"
                    ? "bg-red-50 border-l-red-600"
                    : student.riskLevel === "medium"
                      ? "bg-orange-50 border-l-orange-600"
                      : "bg-yellow-50 border-l-yellow-600"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {student.name}
                    </h4>
                    <p className="text-sm text-gray-600">{student.grade}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      student.riskLevel === "high"
                        ? "bg-red-200 text-red-800"
                        : student.riskLevel === "medium"
                          ? "bg-orange-200 text-orange-800"
                          : "bg-yellow-200 text-yellow-800"
                    }`}
                  >
                    {student.riskLevel.charAt(0).toUpperCase() +
                      student.riskLevel.slice(1)}{" "}
                    Risk
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <p className="text-gray-700">
                    Last Session: {student.lastSession}
                  </p>
                  {student.nextSession && (
                    <p className="text-gray-700">
                      Next Session: {student.nextSession}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card title="Quick Actions" subtitle="Common tasks">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <a
              href="/dashboard/counselor/sessions"
              className="p-4 border border-primary-200 rounded-lg bg-primary-50 hover:shadow-md transition-shadow cursor-pointer"
            >
              <Calendar className="text-primary-600 mb-2" size={24} />
              <h4 className="font-semibold text-primary-900">
                Manage Sessions
              </h4>
              <p className="text-xs text-primary-700 mt-1">
                View and schedule sessions
              </p>
            </a>

            <a
              href="/dashboard/counselor/students"
              className="p-4 border border-success-200 rounded-lg bg-success-50 hover:shadow-md transition-shadow cursor-pointer"
            >
              <Users className="text-success-600 mb-2" size={24} />
              <h4 className="font-semibold text-success-900">
                Student Profiles
              </h4>
              <p className="text-xs text-success-700 mt-1">
                Case history and insights
              </p>
            </a>

            <a
              href="/dashboard/counselor/messages"
              className="p-4 border border-blue-200 rounded-lg bg-blue-50 hover:shadow-md transition-shadow cursor-pointer"
            >
              <MessageSquare className="text-blue-600 mb-2" size={24} />
              <h4 className="font-semibold text-blue-900">Messages</h4>
              <p className="text-xs text-blue-700 mt-1">
                Student communications
              </p>
            </a>
          </div>
        </Card>

        {/* Notifications */}
        <Card title="📌 Notifications" subtitle="Important updates">
          <div className="space-y-2">
            {[
              {
                type: "warning",
                msg: "3 students have requested emergency sessions",
              },
              {
                type: "info",
                msg: "Dr. Singh: New referral appointment scheduled for Mar 25",
              },
              {
                type: "success",
                msg: "Session with Priya Sharma completed successfully",
              },
            ].map((notif, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-lg border-l-4 flex gap-2 ${
                  notif.type === "warning"
                    ? "bg-orange-50 border-l-orange-600"
                    : notif.type === "info"
                      ? "bg-blue-50 border-l-blue-600"
                      : "bg-success-50 border-l-success-600"
                }`}
              >
                <AlertCircle
                  size={18}
                  className={
                    notif.type === "warning"
                      ? "text-orange-600"
                      : notif.type === "info"
                        ? "text-blue-600"
                        : "text-success-600"
                  }
                />
                <p className="text-sm text-gray-700">{notif.msg}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Layout>
  );
};

const CounselorDashboard: React.FC = () => {
  return (
    <Routes>
      <Route index element={<CounselorDashboardOverview />} />
      <Route path="sessions" element={<SessionManagement />} />
      <Route path="students" element={<StudentCaseHistory />} />
      <Route path="messages" element={<MessageCenter />} />
    </Routes>
  );
};

export default CounselorDashboard;
