import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('ticketapp_session');
    if (token) {
      // In a real app, you would validate the token with your backend
      setCurrentUser({ token, email: 'demo@example.com' });
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Mock authentication - replace with real API call
      if (email && password) {
        const token = Math.random().toString(36).substring(2);
        localStorage.setItem('ticketapp_session', token);
        setCurrentUser({ token, email });
        return { success: true };
      } else {
        throw new Error('Please enter both email and password');
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const signup = async (email, password, name) => {
    try {
      // Mock signup - replace with real API call
      if (email && password && name) {
        const token = Math.random().toString(36).substring(2);
        localStorage.setItem('ticketapp_session', token);
        setCurrentUser({ token, email });
        return { success: true };
      } else {
        throw new Error('Please fill all fields');
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('ticketapp_session');
    setCurrentUser(null);
  };

  const value = {
    currentUser,
    login,
    signup,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};