// src/pages/student/StudentSidebar.tsx

import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  TrendingUp,
  Lightbulb,
  Zap,
  BookOpen,
  Brain,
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
    path: "/dashboard/student",
  },
  {
    label: "Performance",
    icon: <TrendingUp size={20} />,
    path: "/dashboard/student/performance",
  },
  {
    label: "Guidance Hub",
    icon: <Lightbulb size={20} />,
    path: "/dashboard/student/guidance",
  },
  {
    label: "Skill Tests",
    icon: <Zap size={20} />,
    path: "/dashboard/student/skills",
  },
  {
    label: "Progress Tracking",
    icon: <TrendingUp size={20} />,
    path: "/dashboard/student/progress",
  },
  {
    label: "Resources",
    icon: <BookOpen size={20} />,
    path: "/dashboard/student/resources",
  },
];

const StudentSidebar: React.FC = () => {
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
        <span>My Settings</span>
      </Link>
    </nav>
  );
};

export default StudentSidebar;
