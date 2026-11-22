import React, {useContext} from "react";
import "./StartupProjects.scss";
import {bigProjects} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";
import {renderRich} from "../../utils";
import SectionHero from "../../components/sectionHero/SectionHero";
import toolIcons from "../../toolIcons";

export default function StartupProject() {
  function openUrlInNewTab(url) {
    if (!url) {
      return;
    }
    var win = window.open(url, "_blank");
    win.focus();
  }

  const {isDark} = useContext(StyleContext);
  if (!bigProjects.display) {
    return null;
  }
  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main" id="projects">
        <div>
          <SectionHero
            art="projects"
            title={bigProjects.title}
            subtitle="Forecasting, data engineering and AI"
            description="From marketing mix models and price forecasting to streaming pipelines, lakehouse analytics and AI question-answering systems."
          />

          <div className="projects-container">
            {bigProjects.projects.map((project, i) => {
              const prev = i > 0 ? bigProjects.projects[i - 1] : null;
              const showGroup =
                project.group && (!prev || prev.group !== project.group);
              return (
                <React.Fragment key={i}>
                  {showGroup && (
                    <h2 className="project-group-title">{project.group}</h2>
                  )}
                  <div
                    className={
                      isDark
                        ? "dark-mode project-card project-card-dark"
                        : "project-card project-card-light"
                    }
                  >
                    {project.image ? (
                      <div className="project-image">
                        <img
                          src={project.image}
                          alt={project.projectName}
                          className="card-image"
                        ></img>
                      </div>
                    ) : project.logo || project.logoText ? (
                      <div className="project-logo-banner">
                        <div
                          className={
                            project.logoOnDark
                              ? "project-logo-tile project-logo-tile-dark"
                              : "project-logo-tile"
                          }
                        >
                          {project.logo ? (
                            <img src={project.logo} alt={project.projectName} />
                          ) : (
                            <span className="project-logo-text">
                              {project.logoText}
                            </span>
                          )}
                        </div>
                        {project.role && (
                          <span className="project-role">{project.role}</span>
                        )}
                      </div>
                    ) : null}
                    <div className="project-detail">
                      <h5
                        className={
                          isDark ? "dark-mode card-title" : "card-title"
                        }
                      >
                        {project.projectName}
                      </h5>
                      <p
                        className={
                          isDark ? "dark-mode card-subtitle" : "card-subtitle"
                        }
                      >
                        {renderRich(project.projectDesc)}
                      </p>
                      {project.tools && (
                        <div className="project-tools">
                          {project.tools.map(t =>
                            toolIcons[t] ? (
                              <img
                                key={t}
                                src={toolIcons[t].src}
                                alt={toolIcons[t].label}
                                title={toolIcons[t].label}
                              />
                            ) : null
                          )}
                        </div>
                      )}
                      {project.footerLink ? (
                        <div className="project-card-footer">
                          {project.footerLink.map((link, j) => {
                            return (
                              <span
                                key={j}
                                className={
                                  isDark
                                    ? "dark-mode project-tag"
                                    : "project-tag"
                                }
                                onClick={() => openUrlInNewTab(link.url)}
                              >
                                {link.name}
                              </span>
                            );
                          })}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>

          {bigProjects.moreProjects && bigProjects.moreProjects.length > 0 && (
            <div className="more-projects">
              <h2 className="more-projects-title">{bigProjects.moreTitle}</h2>
              <div className="more-projects-grid">
                {bigProjects.moreProjects.map((p, i) => (
                  <a
                    key={i}
                    className={
                      isDark ? "more-card more-card-dark" : "more-card"
                    }
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <h3 className="more-card-name">{p.name}</h3>
                    <p className="more-card-desc">{renderRich(p.desc)}</p>
                    <div className="more-card-tags">
                      {p.tags.map((t, j) =>
                        toolIcons[t] ? (
                          <span key={j} className="tag-with-icon">
                            <img src={toolIcons[t].src} alt="" />
                            {toolIcons[t].label}
                          </span>
                        ) : (
                          <span key={j}>{t}</span>
                        )
                      )}
                    </div>
                    <span className="more-card-link">
                      <i className="fab fa-github"></i> View on GitHub
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Fade>
  );
}
