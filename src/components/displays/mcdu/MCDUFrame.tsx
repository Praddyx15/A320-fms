import React from 'react';
import '@/styles/mcdu.css';

interface MCDUFrameProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * MCDUFrame - Main bezel and physical container for the MCDU
 * Implements A320-neo CFF LEAP-1A standard visual appearance
 */
const MCDUFrame: React.FC<MCDUFrameProps> = ({ children, className = '' }) => {
  return (
    <div className={`mcdu-container ${className}`} style={{ margin: 0, padding: 0 }}>
      <div
        className="relative rounded-xl shadow-2xl p-3"
        style={{
          background: 'linear-gradient(145deg, #1a2a3a, #0a1a2a)',
          boxShadow: '20px 20px 60px #050a10, -20px -20px 60px #2a3a4a',
          border: '2px solid #1a3a3a'
        }}
      >
        {/* Mounting holes */}
        <div className="absolute top-2 left-2 w-5 h-5 rounded-full shadow-inner" style={{ backgroundColor: '#0f1419', border: '2px solid #1a3a1a' }}></div>
        <div className="absolute top-2 right-2 w-5 h-5 rounded-full shadow-inner" style={{ backgroundColor: '#0f1419', border: '2px solid #1a3a1a' }}></div>
        <div className="absolute bottom-2 left-2 w-5 h-5 rounded-full shadow-inner" style={{ backgroundColor: '#0f1419', border: '2px solid #1a3a1a' }}></div>
        <div className="absolute bottom-2 right-2 w-5 h-5 rounded-full shadow-inner" style={{ backgroundColor: '#0f1419', border: '2px solid #1a3a1a' }}></div>

        {/* Side mounting slots */}
        <div className="absolute top-12 left-1 flex flex-col gap-2">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="w-3 h-5 rounded shadow-inner" style={{ backgroundColor: '#0f1419', border: '1px solid #1a3a1a' }}></div>
          ))}
        </div>
        <div className="absolute top-12 right-1 flex flex-col gap-2">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="w-3 h-5 rounded shadow-inner" style={{ backgroundColor: '#0f1419', border: '1px solid #1a3a1a' }}></div>
          ))}
        </div>

        {/* Top notches */}
        <div className="absolute top-1 left-1/2 transform -translate-x-1/2 flex gap-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-6 h-2 rounded-b shadow-inner" style={{ backgroundColor: '#0f1419', border: '1px solid #1a3a1a' }}></div>
          ))}
        </div>

        <div className="mcdu-bezel">
          {children}
        </div>
      </div>
    </div>
  );
};

export default MCDUFrame;
