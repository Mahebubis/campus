// import React from 'react';
// import { LayoutDashboard, Calendar } from 'lucide-react';
// import { FaSignOutAlt } from 'react-icons/fa';

// const Sidebar = ({ activeView, setActiveView, onLogout, name, email }) => {
//     const initial = name ? name.charAt(0).toUpperCase() : '?';

//     const menuItems = [
//         {
//             id: 'dashboard',
//             label: 'Dashboard',
//             icon: LayoutDashboard,
//         },
//         {
//             id: 'webinars',
//             label: 'Webinars',
//             icon: Calendar,
//         },
//     ];

//     return (
//         <div className="w-64 bg-gradient-to-b from-indigo-900 to-indigo-800 text-white shadow-2xl relative min-h-screen flex flex-col">
//             <div className="p-6 border-b border-indigo-700">
//                 <h1 className="text-2xl font-bold tracking-tight">Webinar Portal</h1>
//                 <p className="text-indigo-300 text-sm mt-1">Management System</p>
//             </div>

//             <nav className="flex-1 mt-6 px-3 overflow-y-auto">
//                 {menuItems.map((item) => {
//                     const Icon = item.icon;
//                     const isActive = activeView === item.id ||
//                         (activeView === 'webinar-detail' && item.id === 'webinars');

//                     return (
//                         <button
//                             key={item.id}
//                             onClick={() => setActiveView(item.id)}
//                             className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all duration-200 ${isActive
//                                 ? 'bg-white text-indigo-900 shadow-lg'
//                                 : 'text-indigo-100 hover:bg-indigo-700 hover:text-white'
//                                 }`}
//                         >
//                             <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-900' : ''}`} />
//                             <span className="font-medium">{item.label}</span>
//                         </button>
//                     );
//                 })}
//             </nav>



//             <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-indigo-700">
//                 <div className="flex items-center">
//                     <div className="flex-shrink-0">
//                         {/* <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-white font-semibold shadow-md">
//                             TP
//                         </div> */}
//                         <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-white font-semibold shadow-md">
//                             {initial}
//                         </div>

//                     </div>
//                     {/* <div className="ml-3 flex-1">
//                         <p className="text-sm font-medium text-white">{name}</p>
//                         <p className="text-xs text-indigo-300">{email}</p>
//                     </div> */}
//                     <div className="ml-3 flex-1 min-w-0">
//                         <p className="text-sm font-medium text-white break-words">
//                             {name}
//                         </p>
//                         <p className="text-xs text-indigo-300 break-all leading-snug">
//                             {email}
//                         </p>
//                     </div>

//                     <button
//                         onClick={onLogout}
//                         className="ml-2 p-2 text-indigo-300 hover:text-white hover:bg-indigo-700 rounded-lg transition-colors"
//                         title="Logout"
//                     >
//                         <FaSignOutAlt className="h-5 w-5" />
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Sidebar;







import React from 'react';
import { LayoutDashboard, CalendarCheck, Calendar, Upload, Users, UserPlus, History, MessageSquare } from 'lucide-react';
import { FaSignOutAlt } from 'react-icons/fa';

const Sidebar = ({ activeView, setActiveView, onLogout, name, email, userRole }) => {
    const initial = name ? name.charAt(0).toUpperCase() : '?';
    const isAdmin = userRole === 'admin';

    const menuItems = [
        {
            id: 'dashboard',
            label: 'Dashboard',
            icon: LayoutDashboard,
            adminOnly: false
        },
        {
            id: 'webinars',
            label: 'Webinars',
            icon: Calendar,
            adminOnly: false
        },

        // Admin-only menu items
        {
            id: 'account-management',
            label: 'Account Management',
            icon: UserPlus,
            adminOnly: true
        },
        {
            id: 'assign-leads',
            label: 'Assign Leads',
            icon: Users,
            adminOnly: true
        },
        {
            id: 'history',
            label: 'History',
            icon: History,
            adminOnly: true
        },
        {
            id: 'qna',
            label: 'Q&A',
            icon: MessageSquare,
            adminOnly: false
        },

        {
            id: 'attendance',
            label: 'Attendance',
            icon: CalendarCheck,
            adminOnly: false
        },
        {
            id: 'bulkuploads',
            label: 'Bulk Uploads',
            icon: Upload,
            adminOnly: true
        },
    ];

    // Filter menu items based on user role
    const filteredMenuItems = menuItems.filter(item => !item.adminOnly || isAdmin);

    return (
        <div className="w-64 bg-gradient-to-b from-indigo-900 to-indigo-800 text-white shadow-2xl relative min-h-screen flex flex-col">
            {/* <div className="p-6 border-b border-indigo-700">
                <h1 className="text-2xl font-bold tracking-tight">Webinar Portal</h1>
                <p className="text-indigo-300 text-sm mt-1">Management System</p>
                {isAdmin && (
                    <span className="inline-block mt-2 px-2 py-1 bg-amber-500 text-xs font-semibold rounded">
                        ADMIN
                    </span>
                )}
            </div> */}

            <div className="p-6 border-b border-indigo-700">
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-lg">
                        <img
                            src="/mainLogo.png"
                            alt="Logo"
                            className="w-10 h-10 object-contain"
                        />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight">Webinar Portal</h1>
                        <p className="text-indigo-300 text-xs">Management System</p>
                    </div>
                </div>
                {isAdmin && (
                    <span className="inline-block px-2 py-1 bg-amber-500 text-xs font-semibold rounded">
                        ADMIN
                    </span>
                )}
            </div>

            <nav className="flex-1 mt-6 px-3 overflow-y-auto">
                {filteredMenuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeView === item.id ||
                        (activeView === 'webinar-detail' && item.id === 'webinars') ||
                        (activeView.startsWith('assign-leads-') && item.id === 'assign-leads');

                    return (
                        <button
                            key={item.id}
                            onClick={() => setActiveView(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all duration-200 ${isActive
                                ? 'bg-white text-indigo-900 shadow-lg'
                                : 'text-indigo-100 hover:bg-indigo-700 hover:text-white'
                                }`}
                        >
                            <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-900' : ''}`} />
                            <span className="font-medium text-sm">{item.label}</span>
                        </button>
                    );
                })}
            </nav>

            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-indigo-700">
                <div className="flex items-center">
                    <div className="flex-shrink-0">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-white font-semibold shadow-md">
                            {initial}
                        </div>
                    </div>
                    <div className="ml-3 flex-1 min-w-0">
                        <p className="text-sm font-medium text-white break-words">
                            {name}
                        </p>
                        <p className="text-xs text-indigo-300 break-all leading-snug">
                            {email}
                        </p>
                    </div>
                    <button
                        onClick={onLogout}
                        className="ml-2 p-2 text-indigo-300 hover:text-white hover:bg-indigo-700 rounded-lg transition-colors"
                        title="Logout"
                    >
                        <FaSignOutAlt className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;