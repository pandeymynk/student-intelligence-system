// src/pages/parent/ParentSidebar.tsx

import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  BarChart3,
  AlertCircle,
  User,
  Settings,
  LogOut,
  MessageSquare,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export const ParentSidebar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const menuItems = [
    { path: "/dashboard/parent", label: "Dashboard", icon: BarChart3 },
    {
      path: "/dashboard/parent/children",
      label: "My Children",
      icon: User,
    },
    {
      path: "/dashboard/parent/reports",
      label: "Performance Reports",
      icon: BarChart3,
    },
    {
      path: "/dashboard/parent/alerts",
      label: "Alerts & Notifications",
      icon: AlertCircle,
    },
    {
      path: "/dashboard/parent/counselor",
      label: "Counselor Booking",
      icon: MessageSquare,
    },
  ];

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-40 p-2 bg-primary-600 text-white rounded-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed md:static inset-y-0 left-0 w-64 bg-white border-r border-gray-200 transition-transform duration-300 z-30 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-primary-600">Parent Portal</h2>
          <p className="text-xs text-gray-500 mt-1">
            Monitor your child's progress
          </p>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                isActive(path)
                  ? "bg-primary-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Icon size={20} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 space-y-2">
          <Link
            to="/dashboard/parent/settings"
            className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 font-medium"
            onClick={() => setIsOpen(false)}
          >
            <Settings size={20} />
            Settings
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-red-600 hover:bg-red-50 font-medium"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden z-20"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default ParentSidebar;
