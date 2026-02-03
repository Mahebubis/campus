// import React, { useState, useEffect } from 'react';
// import { ArrowLeft, Search, Filter, Save } from 'lucide-react';

// const AssignLeads = ({ counsellorId, mode, onBack }) => {
//     const [leads, setLeads] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [selectedLeads, setSelectedLeads] = useState(new Set());
//     const [filters, setFilters] = useState({
//         webinar: 'all',
//         confirmed: 'all',
//         attended: 'all',
//         converted: 'all'
//     });
//     const [webinars, setWebinars] = useState([]);
//     const [currentPage, setCurrentPage] = useState(1);
//     const [perPage, setPerPage] = useState(10);

//     const [searchTerm, setSearchTerm] = useState('');
//     const [saving, setSaving] = useState(false);

//     useEffect(() => {
//         if (mode === 'edit') {
//             fetchAssignedLeads();
//         } else {
//             fetchAllLeads();
//         }
//         fetchWebinars();
//     }, [counsellorId, mode]);

//     useEffect(() => {
//         setCurrentPage(1);
//     }, [filters, searchTerm, perPage]);


//     const showToast = (message, type = 'success') => {
//         const toast = document.createElement('div');
//         toast.className = `fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-lg shadow-lg ${type === 'success' ? 'bg-green-500' : 'bg-red-500'
//             } text-white font-medium max-w-md text-center`;
//         toast.textContent = message;
//         document.body.appendChild(toast);
//         setTimeout(() => {
//             toast.style.opacity = '0';
//             setTimeout(() => toast.remove(), 300);
//         }, 3000);
//     };

//     // const fetchWebinars = async () => {
//     //     try {
//     //         const response = await fetch('https://campus.internshipstudio.com/api/webinars/list.php');
//     //         const data = await response.json();
//     //         if (data.success) {
//     //             setWebinars(data.data);
//     //         }
//     //     } catch (error) {
//     //         console.error('Error fetching webinars:', error);
//     //     }
//     // };

//     // const fetchWebinars = async () => {
//     //     try {
//     //         const response = await fetch('https://campus.internshipstudio.com/api/webinars/list.php');
//     //         const data = await response.json();

//     //         if (data.success && data.data.length > 0) {
//     //             console.log('data.data: ',data.data)
//     //             setWebinars(data.data);

//     //             // ✅ AUTO-SELECT LATEST WEBINAR (HIGHEST NUMBER)
//     //             const latestWebinar = data.data.reduce((latest, current) =>
//     //                 current.webinar_number > latest.webinar_number ? current : latest
//     //             );

//     //             setFilters(prev => ({
//     //                 ...prev,
//     //                 webinar: `webinar-${latestWebinar.webinar_number}`
//     //             }));
//     //         }
//     //     } catch (error) {
//     //         console.error('Error fetching webinars:', error);
//     //     }
//     // };

//     const fetchWebinars = async () => {
//         try {
//             const response = await fetch(
//                 'https://campus.internshipstudio.com/api/webinars/list.php'
//             );
//             const data = await response.json();

//             if (data.success && data.data.length > 0) {

//                 // ✅ SORT BY DATE (ASC)
//                 const sorted = [...data.data].sort(
//                     (a, b) => new Date(a.webinar_date) - new Date(b.webinar_date)
//                 );

//                 // ✅ RE-ASSIGN webinar_number BASED ON DATE ORDER
//                 const normalizedWebinars = sorted.map((w, index) => ({
//                     ...w,
//                     webinar_number: index + 1
//                 }));

//                 setWebinars(normalizedWebinars);

//                 // ✅ AUTO SELECT LATEST WEBINAR
//                 const latest = normalizedWebinars[normalizedWebinars.length - 1];

//                 setFilters(prev => ({
//                     ...prev,
//                     webinar: `webinar-${latest.webinar_number}`
//                 }));
//             }
//         } catch (error) {
//             console.error('Error fetching webinars:', error);
//         }
//     };



//     // const fetchAllLeads = async () => {
//     //     try {
//     //         setLoading(true);
//     //         let url = 'https://campus.internshipstudio.com/api/webinars/list.php';
//     //         const response = await fetch(url);
//     //         const data = await response.json();

//     //         if (data.success && data.data.length > 0) {
//     //             const allLeadsPromises = data.data.map(webinar =>
//     //                 fetch(`https://campus.internshipstudio.com/api/webinars/details.php?webinar_date=${webinar.webinar_date}`)
//     //                     .then(res => res.json())
//     //                     .then(leadData => {
//     //                         if (leadData.success) {
//     //                             return leadData.data.map(lead => ({
//     //                                 ...lead,
//     //                                 webinar_id: `webinar-${webinar.webinar_number}`,
//     //                                 webinar_display: `Webinar-${webinar.webinar_number}`
//     //                             }));
//     //                         }
//     //                         return [];
//     //                     })
//     //             );

//     //             const allLeadsArrays = await Promise.all(allLeadsPromises);
//     //             const allLeads = allLeadsArrays.flat();
//     //             setLeads(allLeads);
//     //         }
//     //     } catch (error) {
//     //         console.error('Error fetching leads:', error);
//     //         showToast('Failed to fetch leads', 'error');
//     //     } finally {
//     //         setLoading(false);
//     //     }
//     // };

//     // const fetchAssignedLeads = async () => {
//     //     try {
//     //         setLoading(true);
//     //         const response = await fetch(
//     //             `https://campus.internshipstudio.com/api/counsellors/get_assigned_leads.php?counsellor_id=${counsellorId}`,
//     //             {
//     //                 headers: {
//     //                     'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
//     //                 }
//     //             }
//     //         );
//     //         const data = await response.json();

//     //         if (data.success) {
//     //             const leadsWithWebinar = data.data.map(lead => ({
//     //                 ...lead,
//     //                 webinar_display: lead.webinar_id.replace('webinar-', 'Webinar-')
//     //             }));
//     //             setLeads(leadsWithWebinar);
//     //             const assignedIds = new Set(leadsWithWebinar.map(lead => lead.candidate_id));
//     //             setSelectedLeads(assignedIds);
//     //         }
//     //     } catch (error) {
//     //         console.error('Error fetching assigned leads:', error);
//     //         showToast('Failed to fetch assigned leads', 'error');
//     //     } finally {
//     //         setLoading(false);
//     //     }
//     // };

//     // const handleSelectAll = (e) => {
//     //     if (e.target.checked) {
//     //         const allIds = new Set(filteredLeads.map(lead => lead.candidate_id || lead.id));
//     //         setSelectedLeads(allIds);
//     //     } else {
//     //         setSelectedLeads(new Set());
//     //     }
//     // };


//     const fetchAllLeads = async () => {
//         try {
//             setLoading(true);

//             const response = await fetch(
//                 'https://campus.internshipstudio.com/api/webinars/list.php'
//             );
//             const data = await response.json();

//             if (data.success && data.data.length > 0) {

//                 // ✅ SORT BY DATE
//                 const sorted = [...data.data].sort(
//                     (a, b) => new Date(a.webinar_date) - new Date(b.webinar_date)
//                 );

//                 // ✅ CREATE DATE → WEBINAR MAP
//                 const webinarMap = {};
//                 sorted.forEach((w, index) => {
//                     webinarMap[w.webinar_date] = index + 1;
//                 });

//                 const allLeadsPromises = sorted.map(webinar =>
//                     fetch(
//                         `https://campus.internshipstudio.com/api/webinars/details.php?webinar_date=${webinar.webinar_date}`
//                     )
//                         .then(res => res.json())
//                         .then(leadData => {
//                             if (leadData.success) {
//                                 return leadData.data.map(lead => ({
//                                     ...lead,
//                                     webinar_id: `webinar-${webinarMap[webinar.webinar_date]}`,
//                                     webinar_display: `Webinar-${webinarMap[webinar.webinar_date]}`
//                                 }));
//                             }
//                             return [];
//                         })
//                 );

//                 const allLeads = (await Promise.all(allLeadsPromises)).flat();
//                 setLeads(allLeads);
//             }
//         } catch (error) {
//             console.error('Error fetching leads:', error);
//             showToast('Failed to fetch leads', 'error');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const fetchAssignedLeads = async () => {
//         try {
//             setLoading(true);

