import { createContext, useContext, useState, type ReactNode } from 'react';
import { authApi } from '../api/auth';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  language: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<any>;
  verifyEmailOtp: (userId: string, code: string) => Promise<any>;
  register: (data: any) => Promise<any>;
  logout: () => Promise<void>;
  loginWithToken: (token: string) => Promise<User>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // 1. INSTANT LOAD: Read directly from localStorage on first render
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('token');
  });

  async function login(email: string, password: string) {
    const result = await authApi.login(email, password);
    if (result.requires2FA) return result;
    if(!result.token) return result;
    
    localStorage.setItem('token', result.token);
    localStorage.setItem('user', JSON.stringify(result.user));
    setToken(result.token);
    setUser(result.user);
    return result;
  }

  async function verifyEmailOtp(userId: string, code: string){
    const result = await authApi.verifyEmailOtp(userId, code);
    localStorage.setItem('token', result.token);
    localStorage.setItem('user', JSON.stringify(result.user));
    setToken(result.token);
    setUser(result.user);
    return result;
  }

  async function register(data: any) {
    const result = await authApi.register(data);
    localStorage.setItem('token', result.token);
    localStorage.setItem('user', JSON.stringify(result.user));
    setToken(result.token);
    setUser(result.user);
    return result;
  }

  async function logout() {
    const isCustomer = user?.role === 'CUSTOMER';
    try {
      await authApi.logout();
    }catch (error) {
      console.error('Logout API failed:', error);
    
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setToken(null);
      setUser(null);


      if(isCustomer) {
        window.location.href = '/';
      }else {
      window.location.href ='/admin/login';
      }
    }
  }
  
  async function loginWithToken(token: string) {
    localStorage.setItem('token', token);
    try {
      const user = await authApi.getMe();
      localStorage.setItem('user', JSON.stringify(user));
      setToken(token);
      setUser(user);
      return user;
    } catch (error) {
      localStorage.removeItem('token');
      throw error;
    }
  }

  return (
    <AuthContext.Provider value={{
      user,
      token,
      isAuthenticated: !!user,
      login,
      verifyEmailOtp,
      register,
      logout,
      loginWithToken,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
}