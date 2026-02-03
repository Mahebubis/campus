import React, { useState, useEffect, useRef } from 'react';

import { Search, Filter, RefreshCw, CheckCircle, Clock, XCircle, User, Mail, Phone, Award } from 'lucide-react';

const QandA = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [selectedQuestion, setSelectedQuestion] = useState(null);
    const [webinars, setWebinars] = useState([]);
    const [selectedWebinar, setSelectedWebinar] = useState('all');


    const [searchTerm, setSearchTerm] = useState('');
    const [meta, setMeta] = useState({ total: 0, count: 0 });

    const [page, setPage] = useState(1);
    const limit = 5;


    const statusConfig = {
        pending: {
            color: 'bg-yellow-100 text-yellow-800 border-yellow-300',
            icon: Clock,
            label: 'Pending'
        },
        contacted: {
            color: 'bg-blue-100 text-blue-800 border-blue-300',
            icon: Phone,
            label: 'Contacted'
        },
        in_progress: {
            color: 'bg-purple-100 text-purple-800 border-purple-300',
            icon: RefreshCw,
            label: 'In Progress'
        },
        completed: {
            color: 'bg-green-100 text-green-800 border-green-300',
            icon: CheckCircle,
            label: 'Completed'
        },
        cancelled: {
            color: 'bg-red-100 text-red-800 border-red-300',
            icon: XCircle,
            label: 'Cancelled'
        }
    };

    useEffect(() => {
        setPage(1);
    }, [filter]);

    useEffect(() => {
        fetchRequests();
    }, [filter, page]);

    useEffect(() => {
        setPage(1);
    }, [searchTerm, filter]);

    useEffect(() => {
        setPage(1);
        fetchRequests();
    }, [selectedWebinar]);


    const TruncatedText = ({ text, onReadMore }) => {
        const textRef = useRef(null);
        const [isOverflowing, setIsOverflowing] = useState(false);

        useEffect(() => {
            const el = textRef.current;
            if (el) {
                setIsOverflowing(el.scrollHeight > el.clientHeight);
            }
        }, [text]);

        return (
            <div className="text-sm text-gray-700">
                <p
                    ref={textRef}
                    className="line-clamp-3"
                >
                    {text}
                </p>

                {isOverflowing && (
                    <button
                        onClick={onReadMore}
                        className="mt-1 text-xs font-semibold text-blue-600 hover:underline"
                    >
                        Read more
                    </button>
                )}
            </div>
        );
    };


    const fetchRequests = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (filter !== 'all') {
                params.append('status', filter);
            }

            if (selectedWebinar !== 'all') {
                params.append('webinar', selectedWebinar);
            }



            const response = await fetch(
                `https://campus.internshipstudio.com/api/counsellors/get_requests.php?${params.toString()}`,
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
                    }
                }
            );

            const data = await response.json();
            console.log('API RESPONSE:', data); // 👈 debug

            if (data.success) {
                setRequests(data.data.requests || []);
                setWebinars(data.data.webinars || []);
                setMeta({ total: data.data.requests?.length || 0 });


            } else {
                setRequests([]);
                setMeta({ total: 0, count: 0 });
            }
        } catch (error) {
            console.error('Error fetching requests:', error);
            setRequests([]);
            setMeta({ total: 0, count: 0 });
        } finally {
            setLoading(false);
        }
    };


    // const filteredRequests = requests?.filter(req => {
    //     if (!searchTerm) return true;
    //     const search = searchTerm.toLowerCase();
    //     return (
    //         req.name.toLowerCase().includes(search) ||
    //         req.email.toLowerCase().includes(search) ||
    //         req.phone.includes(search) ||
    //         req.certification.toLowerCase().includes(search)
    //     );
    // });

    const filteredRequests = Array.isArray(requests)
        ? requests.filter(req => {
            if (!searchTerm) return true;
            const search = searchTerm.toLowerCase();
            return (
                req.name.toLowerCase().includes(search) ||
                req.email.toLowerCase().includes(search) ||
                req.phone.includes(search) ||
                req.certification.toLowerCase().includes(search)
            );
        })
        : [];



    const totalItems = filteredRequests.length;
    const totalPages = Math.ceil(totalItems / limit);

    const paginatedRequests = filteredRequests.slice(
        (page - 1) * limit,
        page * limit
    );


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

    const StatusBadge = ({ status }) => {
        const config = statusConfig[status] || statusConfig.pending;
        const Icon = config.icon;

        return (
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${config.color}`}>
                <Icon className="w-3.5 h-3.5" />
                {config.label}
            </span>
        );
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 p-4 sm:p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                {/* <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-100">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 flex items-center gap-2">
                                <Award className="w-8 h-8 text-blue-600" />
                                Feedback After Webinar
                            </h1>
                            <p className="text-sm text-gray-600 mt-1">
                                Total: {totalItems} feedback | Page {page} of {totalPages}

                            </p>
                        </div>


                        <div className="relative">
                            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search by name, email, phone, or certification..."
                                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                            />
                        </div>
                        <button
                            onClick={fetchRequests}
                            disabled={loading}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                        >
                            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                            Refresh
                        </button>


                    </div>


                </div> */}

                <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-100">
                    {/* Top Row: Title */}
                    <div className="mb-4">
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 flex items-center gap-2">
                            <Award className="w-8 h-8 text-blue-600" />
                            Feedback After Webinar
                        </h1>
                        <p className="text-sm text-gray-600 mt-1">
                            Total: {totalItems} feedback | Page {page} of {totalPages}
                        </p>
                    </div>

                    {/* Bottom Row: Search + Refresh */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        {/* Search */}
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search by name, email, phone, or certification..."
                                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg
                           focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                           outline-none text-sm"
                            />
                        </div>




                        <div className="relative w-full sm:w-96">
                            <select
                                value={selectedWebinar}
                                onChange={(e) => setSelectedWebinar(e.target.value)}
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg
                   bg-white text-sm font-medium text-gray-700
                   focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="all">All Webinars</option>

                                {webinars.map(w => (
                                    <option key={w.webinar_number} value={w.webinar_number}>
                                        {w.webinar_title} (
                                        {new Date(w.webinar_date).toLocaleDateString('en-IN', {
                                            day: '2-digit',
                                            month: 'short',
                                            year: 'numeric'
                                        })}
                                        )
                                    </option>
                                ))}
                            </select>
                        </div>


                        {/* Refresh Button */}
                        <button
                            onClick={fetchRequests}
                            disabled={loading}
                            className="flex items-center justify-center gap-2 px-5 py-2.5
                       bg-blue-600 text-white rounded-lg
                       hover:bg-blue-700 transition-colors
                       disabled:opacity-50"
                        >
                            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                            Refresh
                        </button>
                    </div>
                </div>


                {/* Table */}
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                    {loading ? (
                        <div className="flex items-center justify-center py-20">
                            <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
                        </div>
                    ) : filteredRequests.length === 0 ? (
                        <div className="text-center py-20">
                            <XCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-600 text-lg">No requests found</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50 border-b border-gray-200">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                            ID
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                            Name
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                            Contact
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                            Certification
                                        </th>
                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                            Questions
                                        </th>


                                        <th className="px-8 py-4 text-left text-xs font-semibold text-gray-700 uppercase w-64">
                                            Assigned By / Date
                                        </th>

                                        <th className="px-8 py-4 text-left text-xs font-semibold text-gray-700 uppercase w-64">
                                            Assigned To / Date
                                        </th>


                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                                            Resume
                                        </th>



                                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                            Date
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {paginatedRequests.map((request) => (

                                        <tr key={request.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-2 whitespace-nowrap">
                                                <span className="text-sm font-medium text-gray-900">
                                                    #{request.id}
                                                </span>
                                            </td>
                                            <td className="px-6 py-2">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                                        <User className="w-4 h-4 text-blue-600" />
                                                    </div>
                                                    <span className="text-sm font-medium text-gray-900">
                                                        {request.name}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-2">
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                                        <Mail className="w-3.5 h-3.5 text-gray-400" />
                                                        {request.email}
                                                    </div>
                                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                                        <Phone className="w-3.5 h-3.5 text-gray-400" />
                                                        {request.phone}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-2">
                                                <span className="text-sm text-gray-900 font-medium">
                                                    {request.certification}
                                                </span>
                                            </td>
                                            {/* <td className="px-6 py-2 max-w-md">
                                                <p className="text-sm text-gray-700 line-clamp-3">
                                                    {request.questions || '—'}
                                                </p>
                                            </td> */}
                                            <td className="px-6 py-2 max-w-md">
                                                {request.questions ? (
                                                    <TruncatedText
                                                        text={request.questions}
                                                        onReadMore={() => setSelectedQuestion(request.questions)}
                                                    />
                                                ) : (
                                                    <span className="text-sm text-gray-400">—</span>
                                                )}
                                            </td>



                                            <td className="px-8 py-2 whitespace-normal">
                                                {request.assigned_by ? (
                                                    <div className="flex flex-col gap-1">
                                                        <span className="text-sm font-semibold text-indigo-600">
                                                            {request.assigned_by.name}
                                                        </span>
                                                        <span className="text-xs text-gray-500">
                                                            {formatDate(request.assigned_by.date)}
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <span className="text-xs text-gray-400">—</span>
                                                )}
                                            </td>


                                            <td className="px-8 py-2 whitespace-normal">
                                                {request.assigned_to ? (
                                                    <div className="flex flex-col gap-1">
                                                        <span className="text-sm font-semibold text-emerald-600">
                                                            {request.assigned_to.name}
                                                        </span>
                                                        <span className="text-xs text-gray-500">
                                                            {formatDate(request.assigned_to.date)}
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <span className="text-xs text-gray-400">—</span>
                                                )}
                                            </td>


                                            <td className="px-6 py-2 whitespace-nowrap">
                                                {request.resume_url ? (
                                                    <a
                                                        href={request.resume_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-100 px-3 py-1.5 rounded hover:bg-green-200"
                                                    >
                                                        View Resume
                                                    </a>
                                                ) : (
                                                    <span className="text-xs text-gray-400">—</span>
                                                )}
                                            </td>



                                            {/* <td className="px-6 py-4 whitespace-nowrap">
                                                {request.is_existing_student ? (
                                                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                                                        <CheckCircle className="w-3 h-3" />
                                                        Existing
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-800">
                                                        New
                                                    </span>
                                                )}
                                            </td> */}
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="text-sm text-gray-600">
                                                    {formatDate(request.created_at)}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            <div className="flex justify-center items-center gap-4 mt-6">
                                <button
                                    disabled={page === 1}
                                    onClick={() => setPage(p => p - 1)}
                                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                                >
                                    Previous
                                </button>

                                <span className="font-semibold">
                                    Page {page} of {totalPages}
                                </span>

                                <button
                                    disabled={page === totalPages || totalPages === 0}
                                    onClick={() => setPage(p => p + 1)}
                                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                                >
                                    Next
                                </button>
                            </div>
                            <p className="text-center text-sm text-gray-500 mt-2">
                                Showing {(page - 1) * limit + 1}
                                –
                                {Math.min(page * limit, totalItems)}
                                {' '}of {totalItems}
                            </p>


                        </div>





                    )}
                </div>

                {/* Stats Footer */}
                {/* <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-4">
                    {Object.entries(statusConfig).map(([status, config]) => {
                        const count = requests.filter(r => r.status === status).length;
                        const Icon = config.icon;

                        return (
                            <div key={status} className="bg-white rounded-xl p-4 shadow border border-gray-100">
                                <div className="flex items-center gap-2 mb-2">
                                    <Icon className={`w-5 h-5 ${config.color.split(' ')[1]}`} />
                                    <span className="text-xs font-semibold text-gray-600 uppercase">
                                        {config.label}
                                    </span>
                                </div>
                                <p className="text-2xl font-bold text-gray-900">{count}</p>
                            </div>
                        );
                    })}
                </div> */}
            </div>
            {selectedQuestion && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="bg-white max-w-lg w-full mx-4 rounded-xl shadow-lg p-6 relative">
                        <h3 className="text-lg font-semibold text-gray-800 mb-3">
                            Question
                        </h3>

                        <p className="text-sm text-gray-700 whitespace-pre-wrap">
                            {selectedQuestion}
                        </p>

                        <div className="mt-6 text-right">
                            <button
                                onClick={() => setSelectedQuestion(null)}
                                className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default QandA;