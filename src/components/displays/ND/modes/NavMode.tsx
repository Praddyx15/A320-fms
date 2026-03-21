import React from "react";

interface NavModeProps {
  range: number;
  heading: number;
  selectedVor: string;
  vorFreq: string;
}

const NavMode: React.FC<NavModeProps> = ({
  range,
  heading,
  selectedVor = "FRA",
  vorFreq = "114.20",
}) => {
  // VOR-centered display with radials and DME circles
  const dmeCircles = [10, 20, 30, 40]; // NM

  return (
    <g>
      {/* DME Distance Circles */}
      {dmeCircles.map((dist, i) => {
        const radius = (dist / range) * 200;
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

      {/* VOR Radials (every 30°) */}
      {[...Array(12)].map((_, i) => {
        const angle = i * 30;
        const x1 = 250 + 50 * Math.sin((angle * Math.PI) / 180);
        const y1 = 250 - 50 * Math.cos((angle * Math.PI) / 180);
        const x2 = 250 + 200 * Math.sin((angle * Math.PI) / 180);
        const y2 = 250 - 200 * Math.cos((angle * Math.PI) / 180);

        return (
          <g key={i}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#00ff00"
              strokeWidth="0.5"
              opacity="0.3"
              strokeDasharray="4,4"
            />
            <text
              x={250 + 215 * Math.sin((angle * Math.PI) / 180)}
              y={250 - 215 * Math.cos((angle * Math.PI) / 180)}
              fill="#ffffff"
              fontSize="12"
              textAnchor="middle"
              dominantBaseline="middle"
              fontFamily="monospace"
            >
              {angle === 0 ? "360" : angle}
            </text>
          </g>
        );
      })}

      {/* VOR Station Symbol (Center) */}
      <g transform="translate(250, 250)">
        <circle
          cx="0"
          cy="0"
          r="8"
          fill="none"
          stroke="#00ffff"
          strokeWidth="2"
        />
        <circle cx="0" cy="0" r="2" fill="#00ffff" />
        <text
          x="0"
          y="18"
          fill="#00ffff"
          fontSize="14"
          fontWeight="bold"
          textAnchor="middle"
          fontFamily="monospace"
        >
          {selectedVor}
        </text>
        <text
          x="0"
          y="32"
          fill="#00ff00"
          fontSize="11"
          textAnchor="middle"
          fontFamily="monospace"
        >
          {vorFreq}
        </text>
      </g>

      {/* Course Deviation Indicator (CDI) */}
      <g transform="translate(250, 350)">
        {/* CDI Scale */}
        {[-2, -1, 0, 1, 2].map((dot) => (
          <circle
            key={dot}
            cx={dot * 20}
            cy="0"
            r="2"
            fill={dot === 0 ? "#ffaa00" : "#ffffff"}
            opacity="0.6"
          />
        ))}

        {/* CDI Needle (mock at 0.5 dot right) */}
        <line
          x1="10"
          y1="-40"
          x2="10"
          y2="40"
          stroke="#ff00ff"
          strokeWidth="3"
        />

        {/* TO/FROM Arrow */}
        <polygon
          points="0,-60 -8,-75 8,-75"
          fill="#00ffff"
        />
        <text
          x="0"
          y="-80"
          fill="#00ffff"
          fontSize="12"
          fontWeight="bold"
          textAnchor="middle"
          fontFamily="monospace"
        >
          TO
        </text>
      </g>

      {/* Aircraft Symbol */}
      <g transform="translate(330, 350)">
        <polygon
          points="0,-15 -12,12 0,6 12,12"
          fill="#ffaa00"
          stroke="#000000"
          strokeWidth="1.5"
        />
      </g>

      {/* DME Distance Display */}
      <text
        x="380"
        y="250"
        fill="#00ff00"
        fontSize="16"
        fontWeight="bold"
        fontFamily="monospace"
      >
        35.2
      </text>
      <text
        x="380"
        y="268"
        fill="#00ff00"
        fontSize="11"
        fontFamily="monospace"
      >
        DME
      </text>

      {/* Course Display */}
      <text
        x="120"
        y="250"
        fill="#ff00ff"
        fontSize="18"
        fontWeight="bold"
        fontFamily="monospace"
      >
        284°
      </text>
      <text
        x="120"
        y="268"
        fill="#ffffff"
        fontSize="11"
        fontFamily="monospace"
      >
        CRS
      </text>
    </g>
  );
};

export default React.memo(NavMode);
