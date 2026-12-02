import React, { useState } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { achievements, dataportfolio, meta, skills, worktimeline } from "../../content_option";

export const Portfolio = () => {
  const [previewTab, setPreviewTab] = useState("overview");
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
          <div className="mb-5 po_items_ho">
            {dataportfolio.map((data) => (
              <article key={data.title} className="po_item">
                <div className={`project-visual project-visual--${data.visual}`} aria-hidden="true">
                  <span className="project-visual-mark">{data.symbol}</span>
                  <span className="project-visual-label">{data.visualLabel}</span>
                  <span className="project-visual-orbit" />
                </div>
                <div className="content">
                  <p className="project-kind">{data.kind}</p>
                  <h3>{data.title}</h3>
                  <p>{data.description}</p>
                  <ul className="project-tags" aria-label={`Technologies and focus areas for ${data.title}`}>
                    {data.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  <a href={data.link} target="_blank" rel="noopener noreferrer">
                    {data.linkLabel} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>


        <section className="portfolio-resume-section portfolio-app-showcase">
          <p className="portfolio-eyebrow">MOBILE APPLICATION EXPERIENCE</p>
          <h2>Explore a Mobile App Preview</h2>
          <p className="portfolio-app-intro">An interactive concept preview inspired by the publicly linked React Native resume-builder codebase. This is a browser-based showcase, not a live build of the native application.</p>
          <div className="portfolio-app-layout">
            <div className="portfolio-phone" aria-label="Interactive mobile app concept preview">
              <div className="portfolio-phone-camera"><span /></div>
              <div className="portfolio-phone-screen">
                <div className="portfolio-app-status"><span>9:41</span><span>● ● ●</span></div>
                <div className="portfolio-app-top"><span>RESUME STUDIO</span><b>KR</b></div>
                <div className="portfolio-app-welcome"><small>WELCOME BACK</small><h3>Build your next<br/><em>opportunity.</em></h3><p>Keep your professional story ready to share.</p></div>
                <div className="portfolio-app-progress"><div><span>PROFILE COMPLETION</span><strong>75%</strong></div><i><b /></i></div>
                <div className="portfolio-app-preview-card"><div className="portfolio-app-avatar">KR</div><div><strong>Kailas Rathod</strong><span>Mobile Application Developer</span></div><b>↗</b></div>
                <div className="portfolio-app-section-title">YOUR RESUME</div>
                <div className="portfolio-app-resume"><span>▤</span><div><strong>Professional Resume</strong><small>Experience · Skills · Education</small></div><b>›</b></div>
                <div className="portfolio-app-tabs">
                  <button type="button" className={previewTab==="overview"?"active":""} onClick={()=>setPreviewTab("overview")}>⌂<small>Home</small></button>
                  <button type="button" className={previewTab==="resume"?"active":""} onClick={()=>setPreviewTab("resume")}>▤<small>Resume</small></button>
                  <button type="button" className={previewTab==="profile"?"active":""} onClick={()=>setPreviewTab("profile")}>◉<small>Profile</small></button>
                </div>
              </div>
            </div>
            <div className="portfolio-app-details">
              <span className="portfolio-app-chip">REACT NATIVE · PERSONAL PROJECT</span>
              <h3>{previewTab==="overview"?"A focused mobile resume-builder experience":previewTab==="resume"?"Organise your professional story":"Keep profile details together"}</h3>
              <p>{previewTab==="overview"?"Explore a sample mobile interface with a resume overview, profile summary and quick navigation.":previewTab==="resume"?"The linked codebase includes resume data models for experience, education and certifications, with template-based views.":"The linked codebase includes profile-photo selection and structured resume information."}</p>
              <div className="portfolio-app-features"><span>✓ Resume information</span><span>✓ Experience & education</span><span>✓ Certifications & templates</span><span>✓ Profile-photo selection</span></div>
              <a className="portfolio-app-source" href="https://github.com/kailas-rathod/portfolio" target="_blank" rel="noopener noreferrer">Explore React Native source <span>↗</span></a>
              <p className="portfolio-app-note">Use the Home, Resume and Profile tabs in the phone preview to explore this illustrative interface.</p>
            </div>
          </div>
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
