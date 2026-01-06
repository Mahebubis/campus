import React, { useState, useEffect } from 'react';
import { ArrowLeft, Search, Filter, Save } from 'lucide-react';

const AssignLeads = ({ counsellorId, mode, onBack }) => {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedLeads, setSelectedLeads] = useState(new Set());
    const [filters, setFilters] = useState({
        webinar: 'all',
        confirmed: 'all',
        attended: 'all',
        converted: 'all'
    });
    const [webinars, setWebinars] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage, setPerPage] = useState(10);

    const [searchTerm, setSearchTerm] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (mode === 'edit') {
            fetchAssignedLeads();
        } else {
            fetchAllLeads();
        }
        fetchWebinars();
    }, [counsellorId, mode]);

    useEffect(() => {
        setCurrentPage(1);
    }, [filters, searchTerm, perPage]);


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

    // const fetchWebinars = async () => {
    //     try {
    //         const response = await fetch('https://campus.internshipstudio.com/api/webinars/list.php');
    //         const data = await response.json();
    //         if (data.success) {
    //             setWebinars(data.data);
    //         }
    //     } catch (error) {
    //         console.error('Error fetching webinars:', error);
    //     }
    // };

    const fetchWebinars = async () => {
        try {
            const response = await fetch('https://campus.internshipstudio.com/api/webinars/list.php');
            const data = await response.json();

            if (data.success && data.data.length > 0) {
                setWebinars(data.data);

                // ✅ AUTO-SELECT LATEST WEBINAR (HIGHEST NUMBER)
                const latestWebinar = data.data.reduce((latest, current) =>
                    current.webinar_number > latest.webinar_number ? current : latest
                );

                setFilters(prev => ({
                    ...prev,
                    webinar: `webinar-${latestWebinar.webinar_number}`
                }));
            }
        } catch (error) {
            console.error('Error fetching webinars:', error);
        }
    };


    const fetchAllLeads = async () => {
        try {
            setLoading(true);
            let url = 'https://campus.internshipstudio.com/api/webinars/list.php';
            const response = await fetch(url);
            const data = await response.json();

            if (data.success && data.data.length > 0) {
                const allLeadsPromises = data.data.map(webinar =>
                    fetch(`https://campus.internshipstudio.com/api/webinars/details.php?webinar_date=${webinar.webinar_date}`)
                        .then(res => res.json())
                        .then(leadData => {
                            if (leadData.success) {
                                return leadData.data.map(lead => ({
                                    ...lead,
                                    webinar_id: `webinar-${webinar.webinar_number}`,
                                    webinar_display: `Webinar-${webinar.webinar_number}`
                                }));
                            }
                            return [];
                        })
                );

                const allLeadsArrays = await Promise.all(allLeadsPromises);
                const allLeads = allLeadsArrays.flat();
                setLeads(allLeads);
            }
        } catch (error) {
            console.error('Error fetching leads:', error);
            showToast('Failed to fetch leads', 'error');
        } finally {
            setLoading(false);
        }
    };

    // const fetchAssignedLeads = async () => {
    //     try {
    //         setLoading(true);
    //         const response = await fetch(
    //             `https://campus.internshipstudio.com/api/counsellors/get_assigned_leads.php?counsellor_id=${counsellorId}`,
    //             {
    //                 headers: {
    //                     'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
    //                 }
    //             }
    //         );
    //         const data = await response.json();

    //         if (data.success) {
    //             const leadsWithWebinar = data.data.map(lead => ({
    //                 ...lead,
    //                 webinar_display: lead.webinar_id.replace('webinar-', 'Webinar-')
    //             }));
    //             setLeads(leadsWithWebinar);
    //             const assignedIds = new Set(leadsWithWebinar.map(lead => lead.candidate_id));
    //             setSelectedLeads(assignedIds);
    //         }
    //     } catch (error) {
    //         console.error('Error fetching assigned leads:', error);
    //         showToast('Failed to fetch assigned leads', 'error');
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    // const handleSelectAll = (e) => {
    //     if (e.target.checked) {
    //         const allIds = new Set(filteredLeads.map(lead => lead.candidate_id || lead.id));
    //         setSelectedLeads(allIds);
    //     } else {
    //         setSelectedLeads(new Set());
    //     }
    // };


    const fetchAssignedLeads = async () => {
        try {
            setLoading(true);

            const response = await fetch(
                `https://campus.internshipstudio.com/api/counsellors/get_assigned_leads.php?counsellor_id=${counsellorId}`,
                {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
                    }
                }
            );

            const data = await response.json();

            if (data.success && data.data.length > 0) {

                const leadsWithWebinar = data.data.map(lead => ({
                    ...lead,
                    webinar_display: lead.webinar_id.replace('webinar-', 'Webinar-')
                }));

                setLeads(leadsWithWebinar);

                // ✅ Preselect assigned leads
                const assignedIds = new Set(
                    leadsWithWebinar.map(lead => lead.candidate_id)
                );
                setSelectedLeads(assignedIds);

                // ✅ AUTO-SELECT WEBINAR (IMPORTANT)
                const assignedWebinar = leadsWithWebinar[0]?.webinar_id;
                if (assignedWebinar) {
                    setFilters(prev => ({
                        ...prev,
                        webinar: assignedWebinar
                    }));
                }
            }

        } catch (error) {
            console.error('Error fetching assigned leads:', error);
            showToast('Failed to fetch assigned leads', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleSelectAll = (e) => {
        const pageIds = paginatedLeads.map(
            lead => lead.candidate_id || lead.id
        );

        const newSelected = new Set(selectedLeads);

        if (e.target.checked) {
            pageIds.forEach(id => newSelected.add(id));
        } else {
            pageIds.forEach(id => newSelected.delete(id));
        }

        setSelectedLeads(newSelected);
    };


    const handleSelectLead = (leadId) => {
        const newSelected = new Set(selectedLeads);
        if (newSelected.has(leadId)) {
            newSelected.delete(leadId);
        } else {
            newSelected.add(leadId);
        }
        setSelectedLeads(newSelected);
    };

    const handleSave = async () => {
        if (selectedLeads.size === 0) {
            showToast('Please select at least one lead', 'error');
            return;
        }

        if (filters.webinar === 'all') {
            showToast('Please select a specific webinar', 'error');
            return;
        }

        setSaving(true);

        try {
            if (mode === 'assign') {
                const response = await fetch('https://campus.internshipstudio.com/api/counsellors/assign_leads.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
                    },
                    body: JSON.stringify({
                        counsellor_id: counsellorId,
                        candidate_ids: Array.from(selectedLeads),
                        webinar_id: filters.webinar
                    })
                });

                const data = await response.json();
                if (data.success) {
                    showToast('Leads assigned successfully', 'success');
                    setTimeout(() => onBack(), 1500);
                } else {
                    showToast(data.message || 'Failed to assign leads', 'error');
                }
            } else {
                const originalIds = new Set(leads.map(l => l.candidate_id));
                const toUnassign = [...originalIds].filter(id => !selectedLeads.has(id));
                const toAssign = [...selectedLeads].filter(id => !originalIds.has(id));

                if (toUnassign.length > 0) {
                    await fetch('https://campus.internshipstudio.com/api/counsellors/unassign_leads.php', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
                        },
                        body: JSON.stringify({
                            counsellor_id: counsellorId,
                            candidate_ids: toUnassign
                        })
                    });
                }

                if (toAssign.length > 0) {
                    await fetch('https://campus.internshipstudio.com/api/counsellors/assign_leads.php', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
                        },
                        body: JSON.stringify({
                            counsellor_id: counsellorId,
                            candidate_ids: toAssign,
                            webinar_id: filters.webinar
                        })
                    });
                }

                showToast('Leads updated successfully', 'success');
                setTimeout(() => onBack(), 1500);
            }
        } catch (error) {
            console.error('Error saving leads:', error);
            showToast('Failed to save leads', 'error');
        } finally {
            setSaving(false);
        }
    };

    const filteredLeads = leads.filter(lead => {
        const matchesWebinar = filters.webinar === 'all' ||
            (lead.webinar_id || lead.webinar_display?.toLowerCase().replace('webinar-', 'webinar-')) === filters.webinar;
        const matchesConfirmed = filters.confirmed === 'all' ||
            (filters.confirmed === 'yes' ? lead.confirmed === 1 : lead.confirmed === 0);
        const matchesAttended = filters.attended === 'all' ||
            (filters.attended === 'yes' ? lead.attended === 1 : lead.attended === 0);
        const matchesConverted = filters.converted === 'all' ||
            (filters.converted === 'yes' ? lead.converted === 1 : lead.converted === 0);
        const matchesSearch = searchTerm === '' ||
            lead.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            lead.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            lead.email?.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesWebinar && matchesConfirmed && matchesAttended && matchesConverted && matchesSearch;
    });

    const totalPages = Math.ceil(filteredLeads.length / perPage);

    const paginatedLeads = filteredLeads.slice(
        (currentPage - 1) * perPage,
        currentPage * perPage
    );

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
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-4 font-medium"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Back to Counsellors
                    </button>
                    <h1 className="text-3xl font-bold text-gray-900">
                        {mode === 'assign' ? 'Assign Leads' : 'Edit Assigned Leads'}
                    </h1>
                    <p className="text-gray-600 mt-1">
                        Select leads to {mode === 'assign' ? 'assign' : 'modify assignment'}
                    </p>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border border-gray-200">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Webinar</label>
                            <select
                                value={filters.webinar}
                                onChange={(e) => setFilters({ ...filters, webinar: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            >

                                {webinars.map((webinar) => (
                                    <option key={webinar.webinar_number} value={`webinar-${webinar.webinar_number}`}>
                                        Webinar-{webinar.webinar_number}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Confirmed</label>
                            <select
                                value={filters.confirmed}
                                onChange={(e) => setFilters({ ...filters, confirmed: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            >
                                <option value="all">All</option>
                                <option value="yes">Confirmed</option>
                                <option value="no">Not Confirmed</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Attended</label>
                            <select
                                value={filters.attended}
                                onChange={(e) => setFilters({ ...filters, attended: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            >
                                <option value="all">All</option>
                                <option value="yes">Attended</option>
                                <option value="no">Not Attended</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Converted</label>
                            <select
                                value={filters.converted}
                                onChange={(e) => setFilters({ ...filters, converted: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            >
                                <option value="all">All</option>
                                <option value="yes">Converted</option>
                                <option value="no">Not Converted</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Search leads..."
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                        <p className="text-sm text-gray-600">
                            Showing <span className="font-semibold text-indigo-600">{filteredLeads.length}</span> leads
                            {selectedLeads.size > 0 && (
                                <span> • <span className="font-semibold text-indigo-600">{selectedLeads.size}</span> selected</span>
                            )}
                        </p>




                        <button
                            onClick={handleSave}
                            // disabled={saving || selectedLeads.size === 0 || filters.webinar === 'all'}
                            disabled={saving || selectedLeads.size === 0}

                            className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg hover:from-indigo-700 hover:to-indigo-800 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Save className="w-5 h-5" />
                            {saving ? 'Saving...' : mode === 'assign' ? 'Assign Selected Leads' : 'Save Changes'}
                        </button>
                    </div>

                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
                    {/* Per Page */}
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">Per page:</span>
                        <select
                            value={perPage}
                            onChange={(e) => setPerPage(Number(e.target.value))}
                            className="border rounded px-2 py-1 text-sm"
                        >
                            {[10, 25, 50, 100].map(n => (
                                <option key={n} value={n}>{n}</option>
                            ))}
                        </select>
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center gap-2">
                        <button
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(p => p - 1)}
                            className="px-3 py-1 border rounded disabled:opacity-50"
                        >
                            Prev
                        </button>

                        <span className="text-sm text-gray-600">
                            Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
                        </span>

                        <button
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage(p => p + 1)}
                            className="px-3 py-1 border rounded disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gradient-to-r from-indigo-600 to-indigo-700">
                                <tr>
                                    <th className="px-6 py-4">
                                        <input
                                            type="checkbox"
                                            // checked={filteredLeads.length > 0 && selectedLeads.size === filteredLeads.length}
                                            checked={
                                                paginatedLeads.length > 0 &&
                                                paginatedLeads.every(lead =>
                                                    selectedLeads.has(lead.candidate_id || lead.id)
                                                )
                                            }
                                            onChange={handleSelectAll}
                                            className="w-5 h-5 text-indigo-600 rounded"
                                        />
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase">Name</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase">Email</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase">Phone</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase">Webinar</th>
                                    <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {paginatedLeads.map((lead) => {
                                    const leadId = lead.candidate_id || lead.id;
                                    return (
                                        <tr key={leadId} className="hover:bg-indigo-50/50">
                                            <td className="px-6 py-4">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedLeads.has(leadId)}
                                                    onChange={() => handleSelectLead(leadId)}
                                                    className="w-5 h-5 text-indigo-600 rounded"
                                                />
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-gray-900">
                                                    {lead.first_name} {lead.last_name}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-700">{lead.email}</td>
                                            <td className="px-6 py-4 text-sm text-gray-700">{lead.mobile_number}</td>
                                            <td className="px-6 py-4">
                                                <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
                                                    {lead.webinar_display || lead.webinar_id}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex gap-2 justify-center">
                                                    {lead.confirmed === 1 && (
                                                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold">Confirmed</span>
                                                    )}
                                                    {lead.attended === 1 && (
                                                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold">Attended</span>
                                                    )}
                                                    {lead.converted === 1 && (
                                                        <span className="px-2 py-1 bg-pink-100 text-pink-700 rounded text-xs font-semibold">Converted</span>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AssignLeads;