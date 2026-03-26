import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Clock, MapPin, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface Incident {
  id: number;
  name: string;
  type: string;
  timeAgg: string;
  headline: string;
}

const AlertsFeed: React.FC = () => {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch live risk zones and convert them into a feed format for demo purposes
    const fetchAlertFeed = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        const response = await axios.get(`${apiUrl}/api/risk-zones`);
        
        // Map zone data into a recent incident timeline
        const mappedIncidents = response.data.map((zone: any) => ({
          id: zone.id,
          name: zone.name,
          type: zone.type,
          headline: zone.headline || 'Active security monitoring in this area.',
          timeAgg: `${Math.floor(Math.random() * 59) + 1}m ago`
        })).sort((a: Incident, b: Incident) => {
          // Push High risks to top, then medium
          if (a.type === 'high' && b.type !== 'high') return -1;
          if (b.type === 'high' && a.type !== 'high') return 1;
          return 0;
        });

        setIncidents(mappedIncidents);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching feed", error);
        setLoading(false);
      }
    };
    fetchAlertFeed();
  }, []);

  return (
    <div className="alerts-container">
      <header className="page-header sticky glass-card">
        <h1>Safety Alerts</h1>
        <p>Real-time incident stream across Indian Metros</p>
      </header>

      <div className="feed-list">
        {loading ? (
          <div className="loading-state">Scanning the network...</div>
        ) : (
          incidents.map((incident, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              key={incident.id} 
              className={`incident-card glass-card ${incident.type}`}
            >
              <div className="incident-icon">
                {incident.type === 'high' ? '!' : incident.type === 'medium' ? '?' : '✓'}
              </div>
              <div className="incident-content">
                <div className="title-row">
                  <h3>{incident.headline}</h3>
                </div>
                <div className="meta-row">
                  <span className="location"><MapPin size={12} /> {incident.name}</span>
                  <span className="time"><Clock size={12} /> Live Scan</span>
                </div>
                {incident.type === 'high' && (
                  <p className="description">
                    Critical incident active in this zone. AI recommends avoiding this area.
                  </p>
                )}
              </div>
              <div className="incident-actions">
                <Share2 size={16} />
              </div>
            </motion.div>
          ))
        )}
      </div>

      <style>{`
        .alerts-container { 
          height: 100%; 
          display: flex; 
          flex-direction: column; 
          background: transparent; 
          padding: 15px;
          overflow-y: auto;
          overflow-x: hidden;
          padding-bottom: 90px;
        }
        .sticky { position: sticky; top: 0; z-index: 100; margin-bottom: 20px; padding: 15px 20px; }
        .page-header h1 { margin: 0; font-size: 1.5rem; color: var(--text); }
        .page-header p { margin: 5px 0 0; font-size: 0.8rem; color: #94a3b8; }
        
        .feed-list { display: flex; flex-direction: column; gap: 15px; }
        .loading-state { text-align: center; color: #94a3b8; padding: 40px; font-style: italic; }

        .incident-card {
          display: flex;
          gap: 15px;
          padding: 15px;
          border-left: 4px solid #4ade80; /* Safe default */
        }
        .incident-card.high { border-left-color: #ff4b2b; background: linear-gradient(90deg, rgba(255, 75, 43, 0.05), transparent); }
        .incident-card.medium { border-left-color: #facc15; }
        
        .incident-icon { width: 40px; height: 40px; border-radius: 12px; background: rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.2rem; flex-shrink: 0; }
        .high .incident-icon { color: #ff4b2b; background: rgba(239, 68, 68, 0.2); }
        .medium .incident-icon { color: #facc15; background: rgba(234, 179, 8, 0.2); }
        .low .incident-icon { color: #4ade80; background: rgba(34, 197, 94, 0.2); }

        .incident-content { flex: 1; }
        .title-row h3 { margin: 0 0 5px; font-size: 1rem; color: var(--text); }
        .meta-row { display: flex; gap: 15px; color: #94a3b8; font-size: 0.75rem; margin-bottom: 8px; }
        .meta-row span { display: flex; align-items: center; gap: 4px; }
        .description { margin: 0; font-size: 0.8rem; color: var(--text); opacity: 0.8; line-height: 1.4; }

        .incident-actions { color: #64748b; cursor: pointer; transition: 0.2s; padding: 5px; }
        .incident-actions:hover { color: #38bdf8; }
      `}</style>
    </div>
  );
};

export default AlertsFeed;
