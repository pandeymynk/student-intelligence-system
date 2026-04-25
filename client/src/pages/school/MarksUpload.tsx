// src/pages/school/MarksUpload.tsx

import React, { useState } from "react";
import { Layout, Card, LoadingSpinner, Alert } from "@/components";
import { apiClient } from "@/api/client";
import { useAuth } from "@/hooks/useAuth";
import SchoolSidebar from "./SchoolSidebar";
import { Upload, Download } from "lucide-react";

interface UploadResult {
  success: number;
  failed: number;
  errors: string[];
}

export const MarksUpload: React.FC = () => {
  const { user } = useAuth();
  const schoolId = user?.schoolId || "";

  const [csvContent, setCsvContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);

  // Form states for manual entry
  const [manualForm, setManualForm] = useState({
    studentId: "",
    subject: "",
    marks: "",
    totalMarks: "",
    examType: "Unit Test",
    examDate: new Date().toISOString().split("T")[0],
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setCsvContent(content);
      };
      reader.readAsText(file);
    }
  };

  const handleBulkImport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!csvContent.trim()) {
      setError("Please select a CSV file or paste CSV content");
      return;
    }

    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await apiClient.bulkImportMarks(schoolId, csvContent);
      setUploadResult(response.data);
      setSuccess(`Successfully imported ${response.data.success} marks`);
      setCsvContent("");
    } catch (err: any) {
      setError(err.message || "Failed to import marks");
    } finally {
      setIsLoading(false);
    }
  };

  const handleManualEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      await apiClient.recordMarks(
        manualForm.studentId,
        schoolId,
        manualForm.subject,
        parseInt(manualForm.marks),
        parseInt(manualForm.totalMarks),
        manualForm.examType,
        new Date(manualForm.examDate),
      );
      setSuccess("Marks recorded successfully");
      setManualForm({
        studentId: "",
        subject: "",
        marks: "",
        totalMarks: "",
        examType: "Unit Test",
        examDate: new Date().toISOString().split("T")[0],
      });
    } catch (err: any) {
      setError(err.message || "Failed to record marks");
    } finally {
      setIsLoading(false);
    }
  };

  const downloadTemplate = () => {
    const template =
      "email,subject,marks,totalMarks,examType,examDate\n" +
      "student1@example.com,Mathematics,75,100,Unit Test,2024-03-27\n" +
      "student2@example.com,English,82,100,Mid-term,2024-03-27";

    const element = document.createElement("a");
    element.setAttribute(
      "href",
      "data:text/plain;charset=utf-8," + encodeURIComponent(template),
    );
    element.setAttribute("download", "marks_template.csv");
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <Layout sidebar={<SchoolSidebar />} title="Upload Marks">
      {error && (
        <Alert type="error" message={error} onClose={() => setError("")} />
      )}
      {success && (
        <Alert
          type="success"
          message={success}
          onClose={() => setSuccess("")}
        />
      )}

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Record Student Marks
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bulk Import */}
          <Card
            title="Bulk Import from CSV"
            subtitle="Upload multiple marks at once"
          >
            <form onSubmit={handleBulkImport} className="space-y-4">
              {/* File Upload */}
              <div>
                <label className="form-label">Select CSV File</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-400 transition-colors cursor-pointer">
                  <input
                    type="file"
                    accept=".csv"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="csv-upload"
                  />
                  <label htmlFor="csv-upload" className="cursor-pointer">
                    <Upload className="mx-auto text-gray-400 mb-2" size={32} />
                    <p className="text-gray-600 font-medium">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-sm text-gray-500">CSV files only</p>
                  </label>
                </div>
                {csvContent && (
                  <p className="mt-2 text-sm text-success-600">
                    ✓ File selected ({csvContent.length} bytes)
                  </p>
                )}
              </div>

              {/* CSV Preview */}
              {csvContent && (
                <div>
                  <label className="form-label">CSV Content</label>
                  <textarea
                    value={csvContent}
                    onChange={(e) => setCsvContent(e.target.value)}
                    className="form-input h-32 font-mono text-xs"
                    placeholder="CSV content will appear here"
                  />
                </div>
              )}

              {/* Template Download */}
              <button
                type="button"
                onClick={downloadTemplate}
                className="btn-secondary w-full flex items-center justify-center gap-2"
              >
                <Download size={18} />
                Download CSV Template
              </button>

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading || !csvContent}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                {isLoading && <LoadingSpinner size="sm" />}
                {isLoading ? "Importing..." : "Import Marks"}
              </button>
            </form>

            {/* Upload Result */}
            {uploadResult && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg space-y-2">
                <p className="text-sm font-semibold">Import Summary:</p>
                <p className="text-sm">✓ Successful: {uploadResult.success}</p>
                {uploadResult.failed > 0 && (
                  <>
                    <p className="text-sm text-danger-600">
                      ✗ Failed: {uploadResult.failed}
                    </p>
                    {uploadResult.errors.length > 0 && (
                      <details className="text-xs">
                        <summary className="cursor-pointer text-primary-600">
                          View errors
                        </summary>
                        <ul className="mt-2 space-y-1 list-disc list-inside">
                          {uploadResult.errors.slice(0, 5).map((err, idx) => (
                            <li key={idx} className="text-danger-600">
                              {err}
                            </li>
                          ))}
                          {uploadResult.errors.length > 5 && (
                            <li className="text-gray-600">
                              ... and {uploadResult.errors.length - 5} more
                              errors
                            </li>
                          )}
                        </ul>
                      </details>
                    )}
                  </>
                )}
              </div>
            )}
          </Card>

          {/* Manual Entry */}
          <Card
            title="Record Individual Marks"
            subtitle="Add a single student's marks"
          >
            <form onSubmit={handleManualEntry} className="space-y-4">
              <div>
                <label className="form-label">Student ID / Email</label>
                <input
                  type="text"
                  placeholder="student@example.com"
                  value={manualForm.studentId}
                  onChange={(e) =>
                    setManualForm({ ...manualForm, studentId: e.target.value })
                  }
                  className="form-input"
                  required
                />
              </div>

              <div>
                <label className="form-label">Subject</label>
                <select
                  value={manualForm.subject}
                  onChange={(e) =>
                    setManualForm({ ...manualForm, subject: e.target.value })
                  }
                  className="form-input"
                  required
                >
                  <option value="">Select Subject</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="English">English</option>
                  <option value="Science">Science</option>
                  <option value="Social Studies">Social Studies</option>
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="Biology">Biology</option>
                  <option value="Hindi">Hindi</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Marks Obtained</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={manualForm.marks}
                    onChange={(e) =>
                      setManualForm({ ...manualForm, marks: e.target.value })
                    }
                    className="form-input"
                    required
                  />
                </div>
                <div>
                  <label className="form-label">Total Marks</label>
                  <input
                    type="number"
                    placeholder="100"
                    value={manualForm.totalMarks}
                    onChange={(e) =>
                      setManualForm({
                        ...manualForm,
                        totalMarks: e.target.value,
                      })
                    }
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="form-label">Exam Type</label>
                <select
                  value={manualForm.examType}
                  onChange={(e) =>
                    setManualForm({ ...manualForm, examType: e.target.value })
                  }
                  className="form-input"
                >
                  <option value="Unit Test">Unit Test</option>
                  <option value="Mid-term">Mid-term</option>
                  <option value="Final">Final</option>
                  <option value="Quiz">Quiz</option>
                  <option value="Assignment">Assignment</option>
                </select>
              </div>

              <div>
                <label className="form-label">Exam Date</label>
                <input
                  type="date"
                  value={manualForm.examDate}
                  onChange={(e) =>
                    setManualForm({ ...manualForm, examDate: e.target.value })
                  }
                  className="form-input"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary w-full"
              >
                {isLoading ? "Recording..." : "Record Marks"}
              </button>
            </form>
          </Card>
        </div>

        {/* CSV Format Guide */}
        <Card title="CSV Format" subtitle="Required columns for bulk import">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm font-mono text-gray-700 mb-2">
              email,subject,marks,totalMarks,examType,examDate
            </p>
            <p className="text-sm text-gray-600 mb-3">Example:</p>
            <p className="text-sm font-mono text-gray-700 bg-white p-2 rounded border border-gray-200">
              student1@example.com,Mathematics,75,100,Unit Test,2024-03-27
            </p>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              <li>
                • <strong>email:</strong> Student email address
              </li>
              <li>
                • <strong>subject:</strong> Subject name
              </li>
              <li>
                • <strong>marks:</strong> Marks obtained (0-totalMarks)
              </li>
              <li>
                • <strong>totalMarks:</strong> Total marks for exam
              </li>
              <li>
                • <strong>examType:</strong> Unit Test, Mid-term, Final, Quiz,
                Assignment
              </li>
              <li>
                • <strong>examDate:</strong> Date in YYYY-MM-DD format
              </li>
            </ul>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default MarksUpload;
