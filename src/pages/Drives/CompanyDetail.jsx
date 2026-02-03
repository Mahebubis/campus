import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
    FaArrowLeft, FaBuilding, FaUsers, FaCalendar, FaMapMarkerAlt,
    FaEdit, FaTrash, FaEnvelope, FaPhone, FaSearch, FaFilter,
    FaDownload, FaCheckCircle, FaTimesCircle, FaClock, FaChevronLeft, FaChevronRight,
    FaExclamationTriangle
} from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';
import apiService from '../../services/api';

const CompanyDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const [company, setCompany] = useState(location.state?.company || null);
    const [applicants, setApplicants] = useState([]);
    const [filteredApplicants, setFilteredApplicants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    // Fetch company and applicants
    useEffect(() => {
        fetchCompanyDetails();
        fetchApplicants();
    }, [id]);

    // Apply filters and search
    useEffect(() => {
        applyFilters();
    }, [applicants, searchTerm, filterStatus]);

    // const fetchCompanyDetails = async () => {
    //     if (!company) {
    //         try {
    //             const response = await apiService.getCompany(id);
    //             if (response.success) {
    //                 setCompany(response.data);
    //             }
    //         } catch (error) {
    //             toast.error('Failed to fetch company details');
    //             console.error(error);
    //         }
    //     }
    // };


    const fetchCompanyDetails = async () => {
        if (!company) {  // Only fetch if not passed via props
            try {
                const response = await apiService.getCompany(id);
                if (response.success) {
                    setCompany(response.data);
                    console.log('response.data: ',response.data);
                }
            } catch (error) {
                toast.error('Failed to fetch company details');
                console.error(error);
            }
        }
    };

    const fetchApplicants = async () => {
        try {
            setLoading(true);
            const response = await apiService.getCompanyApplicants(id);

            if (response.success) {
                setApplicants(response.data.applicants || []);
            }
        } catch (error) {
            toast.error('Failed to fetch applicants');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const applyFilters = () => {
        let result = [...applicants];

        // Search filter
        if (searchTerm) {
            result = result.filter(app =>
                app.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                app.rollNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                app.email.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Status filter
        if (filterStatus !== 'all') {
            result = result.filter(app => app.status === filterStatus);
        }

        setFilteredApplicants(result);
        setCurrentPage(1); // Reset to first page on filter change
    };

    const handleDeleteCompany = async () => {
        const loadingToast = toast.loading('Deleting company...');

        try {
            const response = await apiService.deleteCompany(id);

            if (response.success) {
                toast.success(response.message, { id: loadingToast });
                setShowDeleteModal(false);
                navigate('/companies');
            } else {
                toast.error(response.message, { id: loadingToast });
            }
        } catch (error) {
            toast.error(error.message || 'Delete failed', { id: loadingToast });
        }
    };

    const handleUpdateApplicantStatus = async (applicantId, newStatus) => {
        const loadingToast = toast.loading('Updating status...');

        try {
            const response = await apiService.updateApplicantStatus(applicantId, { status: newStatus });

            if (response.success) {
                toast.success('Status updated successfully', { id: loadingToast });
                fetchApplicants();
            } else {
                toast.error(response.message, { id: loadingToast });
            }
        } catch (error) {
            toast.error('Failed to update status', { id: loadingToast });
        }
    };

    const handleExportApplicants = () => {
        toast.loading('Generating report...');

        setTimeout(() => {
            // Create CSV content
            const headers = ['Roll No', 'Student Name', 'Email', 'Phone', 'Department', 'CGPA', 'Status', 'Applied Date'];
            const csvContent = [
                headers.join(','),
                ...filteredApplicants.map(app => [
                    app.rollNo,
                    app.studentName,
                    app.email,
                    app.phone || 'N/A',
                    app.department,
                    app.cgpa || 'N/A',
                    app.status,
                    app.appliedDate
                ].join(','))
            ].join('\n');

            // Create download link
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', `${company.company}_applicants_${new Date().toISOString().split('T')[0]}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            toast.dismiss();
            toast.success('Report exported successfully!');
        }, 1000);
    };

    // Pagination
    const indexOfLastApplicant = currentPage * rowsPerPage;
    const indexOfFirstApplicant = indexOfLastApplicant - rowsPerPage;
    const currentApplicants = filteredApplicants.slice(indexOfFirstApplicant, indexOfLastApplicant);
    const totalPages = Math.ceil(filteredApplicants.length / rowsPerPage);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Shortlisted': return 'bg-green-100 text-green-800';
            case 'Applied': return 'bg-blue-100 text-blue-800';
            case 'Rejected': return 'bg-red-100 text-red-800';
            case 'In Process': return 'bg-yellow-100 text-yellow-800';
            case 'Selected': return 'bg-purple-100 text-purple-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    if (loading && applicants.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading company details...</p>
                </div>
            </div>
        );
    }

    if (!company) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-gray-600">Company not found</p>
                    <button
                        onClick={() => navigate('/companies')}
                        className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                        Back to Companies
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fade-in">
            <Toaster position="top-right" />

            {/* Header */}
            <div className="flex items-center justify-between">
                <button
                    onClick={() => navigate('/companies')}
                    className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-all"
                >
                    <FaArrowLeft />
                    Back to Companies
                </button>

                <div className="flex gap-3">
                    <button
                        onClick={handleExportApplicants}
                        className="px-6 py-2.5 bg-white border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all flex items-center gap-2"
                    >
                        <FaDownload />
                        Export List
                    </button>
                    <button
                        onClick={() => navigate(`/companies/${id}/edit`)}
                        className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-all flex items-center gap-2"
                    >
                        <FaEdit />
                        Edit Company
                    </button>
                    <button
                        onClick={() => setShowDeleteModal(true)}
                        className="px-6 py-2.5 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-all flex items-center gap-2"
                    >
                        <FaTrash />
                        Delete
                    </button>
                </div>
            </div>

            {/* Company Header Card */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 shadow-xl text-white">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-6">
                        <div className="w-24 h-24 bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg">
                            {company.logo && (company.logo.startsWith('http') || company.logo.startsWith('https')) ? (
                                <img
                                    src={company.logo}
                                    alt={`${company.company} logo`}
                                    className="w-full h-full object-contain p-2"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.parentElement.innerHTML = `<div class="w-full h-full flex items-center justify-center text-white font-bold text-3xl">${company.company.substring(0, 2).toUpperCase()}</div>`;
                                    }}
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-white font-bold text-3xl">
                                    {company.logo || company.company.substring(0, 2).toUpperCase()}
                                </div>
                            )}
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Sora, sans-serif' }}>
                                {company.company}
                            </h1>
                            <p className="text-xl text-blue-100 mb-3">{company.role}</p>
                            <div className="flex items-center gap-4 text-sm">
                                <span className="flex items-center gap-2 bg-white bg-opacity-20 px-3 py-1 rounded-lg">
                                    <FaMapMarkerAlt />
                                    {company.department}
                                </span>
                                <span className="flex items-center gap-2 bg-white bg-opacity-20 px-3 py-1 rounded-lg">
                                    <FaBuilding />
                                    {company.status}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="text-right">
                        <p className="text-blue-100 text-sm mb-1">Package Range</p>
                        <p className="text-3xl font-bold">{company.packageRange}</p>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 font-medium">Total Applicants</p>
                            <p className="text-3xl font-bold text-gray-900 mt-2">{applicants.length}</p>
                        </div>
                        <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                            <FaUsers className="text-white text-2xl" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 font-medium">Shortlisted</p>
                            <p className="text-3xl font-bold text-green-600 mt-2">
                                {applicants.filter(a => a.status === 'Shortlisted').length}
                            </p>
                        </div>
                        <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                            <FaCheckCircle className="text-white text-2xl" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 font-medium">In Process</p>
                            <p className="text-3xl font-bold text-yellow-600 mt-2">
                                {applicants.filter(a => a.status === 'In Process').length}
                            </p>
                        </div>
                        <div className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center shadow-lg">
                            <FaClock className="text-white text-2xl" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600 font-medium">Selected</p>
                            <p className="text-3xl font-bold text-purple-600 mt-2">
                                {applicants.filter(a => a.status === 'Selected').length}
                            </p>
                        </div>
                        <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                            <FaCalendar className="text-white text-2xl" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters and Search */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Search */}
                    <div className="md:col-span-2">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <FaSearch className="text-gray-400" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search by name, roll number, or email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                            />
                        </div>
                    </div>

                    {/* Status Filter */}
                    <div>
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                        >
                            <option value="all">All Status</option>
                            <option value="Applied">Applied</option>
                            <option value="Shortlisted">Shortlisted</option>
                            <option value="In Process">In Process</option>
                            <option value="Selected">Selected</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                    </div>
                </div>

                {/* Results count and rows per page */}
                <div className="flex items-center justify-between mt-4">
                    <p className="text-sm text-gray-600">
                        Showing {indexOfFirstApplicant + 1}-{Math.min(indexOfLastApplicant, filteredApplicants.length)} of {filteredApplicants.length} applicants
                    </p>
                    <div className="flex items-center gap-2">
                        <label className="text-sm text-gray-600">Rows per page:</label>
                        <select
                            value={rowsPerPage}
                            onChange={(e) => {
                                setRowsPerPage(Number(e.target.value));
                                setCurrentPage(1);
                            }}
                            className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        >
                            <option value={5}>5</option>
                            <option value={10}>10</option>
                            <option value={25}>25</option>
                            <option value={50}>50</option>
                            <option value={100}>100</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Applicants Table */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                    <h2 className="text-lg font-bold text-gray-900" style={{ fontFamily: 'Sora, sans-serif' }}>
                        Applicant Details
                    </h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Roll No</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Student</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Department</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">CGPA</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Applied Date</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {currentApplicants.length > 0 ? (
                                currentApplicants.map((applicant, index) => (
                                    <tr
                                        key={applicant.id}
                                        className="hover:bg-blue-50 transition-colors"
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-sm font-medium text-gray-900">{applicant.rollNo}</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                                                    {applicant.studentName.split(' ').map(n => n[0]).join('').toUpperCase()}
                                                </div>
                                                <div className="ml-3">
                                                    <p className="text-sm font-medium text-gray-900">{applicant.studentName}</p>
                                                    <p className="text-xs text-gray-500">{applicant.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-sm text-gray-900">{applicant.department}</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-sm font-semibold text-gray-900">{applicant.cgpa || 'N/A'}</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <select
                                                value={applicant.status}
                                                onChange={(e) => handleUpdateApplicantStatus(applicant.id, e.target.value)}
                                                className={`text-xs font-semibold rounded-full px-3 py-1.5 border-0 cursor-pointer ${getStatusColor(applicant.status)}`}
                                            >
                                                <option value="Applied">Applied</option>
                                                <option value="Shortlisted">Shortlisted</option>
                                                <option value="In Process">In Process</option>
                                                <option value="Selected">Selected</option>
                                                <option value="Rejected">Rejected</option>
                                            </select>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-sm text-gray-600">{applicant.appliedDate}</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => window.location.href = `mailto:${applicant.email}`}
                                                    className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-all"
                                                    title="Send Email"
                                                >
                                                    <FaEnvelope />
                                                </button>
                                                <button
                                                    onClick={() => window.location.href = `tel:${applicant.phone}`}
                                                    className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-all"
                                                    title="Call"
                                                >
                                                    <FaPhone />
                                                </button>
                                                <button
                                                    onClick={() => navigate(`/students/${applicant.studentId}`)}
                                                    className="p-2 text-purple-600 hover:bg-purple-100 rounded-lg transition-all"
                                                    title="View Profile"
                                                >
                                                    <FaUsers />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="px-6 py-12 text-center">
                                        <p className="text-gray-500">No applicants found matching your filters</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {filteredApplicants.length > 0 && (
                    <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                        <div className="flex items-center justify-between">
                            <div className="text-sm text-gray-700">
                                Page <span className="font-semibold">{currentPage}</span> of <span className="font-semibold">{totalPages}</span>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setCurrentPage(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
                                >
                                    <FaChevronLeft /> Previous
                                </button>

                                {/* Page Numbers */}
                                <div className="hidden md:flex gap-2">
                                    {[...Array(Math.min(5, totalPages))].map((_, i) => {
                                        let pageNum;
                                        if (totalPages <= 5) {
                                            pageNum = i + 1;
                                        } else if (currentPage <= 3) {
                                            pageNum = i + 1;
                                        } else if (currentPage >= totalPages - 2) {
                                            pageNum = totalPages - 4 + i;
                                        } else {
                                            pageNum = currentPage - 2 + i;
                                        }

                                        return (
                                            <button
                                                key={i}
                                                onClick={() => setCurrentPage(pageNum)}
                                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${currentPage === pageNum
                                                    ? 'bg-blue-600 text-white'
                                                    : 'border border-gray-300 text-gray-700 hover:bg-gray-100'
                                                    }`}
                                            >
                                                {pageNum}
                                            </button>
                                        );
                                    })}
                                </div>

                                <button
                                    onClick={() => setCurrentPage(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
                                >
                                    Next <FaChevronRight />
                                </button>
                            </div>
                        </div>
                    </div>
                )}




                {showDeleteModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
                        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-scale-in">
                            {/* Modal Header */}
                            <div className="px-6 py-5 border-b border-gray-200">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                                        <FaExclamationTriangle className="text-2xl text-red-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900">Delete Company</h3>
                                        <p className="text-sm text-gray-500">This action cannot be undone</p>
                                    </div>
                                </div>
                            </div>

                            {/* Modal Body */}
                            <div className="p-6">
                                <div className="mb-6">
                                    <p className="text-gray-700 text-base mb-3">
                                        Are you sure you want to delete <span className="font-semibold text-gray-900">{company?.company || company?.company_name || 'this company'}</span>?
                                    </p>
                                    <p className="text-sm text-gray-600">
                                        All associated data including applicants and drive information will be permanently removed from the system.
                                    </p>
                                </div>

                                {/* Company Info Card */}
                                <div className="bg-gray-50 rounded-lg p-4 mb-6 border border-gray-200">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                                            {company?.logo && (company.logo.startsWith('http') || company.logo.startsWith('https')) ? (
                                                <img
                                                    src={company.logo}
                                                    alt={company.company || company.company_name}
                                                    className="w-full h-full object-contain bg-white p-1"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                                                    {company?.logo || (company?.company || company?.company_name || 'C').substring(0, 2).toUpperCase()}
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-semibold text-gray-900 truncate">{company?.company || company?.company_name}</p>
                                            <p className="text-sm text-gray-600 truncate">{company?.role}</p>
                                            <p className="text-xs text-gray-500 mt-0.5">{company?.department}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setShowDeleteModal(false)}
                                        className="flex-1 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-all"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleDeleteCompany}
                                        className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-all flex items-center justify-center gap-2"
                                    >
                                        <FaTrash className="text-sm" />
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CompanyDetail;