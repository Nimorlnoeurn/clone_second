import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Topbar from './components/Topbar';
import Sidebar from './components/Sidebar';

const Layout = () => {
  const location = useLocation();
  
  // Determine active tab based on current route
  const getActiveTab = () => {
    const path = location.pathname;
    if (path === '/') return 'Home';
    if (path === '/activity') return 'Activity';
    if (path === '/assignments') return 'Assignments';
    if (path === '/grades') return 'Grades';
    if (path === '/teams') return 'Teams';
    return 'Home';
  };

  const [activeTab, setActiveTab] = useState(getActiveTab());

  return (
    <div className="flex flex-col h-screen bg-linear-to-br from-cyan-50 to-blue-100">
      {/* Topbar - Full Width */}
      <Topbar />

      {/* Main Layout with Sidebar */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Main Content - This is where child routes will render */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <main className="flex-1 overflow-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Layout;
