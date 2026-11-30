
import {
  Search,
  Bell,
  Menu,
  ChevronDown,
  CalendarDays,
} from "lucide-react";

function Header({ onMenuClick }) {
  return (
    <header className="nx-header">
      <div className="nx-header-left">
        <button
          className="nx-menu-toggle"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        <div className="nx-breadcrumb">
          <span>Workspace</span>
          <span>/</span>
          <strong>Dashboard</strong>
        </div>
      </div>

      <div className="nx-header-right">
        <label className="nx-search">
          <Search size={18} />
          <input type="search" placeholder="Search anything..." />
          <kbd>⌘ K</kbd>
        </label>

        <button className="nx-header-icon" aria-label="Notifications">
          <Bell size={19} />
          <span className="nx-notification-dot" />
        </button>

        <button className="nx-date-button">
          <CalendarDays size={17} />
          <span>Last 30 days</span>
          <ChevronDown size={15} />
        </button>
      </div>
    </header>
  );
}

export default Header;
