import React from "react";
import {Fade} from "react-reveal";
import "./SectionHero.scss";
import {Woman, Backdrop} from "../skillIllustrations/SkillIllustrations";

function EducationArt() {
  return (
    <svg viewBox="0 0 640 420" className="sk-svg" role="img" aria-label="Graduation illustration">
      <Backdrop />
      <g className="sk-float-slow">
        <g transform="translate(150,300) rotate(-14)">
          <rect x="0" y="0" width="300" height="46" rx="23" fill="#ffffff" stroke="#050505" strokeOpacity="0.15" />
          <rect x="130" y="-2" width="26" height="50" fill="#ef6f6c" />
        </g>
        <path d="M222,190 L222,262 C222,300 418,300 418,262 L418,190 L320,228 Z" fill="#1e293b" />
        <polygon points="130,172 320,100 510,172 320,244" fill="#0f172a" />
        <circle cx="320" cy="172" r="8" fill="#71A5E0" />
        <g className="sk-tassel">
          <line x1="500" y1="176" x2="500" y2="258" stroke="#71A5E0" strokeWidth="4" />
          <circle cx="500" cy="266" r="12" fill="#71A5E0" />
          <rect x="494" y="270" width="12" height="26" rx="5" fill="#71A5E0" />
        </g>
      </g>
      <g className="sk-spark"><path d="M110,110 l5,14 l14,5 l-14,5 l-5,14 l-5,-14 l-14,-5 l14,-5 z" fill="#71A5E0" /></g>
      <g className="sk-spark sk-spark-2"><path d="M560,90 l4,10 l10,4 l-10,4 l-4,10 l-4,-10 l-10,-4 l10,-4 z" fill="#66DB7C" /></g>
      <g className="sk-spark"><path d="M580,300 l4,10 l10,4 l-10,4 l-4,10 l-4,-10 l-10,-4 l10,-4 z" fill="#ef6f6c" /></g>
    </svg>
  );
}

function ExperienceArt() {
  return (
    <svg viewBox="0 0 640 420" className="sk-svg" role="img" aria-label="Experience illustration">
      <Backdrop />
      <g opacity="0.8">
        {[0, 1, 2, 3].map(i => (
          <rect key={i} x={110 + (i % 2) * 40} y={90 + i * 34} width="90" height="22" rx="5" fill="#dbe5f1" />
        ))}
      </g>
      <g className="sk-float-slow">
        <g transform="rotate(-4 400 220)">
          <rect x="330" y="60" width="170" height="320" rx="10" fill="#ffffff" stroke="#0f172a" strokeWidth="12" />
          <clipPath id="mirror-clip">
            <rect x="336" y="66" width="158" height="308" rx="6" />
          </clipPath>
          <g clipPath="url(#mirror-clip)">
            <rect x="336" y="66" width="158" height="308" fill="#f4f7fb" />
            <g transform="translate(415,372) scale(0.62)">
              <Woman pose="hip" x={0} y={0} />
            </g>
          </g>
        </g>
      </g>
      <Woman pose="hip" x={235} y={385} scale={1.05} />
      <g transform="translate(560,330)">
        <ellipse cx="0" cy="50" rx="30" ry="8" fill="#050505" opacity="0.1" />
        <path d="M-6,50 C-6,20 -26,10 -34,-6 C-12,-4 -2,12 0,28 C2,12 12,-4 34,-6 C26,10 6,20 6,50 Z" fill="#71A5E0" />
      </g>
    </svg>
  );
}

function ProjectsArt() {
  return (
    <svg viewBox="0 0 640 420" className="sk-svg" role="img" aria-label="Projects illustration">
      <Backdrop />
      <g className="sk-float-slow">
        <rect x="120" y="60" width="380" height="270" rx="14" fill="#ffffff" stroke="#0f172a" strokeOpacity="0.15" />
        <path d="M120,74 a14,14 0 0 1 14,-14 h352 a14,14 0 0 1 14,14 v16 h-380 z" fill="#0f172a" />
        <circle cx="140" cy="76" r="4" fill="#ef6f6c" />
        <circle cx="156" cy="76" r="4" fill="#ffd166" />
        <circle cx="172" cy="76" r="4" fill="#66DB7C" />
        <g stroke="#94a3b8" strokeWidth="2" className="sk-flow">
          <line x1="310" y1="205" x2="310" y2="140" />
          <line x1="310" y1="205" x2="200" y2="170" />
          <line x1="310" y1="205" x2="420" y2="170" />
          <line x1="310" y1="205" x2="220" y2="270" />
          <line x1="310" y1="205" x2="400" y2="270" />
        </g>
        <rect x="270" y="185" width="80" height="40" rx="10" fill="#71A5E0" />
        {[
          [275, 110], [160, 150], [380, 150], [170, 255], [370, 255]
        ].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="70" height="30" rx="8" fill="#dbe5f1" className="sk-dot" style={{animationDelay: `${i * 0.3}s`}} />
        ))}
      </g>
      <g transform="translate(560,385)">
        <Woman pose="hold" x={0} y={0} scale={0.95} />
        <g transform="translate(-26,-205) rotate(-12)">
          <rect width="56" height="38" rx="5" fill="#0f172a" />
          <rect x="5" y="5" width="46" height="28" rx="3" fill="#71A5E0" />
        </g>
      </g>
    </svg>
  );
}

const arts = {
  education: EducationArt,
  experience: ExperienceArt,
  projects: ProjectsArt
};

export default function SectionHero({art, title, subtitle, description}) {
  const Art = arts[art];
  return (
    <div className="section-hero">
      <Fade left duration={900}>
        <div className="section-hero-art">
          <Art />
        </div>
      </Fade>
      <Fade right duration={900}>
        <div className="section-hero-text">
          <h1>{title}</h1>
          {subtitle && <h2>{subtitle}</h2>}
          {description && <p>{description}</p>}
        </div>
      </Fade>
    </div>
  );
}
