// import React, { useState } from 'react';
// import { FaChevronLeft, FaChevronRight, FaPlus, FaCalendarAlt } from 'react-icons/fa';

// const DriveManagement = () => {
//   const [currentDate] = useState(new Date(2025, 0, 1)); // January 2025
//   const [selectedDate, setSelectedDate] = useState(null);

//   const events = [
//     { date: 3, title: 'TCS Interview', type: 'interview', color: 'bg-blue-500' },
//     { date: 6, title: 'Infosys Campus Drive', type: 'drive', color: 'bg-purple-500' },
//     { date: 9, title: 'Tech Talk - Google', type: 'event', color: 'bg-green-500' },
//     { date: 12, title: 'Online Assessment', type: 'test', color: 'bg-orange-500' },
//     { date: 15, title: 'Wipro Company Visit', type: 'visit', color: 'bg-pink-500' },
//     { date: 18, title: 'Placement Fair 2025', type: 'fair', color: 'bg-indigo-500' },
//     { date: 22, title: 'Mock Interview Session', type: 'practice', color: 'bg-teal-500' },
//     { date: 25, title: 'Cognizant HR Round', type: 'interview', color: 'bg-blue-500' },
//     { date: 28, title: 'Results Announcement', type: 'announcement', color: 'bg-red-500' },
//   ];

//   const upcomingEvents = [
//     { date: 'Mon', day: 3, event: 'TCS Interview' },
//     { date: 'Thu', day: 6, event: 'Infosys Drive' },
//     { date: 'Sun', day: 9, event: 'Tech Talk' },
//     { date: 'Wed', day: 12, event: 'Assessment' },
//     { date: 'Sat', day: 15, event: 'Wipro Visit' },
//     { date: 'Tue', day: 18, event: 'Placement Fair' },
//     { date: 'Sat', day: 22, event: 'Mock Interview' },
//   ];

//   const activeDrives = [
//     { 
//       company: 'Tech Mahindra', 
//       role: 'Software Engineer',
//       status: 'In Progress',
//       statusColor: 'bg-yellow-100 text-yellow-800',
//       applicants: 45
//     },
//     {
//       company: 'Infosys',
//       role: 'Systems Engineer',
//       status: 'Scheduled',
//       statusColor: 'bg-blue-100 text-blue-800',
//       applicants: 52
//     },
//     {
//       company: 'TCS',
//       role: 'Digital Engineer',
//       status: 'In Progress',
//       statusColor: 'bg-yellow-100 text-yellow-800',
//       applicants: 68
//     },
//     {
//       company: 'Wipro',
//       role: 'Project Engineer',
//       status: 'Upcoming',
//       statusColor: 'bg-green-100 text-green-800',
//       applicants: 35
//     },
//   ];

//   const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
//   const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
//   const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

//   const calendarDays = [];
//   for (let i = 0; i < firstDayOfMonth; i++) {
//     calendarDays.push(null);
//   }
//   for (let i = 1; i <= daysInMonth; i++) {
//     calendarDays.push(i);
//   }

//   const getEventForDate = (date) => events.find(e => e.date === date);

//   return (
//     <div className="space-y-6 animate-fade-in">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
//             Drive Management Calendar
//           </h1>
//           <p className="text-gray-600 mt-1">Schedule and track recruitment events</p>
//         </div>
//         <button className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2">
//           <FaPlus />
//           Schedule Drive
//         </button>
//       </div>

