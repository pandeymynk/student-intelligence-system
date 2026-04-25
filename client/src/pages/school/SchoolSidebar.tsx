// src/pages/school/SchoolSidebar.tsx

import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  FileText,
  AlertCircle,
  BarChart3,
  Calendar,
  Settings,
} from "lucide-react";

interface SidebarItem {
  label: string;
  icon: React.ReactNode;
  path: string;
}

const menuItems: SidebarItem[] = [
  {
    label: "Dashboard",
    icon: <LayoutDashboard size={20} />,
    path: "/dashboard/school",
  },
  {
    label: "Student Management",
    icon: <Users size={20} />,
    path: "/dashboard/school/students",
  },
  {
    label: "Marks Upload",
    icon: <FileText size={20} />,
    path: "/dashboard/school/upload-marks",
  },
  {
    label: "At-Risk Students",
    icon: <AlertCircle size={20} />,
    path: "/dashboard/school/at-risk",
  },
  {
    label: "Class Performance",
    icon: <BarChart3 size={20} />,
    path: "/dashboard/school/performance",
  },
  {
    label: "Weekly Report",
    icon: <Calendar size={20} />,
    path: "/dashboard/school/weekly-report",
  },
];

export const SchoolSidebar: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="space-y-2">
      {menuItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
              isActive
                ? "bg-primary-100 text-primary-600 font-semibold"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        );
      })}

      {/* Divider */}
      <div className="my-4 border-t border-gray-200" />

      {/* Settings */}
      <Link
        to="/settings"
        className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
      >
        <Settings size={20} />
        <span>School Settings</span>
      </Link>
    </nav>
  );
};

export default SchoolSidebar;
