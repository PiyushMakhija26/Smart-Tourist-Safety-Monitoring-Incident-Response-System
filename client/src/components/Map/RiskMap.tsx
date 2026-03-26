import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MapContainer, TileLayer, Circle, Popup, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { ShieldAlert, MapPin, Navigation } from 'lucide-react';
import L from 'leaflet';

// Fix for default marker icons in leaflet not loading via webpack/vite
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component to handle map center state tracking
const LocationTracker = ({ setCenter }: { setCenter: (pos: [number, number]) => void }) => {
  useMapEvents({
    moveend(e) {
      const { lat, lng } = e.target.getCenter();
      setCenter([lat, lng]);
    }
  });
  return null;
};

interface MapProps {
  theme: 'dark' | 'light';
}

const RiskMap: React.FC<MapProps> = ({ theme }) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [center, setCenter] = useState<[number, number]>([28.6139, 77.2090]); // Delhi initial

  const [riskZones, setRiskZones] = useState<any[]>([]);

  useEffect(() => {
    const fetchZones = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        const response = await axios.get(`${apiUrl}/api/risk-zones`);
        setRiskZones(response.data);
      } catch (error) {
        console.error("Failed to fetch risk zones:", error);
      }
    };
    fetchZones();
    // Refresh every 30s to simulate live tracking
    const interval = setInterval(fetchZones, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="map-wrapper">
      <div className="map-toolbar glass-card">
        <div className="city-info">
          <MapPin size={16} color="#38bdf8" />
          <span>New Delhi, India</span>
        </div>
        <div className="risk-indicator">
          <ShieldAlert size={16} color="#4ade80" />
          <span>Status: Safe</span>
        </div>
      </div>

      <MapContainer 
        center={[28.6139, 77.2090]} 
        zoom={13} 
        style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, zIndex: 1 }}
        zoomControl={false}
      >
        <LocationTracker setCenter={setCenter} />
        
        {/* CartoDB Tiles - Dynamically switches based on theme */}
        <TileLayer
          key={theme} // Force re-render of tiles when theme changes
          url={`https://{s}.basemaps.cartocdn.com/${theme === 'dark' ? 'dark_all' : 'rastertiles/voyager'}/{z}/{x}/{y}{r}.png`}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />

        {riskZones.map(zone => (
          <Circle 
            key={zone.id}
            center={zone.coords} 
            radius={zone.type === 'high' ? 800 : 500} // meters
            pathOptions={{ 
              color: zone.type === 'high' ? '#ff4b2b' : '#facc15', 
              fillColor: zone.type === 'high' ? '#ff4b2b' : '#facc15', 
              fillOpacity: 0.4,
              weight: 2 
            }}
          >
            <Popup>
              <div style={{ fontWeight: 'bold' }}>{zone.name}</div>
              <div>Status: {zone.type.toUpperCase()}</div>
            </Popup>
          </Circle>
        ))}
      </MapContainer>

      <div className="recenter-btn glass-card" onClick={() => {
        // Simple reload for demo, but typically would reset Map center state
        window.location.reload();
      }}>
        <Navigation size={20} />
      </div>

      <style>{`
        .map-wrapper { width: 100%; height: 100%; position: relative; }
        .map-toolbar {
          position: absolute;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          width: 90%;
          z-index: 10;
          padding: 12px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .city-info, .risk-indicator { display: flex; align-items: center; gap: 8px; font-weight: 500; font-size: 0.9rem; }
        .recenter-btn {
          position: absolute;
          bottom: 120px;
          left: 20px;
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
          border-radius: 15px;
          cursor: pointer;
        }
        
        /* Fix leaflet controls overlaying our glass styling */
        .leaflet-container {
            font-family: 'Inter', sans-serif;
            background: var(--bg);
        }
        .leaflet-popup-content-wrapper {
            background: var(--card-bg);
            color: var(--text);
            border: 1px solid var(--card-border);
            backdrop-filter: blur(12px);
        }
        .leaflet-popup-tip {
            background: var(--card-bg);
        }
        .leaflet-bottom.leaflet-right {
           display: none; /* Hide default attribution in demo to keep UI clean, but link is still in DOM */
        }
      `}</style>
    </div>
  );
};

export default RiskMap;