//       <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
//         {/* Calendar Section */}
//         <div className="xl:col-span-3 space-y-6">
//           {/* Upcoming Events Timeline */}
//           <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up">
//             <h2 className="text-lg font-bold text-gray-900 mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
//               Upcoming Events
//             </h2>
//             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-3">
//               {upcomingEvents.map((event, index) => (
//                 <div
//                   key={index}
//                   className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-3 text-center hover:shadow-md transition-all cursor-pointer animate-scale-in"
//                   style={{ animationDelay: `${index * 0.05}s` }}
//                 >
//                   <p className="text-xs text-gray-600 font-medium">{event.date}</p>
//                   <p className="text-2xl font-bold text-gray-900 my-1">{event.day}</p>
//                   <p className="text-xs text-gray-700 truncate">{event.event}</p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Main Calendar */}
//           <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.1s' }}>
//             {/* Calendar Header */}
//             <div className="flex items-center justify-between mb-6">
//               <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
//                 {monthName}
//               </h2>
//               <div className="flex gap-2">
//                 <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
//                   <FaChevronLeft className="text-gray-600" />
//                 </button>
//                 <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
//                   <FaChevronRight className="text-gray-600" />
//                 </button>
//               </div>
//             </div>

//             {/* Calendar Grid */}
//             <div className="grid grid-cols-7 gap-2">
//               {/* Day Headers */}
//               {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
//                 <div key={day} className="text-center text-sm font-semibold text-gray-600 py-2">
//                   {day}
//                 </div>
//               ))}

//               {/* Calendar Days */}
//               {calendarDays.map((day, index) => {
//                 const event = day ? getEventForDate(day) : null;
//                 return (
//                   <div
//                     key={index}
//                     onClick={() => day && setSelectedDate(day)}
//                     className={`aspect-square p-2 rounded-xl transition-all ${
//                       day
//                         ? 'cursor-pointer hover:bg-gray-50 hover:shadow-md'
//                         : 'cursor-default'
//                     } ${
//                       selectedDate === day
//                         ? 'bg-blue-100 ring-2 ring-blue-500'
//                         : ''
//                     }`}
//                   >
//                     {day && (
//                       <div className="h-full flex flex-col">
//                         <span className={`text-sm font-semibold ${
//                           selectedDate === day ? 'text-blue-600' : 'text-gray-700'
//                         }`}>
//                           {day}
//                         </span>
//                         {event && (
//                           <div className="mt-auto">
//                             <div className={`${event.color} h-1.5 w-full rounded-full mb-1`}></div>
//                             <p className="text-xs text-gray-600 truncate leading-tight">
//                               {event.title}
//                             </p>
//                           </div>
//                         )}
//                       </div>
//                     )}
//                   </div>
//                 );
//               })}
//             </div>

//             {/* Legend */}
//             <div className="mt-6 pt-6 border-t border-gray-200">
//               <div className="flex flex-wrap gap-4">
//                 <div className="flex items-center gap-2">
//                   <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
//                   <span className="text-sm text-gray-700">Interview</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
//                   <span className="text-sm text-gray-700">Campus Drive</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <div className="w-3 h-3 bg-green-500 rounded-full"></div>
//                   <span className="text-sm text-gray-700">Event</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
//                   <span className="text-sm text-gray-700">Assessment</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Active Drives Sidebar */}
//         <div className="space-y-6">
//           <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-xl animate-slide-left">
//             <div className="flex items-center justify-between mb-4">
//               <h3 className="text-lg font-bold">Today's Schedule</h3>
//               <FaCalendarAlt className="text-2xl opacity-80" />
//             </div>
//             <p className="text-blue-100 text-sm mb-2">January 3, 2025</p>
//             <p className="text-2xl font-bold mb-1">TCS Interview</p>
//             <p className="text-blue-100 text-sm">Technical Round at 10:00 AM</p>
//           </div>

