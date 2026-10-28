import React, { useState, useEffect } from 'react';
import { AdminAuthContext } from './AdminAuthContextDef';
import { adminApi } from '../api';

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('portfolio_admin_token'));
  const [username, setUsername] = useState<string | null>(() => localStorage.getItem('portfolio_admin_user'));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const verifyToken = async () => {
      const savedToken = localStorage.getItem('portfolio_admin_token');
      if (!savedToken) {
        setIsLoading(false);
        return;
      }

      try {
        const user = await adminApi.getMe();
        setUsername(user.username);
        setToken(savedToken);
      } catch {
        // Token invalid or expired
        localStorage.removeItem('portfolio_admin_token');
        localStorage.removeItem('portfolio_admin_user');
        setToken(null);
        setUsername(null);
      } finally {
        setIsLoading(false);
      }
    };

    verifyToken();
  }, []);

  const login = (newToken: string, newUsername: string) => {
    localStorage.setItem('portfolio_admin_token', newToken);
    localStorage.setItem('portfolio_admin_user', newUsername);
    setToken(newToken);
    setUsername(newUsername);
  };

  const logout = () => {
    localStorage.removeItem('portfolio_admin_token');
    localStorage.removeItem('portfolio_admin_user');
    setToken(null);
    setUsername(null);
  };

  return (
    <AdminAuthContext.Provider
      value={{
        isAuthenticated: !!token,
        username,
        token,
        login,
        logout,
        isLoading
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export { useAdminAuth } from './useAdminAuth';
