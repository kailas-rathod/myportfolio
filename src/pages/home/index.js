import React, { useEffect, useState } from "react";
import * as emailjs from "emailjs-com";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedinIn, FaEnvelope, FaMapMarkerAlt, FaBriefcase, FaArrowRight, FaExternalLinkAlt } from "react-icons/fa";
import { SiReact, SiJavascript, SiTypescript, SiRedux, SiHtml5, SiCss3 } from "react-icons/si";
import { achievements, dataportfolio, meta, skills, socialprofils, worktimeline, contactConfig } from "../../content_option";

const initialForm = { name: "", email: "", message: "", website: "" };

const portfolioPreviewUrl = `${process.env.PUBLIC_URL || ""}/portfolio?preview=1`;

const skillIcons = {
  "React Native": <SiReact />,
  React: <SiReact />,
  JavaScript: <SiJavascript />,
  TypeScript: <SiTypescript />,
  Redux: <SiRedux />,
  HTML5: <SiHtml5 />,
  CSS3: <SiCss3 />,
  "REST API Integration": <span className="home-cloud-icon" aria-hidden="true">☁</span>,
};

export const Home = () => {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ loading: false, message: "", type: "" });
  const [appPreviewOpen, setAppPreviewOpen] = useState(false);

  useEffect(() => {
    if (!appPreviewOpen) return undefined;
    const closeOnEscape = (event) => { if (event.key === "Escape") setAppPreviewOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [appPreviewOpen]);

  const updateForm = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submitForm = async (event) => {
    event.preventDefault();
    if (status.loading || form.website) return;
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !email || !message) {
      setStatus({ loading: false, type: "error", message: "Please complete all fields before sending." });
      return;
    }
    const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
    const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:${contactConfig.YOUR_EMAIL}?subject=${subject}&body=${body}`;
      setStatus({ loading: false, type: "info", message: "Your email app should open with your message ready to send. You can also email me directly." });
      return;
    }
    setStatus({ loading: true, type: "", message: "" });
    try {
      await emailjs.send(serviceId, templateId, {
        from_name: name, reply_to: email, user_email: email,
        to_name: contactConfig.YOUR_EMAIL, message,
      }, publicKey);
      setForm(initialForm);
      setStatus({ loading: false, type: "success", message: "Thanks for your message. I’ll get back to you soon." });
    } catch (error) {
      setStatus({ loading: false, type: "error", message: "Your message could not be sent. Please try again or email me directly." });
    }
  };

  return (
    <HelmetProvider>
      <main className="prototype-home">
        <Helmet>
          <title>{meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <section className="ph-hero">
          <div className="ph-wrap ph-hero-inner">
            <div className="ph-hero-copy">
              <span className="ph-pill">⌘ &nbsp; Mobile Application Developer</span>
              <h1>Hi, I'm<br />Kailas <span>Rathod</span></h1>
              <h2>Mobile Application Developer | 5+ Years of Experience</h2>
              <p>Passionate about building scalable and user-friendly mobile applications with modern technologies.</p>
              <div className="ph-actions">
                <button className="ph-button ph-primary ph-view-app" type="button" onClick={() => setAppPreviewOpen(true)}>View in App <FaArrowRight /></button>
                <Link className="ph-button ph-outline" to="/contact"><FaEnvelope /> Contact Me</Link>
              </div>
              <div className="ph-socials">
                <a href={socialprofils.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
                <a href={socialprofils.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
                <a href={`mailto:${contactConfig.YOUR_EMAIL}`} aria-label="Email"><FaEnvelope /></a>
              </div>
            </div>
            <div className="ph-portrait-wrap">
              <div className="ph-portrait-glow" />
              <div className="ph-device-hint">LIVE PORTFOLIO PREVIEW</div>
              <div className="ph-iphone" role="button" tabIndex={0} aria-label="Open interactive portfolio app preview" onClick={() => setAppPreviewOpen(true)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setAppPreviewOpen(true); } }}>
                <div className="ph-iphone-frame"><div className="ph-iphone-island" /><div className="ph-iphone-screen"><iframe src={portfolioPreviewUrl} title="Live portfolio preview inside iPhone mockup" tabIndex={-1} loading="lazy" /></div></div>
              </div>
            </div>
          </div>
        </section>

        <section className="ph-achievements" aria-label="Career highlights"><div className="ph-wrap ph-achievement-grid">{achievements.map((item) => <article className="ph-achievement" key={item.label}><strong>{item.value}</strong><span>{item.label}</span></article>)}</div></section>

        <section className="ph-section ph-experience">
          <div className="ph-wrap">
            <div className="ph-eyebrow">MY EXPERIENCE</div>
            <h2 className="ph-title">Professional Experience</h2>
            <p className="ph-intro">Currently working at Shapoorji Pallonji Finance, contributing to innovative mobile solutions and delivering value through technology.</p>
            {worktimeline.map((role) => (
              <div className="ph-job" key={role.where}>
                <div className="ph-job-icon"><FaBriefcase /></div>
                <div className="ph-job-main">
                  <h3>{role.where}</h3><p>{role.jobtitle}</p><strong>{role.date}</strong>
                </div>

              </div>
            ))}
          </div>
        </section>

        <section className="ph-section">
          <div className="ph-wrap">
            <div className="ph-eyebrow">TECHNICAL SKILLS</div>
            <h2 className="ph-title">My Skills</h2>
            <div className="ph-skills">
              {skills.map((skill) => <div className="ph-skill" key={skill.name}><b>{skillIcons[skill.name] || "◇"}</b><span>{skill.name === "REST API Integration" ? "REST APIs" : skill.name}</span></div>)}
            </div>
          </div>
        </section>

        <section className="ph-section">
          <div className="ph-wrap">
            <div className="ph-project-heading"><div><div className="ph-eyebrow">FEATURED PROJECTS</div><h2 className="ph-title">My Projects</h2></div><Link to="/portfolio">View All Projects <FaArrowRight /></Link></div>
            <div className="ph-projects">
              {dataportfolio.map((item) => (
                <article className="ph-project" key={item.title}>
                  <div className={"ph-project-image ph-project-art project-visual--" + item.visual} aria-label={item.visualLabel}><span>{item.symbol}</span><small>{item.visualLabel}</small></div>
                  <div className="ph-project-body">
                    <a className="ph-project-open" href={item.link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${item.title}`}><FaExternalLinkAlt /></a>
                    <h3>{item.title}</h3><p>{item.description}</p>
                    <div className="ph-tags">{item.tags.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ph-contact-section" id="home-contact">
          <div className="ph-wrap ph-contact">
            <div className="ph-contact-copy">
              <div className="ph-eyebrow">GET IN TOUCH</div>
              <h2 className="ph-title">Let's Work Together</h2>
              <p>Have a project in mind or want to discuss opportunities? Feel free to reach out!</p>
              <a href={`mailto:${contactConfig.YOUR_EMAIL}`}><FaEnvelope /> {contactConfig.YOUR_EMAIL}</a>
              <span><FaMapMarkerAlt /> India</span>
              <a href={socialprofils.linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedinIn /> linkedin.com/in/kailas-rathod</a>
            </div>
            <form className="ph-form" onSubmit={submitForm}>
              <div className="ph-form-fields">
                <input name="name" placeholder="Your Name *" aria-label="Your name" autoComplete="name" maxLength={100} required value={form.name} onChange={updateForm} />
                <input name="email" type="email" placeholder="Your Email *" aria-label="Your email" autoComplete="email" maxLength={254} required value={form.email} onChange={updateForm} />
              </div>
              <textarea name="message" placeholder="Message *" aria-label="Your message" rows="3" maxLength={5000} required value={form.message} onChange={updateForm} />
              <div className="ph-honeypot" aria-hidden="true"><label htmlFor="home-website">Leave this field empty</label><input id="home-website" name="website" tabIndex="-1" autoComplete="off" value={form.website} onChange={updateForm} /></div>
              <button type="submit" disabled={status.loading}>{status.loading ? "Sending…" : "Send Message"} <FaArrowRight /></button>
              {status.message && <p className={`ph-form-status ${status.type}`} role="status">{status.message}</p>}
            </form>
          </div>
        </section>
        {appPreviewOpen && (
          <div className="ph-app-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setAppPreviewOpen(false); }}>
            <section className="ph-app-modal" role="dialog" aria-modal="true" aria-labelledby="ph-app-modal-title">
              <header className="ph-app-modal-header"><div><span>INTERACTIVE EXPERIENCE</span><h2 id="ph-app-modal-title">Kailas Rathod — Portfolio App</h2></div><button type="button" className="ph-app-modal-close" onClick={() => setAppPreviewOpen(false)} aria-label="Close app preview">×</button></header>
              <div className="ph-app-modal-content"><iframe src={portfolioPreviewUrl} title="Interactive portfolio app preview" /></div>
            </section>
          </div>
        )}
      </main>
    </HelmetProvider>
  );
};
