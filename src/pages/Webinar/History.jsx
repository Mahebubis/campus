// import React, { useState, useEffect } from 'react';
// import { Calendar, User, Activity, Search } from 'lucide-react';

// const History = () => {
//     const [activities, setActivities] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [filter, setFilter] = useState('all');
//     const [searchTerm, setSearchTerm] = useState('');

//     useEffect(() => {
//         fetchHistory();
//     }, []);

//     const fetchHistory = async () => {
//         try {
//             setLoading(true);
//             const response = await fetch('https://campus.internshipstudio.com/api/counsellors/history.php', {
//                 headers: {
//                     'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
//                 }
//             });
//             const data = await response.json();

//             if (data.success) {
//                 setActivities(data.data || []);
//             }
//         } catch (error) {
//             console.error('Error fetching history:', error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const getActivityIcon = (type) => {
//         switch (type) {
//             case 'counsellor_created':
//                 return { icon: User, color: 'bg-green-100 text-green-600' };
//             case 'counsellor_deleted':
//                 return { icon: User, color: 'bg-red-100 text-red-600' };
//             case 'leads_assigned':
//                 return { icon: Activity, color: 'bg-blue-100 text-blue-600' };
//             default:
//                 return { icon: Activity, color: 'bg-gray-100 text-gray-600' };
//         }
//     };

//     const getActivityMessage = (activity) => {
//         const details = activity.activity_details ? JSON.parse(activity.activity_details) : {};

//         switch (activity.activity_type) {
//             case 'counsellor_created':
//                 return `Created counsellor: ${details.counsellor_name}`;
//             case 'counsellor_deleted':
//                 return `Deleted counsellor (ID: ${details.counsellor_id})`;
//             case 'leads_assigned':
//                 return `Assigned ${details.leads_count} leads for ${details.webinar_id}`;
//             default:
//                 return activity.activity_type.replace(/_/g, ' ');
//         }
//     };

//     const filteredActivities = activities.filter(activity => {
//         const matchesFilter = filter === 'all' || activity.activity_type === filter;
//         const matchesSearch = searchTerm === '' ||
//             getActivityMessage(activity).toLowerCase().includes(searchTerm.toLowerCase());
//         return matchesFilter && matchesSearch;
//     });

//     if (loading) {
//         return (
//             <div className="flex items-center justify-center h-96">
//                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
//             </div>
//         );
//     }

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30 p-6">
//             <div className="max-w-6xl mx-auto">
//                 <div className="mb-6">
//                     <h1 className="text-3xl font-bold text-gray-900">Activity History</h1>
//                     <p className="text-gray-600 mt-1">Track all counsellor management activities</p>
//                 </div>

//                 <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border border-gray-200">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Activity</label>
//                             <select
//                                 value={filter}
//                                 onChange={(e) => setFilter(e.target.value)}
//                                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//                             >
//                                 <option value="all">All Activities</option>
//                                 <option value="counsellor_created">Counsellor Created</option>
//                                 <option value="counsellor_deleted">Counsellor Deleted</option>
//                                 <option value="leads_assigned">Leads Assigned</option>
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
//                                     placeholder="Search activities..."
//                                     className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//                                 />
//                             </div>
//                         </div>
//                     </div>

//                     <div className="mt-4">
//                         <p className="text-sm text-gray-600">
//                             Showing <span className="font-semibold text-indigo-600">{filteredActivities.length}</span> of{' '}
//                             <span className="font-semibold text-gray-900">{activities.length}</span> activities
//                         </p>
//                     </div>
//                 </div>

//                 <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
//                     <div className="divide-y divide-gray-200">
//                         {filteredActivities.length === 0 ? (
//                             <div className="p-12 text-center">
//                                 <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
//                                 <p className="text-gray-500 text-lg font-medium">No activities found</p>
//                                 <p className="text-gray-400 text-sm mt-1">Activity history will appear here</p>
//                             </div>
//                         ) : (
//                             filteredActivities.map((activity) => {
//                                 const { icon: Icon, color } = getActivityIcon(activity.activity_type);

//                                 return (
//                                     <div key={activity.id} className="p-6 hover:bg-gray-50 transition-colors">
//                                         <div className="flex items-start gap-4">
//                                             <div className={`w-12 h-12 rounded-full ${color} flex items-center justify-center flex-shrink-0`}>
//                                                 <Icon className="w-6 h-6" />
//                                             </div>

