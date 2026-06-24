import { useLocation } from 'react-router-dom';
import { pageNames } from './navConfig';
import { SearchIcon, SunIcon, MoonIcon, BellIcon } from './icons';
import { useAdminTheme } from '../utils/useAdminTheme';

function Topbar() {
  const location = useLocation();
  const { dark, toggleDark } = useAdminTheme();

  const segment = location.pathname.replace(/^\/admin\/?/, '');
  const currentPageName = pageNames[segment] ?? 'Dashboard';

  return (
    <header id="topbar">
      <div className="tb-breadcrumb">
        <span>Food Mitra</span>
        <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" fill="none">
          <polyline points="9 18 15 12 9 6" />
        </svg>
        <strong>{currentPageName}</strong>
      </div>

      <div className="tb-spacer"></div>

      <div className="tb-search">
        <SearchIcon />
        <input type="text" placeholder="Search anything…" />
      </div>

      <button className="tb-btn" onClick={toggleDark} title="Toggle dark mode">
        {dark ? <MoonIcon /> : <SunIcon />}
      </button>

      <button className="tb-btn" title="Notifications">
        <BellIcon />
        <span className="tb-notif-dot"></span>
      </button>

      <div className="tb-avatar" title="Spice Garden">
        SG
      </div>
    </header>
  );
}

export default Topbar;
