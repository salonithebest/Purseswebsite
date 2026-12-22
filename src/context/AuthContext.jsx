import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiUrl } from '../utils/api';

const AuthContext = createContext();

const safeReadUser = () => {
  try {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  } catch {
    localStorage.removeItem('user');
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '');
  const [user, setUser] = useState(safeReadUser);

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const login = useCallback(({ token: nextToken, user: nextUser }) => {
    if (nextToken) setToken(nextToken);
    if (nextUser) setUser(nextUser);
  }, []);

  const updateUser = useCallback((nextUser) => {
    setUser(nextUser);
  }, []);

  const logout = useCallback(() => {
    setToken('');
    setUser(null);
  }, []);

  const authFetch = useCallback(
    async (url, options = {}) => {
      const targetUrl = /^https?:\/\//i.test(url) ? url : apiUrl(url);
      const isFormData = options.body instanceof FormData;
      const headers = {
        ...(!isFormData && options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      };

      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const response = await fetch(targetUrl, { ...options, headers });
      if (response.status === 401 && token) {
        // Clear expired/invalid token so user can re-authenticate cleanly
        setToken('');
        setUser(null);
      }
      return response;
    },
    [token]
  );

  // Hydrate profile on mount when a token exists without user details
  useEffect(() => {
    if (!token || user) return;
    let cancelled = false;

    const loadProfile = async () => {
      try {
        const res = await fetch(apiUrl('/api/auth/profile'), {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          if (res.status === 401 && !cancelled) logout();
          return;
        }
        const data = await res.json();
        if (!cancelled && data.user) {
          setUser(data.user);
        }
      } catch {
        // Ignore offline errors silently
      }
    };

    loadProfile();
    return () => {
      cancelled = true;
    };
  }, [token, user, logout]);

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        login,
        logout,
        updateUser,
        authFetch,
        isAuthenticated: Boolean(token),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