//                                             <div className="flex-1">
//                                                 <div className="flex items-start justify-between">
//                                                     <div>
//                                                         <p className="text-sm font-medium text-gray-900">
//                                                             {getActivityMessage(activity)}
//                                                         </p>
//                                                         <div className="flex items-center gap-3 mt-2">
//                                                             <div className="flex items-center gap-1 text-xs text-gray-500">
//                                                                 <Calendar className="w-3 h-3" />
//                                                                 {new Date(activity.created_at).toLocaleString()}
//                                                             </div>
//                                                             {activity.ip_address && (
//                                                                 <div className="flex items-center gap-1 text-xs text-gray-500">
//                                                                     <span>IP:</span>
//                                                                     <span className="font-mono">{activity.ip_address}</span>
//                                                                 </div>
//                                                             )}
//                                                         </div>
//                                                     </div>

//                                                     <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
//                                                         activity.activity_type === 'counsellor_created' ? 'bg-green-100 text-green-700' :
//                                                         activity.activity_type === 'counsellor_deleted' ? 'bg-red-100 text-red-700' :
//                                                         'bg-blue-100 text-blue-700'
//                                                     }`}>
//                                                         {activity.activity_type.replace(/_/g, ' ')}
//                                                     </span>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 );
//                             })
//                         )}
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default History;






















// import React, { useState, useEffect } from 'react';
// // import { Calendar, User, Activity, Search, UserPlus, UserMinus, Hash } from 'lucide-react';
// import { Calendar, User, Activity, Search, UserPlus, UserMinus, Hash, FileText, Edit3 } from 'lucide-react';
// const History = () => {
//     const [activities, setActivities] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [perPage, setPerPage] = useState(5);
//     const [totalPages, setTotalPages] = useState(1);

//     const [filter, setFilter] = useState('all');
//     const [searchTerm, setSearchTerm] = useState('');
//     const [page, setPage] = useState(1);

//     const [totalRecords, setTotalRecords] = useState(0);


//     useEffect(() => {
//         fetchHistory(page, filter);
//     }, [page, perPage]);




//     // const fetchHistory = async () => {
//     //     try {
//     //         setLoading(true);
//     //         const response = await fetch('https://campus.internshipstudio.com/api/counsellors/history.php', {
//     //             headers: {
//     //                 'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
//     //             }
//     //         });
//     //         const data = await response.json();

//     //         if (data.success) {
//     //             setActivities(data.data || []);
//     //         }
//     //     } catch (error) {
//     //         console.error('Error fetching history:', error);
//     //     } finally {
//     //         setLoading(false);
//     //     }
//     // };

//     // const getActivityIcon = (type) => {
//     //     switch (type) {
//     //         case 'counsellor_created':
//     //             return { icon: UserPlus, color: 'bg-green-100 text-green-600' };
//     //         case 'counsellor_deleted':
//     //             return { icon: UserMinus, color: 'bg-red-100 text-red-600' };
//     //         case 'leads_assigned':
//     //             return { icon: Activity, color: 'bg-blue-100 text-blue-600' };
//     //         case 'leads_unassigned':
//     //             return { icon: Activity, color: 'bg-orange-100 text-orange-600' };
//     //         default:
//     //             return { icon: Activity, color: 'bg-gray-100 text-gray-600' };
//     //     }
//     // };


//     // const fetchHistory = async (pageNumber = 1, activityFilter = filter) => {

//     //     try {
//     //         setLoading(true);

//     //         const response = await fetch(



//     //             `https://campus.internshipstudio.com/api/counsellors/history.php?page=${pageNumber}&per_page=${perPage}&activity_type=${activityFilter}&search=${searchTerm}`
//     //             ,
//     //             {
//     //                 headers: {
//     //                     Authorization: `Bearer ${localStorage.getItem('tpo_token')}`
//     //                 }
//     //             }
//     //         );

//     //         const data = await response.json();

//     //         if (data.success) {
//     //             setActivities(data.data || []);

//     //             setTotalPages(data.meta?.total_pages || 1);
//     //             setTotalRecords(
//     //                 data.meta?.total_records ?? data.data.length
//     //             );

//     //         }
//     //     } catch (err) {
//     //         console.error(err);
//     //     } finally {
//     //         setLoading(false);
//     //     }
//     // };


