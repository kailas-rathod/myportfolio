import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Link } from "react-router-dom";
import { achievements, introdata, meta, skills, socialprofils, worktimeline } from "../../content_option";

export const Home = () => (
  <HelmetProvider>
    <main className="reference-home">
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
      </Helmet>

      <section className="reference-hero">
        <div className="reference-hero-copy">
          <span className="reference-pill">⌘ &nbsp; Mobile Application Developer</span>
          <h1>Hi, I’m<br />Kailas <span>Rathod</span></h1>
          <h2>Mobile Application Developer | 5+ Years of Experience</h2>
          <p>Passionate about building scalable and user-friendly mobile applications with modern technologies.</p>
          <div className="reference-actions">
            <Link className="reference-btn primary" to="/portfolio">View My Work <span>→</span></Link>
            <Link className="reference-btn secondary" to="/contact">✉ &nbsp; Contact Me</Link>
          </div>
          <div className="reference-socials">
            <a href={socialprofils.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">GH</a>
            <a href={socialprofils.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
            <a href="mailto:kailas.rathod@yahoo.com" aria-label="Email">✉</a>
          </div>
        </div>
        <div className="reference-visual" aria-label="Developer technology profile illustration">
          <div className="reference-glow" />
          <div className="reference-code-window">
            <div className="reference-code-bar"><i /><i /><i /><span>developer.ts</span></div>
            <code><b>const</b> developer = {"{"}<br />
              &nbsp;&nbsp;name: <em>"Kailas Rathod"</em>,<br />
              &nbsp;&nbsp;role: <em>"Mobile Developer"</em>,<br />
              &nbsp;&nbsp;stack: [<br />
              &nbsp;&nbsp;&nbsp;&nbsp;<em>"React Native"</em>,<br />
              &nbsp;&nbsp;&nbsp;&nbsp;<em>"React"</em>,<br />
              &nbsp;&nbsp;&nbsp;&nbsp;<em>"TypeScript"</em><br />
              &nbsp;&nbsp;]<br />
              {"};"}
            </code>
            <div className="reference-code-footer"><span /> Building user-focused applications</div>
          </div>
          <span className="reference-float">30+ live applications</span>
        </div>
      </section>

      <section className="reference-achievements" aria-label="Career highlights">
        {achievements.map((item) => (
          <article className="reference-achievement" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </article>
        ))}
      </section>

      <section className="reference-section reference-experience">
        <div className="reference-label">MY EXPERIENCE</div>
        <h2>Professional Experience</h2>
        <p className="reference-muted">Currently working at Shapoorji Pallonji Finance, contributing to mobile application development.</p>
        {worktimeline.map((role) => (
          <div className="reference-job" key={role.where}>
            <div className="reference-job-icon">▣</div>
            <div className="reference-job-main">
              <h3>{role.where}</h3><p>{role.jobtitle}</p><strong>{role.date}</strong>
            </div>
            <ul>
              <li>Develop and maintain mobile applications</li>
              <li>Collaborate with cross-functional teams</li>
              <li>Focus on application quality and user experience</li>
            </ul>
          </div>
        ))}
      </section>

      <section className="reference-section">
        <div className="reference-label">TECHNICAL SKILLS</div>
        <h2>My Skills</h2>
        <div className="reference-skills">{skills.map((skill) => <div className="reference-skill" key={skill.name}><b>{skill.name === "React Native" || skill.name === "React" ? "⚛" : skill.name === "JavaScript" ? "JS" : skill.name === "TypeScript" ? "TS" : skill.name === "Redux" ? "◉" : skill.name === "REST API Integration" ? "☁" : "◇"}</b><span>{skill.name}</span></div>)}</div>
      </section>

      <section className="reference-section">
        <div className="reference-section-row"><div><div className="reference-label">FEATURED PROJECTS</div><h2>My Projects</h2></div><Link to="/portfolio" className="reference-view-all">View Portfolio →</Link></div>
        <div className="reference-projects">
          <article><div className="reference-project-art">{"</>"}</div><div className="reference-project-copy"><h3>Public GitHub Repositories</h3><p>Explore available source code and development work.</p><span>React · JavaScript · TypeScript</span><a href={socialprofils.github} target="_blank" rel="noopener noreferrer">Explore repositories ↗</a></div></article>
          <article><div className="reference-project-art">▣</div><div className="reference-project-copy"><h3>Mobile Application Experience</h3><p>Professional experience in mobile application development. Public case studies can be added when approved for sharing.</p><span>React Native · REST APIs</span><Link to="/about">View experience ↗</Link></div></article>
          <article><div className="reference-project-art">⌘</div><div className="reference-project-copy"><h3>Frontend Development</h3><p>Explore public repositories for available frontend code samples.</p><span>React · CSS · TypeScript</span><a href={socialprofils.github} target="_blank" rel="noopener noreferrer">View GitHub ↗</a></div></article>
        </div>
      </section>

      <section className="reference-contact">
        <div><div className="reference-label">GET IN TOUCH</div><h2>Let’s Work Together</h2><p>Have a project in mind or want to discuss opportunities? Feel free to reach out.</p><a href="mailto:kailas.rathod@yahoo.com">✉ &nbsp; kailas.rathod@yahoo.com</a><a href="https://linkedin.com/in/kailas-rathod" target="_blank" rel="noopener noreferrer">in &nbsp; linkedin.com/in/kailas-rathod</a></div>
        <div className="reference-contact-card"><h3>Ready to connect?</h3><p>Use the contact page to send a message. The existing contact form and its delivery fallback remain available.</p><Link className="reference-btn primary" to="/contact">Open Contact Form →</Link></div>
      </section>
    </main>
  </HelmetProvider>
);
