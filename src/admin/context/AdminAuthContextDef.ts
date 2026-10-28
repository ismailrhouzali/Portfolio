import { createContext } from 'react';

export interface AdminAuthContextType {
  isAuthenticated: boolean;
  username: string | null;
  token: string | null;
  login: (token: string, username: string) => void;
  logout: () => void;
  isLoading: boolean;
}

export const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);