//             const response = await fetch(
//                 `https://campus.internshipstudio.com/api/counsellors/get_assigned_leads.php?counsellor_id=${counsellorId}`,
//                 {
//                     headers: {
//                         'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
//                     }
//                 }
//             );

//             const data = await response.json();

//             if (data.success && data.data.length > 0) {

//                 const leadsWithWebinar = data.data.map(lead => ({
//                     ...lead,
//                     webinar_display: lead.webinar_id.replace('webinar-', 'Webinar-')
//                 }));

//                 setLeads(leadsWithWebinar);

//                 // ✅ Preselect assigned leads
//                 const assignedIds = new Set(
//                     leadsWithWebinar.map(lead => lead.candidate_id)
//                 );
//                 setSelectedLeads(assignedIds);

//                 // ✅ AUTO-SELECT WEBINAR (IMPORTANT)
//                 const assignedWebinar = leadsWithWebinar[0]?.webinar_id;
//                 if (assignedWebinar) {
//                     setFilters(prev => ({
//                         ...prev,
//                         webinar: assignedWebinar
//                     }));
//                 }
//             }

//         } catch (error) {
//             console.error('Error fetching assigned leads:', error);
//             showToast('Failed to fetch assigned leads', 'error');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleSelectAll = (e) => {
//         const pageIds = paginatedLeads.map(
//             lead => lead.candidate_id || lead.id
//         );

//         const newSelected = new Set(selectedLeads);

//         if (e.target.checked) {
//             pageIds.forEach(id => newSelected.add(id));
//         } else {
//             pageIds.forEach(id => newSelected.delete(id));
//         }

//         setSelectedLeads(newSelected);
//     };


//     const handleSelectLead = (leadId) => {
//         const newSelected = new Set(selectedLeads);
//         if (newSelected.has(leadId)) {
//             newSelected.delete(leadId);
//         } else {
//             newSelected.add(leadId);
//         }
//         setSelectedLeads(newSelected);
//     };

//     const handleSave = async () => {
//         if (selectedLeads.size === 0) {
//             showToast('Please select at least one lead', 'error');
//             return;
//         }

//         if (filters.webinar === 'all') {
//             showToast('Please select a specific webinar', 'error');
//             return;
//         }

//         setSaving(true);

//         try {
//             if (mode === 'assign') {
//                 const response = await fetch('https://campus.internshipstudio.com/api/counsellors/assign_leads.php', {
//                     method: 'POST',
//                     headers: {
//                         'Content-Type': 'application/json',
//                         'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
//                     },
//                     body: JSON.stringify({
//                         counsellor_id: counsellorId,
//                         candidate_ids: Array.from(selectedLeads),
//                         webinar_id: filters.webinar
//                     })
//                 });

//                 const data = await response.json();
//                 if (data.success) {
//                     showToast('Leads assigned successfully', 'success');
//                     setTimeout(() => onBack(), 1500);
//                 } else {
//                     showToast(data.message || 'Failed to assign leads', 'error');
//                 }
//             } else {
//                 const originalIds = new Set(leads.map(l => l.candidate_id));
//                 const toUnassign = [...originalIds].filter(id => !selectedLeads.has(id));
//                 const toAssign = [...selectedLeads].filter(id => !originalIds.has(id));

//                 if (toUnassign.length > 0) {
//                     await fetch('https://campus.internshipstudio.com/api/counsellors/unassign_leads.php', {
//                         method: 'POST',
//                         headers: {
//                             'Content-Type': 'application/json',
//                             'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
//                         },
//                         body: JSON.stringify({
//                             counsellor_id: counsellorId,
//                             candidate_ids: toUnassign
//                         })
//                     });
//                 }

//                 if (toAssign.length > 0) {
//                     await fetch('https://campus.internshipstudio.com/api/counsellors/assign_leads.php', {
//                         method: 'POST',
//                         headers: {
//                             'Content-Type': 'application/json',
//                             'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
//                         },
//                         body: JSON.stringify({
//                             counsellor_id: counsellorId,
//                             candidate_ids: toAssign,
//                             webinar_id: filters.webinar
//                         })
//                     });
//                 }

//                 showToast('Leads updated successfully', 'success');
//                 setTimeout(() => onBack(), 1500);
//             }
//         } catch (error) {
//             console.error('Error saving leads:', error);
//             showToast('Failed to save leads', 'error');
//         } finally {
//             setSaving(false);
//         }
//     };

//     const filteredLeads = leads.filter(lead => {
//         const matchesWebinar = filters.webinar === 'all' ||
//             (lead.webinar_id || lead.webinar_display?.toLowerCase().replace('webinar-', 'webinar-')) === filters.webinar;
//         const matchesConfirmed = filters.confirmed === 'all' ||
//             (filters.confirmed === 'yes' ? lead.confirmed === 1 : lead.confirmed === 0);
//         const matchesAttended = filters.attended === 'all' ||
//             (filters.attended === 'yes' ? lead.attended === 1 : lead.attended === 0);
//         const matchesConverted = filters.converted === 'all' ||
//             (filters.converted === 'yes' ? lead.converted === 1 : lead.converted === 0);
//         const matchesSearch = searchTerm === '' ||
//             lead.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//             lead.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//             lead.email?.toLowerCase().includes(searchTerm.toLowerCase());

//         return matchesWebinar && matchesConfirmed && matchesAttended && matchesConverted && matchesSearch;
//     });

//     const totalPages = Math.ceil(filteredLeads.length / perPage);

//     const paginatedLeads = filteredLeads.slice(
//         (currentPage - 1) * perPage,
//         currentPage * perPage
//     );

//     if (loading) {
//         return (
//             <div className="flex items-center justify-center h-96">
//                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
//             </div>
//         );
//     }

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30 p-6">
//             <div className="max-w-7xl mx-auto">
//                 <div className="mb-6">
//                     <button
//                         onClick={onBack}
//                         className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-4 font-medium"
//                     >
//                         <ArrowLeft className="w-5 h-5" />
//                         Back to Counsellors
//                     </button>
//                     <h1 className="text-3xl font-bold text-gray-900">
//                         {mode === 'assign' ? 'Assign Leads' : 'Edit Assigned Leads'}
//                     </h1>
//                     <p className="text-gray-600 mt-1">
//                         Select leads to {mode === 'assign' ? 'assign' : 'modify assignment'}
//                     </p>
//                 </div>

//                 <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border border-gray-200">
//                     <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-2">Webinar</label>
//                             <select
//                                 value={filters.webinar}
//                                 onChange={(e) => setFilters({ ...filters, webinar: e.target.value })}
//                                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//                             >

//                                 {webinars.map((webinar) => (
//                                     <option key={webinar.webinar_number} value={`webinar-${webinar.webinar_number}`}>
//                                         Webinar-{webinar.webinar_number}
//                                     </option>
//                                 ))}
//                             </select>
//                         </div>

//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-2">Confirmed</label>
//                             <select
//                                 value={filters.confirmed}
//                                 onChange={(e) => setFilters({ ...filters, confirmed: e.target.value })}
//                                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//                             >
//                                 <option value="all">All</option>
//                                 <option value="yes">Confirmed</option>
//                                 <option value="no">Not Confirmed</option>
//                             </select>
//                         </div>

//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-2">Attended</label>
//                             <select
//                                 value={filters.attended}
//                                 onChange={(e) => setFilters({ ...filters, attended: e.target.value })}
//                                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//                             >
//                                 <option value="all">All</option>
//                                 <option value="yes">Attended</option>
//                                 <option value="no">Not Attended</option>
//                             </select>
//                         </div>

//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-2">Converted</label>
//                             <select
//                                 value={filters.converted}
//                                 onChange={(e) => setFilters({ ...filters, converted: e.target.value })}
//                                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//                             >
//                                 <option value="all">All</option>
//                                 <option value="yes">Converted</option>
//                                 <option value="no">Not Converted</option>
//                             </select>
//                         </div>

//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
//                             <div className="relative">
//                                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                                 <input
//                                     type="text"
//                                     value={searchTerm}
//                                     onChange={(e) => setSearchTerm(e.target.value)}
//                                     placeholder="Search leads..."
//                                     className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//                                 />
//                             </div>
//                         </div>
//                     </div>

