import React from 'react';
import RiskMap from './Map/RiskMap';
import SOSButton from './SOS/SOSButton';
import { AlertTriangle, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface DashboardProps {
  theme: 'dark' | 'light';
}

const Dashboard: React.FC<DashboardProps> = ({ theme }) => {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header glass-card">
        <div className="user-status">
          <ShieldCheck color="#4ade80" />
          <div>
            <h3>Standard Mode</h3>
            <p>Scanning surroundings for risks...</p>
          </div>
        </div>
      </header>

      <main className="map-view">
        <RiskMap theme={theme} />
      </main>

      <section className="safety-alerts glass-card">
        <div className="alert-header">
          <AlertTriangle size={18} color="#facc15" />
          <span>Local Safety Alerts (Metro)</span>
        </div>
        <div className="alert-list">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="alert-item"
          >
            <div className="alert-icon danger">!</div>
            <div className="alert-content">
              <h4>CP Central (New Delhi)</h4>
              <p>Heavy crowd detected. 3.2 stress level.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <SOSButton />

      <style>{`
        .dashboard-container { height: 100%; display: flex; flex-direction: column; overflow: hidden; }
        .dashboard-header {
          margin: 15px;
          padding: 15px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 20;
          position: absolute; top: 0; left: 0; right: 0;
        }
        .user-status { display: flex; align-items: center; gap: 15px; }
        .user-status h3 { margin: 0; font-size: 1rem; }
        .user-status p { margin: 0; font-size: 0.75rem; color: #94a3b8; }
        .map-view { flex: 1; position: relative; }
        .safety-alerts {
          position: absolute;
          bottom: 110px;
          left: 15px;
          right: 15px;
          padding: 15px;
          z-index: 20;
          max-height: 120px;
          overflow: hidden;
        }
        .alert-header { display: flex; align-items: center; gap: 8px; font-weight: 600; font-size: 0.85rem; margin-bottom: 12px; }
        .alert-item {
          display: flex;
          gap: 12px;
          padding: 10px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 12px;
          cursor: pointer;
        }
        .alert-icon { width: 35px; height: 35px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-weight: bold; }
        .alert-icon.danger { background: rgba(239, 68, 68, 0.2); color: #f87171; }
        .alert-content h4 { margin: 0; font-size: 0.85rem; }
        .alert-content p { margin: 0; font-size: 0.7rem; color: #94a3b8; }
      `}</style>
    </div>
  );
};

export default Dashboard;
