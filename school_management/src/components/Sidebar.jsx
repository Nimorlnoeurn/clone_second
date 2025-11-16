import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Activity, FileText, Star, Users } from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Activity, label: 'Activity', path: '/activity' },
    { icon: FileText, label: 'Assignments', path: '/assignments' },
    { icon: Star, label: 'Grades', path: '/grades' },
    { icon: Users, label: 'Teams', path: '/teams' },
  ];

  return (
    <div className="w-24 bg-white border-r border-gray-100 flex flex-col items-center py-8">
      {/* Navigation */}
      <nav className="flex-1 flex flex-col items-center gap-10 mt-4">
        {menuItems.map((item, index) => {
          const IconComponent = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center gap-1.5 transition-all relative group ${
                isActive
                  ? 'text-gray-900'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {isActive && (
                <div className="absolute -left-12 top-1/2 -translate-y-1/2 w-1 h-10 bg-cyan-400 rounded-r"></div>
              )}
              <IconComponent className={`w-6 h-6 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
              <span className={`text-xs ${isActive ? 'font-semibold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
