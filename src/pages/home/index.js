import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Link } from "react-router-dom";
import { introdata, meta, skills, socialprofils } from "../../content_option";

const focusAreas = [
  {
    number: "01",
    title: "Mobile experiences",
    description: "Building polished, responsive application flows with React Native and reusable components.",
  },
  {
    number: "02",
    title: "Frontend engineering",
    description: "Turning product requirements into clear, accessible interfaces with React and modern JavaScript.",
  },
  {
    number: "03",
    title: "Connected products",
    description: "Integrating APIs and application state to create dependable end-to-end user experiences.",
  },
];

export const Home = () => {
  return (
    <HelmetProvider>
      <main className="professional-home">
        <Helmet>
          <meta charSet="utf-8" />
          <title>{meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <section className="pro-hero">
          <div className="pro-hero-copy">
            <p className="pro-eyebrow"><span className="pro-status-dot" /> MOBILE APPLICATION DEVELOPER</p>
            <h1>Building useful digital products with <span>thoughtful engineering.</span></h1>
            <p className="pro-lead">
              I’m {introdata.title}. I create user-focused mobile and web experiences with React Native,
              React, JavaScript, and TypeScript—bringing together clean interfaces, reliable integrations,
              and maintainable code.
            </p>
            <div className="pro-actions">
              <Link to="/portfolio" className="pro-button pro-button-primary">Explore my work <span aria-hidden="true">↗</span></Link>
              <Link to="/contact" className="pro-button pro-button-secondary">Let’s talk</Link>
            </div>
            <div className="pro-social-links">
              <a href={socialprofils.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              <a href={socialprofils.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            </div>
          </div>

          <div className="pro-hero-visual" aria-label="Developer profile card">
            <div className="pro-orbit pro-orbit-one" />
            <div className="pro-orbit pro-orbit-two" />
            <div className="pro-code-card">
              <div className="pro-code-top"><span /><span /><span /><small>developer.ts</small></div>
              <div className="pro-code-content">
                <p><span className="pro-code-muted">const</span> developer = {"{"}</p>
                <p className="pro-code-indent"><span className="pro-code-key">name</span>: <span className="pro-code-string">"Kailas Rathod"</span>,</p>
                <p className="pro-code-indent"><span className="pro-code-key">focus</span>: <span className="pro-code-string">"Mobile & Web"</span>,</p>
                <p className="pro-code-indent"><span className="pro-code-key">stack</span>: [</p>
                <p className="pro-code-indent pro-code-indent-two"><span className="pro-code-string">"React Native"</span>,</p>
                <p className="pro-code-indent pro-code-indent-two"><span className="pro-code-string">"React"</span>,</p>
                <p className="pro-code-indent pro-code-indent-two"><span className="pro-code-string">"TypeScript"</span></p>
                <p className="pro-code-indent">],</p>
                <p className="pro-code-indent"><span className="pro-code-key">mindset</span>: <span className="pro-code-string">"Build with purpose"</span></p>
                <p>{"};"}</p>
              </div>
              <div className="pro-code-footer"><span className="pro-status-dot" /> Available for meaningful opportunities</div>
            </div>
            <div className="pro-floating-tag">5+ years in software development</div>
          </div>
        </section>

        <section className="pro-proof-row" aria-label="Professional overview">
          <div><strong>5+ years</strong><span>Development experience</span></div>
          <div><strong>Mobile first</strong><span>React Native applications</span></div>
          <div><strong>End to end</strong><span>UI, state & API integration</span></div>
        </section>

        <section className="pro-section">
          <div className="pro-section-heading">
            <p className="pro-eyebrow">WHAT I DO</p>
            <h2>Engineering that starts with the user.</h2>
            <p>I focus on the details that make software feel intuitive, dependable, and ready to grow.</p>
          </div>
          <div className="pro-focus-grid">
            {focusAreas.map((item) => (
              <article className="pro-focus-card" key={item.number}>
                <span className="pro-card-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="pro-card-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="pro-stack-section">
          <div>
            <p className="pro-eyebrow">TECHNICAL TOOLKIT</p>
            <h2>Tools I use to bring ideas to life.</h2>
            <p className="pro-stack-copy">A practical toolkit for building and shipping modern application experiences.</p>
          </div>
          <div className="pro-skill-list">
            {skills.map((skill) => <span className="pro-skill-chip" key={skill.name}>{skill.name}</span>)}
          </div>
          <Link to="/about" className="pro-text-link">More about my approach <span aria-hidden="true">→</span></Link>
        </section>

        <section className="pro-cta">
          <div>
            <p className="pro-eyebrow">HAVE A PROJECT IN MIND?</p>
            <h2>Let’s build something meaningful.</h2>
            <p>I’d be glad to hear about your team, product, or next engineering challenge.</p>
          </div>
          <Link to="/contact" className="pro-button pro-button-primary">Get in touch <span aria-hidden="true">↗</span></Link>
        </section>
      </main>
    </HelmetProvider>
  );
};
