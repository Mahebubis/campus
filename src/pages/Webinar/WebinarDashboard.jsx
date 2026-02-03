// import React, { useState } from 'react';
// import WebinarFunnel from './WebinarFunnel';
// import WebinarList from './WebinarList';
// import WebinarDetail from './WebinarDetail';
// import Sidebar from './Sidebar';

// const WebinarDashboard = ({onLogout, name, email}) => {
//     //   const [activeView, setActiveView] = useState('funnel');
//     const [activeView, setActiveView] = useState('dashboard');

//     const [selectedWebinarDate, setSelectedWebinarDate] = useState(null);

//     const handleViewWebinarDetail = (webinarDate) => {
//         setSelectedWebinarDate(webinarDate);
//         setActiveView('webinar-detail');
//     };


//     const renderContent = () => {
//         switch (activeView) {
//             case 'dashboard':
//                 return <WebinarFunnel onSwitchToList={() => setActiveView('webinars')} />;

//             case 'webinars':
//                 return (
//                     <WebinarList
//                         onViewDetail={handleViewWebinarDetail}
//                     />
//                 );

//             case 'webinar-detail':
//                 return (
//                     <WebinarDetail
//                         webinarDate={selectedWebinarDate}
//                         onBack={() => setActiveView('webinars')}
//                     />
//                 );

//             default:
//                 return <WebinarFunnel />;
//         }
//     };


//     return (
//         <div className="flex min-h-screen bg-gray-100">
//             {/* Webinar Sidebar */}
//             <Sidebar
//                 activeView={activeView}
//                 setActiveView={setActiveView}
//                 onLogout={onLogout}
//                 name={name}
//                 email={email}
//             />

//             {/* Main Content */}
//             <div className="flex-1 overflow-auto">
//                 {renderContent()}
//             </div>
//         </div>
//     );

// };

// export default WebinarDashboard;







import React, { useState } from 'react';
import WebinarFunnel from './WebinarFunnel';
import WebinarList from './WebinarList';
import WebinarDetail from './WebinarDetail';
import AccountManagement from './AccountManagement';
import AssignLeads from './AssignLeads';
import History from './History';
import Sidebar from './Sidebar';
import CounsellorManagement from './CounsellorManagement ';
import QandA from './QandA';
import WebinarAttendance from './WebinarAttendance';
import BulkUploads from './BulkUpload';

const WebinarDashboard = ({ onLogout, name, email, user }) => {
    const [activeView, setActiveView] = useState('dashboard');
    const [selectedWebinarDate, setSelectedWebinarDate] = useState(null);
    const [selectedCounsellor, setSelectedCounsellor] = useState(null);

    const handleViewWebinarDetail = (webinarDate) => {
        setSelectedWebinarDate(webinarDate);
        setActiveView('webinar-detail');
    };

    const handleAssignLeads = (counsellorId) => {
        setSelectedCounsellor(counsellorId);
        setActiveView(`assign-leads-${counsellorId}`);
    };

    const handleEditAssignedLeads = (counsellorId) => {
        setSelectedCounsellor(counsellorId);
        setActiveView(`edit-leads-${counsellorId}`);
    };

    const renderContent = () => {
        switch (true) {
            case activeView === 'dashboard':
                return <WebinarFunnel />;

            case activeView === 'webinars':
                return <WebinarList onViewDetail={handleViewWebinarDetail} />;

            // case activeView === 'webinar-detail':
            //     return <WebinarDetail webinarDate={selectedWebinarDate} onBack={() => setActiveView('webinars')} />;

            case activeView === 'webinar-detail':
                return <WebinarDetail webinarDate={selectedWebinarDate} onBack={() => setActiveView('webinars')} userRole={user?.user_role} userId={user?.id} />;

            case activeView === 'account-management':
                return <AccountManagement user={user} />;

            case activeView === 'assign-leads':
                return <CounsellorManagement onAssignLeads={handleAssignLeads} onEditAssignedLeads={handleEditAssignedLeads} />;

            case activeView.startsWith('assign-leads-'):
                return <AssignLeads counsellorId={selectedCounsellor} mode="assign" onBack={() => setActiveView('assign-leads')} />;

            case activeView.startsWith('edit-leads-'):
                return <AssignLeads counsellorId={selectedCounsellor} mode="edit" onBack={() => setActiveView('assign-leads')} />;

            case activeView === 'history':
                return <History />;

                case activeView === 'attendance':
                return <WebinarAttendance />;

                case activeView === 'bulkuploads':
                return <BulkUploads />;

                case activeView === 'qna':
            return <QandA />;

            default:
                return <WebinarFunnel />;
        }
    };

    return (
        <div className="flex min-h-screen bg-gray-100">
            <Sidebar
                activeView={activeView}
                setActiveView={setActiveView}
                onLogout={onLogout}
                name={name}
                email={email}
                userRole={user?.user_role || 'counsellor'}
            />
            <div className="flex-1 overflow-auto">
                {renderContent()}
            </div>
        </div>
    );
};

export default WebinarDashboard;