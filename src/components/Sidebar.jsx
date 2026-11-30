import {
  CalendarDays,
  ChevronDown,
  Search,
  Bell,
  Menu,
} from "lucide-react";

import { useLocation } from "react-router-dom";

const pageNames = {
  "/": "Dashboard",
  "/analytics": "Analytics",
  "/orders": "Orders",
  "/customers": "Customers",
  "/products": "Products",
  "/settings": "Settings",
};

export default function Header({ onMenuClick }) {
  const location = useLocation();

  const pageName = pageNames[location.pathname] || "Dashboard";

  return (
    <header className="nx-header">
      <div className="nx-header-left">
        <button
          className="nx-menu-button"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Menu size={20} />
        </button>

        <div className="nx-breadcrumb">
          <span>Workspace</span>
          <span className="nx-breadcrumb-separator">/</span>
          <strong>{pageName}</strong>
        </div>
      </div>

      <div className="nx-header-right">
        <label className="nx-header-search">
          <Search size={17} />
          <input type="search" placeholder="Search anything..." />
          <kbd>⌘ K</kbd>
        </label>

        <button className="nx-header-icon-button" aria-label="Notifications">
          <Bell size={19} />
          <i />
        </button>

        <button className="nx-header-date">
          <CalendarDays size={16} />
          <span>Nov 30, 2026</span>
          <ChevronDown size={15} />
        </button>
      </div>
    </header>
  );
}