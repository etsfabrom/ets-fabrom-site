import { createContext, useContext } from 'react';
import type { Student } from '@/lib/wordpress/types';

export interface AuthValue {
  student: Student | null;
  login: (email: string, password: string) => Promise<Student>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

export function hasInstructorAccess(student: Pick<Student, 'roles'> | null | undefined): boolean {
  return student?.roles?.some(role => ['oredy_instructor', 'oredy_responsible', 'administrator'].includes(role)) ?? false;
}

// Separate from refreshable components so provider and consumers share one context.
export const AuthContext = createContext<AuthValue | null>(null);

export function useAcademyAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('AcademyAuth is required');
  return value;
}