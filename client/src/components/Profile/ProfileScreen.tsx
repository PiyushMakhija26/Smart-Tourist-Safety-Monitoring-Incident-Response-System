import React, { useState } from 'react';
import { User, Phone, Bell, Map, LogOut, ChevronRight, Edit2, Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProfileProps {
  user: { name: string; email: string } | null;
  onLogout: () => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

const ProfileScreen: React.FC<ProfileProps> = ({ user, onLogout, theme, toggleTheme }) => {
  const [pushEnabled, setPushEnabled] = useState(true);
  const [locationEnabled, setLocationEnabled] = useState(true);

  return (
    <div className="profile-container">
      <header className="page-header sticky glass-card">
        <h1>Tourist Profile</h1>
        <p>Manage your safety settings</p>
      </header>

      <section className="profile-header glass-card">
        <div className="avatar">
          <User size={30} color="#ff4b2b" />
        </div>
        <div className="user-details">
          <h2>{user?.name || 'Tourist'}</h2>
          <p>{user?.email || 'verified visitor'}</p>
        </div>
        <div className="edit-btn"><Edit2 size={16} /></div>
      </section>

      <section className="settings-section">
        <h3>Emergency Contacts (India)</h3>
        <motion.div whileHover={{ scale: 1.02 }} className="contact-card glass-card">
          <div className="contact-icon"><Phone color="#4ade80" /></div>
          <div className="contact-info">
            <h4>Local Police</h4>
            <p>112 (National Emergency)</p>
          </div>
          <div className="contact-action">Call</div>
        </motion.div>
        
        <motion.div whileHover={{ scale: 1.02 }} className="contact-card glass-card">
          <div className="contact-icon"><Phone color="#f87171" /></div>
          <div className="contact-info">
            <h4>Embassy Support</h4>
            <p>+91 11 2419 8000</p>
          </div>
          <div className="contact-action">Call</div>
        </motion.div>
      </section>

      <section className="settings-section">
        <h3>App Preferences</h3>
        
        <div className="preference-item glass-card">
          <div className="pref-icon"><Bell size={18} /></div>
          <div className="pref-title">Critical Push Alerts</div>
          <label className="toggle-switch">
            <input type="checkbox" checked={pushEnabled} onChange={() => setPushEnabled(!pushEnabled)} />
            <span className="slider"></span>
          </label>
        </div>

        <div className="preference-item glass-card">
          <div className="pref-icon"><Map size={18} /></div>
          <div className="pref-title">Background Location Tracking</div>
          <label className="toggle-switch">
            <input type="checkbox" checked={locationEnabled} onChange={() => setLocationEnabled(!locationEnabled)} />
            <span className="slider"></span>
          </label>
        </div>

        <div className="preference-item glass-card">
          <div className="pref-icon">{theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}</div>
          <div className="pref-title">Dark Mode Interface</div>
          <label className="toggle-switch">
            <input type="checkbox" checked={theme === 'dark'} onChange={toggleTheme} />
            <span className="slider"></span>
          </label>
        </div>

      </section>

      <button className="logout-btn glass-card" onClick={onLogout}>
        <LogOut size={18} color="#f87171" />
        <span>Log Out of Smart Tourist</span>
        <ChevronRight size={18} />
      </button>

      <style>{`
        .profile-container { 
          height: 100%; 
          padding: 15px; 
          background: transparent; 
          overflow-y: auto; 
          padding-bottom: 90px;
        }
        .page-header h1 { margin: 0; font-size: 1.5rem; color: var(--text); }
        .page-header p { margin: 5px 0 0; font-size: 0.8rem; color: #94a3b8; }
        .sticky { position: sticky; top: 0; z-index: 100; margin-bottom: 25px; padding: 15px 20px; }

        .profile-header {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 20px;
          border-radius: 16px;
          margin-bottom: 30px;
          position: relative;
        }
        .avatar { width: 60px; height: 60px; border-radius: 20px; background: rgba(255, 75, 43, 0.1); display: flex; align-items: center; justify-content: center; }
        .user-details h2 { margin: 0 0 5px; font-size: 1.2rem; color: var(--text); }
        .user-details p { margin: 0; font-size: 0.85rem; color: #94a3b8; }
        .edit-btn { position: absolute; right: 20px; top: 20px; color: #38bdf8; cursor: pointer; padding: 5px; background: rgba(56, 189, 248, 0.1); border-radius: 8px; }

        .settings-section { margin-bottom: 30px; display: flex; flex-direction: column; gap: 12px; }
        .settings-section h3 { margin: 0 0 5px 5px; font-size: 0.9rem; color: #64748b; text-transform: uppercase; letter-spacing: 1px; }

        .contact-card { display: flex; align-items: center; gap: 15px; padding: 15px; cursor: pointer; border-left: 3px solid transparent; }
        .contact-card:hover { border-left-color: #38bdf8; }
        .contact-icon { width: 45px; height: 45px; background: rgba(255,255,255,0.05); border-radius: 12px; display: flex; align-items: center; justify-content: center; }
        .contact-info { flex: 1; }
        .contact-info h4 { margin: 0 0 4px; font-size: 0.95rem; color: var(--text); }
        .contact-info p { margin: 0; font-size: 0.75rem; color: #94a3b8; }
        .contact-action { font-size: 0.8rem; font-weight: bold; color: #38bdf8; background: rgba(56, 189, 248, 0.1); padding: 5px 12px; border-radius: 8px; }

        .preference-item { display: flex; align-items: center; gap: 15px; padding: 16px; }
        .pref-icon { color: #94a3b8; }
        .pref-title { flex: 1; font-size: 0.95rem; color: var(--text); }
        
        /* Toggle Switch styling */
        .toggle-switch { position: relative; width: 44px; height: 24px; }
        .toggle-switch input { opacity: 0; width: 0; height: 0; }
        .slider { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #334155; transition: .4s; border-radius: 24px; }
        .slider:before { position: absolute; content: ""; height: 18px; width: 18px; left: 3px; bottom: 3px; background-color: white; transition: .4s; border-radius: 50%; }
        input:checked + .slider { background-color: #38bdf8; }
        input:checked + .slider:before { transform: translateX(20px); }

        .logout-btn { display: flex; align-items: center; justify-content: space-between; padding: 20px; width: 100%; border: 1px solid rgba(248, 113, 113, 0.2); cursor: pointer; transition: 0.2s; }
        .logout-btn:hover { background: rgba(239, 68, 68, 0.05); }
        .logout-btn span { flex: 1; text-align: left; margin-left: 15px; color: #f87171; font-weight: 500; font-size: 1rem; }
      `}</style>
    </div>
  );
};

export default ProfileScreen;
