// import React from 'react';
// import { FaUserGraduate, FaBuilding, FaTrophy, FaChartLine, FaUsers, FaCalendarCheck } from 'react-icons/fa';
// import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import { FaUserGraduate, FaBuilding, FaTrophy, FaChartLine, FaUsers, FaCalendarCheck } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import apiService from '../../services/api'; // ADD THIS LINE


const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);

  // Fetch dashboard data on mount
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const response = await apiService.getDashboard();

        if (response.success) {
          setDashboardData(response.data);
        }
      } catch (error) {
        console.error('Error fetching dashboard:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  // Show loading state
  if (loading || !dashboardData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Calculate placement percentages from API data
  const placementStats = {
    placed: dashboardData.placementStatus?.find(s => s.status === 'Placed')?.percentage || 0,
    inProcess: dashboardData.placementStatus?.find(s => s.status === 'In Process')?.percentage || 0,
    open: dashboardData.placementStatus?.find(s => s.status === 'Open')?.percentage || 0
  };

  // Use API data for stats
  const stats = [
    {
      label: 'Total Students',
      value: dashboardData.totalStudents?.toString() || '0',
      change: '+12%',
      icon: FaUserGraduate,
      color: 'from-blue-500 to-blue-600',
      link: '/students'
    },
    {
      label: 'Active Companies',
      value: dashboardData.activeCompanies?.toString() || '0',
      change: '+8%',
      icon: FaBuilding,
      color: 'from-purple-500 to-purple-600',
      link: '/companies'
    },
    {
      label: 'Total Placements',
      value: dashboardData.totalPlacements?.toString() || '0',
      change: '+23%',
      icon: FaTrophy,
      color: 'from-green-500 to-green-600',
      link: '/students'
    },
    {
      label: 'Avg Package',
      value: `₹${dashboardData.averagePackage || '0'}L`,
      change: '+15%',
      icon: FaChartLine,
      color: 'from-orange-500 to-orange-600',
      link: '/analytics'
    },
  ];

  // Map monthly trends to chart format
  const monthlyEngagement = (dashboardData.monthlyTrends || []).map(trend => ({
    month: trend.month,
    value: trend.placements
  }));

  // Format recent placements from API
  const recentPlacements = (dashboardData.recentPlacements || []).map(placement => ({
    student: placement.studentName,
    company: placement.company,
    package: placement.package,
    date: placement.daysAgo === 0 ? 'Today' :
      placement.daysAgo === 1 ? '1 day ago' :
        `${placement.daysAgo} days ago`,
    type: 'On-Campus'
  }));

  // Format upcoming drives from API
  const upcomingDrives = (dashboardData.upcomingDrives || []).map(drive => ({
    company: drive.company || drive.title,
    date: drive.date,
    positions: 25, // Default value as API doesn't provide this
    type: drive.type
  }));

  // Rest of the component remains the same (return statement)
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
            TPO Dashboard
          </h1>
          <p className="text-gray-600 mt-1">Training & Placement Overview for BVEC</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate('/drives')}
            className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Schedule Drive
          </button>
          <button className="px-6 py-2.5 bg-white border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all">
            Download Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              onClick={() => navigate(stat.link)}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 cursor-pointer animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <p className="text-sm text-green-600 font-medium mt-1">{stat.change} from last month</p>
                </div>
                <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}>
                  <Icon className="text-white text-2xl" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Placement Status Card */}
        <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Sora, sans-serif' }}>
            Class of 2025 Status
          </h2>

          {/* Donut Chart */}
          <div className="relative w-48 h-48 mx-auto mb-6">
            <svg viewBox="0 0 100 100" className="transform -rotate-90">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#f1f5f9" strokeWidth="12" />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="12"
                strokeDasharray={`${placementStats.placed * 2.51} 251.2`}
                strokeDashoffset="0"
                className="transition-all duration-1000"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="12"
                strokeDasharray={`${placementStats.inProcess * 2.51} 251.2`}
                strokeDashoffset={`-${placementStats.placed * 2.51}`}
                className="transition-all duration-1000"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="12"
                strokeDasharray={`${placementStats.open * 2.51} 251.2`}
                strokeDashoffset={`-${(placementStats.placed + placementStats.inProcess) * 2.51}`}
                className="transition-all duration-1000"
              />
            </svg>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p className="text-3xl font-bold text-gray-900">100%</p>
                <p className="text-sm text-gray-600">Total</p>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
                <span className="text-sm text-gray-700">Placed</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">{placementStats.placed}%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-orange-500 mr-2"></div>
                <span className="text-sm text-gray-700">In-Process</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">{placementStats.inProcess}%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-gray-300 mr-2"></div>
                <span className="text-sm text-gray-700">Open</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">{placementStats.open}%</span>
            </div>
          </div>
        </div>

        {/* Top Hiring Partners */}
        {/* <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Sora, sans-serif' }}>
            Top Hiring Partners
          </h2>

          <div className="space-y-4">
            {topCompanies.map((company, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 bg-gradient-to-br ${company.color} rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                    {company.logo}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{company.name}</p>
                    <p className="text-xs text-gray-600">{company.hired} students hired</p>
                  </div>
                </div>
                <FaChartLine className="text-green-500" />
              </div>
            ))}
          </div>
        </div> */}

        {/* Top Hiring Partners */}
        <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Sora, sans-serif' }}>
            Top Hiring Partners
          </h2>

          <div className="space-y-4">
            {(dashboardData.topCompanies || []).map((company, index) => {
              // Generate color based on index
              const colors = [
                'from-red-500 to-orange-500',
                'from-red-600 to-pink-600',
                'from-blue-500 to-cyan-500',
                'from-yellow-500 to-red-500',
                'from-blue-600 to-indigo-600',
                'from-indigo-600 to-purple-600'
              ];

              return (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 bg-gradient-to-br ${colors[index % colors.length]} rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                      {company.logo}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{company.name}</p>
                      <p className="text-xs text-gray-600">{company.hires} students hired</p>
                    </div>
                  </div>
                  <FaChartLine className="text-green-500" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Monthly Engagement */}
        {/* <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <h2 className="text-xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Sora, sans-serif' }}>
            Monthly Placements
          </h2>

          <div className="space-y-4">
            {monthlyEngagement.map((data, index) => (
              <div key={data.month} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-700 font-medium">{data.month}</span>
                  <span className="text-gray-900 font-semibold">{data.value}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: `${data.value}%`,
                      animationDelay: `${index * 0.1}s`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div> */}

        {/* Monthly Engagement */}
        <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <h2 className="text-xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Sora, sans-serif' }}>
            Monthly Placements
          </h2>

          <div className="space-y-4">
            {monthlyEngagement.length > 0 ? (
              monthlyEngagement.map((data, index) => (
                <div key={data.month} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-700 font-medium">{data.month}</span>
                    <span className="text-gray-900 font-semibold">{data.value} placements</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: `${Math.min(data.value * 10, 100)}%`,
                        animationDelay: `${index * 0.1}s`
                      }}
                    ></div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No placement data available</p>
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity & Upcoming Drives */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Placements */}
        <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
              Recent Placements
            </h2>
            <button
              onClick={() => navigate('/students')}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              View All →
            </button>
          </div>

          <div className="space-y-3">
            {recentPlacements.map((placement, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200 hover:border-green-300 transition-all"
              >
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{placement.student}</h3>
                  <p className="text-sm text-gray-600">{placement.company} • {placement.package}</p>
                </div>
                <div className="text-right">
                  <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                    {placement.type}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">{placement.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Drives */}
        <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.6s' }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
              Upcoming Drives
            </h2>
            <button
              onClick={() => navigate('/drives')}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              View Calendar →
            </button>
          </div>

          <div className="space-y-3">
            {upcomingDrives.map((drive, index) => (
              <div
                key={index}
                className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 hover:border-blue-300 transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{drive.company}</h3>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
                    {drive.positions} positions
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <FaCalendarCheck className="text-xs" />
                    {drive.date}
                  </span>
                  <span>• {drive.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Insight Card */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-xl animate-slide-up" style={{ animationDelay: '0.7s' }}>
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
              <span className="text-2xl">💡</span>
            </div>
          </div>
          <div className="ml-4 flex-1">
            <h3 className="text-lg font-bold mb-2">TPO Insights</h3>
            <p className="text-blue-100 leading-relaxed">
              <strong>145 students</strong> are ready for final placement rounds based on their assessments. The <strong>Computer Science</strong> department shows a 23% increase in placement readiness compared to last month. Consider scheduling additional technical drives for maximum placement success.
            </p>
          </div>
          <button
            onClick={() => navigate('/analytics')}
            className="ml-4 px-6 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors shadow-lg"
          >
            View Analytics
          </button>
        </div>
      </div>
    </div>
  );
};

// const Dashboard = () => {
//   const navigate = useNavigate();

//   const placementStats = {
//     placed: 72,
//     inProcess: 18,
//     open: 10
//   };

//   const topCompanies = [
//     { name: 'Tech Mahindra', logo: 'TM', color: 'from-red-500 to-orange-500', hired: 45 },
//     { name: 'Zomato', logo: 'Z', color: 'from-red-600 to-pink-600', hired: 32 },
//     { name: 'Freshworks', logo: 'FW', color: 'from-blue-500 to-cyan-500', hired: 28 },
//     { name: 'Google', logo: 'G', color: 'from-yellow-500 to-red-500', hired: 15 },
//     { name: 'Infosys', logo: 'I', color: 'from-blue-600 to-indigo-600', hired: 52 },
//     { name: 'TCS', logo: 'T', color: 'from-indigo-600 to-purple-600', hired: 68 },
//   ];

//   const monthlyEngagement = [
//     { month: 'Jan', value: 65 },
//     { month: 'Feb', value: 70 },
//     { month: 'Mar', value: 68 },
//     { month: 'Apr', value: 75 },
//     { month: 'May', value: 72 },
//     { month: 'Jun', value: 78 },
//   ];

//   const stats = [
//     { label: 'Total Students', value: '2,543', change: '+12%', icon: FaUserGraduate, color: 'from-blue-500 to-blue-600', link: '/students' },
//     { label: 'Active Companies', value: '156', change: '+8%', icon: FaBuilding, color: 'from-purple-500 to-purple-600', link: '/companies' },
//     { label: 'Total Placements', value: '1,829', change: '+23%', icon: FaTrophy, color: 'from-green-500 to-green-600', link: '/students' },
//     { label: 'Avg Package', value: '₹8.5L', change: '+15%', icon: FaChartLine, color: 'from-orange-500 to-orange-600', link: '/analytics' },
//   ];

//   const recentPlacements = [
//     { student: 'Rahul Sharma', company: 'Google', package: '₹32 LPA', date: '2 hours ago', type: 'On-Campus' },
//     { student: 'Priya Patel', company: 'Microsoft', package: '₹28 LPA', date: '5 hours ago', type: 'On-Campus' },
//     { student: 'Amit Kumar', company: 'Amazon', package: '₹35 LPA', date: '1 day ago', type: 'Off-Campus' },
//     { student: 'Sneha Reddy', company: 'TCS', package: '₹7.5 LPA', date: '1 day ago', type: 'On-Campus' },
//     { student: 'Vikram Singh', company: 'Infosys', package: '₹8 LPA', date: '2 days ago', type: 'On-Campus' },
//   ];

//   const upcomingDrives = [
//     { company: 'Wipro', date: 'Jan 15, 2025', positions: 25, type: 'Technical' },
//     { company: 'Cognizant', date: 'Jan 18, 2025', positions: 30, type: 'All Roles' },
//     { company: 'Adobe', date: 'Jan 22, 2025', positions: 10, type: 'Software Dev' },
//   ];

//   return (
// <div className="space-y-6 animate-fade-in">
//   {/* Header */}
//   <div className="flex items-center justify-between">
//     <div>
//       <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
//         TPO Dashboard
//       </h1>
//       <p className="text-gray-600 mt-1">Training & Placement Overview for BVEC</p>
//     </div>
//     <div className="flex gap-3">
//       <button 
//         onClick={() => navigate('/drives')}
//         className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
//       >
//         Schedule Drive
//       </button>
//       <button className="px-6 py-2.5 bg-white border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all">
//         Download Report
//       </button>
//     </div>
//   </div>

//   {/* Stats Grid */}
//   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//     {stats.map((stat, index) => {
//       const Icon = stat.icon;
//       return (
//         <div
//           key={stat.label}
//           onClick={() => navigate(stat.link)}
//           className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 cursor-pointer animate-slide-up"
//           style={{ animationDelay: `${index * 0.1}s` }}
//         >
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
//               <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
//               <p className="text-sm text-green-600 font-medium mt-1">{stat.change} from last month</p>
//             </div>
//             <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}>
//               <Icon className="text-white text-2xl" />
//             </div>
//           </div>
//         </div>
//       );
//     })}
//   </div>

//   {/* Main Content Grid */}
//   <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//     {/* Placement Status Card */}
//     <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.2s' }}>
//       <h2 className="text-xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Sora, sans-serif' }}>
//         Class of 2025 Status
//       </h2>

//       {/* Donut Chart */}
//       <div className="relative w-48 h-48 mx-auto mb-6">
//         <svg viewBox="0 0 100 100" className="transform -rotate-90">
//           <circle cx="50" cy="50" r="40" fill="none" stroke="#f1f5f9" strokeWidth="12" />
//           <circle
//             cx="50"
//             cy="50"
//             r="40"
//             fill="none"
//             stroke="#3b82f6"
//             strokeWidth="12"
//             strokeDasharray={`${placementStats.placed * 2.51} 251.2`}
//             strokeDashoffset="0"
//             className="transition-all duration-1000"
//           />
//           <circle
//             cx="50"
//             cy="50"
//             r="40"
//             fill="none"
//             stroke="#f59e0b"
//             strokeWidth="12"
//             strokeDasharray={`${placementStats.inProcess * 2.51} 251.2`}
//             strokeDashoffset={`-${placementStats.placed * 2.51}`}
//             className="transition-all duration-1000"
//           />
//           <circle
//             cx="50"
//             cy="50"
//             r="40"
//             fill="none"
//             stroke="#e2e8f0"
//             strokeWidth="12"
//             strokeDasharray={`${placementStats.open * 2.51} 251.2`}
//             strokeDashoffset={`-${(placementStats.placed + placementStats.inProcess) * 2.51}`}
//             className="transition-all duration-1000"
//           />
//         </svg>

//         <div className="absolute inset-0 flex items-center justify-center">
//           <div className="text-center">
//             <p className="text-3xl font-bold text-gray-900">100%</p>
//             <p className="text-sm text-gray-600">Total</p>
//           </div>
//         </div>
//       </div>

//       {/* Legend */}
//       <div className="space-y-3">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center">
//             <div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
//             <span className="text-sm text-gray-700">Placed</span>
//           </div>
//           <span className="text-sm font-semibold text-gray-900">{placementStats.placed}%</span>
//         </div>
//         <div className="flex items-center justify-between">
//           <div className="flex items-center">
//             <div className="w-3 h-3 rounded-full bg-orange-500 mr-2"></div>
//             <span className="text-sm text-gray-700">In-Process</span>
//           </div>
//           <span className="text-sm font-semibold text-gray-900">{placementStats.inProcess}%</span>
//         </div>
//         <div className="flex items-center justify-between">
//           <div className="flex items-center">
//             <div className="w-3 h-3 rounded-full bg-gray-300 mr-2"></div>
//             <span className="text-sm text-gray-700">Open</span>
//           </div>
//           <span className="text-sm font-semibold text-gray-900">{placementStats.open}%</span>
//         </div>
//       </div>
//     </div>

//     {/* Top Hiring Partners */}
//     <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.3s' }}>
//       <h2 className="text-xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Sora, sans-serif' }}>
//         Top Hiring Partners
//       </h2>

//       <div className="space-y-4">
//         {topCompanies.map((company, index) => (
//           <div
//             key={index}
//             className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
//           >
//             <div className="flex items-center gap-3">
//               <div className={`w-12 h-12 bg-gradient-to-br ${company.color} rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
//                 {company.logo}
//               </div>
//               <div>
//                 <p className="font-semibold text-gray-900">{company.name}</p>
//                 <p className="text-xs text-gray-600">{company.hired} students hired</p>
//               </div>
//             </div>
//             <FaChartLine className="text-green-500" />
//           </div>
//         ))}
//       </div>
//     </div>

//     {/* Monthly Engagement */}
//     <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.4s' }}>
//       <h2 className="text-xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Sora, sans-serif' }}>
//         Monthly Placements
//       </h2>

//       <div className="space-y-4">
//         {monthlyEngagement.map((data, index) => (
//           <div key={data.month} className="space-y-2">
//             <div className="flex justify-between text-sm">
//               <span className="text-gray-700 font-medium">{data.month}</span>
//               <span className="text-gray-900 font-semibold">{data.value}%</span>
//             </div>
//             <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
//               <div
//                 className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-1000 ease-out"
//                 style={{
//                   width: `${data.value}%`,
//                   animationDelay: `${index * 0.1}s`
//                 }}
//               ></div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   </div>

//   {/* Recent Activity & Upcoming Drives */}
//   <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//     {/* Recent Placements */}
//     <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.5s' }}>
//       <div className="flex items-center justify-between mb-6">
//         <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
//           Recent Placements
//         </h2>
//         <button 
//           onClick={() => navigate('/students')}
//           className="text-sm text-blue-600 hover:text-blue-700 font-medium"
//         >
//           View All →
//         </button>
//       </div>

//       <div className="space-y-3">
//         {recentPlacements.map((placement, index) => (
//           <div
//             key={index}
//             className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200 hover:border-green-300 transition-all"
//           >
//             <div className="flex-1">
//               <h3 className="font-semibold text-gray-900">{placement.student}</h3>
//               <p className="text-sm text-gray-600">{placement.company} • {placement.package}</p>
//             </div>
//             <div className="text-right">
//               <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
//                 {placement.type}
//               </span>
//               <p className="text-xs text-gray-500 mt-1">{placement.date}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>

//     {/* Upcoming Drives */}
//     <div className="bg-white rounded-2xl p-6 shadow-lg animate-slide-up" style={{ animationDelay: '0.6s' }}>
//       <div className="flex items-center justify-between mb-6">
//         <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
//           Upcoming Drives
//         </h2>
//         <button 
//           onClick={() => navigate('/drives')}
//           className="text-sm text-blue-600 hover:text-blue-700 font-medium"
//         >
//           View Calendar →
//         </button>
//       </div>

//       <div className="space-y-3">
//         {upcomingDrives.map((drive, index) => (
//           <div
//             key={index}
//             className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200 hover:border-blue-300 transition-all cursor-pointer"
//           >
//             <div className="flex items-start justify-between mb-2">
//               <h3 className="font-semibold text-gray-900">{drive.company}</h3>
//               <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
//                 {drive.positions} positions
//               </span>
//             </div>
//             <div className="flex items-center gap-4 text-sm text-gray-600">
//               <span className="flex items-center gap-1">
//                 <FaCalendarCheck className="text-xs" />
//                 {drive.date}
//               </span>
//               <span>• {drive.type}</span>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   </div>

//   {/* AI Insight Card */}
//   <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-xl animate-slide-up" style={{ animationDelay: '0.7s' }}>
//     <div className="flex items-start">
//       <div className="flex-shrink-0">
//         <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
//           <span className="text-2xl">💡</span>
//         </div>
//       </div>
//       <div className="ml-4 flex-1">
//         <h3 className="text-lg font-bold mb-2">TPO Insights</h3>
//         <p className="text-blue-100 leading-relaxed">
//           <strong>145 students</strong> are ready for final placement rounds based on their assessments. The <strong>Computer Science</strong> department shows a 23% increase in placement readiness compared to last month. Consider scheduling additional technical drives for maximum placement success.
//         </p>
//       </div>
//       <button 
//         onClick={() => navigate('/analytics')}
//         className="ml-4 px-6 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors shadow-lg"
//       >
//         View Analytics
//       </button>
//     </div>
//   </div>
// </div>
//   );
// };



export default Dashboard;
