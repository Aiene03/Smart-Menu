import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthContextValue {
  user: string | null;
  login: (username: string) => Promise<void>;
  logout: () => Promise<void>;
  isAuthLoading: boolean;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  login: async () => {},
  logout: async () => {},
  isAuthLoading: false,
});

const USER_SESSION_KEY = 'user_session';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const storedUser = await AsyncStorage.getItem(USER_SESSION_KEY);
        setUser(storedUser);
      } catch (error) {
        console.error('Failed to load user:', error);
      } finally {
        setIsAuthLoading(false);
      }
    };
    load();
  }, []);

  const login = async (username: string) => {
    await AsyncStorage.setItem(USER_SESSION_KEY, username);
    setUser(username);
  };

  const logout = async () => {
    await AsyncStorage.removeItem(USER_SESSION_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
