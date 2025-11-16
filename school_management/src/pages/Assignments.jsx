import React, { useState } from 'react';
import { FaUserCircle } from 'react-icons/fa'; 

const PRIMARY_COLOR = '#01b7ea'; // Bright Cyan-Blue

const Assignments = () => {
  const [activeTab, setActiveTab] = useState('Forthcoming');

  const forthcomingAssignments = [
    {
      date: '21 Nov',
      day: 'Friday',
      title: 'Lab 5',
      dueTime: '23:59',
      course: 'ITE-G10-MADI-Y3S1-M2',
      points: 8,
      isFurtherOut: false,
    },
    {
      date: '1 Jan 2026',
      day: 'Thursday',
      title: 'Group Project',
      dueTime: '23:59',
      course: 'ITE-G10-MADI-Y3S1-M2',
      points: null,
      isFurtherOut: true,
    },
  ];

  const AssignmentCard = ({ assignment }) => {
    return (
      <div className="p-4 rounded-lg">
        <div className="flex justify-between items-start">
          
          <div className="flex space-x-4 items-start">
            {/* Date and Day */}
            <div className="flex flex-col">
              <span className="text-lg font-bold text-gray-900">{assignment.date}</span>
              <span className="text-sm text-gray-500">{assignment.day}</span>
            </div>
            
            {/* Avatar - 'IG' */}
            <div className="relative w-10 h-10 rounded-full flex items-center justify-center mr-4"
                 style={{ backgroundColor: '#00a3d1' }}>
              <span className="text-white font-semibold text-sm">IG</span>
            </div>

            {/* Assignment Details */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{assignment.title}</h3>
              <p className="text-sm text-gray-500">Due at {assignment.dueTime}</p>
              <p className="text-xs" style={{ color: PRIMARY_COLOR }}>{assignment.course}</p>
            </div>
          </div>

          {/* Right: Points */}
          {assignment.points !== null && (
            <div className="text-right text-lg font-bold text-gray-800">
              {assignment.points} points
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    // ADDED: bg-white and min-h-screen for the background
    <div className="bg-white min-h-screen text-gray-800 p-4 sm:p-8">
      
      {/* Header and Menu Icon */}
      <div className="flex justify-end mb-6">
        <button className="text-gray-600 hover:text-gray-900">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </button>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-gray-300 mb-8">
        {['Forthcoming', 'Past due', 'Completed'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-2 px-4 text-lg font-medium transition duration-150 ease-in-out ${
              activeTab === tab
                ? 'border-b-2' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
             style={activeTab === tab ? { color: PRIMARY_COLOR, borderColor: PRIMARY_COLOR } : null}
          >
            {tab}
            {tab === 'Past due' && <span className="text-red-600 ml-1">*</span>}
          </button>
        ))}
      </div>

      {/* Assignments List Content */}
      {activeTab === 'Forthcoming' && (
        <div className="space-y-6">
          {forthcomingAssignments.map((assignment, index) => (
            <React.Fragment key={index}>
              {!assignment.isFurtherOut && <AssignmentCard assignment={assignment} />}

              {/* Divider for 'Further out' */}
              {assignment.isFurtherOut && (
                <div className="relative flex justify-center items-center py-4 my-4">
                  <hr className="w-full border-t" style={{ borderColor: '#87e2f5' }} /> 
                  
                  <span className="absolute px-4 text-sm font-semibold" style={{ color: PRIMARY_COLOR }}>
                    Further out
                  </span>
                </div>
              )}
               {assignment.isFurtherOut && <AssignmentCard assignment={assignment} />}
            </React.Fragment>
          ))}
        </div>
      )}

      {/* Placeholder for other tabs */}
      {activeTab !== 'Forthcoming' && (
        <div className="text-center py-20 text-gray-500">
          No assignments found for "{activeTab}".
        </div>
      )}
      
      {/* Floating Info Icon */}
       <div className="fixed bottom-4 right-4 text-gray-600 cursor-pointer">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      </div>
    </div>
  );
};

export default Assignments;