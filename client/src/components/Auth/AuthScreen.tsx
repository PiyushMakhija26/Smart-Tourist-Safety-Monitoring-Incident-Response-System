import React, { useState } from 'react';
import { Shield, Mail, Lock, User, ArrowRight } from 'lucide-react';

interface AuthProps {
  onLogin: (user: { name: string; email: string }) => void;
}

const AuthScreen: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      onLogin({ name: name || 'Demo User', email });
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-header">
        <div className="logo-box">
          <Shield size={40} color="#ff4b2b" />
        </div>
        <h1>Smart Tourist</h1>
        <p>AI-Powered Safety & Incident Response</p>
      </div>

      <div className="auth-card glass-card">
        <div className="auth-tabs">
          <button className={isLogin ? 'active' : ''} onClick={() => setIsLogin(true)}>Log In</button>
          <button className={!isLogin ? 'active' : ''} onClick={() => setIsLogin(false)}>Sign Up</button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="input-group">
              <User size={18} />
              <input 
                type="text" 
                placeholder="Full Name" 
                value={name}
                onChange={e => setName(e.target.value)}
                required={!isLogin} 
              />
            </div>
          )}
          
          <div className="input-group">
            <Mail size={18} />
            <input 
              type="email" 
              placeholder="Email or Tourist ID" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              required 
            />
          </div>

          <div className="input-group">
            <Lock size={18} />
            <input 
              type="password" 
              placeholder="Password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              required 
            />
          </div>

          <button type="submit" className="auth-submit-btn">
            {isLogin ? 'Enter Platform' : 'Create Identity'}
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="social-login">
          <p>Or continue with</p>
          <button className="google-btn" type="button" onClick={() => onLogin({ name: 'Google User', email: 'user@gmail.com' })}>
            Sign in with Google
          </button>
        </div>
      </div>

      <style>{`
        .auth-container {
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: transparent;
          overflow-y: auto;
        }
        .auth-header { text-align: center; margin-bottom: 40px; }
        .logo-box { width: 80px; height: 80px; background: rgba(255, 75, 43, 0.1); border-radius: 25px; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; box-shadow: 0 0 30px rgba(255, 75, 43, 0.2); }
        .auth-header h1 { margin: 0; font-size: 2rem; color: var(--text); }
        .auth-header p { margin: 5px 0 0; color: #94a3b8; font-size: 0.9rem; }
        
        .auth-card {
          width: 100%;
          max-width: 400px;
          padding: 30px 20px;
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .auth-tabs { display: flex; background: rgba(0,0,0,0.2); border-radius: 12px; padding: 5px; }
        .auth-tabs button { flex: 1; padding: 12px; background: transparent; border: none; color: #94a3b8; font-weight: 600; border-radius: 8px; cursor: pointer; transition: 0.3s; }
        .auth-tabs button.active { background: rgba(255,255,255,0.1); color: var(--text); box-shadow: 0 4px 12px rgba(0,0,0,0.1); }

        .auth-form { display: flex; flex-direction: column; gap: 15px; }
        .input-group { display: flex; align-items: center; gap: 12px; background: rgba(255,255,255,0.05); padding: 15px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1); }
        .input-group input { background: transparent; border: none; outline: none; color: var(--text); flex: 1; font-size: 1rem; }
        .input-group input::placeholder { color: #64748b; }
        
        .auth-submit-btn { margin-top: 10px; background: linear-gradient(135deg, #ff4b2b, #ff416c); color: #fff; border: none; padding: 16px; border-radius: 12px; font-weight: bold; font-size: 1.1rem; display: flex; justify-content: center; align-items: center; gap: 10px; cursor: pointer; transition: transform 0.2s; box-shadow: 0 10px 20px rgba(255, 75, 43, 0.3); }
        .auth-submit-btn:active { transform: scale(0.98); }

        .social-login { text-align: center; margin-top: 20px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 20px; }
        .social-login p { color: #64748b; font-size: 0.8rem; margin: 0 0 15px; }
        .google-btn { width: 100%; padding: 15px; background: white; color: #0f172a; border: none; border-radius: 12px; font-weight: bold; cursor: pointer; }
      `}</style>
    </div>
  );
};

export default AuthScreen;
