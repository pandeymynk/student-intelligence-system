// src/pages/student/PerformanceOverview.tsx

import React, { useState, useEffect } from "react";
import { Layout, Card, LoadingSpinner, Alert, Badge } from "@/components";
import { apiClient } from "@/api/client";
import { useAuth } from "@/hooks/useAuth";
import StudentSidebar from "./StudentSidebar";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, TrendingDown } from "lucide-react";

interface Mark {
  id: string;
  subject: string;
  marks: number;
  totalMarks: number;
  examType: string;
  examDate: string;
  percentage: number;
}

interface TrendData {
  date: string;
  percentage: number;
  subject: string;
}

export const PerformanceOverview: React.FC = () => {
  const { user } = useAuth();
  const studentId = user?.id || "";

  const [marks, setMarks] = useState<Mark[]>([]);
  const [trendData, setTrendData] = useState<TrendData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [overallStats, setOverallStats] = useState({
    avgPercentage: 0,
    totalTests: 0,
    bestSubject: "N/A",
    bestScore: 0,
  });

  useEffect(() => {
    loadPerformance();
  }, [studentId]);

  const loadPerformance = async () => {
    try {
      if (!studentId) {
        setError("Student ID not found");
        return;
      }

      const response = await apiClient.getStudentMarks(studentId, 100, 0);
      const marksData = response.data || [];

      setMarks(marksData);

      // Calculate stats
      if (marksData.length > 0) {
        const avgPercentage = Math.round(
          marksData.reduce(
            (sum: number, m: any) => sum + (m.percentage || 0),
            0,
          ) / marksData.length,
        );
        const bestMark = marksData.reduce((max: any, m: any) =>
          m.percentage > max.percentage ? m : max,
        );

        setOverallStats({
          avgPercentage,
          totalTests: marksData.length,
          bestSubject: bestMark.subject,
          bestScore: bestMark.percentage,
        });
      }

      // Mock trend data
      setTrendData([
        { date: "Mar 1", percentage: 65, subject: "Mathematics" },
        { date: "Mar 5", percentage: 72, subject: "English" },
        { date: "Mar 10", percentage: 68, subject: "Science" },
        { date: "Mar 15", percentage: 75, subject: "Mathematics" },
        { date: "Mar 20", percentage: 70, subject: "History" },
        { date: "Mar 25", percentage: 78, subject: "English" },
      ]);
    } catch (err: any) {
      setError(err.message || "Failed to load performance data");
    } finally {
      setIsLoading(false);
    }
  };

  const filteredMarks = selectedSubject
    ? marks.filter((m) => m.subject === selectedSubject)
    : marks;

  const subjects = Array.from(new Set(marks.map((m) => m.subject)));

  if (isLoading) {
    return (
      <Layout sidebar={<StudentSidebar />} title="Performance Overview">
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" text="Loading your performance..." />
        </div>
      </Layout>
    );
  }

  return (
    <Layout sidebar={<StudentSidebar />} title="Performance Overview">
      {error && (
        <Alert type="error" message={error} onClose={() => setError("")} />
      )}

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Your Academic Performance
        </h2>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-primary-50 to-primary-100">
            <p className="text-sm text-gray-600 font-medium">Average Score</p>
            <p className="text-4xl font-bold text-primary-600 mt-2">
              {overallStats.avgPercentage}%
            </p>
            <p className="text-xs text-primary-500 mt-1">All subjects</p>
          </Card>

          <Card className="bg-gradient-to-br from-success-50 to-success-100">
            <p className="text-sm text-gray-600 font-medium">Total Tests</p>
            <p className="text-4xl font-bold text-success-600 mt-2">
              {overallStats.totalTests}
            </p>
            <p className="text-xs text-success-500 mt-1">Completed</p>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
            <p className="text-sm text-gray-600 font-medium">Best Subject</p>
            <p className="text-2xl font-bold text-blue-600 mt-2">
              {overallStats.bestSubject}
            </p>
            <p className="text-xs text-blue-500 mt-1">
              {overallStats.bestScore}%
            </p>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100">
            <p className="text-sm text-gray-600 font-medium">Trend</p>
            <div className="flex items-center gap-2 mt-2">
              <TrendingUp className="text-orange-600" size={24} />
              <span className="text-xl font-bold text-orange-600">
                Improving
              </span>
            </div>
            <p className="text-xs text-orange-500 mt-1">+3 points this week</p>
          </Card>
        </div>

        {/* Trend Chart */}
        <Card title="Performance Trend" subtitle="Your scores over time">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={trendData}
                margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis domain={[0, 100]} />
                <Tooltip formatter={(value) => [`${value}%`, "Score"]} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="percentage"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  name="Score (%)"
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Subject Filter */}
        <Card>
          <div className="flex items-center gap-4">
            <label className="form-label">Filter by Subject</label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="form-input w-64"
            >
              <option value="">All Subjects</option>
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
          </div>
        </Card>

        {/* Marks Table */}
        <Card
          title={`All Marks ${selectedSubject ? `- ${selectedSubject}` : ""}`}
          subtitle={`Total: ${filteredMarks.length} tests`}
        >
          {filteredMarks.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Exam Type</th>
                    <th>Marks</th>
                    <th>Percentage</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMarks.map((mark) => {
                    const isGood = mark.percentage >= 75;
                    const isPassing = mark.percentage >= 40;
                    return (
                      <tr key={mark.id}>
                        <td className="font-medium">{mark.subject}</td>
                        <td className="text-sm text-gray-600">
                          {mark.examType}
                        </td>
                        <td>
                          {mark.marks} / {mark.totalMarks}
                        </td>
                        <td>
                          <span
                            className={`font-semibold ${isGood ? "text-success-600" : isPassing ? "text-warning-600" : "text-danger-600"}`}
                          >
                            {mark.percentage}%
                          </span>
                        </td>
                        <td className="text-sm text-gray-600">
                          {new Date(mark.examDate).toLocaleDateString()}
                        </td>
                        <td>
                          <Badge
                            variant={
                              isGood
                                ? "success"
                                : isPassing
                                  ? "warning"
                                  : "danger"
                            }
                            label={
                              isGood
                                ? "Excellent"
                                : isPassing
                                  ? "Good"
                                  : "Needs Work"
                            }
                            size="sm"
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p>
                No marks recorded yet. Ask your teacher to upload marks once
                they're assessed.
              </p>
            </div>
          )}
        </Card>

        {/* Subject Analysis */}
        {marks.length > 0 && (
          <Card title="Subject Analysis" subtitle="Average by subject">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={subjects.map((subject) => {
                    const subjectMarks = marks.filter(
                      (m) => m.subject === subject,
                    );
                    const avg = Math.round(
                      subjectMarks.reduce((sum, m) => sum + m.percentage, 0) /
                        subjectMarks.length,
                    );
                    return { subject, average: avg };
                  })}
                  margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="subject" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip formatter={(value) => [`${value}%`, "Average"]} />
                  <Bar dataKey="average" fill="#3b82f6" name="Average Score" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default PerformanceOverview;
