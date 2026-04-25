// src/pages/parent/PerformanceReports.tsx

import React, { useState } from "react";
import { Layout, Card, Badge } from "@/components";
import ParentSidebar from "./ParentSidebar";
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
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Download, Calendar } from "lucide-react";

interface Report {
  id: string;
  child: string;
  month: string;
  status: "excellent" | "good" | "needs-improvement";
  averageScore: number;
  subjectData: Array<{ subject: string; score: number }>;
  highlights: string[];
  concerns: string[];
  recommendations: string[];
}

const PerformanceReports: React.FC = () => {
  const [selectedMonth, setSelectedMonth] = useState<string>("March 2024");
  const [selectedChild, setSelectedChild] = useState<string>("1");

  const children = ["Rahul Kumar", "Priya Sharma"];
  const months = [
    "March 2024",
    "February 2024",
    "January 2024",
    "December 2023",
  ];

  const reports: Record<string, Report> = {
    "1-March 2024": {
      id: "1",
      child: "Rahul Kumar",
      month: "March 2024",
      status: "good",
      averageScore: 78,
      subjectData: [
        { subject: "Mathematics", score: 82 },
        { subject: "Physics", score: 72 },
        { subject: "Chemistry", score: 75 },
        { subject: "English", score: 82 },
        { subject: "History", score: 76 },
      ],
      highlights: [
        "Excellent performance in Mathematics with 82% score",
        "Strong improvement in Chemistry from 68% to 75%",
        "Consistent attendance (95%)",
        "Active participation in class activities",
      ],
      concerns: [
        "Physics score slightly below average at 72%",
        "Needs more focus on conceptual understanding in Physics",
        "Missed 1 assignment submission deadline",
      ],
      recommendations: [
        "Schedule 2 Physics tutoring sessions per week",
        "Practice more problem-solving exercises in Physics",
        "Increase study time for Physics from 5 to 8 hours weekly",
        "Use interactive physics simulations for visual learning",
      ],
    },
    "2-March 2024": {
      id: "2",
      child: "Priya Sharma",
      month: "March 2024",
      status: "excellent",
      averageScore: 85,
      subjectData: [
        { subject: "Mathematics", score: 88 },
        { subject: "Physics", score: 87 },
        { subject: "Chemistry", score: 84 },
        { subject: "English", score: 86 },
        { subject: "History", score: 82 },
      ],
      highlights: [
        "Outstanding scores across all subjects (82-88%)",
        "Ranked 5th in class",
        "100% attendance this month",
        "Excellent project submission on Environmental Science",
        "Working as peer tutor for classmates",
      ],
      concerns: [],
      recommendations: [
        "Consider advanced coursework or optional topics",
        "Prepare for competitive exams with additional challenges",
        "Continue mentoring other students",
      ],
    },
  };

  const currentReport = reports[`${selectedChild}-${selectedMonth}`];

  if (!currentReport) {
    return (
      <Layout sidebar={<ParentSidebar />} title="Performance Reports">
        <Card>
          <p className="text-center text-gray-600">
            No report available for this selection
          </p>
        </Card>
      </Layout>
    );
  }

  const handleDownloadPDF = () => {
    const reportHTML = `
      <html>
        <head>
          <title>${currentReport.child} - Performance Report ${currentReport.month}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .header { text-align: center; margin-bottom: 30px; }
            .section { margin-bottom: 25px; page-break-inside: avoid; }
            .section-title { font-size: 18px; font-weight: bold; color: #1f2937; margin-bottom: 10px; border-bottom: 2px solid #3b82f6; padding-bottom: 5px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { padding: 10px; text-align: left; border-bottom: 1px solid #e5e7eb; }
            th { background-color: #e0e7ff; font-weight: bold; }
            ul { margin: 10px 0; padding-left: 20px; }
            li { margin-bottom: 5px; }
            .status-excellent { color: #059669; }
            .status-good { color: #0891b2; }
            .status-needs-improvement { color: #dc2626; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Student Performance Report</h1>
            <p><strong>${currentReport.child}</strong> | ${currentReport.month}</p>
            <p class="status-${currentReport.status}"><strong>Status: ${currentReport.status.replace("-", " ").toUpperCase()}</strong></p>
          </div>

          <div class="section">
            <div class="section-title">Overall Performance</div>
            <p><strong>Average Score:</strong> ${currentReport.averageScore}%</p>
          </div>

          <div class="section">
            <div class="section-title">Subject-wise Breakdown</div>
            <table>
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Score</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                ${currentReport.subjectData
                  .map(
                    (item) => `
                  <tr>
                    <td>${item.subject}</td>
                    <td>${item.score}%</td>
                    <td>${item.score >= 75 ? "A" : item.score >= 60 ? "B" : "C"}</td>
                  </tr>
                `,
                  )
                  .join("")}
              </tbody>
            </table>
          </div>

          <div class="section">
            <div class="section-title">Highlights</div>
            <ul>
              ${currentReport.highlights.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>

          ${
            currentReport.concerns.length > 0
              ? `
            <div class="section">
              <div class="section-title">Areas of Concern</div>
              <ul>
                ${currentReport.concerns.map((item) => `<li>${item}</li>`).join("")}
              </ul>
            </div>
          `
              : ""
          }

          <div class="section">
            <div class="section-title">Recommendations</div>
            <ul>
              ${currentReport.recommendations.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>

          <p style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #6b7280;">
            Generated on ${new Date().toLocaleDateString()} | Student Intelligence System
          </p>
        </body>
      </html>
    `;

    const newWindow = window.open();
    if (newWindow) {
      newWindow.document.write(reportHTML);
      newWindow.document.close();
      setTimeout(() => newWindow.print(), 250);
    }
  };

  return (
    <Layout sidebar={<ParentSidebar />} title="Performance Reports">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Performance Reports
        </h2>

        {/* Filters */}
        <Card title="Select Report" className="bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="child"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Child
              </label>
              <select
                id="child"
                value={selectedChild}
                onChange={(e) => setSelectedChild(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
              >
                {children.map((child, idx) => (
                  <option key={idx} value={String(idx + 1)}>
                    {child}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="month"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Month
              </label>
              <select
                id="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
              >
                {months.map((month) => (
                  <option key={month} value={month}>
                    {month}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Report Header */}
        <Card>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">
                {currentReport.child}
              </h3>
              <p className="text-gray-600 mt-1">{currentReport.month}</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge
                variant="success"
                label={currentReport.status.replace("-", " ")}
              />
              <button
                onClick={handleDownloadPDF}
                className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
              >
                <Download size={18} />
                Download PDF
              </button>
            </div>
          </div>

          {/* Overall Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-3 bg-primary-50 rounded-lg">
              <p className="text-xs text-gray-600 font-medium">Average Score</p>
              <p className="text-3xl font-bold text-primary-600 mt-1">
                {currentReport.averageScore}%
              </p>
            </div>
            <div className="p-3 bg-success-50 rounded-lg">
              <p className="text-xs text-gray-600 font-medium">
                Subjects Tracked
              </p>
              <p className="text-3xl font-bold text-success-600 mt-1">
                {currentReport.subjectData.length}
              </p>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg">
              <p className="text-xs text-gray-600 font-medium">
                Strong Subjects
              </p>
              <p className="text-3xl font-bold text-orange-600 mt-1">
                {currentReport.subjectData.filter((s) => s.score >= 75).length}
              </p>
            </div>
          </div>
        </Card>

        {/* Subject Performance Chart */}
        <Card
          title="Subject-wise Performance"
          subtitle="Score breakdown across subjects"
        >
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={currentReport.subjectData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="subject" />
                <YAxis domain={[0, 100]} />
                <Tooltip formatter={(value) => `${value}%`} />
                <Bar
                  dataKey="score"
                  fill="#3b82f6"
                  radius={[8, 8, 0, 0]}
                  name="Score"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Highlights & Concerns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="✨ Highlights" variant="success">
            <ul className="space-y-3">
              {currentReport.highlights.map((highlight, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="text-success-600 font-bold flex-shrink-0">
                    ✓
                  </span>
                  <span className="text-gray-700">{highlight}</span>
                </li>
              ))}
            </ul>
          </Card>

          {currentReport.concerns.length > 0 && (
            <Card title="⚠️ Areas of Concern" variant="danger">
              <ul className="space-y-3">
                {currentReport.concerns.map((concern, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="text-red-600 font-bold flex-shrink-0">
                      !
                    </span>
                    <span className="text-gray-700">{concern}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>

        {/* Recommendations */}
        <Card
          title="💡 Recommendations"
          subtitle="Suggested actions for improvement"
        >
          <ol className="space-y-3">
            {currentReport.recommendations.map((rec, idx) => (
              <li key={idx} className="flex gap-3 p-3 bg-info-50 rounded-lg">
                <span className="text-info-600 font-bold flex-shrink-0">
                  {idx + 1}.
                </span>
                <span className="text-gray-700">{rec}</span>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </Layout>
  );
};

export default PerformanceReports;
