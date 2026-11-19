import React from "react";
import "./HeroVisual.scss";
import photo from "../../assets/images/profile/me.jpg";
import python from "../../assets/images/tools/python.svg";
import snowflake from "../../assets/images/tools/snowflake.svg";
import dbt from "../../assets/images/tools/dbt.svg";
import metabase from "../../assets/images/tools/metabase.svg";
import rLogo from "../../assets/images/tools/r.svg";

const chips = [
  {label: "Python", img: python, cls: "chip-1"},
  {label: "SQL", icon: "fas fa-database", cls: "chip-2"},
  {label: "Snowflake", img: snowflake, cls: "chip-3"},
  {label: "R", img: rLogo, cls: "chip-4"},
  {label: "AI Agents", icon: "fas fa-brain", cls: "chip-5"},
  {label: "LLM & RAG", icon: "fas fa-robot", cls: "chip-6"},
  {label: "dbt", img: dbt, cls: "chip-7"},
  {label: "Metabase", img: metabase, cls: "chip-8"}
];

export default function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="false">
      <div className="hero-glow"></div>

      <svg className="hero-orbit" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="190" />
        <circle cx="200" cy="200" r="150" className="hero-orbit-inner" />
      </svg>

      <svg className="hero-chart" viewBox="0 0 400 120" preserveAspectRatio="none">
        <polyline
          className="hero-chart-line"
          points="0,95 40,80 80,88 120,60 160,70 200,40 240,52 280,28 320,36 360,14 400,22"
        />
        <polyline
          className="hero-chart-line hero-chart-line-2"
          points="0,105 40,98 80,100 120,84 160,90 200,70 240,76 280,58 320,62 360,44 400,48"
        />
      </svg>

      <div className="hero-frame">
        <img src={photo} alt="Wenlei Zheng" className="hero-photo" />
      </div>

      {chips.map(c => (
        <div className={`hero-chip ${c.cls}`} key={c.label}>
          {c.img ? <img src={c.img} alt="" className="hero-chip-img" /> : <i className={c.icon}></i>}
          <span>{c.label}</span>
        </div>
      ))}

      <div className="hero-badge">
        <span className="hero-dot"></span>
        Open to roles · Jan 2027
      </div>
    </div>
  );
}
