// src/pages/counselor/SessionManagement.tsx

import React, { useState } from "react";
import { Layout, Card, Badge, Alert } from "@/components";
import CounselorSidebar from "./CounselorSidebar";
import {
  Calendar,
  Clock,
  User,
  MapPin,
  Phone,
  MessageSquare,
  Check,
  X,
} from "lucide-react";

interface CounselingSession {
  id: string;
  studentName: string;
  studentGrade: string;
  studentEmail: string;
  date: string;
  time: string;
  duration: number;
  riskLevel: "high" | "medium" | "low" | "none";
  status: "scheduled" | "in-progress" | "completed" | "cancelled";
  notes: string;
  reason: string;
  followUp?: string;
}

const SessionManagement: React.FC = () => {
  const [sessions, setSessions] = useState<CounselingSession[]>([
    {
      id: "1",
      studentName: "Rahul Kumar",
      studentGrade: "10A",
      studentEmail: "rahul@school.edu",
      date: "2024-03-25",
      time: "2:00 PM",
      duration: 45,
      riskLevel: "high",
      status: "scheduled",
      notes: "Stress management, Academic pressure",
      reason: "Student reported anxiety before exams",
      followUp: "2024-04-01",
    },
    {
      id: "2",
      studentName: "Priya Sharma",
      studentGrade: "10B",
      studentEmail: "priya@school.edu",
      date: "2024-03-22",
      time: "3:00 PM",
      duration: 45,
      riskLevel: "none",
      status: "scheduled",
      notes: "Career guidance, Stream selection",
      reason: "Pre-planned career counseling",
      followUp: undefined,
    },
    {
      id: "3",
      studentName: "Arjun Singh",
      studentGrade: "9C",
      studentEmail: "arjun@school.edu",
      date: "2024-03-20",
      time: "1:00 PM",
      duration: 45,
      riskLevel: "low",
      status: "completed",
      notes: "Behavioral concerns discussed, improvement plan created",
      reason: "Teacher referral for classroom behavior",
      followUp: "2024-03-30",
    },
    {
      id: "4",
      studentName: "Anjali Gupta",
      studentGrade: "10A",
      studentEmail: "anjali@school.edu",
      date: "2024-03-19",
      time: "2:30 PM",
      duration: 45,
      riskLevel: "medium",
      status: "completed",
      notes: "Confidence building, social skills training",
      reason: "Peer relationship issues",
      followUp: "2024-03-26",
    },
  ]);

  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterRisk, setFilterRisk] = useState<string>("all");
  const [showDetailModal, setShowDetailModal] = useState<string | null>(null);

  const filtered = sessions.filter((s) => {
    if (filterStatus !== "all" && s.status !== filterStatus) return false;
    if (filterRisk !== "all" && s.riskLevel !== filterRisk) return false;
    return true;
  });

  const markAsCompleted = (id: string) => {
    setSessions(
      sessions.map((s) => (s.id === id ? { ...s, status: "completed" } : s)),
    );
  };

  const cancelSession = (id: string) => {
    setSessions(
      sessions.map((s) => (s.id === id ? { ...s, status: "cancelled" } : s)),
    );
  };

  const riskColors = {
    high: {
      bg: "bg-red-50",
      border: "border-red-200",
      text: "text-red-900",
      badge: "danger",
    },
    medium: {
      bg: "bg-orange-50",
      border: "border-orange-200",
      text: "text-orange-900",
      badge: "warning",
    },
    low: {
      bg: "bg-yellow-50",
      border: "border-yellow-200",
      text: "text-yellow-900",
      badge: "warning",
    },
    none: {
      bg: "bg-success-50",
      border: "border-success-200",
      text: "text-success-900",
      badge: "success",
    },
  } as const;

  const statusColors = {
    scheduled: "info",
    "in-progress": "warning",
    completed: "success",
    cancelled: "danger",
  } as const;

  return (
    <Layout sidebar={<CounselorSidebar />} title="Session Management">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Counseling Sessions
        </h2>

        {/* Filters */}
        <Card title="Filter Sessions" className="bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Status
              </label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
              >
                <option value="all">All Statuses</option>
                <option value="scheduled">Scheduled</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Risk Level
              </label>
              <select
                value={filterRisk}
                onChange={(e) => setFilterRisk(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
              >
                <option value="all">All Risk Levels</option>
                <option value="high">High Risk</option>
                <option value="medium">Medium Risk</option>
                <option value="low">Low Risk</option>
                <option value="none">No Risk</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Sessions List */}
        <div className="space-y-4">
          {filtered.length === 0 ? (
            <Card>
              <p className="text-center text-gray-600">No sessions found</p>
            </Card>
          ) : (
            filtered.map((session) => {
              const colors = riskColors[session.riskLevel];
              return (
                <Card
                  key={session.id}
                  className={`${colors.bg} border-2 ${colors.border}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">
                        {session.studentName}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {session.studentGrade}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Badge
                        variant={statusColors[session.status]}
                        label={session.status}
                      />
                      <Badge
                        variant={colors.badge as any}
                        label={session.riskLevel}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-gray-600 font-medium uppercase mb-1">
                        Date & Time
                      </p>
                      <p className="font-semibold text-gray-900 flex items-center gap-2">
                        <Calendar size={16} />
                        {session.date}
                      </p>
                      <p className="text-sm text-gray-700 flex items-center gap-2 mt-1">
                        <Clock size={16} />
                        {session.time}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-600 font-medium uppercase mb-1">
                        Duration
                      </p>
                      <p className="font-semibold text-gray-900">
                        {session.duration} minutes
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-600 font-medium uppercase mb-1">
                        Contact
                      </p>
                      <p className="text-sm text-gray-700 flex items-center gap-2">
                        <MessageSquare size={16} />
                        {session.studentEmail}
                      </p>
                    </div>
                  </div>

                  <div className="mb-4 p-3 bg-white rounded-lg border border-gray-200">
                    <p className="text-xs text-gray-600 font-medium uppercase mb-2">
                      Reason for Session
                    </p>
                    <p className="text-sm text-gray-700">{session.reason}</p>
                    {session.notes && (
                      <>
                        <p className="text-xs text-gray-600 font-medium uppercase mt-3 mb-1">
                          Notes
                        </p>
                        <p className="text-sm text-gray-700">{session.notes}</p>
                      </>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowDetailModal(session.id)}
                      className="flex-1 px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium text-sm"
                    >
                      View Details
                    </button>
                    {session.status === "scheduled" && (
                      <>
                        <button
                          onClick={() => markAsCompleted(session.id)}
                          className="px-3 py-2 bg-success-600 text-white rounded-lg hover:bg-success-700 transition-colors font-medium text-sm flex items-center gap-1"
                        >
                          <Check size={16} />
                          Complete
                        </button>
                        <button
                          onClick={() => cancelSession(session.id)}
                          className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium text-sm flex items-center gap-1"
                        >
                          <X size={16} />
                          Cancel
                        </button>
                      </>
                    )}
                  </div>
                </Card>
              );
            })
          )}
        </div>

        {/* Statistics */}
        <Card title="📊 Session Statistics">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-3 bg-primary-50 rounded-lg">
              <p className="text-xs text-gray-600 font-medium">
                Total Sessions
              </p>
              <p className="text-2xl font-bold text-primary-600 mt-1">
                {sessions.length}
              </p>
            </div>

            <div className="p-3 bg-success-50 rounded-lg">
              <p className="text-xs text-gray-600 font-medium">Completed</p>
              <p className="text-2xl font-bold text-success-600 mt-1">
                {sessions.filter((s) => s.status === "completed").length}
              </p>
            </div>

            <div className="p-3 bg-orange-50 rounded-lg">
              <p className="text-xs text-gray-600 font-medium">Scheduled</p>
              <p className="text-2xl font-bold text-orange-600 mt-1">
                {sessions.filter((s) => s.status === "scheduled").length}
              </p>
            </div>

            <div className="p-3 bg-red-50 rounded-lg">
              <p className="text-xs text-gray-600 font-medium">High Risk</p>
              <p className="text-2xl font-bold text-red-600 mt-1">
                {sessions.filter((s) => s.riskLevel === "high").length}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default SessionManagement;
