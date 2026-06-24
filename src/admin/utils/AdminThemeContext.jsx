import { useState } from 'react';
import AdminThemeContext from './adminThemeContextObject';

export function AdminThemeProvider({ children }) {
  const [dark, setDark] = useState(false);

  function toggleDark() {
    setDark((value) => !value);
  }

  return (
    <AdminThemeContext.Provider value={{ dark, toggleDark }}>
      {children}
    </AdminThemeContext.Provider>
  );
}
