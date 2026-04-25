// src/pages/parent/ChildrenManagement.tsx

import React, { useState } from "react";
import { Layout, Card, Badge, Alert } from "@/components";
import ParentSidebar from "./ParentSidebar";
import { Edit2, Trash2, Plus, Mail, Phone, MapPin } from "lucide-react";

interface Child {
  id: string;
  name: string;
  grade: string;
  school: string;
  rollNumber: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  subject: string;
  joinedDate: string;
  status: "active" | "inactive";
}

const ChildrenManagement: React.FC = () => {
  const [children, setChildren] = useState<Child[]>([
    {
      id: "1",
      name: "Rahul Kumar",
      grade: "10A",
      school: "Delhi Public School",
      rollNumber: "DPS-10A-045",
      email: "rahul.kumar@student.dps.edu.in",
      phone: "+91-98765-43210",
      dateOfBirth: "2009-05-15",
      subject: "Physics, Chemistry, Mathematics",
      joinedDate: "2023-06-01",
      status: "active",
    },
    {
      id: "2",
      name: "Priya Sharma",
      grade: "9B",
      school: "Delhi Public School",
      rollNumber: "DPS-9B-032",
      email: "priya.sharma@student.dps.edu.in",
      phone: "+91-98765-43211",
      dateOfBirth: "2010-08-22",
      subject: "All Subjects",
      joinedDate: "2023-06-01",
      status: "active",
    },
  ]);

  const [editingChild, setEditingChild] = useState<Child | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState<Partial<Child>>({});

  const handleEdit = (child: Child) => {
    setEditingChild(child);
    setFormData(child);
  };

  const handleSave = () => {
    if (editingChild) {
      setChildren(
        children.map((c) =>
          c.id === editingChild.id ? { ...editingChild, ...formData } : c,
        ),
      );
      setEditingChild(null);
      setFormData({});
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to remove this child?")) {
      setChildren(children.filter((c) => c.id !== id));
    }
  };

  const handleAddChild = () => {
    if (formData.name && formData.grade && formData.school) {
      const newChild: Child = {
        id: String(Math.max(...children.map((c) => parseInt(c.id)), 0) + 1),
        name: formData.name || "",
        grade: formData.grade || "",
        school: formData.school || "",
        rollNumber: formData.rollNumber || "",
        email: formData.email || "",
        phone: formData.phone || "",
        dateOfBirth: formData.dateOfBirth || "",
        subject: formData.subject || "",
        joinedDate: new Date().toISOString().split("T")[0],
        status: "active",
      };
      setChildren([...children, newChild]);
      setShowAddForm(false);
      setFormData({});
    }
  };

  const handleCancel = () => {
    setEditingChild(null);
    setShowAddForm(false);
    setFormData({});
  };

  return (
    <Layout sidebar={<ParentSidebar />} title="Manage Children">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">My Children</h2>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
          >
            <Plus size={18} />
            Add Child
          </button>
        </div>

        {/* Add Child Form */}
        {showAddForm && (
          <Card title="Add New Child">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Enter child's full name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={formData.dateOfBirth || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, dateOfBirth: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Grade *
                  </label>
                  <input
                    type="text"
                    value={formData.grade || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, grade: e.target.value })
                    }
                    placeholder="e.g., 10A, 9B"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    School *
                  </label>
                  <input
                    type="text"
                    value={formData.school || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, school: e.target.value })
                    }
                    placeholder="Enter school name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Roll Number
                  </label>
                  <input
                    type="text"
                    value={formData.rollNumber || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, rollNumber: e.target.value })
                    }
                    placeholder="Enter roll number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="Enter email"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={formData.phone || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="Enter contact number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Subjects
                  </label>
                  <input
                    type="text"
                    value={formData.subject || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="e.g., Physics, Chemistry, Math"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleAddChild}
                  className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
                >
                  Add Child
                </button>
                <button
                  onClick={handleCancel}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </Card>
        )}

        {/* Children List */}
        <div className="space-y-4">
          {children.map((child) => (
            <Card key={child.id}>
              {editingChild?.id === child.id ? (
                // Edit Form
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">
                    Edit {child.name}
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={formData.name || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Grade
                      </label>
                      <input
                        type="text"
                        value={formData.grade || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, grade: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        School
                      </label>
                      <input
                        type="text"
                        value={formData.school || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, school: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        value={formData.email || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={formData.phone || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Subjects
                      </label>
                      <input
                        type="text"
                        value={formData.subject || ""}
                        onChange={(e) =>
                          setFormData({ ...formData, subject: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={handleSave}
                      className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
                    >
                      Save Changes
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                // Display View
                <>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">
                        {child.name}
                      </h4>
                      <p className="text-gray-600">{child.school}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="success" label={child.status} />
                      <button
                        onClick={() => handleEdit(child)}
                        className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(child.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-gray-600 font-medium uppercase mb-1">
                        Grade
                      </p>
                      <p className="font-semibold text-gray-900">
                        {child.grade}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-600 font-medium uppercase mb-1">
                        Roll Number
                      </p>
                      <p className="font-semibold text-gray-900">
                        {child.rollNumber}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-600 font-medium uppercase mb-1">
                        Joined
                      </p>
                      <p className="font-semibold text-gray-900">
                        {child.joinedDate}
                      </p>
                    </div>

                    <div className="md:col-span-3">
                      <p className="text-xs text-gray-600 font-medium uppercase mb-1">
                        Contact Information
                      </p>
                      <div className="flex flex-col gap-1">
                        <p className="text-sm text-gray-700 flex items-center gap-2">
                          <Mail size={16} />
                          {child.email}
                        </p>
                        <p className="text-sm text-gray-700 flex items-center gap-2">
                          <Phone size={16} />
                          {child.phone}
                        </p>
                      </div>
                    </div>

                    <div className="md:col-span-3">
                      <p className="text-xs text-gray-600 font-medium uppercase mb-1">
                        Subjects
                      </p>
                      <p className="text-sm text-gray-700">{child.subject}</p>
                    </div>
                  </div>
                </>
              )}
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default ChildrenManagement;
