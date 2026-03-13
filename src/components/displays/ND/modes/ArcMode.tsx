import React from "react";

interface ArcModeProps {
  range: number;
  heading: number;
  waypoints: any[];
  weatherCells: any[];
  terrainPatches: any[];
  trafficTargets: any[];
  showWeather: boolean;
  showTerrain: boolean;
  showTraffic: boolean;
  showConstraints: boolean;
}

const ArcMode: React.FC<ArcModeProps> = ({
  range,
  heading,
  waypoints,
  weatherCells,
  terrainPatches,
  trafficTargets,
  showWeather,
  showTerrain,
  showTraffic,
  showConstraints,
}) => {
  const rangeRings = [range / 3, (range * 2) / 3, range];

  return (
    <g>
      {/* Arc Range Rings (180° ahead) - A320neo green */}
      {rangeRings.map((r, i) => {
        const radius = (r / range) * 200;
        return (
          <path
            key={i}
            d={`M ${250 - radius} 350 A ${radius} ${radius} 0 0 1 ${250 + radius} 350`}
            fill="none"
            stroke="#00ff00"
            strokeWidth="0.5"
            opacity="0.4"
          />
        );
      })}

      {/* Compass Arc (120° visible) - white */}
      {[...Array(37)].map((_, i) => {
        const angle = (i - 18) * 5; // -90° to +90° relative to heading
        const absAngle = angle - heading;
        const isCardinal = i % 18 === 0;
        const isMajor = i % 6 === 0;
        const isMinor = i % 2 === 0;

        if (!isMinor) return null;

        const r1 = 205;
        const r2 = isCardinal ? 220 : isMajor ? 215 : 210;

        // For ARC mode, aircraft is at bottom center (250, 350)
        const x1 = 250 + r1 * Math.sin((absAngle * Math.PI) / 180);
        const y1 = 350 - r1 * Math.cos((absAngle * Math.PI) / 180);
        const x2 = 250 + r2 * Math.sin((absAngle * Math.PI) / 180);
        const y2 = 350 - r2 * Math.cos((absAngle * Math.PI) / 180);

        return (
          <g key={i}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#ffffff"
              strokeWidth={isCardinal ? "2" : isMajor ? "1.5" : "1"}
            />
            {isMajor && (
              <text
                x={250 + 227 * Math.sin((absAngle * Math.PI) / 180)}
                y={350 - 227 * Math.cos((absAngle * Math.PI) / 180)}
                fill="#ffffff"
                fontSize={isCardinal ? "16" : "12"}
                fontWeight={isCardinal ? "bold" : "normal"}
                textAnchor="middle"
                dominantBaseline="middle"
                fontFamily="monospace"
              >
                {((i * 5 + heading + 360) % 360) || 360}
              </text>
            )}
          </g>
        );
      })}

      {/* Heading Line - green */}
      <line
        x1="250"
        y1="350"
        x2="250"
        y2="160"
        stroke="#00ff00"
        strokeWidth="2"
        opacity="0.7"
      />

      {/* Terrain Overlay */}
      {showTerrain &&
        terrainPatches
          .filter((patch) => {
            const relAngle = ((patch.angle - heading + 540) % 360) - 180;
            return Math.abs(relAngle) < 90; // Only show forward arc
          })
          .map((patch, i) => {
            const relAngle = ((patch.angle - heading + 540) % 360) - 180;
            const x =
              250 +
              patch.distance * Math.sin((relAngle * Math.PI) / 180);
            const y =
              350 -
              patch.distance * Math.cos((relAngle * Math.PI) / 180);

            const color =
              patch.elevation > 1000
                ? "#ff0000"
                : patch.elevation > 0
                  ? "#ffaa00"
                  : "#00ff00";

            return (
              <circle
                key={`terrain-${i}`}
                cx={x}
                cy={y}
                r={patch.size / 2}
                fill={color}
                opacity="0.5"
              />
            );
          })}

      {/* Weather Cells */}
      {showWeather &&
        weatherCells
          .filter((cell) => {
            const relAngle = ((cell.angle - heading + 540) % 360) - 180;
            return Math.abs(relAngle) < 90;
          })
          .map((cell, i) => {
            const relAngle = ((cell.angle - heading + 540) % 360) - 180;
            const x =
              250 + cell.distance * Math.sin((relAngle * Math.PI) / 180);
            const y =
              350 - cell.distance * Math.cos((relAngle * Math.PI) / 180);

            const color =
              cell.intensity > 0.8
                ? "#ff00ff"
                : cell.intensity > 0.6
                  ? "#ff0000"
                  : cell.intensity > 0.4
                    ? "#ffaa00"
                    : "#00ff00";

            return (
              <circle
                key={`weather-${i}`}
                cx={x}
                cy={y}
                r={18 * cell.intensity}
                fill={color}
                opacity="0.6"
              />
            );
          })}

      {/* Flight Plan Route - magenta */}
      {waypoints.length > 1 && (
        <polyline
          points={waypoints
            .slice(0, 5)
            .map((wp, i) => {
              const distance = (i + 1) * 50;
              const angle = i * 12 - 15;
              const x = 250 + distance * Math.sin((angle * Math.PI) / 180);
              const y = 350 - distance * Math.cos((angle * Math.PI) / 180);
              return `${x},${y}`;
            })
            .join(" ")}
          fill="none"
          stroke="#ff00ff"
          strokeWidth="2"
          strokeDasharray="6,3"
        />
      )}

      {/* Waypoints - cyan */}
      {waypoints.slice(0, 5).map((wp, i) => {
        const distance = (i + 1) * 50;
        const angle = i * 12 - 15;
        const x = 250 + distance * Math.sin((angle * Math.PI) / 180);
        const y = 350 - distance * Math.cos((angle * Math.PI) / 180);

        return (
          <g key={wp.name}>
            <circle
              cx={x}
              cy={y}
              r="4"
              fill="#00ffff"
              stroke="#000000"
              strokeWidth="1"
            />
            <text
              x={x + 10}
              y={y - 8}
              fill="#00ffff"
              fontSize="13"
              fontWeight="600"
              fontFamily="monospace"
            >
              {wp.name}
            </text>
            <text
              x={x + 10}
              y={y + 5}
              fill="#00ff00"
              fontSize="10"
              fontFamily="monospace"
            >
              {wp.distance || (i + 1) * 25}NM
            </text>
            {showConstraints && i === 0 && (
              <text
                x={x + 10}
                y={y + 18}
                fill="#ff00ff"
                fontSize="9"
                fontFamily="monospace"
              >
                250/+
              </text>
            )}
          </g>
        );
      })}

      {/* Traffic */}
      {showTraffic &&
        trafficTargets
          .filter((target) => {
            const relAngle = ((target.angle - heading + 540) % 360) - 180;
            return Math.abs(relAngle) < 90;
          })
          .map((target) => {
            const relAngle = ((target.angle - heading + 540) % 360) - 180;
            const x =
              250 +
              target.distance * Math.sin((relAngle * Math.PI) / 180);
            const y =
              350 -
              target.distance * Math.cos((relAngle * Math.PI) / 180);

            const color =
              target.threat === "resolution"
                ? "#ff0000"
                : target.threat === "traffic"
                  ? "#ffaa00"
                  : target.threat === "proximate"
                    ? "#ffaa00"
                    : "#00ffff";

            return (
              <g key={target.id}>
                <circle cx={x} cy={y} r="5" fill={color} />
                <text
                  x={x + 10}
                  y={y + 3}
                  fill={color}
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {target.altitude > 0 ? "+" : ""}
                  {target.altitude}
                </text>
              </g>
            );
          })}

      {/* Aircraft Symbol (at bottom center for ARC) - amber */}
      <g transform="translate(250, 350)">
        <polygon
          points="0,-15 -12,12 0,6 12,12"
          fill="#ffaa00"
          stroke="#000000"
          strokeWidth="1.5"
        />
      </g>
    </g>
  );
};

export default React.memo(ArcMode);