//     const fetchHistory = async (pageNumber = 1, activityFilter = filter) => {
//         setLoading(true);

//         const url =
//             `https://campus.internshipstudio.com/api/counsellors/history.php` +
//             `?page=${pageNumber}` +
//             `&per_page=${perPage}` +
//             `&activity_type=${activityFilter}` +
//             `&search=${encodeURIComponent(searchTerm)}`;

//         try {
//             const response = await fetch(url, {
//                 method: 'GET',
//                 headers: {
//                     'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`,
//                     'Content-Type': 'application/json'
//                 }
//             });

//             const data = await response.json();

//             if (data.success) {
//                 setActivities(data.data);
//                 setTotalPages(data.meta.total_pages);
//                 setTotalRecords(data.meta.total_records);
//             }
//         } catch (err) {
//             console.error('History fetch error:', err);
//         } finally {
//             setLoading(false);
//         }
//     };





//     const getActivityIcon = (type) => {
//         switch (type) {
//             case 'counsellor_created':
//                 return { icon: UserPlus, color: 'bg-green-100 text-green-600' };
//             case 'counsellor_deleted':
//                 return { icon: UserMinus, color: 'bg-red-100 text-red-600' };
//             case 'leads_assigned':
//                 return { icon: Activity, color: 'bg-blue-100 text-blue-600' };
//             case 'leads_unassigned':
//                 return { icon: Activity, color: 'bg-orange-100 text-orange-600' };
//             case 'note_updated':
//                 return { icon: FileText, color: 'bg-purple-100 text-purple-600' };
//             default:
//                 return { icon: Activity, color: 'bg-gray-100 text-gray-600' };
//         }
//     };

//     const getActivityMessage = (activity) => {
//         const details = activity.activity_details ? JSON.parse(activity.activity_details) : {};

//         switch (activity.activity_type) {
//             case 'counsellor_created':
//                 return `Created counsellor: ${details.counsellor_name}`;
//             case 'counsellor_deleted':
//                 return `Deleted counsellor (ID: ${details.counsellor_id})`;
//             case 'leads_assigned':
//                 return (
//                     <div>
//                         <div className="font-medium text-gray-900">
//                             Assigned {details.leads_count} leads to <span className="text-indigo-600">{details.counsellor_name}</span>
//                         </div>
//                         <div className="flex items-center gap-3 mt-1.5">
//                             {/* <span className="text-xs px-2 py-0.5 bg-purple-100 text-purple-700 rounded font-semibold">
//                                 {details.webinar_id?.replace('webinar-', 'Webinar-')}
//                             </span> */}
//                             <span className="text-xs px-2 py-0.5 bg-purple-100 text-purple-700 rounded font-semibold">
//                                 {details.webinar_title || details.webinar_id}
//                                 {details.webinar_date && (
//                                     <span className="ml-1 text-gray-500">
//                                         ({new Date(details.webinar_date).toLocaleDateString('en-IN', {
//                                             day: '2-digit',
//                                             month: 'short',
//                                             year: 'numeric'
//                                         })})
//                                     </span>
//                                 )}
//                             </span>

//                             <span className="flex items-center gap-1 text-xs text-gray-600">
//                                 <Hash className="w-3 h-3" />
//                                 <span className="font-mono font-semibold">{details.id_range}</span>
//                             </span>
//                         </div>
//                     </div>
//                 );
//             case 'leads_unassigned':
//                 return (
//                     <div>
//                         <div className="font-medium text-gray-900">
//                             Unassigned {details.leads_count} leads from <span className="text-orange-600">{details.counsellor_name}</span>
//                         </div>
//                         <div className="flex items-center gap-3 mt-1.5">
//                             {/* <span className="text-xs px-2 py-0.5 bg-purple-100 text-purple-700 rounded font-semibold">
//                                 {details.webinar_id?.replace('webinar-', 'Webinar-')}
//                             </span> */}
//                             <span className="text-xs px-2 py-0.5 bg-purple-100 text-purple-700 rounded font-semibold">
//                                 {details.webinar_title || details.webinar_id}
//                                 {details.webinar_date && (
//                                     <span className="ml-1 text-gray-500">
//                                         ({new Date(details.webinar_date).toLocaleDateString('en-IN', {
//                                             day: '2-digit',
//                                             month: 'short',
//                                             year: 'numeric'
//                                         })})
//                                     </span>
//                                 )}
//                             </span>

