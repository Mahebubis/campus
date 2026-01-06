import React, { useState, useEffect } from 'react';
import { Calendar, User, Activity, Search } from 'lucide-react';

const History = () => {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            setLoading(true);
            const response = await fetch('https://campus.internshipstudio.com/api/counsellors/history.php', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
                }
            });
            const data = await response.json();
            
            if (data.success) {
                setActivities(data.data || []);
            }
        } catch (error) {
            console.error('Error fetching history:', error);
        } finally {
            setLoading(false);
        }
    };

    const getActivityIcon = (type) => {
        switch (type) {
            case 'counsellor_created':
                return { icon: User, color: 'bg-green-100 text-green-600' };
            case 'counsellor_deleted':
                return { icon: User, color: 'bg-red-100 text-red-600' };
            case 'leads_assigned':
                return { icon: Activity, color: 'bg-blue-100 text-blue-600' };
            default:
                return { icon: Activity, color: 'bg-gray-100 text-gray-600' };
        }
    };

    const getActivityMessage = (activity) => {
        const details = activity.activity_details ? JSON.parse(activity.activity_details) : {};
        
        switch (activity.activity_type) {
            case 'counsellor_created':
                return `Created counsellor: ${details.counsellor_name}`;
            case 'counsellor_deleted':
                return `Deleted counsellor (ID: ${details.counsellor_id})`;
            case 'leads_assigned':
                return `Assigned ${details.leads_count} leads for ${details.webinar_id}`;
            default:
                return activity.activity_type.replace(/_/g, ' ');
        }
    };

    const filteredActivities = activities.filter(activity => {
        const matchesFilter = filter === 'all' || activity.activity_type === filter;
        const matchesSearch = searchTerm === '' ||
            getActivityMessage(activity).toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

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
                                onChange={(e) => setFilter(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            >
                                <option value="all">All Activities</option>
                                <option value="counsellor_created">Counsellor Created</option>
                                <option value="counsellor_deleted">Counsellor Deleted</option>
                                <option value="leads_assigned">Leads Assigned</option>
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
                                    placeholder="Search activities..."
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mt-4">
                        <p className="text-sm text-gray-600">
                            Showing <span className="font-semibold text-indigo-600">{filteredActivities.length}</span> of{' '}
                            <span className="font-semibold text-gray-900">{activities.length}</span> activities
                        </p>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
                    <div className="divide-y divide-gray-200">
                        {filteredActivities.length === 0 ? (
                            <div className="p-12 text-center">
                                <Activity className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                <p className="text-gray-500 text-lg font-medium">No activities found</p>
                                <p className="text-gray-400 text-sm mt-1">Activity history will appear here</p>
                            </div>
                        ) : (
                            filteredActivities.map((activity) => {
                                const { icon: Icon, color } = getActivityIcon(activity.activity_type);
                                
                                return (
                                    <div key={activity.id} className="p-6 hover:bg-gray-50 transition-colors">
                                        <div className="flex items-start gap-4">
                                            <div className={`w-12 h-12 rounded-full ${color} flex items-center justify-center flex-shrink-0`}>
                                                <Icon className="w-6 h-6" />
                                            </div>
                                            
                                            <div className="flex-1">
                                                <div className="flex items-start justify-between">
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-900">
                                                            {getActivityMessage(activity)}
                                                        </p>
                                                        <div className="flex items-center gap-3 mt-2">
                                                            <div className="flex items-center gap-1 text-xs text-gray-500">
                                                                <Calendar className="w-3 h-3" />
                                                                {new Date(activity.created_at).toLocaleString()}
                                                            </div>
                                                            {activity.ip_address && (
                                                                <div className="flex items-center gap-1 text-xs text-gray-500">
                                                                    <span>IP:</span>
                                                                    <span className="font-mono">{activity.ip_address}</span>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                    
                                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                        activity.activity_type === 'counsellor_created' ? 'bg-green-100 text-green-700' :
                                                        activity.activity_type === 'counsellor_deleted' ? 'bg-red-100 text-red-700' :
                                                        'bg-blue-100 text-blue-700'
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
                </div>
            </div>
        </div>
    );
};

export default History;