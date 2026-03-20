import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {

  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(localStorage.getItem('name'));


  console.log(user, "kam ni hua")

  // Token se authentication
  const isAuthenticated = !!token;

  // ✅ Login (Server se name aayega)
  const login = (newToken, name) => {
    setToken(newToken);
    setUser(name);

    localStorage.setItem('token', newToken);
    localStorage.setItem('name', name);
  };

  // 🔄 Page refresh par restore
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedName = localStorage.getItem('name');

    if (savedToken && savedName) {
      setToken(savedToken);
      setUser(savedName);
    }
  }, []);

  // Logout
  const logout = () => {
    setToken(null);
    setUser(null);

    localStorage.removeItem('token');
    localStorage.removeItem('name');
  };

  const value = {
    token,
    user,            // 👈 IMPORTANT
    isAuthenticated,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};