//                     <div className="mt-4 flex items-center justify-between">
//                         <p className="text-sm text-gray-600">
//                             Showing <span className="font-semibold text-indigo-600">{filteredLeads.length}</span> leads
//                             {selectedLeads.size > 0 && (
//                                 <span> • <span className="font-semibold text-indigo-600">{selectedLeads.size}</span> selected</span>
//                             )}
//                         </p>




//                         <button
//                             onClick={handleSave}
//                             // disabled={saving || selectedLeads.size === 0 || filters.webinar === 'all'}
//                             disabled={saving || selectedLeads.size === 0}

//                             className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg hover:from-indigo-700 hover:to-indigo-800 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
//                         >
//                             <Save className="w-5 h-5" />
//                             {saving ? 'Saving...' : mode === 'assign' ? 'Assign Selected Leads' : 'Save Changes'}
//                         </button>
//                     </div>

//                 </div>

//                 <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
//                     {/* Per Page */}
//                     <div className="flex items-center gap-2">
//                         <span className="text-sm text-gray-600">Per page:</span>
//                         <select
//                             value={perPage}
//                             onChange={(e) => setPerPage(Number(e.target.value))}
//                             className="border rounded px-2 py-1 text-sm"
//                         >
//                             {[10, 25, 50, 100].map(n => (
//                                 <option key={n} value={n}>{n}</option>
//                             ))}
//                         </select>
//                     </div>

//                     {/* Pagination */}
//                     <div className="flex items-center gap-2">
//                         <button
//                             disabled={currentPage === 1}
//                             onClick={() => setCurrentPage(p => p - 1)}
//                             className="px-3 py-1 border rounded disabled:opacity-50"
//                         >
//                             Prev
//                         </button>

//                         <span className="text-sm text-gray-600">
//                             Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
//                         </span>

//                         <button
//                             disabled={currentPage === totalPages}
//                             onClick={() => setCurrentPage(p => p + 1)}
//                             className="px-3 py-1 border rounded disabled:opacity-50"
//                         >
//                             Next
//                         </button>
//                     </div>
//                 </div>

//                 <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
//                     <div className="overflow-x-auto">
//                         <table className="w-full">
//                             <thead className="bg-gradient-to-r from-indigo-600 to-indigo-700">
//                                 <tr>
//                                     <th className="px-6 py-4">
//                                         <input
//                                             type="checkbox"
//                                             // checked={filteredLeads.length > 0 && selectedLeads.size === filteredLeads.length}
//                                             checked={
//                                                 paginatedLeads.length > 0 &&
//                                                 paginatedLeads.every(lead =>
//                                                     selectedLeads.has(lead.candidate_id || lead.id)
//                                                 )
//                                             }
//                                             onChange={handleSelectAll}
//                                             className="w-5 h-5 text-indigo-600 rounded"
//                                         />
//                                     </th>
//                                     <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase">Name</th>
//                                     <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase">Email</th>
//                                     <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase">Phone</th>
//                                     <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase">Webinar</th>
//                                     <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase">Status</th>
//                                 </tr>
//                             </thead>
//                             <tbody className="divide-y divide-gray-200">
//                                 {paginatedLeads.map((lead) => {
//                                     const leadId = lead.candidate_id || lead.id;
//                                     return (
//                                         <tr key={leadId} className="hover:bg-indigo-50/50">
//                                             <td className="px-6 py-4">
//                                                 <input
//                                                     type="checkbox"
//                                                     checked={selectedLeads.has(leadId)}
//                                                     onChange={() => handleSelectLead(leadId)}
//                                                     className="w-5 h-5 text-indigo-600 rounded"
//                                                 />
//                                             </td>
//                                             <td className="px-6 py-4">
//                                                 <div className="font-medium text-gray-900">
//                                                     {lead.first_name} {lead.last_name}
//                                                 </div>
//                                             </td>
//                                             <td className="px-6 py-4 text-sm text-gray-700">{lead.email}</td>
//                                             <td className="px-6 py-4 text-sm text-gray-700">{lead.mobile_number}</td>
//                                             <td className="px-6 py-4">
//                                                 <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
//                                                     {lead.webinar_display || lead.webinar_id}
//                                                 </span>
//                                             </td>
//                                             <td className="px-6 py-4">
//                                                 <div className="flex gap-2 justify-center">
//                                                     {lead.confirmed === 1 && (
//                                                         <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold">Confirmed</span>
//                                                     )}
//                                                     {lead.attended === 1 && (
//                                                         <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold">Attended</span>
//                                                     )}
//                                                     {lead.converted === 1 && (
//                                                         <span className="px-2 py-1 bg-pink-100 text-pink-700 rounded text-xs font-semibold">Converted</span>
//                                                     )}
//                                                 </div>
//                                             </td>
//                                         </tr>
//                                     );
//                                 })}
//                             </tbody>
//                         </table>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default AssignLeads;












// import React, { useState, useEffect } from 'react';
// import { ArrowLeft, Search, Filter, Save, Hash } from 'lucide-react';

// const AssignLeads = ({ counsellorId, mode, onBack }) => {
//     const [leads, setLeads] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [selectedLeads, setSelectedLeads] = useState(new Set());
//     const [filters, setFilters] = useState({
//         webinar: 'all',
//         confirmed: 'all',
//         attended: 'all',
//         converted: 'all'
//     });
//     const [webinars, setWebinars] = useState([]);
//     const [currentPage, setCurrentPage] = useState(1);
//     const [perPage, setPerPage] = useState(10);
//     const [searchTerm, setSearchTerm] = useState('');
//     const [saving, setSaving] = useState(false);

//     // New states for ID range selection
//     const [idRanges, setIdRanges] = useState({});
//     const [fromId, setFromId] = useState('');
//     const [toId, setToId] = useState('');
//     const [rangeError, setRangeError] = useState('');

//     useEffect(() => {
//         if (mode === 'edit') {
//             fetchAssignedLeads();
//         } else {
//             fetchAllLeads();
//         }
//         fetchWebinars();
//         fetchIdRanges();
//     }, [counsellorId, mode]);

//     useEffect(() => {
//         setCurrentPage(1);
//     }, [filters, searchTerm, perPage]);

//     // Reset ID range inputs when webinar changes
//     useEffect(() => {
//         setFromId('');
//         setToId('');
//         setRangeError('');
//     }, [filters.webinar]);

//     useEffect(() => {
//         console.log("filters.webinar:", filters.webinar);
//         console.log("idRanges keys:", Object.keys(idRanges));
//         console.log("currentRange:", currentRange);
//     }, [filters.webinar, idRanges]);


//     const showToast = (message, type = 'success') => {
//         const toast = document.createElement('div');
//         toast.className = `fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-lg shadow-lg ${type === 'success' ? 'bg-green-500' : 'bg-red-500'
//             } text-white font-medium max-w-md text-center`;
//         toast.textContent = message;
//         document.body.appendChild(toast);
//         setTimeout(() => {
//             toast.style.opacity = '0';
//             setTimeout(() => toast.remove(), 300);
//         }, 3000);
//     };

//     const fetchIdRanges = async () => {
//         try {
//             const response = await fetch('https://campus.internshipstudio.com/api/webinars/id_ranges.php');
//             const data = await response.json();
//             if (data.success) {
//                 setIdRanges(data.data);
//             }
//         } catch (error) {
//             console.error('Error fetching ID ranges:', error);
//         }
//     };

//     const fetchWebinars = async () => {
//         try {
//             const response = await fetch(
//                 'https://campus.internshipstudio.com/api/webinars/list.php'
//             );
//             const data = await response.json();

//             if (data.success && data.data.length > 0) {
//                 const sorted = [...data.data].sort(
//                     (a, b) => new Date(a.webinar_date) - new Date(b.webinar_date)
//                 );

//                 const normalizedWebinars = sorted.map((w, index) => ({
//                     ...w,
//                     webinar_number: index + 1
//                 }));

//                 setWebinars(normalizedWebinars);