//                             <span className="flex items-center gap-1 text-xs text-gray-600">
//                                 <Hash className="w-3 h-3" />
//                                 <span className="font-mono font-semibold">{details.id_range}</span>
//                             </span>
//                         </div>
//                     </div>
//                 );



//             case 'note_updated':
//                 return (
//                     <div>
//                         <div className="font-medium text-gray-900">
//                             <strong className="text-purple-700">
//                                 {details.updated_by_name}
//                             </strong>{' '}
//                             updated note for{' '}
//                             <span className="text-purple-600">
//                                 {details.candidate_name || 'Candidate'}
//                             </span>
//                         </div>

//                         {details.candidate_email && (
//                             <div className="text-xs text-gray-500 mt-1">
//                                 {details.candidate_email}
//                             </div>
//                         )}

//                         <div className="mt-2 space-y-2">
//                             {details.old_note && (
//                                 <div className="bg-red-50 border border-red-200 rounded-lg p-2">
//                                     <span className="text-xs font-semibold text-red-700">
//                                         Previous Note
//                                     </span>
//                                     <p className="text-xs line-through italic">
//                                         {details.old_note}
//                                     </p>
//                                 </div>
//                             )}

//                             {details.new_note && (
//                                 <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2">
//                                     <span className="text-xs font-semibold text-emerald-700">
//                                         Updated Note
//                                     </span>
//                                     <p className="text-xs font-medium">
//                                         {details.new_note}
//                                     </p>
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                 );

//             default:
//                 return activity.activity_type.replace(/_/g, ' ');
//         }
//     };

//     // const filteredActivities = activities.filter(activity => {
//     //     const matchesFilter = filter === 'all' || activity.activity_type === filter;
//     //     const details = activity.activity_details ? JSON.parse(activity.activity_details) : {};
//     //     const searchString = `${activity.activity_type} ${details.counsellor_name || ''} ${details.webinar_id || ''}`.toLowerCase();
//     //     const matchesSearch = searchTerm === '' || searchString.includes(searchTerm.toLowerCase());
//     //     return matchesFilter && matchesSearch;
//     // });

//     if (loading) {
//         return (
//             <div className="flex items-center justify-center h-96">
//                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
//             </div>
//         );
//     }

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30 p-6">
//             <div className="max-w-6xl mx-auto">
//                 <div className="mb-6">
//                     <h1 className="text-3xl font-bold text-gray-900">Activity History</h1>
//                     <p className="text-gray-600 mt-1">Track all counsellor management activities</p>
//                 </div>

//                 <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border border-gray-200">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Activity</label>
//                             <select
//                                 value={filter}
//                                 onChange={(e) => {
//                                     const newFilter = e.target.value;
//                                     setFilter(newFilter);
//                                     setPage(1);
//                                     setActivities([]);

//                                     fetchHistory(1, newFilter);
//                                 }}

//                                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//                             >
//                                 <option value="all">All Activities</option>
//                                 <option value="counsellor_created">Counsellor Created</option>
//                                 <option value="counsellor_deleted">Counsellor Deleted</option>
//                                 <option value="leads_assigned">Leads Assigned</option>
//                                 <option value="leads_unassigned">Leads Unassigned</option>
//                                 <option value="note_updated">Note Updated</option>
//                             </select>
//                         </div>

//                         <div className="mt-4 flex items-center justify-between flex-wrap gap-3">
//                             {/* <p className="text-sm text-gray-600">
//                                 Showing <span className="font-semibold text-indigo-600">
//                                     {activities.length}
//                                 </span> of{' '}
//                                 <span className="font-semibold text-gray-900">
//                                     {totalRecords}
//                                 </span> activities
//                             </p> */}

//                             <div className="flex items-center gap-2">
//                                 <span className="text-sm text-gray-600">Rows per page:</span>
//                                 <select
//                                     value={perPage}
//                                     onChange={(e) => {
//                                         setPerPage(Number(e.target.value));
//                                         setPage(1);
//                                         fetchHistory(1, filter);
//                                     }}
//                                     className="px-3 py-1.5 border border-gray-300 rounded-lg bg-white text-sm focus:ring-2 focus:ring-indigo-500"
//                                 >
//                                     {[5, 10, 50, 100, 500].map(n => (
//                                         <option key={n} value={n}>{n}</option>
//                                     ))}
//                                 </select>
//                             </div>
//                         </div>



