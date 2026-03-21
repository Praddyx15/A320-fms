
import React, { useState } from "react";
import { ScreenProps } from "../FMSScreen";

interface Waypoint {
  id: string;
  name: string;
  time: string;
  speed: string;
  altitude: string;
  distance: string;
  isActive?: boolean;
}

const FlightPlanScreen: React.FC<ScreenProps> = ({ flightData }) => {
  const [waypoints, setWaypoints] = useState<Waypoint[]>([
    { id: "1", name: "LOWW29", time: "0000", speed: "140/", altitude: "600", distance: "1" },
    { id: "2", name: "C291*", time: "1000", speed: "188/", altitude: "1000", distance: "" },
    { id: "3", name: "LANU2C TRK264*", time: "0001", speed: "205/", altitude: "2370", distance: "", isActive: true },
    { id: "4", name: "WW230", time: "0003", speed: "250/", altitude: "6980", distance: "11" },
    { id: "5", name: "WW266", time: "0004", speed: "", altitude: "9630", distance: "GNM" },
  ]);
  
  const [selectedWaypoint, setSelectedWaypoint] = useState<string | null>(null);
  const [scratchpad, setScratchpad] = useState("");
  
  const handleWaypointClick = (id: string) => {
    setSelectedWaypoint(id === selectedWaypoint ? null : id);
    setScratchpad(id === selectedWaypoint ? "" : `WPT ${id} SELECTED`);
  };
  
  const handleInsert = () => {
    if (!scratchpad.startsWith("INSERT")) return;
    
    try {
      // Parse scratchpad like "INSERT ABCDE/180/5000"
      const parts = scratchpad.replace("INSERT ", "").split("/");
      if (parts.length < 1) return;
      
      const newWaypoint: Waypoint = {
        id: `${waypoints.length + 1}`,
        name: parts[0],
        time: "----",
        speed: parts.length > 1 ? `${parts[1]}/` : "",
        altitude: parts.length > 2 ? parts[2] : "",
        distance: ""
      };
      
      // Insert after selected waypoint or at the end
      if (selectedWaypoint) {
        const index = waypoints.findIndex(wp => wp.id === selectedWaypoint);
        const updatedWaypoints = [...waypoints];
        updatedWaypoints.splice(index + 1, 0, newWaypoint);
        setWaypoints(updatedWaypoints);
      } else {
        setWaypoints([...waypoints, newWaypoint]);
      }
      
      setScratchpad("WAYPOINT INSERTED");
      setTimeout(() => setScratchpad(""), 2000);
    } catch (e) {
      setScratchpad("FORMAT ERROR");
      setTimeout(() => setScratchpad(""), 2000);
    }
  };
  
  const handleDelete = () => {
    if (!selectedWaypoint) {
      setScratchpad("NO WAYPOINT SELECTED");
      setTimeout(() => setScratchpad(""), 2000);
      return;
    }
    
    const filteredWaypoints = waypoints.filter(wp => wp.id !== selectedWaypoint);
    setWaypoints(filteredWaypoints);
    setSelectedWaypoint(null);
    setScratchpad("WAYPOINT DELETED");
    setTimeout(() => setScratchpad(""), 2000);
  };

  return (
    <div className="h-full">
      <div className="grid grid-cols-4 mb-1 text-center border-b border-green-500/30">
        <div className="font-bold">FROM</div>
        <div>TIME</div>
        <div>SPD/ALT</div>
        <div className="text-right font-bold">{flightData?.departure || "EDDF"}</div>
      </div>
      
      <div className="text-xs overflow-y-auto h-[70%]">
        {waypoints.map((waypoint) => (
          <div 
            key={waypoint.id}
            className={`grid grid-cols-5 items-center ${
              selectedWaypoint === waypoint.id ? "bg-blue-900/30" : 
              waypoint.isActive ? "bg-green-900/20" : ""
            } cursor-pointer hover:bg-blue-900/20`}
            onClick={() => handleWaypointClick(waypoint.id)}
          >
            <div className={waypoint.isActive ? "text-purple-300" : "text-green-400"}>
              {waypoint.name}
            </div>
            <div className="text-white">{waypoint.time}</div>
            <div className={waypoint.isActive ? "text-purple-300" : "text-white"}>
              {waypoint.speed}
            </div>
            <div className={waypoint.isActive ? "text-purple-300" : "text-white"}>
              {waypoint.altitude}
            </div>
            <div className="text-green-400">{waypoint.distance}</div>
          </div>
        ))}
      </div>
      
      <div className="border-t border-green-500/30 pt-1 mt-1">
        <div className="grid grid-cols-5 items-center">
          <div className="text-white">DEST</div>
          <div className="text-white">TIME</div>
          <div className="text-white">DIST</div>
          <div className="text-white">EFOB</div>
          <div></div>
        </div>
        
        <div className="grid grid-cols-5 items-center">
          <div className="text-white">{flightData?.destination || "EDDH"}23</div>
          <div className="text-white">0124</div>
          <div className="text-white">491</div>
          <div className="text-white">3.6</div>
          <div></div>
        </div>
      </div>
      
      {/* Scratchpad */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-green-500/30 py-1 px-2 bg-black text
-green-500">
        {scratchpad}
      </div>
    </div>
  );
};

export default FlightPlanScreen;
