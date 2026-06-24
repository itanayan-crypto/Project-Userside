import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { AdminThemeProvider } from '../utils/AdminThemeContext';
import { useAdminTheme } from '../utils/useAdminTheme';
import '../styles/admin.css';

function AdminLayoutInner() {
  const [collapsed, setCollapsed] = useState(false);
  const { dark } = useAdminTheme();

  return (
    <div className={`admin-root${dark ? ' dark' : ''}`}>
      <div id="app">
        <Sidebar collapsed={collapsed} onToggleCollapse={() => setCollapsed((value) => !value)} />
        <div id="main">
          <Topbar />
          <main id="page-area">
            <div className="page-area-inner">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

function AdminLayout() {
  return (
    <AdminThemeProvider>
      <AdminLayoutInner />
    </AdminThemeProvider>
  );
}

export default AdminLayout;
