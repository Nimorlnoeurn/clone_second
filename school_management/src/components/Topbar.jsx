import React from 'react';
import { Search, MoreVertical } from 'lucide-react';

const Topbar = () => {
  return (
    <header className="bg-cyan-400 shadow-sm">
      <div className="px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Left Section - Logo and Navigation */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded flex items-center justify-center">
                <div className="w-5 h-5 border-2 border-white/60 rounded"></div>
              </div>
              <span className="text-white font-medium text-lg">Logo</span>
            </div>
            <div className="flex gap-3 ml-2">
              <button className="text-white/70 hover:text-white transition-colors">
                <span className="text-5xl">‹</span>
              </button>
              <button className="text-white/70 hover:text-white transition-colors">
                <span className="text-5xl">›</span>
              </button>
            </div>
          </div>

          {/* Center - Search Bar */}
          <div className="flex-1 max-w-xl mx-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search quizzes, assignments or courses..."
                className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white text-gray-700 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-300 transition-all shadow-sm"
              />
            </div>
          </div>

          {/* Right Section - Menu and Profile */}
          <div className="flex items-center gap-4">
            <button className="text-white hover:text-white/80 transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
            <div className="w-9 h-9 rounded-full bg-white overflow-hidden shadow-md">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" 
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
