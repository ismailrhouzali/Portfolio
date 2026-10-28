import { useContext } from 'react';
import { AdminAuthContext } from './AdminAuthContextDef';
import type { AdminAuthContextType } from './AdminAuthContextDef';

export function useAdminAuth(): AdminAuthContextType {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
}
