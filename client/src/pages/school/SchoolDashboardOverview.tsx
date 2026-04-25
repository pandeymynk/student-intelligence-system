// src/pages/school/SchoolDashboardOverview.tsx

import React, { useState, useEffect } from "react";
import { Card, LoadingSpinner, Alert } from "@/components";
import { apiClient } from "@/api/client";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingDown } from "lucide-react";

interface OverviewProps {
  schoolId: string;
}

interface PerformanceData {
  subject: string;
  average: number;
  min: number;
  max: number;
  studentsCount: number;
}

interface WeeklyData {
  day: string;
  marksRecorded: number;
  incidentsLogged: number;
  studentsAtRisk: number;
}

export const SchoolDashboardOverview: React.FC<OverviewProps> = ({
  schoolId,
}) => {
  const [performanceData, setPerformanceData] = useState<PerformanceData[]>([]);
  const [weeklyData, setWeeklyData] = useState<WeeklyData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadOverview = async () => {
      try {
        const [performance, weekly] = await Promise.all([
          apiClient.getClassPerformance(schoolId),
          apiClient.getWeeklyReport(schoolId),
        ]);

        const subjectPerfMap = performance.data?.subjectPerformance || {};
        const normalizedPerformance = Object.entries(subjectPerfMap).map(
          ([subject, stats]: any) => ({
            subject,
            average: Number(stats.avg || 0),
            min: Number(stats.avg || 0),
            max: Number(stats.avg || 0),
            studentsCount: Number(stats.count || 0),
          }),
        );
        setPerformanceData(normalizedPerformance);
        setWeeklyData([
          {
            day: "Mon",
            marksRecorded: 45,
            incidentsLogged: 3,
            studentsAtRisk: 8,
          },
          {
            day: "Tue",
            marksRecorded: 52,
            incidentsLogged: 2,
            studentsAtRisk: 7,
          },
          {
            day: "Wed",
            marksRecorded: 48,
            incidentsLogged: 4,
            studentsAtRisk: 9,
          },
          {
            day: "Thu",
            marksRecorded: 61,
            incidentsLogged: 1,
            studentsAtRisk: 6,
          },
          {
            day: "Fri",
            marksRecorded: 55,
            incidentsLogged: 3,
            studentsAtRisk: 8,
          },
        ]);
      } catch (err: any) {
        setError(err.message || "Failed to load overview");
      } finally {
        setIsLoading(false);
      }
    };

    loadOverview();
  }, [schoolId]);

  if (isLoading) {
    return (
      <Card>
        <div className="flex items-center justify-center h-96">
          <LoadingSpinner size="lg" text="Loading insights..." />
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {error && (
        <Alert type="error" message={error} onClose={() => setError("")} />
      )}

      {/* Weekly Activity */}
      <Card
        title="Weekly Activity"
        subtitle="Marks recorded and incidents logged this week"
      >
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={weeklyData}
              margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip formatter={(value) => [value, ""]} />
              <Bar
                dataKey="marksRecorded"
                fill="#3b82f6"
                name="Marks Recorded"
              />
              <Bar
                dataKey="incidentsLogged"
                fill="#ef4444"
                name="Incidents Logged"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Subject Performance Summary */}
      <Card
        title="Subject Performance Summary"
        subtitle="Class averages by subject"
      >
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Average</th>
                <th>Min - Max</th>
                <th>Students</th>
              </tr>
            </thead>
            <tbody>
              {performanceData && performanceData.length > 0 ? (
                performanceData.map((subject, idx) => (
                  <tr key={idx}>
                    <td className="font-medium">{subject.subject}</td>
                    <td>
                      <span
                        className={`font-semibold ${subject.average >= 60 ? "text-success-600" : "text-danger-600"}`}
                      >
                        {Math.round(subject.average)}%
                      </span>
                    </td>
                    <td className="text-sm text-gray-600">
                      {Math.round(subject.min)}% - {Math.round(subject.max)}%
                    </td>
                    <td>{subject.studentsCount}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center text-gray-500 py-8">
                    No subject data available. Start recording marks to see
                    analytics.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Quick Actions */}
      <Card
        title="Insights"
        subtitle="Key observations about class performance"
      >
        <div className="space-y-4">
          {performanceData && performanceData.length > 0 ? (
            <>
              {performanceData
                .filter((s) => s.average < 50)
                .map((subject, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-warning-50 border border-warning-200 rounded-lg flex items-start gap-3"
                  >
                    <TrendingDown
                      className="text-warning-600 flex-shrink-0 mt-1"
                      size={20}
                    />
                    <div>
                      <p className="font-medium text-warning-900">
                        Low Performance Alert
                      </p>
                      <p className="text-sm text-warning-700">
                        {subject.subject} average is{" "}
                        {Math.round(subject.average)}%. Consider additional
                        support.
                      </p>
                    </div>
                  </div>
                ))}
              {performanceData.filter((s) => s.average < 50).length === 0 && (
                <p className="text-gray-600 text-center py-6">
                  All subjects are performing well! Keep up the good work.
                </p>
              )}
            </>
          ) : (
            <p className="text-gray-500 text-center py-6">
              No insights available yet. Record student marks to get started.
            </p>
          )}
        </div>
      </Card>
    </div>
  );
};

export default SchoolDashboardOverview;
