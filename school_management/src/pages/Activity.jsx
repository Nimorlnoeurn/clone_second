import React, { useState } from 'react';

const activities = [
  {
    id: 1,
    title: 'G10M2DB2 | Chapter 12: How to create view',
    action: 'added',
    author: 'Bunchhun Chim',
    dueDate: 'Nov 10',
    course: 'G10M2DB2',
    submittedDate: '11 November 2025 at 13:47',
    status: 'Handed in late',
    points: 0,
    fileName: 'Chapter 12: How to create view (G10M2DB2)',
    authorAvatar: 'BC',
    courseColor: 'bg-blue-100',
    type: 'assignment',
  },
  {
    id: 2,
    title: 'ITE-G10-MADI-YS3S1-M2 | Lab 4',
    action: 'returned',
    author: 'Hang Sopheak',
    dueDate: 'Oct 31',
    course: 'ITE-G10-MADI-YS3S1-M2',
    submittedDate: 'On time',
    status: 'Returned',
    points: 10,
    fileName: 'Lab 4 Submission',
    authorAvatar: 'HS',
    courseColor: 'bg-green-100',
    type: 'lab',
  },
  {
    id: 3,
    title: '2025-2026 ITE Y3 S1 G10 M2 - WCT I | Week 5 Assignment',
    action: 'added',
    author: 'Touch Nguonchhay',
    dueDate: 'Nov 7',
    course: 'ITE Y3 S1 G10 M2 - WCT I',
    submittedDate: 'Not submitted',
    status: 'Pending',
    points: 20,
    fileName: '',
    authorAvatar: 'TN',
    courseColor: 'bg-yellow-100',
    type: 'assignment',
  },
  {
    id: 4,
    title: 'ITE-G10-MADI-YS3S1-M2 | Lab 5',
    action: 'added',
    author: 'Hang Sopheak',
    dueDate: 'Nov 21',
    course: 'ITE-G10-MADI-YS3S1-M2',
    submittedDate: '',
    status: 'Not started',
    points: 15,
    fileName: '',
    authorAvatar: 'HS',
    courseColor: 'bg-gray-100',
    type: 'lab',
  },
  {
    id: 5,
    title: 'G10M2DB2 | Chapter 11: How to use function',
    action: 'added',
    author: 'Bunchhun Chim',
    dueDate: 'Oct 27',
    course: 'G10M2DB2',
    submittedDate: '28 October 2025',
    status: 'Submitted',
    points: 10,
    fileName: 'Chapter 11 Submission',
    authorAvatar: 'BC',
    courseColor: 'bg-blue-100',
    type: 'assignment',
  },
];

const StatusBadge = ({ status }) => {
  const getStatusConfig = (status) => {
    const config = {
      'handed in late': { 
        bg: 'bg-red-50', 
        text: 'text-red-600',
        border: 'border-red-100',
      },
      'returned': { 
        bg: 'bg-green-50', 
        text: 'text-green-600',
        border: 'border-green-100',
      },
      'pending': { 
        bg: 'bg-yellow-50', 
        text: 'text-yellow-600',
        border: 'border-yellow-100',
      },
      'submitted': { 
        bg: 'bg-blue-50', 
        text: 'text-blue-600',
        border: 'border-blue-100',
      },
      'not started': { 
        bg: 'bg-gray-50', 
        text: 'text-gray-600',
        border: 'border-gray-100',
      },
    };
    return config[status.toLowerCase()] || config['not started'];
  };

  const { bg, text, border } = getStatusConfig(status);

  return (
    <div className={`inline-flex items-center px-3 py-1 rounded-md border ${bg} ${text} ${border}`}>
      <span className="text-xs font-medium">{status}</span>
    </div>
  );
};

