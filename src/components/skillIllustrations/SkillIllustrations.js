import React from "react";
import "./SkillIllustrations.scss";

const SKIN = "#f0c4a0";
const HAIR = "#0b0b0b";
const TOP = "#111827";
const SKIRT = "#9fb4d3";

// A flat-style woman with long wavy dark hair, drawn around her feet at (0,0).
export function Woman({pose, x, y, scale = 1}) {
  const arms = {
    point: {
      left: "M-26,-245 Q-42,-205 -36,-165",
      right: "M26,-245 Q74,-250 104,-292"
    },
    hip: {
      left: "M-26,-245 Q-62,-205 -26,-170",
      right: "M26,-245 Q62,-205 26,-170"
    },
    hold: {
      left: "M-26,-245 Q-50,-205 -10,-190",
      right: "M26,-245 Q50,-205 12,-190"
    },
    wave: {
      left: "M-26,-245 Q-42,-205 -36,-165",
      right: "M26,-245 Q62,-290 52,-345"
    }
  }[pose];
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <ellipse cx="0" cy="2" rx="62" ry="8" fill="#050505" opacity="0.12" />
      <g className="sk-sway">
        {/* back hair */}
        <path
          d="M-31,-296 C-40,-350 40,-350 31,-296 C42,-270 42,-242 33,-210 Q27,-200 21,-212 Q15,-222 8,-210 L-8,-210 Q-15,-222 -21,-212 Q-27,-200 -33,-210 C-42,-242 -42,-270 -31,-296 Z"
          fill={HAIR}
        />
        {/* legs and shoes */}
        <rect x="-22" y="-98" width="15" height="88" rx="6" fill={SKIN} />
        <rect x="7" y="-98" width="15" height="88" rx="6" fill={SKIN} />
        <ellipse cx="-16" cy="-6" rx="17" ry="7" fill="#050505" />
        <ellipse cx="16" cy="-6" rx="17" ry="7" fill="#050505" />
        {/* skirt */}
        <path d="M-26,-160 L26,-160 L50,-92 L-50,-92 Z" fill={SKIRT} />
        {/* top */}
        <path
          d="M-28,-250 Q0,-262 28,-250 L24,-158 L-24,-158 Z"
          fill={TOP}
        />
        {/* neck and head */}
        <rect x="-7" y="-266" width="14" height="20" rx="6" fill={SKIN} />
        <ellipse cx="0" cy="-294" rx="26" ry="30" fill={SKIN} />
        {/* face */}
        <circle cx="-9" cy="-292" r="2.2" fill={HAIR} />
        <circle cx="9" cy="-292" r="2.2" fill={HAIR} />
        <path d="M-7,-279 Q0,-273 7,-279" fill="none" stroke="#b8664a" strokeWidth="2.2" strokeLinecap="round" />
        <ellipse cx="-16" cy="-282" rx="4.5" ry="3" fill="#f2a88f" opacity="0.55" />
        <ellipse cx="16" cy="-282" rx="4.5" ry="3" fill="#f2a88f" opacity="0.55" />
        {/* side-swept fringe */}
        <path
          d="M-28,-294 C-30,-338 28,-340 28,-298 C16,-314 -4,-320 -22,-306 C-25,-302 -27,-298 -28,-294 Z"
          fill={HAIR}
        />
        {/* hair front locks */}
        <path
          d="M-25,-294 C-35,-268 -35,-238 -27,-214"
          fill="none"
          stroke={HAIR}
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M25,-294 C35,-268 35,-238 27,-214"
          fill="none"
          stroke={HAIR}
          strokeWidth="9"
          strokeLinecap="round"
        />
        {/* arms */}
        <path
          d={arms.left}
          fill="none"
          stroke={SKIN}
          strokeWidth="13"
          strokeLinecap="round"
        />
        <g className={pose === "point" || pose === "wave" ? "sk-arm" : ""}>
          <path
            d={arms.right}
            fill="none"
            stroke={SKIN}
            strokeWidth="13"
            strokeLinecap="round"
          />
        </g>
        <path
          d="M-26,-245 L-31,-226"
          stroke={TOP}
          strokeWidth="17"
          strokeLinecap="round"
        />
        <path
          d="M26,-245 L31,-226"
          stroke={TOP}
          strokeWidth="17"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

export function Backdrop() {
  return (
    <>
      <ellipse cx="320" cy="390" rx="280" ry="22" fill="#050505" opacity="0.07" />
      <path
        d="M70,330 C40,200 120,80 260,70 C420,60 560,120 560,250 C560,340 420,380 300,380 C200,380 100,380 70,330 Z"
        fill="#eef2f7"
      />
    </>
  );
}

function Pipeline() {
  return (
    <svg viewBox="0 0 640 420" className="sk-svg" role="img" aria-label="Data pipeline illustration">
      <Backdrop />
      <g className="sk-float-slow">
        <rect x="230" y="70" width="370" height="250" rx="16" fill="#0f172a" />
        <rect x="230" y="70" width="370" height="30" rx="16" fill="#1e293b" />
        <circle cx="252" cy="85" r="5" fill="#66DB7C" />
        <circle cx="270" cy="85" r="5" fill="#ffd166" />
        <circle cx="288" cy="85" r="5" fill="#ef6f6c" />
        {[
          {x: 250, t: "Source"},
          {x: 372, t: "dbt"},
          {x: 494, t: "Warehouse"}
        ].map((n, i) => (
          <g key={i}>
            <rect x={n.x} y="140" width="90" height="56" rx="10" fill={i === 1 ? "#ffffff" : "#1e293b"} stroke="#71A5E0" strokeOpacity="0.7" />
            <text x={n.x + 45} y="173" textAnchor="middle" fontFamily="Helvetica,Arial" fontSize="14" fontWeight="700" fill={i === 1 ? "#050505" : "#ffffff"}>
              {n.t}
            </text>
          </g>
        ))}
        <line x1="340" y1="168" x2="372" y2="168" stroke="#66DB7C" strokeWidth="3" className="sk-flow" />
        <line x1="462" y1="168" x2="494" y2="168" stroke="#66DB7C" strokeWidth="3" className="sk-flow" />
        {[0, 1, 2, 3, 4, 5].map(i => (
          <rect key={i} x={250 + i * 54} y={290 - [30, 52, 40, 66, 48, 74][i]} width="34" height={[30, 52, 40, 66, 48, 74][i]} rx="4" fill="#71A5E0" className="sk-bar" style={{animationDelay: `${i * 0.25}s`}} />
        ))}
        <text x="250" y="222" fontFamily="Helvetica,Arial" fontSize="12" fill="#94a3b8">models · tests · lineage</text>
      </g>
      <Woman pose="point" x={140} y={385} />
    </svg>
  );
}

function Modeling() {
  const pts = "250,270 300,240 350,252 400,200 450,214 500,150 550,166";
  return (
    <svg viewBox="0 0 640 420" className="sk-svg" role="img" aria-label="Modeling illustration">
      <Backdrop />
      <g className="sk-float-slow">
        <rect x="230" y="70" width="370" height="250" rx="16" fill="#0f172a" />
        <g stroke="#ffffff" strokeOpacity="0.1">
          {[110, 150, 190, 230, 270].map(y => (
            <line key={y} x1="250" y1={y} x2="580" y2={y} />
          ))}
        </g>
        <polyline points={pts} fill="none" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" className="sk-draw" />
        <polyline points="500,150 540,138 580,120" fill="none" stroke="#66DB7C" strokeWidth="3" strokeDasharray="6 6" className="sk-flow" />
        <polygon points="500,150 540,130 580,104 580,140 540,156" fill="#66DB7C" opacity="0.18" />
        {[0, 1, 2, 3].map(i => (
          <rect key={i} x={262 + i * 24} y={300 - [16, 26, 20, 34][i]} width="16" height={[16, 26, 20, 34][i]} rx="3" fill="#71A5E0" className="sk-bar" style={{animationDelay: `${i * 0.3}s`}} />
        ))}
        <text x="400" y="304" fontFamily="Helvetica,Arial" fontSize="12" fill="#94a3b8">accuracy · stability · drift</text>
        <circle cx="500" cy="150" r="6" fill="#ffffff" className="sk-pulse" />
      </g>
      <Woman pose="hip" x={140} y={385} />
    </svg>
  );
}

function Agents() {
  return (
    <svg viewBox="0 0 640 420" className="sk-svg" role="img" aria-label="AI agent illustration">
      <Backdrop />
      <g className="sk-float-slow">
        <rect x="230" y="70" width="370" height="250" rx="16" fill="#0f172a" />
        <rect x="360" y="100" width="210" height="44" rx="14" fill="#71A5E0" />
        <rect x="376" y="116" width="150" height="7" rx="3" fill="#050505" opacity="0.7" />
        <rect x="376" y="128" width="100" height="7" rx="3" fill="#050505" opacity="0.5" />
        <rect x="256" y="162" width="250" height="78" rx="14" fill="#ffffff" />
        <rect x="272" y="178" width="190" height="7" rx="3" fill="#050505" opacity="0.75" />
        <rect x="272" y="192" width="214" height="7" rx="3" fill="#050505" opacity="0.5" />
        <rect x="272" y="206" width="150" height="7" rx="3" fill="#050505" opacity="0.5" />
        <g transform="translate(436,218)">
          <rect width="56" height="16" rx="8" fill="#66DB7C" />
          <text x="28" y="12" textAnchor="middle" fontFamily="Helvetica,Arial" fontSize="10" fontWeight="700" fill="#050505">verified</text>
        </g>
        <g transform="translate(256,258)">
          {[0, 1, 2].map(i => (
            <circle key={i} cx={10 + i * 18} cy="10" r="5" fill="#94a3b8" className="sk-dot" style={{animationDelay: `${i * 0.25}s`}} />
          ))}
        </g>
        <rect x="256" y="284" width="326" height="22" rx="11" fill="#1e293b" />
        <rect x="270" y="292" width="120" height="6" rx="3" fill="#475569" />
      </g>
      <g className="sk-spark">
        <path d="M590,60 l6,16 l16,6 l-16,6 l-6,16 l-6,-16 l-16,-6 l16,-6 z" fill="#66DB7C" />
      </g>
      <g className="sk-spark sk-spark-2">
        <path d="M210,70 l4,10 l10,4 l-10,4 l-4,10 l-4,-10 l-10,-4 l10,-4 z" fill="#71A5E0" />
      </g>
      <Woman pose="wave" x={140} y={385} />
    </svg>
  );
}

function Cloud() {
  return (
    <svg viewBox="0 0 640 420" className="sk-svg" role="img" aria-label="Cloud and collaboration illustration">
      <Backdrop />
      <g className="sk-float-slow">
        <path d="M290,170 C270,170 262,146 282,138 C282,108 330,100 346,126 C366,106 408,114 410,146 C436,146 440,176 416,178 L296,178 C292,178 290,174 290,170 Z" fill="#ffffff" stroke="#71A5E0" strokeWidth="3" />
        <text x="350" y="160" textAnchor="middle" fontFamily="Helvetica,Arial" fontSize="14" fontWeight="700" fill="#050505">cloud</text>
        {[0, 1, 2].map(i => (
          <g key={i}>
            <rect x={264 + i * 60} y="214" width="48" height="38" rx="6" fill="#0f172a" />
            <rect x={270 + i * 60} y="222" width="36" height="6" rx="2" fill="#71A5E0" />
            <rect x={270 + i * 60} y="234" width="22" height="6" rx="2" fill="#66DB7C" className="sk-dot" style={{animationDelay: `${i * 0.3}s`}} />
            <line x1={288 + i * 60} y1="180" x2={288 + i * 60} y2="214" stroke="#94a3b8" strokeDasharray="3 4" className="sk-flow" />
          </g>
        ))}
      </g>
      <g className="sk-float">
        <rect x="470" y="96" width="120" height="150" rx="10" fill="#ffffff" stroke="#050505" strokeOpacity="0.15" />
        <rect x="484" y="112" width="60" height="9" rx="3" fill="#050505" />
        <rect x="484" y="132" width="92" height="6" rx="3" fill="#050505" opacity="0.4" />
        <rect x="484" y="146" width="80" height="6" rx="3" fill="#050505" opacity="0.4" />
        <rect x="484" y="168" width="14" height="14" rx="3" fill="none" stroke="#050505" />
        <path d="M487,175 l3,3 l6,-7" fill="none" stroke="#66DB7C" strokeWidth="2.5" />
        <rect x="506" y="171" width="64" height="6" rx="3" fill="#050505" opacity="0.4" />
        <rect x="484" y="194" width="14" height="14" rx="3" fill="none" stroke="#050505" />
        <path d="M487,201 l3,3 l6,-7" fill="none" stroke="#66DB7C" strokeWidth="2.5" />
        <rect x="506" y="197" width="50" height="6" rx="3" fill="#050505" opacity="0.4" />
      </g>
      <Woman pose="hold" x={140} y={385} />
    </svg>
  );
}

export default function SkillIllustration({index}) {
  const list = [Pipeline, Modeling, Agents, Cloud];
  const Scene = list[index % list.length];
  return (
    <div className="sk-illustration">
      <Scene />
    </div>
  );
}