//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
//                             <div className="relative">
//                                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                                 {/* <input
//                                     type="text"
//                                     value={searchTerm}
//                                     onChange={(e) => setSearchTerm(e.target.value)}
//                                     placeholder="Search by counsellor, webinar..."
//                                     className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//                                 /> */}
//                                 {/* <input
//                                     type="text"
//                                     value={searchTerm}
//                                     placeholder="Search counsellor..."
//                                     onChange={(e) => {
//                                         setSearchTerm(e.target.value);
//                                     }}
//                                     onKeyUp={(e) => {
//                                         if (e.key === 'Enter') {
//                                             setPage(1);
//                                             fetchHistory(1, filter);
//                                         }
//                                     }}
//                                     className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//                                 /> */}

//                                 <input
//                                     type="text"
//                                     value={searchTerm}
//                                     placeholder="Search counsellor..."
//                                     onChange={(e) => setSearchTerm(e.target.value)}
//                                     onKeyDown={(e) => {
//                                         if (e.key === 'Enter') {
//                                             setPage(1);
//                                             fetchHistory(1, filter);
//                                         }
//                                     }}

//                                     className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//                                 />


//                             </div>
//                         </div>
//                     </div>

//                     <div className="mt-4">
//                         <p className="text-sm text-gray-600">
//                             {/* Showing <span className="font-semibold text-indigo-600">{activities.length}
//                             </span> of{' '}
//                             <span className="font-semibold text-gray-900">{activities.length}</span> activities */}
//                             Showing <span className="font-semibold text-indigo-600">
//                                 {activities.length}
//                             </span> of{' '}
//                             <span className="font-semibold text-gray-900">
//                                 {totalRecords}
//                             </span> activities

//                         </p>
//                     </div>
//                 </div>

//                 <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
//                     <div className="divide-y divide-gray-200">
//                         {activities && activities.length === 0 ? (
//                             <div className="p-12 text-center">
//                                 <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
//                                 <p className="text-gray-500 text-lg font-medium">No activities found</p>
//                                 <p className="text-gray-400 text-sm mt-1">Activity history will appear here</p>
//                             </div>
//                         ) : (
//                             activities.map((activity) => {
//                                 const { icon: Icon, color } = getActivityIcon(activity.activity_type);

//                                 return (
//                                     <div key={activity.id} className="p-6 hover:bg-gray-50 transition-colors">
//                                         <div className="flex items-start gap-4">
//                                             <div className={`w-12 h-12 rounded-full ${color} flex items-center justify-center flex-shrink-0`}>
//                                                 <Icon className="w-6 h-6" />
//                                             </div>

//                                             <div className="flex-1">
//                                                 <div className="flex items-start justify-between">
//                                                     <div className="flex-1">
//                                                         <div className="text-sm">
//                                                             {getActivityMessage(activity)}
//                                                         </div>
//                                                         <div className="flex items-center gap-3 mt-2">
//                                                             <div className="flex items-center gap-1 text-xs text-gray-500">
//                                                                 <Calendar className="w-3 h-3" />
//                                                                 {new Date(activity.created_at).toLocaleString('en-IN', {
//                                                                     day: '2-digit',
//                                                                     month: 'short',
//                                                                     year: 'numeric',
//                                                                     hour: '2-digit',
//                                                                     minute: '2-digit',
//                                                                     hour12: true
//                                                                 })}
//                                                             </div>
//                                                             {activity.ip_address && (
//                                                                 <div className="flex items-center gap-1 text-xs text-gray-500">
//                                                                     <span>IP:</span>
//                                                                     <span className="font-mono">{activity.ip_address}</span>
//                                                                 </div>
//                                                             )}
//                                                         </div>
//                                                     </div>

//                                                     {/* <span className={`px-3 py-1 rounded-full text-xs font-semibold ml-4 whitespace-nowrap ${activity.activity_type === 'counsellor_created' ? 'bg-green-100 text-green-700' :
//                                                         activity.activity_type === 'counsellor_deleted' ? 'bg-red-100 text-red-700' :
//                                                             activity.activity_type === 'leads_assigned' ? 'bg-blue-100 text-blue-700' :
//                                                                 activity.activity_type === 'leads_unassigned' ? 'bg-orange-100 text-orange-700' :
//                                                                     'bg-gray-100 text-gray-700'
//                                                         }`}>
//                                                         {activity.activity_type.replace(/_/g, ' ')}
//                                                     </span> */}

