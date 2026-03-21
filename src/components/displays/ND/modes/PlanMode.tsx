import React from "react";

interface PlanModeProps {
  range: number;
  waypoints: any[];
  showConstraints: boolean;
}

const PlanMode: React.FC<PlanModeProps> = ({
  range,
  waypoints,
  showConstraints,
}) => {
  const rangeRings = [range / 3, (range * 2) / 3, range];

  return (
    <g>
      {/* Range Rings (North-up view) */}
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

      {/* North Reference Lines */}
      <line
        x1="250"
        y1="50"
        x2="250"
        y2="450"
        stroke="#00ff00"
        strokeWidth="0.5"
        opacity="0.3"
      />
      <line
        x1="50"
        y1="250"
        x2="450"
        y2="250"
        stroke="#00ff00"
        strokeWidth="0.5"
        opacity="0.3"
      />

      {/* Cardinal Directions */}
      <text
        x="250"
        y="40"
        fill="#ffffff"
        fontSize="18"
        fontWeight="bold"
        textAnchor="middle"
        fontFamily="monospace"
      >
        N
      </text>
      <text
        x="250"
        y="470"
        fill="hsl(var(--display-white))"
        fontSize="18"
        fontWeight="bold"
        textAnchor="middle"
        className="font-pfd"
      >
        S
      </text>
      <text
        x="470"
        y="255"
        fill="hsl(var(--display-white))"
        fontSize="18"
        fontWeight="bold"
        textAnchor="middle"
        className="font-pfd"
      >
        E
      </text>
      <text
        x="30"
        y="255"
        fill="hsl(var(--display-white))"
        fontSize="18"
        fontWeight="bold"
        textAnchor="middle"
        className="font-pfd"
      >
        W
      </text>

      {/* Flight Plan Route (Full route visible) */}
      {waypoints.length > 1 && (
        <polyline
          points={waypoints
            .map((wp, i) => {
              // Simplified positioning for PLAN mode (mock data)
              const angle = i * 30 - 30; // spread waypoints in a pattern
              const distance = 50 + i * 40;
              const x = 250 + distance * Math.sin((angle * Math.PI) / 180);
              const y = 250 - distance * Math.cos((angle * Math.PI) / 180);
              return `${x},${y}`;
            })
            .join(" ")}
          fill="none"
          stroke="#ff00ff"
          strokeWidth="2"
        />
      )}

      {/* Waypoints with Full Info */}
      {waypoints.map((wp, i) => {
        const angle = i * 30 - 30;
        const distance = 50 + i * 40;
        const x = 250 + distance * Math.sin((angle * Math.PI) / 180);
        const y = 250 - distance * Math.cos((angle * Math.PI) / 180);

        return (
          <g key={wp.name}>
            {i === 0 ? (
              // FROM waypoint (circle with line through)
              <>
                <circle
                  cx={x}
                  cy={y}
                  r="5"
                  fill="none"
                  stroke="#00ff00"
                  strokeWidth="2"
                />
                <line
                  x1={x - 7}
                  y1={y}
                  x2={x + 7}
                  y2={y}
                  stroke="hsl(var(--display-green))"
                  strokeWidth="2"
                />
              </>
            ) : (
              // TO waypoints (cyan diamonds)
              <>
                <path
                  d={`M ${x},${y - 6} L ${x + 6},${y} L ${x},${y + 6} L ${x - 6},${y} Z`}
                  fill="#00ffff"
                  stroke="#000000"
                  strokeWidth="1"
                />
              </>
            )}
            <text
              x={x + 12}
              y={y - 8}
              fill={i === 0 ? "#00ff00" : "#00ffff"}
              fontSize="14"
              fontWeight="600"
              fontFamily="monospace"
            >
              {wp.name}
            </text>
            <text
              x={x + 12}
              y={y + 5}
              fill="#ffffff"
              fontSize="10"
              fontFamily="monospace"
            >
              {wp.distance || (i + 1) * 25}NM
            </text>
            {showConstraints && wp.altitude && (
              <text
                x={x + 12}
                y={y + 18}
                fill="#ff00ff"
                fontSize="9"
                fontFamily="monospace"
              >
                FL{Math.round(wp.altitude / 100)}
              </text>
            )}
          </g>
        );
      })}

      {/* Aircraft Position (if not FROM) */}
      <g transform="translate(250, 250)">
        <polygon
          points="0,-8 -6,6 0,3 6,6"
          fill="#ffffff"
          stroke="#000000"
          strokeWidth="1"
          opacity="0.8"
        />
      </g>

      {/* Mode Label */}
      <text
        x="250"
        y="35"
        fill="hsl(var(--display-white))"
        fontSize="18"
        fontWeight="bold"
        textAnchor="middle"
        className="font-pfd"
      >
        PLAN
      </text>
    </g>
  );
};

export default React.memo(PlanMode);
