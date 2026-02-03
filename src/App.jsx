import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Auth from './pages/Auth/Auth';
import MainLayout from './components/Layout/MainLayout';
import Dashboard from './pages/Dashboard/Dashboard';
import Students from './pages/Students/Students';
import Analytics from './pages/Analytics/Analytics';
import Companies from './pages/Drives/Companies';
import DriveManagement from './pages/Drives/DriveManagement';
import Settings from './pages/Settings/Settings';
import apiService from './services/api';
import './App.css';
import WebinarRegistration from './pages/Webinar/WebinarRegistration';
import WebinarDashboard from './pages/Webinar/WebinarDashboard';
import WebinarThankYouPage from './pages/Webinar/WebinarThankYouPage';
import ViewFullProfile from './pages/Webinar/ViewFullProfile';
import CompanyDetail from './pages/Drives/CompanyDetail';
import SessionGuard from './SessionGuard';
import FeedbackForm from './pages/Webinar/FeedbackForm';
import WebinarFeedback from './pages/Webinar/WebinarFeedback';
import CsvPaymentUpload from './pages/Webinar/upload';
import EditCompany from './pages/Drives/EditCompany';
import WebinarStaticFunnel from './pages/Webinar/WebinarStaticFunnel';

function App() {

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const isWebinarUser = Number(user?.is_for_webinar) === 1;


  // function SessionValidator({ setIsAuthenticated, setUser, handleLogout }) {
  //   const location = useLocation();

  //   useEffect(() => {
  //     const validate = async () => {
  //       const token = localStorage.getItem('tpo_token');

  //       if (!token) {
  //         setIsAuthenticated(false);
  //         setUser(null);
  //         return;
  //       }

  //       try {
  //         const res = await apiService.validateSession();

  //         if (res.success) {
  //           setIsAuthenticated(true);
  //           setUser(res.data.user);
  //         } else {
  //           await handleLogout();
  //         }
  //       } catch (err) {
  //         await handleLogout();
  //       }
  //     };

  //     validate();
  //   }, [location.key]); // 🔥 runs on first load + every navigation

  //   return null;
  // }



  useEffect(() => {
    // Check if user is already authenticated
    const checkAuth = async () => {
      const token = localStorage.getItem('tpo_token');
      if (token) {
        try {
          const response = await apiService.validateSession();
          if (response.success) {
            setIsAuthenticated(true);
            setUser(response.data.user);
          } else {
            localStorage.removeItem('tpo_token');
          }
        } catch (error) {
          console.error('Auth validation error:', error);
          localStorage.removeItem('tpo_token');
        }
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const handleLogin = (userData) => {
    setIsAuthenticated(true);
    setUser(userData);
  };

  const handleLogout = async () => {
    await apiService.logout();
    setIsAuthenticated(false);
    setUser(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <SessionGuard
        setIsAuthenticated={setIsAuthenticated}
        setUser={setUser}
        handleLogout={handleLogout}
      />
      <Routes>
        {/* Public Webinar Registration Route - Accessible without authentication */}
        {/* <Route path="/webinar-registration" element={<WebinarRegistration />} /> */}
        <Route
          path="/webinar-registration"
          element={
            isAuthenticated
              ? isWebinarUser
                ? <Navigate to="/webinars" replace />
                : <Navigate to="/dashboard" replace />
              : <WebinarRegistration />
          }
        />


        <Route
          path="/webinar-one"
          element={
            isAuthenticated
              ? isWebinarUser
                ? <Navigate to="/webinars" replace />
                : <Navigate to="/dashboard" replace />
              : <FeedbackForm />
          }
        />


        <Route
          path="/get-certificate"
          element={
            isAuthenticated
              ? isWebinarUser
                ? <Navigate to="/webinars" replace />
                : <Navigate to="/dashboard" replace />
              : <WebinarFeedback />
          }
        />


        <Route
          path="/upload"
          element={
            isAuthenticated
              ? isWebinarUser
                ? <Navigate to="/webinars" replace />
                : <Navigate to="/dashboard" replace />
              : <CsvPaymentUpload />
          }
        />


        <Route path="/full-profile" element={<ViewFullProfile />} />

        <Route
          path="/thank-you"
          element={<WebinarThankYouPage />}
        />



        <Route
          path="/auth"
          element={
            isAuthenticated ? (
              isWebinarUser
                ? <Navigate to="/webinars" replace />
                : <Navigate to="/dashboard" replace />
            ) : (
              <Auth onLogin={handleLogin} />
            )
          }
        />





        {/* Protected Routes */}
        <Route
          path="/*"
          element={
            isAuthenticated ? (
              isWebinarUser ? (
                // 🔒 WEBINAR USERS — ONLY WEBINARS
                <Routes>
                  {/* <Route
                    path="/webinars"
                    element={<WebinarDashboard onLogout={handleLogout} name={user.name} email={user.email} />}
                  /> */}
                  <Route path="/webinars" element={<WebinarDashboard onLogout={handleLogout} name={user.full_name} email={user.email} user={user} />} />
                  <Route path="/sales-funnel" element={<WebinarStaticFunnel onLogout={handleLogout} name={user.full_name} email={user.email} user={user} />} />
                  <Route path="*" element={<Navigate to="/webinars" replace />} />
                </Routes>
              ) : (
                // 🔓 NORMAL USERS — FULL APP
                <MainLayout onLogout={handleLogout} user={user}>
                  <Routes>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/students" element={<Students />} />
                    <Route path="/analytics" element={<Analytics />} />
                    <Route path="/companies" element={<Companies />} />
                    <Route path="/companies/:id" element={<CompanyDetail />} />
                    <Route path="/companies/:id/edit" element={<EditCompany />} />
                    <Route path="/drives" element={<DriveManagement />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                  </Routes>
                </MainLayout>
              )
            ) : (
              <Navigate to="/auth" replace />
            )
          }
        />


      </Routes>
    </Router>
  );
}

export default App;