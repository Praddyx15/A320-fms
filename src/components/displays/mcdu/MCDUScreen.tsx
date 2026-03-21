import React, { useEffect, useState } from 'react';
import '@/styles/mcdu.css';

interface MCDUScreenProps {
  children: React.ReactNode;
  showFormatError?: boolean;
  formatErrorMessage?: string;
}

/**
 * MCDUScreen - The display area with CRT effects
 * Features: scanlines, green glow, format error overlay
 */
const MCDUScreen: React.FC<MCDUScreenProps> = ({ 
  children, 
  showFormatError = false,
  formatErrorMessage = 'FORMAT ERROR'
}) => {
  const [errorVisible, setErrorVisible] = useState(false);

  useEffect(() => {
    if (showFormatError) {
      setErrorVisible(true);
      const timer = setTimeout(() => {
        setErrorVisible(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [showFormatError]);

  return (
    <div className="mcdu-screen" role="region" aria-label="MCDU Display">
      <div className="mcdu-content mcdu-screen-transition-enter">
        {children}
      </div>
      
      {errorVisible && (
        <div className="mcdu-format-error" role="alert" aria-live="assertive">
          {formatErrorMessage}
        </div>
      )}
    </div>
  );
};

export default MCDUScreen;
