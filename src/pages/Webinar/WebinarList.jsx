import React, { useState, useEffect } from 'react';
import { Plus, Eye, Calendar, Users, CheckCircle, Video, TrendingUp, ChevronLeft, ChevronRight, Search, Filter } from 'lucide-react';

const WebinarList = ({ onViewDetail }) => {
  const [webinars, setWebinars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const itemsPerPage = 10;

  useEffect(() => {
    fetchWebinars();
  }, [currentPage]);

  const showToast = (message, type = 'success') => {
    const existing = document.getElementById('global-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'global-toast';

    toast.className = `
    fixed top-6 left-1/2 -translate-x-1/2
    z-50 px-6 py-3 rounded-lg shadow-lg
    transition-all duration-300
    ${type === 'success' ? 'bg-green-500' : 'bg-red-500'}
    text-white font-medium max-w-md text-center
  `;

    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  };


  // const fetchWebinars = async () => {
  //   try {
  //     setLoading(true);
  //     const response = await fetch(
  //       `https://campus.internshipstudio.com/api/webinars/list.php?page=${currentPage}&limit=${itemsPerPage}`
  //     );
  const fetchWebinars = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://campus.internshipstudio.com/api/webinars/list.php?page=${currentPage}&limit=${itemsPerPage}`,
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
          }
        }
      );
      const data = await response.json();

      if (data.success) {
        setWebinars(data.data);
        setTotalPages(data.total_pages || 1);
      }
    } catch (error) {
      console.error('Error fetching webinars:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddWebinar = () => {
    // alert('Add Webinar functionality to be implemented');
    showToast('Add Webinar functionality is not added yet', 'error');
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredWebinars = webinars.filter(webinar =>
    webinar.webinar_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    webinar.display_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header with Search and Actions */}
      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">All Webinars</h2>
            <p className="text-gray-600 mt-1">Manage and track all your webinars</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search webinars..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none w-64"
              />
            </div>

            {/* Filter Button */}
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-4 h-4" />
              Filter
            </button>

            {/* Add Webinar Button */}
            <button
              onClick={handleAddWebinar}
              className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg hover:from-indigo-700 hover:to-indigo-800 transition-all shadow-lg hover:shadow-xl"
            >
              <Plus className="w-5 h-5" />
              Add Webinar
            </button>
          </div>
        </div>
      </div>

      {/* Stats Overview Cards */}
      {/* <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6"> */}
      {/* Stats Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-3 border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-600 text-sm font-medium">Total Webinars</p>
              <p className="text-2xl font-bold text-blue-900 mt-1">{webinars.length}</p>
            </div>
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-3 border border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-600 text-sm font-medium">Total Leads</p>
              <p className="text-2xl font-bold text-purple-900 mt-1">
                {webinars.reduce((sum, w) => sum + w.total_leads, 0)}
              </p>
            </div>
            <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>


        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg p-3 border border-indigo-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-indigo-600 text-sm font-medium">Total Confirmed</p>
              <p className="text-2xl font-bold text-indigo-900 mt-1">
                {webinars.reduce((sum, w) => sum + w.total_confirmed, 0)}
              </p>
            </div>
            <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>


        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg p-3 border border-emerald-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-600 text-sm font-medium">Total Attended</p>
              <p className="text-2xl font-bold text-emerald-900 mt-1">
                {webinars.reduce((sum, w) => sum + w.total_attended, 0)}
              </p>
            </div>
            <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
              <Video className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg p-3 border border-pink-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-pink-600 text-sm font-medium">Conversions</p>
              <p className="text-2xl font-bold text-pink-900 mt-1">
                {webinars.reduce((sum, w) => sum + w.total_conversions, 0)}
              </p>
            </div>
            <div className="w-10 h-10 bg-pink-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-indigo-600 to-indigo-700">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                  Webinar
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                  Webinar Date & Time
                </th>
                {/* <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider">
                  Name
                </th> */}
                <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider">
                  Total Leads
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider">
                  Confirmed
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider">
                  Attended
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider">
                  Conversions
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredWebinars.length === 0 ? (
                <tr>
                  <td colSpan="8" className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <Calendar className="w-16 h-16 text-gray-300 mb-4" />
                      <p className="text-gray-500 text-lg font-medium">No webinars found</p>
                      <p className="text-gray-400 text-sm mt-1">Try adjusting your search or add a new webinar</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredWebinars.map((webinar, index) => (
                  <tr
                    key={index}
                    className="hover:bg-indigo-50/50 transition-colors cursor-pointer"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md text-lg">
                          {webinar.webinar_number}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{webinar.webinar_name}</div>
                          <div className="text-xs text-gray-500 mt-0.5">ID: {webinar.webinar_number}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-start gap-2">
                        <Calendar className="w-4 h-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <div className="text-sm text-gray-900 font-medium">
                            {formatDate(webinar.webinar_date)}
                          </div>
                        </div>
                      </div>
                    </td>
                    {/* <td className="px-6 py-4">
                      <span className="text-sm text-gray-700 font-medium">{webinar.display_name}</span>
                    </td> */}
                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full font-semibold text-sm">
                        <Users className="w-4 h-4" />
                        {webinar.total_leads}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-purple-50 text-purple-700 rounded-full font-semibold text-sm">
                        <CheckCircle className="w-4 h-4" />
                        {webinar.total_confirmed}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full font-semibold text-sm">
                        <Video className="w-4 h-4" />
                        {webinar.total_attended}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-pink-50 text-pink-700 rounded-full font-semibold text-sm">
                        <TrendingUp className="w-4 h-4" />
                        {webinar.total_conversions}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => onViewDetail(webinar.webinar_date)}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg hover:from-indigo-700 hover:to-indigo-800 transition-all shadow-md hover:shadow-lg text-sm font-medium"
                      >
                        <Eye className="w-4 h-4" />
                        View All Leads
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="bg-gray-50 px-6 py-4 flex items-center justify-between border-t border-gray-200">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-700">
                Showing page <span className="font-semibold">{currentPage}</span> of{' '}
                <span className="font-semibold">{totalPages}</span>
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm font-medium"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              {/* Page Numbers */}
              <div className="flex gap-1">
                {[...Array(Math.min(5, totalPages))].map((_, i) => {
                  const pageNum = i + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-10 h-10 rounded-lg font-medium text-sm transition-all ${currentPage === pageNum
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                        }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm font-medium"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WebinarList;