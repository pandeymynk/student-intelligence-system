// src/pages/parent/ParentDashboard.tsx

import React, { useState, useEffect } from "react";
import { Layout, Card, Badge } from "@/components";
import ParentSidebar from "./ParentSidebar";
import { Routes, Route } from "react-router-dom";
import PerformanceReports from "./PerformanceReports";
import AlertsNotifications from "./AlertsNotifications";
import CounselorBooking from "./CounselorBooking";
import ChildrenManagement from "./ChildrenManagement";
import { TrendingUp, AlertTriangle, Award, Calendar } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

interface ChildSummary {
  id: string;
  name: string;
  grade: string;
  school: string;
  averageScore: number;
  trend: "up" | "down" | "stable";
  status: "excellent" | "good" | "needs-attention";
  tests: number;
  lastUpdate: string;
}

const ParentDashboardOverview: React.FC = () => {
  const { user } = useAuth();
  const [children] = useState<ChildSummary[]>([
    {
      id: "1",
      name: "Rahul Kumar",
      grade: "10A",
      school: "Delhi Public School",
      averageScore: 78,
      trend: "up",
      status: "good",
      tests: 24,
      lastUpdate: "2024-03-20",
    },
    {
      id: "2",
      name: "Priya Sharma",
      grade: "9B",
      school: "Delhi Public School",
      averageScore: 85,
      trend: "up",
      status: "excellent",
      tests: 20,
      lastUpdate: "2024-03-19",
    },
  ]);

  // Fetch parent's children on mount
  useEffect(() => {
    // API call would go here: getParentChildren(parent.id)
  }, []);

  // Calculate statistics
  const avgScore = Math.round(
    children.reduce((sum, c) => sum + c.averageScore, 0) / children.length,
  );
  const excellentCount = children.filter(
    (c) => c.status === "excellent",
  ).length;
  const needsAttention = children.filter(
    (c) => c.status === "needs-attention",
  ).length;

  const statusColor = {
    excellent: "success",
    good: "info",
    "needs-attention": "danger",
  } as const;

  return (
    <Layout sidebar={<ParentSidebar />} title="Parent Dashboard">
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.firstName}!
          </h2>
          <p className="text-gray-600 mt-1">
            Here's your family's learning snapshot
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-primary-50 to-primary-100">
            <p className="text-sm text-gray-600 font-medium">Children</p>
            <p className="text-4xl font-bold text-primary-600 mt-2">
              {children.length}
            </p>
            <p className="text-xs text-primary-500 mt-1">Being tracked</p>
          </Card>

          <Card className="bg-gradient-to-br from-success-50 to-success-100">
            <p className="text-sm text-gray-600 font-medium">Average Score</p>
            <p className="text-4xl font-bold text-success-600 mt-2">
              {avgScore}%
            </p>
            <p className="text-xs text-success-500 mt-1">Overall performance</p>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100">
            <p className="text-sm text-gray-600 font-medium">Excellent</p>
            <p className="text-4xl font-bold text-orange-600 mt-2">
              {excellentCount}
            </p>
            <p className="text-xs text-orange-500 mt-1">Child/children</p>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100">
            <p className="text-sm text-gray-600 font-medium">Needs Attention</p>
            <p className="text-4xl font-bold text-red-600 mt-2">
              {needsAttention}
            </p>
            <p className="text-xs text-red-500 mt-1">Require support</p>
          </Card>
        </div>

        {/* Children Overview */}
        <Card
          title="Your Children"
          subtitle="Quick overview of each child's performance"
        >
          <div className="grid grid-cols-1 gap-4">
            {children.map((child) => (
              <div
                key={child.id}
                className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {child.name}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {child.grade} • {child.school}
                    </p>
                  </div>
                  <Badge
                    variant={statusColor[child.status]}
                    label={child.status.replace("-", " ")}
                  />
                </div>

                <div className="grid grid-cols-3 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-gray-600 font-medium">
                      Avg Score
                    </p>
                    <p className="text-2xl font-bold text-primary-600">
                      {child.averageScore}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-medium">
                      Tests Done
                    </p>
                    <p className="text-2xl font-bold text-success-600">
                      {child.tests}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-medium">Trend</p>
                    <div className="flex items-center gap-1 mt-1">
                      <TrendingUp
                        size={20}
                        className={
                          child.trend === "up"
                            ? "text-success-600"
                            : child.trend === "down"
                              ? "text-red-600"
                              : "text-gray-600"
                        }
                      />
                      <span className="text-sm font-semibold text-gray-700">
                        {child.trend === "up"
                          ? "↑"
                          : child.trend === "down"
                            ? "↓"
                            : "→"}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-gray-500">
                  Last updated: {child.lastUpdate}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card title="Quick Actions" subtitle="Common tasks">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <a
              href="/dashboard/parent/reports"
              className="p-4 border border-primary-200 rounded-lg bg-primary-50 hover:shadow-md transition-shadow cursor-pointer"
            >
              <Award className="text-primary-600 mb-2" size={24} />
              <h4 className="font-semibold text-primary-900">View Reports</h4>
              <p className="text-xs text-primary-700 mt-1">
                Monthly performance summaries
              </p>
            </a>

            <a
              href="/dashboard/parent/alerts"
              className="p-4 border border-orange-200 rounded-lg bg-orange-50 hover:shadow-md transition-shadow cursor-pointer"
            >
              <AlertTriangle className="text-orange-600 mb-2" size={24} />
              <h4 className="font-semibold text-orange-900">View Alerts</h4>
              <p className="text-xs text-orange-700 mt-1">
                Recent notifications and updates
              </p>
            </a>

            <a
              href="/dashboard/parent/counselor"
              className="p-4 border border-success-200 rounded-lg bg-success-50 hover:shadow-md transition-shadow cursor-pointer"
            >
              <Calendar className="text-success-600 mb-2" size={24} />
              <h4 className="font-semibold text-success-900">Book Counselor</h4>
              <p className="text-xs text-success-700 mt-1">
                Schedule a guidance session
              </p>
            </a>

            <a
              href="/dashboard/parent/children"
              className="p-4 border border-blue-200 rounded-lg bg-blue-50 hover:shadow-md transition-shadow cursor-pointer"
            >
              <TrendingUp className="text-blue-600 mb-2" size={24} />
              <h4 className="font-semibold text-blue-900">Manage Children</h4>
              <p className="text-xs text-blue-700 mt-1">
                View detailed child profiles
              </p>
            </a>
          </div>
        </Card>

        {/* Alerts Summary */}
        <Card title="⚠️ Recent Alerts" subtitle="Important updates">
          <div className="space-y-2">
            {[
              {
                type: "warning",
                message:
                  "Rahul has 3 consecutive low scores in Physics. Consider scheduling tutoring.",
                date: "2024-03-20",
              },
              {
                type: "info",
                message:
                  "Priya achieved 90%+ in Mathematics. Great performance!",
                date: "2024-03-19",
              },
              {
                type: "warning",
                message:
                  "Chemistry test on 2024-03-25. Recommend revision soon.",
                date: "2024-03-18",
              },
            ].map((alert, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-lg border-l-4 ${
                  alert.type === "warning"
                    ? "bg-warning-50 border-warning-500 text-warning-900"
                    : "bg-info-50 border-info-500 text-info-900"
                }`}
              >
                <p className="text-sm font-medium">{alert.message}</p>
                <p className="text-xs mt-1 opacity-75">{alert.date}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Layout>
  );
};

const ParentDashboard: React.FC = () => {
  return (
    <Routes>
      <Route index element={<ParentDashboardOverview />} />
      <Route path="reports" element={<PerformanceReports />} />
      <Route path="alerts" element={<AlertsNotifications />} />
      <Route path="counselor" element={<CounselorBooking />} />
      <Route path="children" element={<ChildrenManagement />} />
    </Routes>
  );
};

export default ParentDashboard;