//                 const latest = normalizedWebinars[normalizedWebinars.length - 1];
//                 setFilters(prev => ({
//                     ...prev,
//                     webinar: `webinar-${latest.webinar_number}`
//                 }));
//             }
//         } catch (error) {
//             console.error('Error fetching webinars:', error);
//         }
//     };

//     const fetchAllLeads = async () => {
//         try {
//             setLoading(true);

//             const response = await fetch(
//                 'https://campus.internshipstudio.com/api/webinars/list.php'
//             );
//             const data = await response.json();

//             if (data.success && data.data.length > 0) {
//                 const sorted = [...data.data].sort(
//                     (a, b) => new Date(a.webinar_date) - new Date(b.webinar_date)
//                 );

//                 const webinarMap = {};
//                 sorted.forEach((w, index) => {
//                     webinarMap[w.webinar_date] = index + 1;
//                 });

//                 const allLeadsPromises = sorted.map(webinar =>
//                     fetch(
//                         `https://campus.internshipstudio.com/api/webinars/details.php?webinar_date=${webinar.webinar_date}`
//                     )
//                         .then(res => res.json())
//                         .then(leadData => {
//                             if (leadData.success) {
//                                 return leadData.data.map(lead => ({
//                                     ...lead,
//                                     candidate_id: lead.id,
//                                     webinar_id: `webinar-${webinarMap[webinar.webinar_date]}`,
//                                     webinar_display: `Webinar-${webinarMap[webinar.webinar_date]}`
//                                 }));
//                             }
//                             return [];
//                         })
//                 );

//                 const allLeads = (await Promise.all(allLeadsPromises)).flat();
//                 setLeads(allLeads);
//             }
//         } catch (error) {
//             console.error('Error fetching leads:', error);
//             showToast('Failed to fetch leads', 'error');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const fetchAssignedLeads = async () => {
//         try {
//             setLoading(true);

//             const response = await fetch(
//                 `https://campus.internshipstudio.com/api/counsellors/get_assigned_leads.php?counsellor_id=${counsellorId}`,
//                 {
//                     headers: {
//                         'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
//                     }
//                 }
//             );

//             const data = await response.json();

//             if (data.success && data.data.length > 0) {
//                 const leadsWithWebinar = data.data.map(lead => ({
//                     ...lead,
//                     webinar_display: lead.webinar_id.replace('webinar-', 'Webinar-')
//                 }));

//                 setLeads(leadsWithWebinar);

//                 const assignedIds = new Set(
//                     leadsWithWebinar.map(lead => lead.candidate_id)
//                 );
//                 setSelectedLeads(assignedIds);

//                 const assignedWebinar = leadsWithWebinar[0]?.webinar_id;
//                 if (assignedWebinar) {
//                     setFilters(prev => ({
//                         ...prev,
//                         webinar: assignedWebinar
//                     }));
//                 }
//             }
//         } catch (error) {
//             console.error('Error fetching assigned leads:', error);
//             showToast('Failed to fetch assigned leads', 'error');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleSelectAll = (e) => {
//         const pageIds = paginatedLeads.map(
//             lead => lead.candidate_id || lead.id
//         );

//         const newSelected = new Set(selectedLeads);

//         if (e.target.checked) {
//             pageIds.forEach(id => newSelected.add(id));
//         } else {
//             pageIds.forEach(id => newSelected.delete(id));
//         }

//         setSelectedLeads(newSelected);
//     };

//     const handleSelectLead = (leadId) => {
//         const newSelected = new Set(selectedLeads);
//         if (newSelected.has(leadId)) {
//             newSelected.delete(leadId);
//         } else {
//             newSelected.add(leadId);
//         }
//         setSelectedLeads(newSelected);
//     };

//     const validateRange = (from, to) => {
//         const currentRange =
//             idRanges[filters.webinar] ||
//             idRanges[`webinar-${filters.webinar}`];

//         console.log('currentRange: ', currentRange);
//         if (!currentRange) return 'No range data available for this webinar';

//         const fromNum = parseInt(from);
//         const toNum = parseInt(to);

//         if (isNaN(fromNum) || isNaN(toNum)) {
//             return 'Please enter valid numbers';
//         }

//         if (fromNum < currentRange.min_id || fromNum > currentRange.max_id) {
//             return `From ID must be between ${currentRange.min_id} and ${currentRange.max_id}`;
//         }

//         if (toNum < currentRange.min_id || toNum > currentRange.max_id) {
//             return `To ID must be between ${currentRange.min_id} and ${currentRange.max_id}`;
//         }

//         if (fromNum >= toNum) {
//             return 'From ID must be less than To ID';
//         }

//         return '';
//     };

//     const handleSelectByRange = () => {
//         const error = validateRange(fromId, toId);
//         if (error) {
//             setRangeError(error);
//             return;
//         }

//         setRangeError('');
//         const fromNum = parseInt(fromId);
//         const toNum = parseInt(toId);

//         const leadsInRange = filteredLeads.filter(lead => {
//             const leadId = lead.candidate_id || lead.id;
//             return leadId >= fromNum && leadId <= toNum;
//         });

//         const newSelected = new Set(selectedLeads);
//         leadsInRange.forEach(lead => {
//             newSelected.add(lead.candidate_id || lead.id);
//         });

//         setSelectedLeads(newSelected);
//         showToast(`${leadsInRange.length} leads selected from range`, 'success');
//     };

//     const handleSave = async () => {
//         if (selectedLeads.size === 0) {
//             showToast('Please select at least one lead', 'error');
//             return;
//         }

//         if (filters.webinar === 'all') {
//             showToast('Please select a specific webinar', 'error');
//             return;
//         }

//         setSaving(true);

//         try {
//             if (mode === 'assign') {
//                 const response = await fetch('https://campus.internshipstudio.com/api/counsellors/assign_leads.php', {
//                     method: 'POST',
//                     headers: {
//                         'Content-Type': 'application/json',
//                         'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
//                     },
//                     body: JSON.stringify({
//                         counsellor_id: counsellorId,
//                         candidate_ids: Array.from(selectedLeads),
//                         webinar_id: filters.webinar
//                     })
//                 });

//                 const data = await response.json();
//                 if (data.success) {
//                     showToast('Leads assigned successfully', 'success');
//                     setTimeout(() => onBack(), 1500);
//                 } else {
//                     showToast(data.message || 'Failed to assign leads', 'error');
//                 }
//             } else {
//                 const originalIds = new Set(leads.map(l => l.candidate_id));
//                 const toUnassign = [...originalIds].filter(id => !selectedLeads.has(id));
//                 const toAssign = [...selectedLeads].filter(id => !originalIds.has(id));

//                 if (toUnassign.length > 0) {
//                     await fetch('https://campus.internshipstudio.com/api/counsellors/unassign_leads.php', {
//                         method: 'POST',
//                         headers: {
//                             'Content-Type': 'application/json',
//                             'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
//                         },
//                         body: JSON.stringify({
//                             counsellor_id: counsellorId,
//                             candidate_ids: toUnassign
//                         })
//                     });
//                 }

//                 if (toAssign.length > 0) {
//                     await fetch('https://campus.internshipstudio.com/api/counsellors/assign_leads.php', {
//                         method: 'POST',
//                         headers: {
//                             'Content-Type': 'application/json',
//                             'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
//                         },
//                         body: JSON.stringify({
//                             counsellor_id: counsellorId,
//                             candidate_ids: toAssign,
//                             webinar_id: filters.webinar
//                         })
//                     });
//                 }

//                 showToast('Leads updated successfully', 'success');
//                 setTimeout(() => onBack(), 1500);
//             }
//         } catch (error) {
//             console.error('Error saving leads:', error);
//             showToast('Failed to save leads', 'error');
//         } finally {
//             setSaving(false);
//         }
//     };

//     const filteredLeads = leads.filter(lead => {
//         const matchesWebinar = filters.webinar === 'all' ||
//             (lead.webinar_id || lead.webinar_display?.toLowerCase().replace('webinar-', 'webinar-')) === filters.webinar;
//         const matchesConfirmed = filters.confirmed === 'all' ||
//             (filters.confirmed === 'yes' ? lead.confirmed === 1 : lead.confirmed === 0);
//         const matchesAttended = filters.attended === 'all' ||
//             (filters.attended === 'yes' ? lead.attended === 1 : lead.attended === 0);
//         const matchesConverted = filters.converted === 'all' ||
//             (filters.converted === 'yes' ? lead.converted === 1 : lead.converted === 0);
//         const matchesSearch = searchTerm === '' ||
//             lead.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//             lead.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//             lead.email?.toLowerCase().includes(searchTerm.toLowerCase());

