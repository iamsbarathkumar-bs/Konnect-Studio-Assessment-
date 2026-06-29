import React from 'react';
import { LayoutDashboard, CalendarRange, HelpCircle, Laptop } from 'lucide-react';

const Sidebar = ({ activeTab = 'bookings', setActiveTab }) => {
  const menuItems = [
    {
      id: 'bookings',
      label: 'Admin Dashboard',
      icon: <LayoutDashboard size={20} />,
      badge: null
    },
    {
      id: 'scheduling',
      label: 'Live Scheduler',
      icon: <CalendarRange size={20} />,
      badge: 'Bonus'
    }
  ];

  return (
    <aside className="app-sidebar">
      {/* Brand logo section */}
      <div className="sidebar-logo">
        <div className="logo-box">
          <Laptop size={20} className="logo-icon-svg" />
        </div>
        <div className="logo-meta">
          <span className="logo-brand">KonnectStudios</span>
          <span className="logo-tagline">Studio Manager</span>
        </div>
      </div>

      {/* Navigation list */}
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`sidebar-nav-item ${activeTab === item.id ? 'active' : ''}`}
            aria-label={`Navigate to ${item.label}`}
          >
            <div className="sidebar-nav-icon">{item.icon}</div>
            <span className="sidebar-nav-label">{item.label}</span>
            {item.badge && <span className="sidebar-badge">{item.badge}</span>}
          </button>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="sidebar-footer">
        <div className="footer-doc-link">
          <HelpCircle size={16} />
          <span>Need help? Read Docs</span>
        </div>
        <div className="footer-meta">
          <span>v1.0.0</span>
          <span>• Local State</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
