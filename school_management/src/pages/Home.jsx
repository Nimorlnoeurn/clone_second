import { BookOpen, ClipboardList, CheckCircle, Clock } from "lucide-react";

export default function Home() {
  return (
    // Updated background to a subtle blue-to-white gradient for a modern aesthetic
    <div className="min-h-screen w-full bg-linear-to-br from-blue-50 to-white p-6 space-y-8 font-['Inter']">

      {/* Top Greeting Card */}
      <div className="bg-linear-to-br from-[#01b7ea] to-[#16d4ff] rounded-2xl p-7 shadow-xl text-white">
        <h1 className="text-2xl font-bold mb-1">Welcome Back, John! 👋</h1>
        <p className="text-white text-base opacity-90">
          You have 3 pending class and 2 upcoming deadlines this week!
        </p>
      </div>

      {/* Stats Cards Container */}
      <div className="space-y-4">

        {/* Total Quizzes */}
        <div className="bg-white shadow-lg rounded-2xl p-4 flex items-center justify-between hover:shadow-xl transition duration-300 transform hover:scale-[1.01] cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#01b7ea]/15 flex items-center justify-center">
              <BookOpen className="text-[#01b7ea] w-7 h-7" />
            </div>
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 leading-none">12</h2>
              <p className="text-gray-600 text-sm font-medium">Total Quizzes</p>
            </div>
          </div>
          <span className="text-[#01b7ea] text-2xl font-bold">→</span>
        </div>

        {/* Assignments */}
        <div className="bg-white shadow-lg rounded-2xl p-4 flex items-center justify-between hover:shadow-xl transition duration-300 transform hover:scale-[1.01] cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-green-500/15 flex items-center justify-center">
              <ClipboardList className="text-green-500 w-7 h-7" />
            </div>
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 leading-none">8</h2>
              <p className="text-gray-600 text-sm font-medium">Assignments</p>
            </div>
          </div>
          <span className="text-green-500 text-2xl font-bold">→</span>
        </div>

        {/* Completed */}
        <div className="bg-white shadow-lg rounded-2xl p-4 flex items-center justify-between hover:shadow-xl transition duration-300 transform hover:scale-[1.01] cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-purple-500/15 flex items-center justify-center">
              <CheckCircle className="text-purple-500 w-7 h-7" />
            </div>
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 leading-none">15</h2>
              <p className="text-gray-600 text-sm font-medium">Completed</p>
            </div>
          </div>
          <span className="text-purple-500 text-2xl font-bold">→</span>
        </div>

        {/* Due Soon */}
        <div className="bg-white shadow-lg rounded-2xl p-4 flex items-center justify-between hover:shadow-xl transition duration-300 transform hover:scale-[1.01] cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-red-500/15 flex items-center justify-center">
              <Clock className="text-red-500 w-7 h-7" />
            </div>
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 leading-none">4</h2>
              <p className="text-gray-600 text-sm font-medium">Due Soon</p>
            </div>
          </div>
          <span className="text-red-500 text-2xl font-bold">→</span>
        </div>
      </div>
    </div>
  );
}