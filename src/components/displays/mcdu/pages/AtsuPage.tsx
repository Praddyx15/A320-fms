import React, { useState } from "react";

const AtsuPage: React.FC = () => {
  const [loggedOn, setLoggedOn] = useState(true);
  const [connectionType, setConnectionType] = useState("VHF");
  
  const messageLog = [
    { time: "1345Z", type: "CPDLC", msg: "CLEARED TO FL370" },
    { time: "1332Z", type: "ADS-C", msg: "POSITION REPORT" },
    { time: "1320Z", type: "CPDLC", msg: "CONTACT 132.45" }
  ];
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        ATSU MENU
      </div>
      
      <div className="space-y-2 text-xs">
        <div className="flex justify-between">
          <span>DATALINK STATUS</span>
          <span className={loggedOn ? "text-display-green" : "text-amber"}>
            {loggedOn ? "LOGGED ON" : "LOGGED OFF"}
          </span>
        </div>
        
        <div className="flex justify-between">
          <span>CONNECTION</span>
          <span className="text-cyan">{connectionType}</span>
        </div>
        
        <div className="mt-4 pt-2 border-t border-display-green/30 space-y-1">
          <div className="flex justify-between">
            <span className="text-cyan">&lt;LOGON</span>
            <span className="text-cyan">LOGOFF&gt;</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-cyan">&lt;ATC MENU</span>
            <span className="text-cyan">AOC MENU&gt;</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-amber">&lt;EMERGENCY</span>
            <span className="text-cyan">STATUS&gt;</span>
          </div>
        </div>
        
        <div className="mt-4 pt-2 border-t border-display-green/30">
          <div className="text-center text-white mb-1">MESSAGE LOG</div>
          <div className="space-y-1 max-h-24 overflow-y-auto">
            {messageLog.map((log, idx) => (
              <div key={idx} className="text-[10px] border-b border-display-green/20 pb-1">
                <div className="flex justify-between">
                  <span className="text-cyan">{log.time}</span>
                  <span className="text-white">{log.type}</span>
                </div>
                <div className="text-display-green">{log.msg}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AtsuPage;
