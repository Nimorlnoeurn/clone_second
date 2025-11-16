import { NavLink } from "react-router-dom";
import {
  Home,
  Activity,
  FileText,
  BarChart3,
  Users,
  X,
  Menu,
  GraduationCap
} from "lucide-react";
import { useState } from "react";

export default function Sidebar() {
  const [isExpanded, setIsExpanded] = useState(true);

  const navItems = [
    { to: "/", icon: Home, label: "Home" },
    { to: "/activity", icon: Activity, label: "Activity" },
    { to: "/assignments", icon: FileText, label: "Assignments" },
    { to: "/grades", icon: BarChart3, label: "Grades" },
    { to: "/teams", icon: Users, label: "Teams" },
  ];

  return (
    <div
      className={`${
        isExpanded ? "w-64" : "w-20"
      } bg-white h-screen border-r border-gray-200 flex flex-col transition-all duration-300 relative z-10 overflow-visible`}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        aria-label={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
        className="absolute top-4 -right-3.5 w-8 h-8 bg-[#01b7ea] rounded-full flex items-center justify-center text-white shadow-md hover:scale-105 transition-all z-40 border-2 border-white"
      >
        {isExpanded ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
      </button>

      {/* Header (aligned with Topbar) */}
      <div className="px-6 py-4 border-b border-gray-200 flex items-center gap-3">
        <div className="w-12 h-12 bg-[#01b7ea] rounded-xl flex items-center justify-center shadow-sm">
          <GraduationCap className="w-6 h-6 text-white" />
        </div>

        {isExpanded && (
          <div>
            <h1 className="text-lg font-bold text-gray-800">EduPortal</h1>
            <p className="text-xs text-gray-500">Learning Platform</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center ${
                  isExpanded ? "gap-3 px-4 py-3" : "justify-center py-3"
                } rounded-xl transition-all text-sm font-medium
                 ${
                   isActive
                     ? "bg-[#01b7ea] text-white shadow-sm"
                     : "text-gray-600 hover:bg-gray-100"
                 }`
              }
            >
              <Icon className="w-5 h-5" />
              {isExpanded && <span>{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>


      {/* User Profile */}
      <div className="p-4 border-t border-gray-200">
        <div
          className={`flex items-center ${
            isExpanded ? "gap-3 p-3" : "justify-center p-2"
          } rounded-xl hover:bg-gray-100 transition cursor-pointer`}
        >
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-[#01b7ea] flex items-center justify-center text-white font-bold">
              JD
            </div>
            <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
          </div>

          {isExpanded && (
            <div>
              <p className="text-sm font-semibold text-gray-900">John Doe</p>
              <p className="text-xs text-gray-500">Computer Science</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
