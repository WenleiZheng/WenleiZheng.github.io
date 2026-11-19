import React, {useContext} from "react";
import "./Skills.scss";
import {skillsSection} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";
import {renderRich} from "../../utils";
import SkillIllustration from "../../components/skillIllustrations/SkillIllustrations";

export default function Skills() {
  const {isDark} = useContext(StyleContext);
  if (!skillsSection.display) {
    return null;
  }
  return (
    <div className={isDark ? "dark-mode main" : "main"} id="skills">
      <h1 className={isDark ? "dark-mode skills-heading" : "skills-heading"}>
        {skillsSection.title}
      </h1>
      <div className="skills-rows">
        {skillsSection.categories.map((cat, i) => (
          <div
            className={i % 2 === 1 ? "skill-row skill-row-reverse" : "skill-row"}
            key={i}
          >
            <Fade left={i % 2 === 0} right={i % 2 === 1} duration={1000}>
              <div className="skill-art">
                <SkillIllustration index={i} />
              </div>
            </Fade>
            <Fade right={i % 2 === 0} left={i % 2 === 1} duration={1000}>
              <div className="skill-text">
                <h2
                  className={
                    isDark ? "skill-card-title skill-title-dark" : "skill-card-title"
                  }
                >
                  {cat.title}
                </h2>
                <ul className="skill-icons">
                  {cat.icons.map((ic, j) => (
                    <li key={j}>
                      {ic.img ? (
                        <img src={ic.img} alt="" className="skill-icon-img" />
                      ) : (
                        <i className={ic.cls}></i>
                      )}
                      <span>{ic.name}</span>
                    </li>
                  ))}
                </ul>
                <ul className="skill-points">
                  {cat.points.map((p, j) => (
                    <li key={j}>{renderRich(p)}</li>
                  ))}
                </ul>
              </div>
            </Fade>
          </div>
        ))}
      </div>
    </div>
  );
}
