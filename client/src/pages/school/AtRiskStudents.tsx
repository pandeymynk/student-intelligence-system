// src/pages/school/AtRiskStudents.tsx

import React, { useState, useEffect } from "react";
import { Layout, Card, LoadingSpinner, Alert, Badge } from "@/components";
import { apiClient } from "@/api/client";
import { useAuth } from "@/hooks/useAuth";
import SchoolSidebar from "./SchoolSidebar";
import { AlertTriangle, TrendingDown, MessageSquare } from "lucide-react";

interface AtRiskStudent {
  id: string;
  email: string;
  grade: string;
  riskScore: number;
  reasons: string[];
  avgMarks?: number;
  recentMarksDropPercent?: number;
  incidents?: number;
}

export const AtRiskStudents: React.FC = () => {
  const { user } = useAuth();
  const schoolId = user?.schoolId || "";

  const [atRiskStudents, setAtRiskStudents] = useState<AtRiskStudent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<"all" | "high" | "medium" | "low">(
    "all",
  );

  useEffect(() => {
    loadAtRiskStudents();
  }, [schoolId]);

  const loadAtRiskStudents = async () => {
    try {
      const response = await apiClient.getAtRiskStudents(schoolId);
      const rawStudents = response.data?.atRiskStudents || response.data || [];
      const students = rawStudents.map((student: any) => ({
        id: student.studentId || student.id,
        email: student.email,
        grade: student.grade,
        riskScore:
          student.riskLevel === "high"
            ? 85
            : student.riskLevel === "medium"
              ? 55
              : 25,
        reasons: student.reason ? [student.reason] : ["Performance concern"],
        avgMarks: student.recentAverage ?? undefined,
        recentMarksDropPercent: undefined,
        incidents: undefined,
      }));
      setAtRiskStudents(students);
    } catch (err: any) {
      setError(err.message || "Failed to load at-risk students");
    } finally {
      setIsLoading(false);
    }
  };

  const getRiskLevel = (score: number): "high" | "medium" | "low" => {
    if (score >= 70) return "high";
    if (score >= 40) return "medium";
    return "low";
  };

  const getRiskColor = (level: "high" | "medium" | "low") => {
    switch (level) {
      case "high":
        return "text-danger-600";
      case "medium":
        return "text-warning-600";
      case "low":
        return "text-info-600";
    }
  };

  const getBadgeVariant = (
    level: "high" | "medium" | "low",
  ): "danger" | "warning" | "info" => {
    switch (level) {
      case "high":
        return "danger";
      case "medium":
        return "warning";
      case "low":
        return "info";
    }
  };

  const filteredStudents = atRiskStudents.filter((student) => {
    if (filter === "all") return true;
    return getRiskLevel(student.riskScore) === filter;
  });

  return (
    <Layout sidebar={<SchoolSidebar />} title="At-Risk Students">
      {error && (
        <Alert type="error" message={error} onClose={() => setError("")} />
      )}

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">At-Risk Students</h2>

        {/* Filter Tabs */}
        <div className="flex gap-4 border-b border-gray-200">
          {(["all", "high", "medium", "low"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                filter === tab
                  ? "border-primary-600 text-primary-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)} Risk (
              {
                atRiskStudents.filter((s) =>
                  tab === "all" ? true : getRiskLevel(s.riskScore) === tab,
                ).length
              }
              )
            </button>
          ))}
        </div>

        {/* Students List */}
        {isLoading ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner size="lg" text="Loading at-risk students..." />
          </div>
        ) : filteredStudents.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {filteredStudents.map((student) => {
              const riskLevel = getRiskLevel(student.riskScore);
              const riskColor = getRiskColor(riskLevel);
              const badgeVariant = getBadgeVariant(riskLevel);

              return (
                <Card
                  key={student.id}
                  className="border-l-4 border-l-danger-500"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className={riskColor} size={20} />
                        <h3 className="text-lg font-semibold text-gray-900">
                          {student.email}
                        </h3>
                        <Badge
                          variant={badgeVariant}
                          label={`${Math.round(student.riskScore)}%`}
                        />
                      </div>
                      <p className="text-sm text-gray-600">
                        Grade {student.grade}
                      </p>
                    </div>
                    <button className="btn-secondary flex items-center gap-2">
                      <MessageSquare size={16} />
                      Contact Parent
                    </button>
                  </div>

                  {/* Risk Indicators */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    {student.avgMarks !== undefined && (
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600 font-medium">
                          Average Marks
                        </p>
                        <p className="text-2xl font-bold text-gray-900 mt-1">
                          {student.avgMarks}%
                        </p>
                      </div>
                    )}
                    {student.recentMarksDropPercent !== undefined && (
                      <div className="p-3 bg-warning-50 rounded-lg">
                        <div className="flex items-center justify-between">
                          <p className="text-xs text-warning-700 font-medium">
                            Marks Drop
                          </p>
                          <TrendingDown
                            className="text-warning-600"
                            size={16}
                          />
                        </div>
                        <p className="text-2xl font-bold text-warning-600 mt-1">
                          {student.recentMarksDropPercent}%
                        </p>
                      </div>
                    )}
                    {student.incidents !== undefined && (
                      <div className="p-3 bg-danger-50 rounded-lg">
                        <p className="text-xs text-danger-700 font-medium">
                          Behavior Incidents
                        </p>
                        <p className="text-2xl font-bold text-danger-600 mt-1">
                          {student.incidents}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Reasons */}
                  <div>
                    <p className="text-sm font-semibold text-gray-900 mb-2">
                      Risk Factors:
                    </p>
                    <ul className="space-y-1">
                      {student.reasons.map((reason, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-gray-700"
                        >
                          <span className="text-danger-600 mt-1">•</span>
                          {reason}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Items */}
                  <div className="mt-4 pt-4 border-t border-gray-200 flex gap-2">
                    <button className="btn-secondary text-sm">
                      View Profile
                    </button>
                    <button className="btn-secondary text-sm">
                      View Marks History
                    </button>
                    <button className="btn-secondary text-sm">
                      Refer to Counselor
                    </button>
                  </div>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card className="text-center py-12">
            <AlertTriangle className="mx-auto text-gray-300 mb-3" size={48} />
            <p className="text-gray-600 font-medium">
              No {filter !== "all" ? `${filter}-risk` : ""} students found!
            </p>
            <p className="text-sm text-gray-500 mt-1">
              All students are performing well. Keep monitoring their progress.
            </p>
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default AtRiskStudents;
