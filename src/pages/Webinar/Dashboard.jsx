import React, { useState, useEffect } from 'react';
import { Users, CheckCircle, Video, TrendingUp, ArrowDown } from 'lucide-react';

const Dashboard = () => {
    const [funnelData, setFunnelData] = useState({
        leads: 0,
        confirmed: 0,
        attended: 0,
        conversions: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFunnelData();
    }, []);

    const fetchFunnelData = async () => {
        try {
            const response = await fetch(
                'https://campus.internshipstudio.com/api/webinars/funnel.php',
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

    const funnelSteps = [
        {
            title: 'Leads',
            count: funnelData.leads,
            icon: Users,
            color: 'from-blue-500 to-blue-600',
            textColor: 'text-blue-600',
            bgColor: 'bg-blue-50',
            percentage: 100,
        },
        {
            title: 'Webinar Confirmed',
            count: funnelData.confirmed,
            icon: CheckCircle,
            color: 'from-purple-500 to-purple-600',
            textColor: 'text-purple-600',
            bgColor: 'bg-purple-50',
            percentage: funnelData.leads > 0 ? (funnelData.confirmed / funnelData.leads) * 100 : 0,
        },
        {
            title: 'Webinar Attended',
            count: funnelData.attended,
            icon: Video,
            color: 'from-indigo-500 to-indigo-600',
            textColor: 'text-indigo-600',
            bgColor: 'bg-indigo-50',
            percentage: funnelData.leads > 0 ? (funnelData.attended / funnelData.leads) * 100 : 0,
        },
        {
            title: 'Conversions',
            count: funnelData.conversions,
            icon: TrendingUp,
            color: 'from-emerald-500 to-emerald-600',
            textColor: 'text-emerald-600',
            bgColor: 'bg-emerald-50',
            percentage: funnelData.leads > 0 ? (funnelData.conversions / funnelData.leads) * 100 : 0,
        },
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="p-8">
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-800">Dashboard Overview</h2>
                <p className="text-gray-600 mt-2">Track your webinar funnel performance</p>
            </div>

            <div className="max-w-6xl mx-auto">
                {funnelSteps.map((step, index) => {
                    const Icon = step.icon;
                    const width = step.percentage;

                    return (
                        <div key={index}>
                            <div
                                className="relative bg-white rounded-xl shadow-lg p-6 mb-4 transition-all duration-300 hover:shadow-xl"
                                style={{ maxWidth: `${Math.max(width, 30)}%`, margin: '0 auto 1.5rem' }}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-4 rounded-xl bg-gradient-to-br ${step.color} shadow-lg`}>
                                            <Icon className="w-8 h-8 text-white" />
                                        </div>

                                        <div>
                                            <h3 className="text-xl font-bold text-gray-800">{step.title}</h3>
                                            <p className="text-sm text-gray-500 mt-1">
                                                {step.percentage.toFixed(1)}% of total leads
                                            </p>
                                        </div>
                                    </div>

                                    <div className="text-right">
                                        <div className={`text-4xl font-bold ${step.textColor}`}>
                                            {step.count.toLocaleString()}
                                        </div>
                                        {index > 0 && (
                                            <div className="text-sm text-gray-500 mt-1">
                                                {((step.count / funnelSteps[index - 1].count) * 100).toFixed(1)}% conversion
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="mt-4 bg-gray-100 rounded-full h-3 overflow-hidden">
                                    <div
                                        className={`h-full bg-gradient-to-r ${step.color} transition-all duration-1000 rounded-full`}
                                        style={{ width: `${step.percentage}%` }}
                                    ></div>
                                </div>
                            </div>

                            {index < funnelSteps.length - 1 && (
                                <div className="flex justify-center mb-4">
                                    <ArrowDown className="w-6 h-6 text-gray-400 animate-bounce" />
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
                    <h4 className="text-lg font-semibold mb-2">Total Engagement</h4>
                    <p className="text-3xl font-bold">{funnelData.leads.toLocaleString()}</p>
                    <p className="text-blue-100 text-sm mt-2">Total participants in funnel</p>
                </div>

                <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                    <h4 className="text-lg font-semibold mb-2">Conversion Rate</h4>
                    <p className="text-3xl font-bold">
                        {funnelData.leads > 0 ? ((funnelData.conversions / funnelData.leads) * 100).toFixed(1) : 0}%
                    </p>
                    <p className="text-purple-100 text-sm mt-2">Leads to conversions</p>
                </div>

                <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-lg p-6 text-white">
                    <h4 className="text-lg font-semibold mb-2">Attendance Rate</h4>
                    <p className="text-3xl font-bold">
                        {funnelData.confirmed > 0 ? ((funnelData.attended / funnelData.confirmed) * 100).toFixed(1) : 0}%
                    </p>
                    <p className="text-emerald-100 text-sm mt-2">Confirmed to attended</p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;