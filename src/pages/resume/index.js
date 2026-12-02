import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { meta, skills, worktimeline } from "../../content_option";
import "./style.css";

export const Resume = () => {
  return (
    <HelmetProvider>
      <Container className="resume-page">
        <Helmet>
          <meta charSet="utf-8" />
          <title>Resume | {meta.title}</title>
          <meta name="description" content="Resume of Kailas Rathod, Mobile Application Developer." />
        </Helmet>

        <div className="resume-toolbar d-flex justify-content-end">
          <Button variant="outline-light" onClick={() => window.print()}>Print / Save as PDF</Button>
        </div>

        <header className="resume-heading">
          <h1>Kailas Rathod</h1>
          <p className="resume-role">Mobile Application Developer</p>
          <p className="resume-contact">
            <a href="mailto:kailas.rathod@yahoo.com">kailas.rathod@yahoo.com</a>
            <span> · India</span>
          </p>
          <p className="resume-links">
            <a href="https://linkedin.com/in/kailas-rathod" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <span> · </span>
            <a href="https://github.com/kailas-rathod" target="_blank" rel="noopener noreferrer">GitHub</a>
            <span> · </span>
            <a href="https://kailas-rathod.github.io/myportfolio/" target="_blank" rel="noopener noreferrer">Portfolio</a>
          </p>
        </header>

        <section className="resume-section">
          <h2>Professional Summary</h2>
          <p>
            Mobile Application Developer with 5+ years of professional experience since July 2021.
            Technical skills include React Native, React, JavaScript, TypeScript, Redux, HTML, CSS,
            and REST API integration. Focused on mobile and frontend application development and
            building user-focused digital experiences.
          </p>
        </section>

        <section className="resume-section">
          <h2>Professional Experience</h2>
          {worktimeline.map((role) => (
            <article className="resume-experience" key={role.where}>
              <h3>{role.where}</h3>
              <p className="resume-position">{role.jobtitle}</p>
              <p className="resume-date">{role.date}</p>
            </article>
          ))}
        </section>

        <section className="resume-section">
          <h2>Technical Skills</h2>
          <ul className="resume-skills">
            {skills.map((skill) => <li key={skill.name}>{skill.name}</li>)}
          </ul>
        </section>

        <section className="resume-section">
          <h2>Professional Focus</h2>
          <ul>
            <li>Mobile application development with React Native</li>
            <li>Frontend development with React</li>
            <li>JavaScript and TypeScript development</li>
            <li>Application state management with Redux</li>
            <li>REST API integration</li>
            <li>Web fundamentals: HTML5 and CSS3</li>
          </ul>
        </section>

        <section className="resume-section resume-note">
          <h2>Additional Information</h2>
          <p>For project details, professional updates, and contact information, visit the links above.</p>
        </section>
      </Container>
    </HelmetProvider>
  );
};