//           <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-left" style={{ animationDelay: '0.1s' }}>
//             <h3 className="text-lg font-bold text-gray-900 mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
//               Active Drives
//             </h3>
//             <div className="space-y-3">
//               {activeDrives.map((drive, index) => (
//                 <div
//                   key={index}
//                   className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer animate-scale-in"
//                   style={{ animationDelay: `${index * 0.05}s` }}
//                 >
//                   <div className="flex items-start justify-between mb-2">
//                     <h4 className="font-semibold text-gray-900 text-sm">{drive.company}</h4>
//                     <FaChevronRight className="text-gray-400 text-xs mt-1" />
//                   </div>
//                   <p className="text-xs text-gray-600 mb-2">{drive.role}</p>
//                   <div className="flex items-center justify-between">
//                     <span className={`inline-block px-2 py-1 rounded-md text-xs font-medium ${drive.statusColor}`}>
//                       {drive.status}
//                     </span>
//                     <span className="text-xs text-gray-600">{drive.applicants} applicants</span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <button className="w-full mt-4 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-colors">
//               View All Drives
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DriveManagement;










import React, { useState, useEffect } from 'react';
import {
  FaChevronLeft, FaChevronRight, FaPlus, FaCalendarAlt,
  FaEdit, FaTrash, FaTimes, FaBuilding, FaClock, FaMapMarkerAlt
} from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';
import apiService from '../../services/api';

