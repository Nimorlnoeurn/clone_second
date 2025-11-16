import React from 'react';

// --- Configuration & Data ---
const PRIMARY_ACCENT = '#01b7ea'; // Bright Cyan-Blue for buttons and links
const TEXT_DARK = '#1f2937'; // Tailwind gray-800 equivalent

// Course data with dynamic colors for the icon
const coursesData = [
  { courseName: 'OOAD', instructor: 'Mr. Johnson', assignments: '8/8', quizzes: '12/20', midterm: '78%', final: '89%', overall: '90%', grade: 'A', color: '#10b981' }, // Green
  { courseName: 'OOAD', instructor: 'Mr. Johnson', assignments: '8/8', quizzes: '12/20', midterm: '78%', final: '89%', overall: '90%', grade: 'B+', color: '#f43f5e' }, // Rose Pink
  { courseName: 'OOAD', instructor: 'Mr. Johnson', assignments: '8/8', quizzes: '12/20', midterm: '78%', final: '89%', overall: '90%', grade: 'A', color: '#6366f1' }, // Indigo Violet
  { courseName: 'OOAD', instructor: 'Mr. Johnson', assignments: '8/8', quizzes: '12/20', midterm: '78%', final: '89%', overall: '90%', grade: 'A', color: '#f97316' }, // Orange
  { courseName: 'OOAD', instructor: 'Mr. Johnson', assignments: '8/8', quizzes: '12/20', midterm: '78%', final: '89%', overall: '90%', grade: 'A', color: '#ef4444' }, // Red
];

// --- Icon Components ---

const BookIcon = ({ color, size = 24, className = '' }) => (
  // Using an inline SVG for the book icon, colored dynamically
  <svg 
    className={className} 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color} 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M4 19.5V17a2.5 2.5 0 0 1 2.5-2.5h15"></path>
    <path d="M2 12V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1"></path>
    <path d="M10 7L10 13"></path>
    <path d="M7 10H13"></path>
  </svg>
);

// --- Components ---

/**
 * Summary section displaying GPA and overall metrics at the top.
 */
const AcademicHeader = () => {
  return (
    <div 
      className="rounded-3xl p-6 md:p-8 text-white mb-8 shadow-xl"
      style={{ 
        background: `linear-gradient(135deg, ${PRIMARY_ACCENT}, #0077b6)`,
        boxShadow: '0 10px 30px rgba(1, 183, 234, 0.5)'
      }}
    >
      <div className="md:flex justify-between items-start">
        {/* Left: Title and Subtitle */}
        <div className="mb-6 md:mb-0">
          <h2 className="text-4xl font-extrabold mb-1">Academic Performance</h2>
          <p className="text-opacity-80 text-lg">Overall GPA and course grades overview</p>
        </div>

        {/* Right: Summary Score Circles */}
        <div className="flex items-center space-x-4">
          
          {/* GPA Circle */}
          <div className="relative w-24 h-24 flex items-center justify-center rounded-full bg-white bg-opacity-10 backdrop-blur-sm p-2 shadow-inner">
            <div className="text-center">
              <span className="text-3xl font-bold">3.85</span>
              <p className="text-xs font-medium opacity-80 mt-[-5px]">GPA</p>
            </div>
          </div>
          
          {/* Side Metrics */}
          <div className="space-y-3">
            {/* Courses Metric */}
            <div className="p-2 px-3 text-center rounded-lg bg-white bg-opacity-20 text-xs font-semibold">
              <div className="text-sm font-bold">5</div>
              Courses
            </div>
            {/* Net Score Metric */}
            <div className="p-2 px-3 text-center rounded-lg bg-white bg-opacity-20 text-xs font-semibold">
              <div className="text-sm font-bold">89%</div>
              Net Score
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Single row in the grades table.
 */
const CourseGradeRow = ({ course }) => {
  // Use primary color for the overall score and grade for emphasis
  const overallStyle = { color: course.color };

  return (
    <div className="grid grid-cols-6 gap-4 items-center py-4 border-b border-gray-100 hover:bg-gray-50 transition duration-150 rounded-lg -mx-2 px-2">
      
      {/* COURSE (Icon + Name + Instructor) */}
      <div className="col-span-2 flex items-center space-x-3">
        <BookIcon color={course.color} />
        <div>
          <p className="text-base font-semibold text-gray-800">{course.courseName}</p>
          <p className="text-xs text-gray-500">{course.instructor}</p>
        </div>
      </div>

      {/* ASSIGNMENTS */}
      <div className="text-sm text-gray-600 font-medium">{course.assignments}</div>
      
      {/* QUIZZES */}
      <div className="text-sm text-gray-600 font-medium">{course.quizzes}</div>

      {/* MIDTERM */}
      <div className="text-sm text-gray-600 font-medium">{course.midterm}</div>

      {/* FINAL */}
      <div className="text-sm text-gray-600 font-medium">{course.final}</div>

      {/* OVERALL (Score + Grade) - Right aligned and emphasized */}
      <div className="text-right">
        <p className="text-base font-extrabold" style={overallStyle}>{course.overall}</p>
        <p className="text-sm font-semibold" style={overallStyle}>{course.grade}</p>
      </div>
    </div>
  );
};

/**
 * Main application component for the Grades Dashboard.
 */
const Grades = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 p-4 sm:p-8 font-sans">
      
      {/* 1. Academic Header/Summary */}
      <AcademicHeader />

      {/* 2. Course Grades Table */}
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-700 mb-6">
          Course Grades
        </h3>
        
        {/* Table Header Row */}
        <div className="grid grid-cols-6 gap-4 text-xs font-semibold text-gray-500 uppercase tracking-wider border-b-2 border-gray-200 pb-3">
          <div className="col-span-2">Course</div>
          <div>Assignments</div>
          <div>Quizzes</div>
          <div>Midterm</div>
          <div>Final</div>
          <div className="text-right">Overall</div>
        </div>

        {/* Course Rows */}
        <div className="mt-2">
          {coursesData.map((course, index) => (
            <CourseGradeRow key={index} course={course} />
          ))}
        </div>
      </div>
      
    </div>
  );
};

export default Grades;