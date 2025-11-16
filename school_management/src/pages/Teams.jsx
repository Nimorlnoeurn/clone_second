import React from 'react';

// Define the custom colors
const PRIMARY_ACCENT = '#01b7ea'; // Bright Cyan-Blue for buttons and links
const TEXT_DARK = '#1f2937'; // Tailwind gray-800 equivalent

// Array of vibrant colors for the Team Initial Squares (like MI, IM, 2H in the image)
// Note: We'll use red (#ef4444) predominantly for demonstration, like the first image.
const INITIAL_COLORS = [
  '#ef4444', // Red (like S1 in the first image)
  '#10b981', // Emerald Green
  '#6366f1', // Indigo Violet
  '#f43f5e', // Rose Pink
  '#3b82f6', // Blue
  '#f97316', // Orange
];

// Icon components (reused from previous version)
const EllipsisIcon = ({ size = 18, className = '' }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="5" cy="12" r="2"></circle>
    <circle cx="12" cy="12" r="2"></circle>
    <circle cx="19" cy="12" r="2"></circle>
  </svg>
);

const ListIcon = ({ size = 20, className = '' }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="8" y1="6" x2="21" y2="6"></line>
    <line x1="8" y1="12" x2="21" y2="12"></line>
    <line x1="8" y1="18" x2="21" y2="18"></line>
    <line x1="3" y1="6" x2="3.01" y2="6"></line>
    <line x1="3" y1="12" x2="3.01" y2="12"></line>
    <line x1="3" y1="18" x2="3.01" y2="18"></line>
  </svg>
);

const FolderIcon = ({ size = 20, className = '' }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2z"></path>
  </svg>
);

const UserIcon = ({ size = 20, className = '' }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);


const TeamCard = ({ course, abbreviation, color }) => {
  return (
    // Card styling: White background, subtle shadow, increased rounded corners
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 
                    hover:shadow-xl transition duration-300 transform hover:-translate-y-0.5 
                    p-0"> 
      
      {/* Top Section - Name and Initials */}
      <div className="flex items-start justify-between p-5 pb-3">
        
        <div className="flex items-center space-x-3 w-full">
          {/* Abbreviation/Initials Square - 44px */}
          <div className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0 shadow-md"
               style={{ backgroundColor: color }}>
            <span className="text-white font-extrabold text-lg">{abbreviation}</span>
          </div>

          {/* Course Name */}
          <div className="truncate grow">
            <span className="text-base font-semibold text-gray-800 line-clamp-2">{course}</span>
          </div>
        </div>

        {/* Context Menu Icon */}
        <button className="text-gray-400 hover:text-gray-600 p-1 rounded-full transition duration-150 ml-2 shrink-0">
          <EllipsisIcon />
        </button>
      </div>

      {/* Icons Section (Bottom) - Separated by a line, slightly padded, icons centered */}
      <div className="mt-2 pt-3 flex justify-start space-x-4 text-gray-500 border-t border-gray-100 px-5 pb-4">
        {/* We use List, Folder, and User (like the briefcase/trash icons in the original image) */}
        <button className="hover:text-gray-700 transition duration-150 p-1">
          <ListIcon size={18} />
        </button>
        <button className="hover:text-gray-700 transition duration-150 p-1">
          <FolderIcon size={18} />
        </button>
        <button className="hover:text-gray-700 transition duration-150 p-1">
          <UserIcon size={18} />
        </button>
      </div>
    </div>
  );
};

const Teams = () => {
  const teamsData = [
    { abbreviation: 'MI', course: 'Math I - ITE-G10-Y1 M2' },
    { abbreviation: 'IM', course: 'ITE_Gen10 M2 Physic' },
    { abbreviation: 'CY', course: 'CTPD Y1S1, 2024 (ITE)' },
    { abbreviation: '2H', course: '2823S1Y1M2 - Civilization & History' },
    { abbreviation: 'IM', course: 'ITE-English 101-M2' },
    { abbreviation: 'IC', course: 'ITE-AS - Class M2 (23-24)' },
    { abbreviation: 'S1', course: 'Statistics 1' },
    { abbreviation: 'DG', course: 'DSA - G10 Y2 M2' },
    { abbreviation: 'GA', course: 'G10Y2M2_APL' },
  ];

  return (
    // Use white background as requested
    <div className="min-h-screen bg-white text-gray-900 p-4 sm:p-8 font-sans bg-linear-to-br from-cyan-50 to-blue-100 ">
      
      {/* Header/Title Row */}
      <div className="flex justify-between items-center mb-6 border-b border-gray-200 pb-4">
        <h1 className="text-3xl font-bold" style={{ color: TEXT_DARK }}>
          Teams
        </h1>
        
        {/* Action Buttons (Right Side) */}
        <div className="flex items-center space-x-3">
          {/* Ellipsis Menu */}
          <button className="text-gray-600 hover:text-gray-800 transition duration-150 p-1">
            <EllipsisIcon size={24} />
          </button>
          
          {/* Join or create team Button - Uses the PRIMARY_ACCENT color */}
          <button 
            className="flex items-center space-x-2 text-white font-semibold py-2 px-4 rounded-lg shadow-lg transition duration-200 hover:shadow-xl"
            style={{ backgroundColor: PRIMARY_ACCENT }}
          >
            <span>Join or create team</span>
          </button>
        </div>
      </div>

      {/* Class Dropdown/Header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center cursor-pointer hover:text-gray-900 transition duration-150">
          {/* Chevron/Dropdown Icon */}
          <svg className="w-5 h-5 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          Classes
        </h2>
        
        {/* Team Cards Grid - Max 3 columns for bigger cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
          {teamsData.map((team, index) => (
            <TeamCard 
              key={index}
              course={team.course}
              abbreviation={team.abbreviation}
              // Cycle through the vibrant color array for the initials square
              color={INITIAL_COLORS[index % INITIAL_COLORS.length]}
            />
          ))}
        </div>
      </div>
      
    </div>
  );
};

export default Teams;