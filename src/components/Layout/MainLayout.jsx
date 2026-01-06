import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FaGraduationCap,
  FaChartLine,
  FaBuilding,
  FaCalendarAlt,
  FaCog,
  FaHome,
  FaBell,
  FaSearch,
  FaUser,
  FaBars,
  FaTimes,
  FaSignOutAlt,
  FaUsers
} from 'react-icons/fa';

const MainLayout = ({ children, onLogout }) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationCount] = useState(5);

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: FaHome },
    { name: 'All Students', href: '/students', icon: FaUsers },
    { name: 'Analytics', href: '/analytics', icon: FaChartLine },
    { name: 'Companies', href: '/companies', icon: FaBuilding },
    { name: 'Drive Management', href: '/drives', icon: FaCalendarAlt },
    { name: 'Settings', href: '/settings', icon: FaCog },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar for Desktop */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col bg-gradient-to-b from-gray-900 to-gray-800 shadow-2xl">
        <div className="flex flex-col flex-grow pt-5 overflow-y-auto">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0 px-6 mb-8">
            <div className="flex items-center">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2.5 rounded-xl">
                <FaGraduationCap className="text-white text-2xl" />
              </div>
              <div className="ml-3">
                <h1 className="text-white text-xl font-bold" style={{ fontFamily: 'Sora, sans-serif' }}>
                  BVEC TPO
                </h1>
                <p className="text-gray-400 text-xs">Training & Placement</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 space-y-1">
            {navigation.map((item, index) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`group flex items-center px-3 py-3 text-sm font-medium rounded-xl transition-all transform ${
                    isActive(item.href)
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white hover:scale-105'
                  }`}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <Icon className={`mr-3 flex-shrink-0 h-5 w-5 ${isActive(item.href) ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                  {item.name}
                  {isActive(item.href) && (
                    <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* User Profile */}
          <div className="flex-shrink-0 p-4 border-t border-gray-700">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold">
                  TP
                </div>
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm font-medium text-white">TPO Admin</p>
                <p className="text-xs text-gray-400">Placement Officer</p>
              </div>
              <button
                onClick={onLogout}
                className="ml-2 p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
                title="Logout"
              >
                <FaSignOutAlt className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <div className={`lg:hidden fixed inset-0 z-50 ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity" onClick={() => setSidebarOpen(false)}></div>
        
        <aside className="fixed inset-y-0 left-0 max-w-xs w-full bg-gradient-to-b from-gray-900 to-gray-800 shadow-2xl">
          <div className="flex flex-col h-full">
            {/* Mobile Header */}
            <div className="flex items-center justify-between px-6 pt-5 pb-4">
              <div className="flex items-center">
                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2.5 rounded-xl">
                  <FaGraduationCap className="text-white text-2xl" />
                </div>
                <div className="ml-3">
                  <h1 className="text-white text-xl font-bold" style={{ fontFamily: 'Sora, sans-serif' }}>
                    BVEC TPO
                  </h1>
                </div>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <FaTimes className="h-6 w-6" />
              </button>
            </div>

            {/* Mobile Navigation */}
            <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`group flex items-center px-3 py-3 text-sm font-medium rounded-xl transition-all ${
                      isActive(item.href)
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    }`}
                  >
                    <Icon className={`mr-3 flex-shrink-0 h-5 w-5 ${isActive(item.href) ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile User Profile */}
            <div className="flex-shrink-0 p-4 border-t border-gray-700">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold">
                  TP
                </div>
                <div className="ml-3 flex-1">
                  <p className="text-sm font-medium text-white">TPO Admin</p>
                  <p className="text-xs text-gray-400">Placement Officer</p>
                </div>
                <button
                  onClick={onLogout}
                  className="ml-2 p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <FaSignOutAlt className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Main Content */}
      <div className="lg:pl-64 flex flex-col flex-1">
        {/* Top Header */}
        <header className="sticky top-0 z-40 flex h-16 flex-shrink-0 bg-white shadow-sm">
          <button
            type="button"
            className="px-4 text-gray-500 focus:outline-none lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <FaBars className="h-6 w-6" />
          </button>

          <div className="flex flex-1 items-center justify-between px-4 sm:px-6 lg:px-8">
            {/* Search */}
            <div className="flex-1 flex">
              <div className="w-full max-w-lg">
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <FaSearch className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="search"
                    className="block w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-3 text-sm placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="Search students, companies..."
                  />
                </div>
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-4">
              {/* Notifications */}
              <button className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all">
                <FaBell className="h-5 w-5" />
                {notificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white font-bold">
                    {notificationCount}
                  </span>
                )}
              </button>

              {/* Profile (Desktop) */}
              <div className="hidden lg:flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-semibold">
                  TP
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1">
          <div className="py-6 px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
