import React from "react";
import { useStore } from "@/state/store";

const ATCCommPage: React.FC = () => {
  const atcMessages = useStore((state) => state.atcMessages);
  const scratchpad = useStore((state) => state.fmsState.scratchpad);
  
  return (
    <div className="font-fms text-display-green leading-tight">
      <div className="text-center border-b border-display-green/30 pb-1 mb-2">
        ATC COMM
      </div>
      
      <div className="space-y-1 text-xs">
        <div className="flex justify-between">
          <span>ACTIVE</span>
          <span className="text-white">EDDF TWR</span>
        </div>
        
        <div className="flex justify-between">
          <span>FREQ</span>
          <span className="text-cyan">118.500</span>
        </div>
        
        <div className="border-t border-display-green/30 mt-2 pt-2">
          <div className="text-white font-bold mb-1">MESSAGES:</div>
          <div className="space-y-1 max-h-24 overflow-y-auto">
            {atcMessages.slice(-4).map((msg, index) => (
              <div key={index} className="text-[10px] leading-tight">
                <span className="text-cyan">{msg.time}</span>{' '}
                <span className="text-white">{msg.from}:</span>
                <br />
                <span className="text-display-green">{msg.message}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="border-t border-display-green/30 mt-2 pt-2">
          <div className="text-white font-bold mb-1">COMPOSE:</div>
          <div className="bg-black p-1 border border-display-green/30 text-cyan min-h-8">
            {scratchpad || '_'}
          </div>
          <div className="mt-1 text-[10px]">
            <span className="text-cyan">&lt;SEND</span>
            <span className="float-right text-cyan">CLR&gt;</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ATCCommPage;
