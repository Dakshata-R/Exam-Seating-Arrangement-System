import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        // In a real app, you would verify the token with your backend
        const userData = JSON.parse(atob(token.split('.')[1]));
        setUser(userData);
      } catch (error) {
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const mockUsers = [
      {
        id: 1,
        email: 'dakshata277@gmail.com',
        password: 'admin123',
        name: 'Admin User',
        role: 'admin'
      },
      {
        id: 2,
        email: 'student@example.com',
        password: 'student123',
        name: 'John Doe',
        role: 'student'
      }
    ];

    const user = mockUsers.find(u => u.email === email && u.password === password);
    
    if (user) {
      const tokenPayload = {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        exp: Math.floor(Date.now() / 1000) + (60 * 60) // 1 hour expiry
      };
      
      const token = btoa(JSON.stringify(tokenPayload));
      localStorage.setItem('token', token);
      setUser({
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      });
      return { success: true, data: user };
    }
    
    return { success: false, error: 'Invalid credentials' };
  };

  const register = async (name, email, password) => {
    const mockUser = {
      id: Date.now(),
      name,
      email,
      role: 'student'
    };

    const tokenPayload = {
      id: mockUser.id,
      email: mockUser.email,
      name: mockUser.name,
      role: mockUser.role,
      exp: Math.floor(Date.now() / 1000) + (60 * 60)
    };
    
    const token = btoa(JSON.stringify(tokenPayload));
    localStorage.setItem('token', token);
    setUser({
      id: mockUser.id,
      email: mockUser.email,
      name: mockUser.name,
      role: mockUser.role
    });

    return { success: true, data: mockUser };
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};