const Activity = () => {
  const [selectedId, setSelectedId] = useState(activities[0].id);
  const [filter, setFilter] = useState('all');
  const [leftPanelWidth, setLeftPanelWidth] = useState(320);
  const [isResizing, setIsResizing] = useState(false);

  const selectedAssignment = activities.find((a) => a.id === selectedId);

  const filteredActivities = activities.filter(activity => {
    if (filter === 'all') return true;
    return activity.status.toLowerCase().includes(filter.toLowerCase());
  });

  const handleMouseDown = (e) => {
    setIsResizing(true);
    document.body.style.userSelect = 'none';
    e.preventDefault();
  };

  const handleMouseMove = (e) => {
    if (!isResizing) return;
    
    const newWidth = e.clientX;
    // Set minimum and maximum width constraints
    if (newWidth >= 250 && newWidth <= 600) {
      setLeftPanelWidth(newWidth);
    }
  };

  const handleMouseUp = () => {
    setIsResizing(false);
    document.body.style.userSelect = '';
  };

  React.useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isResizing]);

  return (
    <div className="flex-1 flex bg-white relative">
      {/* Left Panel - Activity List */}
      <div 
        className="bg-white border-r border-gray-200 flex-shrink-0 overflow-hidden"
        style={{ width: `${leftPanelWidth}px`, minWidth: '250px', maxWidth: '600px' }}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Activity</h2>
              <p className="text-xs text-gray-500 mt-1">Recent assignments</p>
            </div>
            <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded">
              {filteredActivities.length}
            </span>
          </div>
          
          {/* Filter Buttons */}
          <div className="flex gap-1">
            {['all', 'pending', 'submitted', 'returned'].map((filterType) => (
              <button
                key={filterType}
                onClick={() => setFilter(filterType)}
                className={`flex-1 px-2 py-1.5 rounded text-xs font-medium transition-colors ${
                  filter === filterType
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-700 hover:bg-gray-100'
                }`}
              >
                {filterType}
              </button>
            ))}
          </div>
        </div>

        {/* Activity List */}
        <div className="overflow-y-auto h-[calc(100vh-140px)]">
          {filteredActivities.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              className={`p-3 border-b border-gray-100 cursor-pointer transition-colors ${
                selectedId === item.id
                  ? 'bg-blue-50 border-l-2 border-l-blue-500'
                  : 'hover:bg-gray-50 border-l-2 border-l-transparent'
              }`}
            >
              <div className="flex items-start gap-2">
                <div className={`w-8 h-8 ${item.courseColor} rounded flex items-center justify-center text-gray-600 font-medium text-xs flex-shrink-0`}>
                  {item.authorAvatar}
                </div>
                <div className="flex-1 min-w-0" style={{ width: `calc(${leftPanelWidth}px - 80px)` }}>
                  <div className="flex items-start justify-between mb-1">
                    <h3 className={`font-medium text-xs leading-tight line-clamp-2 ${
                      selectedId === item.id ? 'text-blue-700' : 'text-gray-900'
                    }`}>
                      {item.title}
                    </h3>
                  </div>
                  <div className="mb-1">
                    <StatusBadge status={item.status} />
                  </div>
                  <p className="text-xs text-gray-500 mb-1 truncate">
                    {item.author} • Due {item.dueDate}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400 truncate">{item.course}</span>
                    <span className={`text-xs font-medium ${
                      selectedId === item.id ? 'text-blue-600' : 'text-gray-500'
                    }`}>
                      {item.points} pts
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resize Handle */}
      <div
        className={`w-1 bg-gray-200 hover:bg-blue-300 cursor-col-resize flex-shrink-0 transition-colors ${
          isResizing ? 'bg-blue-400' : ''
        }`}
        onMouseDown={handleMouseDown}
      />

      {/* Right Panel - Assignment Details */}
      <div className="flex-1 flex flex-col min-w-0 bg-gray-50">
        {selectedAssignment && (
          <div className="flex-1 flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-gray-200 bg-white">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-8 h-8 ${selectedAssignment.courseColor} rounded flex items-center justify-center text-gray-600 font-medium text-xs flex-shrink-0`}>
                      {selectedAssignment.authorAvatar}
                    </div>
                    <div className="min-w-0">
                      <span className="text-sm font-medium text-gray-700 block truncate">{selectedAssignment.course}</span>
                      <p className="text-xs text-gray-500 truncate">By {selectedAssignment.author}</p>
                    </div>
                  </div>
                  <h1 className="text-lg font-semibold text-gray-900 mb-2 truncate">
                    {selectedAssignment.title}
                  </h1>
                  <div className="flex items-center gap-3 text-xs text-gray-600">
                    <span>Due {selectedAssignment.dueDate}</span>
                    <span>•</span>
                    <span>{selectedAssignment.points} points</span>
                  </div>
                </div>
                <div className="flex-shrink-0 ml-3">
                  <StatusBadge status={selectedAssignment.status} />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-4 overflow-auto">
              <div className="max-w-2xl">
                <div className="grid grid-cols-1 gap-3 mb-4">
                  {/* Info Cards */}
                  <div className="bg-white rounded-lg border border-gray-200 p-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-50 rounded flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-medium text-gray-900 text-xs">Due Date</h3>
                        <p className="text-sm font-semibold text-gray-900">{selectedAssignment.dueDate}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg border border-gray-200 p-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-50 rounded flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-medium text-gray-900 text-xs">Points</h3>
                        <p className="text-sm font-semibold text-gray-900">{selectedAssignment.points} points</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg border border-gray-200 p-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-purple-50 rounded flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-medium text-gray-900 text-xs">Submission</h3>
                        <p className="text-sm font-medium text-gray-900">
                          {selectedAssignment.submittedDate || 'Not submitted'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* File Attachment */}
                {selectedAssignment.fileName && (
                  <div className="bg-white rounded-lg border border-gray-200 p-3">
                    <h3 className="font-medium text-gray-900 text-sm mb-2">Submitted File</h3>
                    <div className="flex items-center gap-3 p-2 bg-gray-50 rounded border border-gray-200">
                      <div className="w-8 h-8 bg-blue-50 rounded flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 text-sm truncate">{selectedAssignment.fileName}</p>
                        <p className="text-xs text-gray-500 truncate">Submitted on {selectedAssignment.submittedDate}</p>
                      </div>
                      <button className="px-3 py-1.5 bg-blue-500 text-white text-xs rounded hover:bg-blue-600 transition-colors font-medium flex-shrink-0">
                        Download
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Overlay during resize to capture mouse events */}
      {isResizing && (
        <div className="fixed inset-0 z-50 cursor-col-resize" style={{ cursor: 'col-resize' }} />
      )}
    </div>
  );
};

export default Activity;