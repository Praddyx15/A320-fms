import React, { useEffect, useState } from 'react';

interface TutorialOverlayProps {
  targetSelector: string;
  isActive: boolean;
}

const TutorialOverlay: React.FC<TutorialOverlayProps> = ({
  targetSelector,
  isActive,
}) => {
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    if (!isActive) return;

    const findTarget = () => {
      const element = document.querySelector(targetSelector);
      
      if (element) {
        const rect = element.getBoundingClientRect();
        setTargetRect(rect);
        setShowFallback(false);
      } else {
        console.warn(`Tutorial target not found: ${targetSelector}`);
        setShowFallback(true);
        setTargetRect(null);
      }
    };

    findTarget();

    // Re-check on resize or scroll
    const handleUpdate = () => findTarget();
    window.addEventListener('resize', handleUpdate);
    window.addEventListener('scroll', handleUpdate, true);

    // Poll for dynamic content (e.g., MCDU pages that render late)
    const pollInterval = setInterval(findTarget, 500);

    return () => {
      window.removeEventListener('resize', handleUpdate);
      window.removeEventListener('scroll', handleUpdate, true);
      clearInterval(pollInterval);
    };
  }, [targetSelector, isActive]);

  if (!isActive) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] pointer-events-none"
      role="presentation"
      aria-live="polite"
      aria-label="Tutorial spotlight"
    >
      {/* Semi-transparent backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Spotlight cutout */}
      {targetRect && (
        <div
          className="absolute transition-all duration-300 ease-out"
          style={{
            left: `${targetRect.left - 8}px`,
            top: `${targetRect.top - 8}px`,
            width: `${targetRect.width + 16}px`,
            height: `${targetRect.height + 16}px`,
          }}
        >
          {/* Clear area */}
          <div className="absolute inset-0 bg-transparent" />
          
          {/* Pulsing border */}
          <div className="absolute inset-0 border-4 border-amber-400 rounded-lg animate-pulse shadow-[0_0_20px_rgba(251,191,36,0.6)]" />
          
          {/* Corner accents */}
          <div className="absolute -top-2 -left-2 w-6 h-6 border-t-4 border-l-4 border-cyan-400 rounded-tl-lg" />
          <div className="absolute -top-2 -right-2 w-6 h-6 border-t-4 border-r-4 border-cyan-400 rounded-tr-lg" />
          <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-4 border-l-4 border-cyan-400 rounded-bl-lg" />
          <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-4 border-r-4 border-cyan-400 rounded-br-lg" />
        </div>
      )}

      {/* Fallback hint if target not found */}
      {showFallback && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-cockpit-panel border-2 border-amber-400 rounded-lg p-6 max-w-md">
          <div className="text-display-amber text-center">
            <div className="text-lg font-bold mb-2">Target Not Found</div>
            <div className="text-sm text-display-white opacity-80">
              The tutorial is looking for: <code className="text-display-cyan">{targetSelector}</code>
            </div>
            <div className="text-xs text-display-white opacity-60 mt-2">
              Please ensure you're on the correct page or view.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TutorialOverlay;
