import { useState } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import Navbar from './components/Layout/Navbar';
import DigitalPassport from './components/Identity/DigitalPassport';
import AuthScreen from './components/Auth/AuthScreen';
import AlertsFeed from './components/Alerts/AlertsFeed';
import ProfileScreen from './components/Profile/ProfileScreen';

interface User {
  name: string;
  email: string;
}

function App() {
  const [activeTab, setActiveTab] = useState('map');
  const [user, setUser] = useState<User | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const handleLogin = (userData: User) => {
    setUser(userData);
    setActiveTab('map');
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return (
      <div className="app-container">
        <AuthScreen onLogin={handleLogin} />
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'map':
      case 'home':
        return <Dashboard theme={theme} />;
      case 'wallet':
        return <DigitalPassport user={user} />;
      case 'alerts':
        return <AlertsFeed />;
      case 'profile':
        return <ProfileScreen user={user} onLogout={handleLogout} theme={theme} toggleTheme={toggleTheme} />;
      default:
        return (
          <div className="placeholder-screen">
            <h2>{activeTab.toUpperCase()} Coming Soon</h2>
            <p>Our 24-hour rapid build is in progress...</p>
          </div>
        );
    }
  };

  return (
    <div className={`app-container ${theme}-mode`}>
      {renderContent()}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <style>{`
        .placeholder-screen {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          text-align: center;
          padding: 20px;
        }
        .placeholder-screen h2 { margin-bottom: 10px; color: var(--accent); }
        .placeholder-screen p { color: #94a3b8; }
      `}</style>
    </div>
  );
}

export default App;
