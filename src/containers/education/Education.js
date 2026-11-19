import React from "react";
import "./Education.scss";
import EducationCard from "../../components/educationCard/EducationCard";
import SectionHero from "../../components/sectionHero/SectionHero";
import {educationInfo} from "../../portfolio";

export default function Education() {
  if (educationInfo.display) {
    return (
      <div className="education-section" id="education">
        <SectionHero
          art="education"
          title="Education"
          subtitle="Degrees and coursework"
          description="An MSc in Data Science & AI for Business from École Polytechnique and HEC Paris, built on a BSc in Applied Mathematics."
        />
        <div className="education-card-container">
          {educationInfo.schools.map((school, index) => (
            <EducationCard key={index} school={school} />
          ))}
        </div>
      </div>
    );
  }
  return null;
}
