import React from "react";
import { useStore } from "@/state/store";

const FplnPage: React.FC = () => {
  const waypoints = useStore((state) => state.fmsState.waypoints);
  const selectedLine = useStore((state) => state.fmsState.selectedLine);
  const scrollOffset = useStore((state) => state.fmsState.scrollOffset);

  // Calculate pagination
  const totalPages = Math.ceil(waypoints.length / 5);
  const currentPage = Math.floor(scrollOffset / 5) + 1;
  const hasMore = scrollOffset + 5 < waypoints.length;
  const hasPrevious = scrollOffset > 0;

  // Calculate total distance (mock)
  const totalDistance = 1245;

  return (
    <div className="flex flex-col h-full font-fms text-xs">
      {/* Title with page indicator */}
      <div className="flex justify-between items-center mb-1 pb-1 border-b border-white/20">
        <span className="text-white text-base">F-PLN</span>
        {waypoints.length > 5 && (
          <span className="text-cyan text-xs">{currentPage}/{totalPages}</span>
        )}
      </div>

      {/* Header */}
      <div className="flex justify-between items-center mb-1 px-1 text-[10px]">
        <span className="text-white">FROM</span>
        <span className="text-cyan">TIME</span>
        <span className="text-cyan">DIST</span>
      </div>

      {/* Scroll Up Indicator */}
      {hasPrevious && (
        <div className="text-center text-cyan text-sm mb-0.5 animate-pulse">↑</div>
      )}

      {/* Waypoints List */}
      <div className="flex flex-col gap-0.5 flex-1">
        {waypoints.slice(scrollOffset, scrollOffset + 5).map((wp, index) => (
          <div
            key={index + scrollOffset}
            className={`flex justify-between px-1 py-0.5 ${selectedLine === index ? 'bg-display-green/20' : ''}`}
          >
            <div className="flex flex-col">
              <span className="text-green-400 text-sm font-bold">{wp.name}</span>
              <span className="text-white text-[10px]">
                {wp.speed ? `${wp.speed}/` : ''}
                {wp.altitude ? `FL${Math.floor(wp.altitude / 100).toString().padStart(3, '0')}` : ''}
              </span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-white text-xs">--:--</span>
              <span className="text-white text-xs">--</span>
            </div>
          </div>
        ))}

        {/* Empty lines if fewer than 5 waypoints */}
        {Array.from({ length: Math.max(0, 5 - waypoints.slice(scrollOffset, scrollOffset + 5).length) }).map((_, i) => (
          <div key={`empty-${i}`} className="h-8 flex items-center px-1">
            <span className="text-white text-[10px]">-----</span>
          </div>
        ))}
      </div>

      {/* Scroll Down Indicator */}
      {hasMore && (
        <div className="text-center text-cyan text-sm mt-0.5 animate-pulse">↓</div>
      )}

      {/* Navigation Help (only show if multiple pages) */}
      {waypoints.length > 5 && (
        <div className="text-center text-amber-500 text-[9px] my-0.5">
          Use ↑/↓ keys on MCDU keyboard
        </div>
      )}

      {/* Footer */}
      <div className="border-t border-white/20 pt-1">
        <div className="flex justify-between px-1 text-[10px]">
          <span className="text-cyan">DEST</span>
          <span className="text-cyan">DIST</span>
          <span className="text-cyan">EFOB</span>
        </div>
        <div className="flex justify-between px-1">
          <span className="text-green-400 text-sm font-bold">
            {waypoints[waypoints.length - 1]?.name || '----'}
          </span>
          <span className="text-green-400 text-sm">{totalDistance}</span>
          <span className="text-green-400 text-sm">4.2</span>
        </div>
      </div>
    </div>
  );
};

export default FplnPage;
