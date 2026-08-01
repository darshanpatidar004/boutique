import React, { createContext, useContext, useState, useEffect } from 'react';
import { api, type User } from '../services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, phone: string, password: string) => Promise<boolean>;
  logout: () => void;
  wishlist: number[];
  toggleWishlist: (itemId: number) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const savedUser = localStorage.getItem('user');
      if (!savedUser) return null;
      const parsed = JSON.parse(savedUser);
      return parsed && typeof parsed === 'object' && parsed.email ? parsed : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
  const [wishlist, setWishlist] = useState<number[]>(() => {
    try {
      const savedWish = localStorage.getItem('wishlist');
      if (!savedWish) return [1, 3];
      const parsed = JSON.parse(savedWish);
      return Array.isArray(parsed) ? parsed : [1, 3];
    } catch {
      return [1, 3];
    }
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  useEffect(() => {
    if (token) {
      api.get('/auth/me')
        .then((res) => {
          if (res.data && typeof res.data === 'object' && res.data.email) {
            setUser(res.data);
            localStorage.setItem('user', JSON.stringify(res.data));
          }
        })
        .catch(() => {
          // Token invalid or static deployment
        });
    }
  }, [token]);


  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const res = await api.post('/auth/login', { email, password });
      const { access_token, user: loggedUser } = res.data;
      setToken(access_token);
      setUser(loggedUser);
      localStorage.setItem('token', access_token);
      localStorage.setItem('user', JSON.stringify(loggedUser));
      showToast(`Welcome back, ${loggedUser.name}!`);
      return true;
    } catch (err: any) {
      showToast(err.response?.data?.detail || 'Login failed. Please check credentials.');
      return false;
    }
  };

  const register = async (name: string, email: string, phone: string, password: string): Promise<boolean> => {
    try {
      const res = await api.post('/auth/register', { name, email, phone, password });
      const { access_token, user: newUser } = res.data;
      setToken(access_token);
      setUser(newUser);
      localStorage.setItem('token', access_token);
      localStorage.setItem('user', JSON.stringify(newUser));
      showToast(`Welcome to Classy Missy, ${newUser.name}!`);
      return true;
    } catch (err: any) {
      showToast(err.response?.data?.detail || 'Registration failed.');
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    showToast('Logged out successfully.');
  };

  const toggleWishlist = (itemId: number) => {
    let updated: number[];
    if (wishlist.includes(itemId)) {
      updated = wishlist.filter(id => id !== itemId);
      showToast('Removed item from your wishlist');
    } else {
      updated = [...wishlist, itemId];
      showToast('Added item to your wishlist ❤');
    }
    setWishlist(updated);
    localStorage.setItem('wishlist', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, wishlist, toggleWishlist, toastMessage, showToast }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
