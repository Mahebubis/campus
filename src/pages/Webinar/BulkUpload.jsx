import React, { useState, useEffect } from 'react';
import { Upload, Users, Clock, CheckCircle, AlertCircle, FileSpreadsheet, MessageSquare, Calendar, TrendingUp, History, X, ChevronDown, ChevronUp, ArrowLeft } from 'lucide-react';

const BulkUploads = () => {
    const [activeTab, setActiveTab] = useState('whatsapp');
    const [uploadingWhatsapp, setUploadingWhatsapp] = useState(false);
    const [uploadingAttendance, setUploadingAttendance] = useState(false);
    const [whatsappHistory, setWhatsappHistory] = useState([]);
    const [attendanceHistory, setAttendanceHistory] = useState([]);

    useEffect(() => {
        fetchUploadHistory();
    }, []);

    const fetchUploadHistory = async () => {
        try {
            const response = await fetch('https://campus.internshipstudio.com/api/webinars/bulk_upload_history.php', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
                }
            });
            const data = await response.json();
            if (data.success) {
                setWhatsappHistory(data.data.whatsapp || []);
                setAttendanceHistory(data.data.attendance || []);
            }
        } catch (error) {
            console.error('Error fetching history:', error);
        }
    };

    const downloadWhatsappSample = () => {
        const csvContent = `mobile_number
9876543210`;

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "whatsapp_upload_sample.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const downloadAttendanceSample = () => {
        const csvContent = `Full Name,First Seen,Time in Call
Rahul Sharma,10:00 AM,45`;

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "attendance_upload_sample.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };


    const handleWhatsappUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        setUploadingWhatsapp(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch('https://campus.internshipstudio.com/api/webinars/upload_whatsapp.php', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
                },
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                showToast(`Successfully processed ${data.data.matched_count} out of ${data.data.total_count} records`, 'success');
                fetchUploadHistory();
            } else {
                showToast(data.message || 'Upload failed', 'error');
            }
        } catch (error) {
            showToast('Network error. Please try again.', 'error');
        } finally {
            setUploadingWhatsapp(false);
            event.target.value = '';
        }
    };

    const handleAttendanceUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        setUploadingAttendance(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch('https://campus.internshipstudio.com/api/webinars/upload_attendance.php', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('tpo_token')}`
                },
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                showToast(`Successfully processed ${data.data.matched_count} out of ${data.data.total_count} records`, 'success');
                fetchUploadHistory();
            } else {
                showToast(data.message || 'Upload failed', 'error');
            }
        } catch (error) {
            showToast('Network error. Please try again.', 'error');
        } finally {
            setUploadingAttendance(false);
            event.target.value = '';
        }
    };

    const showToast = (message, type = 'success') => {
        const toast = document.createElement('div');
        toast.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 ${type === 'success' ? 'bg-emerald-500' : 'bg-rose-500'
            } text-white font-medium max-w-md`;
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => document.body.removeChild(toast), 300);
        }, 3000);
    };

    const formatDateTime = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const currentHistory = activeTab === 'whatsapp' ? whatsappHistory : attendanceHistory;

    return (
        <div className="h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            {/* Header */}
            <div className="bg-white border-b border-slate-200 px-6 py-4 flex-shrink-0">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-md">
                            <Upload className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Bulk Uploads</h1>
                            <p className="text-sm text-slate-500">Upload WhatsApp and Attendance data</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tab Switcher */}
            <div className="px-6 pt-4 pb-2 flex-shrink-0">
                <div className="flex gap-3">
                    <button
                        onClick={() => setActiveTab('whatsapp')}
                        className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold transition-all text-sm ${activeTab === 'whatsapp'
                            ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                            : 'bg-white text-slate-700 border border-slate-200 hover:border-emerald-300'
                            }`}
                    >
                        <MessageSquare className="w-4 h-4" />
                        WhatsApp Data
                    </button>
                    <button
                        onClick={() => setActiveTab('attendance')}
                        className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold transition-all text-sm ${activeTab === 'attendance'
                            ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                            : 'bg-white text-slate-700 border border-slate-200 hover:border-blue-300'
                            }`}
                    >
                        <Users className="w-4 h-4" />
                        Attendance
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 px-6 pb-6 overflow-hidden">
                <div className="h-full grid grid-cols-12 gap-4">
                    {/* Upload Section - Left Side */}
                    <div className="col-span-5 flex flex-col">
                        <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex-1 flex flex-col">
                            {activeTab === 'whatsapp' ? (
                                <div className="p-5 flex flex-col h-full">
                                    {/* <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                                        <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                                            <MessageSquare className="w-5 h-5 text-emerald-600" />
                                        </div>
                                        <div>
                                            <h3 className="text-base font-bold text-slate-900">Upload WhatsApp Data</h3>
                                            <p className="text-xs text-slate-500">Excel/CSV with mobile numbers</p>
                                        </div>
                                    </div> */}

                                    <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                                                <MessageSquare className="w-5 h-5 text-emerald-600" />
                                            </div>
                                            <div>
                                                <h3 className="text-base font-bold text-slate-900">Upload WhatsApp Data</h3>
                                                <p className="text-xs text-slate-500">Excel/CSV with mobile numbers</p>
                                            </div>
                                        </div>

                                        <button
                                            onClick={downloadWhatsappSample}
                                            className="text-xs px-3 py-1.5 rounded-md bg-emerald-100 text-emerald-700 hover:bg-emerald-200 font-semibold transition"
                                        >
                                            Download Sample CSV
                                        </button>
                                    </div>


                                    <div className="flex-1 flex flex-col justify-center space-y-4 py-4">
                                        <div className="bg-emerald-50 rounded-lg p-3 border border-emerald-200">
                                            <h4 className="text-xs font-semibold text-emerald-900 mb-2 flex items-center gap-2">
                                                <FileSpreadsheet className="w-3.5 h-3.5" />
                                                Required Format:
                                            </h4>
                                            <ul className="text-xs text-emerald-700 space-y-0.5 ml-5">
                                                <li>• Column: <code className="bg-white px-1.5 py-0.5 rounded font-mono text-[10px]">mobile_number</code></li>
                                                <li>• Matches mobile numbers in database</li>
                                                <li>• Sets whatsapp_joined = 1</li>
                                                <li>• Updates pre_intent to "medium" if NULL</li>
                                            </ul>
                                        </div>

                                        <label className="block flex-1">
                                            <div className={`h-full min-h-[200px] relative border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center ${uploadingWhatsapp
                                                ? 'border-emerald-400 bg-emerald-50'
                                                : 'border-slate-300 hover:border-emerald-400 hover:bg-emerald-50/50'
                                                }`}>
                                                {uploadingWhatsapp ? (
                                                    <div className="flex flex-col items-center gap-3">
                                                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-500"></div>
                                                        <p className="text-emerald-600 font-medium text-sm">Processing...</p>
                                                    </div>
                                                ) : (
                                                    <>
                                                        <FileSpreadsheet className="w-12 h-12 text-emerald-500 mb-3" />
                                                        <p className="text-slate-700 font-semibold mb-1">Click to upload Excel/CSV</p>
                                                        <p className="text-xs text-slate-500">Drag and drop or click to browse</p>
                                                    </>
                                                )}
                                                <input
                                                    type="file"
                                                    accept=".xlsx,.xls,.csv"
                                                    onChange={handleWhatsappUpload}
                                                    disabled={uploadingWhatsapp}
                                                    className="hidden"
                                                />
                                            </div>
                                        </label>
                                    </div>
                                </div>
                            ) : (
                                <div className="p-5 flex flex-col h-full">
                                    {/* <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                            <Users className="w-5 h-5 text-blue-600" />
                                        </div>
                                        <div>
                                            <h3 className="text-base font-bold text-slate-900">Upload Attendance</h3>
                                            <p className="text-xs text-slate-500">CSV with attendance data</p>
                                        </div>
                                    </div> */}
                                    <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                                <Users className="w-5 h-5 text-blue-600" />
                                            </div>
                                            <div>
                                                <h3 className="text-base font-bold text-slate-900">Upload Attendance</h3>
                                                <p className="text-xs text-slate-500">CSV with attendance data</p>
                                            </div>
                                        </div>

                                        <button
                                            onClick={downloadAttendanceSample}
                                            className="text-xs px-3 py-1.5 rounded-md bg-blue-100 text-blue-700 hover:bg-blue-200 font-semibold transition"
                                        >
                                            Download Sample CSV
                                        </button>
                                    </div>


                                    <div className="flex-1 flex flex-col justify-center space-y-4 py-4">
                                        <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                                            <h4 className="text-xs font-semibold text-blue-900 mb-2 flex items-center gap-2">
                                                <FileSpreadsheet className="w-3.5 h-3.5" />
                                                Required Columns:
                                            </h4>
                                            <ul className="text-xs text-blue-700 space-y-0.5 ml-5">
                                                <li>• <code className="bg-white px-1.5 py-0.5 rounded font-mono text-[10px]">Full Name</code></li>
                                                <li>• <code className="bg-white px-1.5 py-0.5 rounded font-mono text-[10px]">First Seen</code></li>
                                                <li>• <code className="bg-white px-1.5 py-0.5 rounded font-mono text-[10px]">Time in Call</code></li>
                                                <li>• Matches first name in database</li>
                                                <li>• Sets attended = 1</li>
                                            </ul>
                                        </div>

                                        <label className="block flex-1">
                                            <div className={`h-full min-h-[200px] relative border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center ${uploadingAttendance
                                                ? 'border-blue-400 bg-blue-50'
                                                : 'border-slate-300 hover:border-blue-400 hover:bg-blue-50/50'
                                                }`}>
                                                {uploadingAttendance ? (
                                                    <div className="flex flex-col items-center gap-3">
                                                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
                                                        <p className="text-blue-600 font-medium text-sm">Processing...</p>
                                                    </div>
                                                ) : (
                                                    <>
                                                        <FileSpreadsheet className="w-12 h-12 text-blue-500 mb-3" />
                                                        <p className="text-slate-700 font-semibold mb-1">Click to upload CSV</p>
                                                        <p className="text-xs text-slate-500">Drag and drop or click to browse</p>
                                                    </>
                                                )}
                                                <input
                                                    type="file"
                                                    accept=".csv"
                                                    onChange={handleAttendanceUpload}
                                                    disabled={uploadingAttendance}
                                                    className="hidden"
                                                />
                                            </div>
                                        </label>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Upload History - Right Side */}
                    <div className="col-span-7 flex flex-col">
                        <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex-1 flex flex-col overflow-hidden">
                            <div className="p-4 border-b border-slate-200 flex-shrink-0">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <History className="w-5 h-5 text-indigo-600" />
                                        <h2 className="text-base font-bold text-slate-900">Upload History</h2>
                                    </div>
                                    {currentHistory.length > 0 && (
                                        <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
                                            {currentHistory.length} uploads
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="flex-1 overflow-y-auto">
                                {currentHistory.length > 0 ? (
                                    <div className="divide-y divide-slate-100">
                                        {currentHistory.map((item, index) => (
                                            <div key={item.id} className="p-4 hover:bg-slate-50 transition-colors">
                                                {activeTab === 'whatsapp' ? (
                                                    // WhatsApp History Item
                                                    <div className="space-y-3">
                                                        <div className="flex items-start justify-between">
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-9 h-9 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                                                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                                                                </div>
                                                                <div>
                                                                    <p className="text-sm font-semibold text-slate-900">{item.uploaded_by_name}</p>
                                                                    <p className="text-xs text-slate-400">{formatDateTime(item.uploaded_at)}</p>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="grid grid-cols-4 gap-2">
                                                            <div className="bg-slate-50 rounded-lg p-2.5 border border-slate-200">
                                                                <p className="text-[10px] text-slate-500 font-medium mb-0.5">Total Records</p>
                                                                <p className="text-lg font-bold text-slate-700">{item.total_count}</p>
                                                            </div>
                                                            <div className="bg-emerald-50 rounded-lg p-2.5 border border-emerald-200">
                                                                <p className="text-[10px] text-emerald-600 font-medium mb-0.5">Matched</p>
                                                                <p className="text-lg font-bold text-emerald-700">{item.matched_count}</p>
                                                            </div>
                                                            <div className="bg-yellow-50 rounded-lg p-2.5 border border-yellow-200">
                                                                <p className="text-[10px] text-yellow-600 font-medium mb-0.5">Intent Updated</p>
                                                                <p className="text-lg font-bold text-yellow-700">{item.intent_updated_count}</p>
                                                            </div>
                                                            <div className="bg-blue-50 rounded-lg p-2.5 border border-blue-200">
                                                                <p className="text-[10px] text-blue-600 font-medium mb-0.5">Match Rate</p>
                                                                <p className="text-lg font-bold text-blue-700">
                                                                    {((item.matched_count / item.total_count) * 100).toFixed(0)}%
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    // Attendance History Item
                                                    <div className="space-y-3">
                                                        <div className="flex items-start justify-between">
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                                                    <Users className="w-4 h-4 text-blue-600" />
                                                                </div>
                                                                <div>
                                                                    <p className="text-sm font-semibold text-slate-900">{item.uploaded_by_name}</p>
                                                                    <p className="text-xs text-slate-400">{formatDateTime(item.uploaded_at)}</p>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="grid grid-cols-4 gap-2">
                                                            <div className="bg-slate-50 rounded-lg p-2.5 border border-slate-200">
                                                                <p className="text-[10px] text-slate-500 font-medium mb-0.5">Total Records</p>
                                                                <p className="text-lg font-bold text-slate-700">{item.total_count}</p>
                                                            </div>
                                                            <div className="bg-blue-50 rounded-lg p-2.5 border border-blue-200">
                                                                <p className="text-[10px] text-blue-600 font-medium mb-0.5">Matched</p>
                                                                <p className="text-lg font-bold text-blue-700">{item.matched_count}</p>
                                                            </div>
                                                            <div className="bg-indigo-50 rounded-lg p-2.5 border border-indigo-200">
                                                                <p className="text-[10px] text-indigo-600 font-medium mb-0.5">Match Rate</p>
                                                                <p className="text-lg font-bold text-indigo-700">
                                                                    {((item.matched_count / item.total_count) * 100).toFixed(0)}%
                                                                </p>
                                                            </div>
                                                            <div className="bg-purple-50 rounded-lg p-2.5 border border-purple-200">
                                                                <p className="text-[10px] text-purple-600 font-medium mb-0.5">Unmatched</p>
                                                                <p className="text-lg font-bold text-purple-700">{item.total_count - item.matched_count}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="h-full flex items-center justify-center p-8">
                                        <div className="text-center">
                                            {activeTab === 'whatsapp' ? (
                                                <>
                                                    <MessageSquare className="w-16 h-16 text-slate-300 mx-auto mb-3" />
                                                    <p className="text-slate-500 text-sm">No WhatsApp upload history yet</p>
                                                </>
                                            ) : (
                                                <>
                                                    <Users className="w-16 h-16 text-slate-300 mx-auto mb-3" />
                                                    <p className="text-slate-500 text-sm">No attendance upload history yet</p>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BulkUploads;