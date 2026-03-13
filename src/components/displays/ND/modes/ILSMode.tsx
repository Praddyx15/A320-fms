import React from "react";

interface ILSModeProps {
  range: number;
  heading: number;
  ilsFreq: string;
  runway: string;
}

const ILSMode: React.FC<ILSModeProps> = ({
  range,
  heading,
  ilsFreq = "110.30",
  runway = "25L",
}) => {
  // Mock ILS deviation (±2.5 dots)
  const localizerDeviation = 0.5; // dots (positive = right)
  const glideslopeDeviation = -0.3; // dots (positive = above)
  const distanceToTouchdown = 8.2; // NM
  const decisionHeight = 200; // feet

  return (
    <g>
      {/* Extended Centerline - magenta */}
      <line
        x1="250"
        y1="450"
        x2="250"
        y2="50"
        stroke="#ff00ff"
        strokeWidth="2"
        opacity="0.6"
        strokeDasharray="8,4"
      />

      {/* Runway Outline (projected) */}
      <g transform="translate(250, 100)">
        <rect
          x="-20"
          y="-60"
          width="40"
          height="80"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
        />
        <line
          x1="-20"
          y1="-20"
          x2="20"
          y2="-20"
          stroke="#ffffff"
          strokeWidth="2"
        />
        <text
          x="0"
          y="-35"
          fill="#ffffff"
          fontSize="16"
          fontWeight="bold"
          textAnchor="middle"
          fontFamily="monospace"
        >
          {runway}
        </text>
      </g>

      {/* Localizer Scale (horizontal) */}
      <g transform="translate(250, 400)">
        <line
          x1="-120"
          y1="0"
          x2="120"
          y2="0"
          stroke="#ffffff"
          strokeWidth="1"
          opacity="0.5"
        />
        {/* Localizer Dots */}
        {[-2.5, -1.25, 0, 1.25, 2.5].map((dot, i) => (
          <circle
            key={i}
            cx={dot * 40}
            cy="0"
            r="3"
            fill={dot === 0 ? "#ffaa00" : "#ffffff"}
            opacity="0.7"
          />
        ))}

        {/* Localizer Deviation Diamond */}
        <path
          d={`M ${localizerDeviation * 40},${-6} L ${localizerDeviation * 40 + 6},${0} L ${localizerDeviation * 40},${6} L ${localizerDeviation * 40 - 6},${0} Z`}
          fill="#ff00ff"
          stroke="#000000"
          strokeWidth="1"
        />

        <text
          x="-140"
          y="5"
          fill="#ffffff"
          fontSize="12"
          fontFamily="monospace"
        >
          LOC
        </text>
      </g>

      {/* Glideslope Scale (vertical right) */}
      <g transform="translate(420, 250)">
        <line
          x1="0"
          y1="-120"
          x2="0"
          y2="120"
          stroke="#ffffff"
          strokeWidth="1"
          opacity="0.5"
        />
        {/* Glideslope Dots */}
        {[-2.5, -1.25, 0, 1.25, 2.5].map((dot, i) => (
          <circle
            key={i}
            cx="0"
            cy={dot * 40}
            r="3"
            fill={dot === 0 ? "#ffaa00" : "#ffffff"}
            opacity="0.7"
          />
        ))}

        {/* Glideslope Deviation Diamond */}
        <path
          d={`M ${-6},${glideslopeDeviation * 40} L ${0},${glideslopeDeviation * 40 - 6} L ${6},${glideslopeDeviation * 40} L ${0},${glideslopeDeviation * 40 + 6} Z`}
          fill="#ff00ff"
          stroke="black"
          strokeWidth="1"
        />

        <text
          x="15"
          y="140"
          fill="hsl(var(--display-white))"
          fontSize="12"
          className="font-pfd"
        >
          G/S
        </text>
      </g>

      {/* Distance Markers */}
      {[2, 4, 6, 8].map((dist) => {
        const y = 450 - (dist / 10) * 300;
        return (
          <g key={dist}>
            <line
              x1="230"
              y1={y}
              x2="270"
              y2={y}
              stroke="#00ff00"
              strokeWidth="1"
              opacity="0.4"
            />
            <text
              x="280"
              y={y + 5}
              fill="#00ff00"
              fontSize="11"
              fontFamily="monospace"
            >
              {dist}NM
            </text>
          </g>
        );
      })}

      {/* Decision Height Marker */}
      <g transform={`translate(200, ${450 - (distanceToTouchdown / 10) * 300})`}>
        <line
          x1="0"
          y1="0"
          x2="100"
          y2="0"
          stroke="#ffaa00"
          strokeWidth="2"
          strokeDasharray="6,3"
        />
        <text
          x="105"
          y="5"
          fill="#ffaa00"
          fontSize="12"
          fontWeight="bold"
          fontFamily="monospace"
        >
          DH {decisionHeight}
        </text>
      </g>

      {/* Aircraft Symbol */}
      <g transform="translate(250, 400)">
        <polygon
          points="0,-15 -12,12 0,6 12,12"
          fill="#ffaa00"
          stroke="#000000"
          strokeWidth="1.5"
        />
      </g>

      {/* ILS Info Display */}
      <text
        x="50"
        y="80"
        fill="#ff00ff"
        fontSize="16"
        fontWeight="bold"
        fontFamily="monospace"
      >
        {ilsFreq}
      </text>
      <text
        x="50"
        y="98"
        fill="#ffffff"
        fontSize="12"
        fontFamily="monospace"
      >
        ILS {runway}
      </text>

      {/* Distance to Touchdown */}
      <text
        x="380"
        y="80"
        fill="#00ff00"
        fontSize="18"
        fontWeight="bold"
        fontFamily="monospace"
      >
        {distanceToTouchdown.toFixed(1)}
      </text>
      <text
        x="380"
        y="98"
        fill="#00ff00"
        fontSize="11"
        fontFamily="monospace"
      >
        NM
      </text>
    </g>
  );
};

export default React.memo(ILSMode);
