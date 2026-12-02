import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { dataabout, meta, worktimeline, skills, services } from "../../content_option";

export const About = () => {
  return (
    <HelmetProvider>
      <Container className="About-header about-reference">
        <Helmet>
          <meta charSet="utf-8" />
          <title>About | {meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <p className="about-eyebrow">PROFILE</p>
            <h1 className="display-4 mb-4">About me</h1>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        <Row className="about-intro-row">
          <Col lg="5"><h2 className="about-section-lead">{dataabout.title}</h2></Col>
          <Col lg="7" className="d-flex align-items-center"><p className="about-body-copy">{dataabout.aboutme}</p></Col>
        </Row>

        {worktimeline.length > 0 && (
          <section className="about-section" aria-labelledby="experience-heading">
            <div className="about-section-heading">
              <p className="about-eyebrow">CAREER JOURNEY</p>
              <h2 id="experience-heading">Professional experience</h2>
            </div>
            <ol className="experience-timeline">
              {worktimeline.map((role) => (
                <li className="experience-timeline-item" key={role.where + role.date}>
                  <span className="experience-timeline-marker" aria-hidden="true" />
                  <article className="experience-card">
                    <p className="experience-date">{role.date}</p>
                    <h3>{role.jobtitle}</h3>
                    <p className="experience-company">{role.where}</p>
                    <span className="experience-current"><span aria-hidden="true" /> Professional experience</span>
                  </article>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="about-section" aria-labelledby="skills-heading">
          <div className="about-section-heading">
            <p className="about-eyebrow">TECH STACK</p>
            <h2 id="skills-heading">Technical skills</h2>
            <p>Tools and technologies used across mobile and frontend development.</p>
          </div>
          <div className="about-skill-grid">
            {skills.map((skill, index) => (
              <article className="about-skill-card" key={skill.name}>
                <span className="about-skill-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{skill.name}</h3>
                <span className="about-skill-indicator" aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section className="about-section about-focus-section" aria-labelledby="focus-heading">
          <div className="about-section-heading">
            <p className="about-eyebrow">CAPABILITIES</p>
            <h2 id="focus-heading">What I work on</h2>
          </div>
          <div className="about-focus-grid">
            {services.map((service) => (
              <article className="about-focus-card" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>
      </Container>
    </HelmetProvider>
  );
};
