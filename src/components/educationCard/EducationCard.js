import React, {useContext} from "react";
import {Fade} from "react-reveal";
import "./EducationCard.scss";
import StyleContext from "../../contexts/StyleContext";
import {renderRich} from "../../utils";

export default function EducationCard({school}) {
  const {isDark} = useContext(StyleContext);
  const logos = Array.isArray(school.logo)
    ? school.logo
    : school.logo
    ? [school.logo]
    : [];

  return (
    <Fade bottom duration={800} distance="20px">
      <div className={isDark ? "edu-row edu-row-dark" : "edu-row"}>
        <div className="edu-logos">
          {logos.map((src, i) => (
            <div className="edu-logo-circle" key={i}>
              <img src={src} alt={school.schoolName} />
            </div>
          ))}
        </div>
        <div className="edu-card">
          <div className="edu-head">
            <div className="edu-head-main">
              <h3 className="edu-school">{school.schoolName}</h3>
              <p className="edu-degree">{school.subHeader}</p>
            </div>
            <span className="edu-duration">{school.duration}</span>
          </div>
          <div className="edu-body">
            {school.badges && (
              <div className="edu-badges">
                {school.badges.map((b, i) => (
                  <span className="edu-badge" key={i}>
                    {b}
                  </span>
                ))}
              </div>
            )}
            {school.descBullets && (
              <ul className="edu-bullets">
                {school.descBullets.map((item, i) => (
                  <li key={i}>{renderRich(item)}</li>
                ))}
              </ul>
            )}
            {school.links && (
              <div className="edu-links">
                {school.links.map((l, i) => (
                  <a
                    key={i}
                    className="edu-link"
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {l.name}
                    <i className="fas fa-external-link-alt"></i>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Fade>
  );
}
