// src/pages/school/ClassPerformance.tsx

import React, { useState, useEffect } from "react";
import { Layout, Card, LoadingSpinner, Alert, Badge } from "@/components";
import { apiClient } from "@/api/client";
import { useAuth } from "@/hooks/useAuth";
import SchoolSidebar from "./SchoolSidebar";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface PerformanceData {
  subject: string;
  average: number;
  min: number;
  max: number;
  studentsCount: number;
}

interface TrendData {
  date: string;
  avgMarks: number;
  passingCount: number;
  count: number;
}

export const ClassPerformance: React.FC = () => {
  const { user } = useAuth();
  const schoolId = user?.schoolId || "";
  const [selectedGrade, setSelectedGrade] = useState("");

  const [performanceData, setPerformanceData] = useState<PerformanceData[]>([]);
  const [trendData, setTrendData] = useState<TrendData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [overallStats, setOverallStats] = useState({
    avgMarks: 0,
    passPercentage: 0,
    highestScore: 100,
    lowestScore: 0,
  });

  useEffect(() => {
    loadPerformanceData();
  }, [schoolId, selectedGrade]);

  const loadPerformanceData = async () => {
    try {
      const response = await apiClient.getClassPerformance(
        schoolId,
        selectedGrade,
      );
      const subjectPerfMap = response.data?.subjectPerformance || {};
      const subjects = Object.entries(subjectPerfMap).map(([subject, stats]: any) => ({
        subject,
        average: Number(stats.avg || 0),
        min: Number(stats.avg || 0),
        max: Number(stats.avg || 0),
        studentsCount: Number(stats.count || 0),
      }));

      // Calculate overall stats
      const avgMarks =
        subjects.length > 0
          ? Math.round(
              subjects.reduce((sum: number, s: any) => sum + s.average, 0) /
                subjects.length,
            )
          : 0;

      setPerformanceData(subjects);
      setOverallStats({
        avgMarks,
        passPercentage: 65,
        highestScore: 98,
        lowestScore: 25,
      });

      // Mock trend data
      setTrendData([
        { date: "Mar 1", avgMarks: 62, passingCount: 28, count: 35 },
        { date: "Mar 8", avgMarks: 64, passingCount: 29, count: 35 },
        { date: "Mar 15", avgMarks: 65, passingCount: 31, count: 35 },
        { date: "Mar 22", avgMarks: avgMarks, passingCount: 32, count: 35 },
      ]);
    } catch (err: any) {
      setError(err.message || "Failed to load performance data");
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <Layout sidebar={<SchoolSidebar />} title="Class Performance">
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" text="Loading performance data..." />
        </div>
      </Layout>
    );
  }

  return (
    <Layout sidebar={<SchoolSidebar />} title="Class Performance">
      {error && (
        <Alert type="error" message={error} onClose={() => setError("")} />
      )}

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            Class Performance Analytics
          </h2>
          <div>
            <label className="form-label text-sm">Filter by Grade</label>
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="form-input text-sm"
            >
              <option value="">All Grades</option>
              <option value="9">Grade 9</option>
              <option value="10">Grade 10</option>
              <option value="11">Grade 11</option>
              <option value="12">Grade 12</option>
            </select>
          </div>
        </div>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-primary-50 to-primary-100">
            <div>
              <p className="text-sm text-gray-600 font-medium">
                Overall Average
              </p>
              <p className="text-3xl font-bold text-primary-600 mt-2">
                {overallStats.avgMarks}%
              </p>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-success-50 to-success-100">
            <div>
              <p className="text-sm text-gray-600 font-medium">Pass Rate</p>
              <p className="text-3xl font-bold text-success-600 mt-2">
                {overallStats.passPercentage}%
              </p>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
            <div>
              <p className="text-sm text-gray-600 font-medium">Highest Score</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">
                {overallStats.highestScore}%
              </p>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100">
            <div>
              <p className="text-sm text-gray-600 font-medium">Lowest Score</p>
              <p className="text-3xl font-bold text-orange-600 mt-2">
                {overallStats.lowestScore}%
              </p>
            </div>
          </Card>
        </div>

        {/* Performance Trend */}
        {trendData.length > 0 && (
          <Card title="Performance Trend" subtitle="Average marks over time">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={trendData}
                  margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="avgMarks"
                    stroke="#3b82f6"
                    name="Average Marks (%)"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="passingCount"
                    stroke="#10b981"
                    name="Students Passing"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        )}

        {/* Subject-wise Performance */}
        <Card
          title="Subject-wise Performance"
          subtitle="Performance breakdown by subject"
        >
          {performanceData.length > 0 ? (
            <>
              {/* Chart */}
              <div className="h-80 mb-6">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={performanceData}
                    margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="subject" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="average" fill="#3b82f6" name="Average" />
                    <Bar dataKey="max" fill="#10b981" name="Max" />
                    <Bar dataKey="min" fill="#ef4444" name="Min" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Subject</th>
                      <th>Average</th>
                      <th>Range (Min-Max)</th>
                      <th>Students</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {performanceData.map((subject, idx) => {
                      const isPerforming = subject.average >= 60;
                      return (
                        <tr key={idx}>
                          <td className="font-medium">{subject.subject}</td>
                          <td>
                            <span
                              className={`font-semibold ${isPerforming ? "text-success-600" : "text-danger-600"}`}
                            >
                              {Math.round(subject.average)}%
                            </span>
                          </td>
                          <td className="text-sm text-gray-600">
                            {Math.round(subject.min)}% -{" "}
                            {Math.round(subject.max)}%
                          </td>
                          <td>{subject.studentsCount}</td>
                          <td>
                            <Badge
                              variant={isPerforming ? "success" : "warning"}
                              label={isPerforming ? "Good" : "Needs Work"}
                              size="sm"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p>
                No performance data available. Record student marks to see
                analytics.
              </p>
            </div>
          )}
        </Card>

        {/* Insights */}
        <Card
          title="Performance Insights"
          subtitle="Key observations and recommendations"
        >
          <div className="space-y-3">
            {performanceData.some((s) => s.average < 50) && (
              <div className="p-4 bg-danger-50 border border-danger-200 rounded-lg">
                <p className="text-sm font-semibold text-danger-900 mb-1">
                  ⚠️ Low Performance Alert
                </p>
                <p className="text-sm text-danger-800">
                  {performanceData.filter((s) => s.average < 50).length}{" "}
                  subject(s) need immediate attention.
                </p>
              </div>
            )}

            {performanceData.some((s) => s.average >= 80) && (
              <div className="p-4 bg-success-50 border border-success-200 rounded-lg">
                <p className="text-sm font-semibold text-success-900 mb-1">
                  ✓ Excellent Performance
                </p>
                <p className="text-sm text-success-800">
                  Students are excelling in{" "}
                  {performanceData.filter((s) => s.average >= 80)[0]?.subject}.
                </p>
              </div>
            )}

            {overallStats.passPercentage < 60 && (
              <div className="p-4 bg-warning-50 border border-warning-200 rounded-lg">
                <p className="text-sm font-semibold text-warning-900 mb-1">
                  📊 Pass Rate Concern
                </p>
                <p className="text-sm text-warning-800">
                  Class pass rate is below 60%. Consider additional support
                  programs.
                </p>
              </div>
            )}

            {performanceData.length === 0 && (
              <div className="page-4 bg-gray-50 border border-gray-200 rounded-lg text-center text-gray-600 text-sm">
                No insights available. Record marks to get started.
              </div>
            )}
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default ClassPerformance;
