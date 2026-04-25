// src/pages/school/SchoolDashboard.tsx

import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { Layout, Card, LoadingSpinner, Alert } from "@/components";
import { apiClient } from "@/api/client";
import { useAuth } from "@/hooks/useAuth";
import { Users, AlertCircle, TrendingUp, Calendar } from "lucide-react";
import SchoolSidebar from "./SchoolSidebar";
import SchoolDashboardOverview from "./SchoolDashboardOverview";
import StudentManagement from "./StudentManagement";
import MarksUpload from "./MarksUpload";
import AtRiskStudents from "./AtRiskStudents";
import ClassPerformance from "./ClassPerformance";
import WeeklyReport from "./WeeklyReport";

interface DashboardStats {
  totalStudents: number;
  atRiskStudents: number;
  averageClassPerformance: number;
  thisWeekNewMarks: number;
}

const SchoolDashboardMain: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const schoolId = user?.schoolId || "";
        if (!schoolId) {
          setError("School ID not found");
          return;
        }

        const [dashboardData, weeklyData] = await Promise.all([
          apiClient.getSchoolDashboard(schoolId),
          apiClient.getWeeklyReport(schoolId),
        ]);

        const dashboard = dashboardData?.data?.dashboard || {};
        const classPerf = dashboard.class_performance || {};
        const overallAvg =
          classPerf?.subjectPerformance &&
          Object.values(classPerf.subjectPerformance).length > 0
            ? Math.round(
                Object.values(classPerf.subjectPerformance).reduce(
                  (sum: number, s: any) => sum + (s.avg || 0),
                  0,
                ) / Object.values(classPerf.subjectPerformance).length,
              )
            : 0;

        setStats({
          totalStudents:
            dashboard.total_students || dashboardData.data?.studentCount || 0,
          atRiskStudents:
            dashboard.at_risk_count || dashboardData.data?.atRiskCount || 0,
          averageClassPerformance: overallAvg || dashboardData.data?.avgPerformance || 0,
          thisWeekNewMarks:
            weeklyData.data?.newMarksRecorded || weeklyData.data?.newMarks || 0,
        });
      } catch (err: any) {
        setError(err.message || "Failed to load dashboard");
      } finally {
        setIsLoading(false);
      }
    };

    loadDashboard();
  }, [user?.schoolId]);

  if (isLoading) {
    return (
      <Layout sidebar={<SchoolSidebar />} title="School Dashboard">
        <div className="flex items-center justify-center h-96">
          <LoadingSpinner size="lg" text="Loading dashboard..." />
        </div>
      </Layout>
    );
  }

  return (
    <Layout sidebar={<SchoolSidebar />} title="School Dashboard">
      {error && (
        <Alert type="error" message={error} onClose={() => setError("")} />
      )}

      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Students */}
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Total Students
                </p>
                <p className="text-3xl font-bold text-blue-600 mt-2">
                  {stats?.totalStudents || 0}
                </p>
              </div>
              <Users className="text-blue-400" size={32} />
            </div>
          </Card>

          {/* At-Risk Students */}
          <Card className="bg-gradient-to-br from-danger-50 to-danger-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  At-Risk Students
                </p>
                <p className="text-3xl font-bold text-danger-600 mt-2">
                  {stats?.atRiskStudents || 0}
                </p>
                <p className="text-xs text-danger-500 mt-1">Need attention</p>
              </div>
              <AlertCircle className="text-danger-400" size={32} />
            </div>
          </Card>

          {/* Average Performance */}
          <Card className="bg-gradient-to-br from-success-50 to-success-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Avg Performance
                </p>
                <p className="text-3xl font-bold text-success-600 mt-2">
                  {stats?.averageClassPerformance || 0}%
                </p>
              </div>
              <TrendingUp className="text-success-400" size={32} />
            </div>
          </Card>

          {/* This Week */}
          <Card className="bg-gradient-to-br from-primary-50 to-primary-100">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">This Week</p>
                <p className="text-3xl font-bold text-primary-600 mt-2">
                  {stats?.thisWeekNewMarks || 0}
                </p>
                <p className="text-xs text-primary-500 mt-1">
                  New marks recorded
                </p>
              </div>
              <Calendar className="text-primary-400" size={32} />
            </div>
          </Card>
        </div>

        {/* Embedded Dashboard Overview */}
        <SchoolDashboardOverview schoolId={user?.schoolId || ""} />
      </div>
    </Layout>
  );
};

export const SchoolDashboard: React.FC = () => {
  return (
    <Routes>
      <Route path="" element={<SchoolDashboardMain />} />
      <Route path="students" element={<StudentManagement />} />
      <Route path="upload-marks" element={<MarksUpload />} />
      <Route path="at-risk" element={<AtRiskStudents />} />
      <Route path="performance" element={<ClassPerformance />} />
      <Route path="weekly-report" element={<WeeklyReport />} />
    </Routes>
  );
};

export default SchoolDashboard;
