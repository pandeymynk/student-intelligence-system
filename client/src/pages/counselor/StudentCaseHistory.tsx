// src/pages/counselor/StudentCaseHistory.tsx

import React, { useState } from "react";
import { Layout, Card, Badge } from "@/components";
import CounselorSidebar from "./CounselorSidebar";
import { Calendar, AlertCircle, TrendingUp, FileText } from "lucide-react";

interface StudentCase {
  id: string;
  name: string;
  grade: string;
  rollNumber: string;
  email: string;
  joinDate: string;
  riskLevel: "high" | "medium" | "low" | "none";
  totalSessions: number;
  lastSessionDate: string;
  nextSessionDate?: string;
  concerns: string[];
  strengths: string[];
  caseNotes: string;
  interventions: Array<{
    date: string;
    intervention: string;
    outcome: string;
  }>;
  parentContact: string;
}

const StudentCaseHistory: React.FC = () => {
  const [students, setStudents] = useState<StudentCase[]>([
    {
      id: "1",
      name: "Rahul Kumar",
      grade: "10A",
      rollNumber: "DPS-10A-045",
      email: "rahul@school.edu",
      joinDate: "2023-06-01",
      riskLevel: "high",
      totalSessions: 4,
      lastSessionDate: "2024-03-19",
      nextSessionDate: "2024-03-25",
      concerns: [
        "Exam anxiety",
        "Stress management",
        "Sleep issues",
        "Perfectionism",
      ],
      strengths: [
        "Strong academics",
        "Quick learner",
        "Motivated",
        "Good communication",
      ],
      caseNotes:
        "Rahul is experiencing significant stress due to upcoming board exams. Shows signs of anxiety and perfectionism. Responds well to structured guidance. Family supportive.",
      interventions: [
        {
          date: "2024-03-08",
          intervention: "Stress management techniques taught",
          outcome: "Student showed interest, will practice daily",
        },
        {
          date: "2024-03-15",
          intervention: "Time management workshop",
          outcome: "Improved study schedule created",
        },
      ],
      parentContact: "+91-9876543210",
    },
    {
      id: "2",
      name: "Priya Sharma",
      grade: "10B",
      rollNumber: "DPS-10B-032",
      email: "priya@school.edu",
      joinDate: "2023-06-01",
      riskLevel: "none",
      totalSessions: 2,
      lastSessionDate: "2024-03-10",
      concerns: [],
      strengths: [
        "Excellent academics (90%+)",
        "Leadership qualities",
        "Well-adjusted",
        "Supportive peer",
      ],
      caseNotes:
        "Priya is a high-achieving student with excellent social skills. Seeking career guidance for stream selection. No behavioral or academic concerns.",
      interventions: [
        {
          date: "2024-03-10",
          intervention: "Career aptitude assessment",
          outcome: "Strong inclination towards Engineering/Science",
        },
      ],
      parentContact: "+91-9876543211",
    },
    {
      id: "3",
      name: "Arjun Singh",
      grade: "9C",
      rollNumber: "DPS-9C-087",
      email: "arjun@school.edu",
      joinDate: "2023-09-01",
      riskLevel: "low",
      totalSessions: 3,
      lastSessionDate: "2024-03-20",
      nextSessionDate: "2024-03-30",
      concerns: ["Classroom behavior", "Attention issues", "Peer conflicts"],
      strengths: [
        "Creative",
        "Sports enthusiast",
        "Improves with intervention",
      ],
      caseNotes:
        "Arjun has shown behavioral improvement following structured interventions. Benefits from encouragement and clear expectations. Making progress.",
      interventions: [
        {
          date: "2024-02-15",
          intervention: "Behavior contract established",
          outcome: "Positive change in classroom behavior",
        },
        {
          date: "2024-03-01",
          intervention: "Sports engagement encouraged",
          outcome: "Increased school engagement and confidence",
        },
      ],
      parentContact: "+91-9876543212",
    },
  ]);

  const [selectedStudent, setSelectedStudent] = useState<StudentCase | null>(
    null,
  );
  const [filterRisk, setFilterRisk] = useState<string>("all");

  const filtered = students.filter((s) => {
    if (filterRisk !== "all" && s.riskLevel !== filterRisk) return false;
    return true;
  });

  const riskColors = {
    high: "danger",
    medium: "warning",
    low: "warning",
    none: "success",
  } as const;

  return (
    <Layout sidebar={<CounselorSidebar />} title="Student Case History">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Student Profiles & Case History
        </h2>

        {/* Filter */}
        <Card title="Filter Students" className="bg-gray-50">
          <div className="flex flex-wrap gap-2">
            {["all", "high", "medium", "low", "none"].map((risk) => (
              <button
                key={risk}
                onClick={() => setFilterRisk(risk)}
                className={`px-4 py-2 rounded-lg font-medium transition-all capitalize ${
                  filterRisk === risk
                    ? "bg-primary-600 text-white"
                    : "bg-white border border-gray-300 text-gray-700 hover:border-primary-300"
                }`}
              >
                {risk === "all" ? "All Risk Levels" : risk + " Risk"}
              </button>
            ))}
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Students List */}
          <div className="lg:col-span-1 space-y-3">
            <h3 className="text-lg font-semibold text-gray-900">Students</h3>
            {filtered.map((student) => (
              <Card
                key={student.id}
                className={`cursor-pointer transition-all ${
                  selectedStudent?.id === student.id
                    ? "border-2 border-primary-600 bg-primary-50"
                    : "hover:shadow-md"
                }`}
                onClick={() => setSelectedStudent(student)}
              >
                <h4 className="font-semibold text-gray-900">{student.name}</h4>
                <p className="text-sm text-gray-600">{student.grade}</p>
                <div className="flex gap-2 mt-2">
                  <Badge
                    variant={riskColors[student.riskLevel]}
                    label={student.riskLevel}
                    size="sm"
                  />
                  <Badge
                    variant="info"
                    label={`${student.totalSessions} sessions`}
                    size="sm"
                  />
                </div>
              </Card>
            ))}
          </div>

          {/* Case Details */}
          {selectedStudent && (
            <div className="lg:col-span-2 space-y-4">
              <Card
                title={selectedStudent.name}
                subtitle={selectedStudent.grade}
              >
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-600 font-medium uppercase mb-1">
                      Roll Number
                    </p>
                    <p className="font-semibold text-gray-900">
                      {selectedStudent.rollNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-medium uppercase mb-1">
                      Total Sessions
                    </p>
                    <p className="font-semibold text-gray-900">
                      {selectedStudent.totalSessions}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-medium uppercase mb-1">
                      Last Session
                    </p>
                    <p className="font-semibold text-gray-900">
                      {selectedStudent.lastSessionDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-medium uppercase mb-1">
                      Next Session
                    </p>
                    <p className="font-semibold text-gray-900">
                      {selectedStudent.nextSessionDate || "Not scheduled"}
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-gray-100 rounded-lg mb-4">
                  <p className="text-xs text-gray-600 font-medium uppercase mb-2">
                    Contact Parent
                  </p>
                  <p className="text-sm font-semibold text-gray-900">
                    {selectedStudent.parentContact}
                  </p>
                </div>
              </Card>

              {/* Case Notes */}
              <Card title="📋 Case Notes">
                <p className="text-sm text-gray-700 leading-relaxed">
                  {selectedStudent.caseNotes}
                </p>
              </Card>

              {/* Concerns & Strengths */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedStudent.concerns.length > 0 && (
                  <Card title="⚠️ Concerns">
                    <ul className="space-y-2">
                      {selectedStudent.concerns.map((concern, idx) => (
                        <li key={idx} className="flex gap-2 text-sm">
                          <AlertCircle
                            size={16}
                            className="text-red-600 flex-shrink-0"
                          />
                          <span className="text-gray-700">{concern}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                )}

                {selectedStudent.strengths.length > 0 && (
                  <Card title="✨ Strengths">
                    <ul className="space-y-2">
                      {selectedStudent.strengths.map((strength, idx) => (
                        <li key={idx} className="flex gap-2 text-sm">
                          <TrendingUp
                            size={16}
                            className="text-success-600 flex-shrink-0"
                          />
                          <span className="text-gray-700">{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                )}
              </div>

              {/* Interventions */}
              {selectedStudent.interventions.length > 0 && (
                <Card title="📝 Intervention History">
                  <div className="space-y-3">
                    {selectedStudent.interventions.map((intervention, idx) => (
                      <div
                        key={idx}
                        className="p-3 border border-gray-200 rounded-lg"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-xs text-gray-600 font-medium">
                            {intervention.date}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-gray-900 mb-1">
                          {intervention.intervention}
                        </p>
                        <p className="text-sm text-gray-700">
                          <span className="font-medium">Outcome:</span>{" "}
                          {intervention.outcome}
                        </p>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          )}
        </div>

        {/* Summary Stats */}
        {!selectedStudent && (
          <Card title="📊 Summary Statistics">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-3 bg-primary-50 rounded-lg">
                <p className="text-xs text-gray-600 font-medium">
                  Total Students
                </p>
                <p className="text-2xl font-bold text-primary-600 mt-1">
                  {students.length}
                </p>
              </div>

              <div className="p-3 bg-red-50 rounded-lg">
                <p className="text-xs text-gray-600 font-medium">High Risk</p>
                <p className="text-2xl font-bold text-red-600 mt-1">
                  {students.filter((s) => s.riskLevel === "high").length}
                </p>
              </div>

              <div className="p-3 bg-orange-50 rounded-lg">
                <p className="text-xs text-gray-600 font-medium">
                  Avg Sessions
                </p>
                <p className="text-2xl font-bold text-orange-600 mt-1">
                  {(
                    students.reduce((sum, s) => sum + s.totalSessions, 0) /
                    students.length
                  ).toFixed(1)}
                </p>
              </div>

              <div className="p-3 bg-success-50 rounded-lg">
                <p className="text-xs text-gray-600 font-medium">
                  Well-Adjusted
                </p>
                <p className="text-2xl font-bold text-success-600 mt-1">
                  {students.filter((s) => s.riskLevel === "none").length}
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default StudentCaseHistory;
