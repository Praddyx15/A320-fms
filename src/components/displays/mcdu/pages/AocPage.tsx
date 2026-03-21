import React from "react";

const AocPage: React.FC = () => {
  const messages = [
    { id: 1, from: "OPS", time: "1345Z", subject: "GATE CHANGE B12" },
    { id: 2, from: "DISPATCH", time: "1320Z", subject: "FUEL UPLIFT CONF" },
    { id: 3, from: "MAINT", time: "1305Z", subject: "MEL UPDATE" }
  ];
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        AOC MENU
      </div>
      
      <div className="space-y-2 text-xs">
        <div className="text-center text-white mb-2">
          MESSAGE CENTER
        </div>
        
        <div className="space-y-1">
          {messages.map((msg, idx) => (
            <div key={msg.id} className="border border-display-green/30 p-1">
              <div className="flex justify-between text-[10px]">
                <span className="text-cyan">FROM: {msg.from}</span>
                <span className="text-white">{msg.time}</span>
              </div>
              <div className="text-white text-[10px] mt-1">
                {msg.subject}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-2 border-t border-display-green/30 space-y-1">
          <div className="flex justify-between">
            <span className="text-cyan">&lt;NEW MSG</span>
            <span className="text-cyan">REPORTS&gt;</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-cyan">&lt;SEND</span>
            <span className="text-cyan">REQUESTS&gt;</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-cyan">&lt;FREE TEXT</span>
            <span className="text-cyan">WEATHER&gt;</span>
          </div>
        </div>
        
        <div className="mt-3 text-center text-[10px]">
          <span className="text-display-green">● CONNECTED</span>
        </div>
      </div>
    </div>
  );
};

export default AocPage;
