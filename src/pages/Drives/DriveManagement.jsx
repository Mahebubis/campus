import React, { useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaPlus, FaCalendarAlt } from 'react-icons/fa';

const DriveManagement = () => {
  const [currentDate] = useState(new Date(2025, 0, 1)); // January 2025
  const [selectedDate, setSelectedDate] = useState(null);

  const events = [
    { date: 3, title: 'TCS Interview', type: 'interview', color: 'bg-blue-500' },
    { date: 6, title: 'Infosys Campus Drive', type: 'drive', color: 'bg-purple-500' },
    { date: 9, title: 'Tech Talk - Google', type: 'event', color: 'bg-green-500' },
    { date: 12, title: 'Online Assessment', type: 'test', color: 'bg-orange-500' },
    { date: 15, title: 'Wipro Company Visit', type: 'visit', color: 'bg-pink-500' },
    { date: 18, title: 'Placement Fair 2025', type: 'fair', color: 'bg-indigo-500' },
    { date: 22, title: 'Mock Interview Session', type: 'practice', color: 'bg-teal-500' },
    { date: 25, title: 'Cognizant HR Round', type: 'interview', color: 'bg-blue-500' },
    { date: 28, title: 'Results Announcement', type: 'announcement', color: 'bg-red-500' },
  ];

  const upcomingEvents = [
    { date: 'Mon', day: 3, event: 'TCS Interview' },
    { date: 'Thu', day: 6, event: 'Infosys Drive' },
    { date: 'Sun', day: 9, event: 'Tech Talk' },
    { date: 'Wed', day: 12, event: 'Assessment' },
    { date: 'Sat', day: 15, event: 'Wipro Visit' },
    { date: 'Tue', day: 18, event: 'Placement Fair' },
    { date: 'Sat', day: 22, event: 'Mock Interview' },
  ];

  const activeDrives = [
    { 
      company: 'Tech Mahindra', 
      role: 'Software Engineer',
      status: 'In Progress',
      statusColor: 'bg-yellow-100 text-yellow-800',
      applicants: 45
    },
    {
      company: 'Infosys',
      role: 'Systems Engineer',
      status: 'Scheduled',
      statusColor: 'bg-blue-100 text-blue-800',
      applicants: 52
    },
    {
      company: 'TCS',
      role: 'Digital Engineer',
      status: 'In Progress',
      statusColor: 'bg-yellow-100 text-yellow-800',
      applicants: 68
    },
    {
      company: 'Wipro',
      role: 'Project Engineer',
      status: 'Upcoming',
      statusColor: 'bg-green-100 text-green-800',
      applicants: 35
    },
  ];

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  const calendarDays = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  const getEventForDate = (date) => events.find(e => e.date === date);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
            Drive Management Calendar
          </h1>
          <p className="text-gray-600 mt-1">Schedule and track recruitment events</p>
        </div>
        <button className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2">
          <FaPlus />
          Schedule Drive
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Calendar Section */}
        <div className="xl:col-span-3 space-y-6">
          {/* Upcoming Events Timeline */}
          <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up">
            <h2 className="text-lg font-bold text-gray-900 mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
              Upcoming Events
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-3">
              {upcomingEvents.map((event, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-3 text-center hover:shadow-md transition-all cursor-pointer animate-scale-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <p className="text-xs text-gray-600 font-medium">{event.date}</p>
                  <p className="text-2xl font-bold text-gray-900 my-1">{event.day}</p>
                  <p className="text-xs text-gray-700 truncate">{event.event}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Main Calendar */}
          <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.1s' }}>
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
                {monthName}
              </h2>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <FaChevronLeft className="text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <FaChevronRight className="text-gray-600" />
                </button>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2">
              {/* Day Headers */}
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="text-center text-sm font-semibold text-gray-600 py-2">
                  {day}
                </div>
              ))}

              {/* Calendar Days */}
              {calendarDays.map((day, index) => {
                const event = day ? getEventForDate(day) : null;
                return (
                  <div
                    key={index}
                    onClick={() => day && setSelectedDate(day)}
                    className={`aspect-square p-2 rounded-xl transition-all ${
                      day
                        ? 'cursor-pointer hover:bg-gray-50 hover:shadow-md'
                        : 'cursor-default'
                    } ${
                      selectedDate === day
                        ? 'bg-blue-100 ring-2 ring-blue-500'
                        : ''
                    }`}
                  >
                    {day && (
                      <div className="h-full flex flex-col">
                        <span className={`text-sm font-semibold ${
                          selectedDate === day ? 'text-blue-600' : 'text-gray-700'
                        }`}>
                          {day}
                        </span>
                        {event && (
                          <div className="mt-auto">
                            <div className={`${event.color} h-1.5 w-full rounded-full mb-1`}></div>
                            <p className="text-xs text-gray-600 truncate leading-tight">
                              {event.title}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Interview</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Campus Drive</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Event</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Assessment</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Active Drives Sidebar */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-xl animate-slide-left">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Today's Schedule</h3>
              <FaCalendarAlt className="text-2xl opacity-80" />
            </div>
            <p className="text-blue-100 text-sm mb-2">January 3, 2025</p>
            <p className="text-2xl font-bold mb-1">TCS Interview</p>
            <p className="text-blue-100 text-sm">Technical Round at 10:00 AM</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-left" style={{ animationDelay: '0.1s' }}>
            <h3 className="text-lg font-bold text-gray-900 mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
              Active Drives
            </h3>
            <div className="space-y-3">
              {activeDrives.map((drive, index) => (
                <div
                  key={index}
                  className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer animate-scale-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-gray-900 text-sm">{drive.company}</h4>
                    <FaChevronRight className="text-gray-400 text-xs mt-1" />
                  </div>
                  <p className="text-xs text-gray-600 mb-2">{drive.role}</p>
                  <div className="flex items-center justify-between">
                    <span className={`inline-block px-2 py-1 rounded-md text-xs font-medium ${drive.statusColor}`}>
                      {drive.status}
                    </span>
                    <span className="text-xs text-gray-600">{drive.applicants} applicants</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-colors">
              View All Drives
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriveManagement;
