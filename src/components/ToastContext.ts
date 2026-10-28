import { createContext } from 'react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'error';
  text: string;
}

export interface ToastContextType {
  showToast: (text: string, type?: 'success' | 'info' | 'error') => void;
}

export const ToastContext = createContext<ToastContextType | undefined>(undefined);