//         return matchesWebinar && matchesConfirmed && matchesAttended && matchesConverted && matchesSearch;
//     });

//     const totalPages = Math.ceil(filteredLeads.length / perPage);

//     const paginatedLeads = filteredLeads.slice(
//         (currentPage - 1) * perPage,
//         currentPage * perPage
//     );

//     const currentRange =
//         idRanges[filters.webinar] ||
//         idRanges[`webinar-${filters.webinar}`];


//     if (loading) {
//         return (
//             <div className="flex items-center justify-center h-96">
//                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
//             </div>
//         );
//     }

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30 p-6">
//             <div className="max-w-7xl mx-auto">
//                 <div className="mb-6">
//                     <button
//                         onClick={onBack}
//                         className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-4 font-medium"
//                     >
//                         <ArrowLeft className="w-5 h-5" />
//                         Back to Counsellors
//                     </button>
//                     <h1 className="text-3xl font-bold text-gray-900">
//                         {mode === 'assign' ? 'Assign Leads' : 'Edit Assigned Leads'}
//                     </h1>
//                     <p className="text-gray-600 mt-1">
//                         Select leads to {mode === 'assign' ? 'assign' : 'modify assignment'}
//                     </p>
//                 </div>

//                 {/* ID Range Selection Card */}
//                 {filters.webinar !== 'all' && currentRange && (
//                     <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl shadow-md p-6 mb-6 border-2 border-indigo-200">
//                         <div className="flex items-center gap-2 mb-4">
//                             <Hash className="w-5 h-5 text-indigo-600" />
//                             <h3 className="text-lg font-bold text-gray-900">Select Leads by ID Range</h3>
//                         </div>

//                         <div className="bg-white rounded-lg p-4 mb-4 border border-indigo-100">
//                             <p className="text-sm text-gray-600 mb-2">Available ID Range for this webinar:</p>
//                             <div className="flex items-center gap-4">
//                                 <div className="bg-indigo-100 px-4 py-2 rounded-lg">
//                                     <span className="text-xs text-indigo-600 font-semibold">MIN ID</span>
//                                     <p className="text-2xl font-bold text-indigo-700">{currentRange.min_id}</p>
//                                 </div>
//                                 <div className="text-gray-400">to</div>
//                                 <div className="bg-purple-100 px-4 py-2 rounded-lg">
//                                     <span className="text-xs text-purple-600 font-semibold">MAX ID</span>
//                                     <p className="text-2xl font-bold text-purple-700">{currentRange.max_id}</p>
//                                 </div>
//                                 <div className="ml-auto bg-gray-100 px-4 py-2 rounded-lg">
//                                     <span className="text-xs text-gray-600 font-semibold">TOTAL</span>
//                                     <p className="text-2xl font-bold text-gray-700">{currentRange.total_count}</p>
//                                 </div>
//                             </div>
//                         </div>

//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                             <div>
//                                 <label className="block text-sm font-semibold text-gray-700 mb-2">From ID</label>
//                                 <input
//                                     type="number"
//                                     value={fromId}
//                                     onChange={(e) => {
//                                         setFromId(e.target.value);
//                                         setRangeError('');
//                                     }}
//                                     min={currentRange.min_id}
//                                     max={currentRange.max_id}
//                                     placeholder={`Min: ${currentRange.min_id}`}
//                                     className="w-full px-4 py-3 border-2 border-indigo-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none font-mono text-lg"
//                                 />
//                             </div>

//                             <div>
//                                 <label className="block text-sm font-semibold text-gray-700 mb-2">To ID</label>
//                                 <input
//                                     type="number"
//                                     value={toId}
//                                     onChange={(e) => {
//                                         setToId(e.target.value);
//                                         setRangeError('');
//                                     }}
//                                     min={currentRange.min_id}
//                                     max={currentRange.max_id}
//                                     placeholder={`Max: ${currentRange.max_id}`}
//                                     className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none font-mono text-lg"
//                                 />
//                             </div>

//                             <div className="flex items-end">
//                                 <button
//                                     onClick={handleSelectByRange}
//                                     disabled={!fromId || !toId}
//                                     className="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
//                                 >
//                                     Select Range
//                                 </button>
//                             </div>
//                         </div>

//                         {rangeError && (
//                             <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
//                                 <p className="text-sm text-red-600 font-medium">{rangeError}</p>
//                             </div>
//                         )}
//                     </div>
//                 )}

//                 <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border border-gray-200">
//                     <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-2">Webinar</label>
//                             <select
//                                 value={filters.webinar}
//                                 onChange={(e) => setFilters({ ...filters, webinar: e.target.value })}
//                                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//                             >
//                                 {webinars.map((webinar) => (
//                                     <option key={webinar.webinar_number} value={`webinar-${webinar.webinar_number}`}>
//                                         Webinar-{webinar.webinar_number}
//                                     </option>
//                                 ))}
//                             </select>
//                         </div>

//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-2">Confirmed</label>
//                             <select
//                                 value={filters.confirmed}
//                                 onChange={(e) => setFilters({ ...filters, confirmed: e.target.value })}
//                                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//                             >
//                                 <option value="all">All</option>
//                                 <option value="yes">Confirmed</option>
//                                 <option value="no">Not Confirmed</option>
//                             </select>
//                         </div>

//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-2">Attended</label>
//                             <select
//                                 value={filters.attended}
//                                 onChange={(e) => setFilters({ ...filters, attended: e.target.value })}
//                                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//                             >
//                                 <option value="all">All</option>
//                                 <option value="yes">Attended</option>
//                                 <option value="no">Not Attended</option>
//                             </select>
//                         </div>

//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-2">Converted</label>
//                             <select
//                                 value={filters.converted}
//                                 onChange={(e) => setFilters({ ...filters, converted: e.target.value })}
//                                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//                             >
//                                 <option value="all">All</option>
//                                 <option value="yes">Converted</option>
//                                 <option value="no">Not Converted</option>
//                             </select>
//                         </div>

//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
//                             <div className="relative">
//                                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                                 <input
//                                     type="text"
//                                     value={searchTerm}
//                                     onChange={(e) => setSearchTerm(e.target.value)}
//                                     placeholder="Search leads..."
//                                     className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//                                 />
//                             </div>
//                         </div>
//                     </div>

//                     <div className="mt-4 flex items-center justify-between">
//                         <p className="text-sm text-gray-600">
//                             Showing <span className="font-semibold text-indigo-600">{filteredLeads.length}</span> leads
//                             {selectedLeads.size > 0 && (
//                                 <span> • <span className="font-semibold text-green-600">{selectedLeads.size}</span> selected</span>
//                             )}
//                         </p>

//                         <button
//                             onClick={handleSave}
//                             disabled={saving || selectedLeads.size === 0}
//                             className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg hover:from-indigo-700 hover:to-indigo-800 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
//                         >
//                             <Save className="w-5 h-5" />
//                             {saving ? 'Saving...' : mode === 'assign' ? 'Assign Selected Leads' : 'Save Changes'}
//                         </button>
//                     </div>
//                 </div>

//                 <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
//                     <div className="flex items-center gap-2">
//                         <span className="text-sm text-gray-600">Per page:</span>
//                         <select
//                             value={perPage}
//                             onChange={(e) => setPerPage(Number(e.target.value))}
//                             className="border rounded px-2 py-1 text-sm"
//                         >
//                             {[10, 25, 50, 100].map(n => (
//                                 <option key={n} value={n}>{n}</option>
//                             ))}
//                         </select>
//                     </div>

//                     <div className="flex items-center gap-2">
//                         <button
//                             disabled={currentPage === 1}
//                             onClick={() => setCurrentPage(p => p - 1)}
//                             className="px-3 py-1 border rounded disabled:opacity-50"
//                         >
//                             Prev
//                         </button>

//                         <span className="text-sm text-gray-600">
//                             Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
//                         </span>

