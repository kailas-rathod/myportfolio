import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { achievements, dataportfolio, meta, skills, worktimeline } from "../../content_option";

export const Portfolio = () => {
  return (
    <HelmetProvider>
      <Container className="About-header professional-portfolio">
        <Helmet>
          <meta charSet="utf-8" />
          <title>Portfolio | {meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <p className="portfolio-eyebrow">PROFILE & SELECTED WORK</p>
            <h1 className="display-4 mb-4">Kailas Rathod</h1>
            <p className="portfolio-role">Mobile Application Developer</p>
            <p className="portfolio-intro">
              Mobile Application Developer with 5+ years of professional experience since July 2021.
              I have built 30+ applications that are live and worked on 17+ projects.
              Technical focus includes React Native, React, JavaScript, TypeScript, Redux, and REST API integration.
            </p>
            <div className="portfolio-contact-links">
              <a href="mailto:kailas.rathod@yahoo.com">kailas.rathod@yahoo.com</a>
              <a href="https://linkedin.com/in/kailas-rathod" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://github.com/kailas-rathod" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
            <button type="button" className="portfolio-print-button" onClick={() => window.print()}>
              Print / Save as PDF
            </button>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>

        <section className="portfolio-achievements" aria-label="Career highlights">
          {achievements.map((item) => (
            <article className="portfolio-achievement" key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </article>
          ))}
        </section>

        <section className="portfolio-resume-section">
          <h2>Professional Summary</h2>
          <p>
            Mobile Application Developer at Shapoorji Pallonji Finance Private Limited,
            with professional experience beginning in July 2021. Built 30+ applications
            that are live and worked on 17+ projects, with a focus on mobile and frontend
            application development and user-focused digital experiences.
          </p>
        </section>

        <section className="portfolio-resume-section">
          <h2>Professional Experience</h2>
          {worktimeline.map((role) => (
            <article className="portfolio-experience" key={role.where}>
              <h3>{role.jobtitle}</h3>
              <p className="portfolio-company">{role.where}</p>
              <p className="portfolio-date">{role.date}</p>
            </article>
          ))}
        </section>

        <section className="portfolio-resume-section">
          <h2>Technical Skills</h2>
          <ul className="portfolio-skills">
            {skills.map((skill) => <li key={skill.name}>{skill.name}</li>)}
          </ul>
        </section>

        <section className="portfolio-resume-section">
          <h2>Areas of Focus</h2>
          <ul className="portfolio-focus-list">
            <li>Mobile application development with React Native</li>
            <li>Frontend development with React</li>
            <li>JavaScript and TypeScript development</li>
            <li>Application state management with Redux</li>
            <li>REST API integration</li>
            <li>Web fundamentals: HTML5 and CSS3</li>
          </ul>
        </section>

        <section className="portfolio-resume-section portfolio-work-section">
          <p className="portfolio-eyebrow">PROJECTS & CASE STUDIES</p>
          <h2>Selected Work</h2>
          {dataportfolio.length > 0 ? (
            <div className="mb-5 po_items_ho">
              {dataportfolio.map((data, i) => (
                <article key={data.link && data.link !== "#" ? data.link : i} className="po_item">
                  {data.img ? <img src={data.img} alt={data.title || data.description || `Project ${i + 1}`} loading="lazy" /> : null}
                  <div className="content">
                    {data.title ? <h3>{data.title}</h3> : null}
                    <p>{data.description}</p>
                    {data.link && data.link !== "#" ? (
                      <a href={data.link} target="_blank" rel="noopener noreferrer">View project ↗</a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <>
              <p className="portfolio-intro">
                I’m keeping this section accurate rather than listing sample or unverified work.
                Explore my public GitHub profile for repositories and code that are available to review.
              </p>
              <a className="portfolio-action-link" href="https://github.com/kailas-rathod" target="_blank" rel="noopener noreferrer">
                Explore GitHub repositories <span aria-hidden="true">↗</span>
              </a>
            </>
          )}
        </section>

        <section className="portfolio-resume-section portfolio-next-step">
          <h2>Let’s Connect</h2>
          <p>For professional opportunities or collaboration, get in touch.</p>
          <Link to="/contact" className="portfolio-action-link">Contact me <span aria-hidden="true">↗</span></Link>
        </section>
      </Container>
    </HelmetProvider>
  );
};
