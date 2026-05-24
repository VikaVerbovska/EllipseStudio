import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { authApi } from '../api/services';
 
const AuthContext = createContext(null);
 
export function AuthProvider({ children }) {
  const [user, setUser]     = useState(() => {
    try { return JSON.parse(localStorage.getItem('ellipse_user')); } catch { return null; }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState('');
 
  const saveSession = (token, userData) => {
    localStorage.setItem('ellipse_token', token);
    localStorage.setItem('ellipse_user', JSON.stringify(userData));
    setUser(userData);
  };
 
  const register = useCallback(async (formData) => {
    setLoading(true); setError('');
    try {
      const { data } = await authApi.register(formData);
      saveSession(data.token, data.user);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Помилка реєстрації');
      return false;
    } finally { setLoading(false); }
  }, []);
 
  const login = useCallback(async (formData) => {
    setLoading(true); setError('');
    try {
      const { data } = await authApi.login(formData);
      saveSession(data.token, data.user);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Невірний email або пароль');
      return false;
    } finally { setLoading(false); }
  }, []);
 
  const logout = useCallback(() => {
    localStorage.removeItem('ellipse_token');
    localStorage.removeItem('ellipse_user');
    setUser(null);
  }, []);
 
  const updateUser = useCallback(async (data) => {
    try {
      const res = await authApi.updateMe(data);
      const updated = res.data.user;
      localStorage.setItem('ellipse_user', JSON.stringify(updated));
      setUser(updated);
      return true;
    } catch { return false; }
  }, []);
 
  // Sync user from server on mount if token exists
  useEffect(() => {
    const token = localStorage.getItem('ellipse_token');
    if (!token) return;
    authApi.getMe()
      .then(({ data }) => {
        localStorage.setItem('ellipse_user', JSON.stringify(data.user));
        setUser(data.user);
      })
      .catch(() => {});
  }, []);
 
  return (
    <AuthContext.Provider value={{ user, loading, error, register, login, logout, updateUser, setError }}>
      {children}
    </AuthContext.Provider>
  );
}
 
export const useAuth = () => useContext(AuthContext);