//                         <button
//                             disabled={currentPage === totalPages}
//                             onClick={() => setCurrentPage(p => p + 1)}
//                             className="px-3 py-1 border rounded disabled:opacity-50"
//                         >
//                             Next
//                         </button>
//                     </div>
//                 </div>

//                 <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
//                     <div className="overflow-x-auto">
//                         <table className="w-full">
//                             <thead className="bg-gradient-to-r from-indigo-600 to-indigo-700">
//                                 <tr>
//                                     <th className="px-6 py-4">
//                                         <input
//                                             type="checkbox"
//                                             checked={
//                                                 paginatedLeads.length > 0 &&
//                                                 paginatedLeads.every(lead =>
//                                                     selectedLeads.has(lead.candidate_id || lead.id)
//                                                 )
//                                             }
//                                             onChange={handleSelectAll}
//                                             className="w-5 h-5 text-indigo-600 rounded"
//                                         />
//                                     </th>
//                                     <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase">ID</th>
//                                     <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase">Name</th>
//                                     <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase">Email</th>
//                                     <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase">Phone</th>
//                                     <th className="px-6 py-4 text-left text-xs font-semibold text-white uppercase">Webinar</th>
//                                     <th className="px-6 py-4 text-center text-xs font-semibold text-white uppercase">Status</th>
//                                 </tr>
//                             </thead>
//                             <tbody className="divide-y divide-gray-200">
//                                 {paginatedLeads.map((lead) => {
//                                     const leadId = lead.candidate_id || lead.id;
//                                     return (
//                                         <tr key={leadId} className="hover:bg-indigo-50/50">
//                                             <td className="px-6 py-4">
//                                                 <input
//                                                     type="checkbox"
//                                                     checked={selectedLeads.has(leadId)}
//                                                     onChange={() => handleSelectLead(leadId)}
//                                                     className="w-5 h-5 text-indigo-600 rounded"
//                                                 />
//                                             </td>
//                                             <td className="px-6 py-4">
//                                                 <span className="font-mono text-sm font-semibold text-indigo-600">
//                                                     #{leadId}
//                                                 </span>
//                                             </td>
//                                             <td className="px-6 py-4">
//                                                 <div className="font-medium text-gray-900">
//                                                     {lead.first_name} {lead.last_name}
//                                                 </div>
//                                             </td>
//                                             <td className="px-6 py-4 text-sm text-gray-700">{lead.email}</td>
//                                             <td className="px-6 py-4 text-sm text-gray-700">{lead.mobile_number}</td>
//                                             <td className="px-6 py-4">
//                                                 <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
//                                                     {lead.webinar_display || lead.webinar_id}
//                                                 </span>
//                                             </td>
//                                             <td className="px-6 py-4">
//                                                 <div className="flex gap-2 justify-center">
//                                                     {lead.confirmed === 1 && (
//                                                         <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold">Confirmed</span>
//                                                     )}
//                                                     {lead.attended === 1 && (
//                                                         <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold">Attended</span>
//                                                     )}
//                                                     {lead.converted === 1 && (
//                                                         <span className="px-2 py-1 bg-pink-100 text-pink-700 rounded text-xs font-semibold">Converted</span>
//                                                     )}
//                                                 </div>
//                                             </td>
//                                         </tr>
//                                     );
//                                 })}
//                             </tbody>
//                         </table>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default AssignLeads;
















