import { useContext } from 'react';
import { PortfolioDataContext } from './PortfolioDataContextDef';
import type { PortfolioDataContextType } from './PortfolioDataContextDef';

export const usePortfolioData = (): PortfolioDataContextType => {
  const context = useContext(PortfolioDataContext);
  if (!context) {
    throw new Error('usePortfolioData must be used within a PortfolioDataProvider');
  }
  return context;
};
