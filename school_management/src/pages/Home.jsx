import React from 'react';
import { ArrowRight, BookOpen, ClipboardList, CheckCircle2, Clock, Calendar, Users, FileText, TrendingUp } from 'lucide-react';

const Home = () => {
  const statsCards = [
    {
      icon: BookOpen,
      number: '12',
      label: 'Total Quizzes',
      bgGradient: 'from-blue-500 to-blue-600',
      lightBg: 'bg-blue-50',
      textColor: 'text-blue-600',
      description: 'Active quizzes available'
    },
    {
      icon: ClipboardList,
      number: '8',
      label: 'Assignments',
      bgGradient: 'from-emerald-500 to-emerald-600',
      lightBg: 'bg-emerald-50',
      textColor: 'text-emerald-600',
      description: 'Pending submissions'
    },
    {
      icon: CheckCircle2,
      number: '15',
      label: 'Completed',
      bgGradient: 'from-purple-500 to-purple-600',
      lightBg: 'bg-purple-50',
      textColor: 'text-purple-600',
      description: 'Tasks finished this month'
    },
    {
      icon: Clock,
      number: '4',
      label: 'Due Soon',
      bgGradient: 'from-rose-500 to-rose-600',
      lightBg: 'bg-rose-50',
      textColor: 'text-rose-600',
      description: 'Within next 7 days'
    }
  ];

  const quickActions = [
    { icon: Calendar, label: 'Schedule', color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { icon: Users, label: 'Teams', color: 'text-cyan-600', bg: 'bg-cyan-50' },
    { icon: FileText, label: 'Resources', color: 'text-amber-600', bg: 'bg-amber-50' },
    { icon: TrendingUp, label: 'Progress', color: 'text-green-600', bg: 'bg-green-50' },
  ];

  return (
    <div className="p-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <div className="bg-linear-to-br from-cyan-500 via-blue-500 to-indigo-600 rounded-3xl p-10 shadow-2xl relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-white/5 rounded-full"></div>
          
          <div className="relative z-10">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-5xl font-bold text-white mb-4 flex items-center gap-4">
                  Welcome Back, John! 
                  <span className="text-6xl">👋</span>
                </h1>
                <p className="text-xl text-white/90 mb-6">
                  You have <span className="font-bold text-white">3 pending classes</span> and <span className="font-bold text-white">2 upcoming deadlines</span> this week!
                </p>
                <div className="flex gap-4">
                  <button className="px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                    View Schedule
                  </button>
                  <button className="px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-xl font-semibold hover:bg-white/30 transition-all border border-white/30">
                    My Classes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const IconComponent = action.icon;
            return (
              <button
                key={index}
                className="bg-white rounded-2xl p-6 hover:shadow-lg transition-all hover:-translate-y-1 group border border-gray-100"
              >
                <div className={`w-12 h-12 ${action.bg} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <IconComponent className={`w-6 h-6 ${action.color}`} />
                </div>
                <span className="font-semibold text-gray-700">{action.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stats Overview */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Overview</h2>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5">
        {statsCards.map((card, index) => {
          const IconComponent = card.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer border border-gray-100 hover:border-transparent"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className={`w-20 h-20 bg-linear-to-br ${card.bgGradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                    <IconComponent className="w-10 h-10 text-white" />
                  </div>
                  <div>
                    <div className="flex items-baseline gap-3 mb-2">
                      <span className={`text-5xl font-bold ${card.textColor}`}>
                        {card.number}
                      </span>
                      <span className="text-2xl font-semibold text-gray-700">
                        {card.label}
                      </span>
                    </div>
                    <p className="text-gray-500 text-sm">
                      {card.description}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className={`${card.lightBg} px-4 py-2 rounded-lg`}>
                    <span className={`text-sm font-semibold ${card.textColor}`}>
                      View Details
                    </span>
                  </div>
                  <button className={`bg-linear-to-br ${card.bgGradient} p-3 rounded-xl text-white opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300 shadow-lg`}>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Stats */}
      <div className="mt-8 grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <div className="text-3xl font-bold text-cyan-600 mb-1">87%</div>
          <div className="text-gray-600 text-sm">Average Score</div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <div className="text-3xl font-bold text-emerald-600 mb-1">24</div>
          <div className="text-gray-600 text-sm">Classes This Semester</div>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <div className="text-3xl font-bold text-purple-600 mb-1">156h</div>
          <div className="text-gray-600 text-sm">Study Time</div>
        </div>
      </div>
    </div>
  );
};

export default Home;
