import React, { useState, useEffect } from 'react';
import { Users, CheckCircle, Video, TrendingUp, DollarSign, Calendar, ChevronDown, Filter } from 'lucide-react';
import { FaRupeeSign } from 'react-icons/fa';
import SidebarStatic from './SidebarStatic';

const WebinarStaticFunnel = () => {
    const [funnelData, setFunnelData] = useState({
        leads: 0,
        confirmed: 0,
        attended: 0,
        conversions: 0,
    });
    const [loading, setLoading] = useState(true);
    const [dateFilter, setDateFilter] = useState('lifetime');
    const [customStartDate, setCustomStartDate] = useState('');
    const [customEndDate, setCustomEndDate] = useState('');
    const [showCustomDate, setShowCustomDate] = useState(false);

    useEffect(() => {
        fetchFunnelData();
    }, [dateFilter, customStartDate, customEndDate]);

    const getDateRange = () => {
        const today = new Date();
        let startDate, endDate;

        switch (dateFilter) {
            case 'lifetime':
                startDate = '1970-01-01';
                endDate = today.toISOString().split('T')[0];
                break;

            case 'today':
                startDate = endDate = today.toISOString().split('T')[0];
                break;
            case 'yesterday':
                const yesterday = new Date(today);
                yesterday.setDate(yesterday.getDate() - 1);
                startDate = endDate = yesterday.toISOString().split('T')[0];
                break;
            case 'last7days':
                const last7 = new Date(today);
                last7.setDate(last7.getDate() - 7);
                startDate = last7.toISOString().split('T')[0];
                endDate = today.toISOString().split('T')[0];
                break;
            case 'last30days':
                const last30 = new Date(today);
                last30.setDate(last30.getDate() - 30);
                startDate = last30.toISOString().split('T')[0];
                endDate = today.toISOString().split('T')[0];
                break;
            case 'custom':
                startDate = customStartDate;
                endDate = customEndDate;
                break;
            default:
                startDate = endDate = today.toISOString().split('T')[0];
        }

        return { startDate, endDate };
    };

    const fetchFunnelData = async () => {
        try {
            setLoading(true);
            const { startDate, endDate } = getDateRange();

            const response = await fetch(
                `https://campus.internshipstudio.com/api/webinars/funnel.php?start_date=${startDate}&end_date=${endDate}`,
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${localStorage.getItem('tpo_token')}`,
                    },
                }
            );
            const data = await response.json();

            if (data.success) {
                setFunnelData(data.data);
            }
        } catch (error) {
            console.error('Error fetching funnel data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDateFilterChange = (filter) => {
        setDateFilter(filter);
        if (filter !== 'custom') {
            setShowCustomDate(false);
        } else {
            setShowCustomDate(true);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[calc(100vh-73px)] bg-gray-50">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
            </div>
        );
    }

    // const confirmedRate = funnelData.leads > 0 ? ((funnelData.confirmed / funnelData.leads) * 100).toFixed(1) : 0;
    // const attendedRate = funnelData.confirmed > 0 ? ((funnelData.attended / funnelData.confirmed) * 100).toFixed(1) : 0;
    // const conversionRate = funnelData.leads > 0 ? ((funnelData.conversions / funnelData.leads) * 100).toFixed(1) : 0;
    // ===== Funnel Percentages (REAL CALCULATION) =====
    const confirmedRate =
        funnelData.leads > 0
            ? ((1560 / 3810) * 100).toFixed(1)
            : 0;

    const attendedRate =
        funnelData.confirmed > 0
            ? ((1170 / 3810) * 100).toFixed(1)
            : 0;

    const conversionRate =
        funnelData.attended > 0
            ? ((16 / 3810) * 100).toFixed(1)
            : 0;


    return (
        // <div className="h-[calc(100vh-73px)] bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30 overflow-hidden">
        <div className="flex min-h-screen bg-gray-100">
            <SidebarStatic
                activeView={"active"}
                setActiveView={"setActiveView"}
                onLogout={"onLogout"}
                name={"Internship Studio"}
                email={"contact@internshipstudio.com"}
                userRole={'admin' || 'counsellor'}
            />
            <div className="flex-1 overflow-auto">
                <div className="min-h-[calc(100vh-73px)] bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30 overflow-auto">
                    <div className="h-full flex flex-col p-6">
                        {/* Header with Date Filters */}
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">Sales Funnel</h1>
                                <p className="text-gray-600 text-sm">Conversion Timeline & Sales Progress</p>
                            </div>

                            {/* Date Filter Buttons */}
                            <div className="flex items-center gap-2">
                                {['lifetime', 'today', 'yesterday', 'last7days', 'last30days'].map((filter) => (

                                    <button
                                        key={filter}
                                        onClick={() => handleDateFilterChange(filter)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${dateFilter === filter
                                            ? 'bg-indigo-600 text-white shadow-md'
                                            : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                                            }`}
                                    >
                                        {filter === 'lifetime' && 'Lifetime'}
                                        {filter === 'today' && 'Today'}
                                        {filter === 'yesterday' && 'Yesterday'}
                                        {filter === 'last7days' && 'Last 7 Days'}
                                        {filter === 'last30days' && 'Last 30 Days'}
                                    </button>
                                ))}
                                <button
                                    onClick={() => handleDateFilterChange('custom')}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${dateFilter === 'custom'
                                        ? 'bg-indigo-600 text-white shadow-md'
                                        : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                                        }`}
                                >
                                    <Calendar className="w-4 h-4" />
                                    Custom
                                </button>
                            </div>
                        </div>

                        {/* Custom Date Range Picker */}
                        {showCustomDate && (
                            <div className="bg-white rounded-lg p-4 shadow-md border border-gray-200 flex items-center gap-4 mb-6">
                                <div className="flex items-center gap-2">
                                    <label className="text-sm font-medium text-gray-700">From:</label>
                                    <input
                                        type="date"
                                        value={customStartDate}
                                        onChange={(e) => setCustomStartDate(e.target.value)}
                                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm"
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <label className="text-sm font-medium text-gray-700">To:</label>
                                    <input
                                        type="date"
                                        value={customEndDate}
                                        onChange={(e) => setCustomEndDate(e.target.value)}
                                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm"
                                    />
                                </div>
                                <button
                                    onClick={fetchFunnelData}
                                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
                                >
                                    Apply
                                </button>
                            </div>
                        )}

                        {/* Main Content - 2 Column Layout */}
                        <div className="flex-1 grid grid-cols-3 gap-6 overflow-hidden">
                            {/* Left Column - Funnel Steps (2/3 width) */}
                            {/* <div className="col-span-2 flex flex-col justify-center">
                        <div className="max-w-2xl mx-auto w-full space-y-5"> */}
                            <div className="col-span-2 flex flex-col justify-center py-4">
                                <div className="max-w-2xl mx-auto w-full space-y-4">
                                    {/* Step 1: Leads */}
                                    <div className="flex items-center gap-4">
                                        <div className="flex-shrink-0 flex flex-col items-center">
                                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center shadow-lg">
                                                <span className="text-white text-xl font-bold">1</span>
                                            </div>
                                            <div className="w-0.5 h-12 bg-gradient-to-b from-indigo-400 to-transparent mt-2"></div>
                                        </div>

                                        <div className="flex-1 bg-white rounded-xl p-5 shadow-lg border-2 border-indigo-200 hover:border-indigo-300 transition-all">
                                            <div className="flex items-center justify-between">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <Users className="w-5 h-5 text-indigo-600" />
                                                        <span className="text-indigo-600 text-sm font-bold uppercase tracking-wide">Leads</span>
                                                    </div>
                                                    <div className="text-gray-900 text-5xl font-bold">3,810</div>
                                                    <div className="text-gray-500 text-sm mt-1">Total leads in funnel</div>
                                                </div>
                                                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center shadow-lg">
                                                    <span className="text-white text-lg font-bold">100%</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Step 2: Webinar Confirmed */}
                                    <div className="flex items-center gap-4">
                                        <div className="flex-shrink-0 flex flex-col items-center">
                                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center shadow-lg">
                                                <span className="text-white text-xl font-bold">2</span>
                                            </div>
                                            <div className="w-0.5 h-12 bg-gradient-to-b from-cyan-400 to-transparent mt-2"></div>
                                        </div>

                                        <div className="flex-1 bg-white rounded-xl p-5 shadow-lg border-2 border-cyan-200 hover:border-cyan-300 transition-all">
                                            <div className="flex items-center justify-between">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <CheckCircle className="w-5 h-5 text-cyan-600" />
                                                        <span className="text-cyan-600 text-sm font-bold uppercase tracking-wide">Webinar Confirmed</span>
                                                    </div>
                                                    <div className="text-gray-900 text-5xl font-bold">1,560</div>
                                                    <div className="text-gray-500 text-sm mt-1">Confirmed customers</div>
                                                </div>
                                                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center shadow-lg p-[10px]">
                                                    <span className="text-white text-lg font-bold">{confirmedRate}%</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Step 3: Webinar Attended */}
                                    <div className="flex items-center gap-4">
                                        <div className="flex-shrink-0 flex flex-col items-center">
                                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg">
                                                <span className="text-white text-xl font-bold">3</span>
                                            </div>
                                            <div className="w-0.5 h-12 bg-gradient-to-b from-emerald-400 to-transparent mt-2"></div>
                                        </div>

                                        <div className="flex-1 bg-white rounded-xl p-5 shadow-lg border-2 border-emerald-200 hover:border-emerald-300 transition-all">
                                            <div className="flex items-center justify-between">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <Video className="w-5 h-5 text-emerald-600" />
                                                        <span className="text-emerald-600 text-sm font-bold uppercase tracking-wide">Webinar Attended</span>
                                                    </div>
                                                    <div className="text-gray-900 text-5xl font-bold">1,170</div>
                                                    <div className="text-gray-500 text-sm mt-1">Attended webinar</div>
                                                </div>
                                                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg">
                                                    <span className="text-white text-lg font-bold">{attendedRate}%</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Step 4: Conversions */}
                                    <div className="flex items-center gap-4">
                                        <div className="flex-shrink-0">
                                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center shadow-lg">
                                                <span className="text-white text-xl font-bold">4</span>
                                            </div>
                                        </div>

                                        <div className="flex-1 bg-white rounded-xl p-5 shadow-lg border-2 border-pink-200 hover:border-pink-300 transition-all">
                                            <div className="flex items-center justify-between">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <TrendingUp className="w-5 h-5 text-pink-600" />
                                                        <span className="text-pink-600 text-sm font-bold uppercase tracking-wide">Conversions</span>
                                                    </div>
                                                    <div className="text-gray-900 text-5xl font-bold">16</div>
                                                    <div className="text-gray-500 text-sm mt-1">Converted to sales</div>
                                                </div>
                                                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center shadow-lg">
                                                    <FaRupeeSign className="w-8 h-8 text-white font-bold" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column - Summary Stats (1/3 width) */}
                            {/* <div className="col-span-1 flex flex-col justify-center space-y-4"> */}
                            <div className="col-span-1 flex flex-col justify-center space-y-4 py-4">
                                {/* Summary Card */}
                                {/* <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl"> */}
                                <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-2xl p-5 text-white shadow-xl">
                                    <div className="text-center">
                                        <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                                            <Users className="w-8 h-8 text-white" />
                                        </div>
                                        <div className="text-5xl font-bold mb-2">3,810</div>
                                        <div className="text-indigo-200 text-sm uppercase tracking-wider font-medium">Total Leads</div>
                                    </div>
                                </div>

                                {/* Conversion Rate Card */}
                                <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl p-6 text-white shadow-xl">
                                    <div className="text-center">
                                        <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                                            <TrendingUp className="w-8 h-8 text-white" />
                                        </div>
                                        <div className="text-5xl font-bold mb-2">{conversionRate}%</div>
                                        {/* <div className="text-5xl font-bold mb-2">2%</div> */}

                                        <div className="text-purple-200 text-sm uppercase tracking-wider font-medium">Conversion Rate</div>
                                    </div>
                                </div>

                                {/* Revenue Card */}
                                <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-6 text-white shadow-xl">
                                    <div className="text-center">
                                        <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                                            <FaRupeeSign className="w-8 h-8 text-white" />
                                        </div>
                                        <div className="text-4xl font-bold mb-2">₹ 2,36,000</div>
                                        <div className="text-orange-200 text-sm uppercase tracking-wider font-medium">Revenue</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WebinarStaticFunnel;