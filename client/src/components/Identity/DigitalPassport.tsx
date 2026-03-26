import React, { useState } from 'react';
import { ShieldCheck, Globe, QrCode, ScanLine, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeCanvas } from 'qrcode.react';

interface WalletProps {
  user: { name: string; email: string } | null;
}

const DigitalPassport: React.FC<WalletProps> = ({ user }) => {
  const [showQR, setShowQR] = useState(false);

  const userData = {
    name: user?.name || "Verified Tourist",
    nationality: "Indian",
    passportNo: "IND-8374-X21P",
    issued: "Mar 2026",
    status: "Verified",
    blockchainHash: "0x82a1...bc23"
  };

  // Generate a mock passport ID from name or email
  const baseString = user?.email || "IND";
  const getHash = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) hash = ((hash << 5) - hash) + str.charCodeAt(i);
    return Math.abs(hash);
  };
  userData.passportNo = `IND-${getHash(baseString)}-X21P`;

  return (
    <div className="wallet-container">
      <header className="page-header">
        <h1>Digital ID Wallet</h1>
        <p>Blockchain Secured Identity</p>
      </header>

      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="passport-card glass-card"
      >
        <div className="card-top">
          <Globe size={32} color="#38bdf8" />
          <div className="status-badge status-safe">
            <ShieldCheck size={14} />
            Verified on Chain
          </div>
        </div>

        <div className="card-info">
          <div className="info-field">
            <span className="label">Full Name</span>
            <span className="value">{userData.name}</span>
          </div>
          <div className="info-field">
            <span className="label">Nationality</span>
            <span className="value">{userData.nationality}</span>
          </div>
          <div className="info-row">
            <div className="info-field">
              <span className="label">ID Number</span>
              <span className="value">{userData.passportNo}</span>
            </div>
            <div className="info-field">
              <span className="label">Expires</span>
              <span className="value">Mar 2036</span>
            </div>
          </div>
        </div>

        <div className="card-footer">
          <div className="blockchain-id">
            <ScanLine size={14} />
            <span>Hash: {userData.blockchainHash}</span>
          </div>
          <div className="republic-text">Digital Republic of India</div>
        </div>
      </motion.div>

      <section className="wallet-actions">
        <div className="action-item glass-card" onClick={() => setShowQR(true)}>
          <div className="action-icon purple"><QrCode size={20} /></div>
          <div className="action-details">
            <h4>Show Verification QR</h4>
            <p>For police and transit authorities (Real QR)</p>
          </div>
          <ChevronRight size={18} />
        </div>
        
        <div className="action-item glass-card">
          <div className="action-icon blue"><ShieldCheck size={20} /></div>
          <div className="action-details">
            <h4>Secure Backup</h4>
            <p>Sync with secondary device</p>
          </div>
          <ChevronRight size={18} />
        </div>
      </section>

      {/* Real QR Verification Modal */}
      <AnimatePresence>
        {showQR && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="qr-modal-backdrop"
            onClick={() => setShowQR(false)}
          >
            <motion.div 
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              className="qr-modal-content glass-card"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="close-btn" onClick={() => setShowQR(false)}>
                <X size={24} color="#94a3b8" />
              </button>
              <h2>Digital Inspection</h2>
              <p>Scan to verify identity hash on-chain</p>
              
              <div className="qr-wrapper">
                <QRCodeCanvas 
                  value={`smart-tourist:${userData.passportNo}:${userData.blockchainHash}`}
                  size={200}
                  bgColor={"#ffffff"}
                  fgColor={"#0f172a"}
                  level={"H"}
                  includeMargin={true}
                />
              </div>
              <div className="qr-status status-safe">
                <ShieldCheck size={16} /> Identity cryptographically valid
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .wallet-container { padding: 40px 20px; height: 100%; display: flex; flex-direction: column; overflow-y: auto; }
        .page-header h1 { font-size: 1.8rem; margin: 0; color: #f8fafc; }
        .page-header p { color: #94a3b8; margin: 8px 0 30px; }

        .passport-card {
          position: relative;
          padding: 25px;
          height: 220px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.9));
          border: 1px solid rgba(56, 189, 248, 0.2);
          margin-bottom: 30px;
          overflow: hidden;
        }
        .passport-card::after {
          content: "";
          position: absolute; top: -50px; right: -50px;
          width: 150px; height: 150px;
          background: var(--accent);
          filter: blur(80px); opacity: 0.15;
          z-index: 0;
        }
        
        .card-top { display: flex; justify-content: space-between; align-items: flex-start; z-index: 1; }
        .card-info { display: flex; flex-direction: column; gap: 15px; z-index: 1; margin: 20px 0; }
        .info-field { display: flex; flex-direction: column; }
        .info-row { display: flex; gap: 40px; }
        .label { font-size: 0.65rem; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; }
        .value { font-size: 1.1rem; font-weight: 600; font-family: 'Outfit', sans-serif; }
        
        .card-footer { display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 15px; z-index: 1; }
        .blockchain-id { display: flex; align-items: center; gap: 6px; font-size: 0.65rem; color: #38bdf8; font-family: monospace; }
        .republic-text { font-size: 0.6rem; color: #94a3b8; opacity: 0.5; font-weight: 700; }

        .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 25px; }
        .info-group h3 { margin: 0; font-size: 0.75rem; color: #94a3b8; }
        .info-group p { margin: 5px 0 0; font-size: 1.1rem; color: var(--text); font-weight: 600; }
        
        .wallet-actions { display: flex; flex-direction: column; gap: 15px; }
        .action-item { display: flex; align-items: center; gap: 15px; padding: 15px 20px; cursor: pointer; transition: transform 0.2s; }
        .action-item:active { transform: scale(0.98); }
        
        .action-icon { width: 45px; height: 45px; border-radius: 12px; display: flex; align-items: center; justify-content: center; }
        .action-icon.purple { background: rgba(168, 85, 247, 0.2); color: #a855f7; }
        .action-icon.blue { background: rgba(56, 189, 248, 0.2); color: #38bdf8; }
        .action-icon.green { background: rgba(74, 222, 128, 0.2); color: #4ade80; }
        
        .action-details { flex: 1; }
        .action-details h4 { margin: 0; font-size: 0.9rem; color: var(--text); }
        .action-details p { margin: 0; font-size: 0.75rem; color: #94a3b8; }
        
        .qr-modal-backdrop {
          position: fixed; top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.8);
          backdrop-filter: blur(5px);
          z-index: 3000;
          display: flex; align-items: center; justify-content: center;
          padding: 20px;
        }
        .qr-modal-content {
          width: 100%; max-width: 320px;
          background: var(--bg);
          padding: 30px 20px;
          border-radius: 20px;
          text-align: center;
          position: relative;
        }
        .close-btn { position: absolute; top: 15px; right: 15px; background: none; border: none; cursor: pointer; }
        .qr-modal-content h2 { margin: 0; font-size: 1.2rem; }
        .qr-modal-content p { color: #94a3b8; font-size: 0.8rem; margin: 5px 0 20px; }
        .qr-wrapper { background: white; padding: 15px; border-radius: 12px; display: inline-block; margin-bottom: 20px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); }
        .qr-status { display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 0.85rem; font-weight: 500; font-family: monospace; }
      `}</style>
    </div>
  );
};

export default DigitalPassport;
