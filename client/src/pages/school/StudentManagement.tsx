// src/pages/school/StudentManagement.tsx

import React, { useState, useEffect } from "react";
import {
  Layout,
  Card,
  LoadingSpinner,
  Alert,
  Modal,
  FormInput,
  FormSelect,
} from "@/components";
import { apiClient } from "@/api/client";
import { useAuth } from "@/hooks/useAuth";
import SchoolSidebar from "./SchoolSidebar";
import { Trash2, Edit2, Plus, Search } from "lucide-react";
import { Student } from "@/types";

export const StudentManagement: React.FC = () => {
  const { user } = useAuth();
  const schoolId = user?.schoolId || "";

  const [students, setStudents] = useState<Student[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [gradeFilter, setGradeFilter] = useState("");

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [formData, setFormData] = useState({
    email: "",
    grade: "",
    stream: "",
    parentId: "",
    rollNumber: "",
  });

  // Load students
  useEffect(() => {
    loadStudents();
  }, [schoolId]);

  // Filter students
  useEffect(() => {
    let filtered = students;

    if (searchTerm) {
      filtered = filtered.filter(
        (s) =>
          s.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.id?.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    if (gradeFilter) {
      filtered = filtered.filter((s) => s.grade === gradeFilter);
    }

    setFilteredStudents(filtered);
  }, [students, searchTerm, gradeFilter]);

  const loadStudents = async () => {
    try {
      const response = await apiClient.getSchoolStudents(schoolId, 1000, 0);
      const list = response.data?.students || response.data || [];
      const normalized: Student[] = list.map((s: any) => ({
        id: s.id,
        userId: s.userId,
        schoolId: s.schoolId,
        grade: s.grade || s.className || "",
        stream: s.stream || s.section || "",
        rollNumber: s.rollNumber || s.rollNo,
        email: s.user?.email || s.email || "",
        performanceRecords: s.performanceRecords || [],
        behaviorRecords: s.behaviorRecords || [],
        skillTests: s.skillTests || [],
      }));
      setStudents(normalized);
    } catch (err: any) {
      setError(err.message || "Failed to load students");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.createStudent(
        schoolId,
        formData.grade,
        formData.stream,
        formData.parentId,
        formData.rollNumber,
      );
      setIsAddModalOpen(false);
      setFormData({
        email: "",
        grade: "",
        stream: "",
        parentId: "",
        rollNumber: "",
      });
      loadStudents();
    } catch (err: any) {
      setError(err.message || "Failed to add student");
    }
  };

  const handleDeleteStudent = async (studentId: string) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
        try {
          await apiClient.deleteStudent(studentId);
          loadStudents();
        } catch (err: any) {
          setError(err.message || "Failed to delete student");
      }
    }
  };

  return (
    <Layout sidebar={<SchoolSidebar />} title="Student Management">
      {error && (
        <Alert type="error" message={error} onClose={() => setError("")} />
      )}

      <div className="space-y-6">
        {/* Header with Button */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Manage Students</h2>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={18} />
            Add Student
          </button>
        </div>

        {/* Filters */}
        <Card>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Search Students</label>
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="Email or Student ID"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="form-input pl-10"
                />
              </div>
            </div>

            <div>
              <label className="form-label">Filter by Grade</label>
              <select
                value={gradeFilter}
                onChange={(e) => setGradeFilter(e.target.value)}
                className="form-input"
              >
                <option value="">All Grades</option>
                <option value="9">Grade 9</option>
                <option value="10">Grade 10</option>
                <option value="11">Grade 11</option>
                <option value="12">Grade 12</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Students Table */}
        <Card title={`Students (${filteredStudents.length})`}>
          {isLoading ? (
            <div className="flex justify-center py-8">
              <LoadingSpinner size="md" text="Loading students..." />
            </div>
          ) : filteredStudents.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Student ID</th>
                    <th>Email</th>
                    <th>Grade</th>
                    <th>Stream</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td className="font-medium">
                        {student.id?.substring(0, 8) || "N/A"}
                      </td>
                       <td>{student.email || "N/A"}</td>
                      <td>{student.grade}</td>
                      <td>{student.stream}</td>
                      <td>
                        <span className="badge badge-success text-xs">
                          Active
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setEditingStudent(student)}
                            className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"
                            title="Edit"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() =>
                              handleDeleteStudent(student.id || "")
                            }
                            className="p-2 hover:bg-danger-50 rounded-lg text-danger-600"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p>
                No students found. {searchTerm && "Try adjusting your search."}
              </p>
            </div>
          )}
        </Card>
      </div>

      {/* Add Student Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setFormData({
            email: "",
            grade: "",
            stream: "",
            parentId: "",
            rollNumber: "",
          });
        }}
        title="Add New Student"
        actions={
          <>
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button onClick={handleAddStudent} className="btn-primary">
              Add Student
            </button>
          </>
        }
      >
        <form onSubmit={handleAddStudent} className="space-y-4">
          <FormInput
            label="Grade"
            type="text"
            placeholder="e.g., 10, 11, 12"
            value={formData.grade}
            onChange={(e) =>
              setFormData({ ...formData, grade: e.target.value })
            }
            required
          />
          <FormInput
            label="Stream"
            type="text"
            placeholder="e.g., Science, Commerce, Arts"
            value={formData.stream}
            onChange={(e) =>
              setFormData({ ...formData, stream: e.target.value })
            }
            required
          />
          <FormInput
            label="Parent ID (Optional)"
            type="text"
            placeholder="Parent User ID"
            value={formData.parentId}
            onChange={(e) =>
              setFormData({ ...formData, parentId: e.target.value })
            }
          />
          <FormInput
            label="Roll Number (Optional)"
            type="text"
            placeholder="e.g., 10A-23"
            value={formData.rollNumber}
            onChange={(e) =>
              setFormData({ ...formData, rollNumber: e.target.value })
            }
          />
        </form>
      </Modal>
    </Layout>
  );
};

export default StudentManagement;
