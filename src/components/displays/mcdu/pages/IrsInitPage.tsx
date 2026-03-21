import React, { useState, useEffect } from "react";

const IrsInitPage: React.FC = () => {
  const [alignment, setAlignment] = useState([
    { id: 1, status: "ALIGNING", time: 487, quality: 0 },
    { id: 2, status: "ALIGNING", time: 501, quality: 0 },
    { id: 3, status: "ALIGNING", time: 495, quality: 0 }
  ]);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setAlignment(prev => prev.map(irs => {
        if (irs.time > 0) {
          return { 
            ...irs, 
            time: irs.time - 1,
            quality: Math.min(100, Math.floor((500 - irs.time) / 5))
          };
        }
        return { ...irs, status: "ALIGNED", quality: 100 };
      }));
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        IRS INITIALIZATION
      </div>
      
      <div className="grid grid-cols-3 gap-4 text-xs mt-3">
        {alignment.map((irs) => (
          <div key={irs.id} className="border border-display-green/30 p-2">
            <div className="text-center text-white font-bold mb-2">
              IRS {irs.id}
            </div>
            
            <div className="space-y-1">
              <div className={`text-center ${irs.status === "ALIGNED" ? "text-display-green" : "text-amber"}`}>
                {irs.status}
              </div>
              
              {irs.time > 0 && (
                <div className="text-center text-cyan">
                  {formatTime(irs.time)}
                </div>
              )}
              
              <div className="mt-2">
                <div className="text-[10px]">QUALITY</div>
                <div className="w-full bg-cockpit-dark/50 h-2 mt-1">
                  <div 
                    className="h-full bg-display-green transition-all duration-1000"
                    style={{ width: `${irs.quality}%` }}
                  />
                </div>
                <div className="text-center text-white text-[10px] mt-1">
                  {irs.quality}%
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-2 border-t border-display-green/30 text-center text-[10px]">
        <span className="text-white">ALIGN ON BATTERY: </span>
        <span className="text-cyan">NO</span>
      </div>
    </div>
  );
};

export default IrsInitPage;