import React, { useState, useEffect } from 'react';
import { ArrowLeft, Search, Save, Hash, Filter } from 'lucide-react';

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
    const [rangeFilteredIds, setRangeFilteredIds] = useState(null);
    // null = no range applied

    const [editWebinar, setEditWebinar] = useState(null);
    const [assignedWebinarDate, setAssignedWebinarDate] = useState(null);


    const [perPage, setPerPage] = useState(25);
    const [searchTerm, setSearchTerm] = useState('');
    const [saving, setSaving] = useState(false);

    // ID range selection states
    const [idRanges, setIdRanges] = useState({});
    const [fromId, setFromId] = useState('');
    const [toId, setToId] = useState('');
    const [rangeError, setRangeError] = useState('');

    useEffect(() => {
        if (mode === 'edit') {
            fetchAssignedLeads();
        } else {
            fetchAllLeads();
        }
        fetchWebinars();
        fetchIdRanges();
    }, [counsellorId, mode]);

    useEffect(() => {
        setCurrentPage(1);
    }, [filters, searchTerm, perPage]);

    // useEffect(() => {
    //     setFromId('');
    //     setToId('');
    //     setRangeError('');
    // }, [filters.webinar]);
    useEffect(() => {
        setFromId('');
        setToId('');
        setRangeError('');
        setRangeFilteredIds(null); // ✅ reset table
    }, [filters.webinar]);


    useEffect(() => {
        console.log("filters.webinar:", filters.webinar);
        console.log("idRanges keys:", Object.keys(idRanges));
        console.log("currentRange:", currentRange);
    }, [filters.webinar, idRanges]);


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

    const fetchIdRanges = async () => {
        try {
            const response = await fetch('https://campus.internshipstudio.com/api/webinars/id_ranges.php');
            const data = await response.json();
            if (data.success) {
                setIdRanges(data.data);
            }
        } catch (error) {
            console.error('Error fetching ID ranges:', error);
        }
    };

    // const fetchWebinars = async () => {
    //     try {
    //         const response = await fetch('https://campus.internshipstudio.com/api/webinars/list.php'),
    //         const data = await response.json();

    //         if (data.success && data.data.length > 0) {
    //             const sorted = [...data.data].sort(
    //                 (a, b) => new Date(a.webinar_date) - new Date(b.webinar_date)
    //             );

    //             const normalizedWebinars = sorted.map((w, index) => ({
    //                 ...w,
    //                 webinar_number: index + 1
    //             }));

    //             setWebinars(normalizedWebinars);

    //             const latest = normalizedWebinars[normalizedWebinars.length - 1];
    //             setFilters(prev => ({
    //                 ...prev,
    //                 webinar: `webinar-${latest.webinar_number}`
    //             }));
    //         }
    //     } catch (error) {
    //         console.error('Error fetching webinars:', error);
    //     }
    // };

    const fetchWebinars = async () => {
        try {
            const response = await fetch(
                'https://campus.internshipstudio.com/api/webinars/list.php',
                {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
                    }
                }
            );

            const data = await response.json();

            if (data.success && data.data.length > 0) {
                // sort by date (oldest → newest)
                const sorted = [...data.data].sort(
                    (a, b) => new Date(a.webinar_date) - new Date(b.webinar_date)
                );

                // normalize webinar numbers
                const normalizedWebinars = sorted.map((w, index) => ({
                    ...w,
                    webinar_number: index + 1
                }));

                setWebinars(normalizedWebinars);

                // set latest webinar as default filter
                const latest = normalizedWebinars[normalizedWebinars.length - 1];
                setFilters(prev => ({
                    ...prev,
                    webinar: `webinar-${latest.webinar_number}`
                }));
            }
        } catch (error) {
            console.error('Error fetching webinars:', error);
        }
    };


    // const fetchAllLeads = async () => {
    //     try {
    //         setLoading(true);
    //         const response = await fetch('https://campus.internshipstudio.com/api/webinars/list.php');
    //         const data = await response.json();

    //         if (data.success && data.data.length > 0) {
    //             const sorted = [...data.data].sort(
    //                 (a, b) => new Date(a.webinar_date) - new Date(b.webinar_date)
    //             );

    //             const webinarMap = {};
    //             sorted.forEach((w, index) => {
    //                 webinarMap[w.webinar_date] = index + 1;
    //             });

    //             const allLeadsPromises = sorted.map(webinar =>
    //                 fetch(`https://campus.internshipstudio.com/api/webinars/details.php?webinar_date=${webinar.webinar_date}`)
    //                     .then(res => res.json())
    //                     .then(leadData => {
    //                         if (leadData.success) {
    //                             return leadData.data.map(lead => ({
    //                                 ...lead,
    //                                 candidate_id: lead.id,
    //                                 webinar_id: `webinar-${webinarMap[webinar.webinar_date]}`,
    //                                 webinar_display: `Webinar-${webinarMap[webinar.webinar_date]}`
    //                             }));
    //                         }
    //                         return [];
    //                     })
    //             );

    //             const allLeads = (await Promise.all(allLeadsPromises)).flat();
    //             setLeads(allLeads);
    //         }
    //     } catch (error) {
    //         console.error('Error fetching leads:', error);
    //         showToast('Failed to fetch leads', 'error');
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    const fetchAllLeads = async () => {
        try {
            setLoading(true);

            const token = localStorage.getItem('tpo_token');

            // 1️⃣ Fetch webinar list (with header)
            const response = await fetch(
                'https://campus.internshipstudio.com/api/webinars/list.php',
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (data.success && data.data.length > 0) {
                // sort webinars by date (oldest → newest)
                const sorted = [...data.data].sort(
                    (a, b) => new Date(a.webinar_date) - new Date(b.webinar_date)
                );

                // create webinar_date → webinar_number map
                const webinarMap = {};
                sorted.forEach((w, index) => {
                    webinarMap[w.webinar_date] = index + 1;
                });

                // 2️⃣ Fetch leads for each webinar (with header)
                const allLeadsPromises = sorted.map(webinar =>
                    fetch(
                        `https://campus.internshipstudio.com/api/webinars/details.php?webinar_date=${encodeURIComponent(webinar.webinar_date)}`,
                        {
                            headers: {
                                'Authorization': `Bearer ${token}`
                            }
                        }
                    )
                        .then(res => res.json())
                        .then(leadData => {
                            if (leadData.success) {
                                return leadData.data.map(lead => ({
                                    ...lead,
                                    candidate_id: lead.id,
                                    webinar_id: `webinar-${webinarMap[webinar.webinar_date]}`,
                                    // webinar_display: `Webinar-${webinarMap[webinar.webinar_date]}`
                                    webinar_display: webinar.display_name,


                                }));
                            }
                            return [];
                        })
                );

                const allLeads = (await Promise.all(allLeadsPromises)).flat();
                setLeads(allLeads);
            }
        } catch (error) {
            console.error('Error fetching leads:', error);
            showToast('Failed to fetch leads', 'error');
        } finally {
            setLoading(false);
        }
    };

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
                // const leadsWithWebinar = data.data.map(lead => ({
                //     ...lead,
                //     webinar_display: lead.webinar_id.replace('webinar-', 'Webinar-')
                // }));

                // setLeads(leadsWithWebinar);
                // const assignedIds = new Set(leadsWithWebinar.map(lead => lead.candidate_id));
                // setSelectedLeads(assignedIds);

                // // const assignedWebinar = leadsWithWebinar[0]?.webinar_id;
                // // if (assignedWebinar) {
                // //     setFilters(prev => ({ ...prev, webinar: assignedWebinar }));
                // // }
                // const assignedWebinar = leadsWithWebinar[0]?.webinar_id;
                // if (assignedWebinar) {
                //     setFilters(prev => ({ ...prev, webinar: assignedWebinar }));
                //     setEditWebinar(assignedWebinar); // ✅ ADD THIS LINE
                // }

                const leadsWithWebinar = data.data.map(lead => ({
                    ...lead,
                    // webinar_display: lead.webinar_id.replace('webinar-', 'Webinar-')
                    webinar_display: lead.webinar_title
                }));

                setLeads(leadsWithWebinar);
                setSelectedLeads(new Set(leadsWithWebinar.map(l => l.candidate_id)));

                // ✅ ADD THIS
                setAssignedWebinarDate(leadsWithWebinar[0]?.webinar_date);

                // keep this
                const assignedWebinar = leadsWithWebinar[0]?.webinar_id;
                if (assignedWebinar) {
                    setFilters(prev => ({ ...prev, webinar: assignedWebinar }));
                    setEditWebinar(assignedWebinar);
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
        const pageIds = paginatedLeads.map(lead => lead.candidate_id || lead.id);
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

    const validateRange = (from, to) => {
        // const currentRange = idRanges[filters.webinar];
        const currentRange =
            idRanges[filters.webinar] ||
            idRanges[`webinar-${filters.webinar}`];

        if (!currentRange) return 'No range data available for this webinar';

        const fromNum = parseInt(from);
        const toNum = parseInt(to);

        if (isNaN(fromNum) || isNaN(toNum)) {
            return 'Please enter valid numbers';
        }

        if (fromNum < currentRange.min_id || fromNum > currentRange.max_id) {
            return `From ID must be between ${currentRange.min_id} and ${currentRange.max_id}`;
        }

        if (toNum < currentRange.min_id || toNum > currentRange.max_id) {
            return `To ID must be between ${currentRange.min_id} and ${currentRange.max_id}`;
        }

        if (fromNum >= toNum) {
            return 'From ID must be less than To ID';
        }

        return '';
    };

    // const handleSelectByRange = () => {
    //     const error = validateRange(fromId, toId);
    //     if (error) {
    //         setRangeError(error);
    //         return;
    //     }

    //     setRangeError('');
    //     const fromNum = parseInt(fromId);
    //     const toNum = parseInt(toId);

    //     const leadsInRange = filteredLeads.filter(lead => {
    //         const leadId = lead.candidate_id || lead.id;
    //         return leadId >= fromNum && leadId <= toNum;
    //     });

    //     const newSelected = new Set(selectedLeads);
    //     leadsInRange.forEach(lead => {
    //         newSelected.add(lead.candidate_id || lead.id);
    //     });

    //     setSelectedLeads(newSelected);
    //     showToast(`${leadsInRange.length} leads selected from range`, 'success');
    // };

    const handleSelectByRange = () => {
        const error = validateRange(fromId, toId);
        if (error) {
            setRangeError(error);
            return;
        }

        setRangeError('');
        const fromNum = parseInt(fromId);
        const toNum = parseInt(toId);

        const leadsInRange = filteredLeads.filter(lead => {
            const leadId = lead.candidate_id || lead.id;
            return leadId >= fromNum && leadId <= toNum;
        });

        // ✅ Auto-select
        const selectedIds = new Set(
            leadsInRange.map(l => l.candidate_id || l.id)
        );
        setSelectedLeads(selectedIds);

        // ✅ IMPORTANT: restrict rendering to only these IDs
        setRangeFilteredIds(selectedIds);

        setCurrentPage(1);

        showToast(`${leadsInRange.length} leads selected from range`, 'success');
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
    const displayLeads = rangeFilteredIds
        ? filteredLeads.filter(lead =>
            rangeFilteredIds.has(lead.candidate_id || lead.id)
        )
        : filteredLeads;

    const sortedLeads = [...displayLeads].sort((a, b) => {
        const idA = a.candidate_id || a.id;
        const idB = b.candidate_id || b.id;
        return idA - idB; // ascending
    });


    const totalPages = Math.ceil(sortedLeads.length / perPage);

    const paginatedLeads = sortedLeads.slice(
        (currentPage - 1) * perPage,
        currentPage * perPage
    );


    // const totalPages = Math.ceil(filteredLeads.length / perPage);
    // const paginatedLeads = filteredLeads.slice((currentPage - 1) * perPage, currentPage * perPage);
    // const currentRange = idRanges[filters.webinar];
    // const currentRange =
    //     idRanges[filters.webinar] ||
    //     idRanges[`webinar-${filters.webinar}`];
    const activeWebinar =
        mode === 'edit'
            ? editWebinar
            : filters.webinar;

    const currentRange =
        idRanges[activeWebinar] ||
        idRanges[`webinar-${activeWebinar}`];


    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }




    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/20 to-purple-50/20 p-4">
            <div className="max-w-[1400px] mx-auto">
                {/* Compact Header */}
                <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onBack}
                            className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium text-sm"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back
                        </button>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                {mode === 'assign' ? 'Assign Leads' : 'Edit Assigned Leads'}
                            </h1>
                        </div>
                    </div>
                    <button
                        onClick={handleSave}
                        disabled={saving || selectedLeads.size === 0}
                        className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed text-sm font-semibold"
                    >
                        <Save className="w-4 h-4" />
                        {saving ? 'Saving...' : 'Assign Selected Leads'}
                    </button>
                </div>

                {/* Filters + ID Range + Stats - Single Card */}
                <div className="bg-white rounded-lg shadow-md border border-gray-200 p-4 mb-3">
                    {/* Top Row: Filters */}
                    <div className="grid grid-cols-7 gap-3 mb-3">
                        <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Webinar</label>
                            <select
                                value={filters.webinar}
                                onChange={(e) => setFilters({ ...filters, webinar: e.target.value })}
                                className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                            >
                                {webinars.map((webinar) => (
                                    <option key={webinar.webinar_number} value={`webinar-${webinar.webinar_number}`}>
                                        Webinar-{webinar.webinar_number}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Confirmed</label>
                            <select
                                value={filters.confirmed}
                                onChange={(e) => setFilters({ ...filters, confirmed: e.target.value })}
                                className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                            >
                                <option value="all">All</option>
                                <option value="yes">Yes</option>
                                <option value="no">No</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Attended</label>
                            <select
                                value={filters.attended}
                                onChange={(e) => setFilters({ ...filters, attended: e.target.value })}
                                className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                            >
                                <option value="all">All</option>
                                <option value="yes">Yes</option>
                                <option value="no">No</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Converted</label>
                            <select
                                value={filters.converted}
                                onChange={(e) => setFilters({ ...filters, converted: e.target.value })}
                                className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                            >
                                <option value="all">All</option>
                                <option value="yes">Yes</option>
                                <option value="no">No</option>
                            </select>
                        </div>

                        <div className="col-span-2">
                            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Search</label>
                            <div className="relative">
                                <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Search by name or email..."
                                    className="w-full pl-9 pr-3 py-1.5 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Per Page</label>
                            <select
                                value={perPage}
                                onChange={(e) => setPerPage(Number(e.target.value))}
                                className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                            >
                                {[10, 25, 50, 100].map(n => (
                                    <option key={n} value={n}>{n}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Bottom Row: ID Range Selection */}
                    {/* {filters.webinar !== 'all' && currentRange && ( */}
                    {mode !== 'edit' && filters.webinar !== 'all' && currentRange && (
                        <div className="flex items-center justify-between gap-4 p-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
                            <div className="flex items-center gap-3">
                                <Hash className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                                <span className="text-xs font-bold text-gray-800">ID Range:</span>
                                <div className="flex items-center gap-2">
                                    <span className="px-2.5 py-1 bg-indigo-100 text-indigo-700 rounded font-mono text-xs font-bold">
                                        {/* {currentRange.min_id - 36} */}
                                        {currentRange.min_id}
                                    </span>
                                    <span className="text-gray-400 text-xs">to</span>
                                    <span className="px-2.5 py-1 bg-purple-100 text-purple-700 rounded font-mono text-xs font-bold">
                                        {currentRange.max_id -36}
                                    </span>
                                    <span className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded text-xs font-semibold ml-1">
                                        Total: {currentRange.total_count}
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    value={fromId}
                                    onChange={(e) => {
                                        setFromId(e.target.value);
                                        setRangeError('');
                                    }}
                                    min={currentRange.min_id}
                                    max={currentRange.max_id}
                                    placeholder="From"
                                    className="w-20 px-2.5 py-1.5 border-2 border-indigo-300 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none text-sm font-mono"
                                />
                                <span className="text-gray-400 text-xs">to</span>
                                <input
                                    type="number"
                                    value={toId}
                                    onChange={(e) => {
                                        setToId(e.target.value);
                                        setRangeError('');
                                    }}
                                    min={currentRange.min_id}
                                    max={currentRange.max_id}
                                    placeholder="To"
                                    className="w-20 px-2.5 py-1.5 border-2 border-purple-300 rounded-md focus:ring-2 focus:ring-purple-500 outline-none text-sm font-mono"
                                />
                                <button
                                    onClick={handleSelectByRange}
                                    disabled={!fromId || !toId}
                                    className="px-4 py-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-md hover:from-indigo-700 hover:to-purple-700 transition-all shadow disabled:opacity-50 disabled:cursor-not-allowed text-xs font-semibold whitespace-nowrap"
                                >
                                    Select Range
                                </button>
                            </div>

                            {rangeError && (
                                <div className="absolute mt-1 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-600">
                                    {rangeError}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Stats Row */}
                    <div className="mt-3 pt-3 border-t flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <span className="text-xs text-gray-600">
                                Showing <span className="font-bold text-indigo-600">{filteredLeads.length}</span> leads
                            </span>
                            {selectedLeads.size > 0 && (
                                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                                    {selectedLeads.size} Selected
                                </span>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(p => p - 1)}
                                className="px-3 py-1 text-xs border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                            >
                                Prev
                            </button>
                            <span className="text-xs text-gray-600 px-2">
                                Page <strong>{currentPage}</strong> of <strong>{totalPages || 1}</strong>
                            </span>
                            <button
                                disabled={currentPage === totalPages || totalPages === 0}
                                onClick={() => setCurrentPage(p => p + 1)}
                                className="px-3 py-1 text-xs border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                </div>

                {/* Compact Table */}
                <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gradient-to-r from-indigo-600 to-purple-600">
                                <tr>
                                    <th className="px-3 py-2 w-10">
                                        <input
                                            type="checkbox"
                                            checked={
                                                paginatedLeads.length > 0 &&
                                                paginatedLeads.every(lead =>
                                                    selectedLeads.has(lead.candidate_id || lead.id)
                                                )
                                            }
                                            onChange={handleSelectAll}
                                            className="w-4 h-4 text-indigo-600 rounded cursor-pointer"
                                        />
                                    </th>
                                    <th className="px-3 py-2 text-left text-xs font-bold text-white uppercase tracking-wider">ID</th>
                                    <th className="px-3 py-2 text-left text-xs font-bold text-white uppercase tracking-wider">Name</th>
                                    <th className="px-3 py-2 text-left text-xs font-bold text-white uppercase tracking-wider">Email</th>
                                    <th className="px-3 py-2 text-left text-xs font-bold text-white uppercase tracking-wider">Phone</th>
                                    <th className="px-3 py-2 text-left text-xs font-bold text-white uppercase tracking-wider">Webinar</th>
                                    <th className="px-3 py-2 text-center text-xs font-bold text-white uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {paginatedLeads.map((lead) => {
                                    const leadId = lead.candidate_id || lead.id;
                                    return (
                                        <tr key={leadId} className="hover:bg-indigo-50/30 transition-colors">
                                            <td className="px-3 py-2">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedLeads.has(leadId)}
                                                    onChange={() => handleSelectLead(leadId)}
                                                    className="w-4 h-4 text-indigo-600 rounded cursor-pointer"
                                                />
                                            </td>
                                            <td className="px-3 py-2 whitespace-nowrap">
                                                <span className="text-xs font-mono font-bold text-indigo-600">
                                                    {/* #{leadId - 36} */}
                                                    #{leadId}
                                                </span>
                                            </td>
                                            <td className="px-3 py-2 whitespace-nowrap">
                                                <div className="text-sm font-medium text-gray-900">
                                                    {lead.first_name} {lead.last_name}
                                                </div>
                                            </td>
                                            <td className="px-3 py-2">
                                                <div className="text-xs text-gray-700">{lead.email}</div>
                                            </td>
                                            <td className="px-3 py-2 whitespace-nowrap">
                                                <div className="text-xs text-gray-700">{lead.mobile_number}</div>
                                            </td>
                                            <td className="px-3 py-2 whitespace-nowrap">
                                                {/* <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded text-xs font-bold">
                                                    {lead.webinar_display || lead.webinar_id}
                                                </span> */}
                                                <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded text-xs font-bold">
                                                    {lead.webinar_display || 'Untitled Webinar'}
                                                </span>

                                            </td>

                                            <td className="px-3 py-2">
                                                <div className="flex gap-1 justify-center">
                                                    {lead.confirmed === 1 && (
                                                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-bold" title="Confirmed">
                                                            C
                                                        </span>
                                                    )}
                                                    {lead.attended === 1 && (
                                                        <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs font-bold" title="Attended">
                                                            A
                                                        </span>
                                                    )}
                                                    {lead.converted === 1 && (
                                                        <span className="px-2 py-0.5 bg-pink-100 text-pink-700 rounded text-xs font-bold" title="Converted">
                                                            CV
                                                        </span>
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