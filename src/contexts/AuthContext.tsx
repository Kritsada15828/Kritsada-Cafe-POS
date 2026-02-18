'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';

type User = { name: string; email: string; avatarUrl: string };

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => void;
  logout: () => void;
  googleLogin: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for a logged-in user
    const storedUser = localStorage.getItem('cafezen-user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email: string, pass: string) => {
    // Mock login, any credentials work for demo
    if (email && pass) {
      const demoUser = {
        name: email.split('@')[0] || 'Demo User',
        email: email,
        avatarUrl: `https://i.pravatar.cc/150?u=${email}`,
      };
      setUser(demoUser);
      localStorage.setItem('cafezen-user', JSON.stringify(demoUser));
    }
  };

  const googleLogin = () => {
    const demoUser = {
        name: 'Google User',
        email: 'google.user@example.com',
        avatarUrl: `https://i.pravatar.cc/150?u=google`,
    };
    setUser(demoUser);
    localStorage.setItem('cafezen-user', JSON.stringify(demoUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cafezen-user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, googleLogin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
