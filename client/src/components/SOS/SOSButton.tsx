import React, { useState, useRef } from 'react';
import { Power, AlertCircle, Mic } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVoiceToText } from '../../hooks/useVoiceToText';

const SOSButton: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [isTriggered, setIsTriggered] = useState(false);
  const { isListening, transcript, startListening, setTranscript } = useVoiceToText();
  const timerRef = useRef<number | null>(null);

  const startPress = () => {
    setProgress(0);
    timerRef.current = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          triggerSOS();
          return 100;
        }
        return prev + 2; // 2% every 20ms = 100% in 1s (Adjust to 3s if needed, or keeping it fast for demo)
      });
    }, 20);
  };

  const endPress = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (!isTriggered) setProgress(0);
  };

  const triggerSOS = () => {
    setIsTriggered(true);
    if (timerRef.current) clearInterval(timerRef.current);
    if (navigator.vibrate) navigator.vibrate([100, 50, 200]);
    
    // Start Voice Capture
    startListening();
    console.log("SOS TRIGGERED! Listening...");

    // Auto-reset for demo after 10s
    setTimeout(() => {
      setIsTriggered(false);
      setProgress(0);
      setTranscript('');
    }, 10000);
  };

  return (
    <div className="sos-container">
      <AnimatePresence>
        {isTriggered && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="sos-overlay"
          >
            <AlertCircle size={48} color="#ff4b2b" />
            <h2>SOS ACTIVE</h2>
            <div className="voice-status">
              <Mic size={16} className={isListening ? 'pulse' : ''} />
              <span>{isListening ? 'Listening for panic cues...' : 'Analyzing audio...'}</span>
            </div>
            <div className="transcript-box">
              {transcript || "Speak clearly, we are tracking your location..."}
            </div>
            <p className="status-sub">Dispatching help to your location...</p>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        className={`sos-button ${isTriggered ? 'triggered' : ''}`}
        onMouseDown={startPress}
        onMouseUp={endPress}
        onTouchStart={startPress}
        onTouchEnd={endPress}
      >
        <svg viewBox="0 0 100 100" className="progress-ring">
          <circle
            cx="50" cy="50" r="45"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="5"
            fill="transparent"
          />
          <motion.circle
            cx="50" cy="50" r="45"
            stroke="#ffffff"
            strokeWidth="5"
            fill="transparent"
            strokeDasharray="283"
            strokeDashoffset={283 - (283 * progress) / 100}
            animate={{ strokeDashoffset: 283 - (283 * progress) / 100 }}
          />
        </svg>
        <Power size={32} />
      </button>

      <style>{`
        .sos-container { position: relative; }
        .progress-ring {
          position: absolute;
          width: 100%;
          height: 100%;
          transform: rotate(-90deg);
        }
        .sos-overlay {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 85%;
          max-width: 350px;
          background: rgba(15, 23, 42, 0.95);
          backdrop-filter: blur(20px);
          border: 2px solid #ff4b2b;
          border-radius: 30px;
          padding: 40px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 15px;
          z-index: 2000;
          text-align: center;
          box-shadow: 0 0 50px rgba(255, 75, 43, 0.3);
        }
        .voice-status { display: flex; align-items: center; gap: 8px; color: #ff4b2b; font-size: 0.8rem; font-weight: 600; }
        .pulse { animation: pulse-red 1.5s infinite; }
        @keyframes pulse-red { 0% { opacity: 1; } 50% { opacity: 0.4; } 100% { opacity: 1; } }
        .transcript-box {
          background: rgba(255, 255, 255, 0.05);
          padding: 15px;
          border-radius: 15px;
          width: 100%;
          font-style: italic;
          font-size: 0.9rem;
          color: #94a3b8;
          min-height: 60px;
        }
        .status-sub { font-size: 0.8rem; margin: 0; }
        .sos-button.triggered {
          background: #1e293b;
          box-shadow: 0 0 40px rgba(255, 75, 43, 0.8) inset;
        }
      `}</style>
    </div>
  );
};

export default SOSButton;
