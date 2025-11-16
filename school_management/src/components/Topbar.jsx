import { Search, Bell, Mail, Settings } from "lucide-react";
import { useState } from "react";

export default function Topbar() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="w-full bg-white border-b border-gray-200 shadow-sm px-6 py-4 flex items-center justify-between">
      
      {/* Search Bar */}
      <div className="relative w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search quizzes, assignments, or courses..."
          className="pl-10 pr-4 py-2.5 w-full rounded-xl bg-gray-100 border border-gray-200 focus:ring-2 focus:ring-[#01b7ea]/50 focus:bg-white transition text-gray-700 placeholder-gray-500"
        />
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-4">
        {/* Messages */}
        <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-xl transition">
          <Mail className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 text-[10px] bg-red-500 text-white w-4 h-4 rounded-full flex items-center justify-center">
            3
          </span>
        </button>

        {/* Notifications */}
        <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-xl transition">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 text-[10px] bg-[#01b7ea] text-white w-4 h-4 rounded-full flex items-center justify-center">
            7
          </span>
        </button>

        {/* Settings */}
        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-xl transition">
          <Settings className="w-5 h-5" />
        </button>

        {/* Profile */}
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold text-gray-800 hidden sm:block">
            John Doe
          </p>
          <div className="relative">
            <div className="w-10 h-10 bg-[#01b7ea] text-white rounded-xl flex items-center justify-center font-semibold">
              JD
            </div>
            <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
          </div>
        </div>
      </div>
    </div>
  );
}
