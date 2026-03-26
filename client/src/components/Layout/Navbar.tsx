import React from 'react';
import { Home, Shield, Map as MapIcon, User, Bell } from 'lucide-react';

const Navbar: React.FC<{ activeTab: string; setActiveTab: (tab: string) => void }> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Safety' },
    { id: 'map', icon: MapIcon, label: 'Risk Map' },
    { id: 'alerts', icon: Bell, label: 'Alerts' },
    { id: 'wallet', icon: Shield, label: 'ID Wallet' },
    { id: 'profile', icon: User, label: 'Profile' }
  ];

  return (
    <nav className="navbar glass-card">
      {tabs.map((tab) => (
        <div
          key={tab.id}
          className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => setActiveTab(tab.id)}
        >
          <tab.icon size={20} />
          <span>{tab.label}</span>
        </div>
      ))}
    </nav>
  );
};

export default Navbar;
