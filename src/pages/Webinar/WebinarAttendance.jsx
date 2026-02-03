import React, { useState, useEffect } from 'react';
import { Search, Filter, RefreshCw, CheckCircle, XCircle, User, Calendar, Clock, Users, UserCheck, UserX, Link2, Unlink } from 'lucide-react';

const WebinarAttendance = () => {
    const [attendanceData, setAttendanceData] = useState([]);
    const [searchResults, setSearchResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [candidateIds, setCandidateIds] = useState({});
    const [searchTerm, setSearchTerm] = useState('');
    const [matchFilter, setMatchFilter] = useState('all');
    const [showSearchResults, setShowSearchResults] = useState(false);
    const [page, setPage] = useState(1);
    const [searchPage, setSearchPage] = useState(1);
    const [attendanceSearch, setAttendanceSearch] = useState('');
    const limit = 10;

    useEffect(() => {
        fetchAttendanceData();
    }, [matchFilter, page, attendanceSearch]);

    useEffect(() => {
        if (searchTerm.length >= 2) {
            const delaySearch = setTimeout(() => {
                searchRegistrations();
            }, 500);
            return () => clearTimeout(delaySearch);
        } else {
            setShowSearchResults(false);
            setSearchResults([]);
        }
    }, [searchTerm, searchPage]);

    const fetchAttendanceData = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (matchFilter !== 'all') {
                params.append('is_matched', matchFilter === 'matched' ? '1' : '0');
            }
            if (attendanceSearch) {
                params.append('search', attendanceSearch);
            }
            params.append('page', page);
            params.append('limit', limit);

            const response = await fetch(
                `https://campus.internshipstudio.com/api/counsellors/get_attendance.php?${params.toString()}`,
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
                    }
                }
            );

            const data = await response.json();
            if (data.success) {
                setAttendanceData(data.data || []);
            } else {
                setAttendanceData([]);
            }
        } catch (error) {
            console.error('Error fetching attendance:', error);
            setAttendanceData([]);
        } finally {
            setLoading(false);
        }
    };

    const searchRegistrations = async () => {
        if (!searchTerm) return;

        try {
            const params = new URLSearchParams();
            params.append('search', searchTerm);
            params.append('page', searchPage);
            params.append('limit', limit);

            const response = await fetch(
                `https://campus.internshipstudio.com/api/counsellors/search_registrations.php?${params.toString()}`,
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
                    }
                }
            );

            const data = await response.json();
            if (data.success) {
                setSearchResults(data.data || []);
                setShowSearchResults(true);
            }
        } catch (error) {
            console.error('Error searching:', error);
        }
    };

    const handleMatch = async (registrationId, attendanceId) => {
        try {
            const response = await fetch(
                'https://campus.internshipstudio.com/api/counsellors/match_attendance.php',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
                    },
                    body: JSON.stringify({
                        attendance_id: attendanceId,
                        candidate_id: registrationId
                    })
                }
            );

            const data = await response.json();
            if (data.success) {
                fetchAttendanceData();
                setSearchTerm('');
                setShowSearchResults(false);
            } else {
                alert(data.message || 'Failed to match');
            }
        } catch (error) {
            console.error('Error matching:', error);
            alert('Failed to match attendance');
        }
    };

    // const toggleMatch = async (attendanceId, currentStatus) => {
    //     try {
    //         const response = await fetch(
    //             'https://campus.internshipstudio.com/api/counsellors/toggle_match.php',
    //             {
    //                 method: 'POST',
    //                 headers: {
    //                     'Content-Type': 'application/json',
    //                     'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
    //                 },
    //                 body: JSON.stringify({
    //                     attendance_id: attendanceId,
    //                     is_matched: currentStatus === 1 ? 0 : 1
    //                 })
    //             }
    //         );

    //         const data = await response.json();
    //         if (data.success) {
    //             fetchAttendanceData();
    //         }
    //     } catch (error) {
    //         console.error('Error toggling match:', error);
    //     }
    // };

    const toggleMatch = async (attendanceId, currentStatus) => {
        try {
            // If matching (currentStatus is 0), check if candidate_id is provided
            if (currentStatus === 0) {
                const candidateId = candidateIds[attendanceId];
                if (!candidateId || candidateId.trim() === '') {
                    alert('Please enter a Candidate ID to match');
                    return;
                }

                const response = await fetch(
                    'https://campus.internshipstudio.com/api/counsellors/toggle_match.php',
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
                        },
                        body: JSON.stringify({
                            attendance_id: attendanceId,
                            is_matched: 1,
                            candidate_id: parseInt(candidateId)
                        })
                    }
                );

                const data = await response.json();
                if (data.success) {
                    fetchAttendanceData();
                    // Clear the input after successful match
                    setCandidateIds(prev => ({ ...prev, [attendanceId]: '' }));
                } else {
                    alert(data.message || 'Failed to match');
                }
            } else {
                // Unmatching
                const response = await fetch(
                    'https://campus.internshipstudio.com/api/counsellors/toggle_match.php',
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
                        },
                        body: JSON.stringify({
                            attendance_id: attendanceId,
                            is_matched: 0
                        })
                    }
                );

                const data = await response.json();
                if (data.success) {
                    fetchAttendanceData();
                }
            }
        } catch (error) {
            console.error('Error toggling match:', error);
        }
    };
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const formatTime = (timeString) => {
        if (!timeString || timeString === '00:00:00') {
            return '0 seconds';
        }

        const [hours, minutes, seconds] = timeString.split(':').map(Number);
        let result = [];

        if (hours > 0) {
            result.push(`${hours} hour${hours > 1 ? 's' : ''}`);
        }

        if (minutes > 0 && hours === 0) {
            result.push(`${minutes} minute${minutes > 1 ? 's' : ''}`);
        }

        if (seconds > 0 && hours === 0 && minutes === 0) {
            result.push(`${seconds} second${seconds > 1 ? 's' : ''}`);
        }

        return result.join(' ');
    };


    const totalPages = Math.ceil((attendanceData[0]?.total_count || 0) / limit);

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4 sm:p-6">
            <div className="max-w-[1600px] mx-auto">
                {/* Header */}
                <div className="bg-white rounded-2xl shadow-xl p-6 mb-6 border-2 border-indigo-100">
                    <div className="flex flex-col gap-4">
                        <div>
                            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent flex items-center gap-3">
                                <Users className="w-9 h-9 text-indigo-600" />
                                Webinar Attendance Dashboard
                            </h1>
                            <p className="text-sm text-gray-600 mt-2">
                                Match webinar attendees with registered users
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                            {/* Search */}
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-indigo-400" />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => {
                                        setSearchTerm(e.target.value);
                                        setSearchPage(1);
                                    }}
                                    placeholder="Search registrations by name, email, or phone..."
                                    className="w-full pl-10 pr-4 py-3 border-2 border-indigo-200 rounded-xl
                                             focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
                                             outline-none text-sm bg-indigo-50/30"
                                />
                            </div>

                            {/* Filter */}
                            <div className="relative w-full sm:w-56">
                                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-400" />
                                <select
                                    value={matchFilter}
                                    onChange={(e) => {
                                        setMatchFilter(e.target.value);
                                        setPage(1);
                                    }}
                                    className="w-full pl-10 pr-4 py-3 border-2 border-purple-200 rounded-xl
                                             bg-purple-50/30 text-sm font-medium text-gray-700
                                             focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                                             cursor-pointer"
                                >
                                    <option value="all">All Records</option>
                                    <option value="matched">✓ Matched</option>
                                    <option value="not_matched">✗ Not Matched</option>
                                </select>
                            </div>



                            {/* Attendance Search */}
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-400" />
                                <input
                                    type="text"
                                    value={attendanceSearch}
                                    onChange={(e) => {
                                        setAttendanceSearch(e.target.value);
                                        setPage(1);
                                    }}
                                    placeholder="Search attendance by name..."
                                    className="w-full pl-10 pr-4 py-3 border-2 border-purple-200 rounded-xl
                 focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                 outline-none text-sm bg-purple-50/30"
                                />
                            </div>

                            {/* Refresh */}
                            <button
                                onClick={fetchAttendanceData}
                                disabled={loading}
                                className="flex items-center justify-center gap-2 px-5 py-3
                                         bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl
                                         hover:from-indigo-700 hover:to-purple-700 transition-all
                                         disabled:opacity-50 shadow-lg font-medium"
                            >
                                <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                                Refresh
                            </button>
                        </div>
                    </div>
                </div>

                {/* Search Results */}
                {showSearchResults && searchResults.length > 0 && (
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl shadow-xl p-6 mb-6 border-2 border-blue-200">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold text-blue-900 flex items-center gap-2">
                                <Search className="w-6 h-6" />
                                Search Results ({searchResults.length})
                            </h2>
                            <button
                                onClick={() => {
                                    setShowSearchResults(false);
                                    setSearchTerm('');
                                }}
                                className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                            >
                                Close
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-blue-100 border-b-2 border-blue-200">
                                    <tr>
                                        <th className="px-4 py-3 text-left text-xs font-bold text-blue-900 uppercase">ID</th>
                                        <th className="px-4 py-3 text-left text-xs font-bold text-blue-900 uppercase">Name</th>
                                        <th className="px-4 py-3 text-left text-xs font-bold text-blue-900 uppercase">Email</th>
                                        <th className="px-4 py-3 text-left text-xs font-bold text-blue-900 uppercase">Mobile</th>
                                        {/* <th className="px-4 py-3 text-left text-xs font-bold text-blue-900 uppercase">Action</th> */}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-blue-100">
                                    {searchResults.map((reg) => (
                                        <tr key={reg.id} className="hover:bg-blue-50 transition-colors">
                                            <td className="px-4 py-3">
                                                <span className="font-semibold text-blue-900">#{reg.id}</span>
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-2">
                                                    <User className="w-4 h-4 text-blue-500" />
                                                    <span className="font-medium text-gray-900">
                                                        {reg.first_name} {reg.last_name}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-sm text-gray-700">{reg.email}</td>
                                            <td className="px-4 py-3 text-sm text-gray-700">{reg.mobile_number}</td>
                                            {/* <td className="px-4 py-3">
                                                <button
                                                    onClick={() => handleMatch(reg.id, null)}
                                                    className="flex items-center gap-2 px-4 py-2
                                                             bg-gradient-to-r from-green-500 to-emerald-500 text-white
                                                             rounded-lg hover:from-green-600 hover:to-emerald-600
                                                             transition-all shadow-md font-medium text-sm"
                                                >
                                                    <Link2 className="w-4 h-4" />
                                                    Match
                                                </button>
                                            </td> */}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Main Table */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-gray-100">
                    {loading ? (
                        <div className="flex items-center justify-center py-20">
                            <RefreshCw className="w-10 h-10 text-indigo-600 animate-spin" />
                        </div>
                    ) : attendanceData.length === 0 ? (
                        <div className="text-center py-20">
                            <XCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-600 text-lg">No attendance records found</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gradient-to-r from-indigo-100 to-purple-100 border-b-2 border-indigo-200">
                                    <tr>
                                        <th className="px-4 py-4 text-left text-xs font-bold text-indigo-900 uppercase">ID</th>
                                        <th className="px-4 py-4 text-left text-xs font-bold text-indigo-900 uppercase">Candidate ID</th>
                                        <th className="px-4 py-4 text-left text-xs font-bold text-indigo-900 uppercase">Full Name</th>
                                        <th className="px-4 py-4 text-left text-xs font-bold text-indigo-900 uppercase">First Name</th>
                                        <th className="px-4 py-4 text-left text-xs font-bold text-indigo-900 uppercase">First Seen</th>
                                        <th className="px-4 py-4 text-left text-xs font-bold text-indigo-900 uppercase">Webinar Date</th>
                                        <th className="px-4 py-4 text-left text-xs font-bold text-indigo-900 uppercase">Time in Call</th>
                                        <th className="px-4 py-4 text-left text-xs font-bold text-indigo-900 uppercase">Match Status</th>
                                        <th className="px-4 py-4 text-left text-xs font-bold text-indigo-900 uppercase">Created</th>
                                        <th className="px-4 py-4 text-left text-xs font-bold text-indigo-900 uppercase">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {attendanceData.map((record) => (
                                        <tr key={record.id} className="hover:bg-indigo-50/50 transition-colors">
                                            <td className="px-4 py-3">
                                                <span className="font-semibold text-indigo-900">#{record.id}</span>
                                            </td>
                                            <td className="px-4 py-3">
                                                {record.candidate_id ? (
                                                    <span className="font-medium text-purple-700">#{record.candidate_id}</span>
                                                ) : (
                                                    <span className="text-gray-400 text-sm">Not Set</span>
                                                )}
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                                                        <User className="w-4 h-4 text-white" />
                                                    </div>
                                                    <span className="font-medium text-gray-900">{record.full_name || 'N/A'}</span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-sm text-gray-700">{record.first_name || 'N/A'}</td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                                    <Clock className="w-4 h-4 text-gray-400" />
                                                    {formatDate(record.first_seen)}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                                    <Calendar className="w-4 h-4 text-gray-400" />
                                                    {formatDate(record.webinar_date)}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                                                    <Clock className="w-3 h-3" />
                                                    {/* {formatTime(parseInt(record.time_in_call) || 0)} */}
                                                    {formatTime(record.time_in_call)}

                                                </span>
                                            </td>
                                            <td className="px-4 py-3">
                                                {record.is_matched === 1 ? (
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-green-100 text-green-800 border-2 border-green-300">
                                                        <UserCheck className="w-4 h-4" />
                                                        Matched
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-red-100 text-red-800 border-2 border-red-300">
                                                        <UserX className="w-4 h-4" />
                                                        Not Matched
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-4 py-3 text-sm text-gray-600">
                                                {formatDate(record.created_at)}
                                            </td>
                                            {/* <td className="px-4 py-3">
                                                <button
                                                    onClick={() => toggleMatch(record.id, record.is_matched)}
                                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg
                                                              font-medium text-sm transition-all shadow-md
                                                              ${record.is_matched === 1
                                                            ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600'
                                                            : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600'
                                                        }`}
                                                >
                                                    {record.is_matched === 1 ? (
                                                        <>
                                                            <Unlink className="w-4 h-4" />
                                                            Unmatch
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Link2 className="w-4 h-4" />
                                                            Match
                                                        </>
                                                    )}
                                                </button>
                                            </td> */}<td className="px-4 py-3">
                                                {record.is_matched === 0 ? (
                                                    <div className="flex items-center gap-2">
                                                        <input
                                                            type="number"
                                                            placeholder="ID"
                                                            value={candidateIds[record.id] || ''}
                                                            onChange={(e) => setCandidateIds(prev => ({
                                                                ...prev,
                                                                [record.id]: e.target.value
                                                            }))}
                                                            className="w-20 px-2 py-1.5 border-2 border-gray-300 rounded-lg
                         focus:ring-2 focus:ring-green-500 focus:border-green-500
                         outline-none text-sm"
                                                        />
                                                        <button
                                                            onClick={() => toggleMatch(record.id, record.is_matched)}
                                                            className="flex items-center gap-2 px-4 py-2 rounded-lg
                         font-medium text-sm transition-all shadow-md
                         bg-gradient-to-r from-green-500 to-emerald-500 text-white 
                         hover:from-green-600 hover:to-emerald-600"
                                                        >
                                                            <Link2 className="w-4 h-4" />
                                                            Match
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <button
                                                        onClick={() => toggleMatch(record.id, record.is_matched)}
                                                        className="flex items-center gap-2 px-4 py-2 rounded-lg
                     font-medium text-sm transition-all shadow-md
                     bg-gradient-to-r from-red-500 to-orange-500 text-white 
                     hover:from-red-600 hover:to-orange-600"
                                                    >
                                                        <Unlink className="w-4 h-4" />
                                                        Unmatch
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            {/* Pagination */}
                            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 px-6 py-4 border-t-2 border-indigo-100">
                                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                                    <p className="text-sm text-gray-600">
                                        Showing <span className="font-bold text-indigo-600">{(page - 1) * limit + 1}</span> to{' '}
                                        <span className="font-bold text-indigo-600">
                                            {Math.min(page * limit, attendanceData[0]?.total_count || 0)}
                                        </span>{' '}
                                        of <span className="font-bold text-indigo-600">{attendanceData[0]?.total_count || 0}</span> records
                                    </p>

                                    <div className="flex items-center gap-3">
                                        <button
                                            disabled={page === 1}
                                            onClick={() => setPage(p => p - 1)}
                                            className="px-5 py-2 bg-white border-2 border-indigo-200 text-indigo-600 rounded-lg
                                                     hover:bg-indigo-50 disabled:opacity-40 disabled:cursor-not-allowed
                                                     font-medium transition-all shadow-sm"
                                        >
                                            Previous
                                        </button>

                                        <div className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-bold shadow-md">
                                            Page {page} of {totalPages || 1}
                                        </div>

                                        <button
                                            disabled={page === totalPages || totalPages === 0}
                                            onClick={() => setPage(p => p + 1)}
                                            className="px-5 py-2 bg-white border-2 border-indigo-200 text-indigo-600 rounded-lg
                                                     hover:bg-indigo-50 disabled:opacity-40 disabled:cursor-not-allowed
                                                     font-medium transition-all shadow-sm"
                                        >
                                            Next
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Stats Cards */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 shadow-xl text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-green-100">Matched</p>
                                <p className="text-3xl font-bold mt-1">
                                    {attendanceData.filter(r => r.is_matched === 1).length}
                                </p>
                            </div>
                            <UserCheck className="w-12 h-12 text-green-100" />
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-red-500 to-orange-600 rounded-2xl p-6 shadow-xl text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-red-100">Not Matched</p>
                                <p className="text-3xl font-bold mt-1">
                                    {attendanceData.filter(r => r.is_matched === 0).length}
                                </p>
                            </div>
                            <UserX className="w-12 h-12 text-red-100" />
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 shadow-xl text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-indigo-100">Total Records</p>
                                <p className="text-3xl font-bold mt-1">
                                    {attendanceData[0]?.total_count || 0}
                                </p>
                            </div>
                            <Users className="w-12 h-12 text-indigo-100" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WebinarAttendance;