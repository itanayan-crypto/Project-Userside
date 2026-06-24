import { NavLink, useNavigate } from 'react-router-dom';
import { navGroups, settingsItems } from './navConfig';
import { ChevronLeftIcon, LogoutIcon } from './icons';
import { clearSession } from '../utils/adminAuth';

function NavButton({ item }) {
  const Icon = item.icon;
  const to = item.page ? `/admin/${item.page}` : '/admin';
  return (
    <NavLink to={to} end={item.page === ''} className={({ isActive }) => `sb-item${isActive ? ' active' : ''}`}>
      <Icon />
      <span className="sb-item-label">{item.label}</span>
      {item.badge?.type === 'num' && <span className="sb-badge num">{item.badge.value}</span>}
      {item.badge?.type === 'new' && <span className="sb-badge new-badge">{item.badge.value}</span>}
    </NavLink>
  );
}

function Sidebar({ collapsed, onToggleCollapse }) {
  const navigate = useNavigate();

  function handleLogout() {
    if (window.confirm('Logout?')) {
      clearSession();
      navigate('/admin/login');
    }
  }

  return (
    <aside id="sidebar" className={collapsed ? 'collapsed' : ''}>
      <div className="sb-logo">
        <div className="sb-logo-icon">
          <svg viewBox="0 0 24 24">
            <path d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <div className="sb-logo-text">
          <strong>Food Mitra</strong> <small>Admin Platform</small>
        </div>
        <button className="sb-toggle" onClick={onToggleCollapse} title="Toggle sidebar">
          <ChevronLeftIcon style={{ transform: collapsed ? 'rotate(180deg)' : 'none' }} />
        </button>
      </div>

      <nav className="sb-nav">
        {navGroups.map((group) => (
          <div key={group.label}>
            <div className="sb-group-label">{group.label}</div>
            <div className="sb-group">
              {group.items.map((item) => (
                <NavButton item={item} key={item.label} />
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="sb-footer">
        <div className="sb-group-label" style={{ padding: '4px 6px 6px' }}>
          Settings
        </div>
        <div className="sb-group">
          {settingsItems.map((item) => (
            <NavButton item={item} key={item.label} />
          ))}
          <button className="sb-item" style={{ color: '#ef4444' }} onClick={handleLogout}>
            <LogoutIcon style={{ stroke: '#ef4444' }} />
            <span className="sb-item-label">Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
