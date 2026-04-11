import { useState, useCallback } from 'react';
import { User } from '../types';
import { storageService } from '../services/storageService';
import { v4 as uuidv4 } from 'uuid';

export function useAuth() {
  const [user, setUser] = useState<User | null>(() => storageService.getUser());

  const signup = useCallback((name: string, email: string, password: string): { success: boolean; error?: string } => {
    const db = storageService.getUsersDb();
    if (db[email]) return { success: false, error: 'An account with this email already exists.' };

    const newUser: User = {
      id: uuidv4(),
      name,
      email,
      createdAt: new Date().toISOString(),
    };
    storageService.saveToUsersDb(email, password, newUser);
    storageService.setUser(newUser);
    setUser(newUser);
    return { success: true };
  }, []);

  const login = useCallback((email: string, password: string): { success: boolean; error?: string } => {
    const db = storageService.getUsersDb();
    const record = db[email];
    if (!record) return { success: false, error: 'No account found with this email.' };
    if (record.password !== password) return { success: false, error: 'Incorrect password.' };
    storageService.setUser(record.user);
    setUser(record.user);
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    storageService.clearUser();
    setUser(null);
  }, []);

  return { user, signup, login, logout };
}
