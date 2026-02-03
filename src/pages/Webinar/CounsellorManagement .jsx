import React, { useState, useEffect } from 'react';
import { Edit, Trash2, UserPlus, Users, Calendar, Mail, Phone, Eye } from 'lucide-react';

const CounsellorManagement = ({ onAssignLeads, onEditAssignedLeads }) => {
    const [counsellors, setCounsellors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCounsellor, setSelectedCounsellor] = useState(null);
    const [showDetailModal, setShowDetailModal] = useState(false);

    useEffect(() => {
        fetchCounsellors();
    }, []);

    const showToast = (message, type = 'success') => {
        const toast = document.createElement('div');
        toast.className = `fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-lg shadow-lg ${type === 'success' ? 'bg-green-500' : 'bg-red-500'
            } text-white font-medium max-w-md text-center`;
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };

    const fetchCounsellors = async () => {
        try {
            setLoading(true);
            const response = await fetch('https://campus.internshipstudio.com/api/counsellors/list.php', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
                }
            });
            const data = await response.json();
            if (data.success) {
                setCounsellors(data.data);
            }
        } catch (error) {
            console.error('Error fetching counsellors:', error);
            showToast('Failed to fetch counsellors', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (counsellor) => {
        if (!confirm(`Are you sure you want to delete ${counsellor.full_name}? This will remove all their assigned leads.`)) {
            return;
        }

        try {
            const response = await fetch('https://campus.internshipstudio.com/api/counsellors/delete.php', {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
                },
                body: JSON.stringify({ id: counsellor.id })
            });

            const data = await response.json();
            if (data.success) {
                showToast('Counsellor deleted successfully', 'success');
                fetchCounsellors();
            } else {
                showToast(data.message || 'Failed to delete counsellor', 'error');
            }
        } catch (error) {
            console.error('Error deleting counsellor:', error);
            showToast('Failed to delete counsellor', 'error');
        }
    };

    const handleViewDetails = (counsellor) => {
        setSelectedCounsellor(counsellor);
        setShowDetailModal(true);
    };

    const CounsellorDetailModal = () => {
        if (!showDetailModal || !selectedCounsellor) return null;

        return (
            <div
                className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
                onClick={() => setShowDetailModal(false)}
            >
                <div
                    className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 p-6 rounded-t-2xl">
                        <div className="flex justify-between items-start">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-indigo-600 font-bold text-xl shadow-lg">
                                    {selectedCounsellor.full_name.charAt(0)}
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-white">
                                        {selectedCounsellor.full_name}
                                    </h2>
                                    <p className="text-indigo-100 text-sm mt-1">{selectedCounsellor.tpo_id}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setShowDetailModal(false)}
                                className="text-white hover:bg-indigo-500 rounded-full p-2 transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex items-start gap-3">
                            <Mail className="w-5 h-5 text-indigo-600 mt-0.5" />
                            <div>
                                <p className="text-xs text-gray-500 uppercase">Email</p>
                                <p className="text-sm font-medium text-gray-900 break-all">{selectedCounsellor.email}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <Phone className="w-5 h-5 text-indigo-600 mt-0.5" />
                            <div>
                                <p className="text-xs text-gray-500 uppercase">Phone</p>
                                <p className="text-sm font-medium text-gray-900">{selectedCounsellor.phone}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <Calendar className="w-5 h-5 text-indigo-600 mt-0.5" />
                            <div>
                                <p className="text-xs text-gray-500 uppercase">Created Date</p>
                                <p className="text-sm font-medium text-gray-900">
                                    {new Date(selectedCounsellor.created_at).toLocaleDateString()}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <Users className="w-5 h-5 text-indigo-600 mt-0.5" />
                            <div>
                                <p className="text-xs text-gray-500 uppercase">Total Assigned Leads</p>
                                <p className="text-sm font-medium text-gray-900">{selectedCounsellor.total_assigned_leads}</p>
                            </div>
                        </div>

                        <div className="md:col-span-2 flex items-start gap-3">
                            <Calendar className="w-5 h-5 text-indigo-600 mt-0.5" />
                            <div>
                                <p className="text-xs text-gray-500 uppercase">Assigned Webinars</p>
                                <p className="text-sm font-medium text-gray-900">{selectedCounsellor.assigned_webinars}</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 bg-gray-50 rounded-b-2xl flex justify-end gap-3 border-t">
                        <button
                            onClick={() => setShowDetailModal(false)}
                            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30 p-6">
            <div className="max-w-7xl mx-auto">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">Counsellor Management</h1>
                    <p className="text-gray-600 mt-1">Manage counsellors and assign leads</p>
                </div>

                <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gradient-to-r from-indigo-600 to-indigo-700">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase">Name</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase">Email</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase">Phone</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase">Created Date</th>
                                    <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase">Assigned Leads</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase">Webinars</th>
                                    <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {counsellors.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" className="px-6 py-12 text-center">
                                            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                            <p className="text-gray-500 text-lg font-medium">No counsellors found</p>
                                            <p className="text-gray-400 text-sm mt-1">Create a counsellor from Account Management</p>
                                        </td>
                                    </tr>
                                ) : (
                                    counsellors.map((counsellor) => (
                                        <tr key={counsellor.id} className="hover:bg-indigo-50/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                                                        {counsellor.full_name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <div className="font-medium text-gray-900">{counsellor.full_name}</div>
                                                        <div className="text-xs text-gray-500">{counsellor.tpo_id}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            {/* <td className="px-6 py-4 text-sm text-gray-700">{counsellor.email}</td> */}
                                            <td className="px-6 py-4">
                                                <div className="text-sm text-gray-900 break-all">
                                                    {counsellor.email}
                                                </div>
                                                <div className="text-xs text-gray-500 mt-1">
                                                    Password: <span className="font-semibold">{counsellor.plain_password}</span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-4 text-sm text-gray-700">{counsellor.phone}</td>
                                            <td className="px-6 py-4 text-sm text-gray-700">
                                                {new Date(counsellor.created_at).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                                                    {counsellor.total_assigned_leads}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-700">{counsellor.assigned_webinars}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex gap-2 justify-center">
                                                    <button
                                                        onClick={() => handleViewDetails(counsellor)}
                                                        className="p-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition-colors"
                                                        title="View Details"
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => onAssignLeads(counsellor.id)}
                                                        className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"
                                                        title="Assign Leads"
                                                    >
                                                        <UserPlus className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => onEditAssignedLeads(counsellor.id)}
                                                        className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                                                        title="Edit Assigned Leads"
                                                    >
                                                        <Edit className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(counsellor)}
                                                        className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                                                        title="Delete Counsellor"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <CounsellorDetailModal />
        </div>
    );
};

export default CounsellorManagement;