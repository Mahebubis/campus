import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import apiService from './services/api';

const SessionGuard = ({ onLogout, setUser, setIsAuthenticated }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const validateSession = async () => {
    const token = localStorage.getItem('tpo_token');
    if (!token) return;

    try {
      const res = await apiService.validateSession();

      if (res.success) {
        setIsAuthenticated(true);
        setUser(res.data.user);
      } else {
        await onLogout();
        navigate('/auth', { replace: true });
      }
    } catch (err) {
      await onLogout();
      navigate('/auth', { replace: true });
    }
  };

  useEffect(() => {
    validateSession(); // ✅ runs on first load AND navigation
  }, [location.key]);

  return null;
};

export default SessionGuard;
