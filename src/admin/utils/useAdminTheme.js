import { useContext } from 'react';
import AdminThemeContext from './adminThemeContextObject';

export function useAdminTheme() {
  const context = useContext(AdminThemeContext);
  if (!context) {
    throw new Error('useAdminTheme must be used within an AdminThemeProvider');
  }
  return context;
}
