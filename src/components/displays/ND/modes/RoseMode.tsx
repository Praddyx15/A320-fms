import React from "react";

interface RoseModeProps {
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

const RoseMode: React.FC<RoseModeProps> = ({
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
      {/* Range Rings - green */}
      {rangeRings.map((r, i) => {
        const radius = (r / range) * 200;
        return (
          <circle
            key={i}
            cx="250"
            cy="250"
            r={radius}
            fill="none"
            stroke="#00ff00"
            strokeWidth="0.5"
            opacity="0.4"
          />
        );
      })}

      {/* Compass Rose (Full 360°) - white */}
      {[...Array(72)].map((_, i) => {
        const angle = i * 5 - heading;
        const isCardinal = i % 18 === 0;
        const isMajor = i % 6 === 0;
        const isMinor = i % 2 === 0;

        if (!isMinor) return null;

        const r1 = 205;
        const r2 = isCardinal ? 220 : isMajor ? 215 : 210;

        const x1 = 250 + r1 * Math.sin((angle * Math.PI) / 180);
        const y1 = 250 - r1 * Math.cos((angle * Math.PI) / 180);
        const x2 = 250 + r2 * Math.sin((angle * Math.PI) / 180);
        const y2 = 250 - r2 * Math.cos((angle * Math.PI) / 180);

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
            {isCardinal && (
              <text
                x={250 + 230 * Math.sin((angle * Math.PI) / 180)}
                y={250 - 230 * Math.cos((angle * Math.PI) / 180)}
                fill="#ffffff"
                fontSize="16"
                fontWeight="bold"
                textAnchor="middle"
                dominantBaseline="middle"
                fontFamily="monospace"
              >
                {i * 5 === 0 ? "360" : i * 5}
              </text>
            )}
            {isMajor && !isCardinal && (
              <text
                x={250 + 227 * Math.sin((angle * Math.PI) / 180)}
                y={250 - 227 * Math.cos((angle * Math.PI) / 180)}
                fill="#ffffff"
                fontSize="12"
                textAnchor="middle"
                dominantBaseline="middle"
                fontFamily="monospace"
              >
                {i * 5}
              </text>
            )}
          </g>
        );
      })}

      {/* Heading Line - green */}
      <line
        x1="250"
        y1="250"
        x2="250"
        y2="60"
        stroke="#00ff00"
        strokeWidth="2"
        opacity="0.7"
      />

      {/* Terrain Overlay */}
      {showTerrain &&
        terrainPatches.map((patch, i) => {
          const x =
            250 +
            patch.distance * Math.sin(((patch.angle - heading) * Math.PI) / 180);
          const y =
            250 -
            patch.distance * Math.cos(((patch.angle - heading) * Math.PI) / 180);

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
        weatherCells.map((cell, i) => {
          const x =
            250 +
            cell.distance * Math.sin(((cell.angle - heading) * Math.PI) / 180);
          const y =
            250 -
            cell.distance * Math.cos(((cell.angle - heading) * Math.PI) / 180);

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
              const angle = heading + i * 12 - 15 - heading;
              const x = 250 + distance * Math.sin((angle * Math.PI) / 180);
              const y = 250 - distance * Math.cos((angle * Math.PI) / 180);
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
        const angle = heading + i * 12 - 15 - heading;
        const x = 250 + distance * Math.sin((angle * Math.PI) / 180);
        const y = 250 - distance * Math.cos((angle * Math.PI) / 180);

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
        trafficTargets.map((target) => {
          const x =
            250 +
            target.distance *
            Math.sin(((target.angle - heading) * Math.PI) / 180);
          const y =
            250 -
            target.distance *
            Math.cos(((target.angle - heading) * Math.PI) / 180);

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
              {target.verticalSpeed !== 0 && (
                <text
                  x={x + 10}
                  y={y + 14}
                  fill={color}
                  fontSize="8"
                  fontFamily="monospace"
                >
                  {target.verticalSpeed > 0 ? "↑" : "↓"}
                </text>
              )}
            </g>
          );
        })}

      {/* Aircraft Symbol - amber */}
      <g transform="translate(250, 250)">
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

export default React.memo(RoseMode);