const DriveManagement = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [activeDrives, setActiveDrives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('add'); // 'add' or 'edit'
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [companies, setCompanies] = useState([]);

  const [formData, setFormData] = useState({
    company_id: '',
    event_title: '',
    event_type: 'interview',
    event_date: '',
    event_time: '',
    location: '',
    description: '',
    requirements: '',
    status: 'Scheduled',
    eligible_departments: '',
    min_cgpa: 0
  });

  const eventTypes = [
    { value: 'interview', label: 'Interview', color: 'bg-blue-500' },
    { value: 'drive', label: 'Campus Drive', color: 'bg-purple-500' },
    { value: 'event', label: 'Tech Talk/Event', color: 'bg-green-500' },
    { value: 'test', label: 'Online Assessment', color: 'bg-orange-500' },
    { value: 'visit', label: 'Company Visit', color: 'bg-pink-500' },
    { value: 'fair', label: 'Placement Fair', color: 'bg-indigo-500' },
    { value: 'practice', label: 'Mock Interview', color: 'bg-teal-500' },
    { value: 'announcement', label: 'Announcement', color: 'bg-red-500' }
  ];

  const statusOptions = ['Scheduled', 'In Progress', 'Completed', 'Cancelled', 'Postponed'];

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    fetchDriveEvents();
  }, [currentDate]);

  const fetchInitialData = async () => {
    try {
      // Fetch companies for dropdown
      const companiesResponse = await apiService.getCompanies();
      if (companiesResponse.success) {
        
        setCompanies(companiesResponse.data.companies);
      }
    } catch (error) {
      console.error('Error fetching initial data:', error);
    }
  };

  const fetchDriveEvents = async () => {
    try {
      setLoading(true);
      const month = currentDate.getMonth() + 1;
      const year = currentDate.getFullYear();

      const response = await apiService.getDriveEvents(month, year);

      if (response.success) {
        setEvents(response.data);
        processActiveDrives(response.data);
      }
    } catch (error) {
      toast.error('Failed to fetch drive events');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const processActiveDrives = (eventData) => {
    const active = eventData
      .filter(event => ['Scheduled', 'In Progress'].includes(event.status))
      .slice(0, 4)
      .map(event => ({
        company: event.company_name,
        role: event.event_title,
        status: event.status,
        statusColor: event.status === 'In Progress'
          ? 'bg-yellow-100 text-yellow-800'
          : 'bg-blue-100 text-blue-800',
        applicants: event.total_applicants || 0
      }));

    setActiveDrives(active);
  };

  const handlePreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const openAddModal = () => {
    setModalMode('add');
    setFormData({
      company_id: '',
      event_title: '',
      event_type: 'interview',
      event_date: '',
      event_time: '',
      location: '',
      description: '',
      requirements: '',
      status: 'Scheduled',
      eligible_departments: '',
      min_cgpa: 0
    });
    setShowModal(true);
  };

  const openEditModal = (event) => {
    setModalMode('edit');
    setSelectedEvent(event);
    setFormData({
      company_id: event.company_id,
      event_title: event.event_title,
      event_type: event.event_type,
      event_date: event.event_date.split('T')[0],
      event_time: event.event_time || '',
      location: event.location || '',
      description: event.description || '',
      requirements: event.requirements || '',
      status: event.status,
      eligible_departments: event.eligible_departments || '',
      min_cgpa: event.min_cgpa || 0
    });
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const loadingToast = toast.loading(
      modalMode === 'add' ? 'Creating drive event...' : 'Updating drive event...'
    );

    try {
      let response;
      if (modalMode === 'add') {
        response = await apiService.createDriveEvent(formData);
      } else {
        response = await apiService.updateDriveEvent(selectedEvent.id, formData);
      }

      if (response.success) {
        toast.success(response.message, { id: loadingToast });
        setShowModal(false);
        fetchDriveEvents();
      } else {
        toast.error(response.message, { id: loadingToast });
      }
    } catch (error) {
      toast.error(error.message || 'Operation failed', { id: loadingToast });
    }
  };

  const handleDelete = async (event) => {
    if (!window.confirm(`Are you sure you want to delete "${event.event_title}"?`)) {
      return;
    }

    const loadingToast = toast.loading('Deleting event...');

    try {
      const response = await apiService.deleteDriveEvent(event.id);

      if (response.success) {
        toast.success(response.message, { id: loadingToast });
        fetchDriveEvents();
      } else {
        toast.error(response.message, { id: loadingToast });
      }
    } catch (error) {
      toast.error('Failed to delete event', { id: loadingToast });
    }
  };

  // Calendar calculations
  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();

  const monthName = currentDate.toLocaleString('default', {
    month: 'long',
    year: 'numeric'
  });

  const calendarDays = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  const getEventsForDate = (day) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(event => event.event_date.startsWith(dateStr));
  };

  const getEventColor = (eventType) => {
    const type = eventTypes.find(t => t.value === eventType);
    return type ? type.color : 'bg-gray-500';
  };

  // Get upcoming events (next 7 days)
  const upcomingEvents = events
    .filter(event => {
      const eventDate = new Date(event.event_date);
      const today = new Date();
      const weekLater = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
      return eventDate >= today && eventDate <= weekLater;
    })
    .slice(0, 7);

  return (
    <div className="space-y-6 animate-fade-in">
      <Toaster position="top-right" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
            Drive Management Calendar
          </h1>
          <p className="text-gray-600 mt-1">Schedule and track recruitment events</p>
        </div>
        <button
          onClick={openAddModal}
          className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
        >
          <FaPlus />
          Schedule Drive
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Calendar Section */}
        <div className="xl:col-span-3 space-y-6">
          {/* Upcoming Events Timeline */}
          {upcomingEvents.length > 0 && (
            <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up">
              <h2 className="text-lg font-bold text-gray-900 mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
                Upcoming Events (Next 7 Days)
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-3">
                {upcomingEvents.map((event, index) => {
                  const eventDate = new Date(event.event_date);
                  return (
                    <div
                      key={event.id}
                      className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-3 text-center hover:shadow-md transition-all cursor-pointer animate-scale-in"
                      style={{ animationDelay: `${index * 0.05}s` }}
                      onClick={() => openEditModal(event)}
                    >
                      <p className="text-xs text-gray-600 font-medium">
                        {eventDate.toLocaleDateString('en-US', { weekday: 'short' })}
                      </p>
                      <p className="text-2xl font-bold text-gray-900 my-1">
                        {eventDate.getDate()}
                      </p>
                      <p className="text-xs text-gray-700 truncate">{event.event_title}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Main Calendar */}
          <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
                {monthName}
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={handlePreviousMonth}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <FaChevronLeft className="text-gray-600" />
                </button>
                <button
                  onClick={handleNextMonth}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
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
                const dayEvents = day ? getEventsForDate(day) : [];
                return (
                  <div
                    key={index}
                    onClick={() => day && setSelectedDate(day)}
                    className={`aspect-square p-2 rounded-xl transition-all ${day
                        ? 'cursor-pointer hover:bg-gray-50 hover:shadow-md'
                        : 'cursor-default'
                      } ${selectedDate === day
                        ? 'bg-blue-100 ring-2 ring-blue-500'
                        : ''
                      }`}
                  >
                    {day && (
                      <div className="h-full flex flex-col">
                        <span className={`text-sm font-semibold ${selectedDate === day ? 'text-blue-600' : 'text-gray-700'
                          }`}>
                          {day}
                        </span>
                        <div className="mt-auto space-y-1 overflow-y-auto max-h-16">
                          {dayEvents.map((event, idx) => (
                            <div key={idx} className="group relative">
                              <div className={`${getEventColor(event.event_type)} h-1.5 w-full rounded-full`}></div>
                              <p className="text-xs text-gray-600 truncate leading-tight">
                                {event.event_title}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex flex-wrap gap-4">
                {eventTypes.map((type) => (
                  <div key={type.value} className="flex items-center gap-2">
                    <div className={`w-3 h-3 ${type.color} rounded-full`}></div>
                    <span className="text-sm text-gray-700">{type.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Active Drives */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up">
            <h2 className="text-lg font-bold text-gray-900 mb-4" style={{ fontFamily: 'Sora, sans-serif' }}>
              Active Drives
            </h2>
            <div className="space-y-3">
              {activeDrives.length > 0 ? (
                activeDrives.map((drive, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 hover:shadow-md transition-all"
                  >
                    <h3 className="font-semibold text-gray-900">{drive.company}</h3>
                    <p className="text-sm text-gray-600 mb-2">{drive.role}</p>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${drive.statusColor}`}>
                        {drive.status}
                      </span>
                      <span className="text-sm text-gray-600">{drive.applicants} applicants</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm text-center py-4">No active drives</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Event Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 flex items-center justify-between rounded-t-2xl">
              <h2 className="text-2xl font-bold">
                {modalMode === 'add' ? 'Schedule New Drive' : 'Edit Drive Event'}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-all"
              >
                <FaTimes />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Company Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company <span className="text-red-500">*</span>
                </label>
                <select
                  name="company_id"
                  value={formData.company_id}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  required
                >
                  <option value="">Select Company</option>
                  {/* {companies &&companies?.map((company) => (
                    <option key={company?.id} value={company?.id}>
                      {company?.company}
                    </option>
                  ))} */}
                  {Array.isArray(companies) && companies.map((company) => (
                    <option key={company.id} value={company.id}>
                      {company.company}
                    </option>
                  ))}

                </select>
              </div>

              {/* Event Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Event Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="event_title"
                  value={formData.event_title}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="e.g., Technical Interview Round"
                  required
                />
              </div>

              {/* Event Type & Status */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="event_type"
                    value={formData.event_type}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    required
                  >
                    {eventTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    required
                  >
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="event_date"
                    value={formData.event_date}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Event Time
                  </label>
                  <input
                    type="time"
                    name="event_time"
                    value={formData.event_time}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="e.g., Main Auditorium / Online"
                />
              </div>

              {/* Eligible Departments & Min CGPA */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Eligible Departments
                  </label>
                  <input
                    type="text"
                    name="eligible_departments"
                    value={formData.eligible_departments}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="e.g., CSE, IT, ECE (comma separated)"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Minimum CGPA
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    name="min_cgpa"
                    value={formData.min_cgpa}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="0.0"
                    min="0"
                    max="10"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Event details and agenda..."
                ></textarea>
              </div>

              {/* Requirements */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Requirements
                </label>
                <textarea
                  name="requirements"
                  value={formData.requirements}
                  onChange={handleInputChange}
                  rows="2"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Student requirements and eligibility criteria..."
                ></textarea>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg"
                >
                  {modalMode === 'add' ? 'Schedule Event' : 'Update Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DriveManagement;