//                                                     <span className={`px-3 py-1 rounded-full text-xs font-semibold ml-4 whitespace-nowrap ${activity.activity_type === 'counsellor_created' ? 'bg-green-100 text-green-700' :
//                                                         activity.activity_type === 'counsellor_deleted' ? 'bg-red-100 text-red-700' :
//                                                             activity.activity_type === 'leads_assigned' ? 'bg-blue-100 text-blue-700' :
//                                                                 activity.activity_type === 'leads_unassigned' ? 'bg-orange-100 text-orange-700' :
//                                                                     activity.activity_type === 'note_updated' ? 'bg-purple-100 text-purple-700' :
//                                                                         'bg-gray-100 text-gray-700'
//                                                         }`}>
//                                                         {activity.activity_type.replace(/_/g, ' ')}
//                                                     </span>
//                                                 </div>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 );
//                             })
//                         )}
//                     </div>

//                     {totalPages > 0 && (
//                         <div className="flex justify-center gap-2 p-6 flex-wrap">
//                             {Array.from({ length: totalPages }, (_, i) => (
//                                 <button
//                                     key={i + 1}
//                                     onClick={() => setPage(i + 1)}
//                                     className={page === i + 1 ? 'active' : ''}
//                                 >
//                                     {i + 1}
//                                 </button>
//                             ))}

//                         </div>
//                     )}




//                 </div>
//             </div>
//         </div>
//     );
// };

// export default History;













import React, { useState, useEffect } from 'react';
import { Calendar, User, Activity, Search, UserPlus, UserMinus, Hash, FileText, Edit3 } from 'lucide-react';

