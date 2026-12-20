import { useEffect, useState, type ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/wordpress/client';
import type { Student, Tokens } from '@/lib/wordpress/types';
import { AuthContext } from './AuthContext';
export function AcademyAuth({ children }: { children: ReactNode }) {
  const [student, setStudent] = useState<Student | null>(null);
  const cache = useQueryClient();
  useEffect(() => { api.onExpired = () => { setStudent(null); cache.clear(); }; return () => { api.onExpired = undefined; }; }, [cache]);
  const login = async (email: string, password: string): Promise<Student> => {
    const result = await api.request<Tokens>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }, false);
    api.setTokens(result.data);
    try { const profile = await api.request<Student>('/auth/me'); setStudent(profile.data); return profile.data; }
    catch (error) { api.setTokens(null); throw error; }
  };
  const logout = async () => { try { await api.logout(); } finally { setStudent(null); cache.clear(); } };
  const refreshProfile = async () => { const profile = await api.request<Student>('/auth/me'); setStudent(profile.data); };
  return <AuthContext.Provider value={{ student, login, logout, refreshProfile }}>{children}</AuthContext.Provider>;
}
