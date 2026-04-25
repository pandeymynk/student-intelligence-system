// src/pages/parent/AlertsNotifications.tsx

import React, { useState } from "react";
import { Layout, Card, Badge } from "@/components";
import ParentSidebar from "./ParentSidebar";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle,
  Check,
  Info,
  Trash2,
} from "lucide-react";

interface Alert {
  id: string;
  type: "warning" | "info" | "success" | "danger";
  title: string;
  message: string;
  child: string;
  timestamp: string;
  isRead: boolean;
  category:
    | "academic"
    | "behavioral"
    | "attendance"
    | "achievement"
    | "counselor";
}

const AlertsNotifications: React.FC = () => {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: "1",
      type: "warning",
      title: "Low Score Alert",
      message:
        "Rahul scored 42% in Physics test. Below his usual performance. Consider arranging tutoring.",
      child: "Rahul Kumar",
      timestamp: "2024-03-20 14:30",
      isRead: false,
      category: "academic",
    },
    {
      id: "2",
      type: "success",
      title: "Achievement Unlocked!",
      message:
        "Priya achieved 90%+ in Mathematics. She's showing excellent progress!",
      child: "Priya Sharma",
      timestamp: "2024-03-20 12:15",
      isRead: false,
      category: "achievement",
    },
    {
      id: "3",
      type: "danger",
      title: "Attendance Alert",
      message:
        "Rahul has been marked absent 2 times this week. 3 absences may trigger a notice.",
      child: "Rahul Kumar",
      timestamp: "2024-03-19 10:00",
      isRead: true,
      category: "attendance",
    },
    {
      id: "4",
      type: "info",
      title: "Counselor Recommendation",
      message:
        "School counselor recommends a meeting to discuss career options. You can book a session now.",
      child: "Priya Sharma",
      timestamp: "2024-03-19 09:30",
      isRead: true,
      category: "counselor",
    },
    {
      id: "5",
      type: "warning",
      title: "Behavioral Note",
      message:
        "Rahul was noted for incomplete homework in Chemistry. Ensure he submits on time.",
      child: "Rahul Kumar",
      timestamp: "2024-03-18 15:45",
      isRead: true,
      category: "behavioral",
    },
    {
      id: "6",
      type: "success",
      title: "Consistent Performance",
      message:
        "Rahul maintained 75%+ average for 2 consecutive months. Great consistency!",
      child: "Rahul Kumar",
      timestamp: "2024-03-18 11:20",
      isRead: true,
      category: "achievement",
    },
  ]);

  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const unreadCount = alerts.filter((a) => !a.isRead).length;

  const handleMarkAsRead = (id: string) => {
    setAlerts(alerts.map((a) => (a.id === id ? { ...a, isRead: true } : a)));
  };

  const handleDelete = (id: string) => {
    setAlerts(alerts.filter((a) => a.id !== id));
  };

  const handleMarkAllAsRead = () => {
    setAlerts(alerts.map((a) => ({ ...a, isRead: true })));
  };

  // Filter alerts
  let filtered = alerts;
  if (selectedFilter !== "all") {
    filtered = filtered.filter((a) => a.category === selectedFilter);
  }
  if (showUnreadOnly) {
    filtered = filtered.filter((a) => !a.isRead);
  }

  const iconMap = {
    warning: <AlertCircle className="text-orange-600" size={20} />,
    danger: <AlertTriangle className="text-red-600" size={20} />,
    success: <CheckCircle className="text-success-600" size={20} />,
    info: <Info className="text-blue-600" size={20} />,
  };

  const categoryColors = {
    academic: { bg: "bg-blue-50", text: "text-blue-900", badge: "info" },
    behavioral: {
      bg: "bg-orange-50",
      text: "text-orange-900",
      badge: "warning",
    },
    attendance: { bg: "bg-red-50", text: "text-red-900", badge: "danger" },
    achievement: {
      bg: "bg-success-50",
      text: "text-success-900",
      badge: "success",
    },
    counselor: { bg: "bg-purple-50", text: "text-purple-900", badge: "info" },
  } as const;

  return (
    <Layout sidebar={<ParentSidebar />} title="Alerts & Notifications">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Alerts & Notifications
            </h2>
            {unreadCount > 0 && (
              <p className="text-sm text-gray-600 mt-1">
                {unreadCount}{" "}
                {unreadCount === 1
                  ? "unread notification"
                  : "unread notifications"}
              </p>
            )}
          </div>
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllAsRead}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              Mark all as read
            </button>
          )}
        </div>

        {/* Filters */}
        <Card title="Filter Alerts" className="bg-gray-50">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Category
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  "all",
                  "academic",
                  "behavioral",
                  "attendance",
                  "achievement",
                  "counselor",
                ].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedFilter(cat)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all capitalize ${
                      selectedFilter === cat
                        ? "bg-primary-600 text-white"
                        : "bg-white border border-gray-300 text-gray-700 hover:border-primary-300"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="unread-only"
                checked={showUnreadOnly}
                onChange={(e) => setShowUnreadOnly(e.target.checked)}
                className="rounded"
              />
              <label
                htmlFor="unread-only"
                className="text-sm font-medium text-gray-700"
              >
                Show unread only
              </label>
            </div>
          </div>
        </Card>

        {/* Alerts List */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <Card>
              <p className="text-center text-gray-600">No alerts found</p>
            </Card>
          ) : (
            filtered.map((alert) => {
              const colors = categoryColors[alert.category];
              return (
                <Card
                  key={alert.id}
                  className={`${colors.bg} border-l-4 ${
                    alert.type === "danger"
                      ? "border-l-red-600"
                      : alert.type === "warning"
                        ? "border-l-orange-600"
                        : alert.type === "success"
                          ? "border-l-success-600"
                          : "border-l-blue-600"
                  } ${alert.isRead ? "opacity-75" : ""}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    {/* Icon & Content */}
                    <div className="flex gap-4 flex-1">
                      <div className="flex-shrink-0 mt-1">
                        {iconMap[alert.type]}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className={`font-semibold ${colors.text}`}>
                            {alert.title}
                          </h4>
                          <Badge
                            variant={
                              categoryColors[alert.category].badge as any
                            }
                            label={alert.category}
                            size="sm"
                          />
                          {!alert.isRead && (
                            <div className="w-2 h-2 bg-primary-600 rounded-full flex-shrink-0"></div>
                          )}
                        </div>
                        <p className={`text-sm mb-2 ${colors.text}`}>
                          {alert.message}
                        </p>
                        <div className="flex items-center justify-between text-xs">
                          <span className={`${colors.text} opacity-75`}>
                            {alert.child} • {alert.timestamp}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {!alert.isRead && (
                        <button
                          onClick={() => handleMarkAsRead(alert.id)}
                          className={`p-2 rounded-lg hover:bg-white/50 transition-colors`}
                          title="Mark as read"
                        >
                          <Check size={18} className={colors.text} />
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(alert.id)}
                        className={`p-2 rounded-lg hover:bg-white/50 transition-colors`}
                        title="Delete"
                      >
                        <Trash2 size={18} className={colors.text} />
                      </button>
                    </div>
                  </div>
                </Card>
              );
            })
          )}
        </div>

        {/* Email Preferences */}
        <Card
          title="📧 Email Preferences"
          subtitle="Control how you receive notifications"
        >
          <div className="space-y-3">
            {[
              {
                id: "low-scores",
                label: "Low Score Alerts",
                desc: "Notified when child scores below 60%",
                enabled: true,
              },
              {
                id: "achievements",
                label: "Achievement Updates",
                desc: "Notified when child scores above 80%",
                enabled: true,
              },
              {
                id: "attendance",
                label: "Attendance Alerts",
                desc: "Notified of absences and attendance issues",
                enabled: true,
              },
              {
                id: "behavioral",
                label: "Behavioral Notes",
                desc: "Notified of classroom behavior reports",
                enabled: false,
              },
              {
                id: "weekly",
                label: "Weekly Summary",
                desc: "Receive weekly performance summary every Sunday",
                enabled: true,
              },
            ].map((pref) => (
              <div
                key={pref.id}
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-900">{pref.label}</p>
                  <p className="text-sm text-gray-600">{pref.desc}</p>
                </div>
                <input
                  type="checkbox"
                  defaultChecked={pref.enabled}
                  className="w-5 h-5 rounded cursor-pointer"
                />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default AlertsNotifications;