const History = () => {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [perPage, setPerPage] = useState(5);
    const [totalPages, setTotalPages] = useState(1);
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [page, setPage] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);

    useEffect(() => {
        fetchHistory(page, filter, searchTerm);
    }, [page, perPage]);

    const fetchHistory = async (pageNumber = 1, activityFilter = filter, search = searchTerm) => {
        setLoading(true);

        const url =
            `https://campus.internshipstudio.com/api/counsellors/history.php` +
            `?page=${pageNumber}` +
            `&per_page=${perPage}` +
            `&activity_type=${activityFilter}` +
            `&search=${encodeURIComponent(search)}`;

        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`,
                    'Content-Type': 'application/json'
                }
            });

            const data = await response.json();

            if (data.success) {
                setActivities(data.data?.data || data.data || []);
                setTotalPages(data.data?.meta?.total_pages || data.meta?.total_pages || 1);
                setTotalRecords(data.data?.meta?.total_records || data.meta?.total_records || 0);
            } else {
                setActivities([]);
                setTotalPages(1);
                setTotalRecords(0);
            }
        } catch (err) {
            console.error('History fetch error:', err);
            setActivities([]);
            setTotalPages(1);
            setTotalRecords(0);
        } finally {
            setLoading(false);
        }
    };

    const getActivityIcon = (type) => {
        switch (type) {
            case 'counsellor_created':
                return { icon: UserPlus, color: 'bg-green-100 text-green-600' };
            case 'counsellor_deleted':
                return { icon: UserMinus, color: 'bg-red-100 text-red-600' };
            case 'leads_assigned':
                return { icon: Activity, color: 'bg-blue-100 text-blue-600' };
            case 'leads_unassigned':
                return { icon: Activity, color: 'bg-orange-100 text-orange-600' };
            case 'note_updated':
                return { icon: FileText, color: 'bg-purple-100 text-purple-600' };
            default:
                return { icon: Activity, color: 'bg-gray-100 text-gray-600' };
        }
    };

    const getActivityMessage = (activity) => {
        const details = activity.activity_details ? JSON.parse(activity.activity_details) : {};

        switch (activity.activity_type) {
            case 'counsellor_created':
                return `Created counsellor: ${details.counsellor_name || 'Unknown'}`;

            case 'counsellor_deleted':
                return `Deleted counsellor (ID: ${details.counsellor_id || 'Unknown'})`;

            case 'leads_assigned':
                return (
                    <div>
                        <div className="font-medium text-gray-900">
                            Assigned {details.leads_count || 0} leads to <span className="text-indigo-600">{details.counsellor_name || 'Unknown'}</span>
                        </div>
                        <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                            {(details.webinar_title || details.webinar_id) && (
                                <span className="text-xs px-2 py-0.5 bg-purple-100 text-purple-700 rounded font-semibold">
                                    {details.webinar_title || details.webinar_id}
                                    {details.webinar_date && (
                                        <span className="ml-1 text-gray-500">
                                            ({new Date(details.webinar_date).toLocaleDateString('en-IN', {
                                                day: '2-digit',
                                                month: 'short',
                                                year: 'numeric'
                                            })})
                                        </span>
                                    )}
                                </span>
                            )}
                            {details.id_range && (
                                <span className="flex items-center gap-1 text-xs text-gray-600">
                                    <Hash className="w-3 h-3" />
                                    <span className="font-mono font-semibold">{details.id_range}</span>
                                </span>
                            )}
                        </div>
                    </div>
                );

            case 'leads_unassigned':
                return (
                    <div>
                        <div className="font-medium text-gray-900">
                            Unassigned {details.leads_count || 0} leads from <span className="text-orange-600">{details.counsellor_name || 'Unknown'}</span>
                        </div>
                        <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                            {(details.webinar_title || details.webinar_id) && (
                                <span className="text-xs px-2 py-0.5 bg-purple-100 text-purple-700 rounded font-semibold">
                                    {details.webinar_title || details.webinar_id}
                                    {details.webinar_date && (
                                        <span className="ml-1 text-gray-500">
                                            ({new Date(details.webinar_date).toLocaleDateString('en-IN', {
                                                day: '2-digit',
                                                month: 'short',
                                                year: 'numeric'
                                            })})
                                        </span>
                                    )}
                                </span>
                            )}
                            {details.id_range && (
                                <span className="flex items-center gap-1 text-xs text-gray-600">
                                    <Hash className="w-3 h-3" />
                                    <span className="font-mono font-semibold">{details.id_range}</span>
                                </span>
                            )}
                        </div>
                    </div>
                );

            case 'note_updated':
                return (
                    <div>
                        <div className="font-medium text-gray-900">
                            <strong className="text-purple-700">
                                {details.updated_by_name || 'Unknown'}
                            </strong>{' '}
                            updated note for{' '}
                            <span className="text-purple-600">
                                {details.candidate_name || 'Candidate'}
                            </span>
                        </div>

                        {details.candidate_email && (
                            <div className="text-xs text-gray-500 mt-1">
                                {details.candidate_email}
                            </div>
                        )}

                        <div className="mt-2 space-y-2">
                            {details.old_note && (
                                <div className="bg-red-50 border border-red-200 rounded-lg p-2">
                                    <span className="text-xs font-semibold text-red-700">
                                        Previous Note
                                    </span>
                                    <p className="text-xs line-through italic">
                                        {details.old_note}
                                    </p>
                                </div>
                            )}

                            {details.new_note && (
                                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2">
                                    <span className="text-xs font-semibold text-emerald-700">
                                        Updated Note
                                    </span>
                                    <p className="text-xs font-medium">
                                        {details.new_note}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                );

            default:
                return activity.activity_type.replace(/_/g, ' ');
        }
    };

    const handleFilterChange = (newFilter) => {
        setFilter(newFilter);
        setPage(1);
        fetchHistory(1, newFilter, searchTerm);
    };

    const handlePerPageChange = (newPerPage) => {
        setPerPage(Number(newPerPage));
        setPage(1);
        // fetchHistory will be called by useEffect when perPage changes
    };

    const handleSearch = () => {
        setPage(1);
        fetchHistory(1, filter, searchTerm);
    };

    const handlePageChange = (newPage) => {
        setPage(newPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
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
            <div className="max-w-6xl mx-auto">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">Activity History</h1>
                    <p className="text-gray-600 mt-1">Track all counsellor management activities</p>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border border-gray-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Activity</label>
                            <select
                                value={filter}
                                onChange={(e) => handleFilterChange(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            >
                                <option value="all">All Activities</option>
                                <option value="counsellor_created">Counsellor Created</option>
                                <option value="counsellor_deleted">Counsellor Deleted</option>
                                <option value="leads_assigned">Leads Assigned</option>
                                <option value="leads_unassigned">Leads Unassigned</option>
                                <option value="note_updated">Note Updated</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    placeholder="Search counsellor..."
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            handleSearch();
                                        }
                                    }}
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between flex-wrap gap-3">
                        <p className="text-sm text-gray-600">
                            Showing <span className="font-semibold text-indigo-600">{activities.length}</span> of{' '}
                            <span className="font-semibold text-gray-900">{totalRecords}</span> activities
                        </p>

                        <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">Rows per page:</span>
                            <select
                                value={perPage}
                                onChange={(e) => handlePerPageChange(Number(e.target.value))}
                                className="px-3 py-1.5 border border-gray-300 rounded-lg bg-white text-sm focus:ring-2 focus:ring-indigo-500"
                            >
                                {[5, 10, 50, 100, 500].map(n => (
                                    <option key={n} value={n}>{n}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
                    <div className="divide-y divide-gray-200">
                        {activities && activities.length === 0 ? (
                            <div className="p-12 text-center">
                                <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                <p className="text-gray-500 text-lg font-medium">No activities found</p>
                                <p className="text-gray-400 text-sm mt-1">Activity history will appear here</p>
                            </div>
                        ) : (
                            activities.map((activity) => {
                                const { icon: Icon, color } = getActivityIcon(activity.activity_type);

                                return (
                                    <div key={activity.id} className="p-6 hover:bg-gray-50 transition-colors">
                                        <div className="flex items-start gap-4">
                                            <div className={`w-12 h-12 rounded-full ${color} flex items-center justify-center flex-shrink-0`}>
                                                <Icon className="w-6 h-6" />
                                            </div>

                                            <div className="flex-1">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1">
                                                        <div className="text-sm">
                                                            {getActivityMessage(activity)}
                                                        </div>
                                                        <div className="flex items-center gap-3 mt-2 flex-wrap">
                                                            <div className="flex items-center gap-1 text-xs text-gray-500">
                                                                <Calendar className="w-3 h-3" />
                                                                {new Date(activity.created_at).toLocaleString('en-IN', {
                                                                    day: '2-digit',
                                                                    month: 'short',
                                                                    year: 'numeric',
                                                                    hour: '2-digit',
                                                                    minute: '2-digit',
                                                                    hour12: true
                                                                })}
                                                            </div>
                                                            {activity.ip_address && (
                                                                <div className="flex items-center gap-1 text-xs text-gray-500">
                                                                    <span>IP:</span>
                                                                    <span className="font-mono">{activity.ip_address}</span>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ml-4 whitespace-nowrap ${activity.activity_type === 'counsellor_created' ? 'bg-green-100 text-green-700' :
                                                        activity.activity_type === 'counsellor_deleted' ? 'bg-red-100 text-red-700' :
                                                            activity.activity_type === 'leads_assigned' ? 'bg-blue-100 text-blue-700' :
                                                                activity.activity_type === 'leads_unassigned' ? 'bg-orange-100 text-orange-700' :
                                                                    activity.activity_type === 'note_updated' ? 'bg-purple-100 text-purple-700' :
                                                                        'bg-gray-100 text-gray-700'
                                                        }`}>
                                                        {activity.activity_type.replace(/_/g, ' ')}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>

                    {totalPages > 1 && (
                        <div className="flex justify-center items-center gap-2 p-6 flex-wrap">
                            <button
                                onClick={() => handlePageChange(page - 1)}
                                disabled={page === 1}
                                className={`px-3 py-1 rounded ${page === 1
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    : 'bg-indigo-500 text-white hover:bg-indigo-600'
                                    }`}
                            >
                                Previous
                            </button>

                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                                if (
                                    pageNum === 1 ||
                                    pageNum === totalPages ||
                                    (pageNum >= page - 2 && pageNum <= page + 2)
                                ) {
                                    return (
                                        <button
                                            key={pageNum}
                                            onClick={() => handlePageChange(pageNum)}
                                            className={`px-3 py-1 rounded ${page === pageNum
                                                ? 'bg-indigo-600 text-white font-semibold'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                }`}
                                        >
                                            {pageNum}
                                        </button>
                                    );
                                } else if (pageNum === page - 3 || pageNum === page + 3) {
                                    return <span key={pageNum} className="px-2">...</span>;
                                }
                                return null;
                            })}

                            <button
                                onClick={() => handlePageChange(page + 1)}
                                disabled={page === totalPages}
                                className={`px-3 py-1 rounded ${page === totalPages
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    : 'bg-indigo-500 text-white hover:bg-indigo-600'
                                    }`}
                            >
                                Next
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default History;