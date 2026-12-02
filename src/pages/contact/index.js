import React, { useState } from "react";
import * as emailjs from "emailjs-com";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { meta, contactConfig, socialprofils } from "../../content_option";
import { Container, Row, Col, Alert } from "react-bootstrap";

const initialForm = { email: "", name: "", message: "", website: "" };

export const ContactUs = () => {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState({ loading: false, show: false, message: "", variant: "success" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status.loading || formData.website) return;

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setStatus({ loading: false, show: true, variant: "danger", message: "Please complete all fields before sending." });
      return;
    }

    const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
    const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

    // Keep the existing EmailJS integration and its email-app fallback.
    if (!serviceId || !templateId || !publicKey) {
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:${contactConfig.YOUR_EMAIL}?subject=${subject}&body=${body}`;
      setStatus({ loading: false, show: true, variant: "info", message: "Your email app should open with your message ready to send. If it does not, email me directly using the address shown here." });
      return;
    }

    setStatus({ loading: true, show: false, message: "", variant: "success" });
    try {
      await emailjs.send(serviceId, templateId, {
        from_name: name,
        reply_to: email,
        user_email: email,
        to_name: contactConfig.YOUR_EMAIL,
        message,
      }, publicKey);
      setFormData(initialForm);
      setStatus({ loading: false, show: true, variant: "success", message: "Thanks for your message. I’ll get back to you soon." });
    } catch (error) {
      setStatus({ loading: false, show: true, variant: "danger", message: "Sorry, your message could not be sent. Please try again or email me directly." });
    }
  };

  return (
    <HelmetProvider>
      <main className="contact-page">
        <Container>
          <Helmet><meta charSet="utf-8" /><title>{meta.title} | Contact</title><meta name="description" content={meta.description} /></Helmet>
          <header className="contact-heading">
            <p className="contact-eyebrow">LET’S CONNECT</p>
            <h1>Have a project in mind?</h1>
            <p className="contact-lead">I’m open to discussing mobile and frontend engineering opportunities, collaborations, and interesting product ideas.</p>
          </header>
          <Row className="contact-layout">
            <Col lg="5" className="contact-details-column">
              <section className="contact-details-card" aria-labelledby="contact-details-title">
                <p className="contact-card-eyebrow">GET IN TOUCH</p>
                <h2 id="contact-details-title">Let’s start a conversation</h2>
                <p className="contact-details-copy">{contactConfig.description}</p>
                <div className="contact-method">
                  <span className="contact-method-icon" aria-hidden="true">✉</span>
                  <div><span className="contact-method-label">EMAIL</span><a href={`mailto:${contactConfig.YOUR_EMAIL}`}>{contactConfig.YOUR_EMAIL}</a></div>
                </div>
                <div className="contact-method">
                  <span className="contact-method-icon" aria-hidden="true">↗</span>
                  <div><span className="contact-method-label">PROFESSIONAL PROFILE</span><a href={socialprofils.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a></div>
                </div>
                <div className="contact-method">
                  <span className="contact-method-icon" aria-hidden="true">⌘</span>
                  <div><span className="contact-method-label">CODE & PROJECTS</span><a href={socialprofils.github} target="_blank" rel="noopener noreferrer">Explore GitHub</a></div>
                </div>
                <p className="contact-response-note">Prefer email? You can reach me directly at the address above.</p>
              </section>
            </Col>
            <Col lg="7">
              <section className="contact-form-card" aria-labelledby="contact-form-title">
                <p className="contact-card-eyebrow">SEND A MESSAGE</p>
                <h2 id="contact-form-title">Tell me a little about it</h2>
                <Alert variant={status.variant} className={`contact-alert ${status.show ? "d-block" : "d-none"}`} onClose={() => setStatus((current) => ({ ...current, show: false }))} dismissible role="status">
                  <p className="my-0">{status.message}</p>
                </Alert>
                <form onSubmit={handleSubmit} className="contact__form">
                  <Row>
                    <Col md="6" className="form-group">
                      <label htmlFor="name">Your name</label>
                      <input className="form-control" id="name" name="name" placeholder="e.g. Alex Morgan" autoComplete="name" value={formData.name} maxLength={100} required onChange={handleChange} />
                    </Col>
                    <Col md="6" className="form-group">
                      <label htmlFor="email">Email address</label>
                      <input className="form-control" id="email" name="email" placeholder="you@example.com" type="email" autoComplete="email" value={formData.email} maxLength={254} required onChange={handleChange} />
                    </Col>
                  </Row>
                  <label htmlFor="message">Your message</label>
                  <textarea className="form-control" id="message" name="message" placeholder="Tell me what you’d like to discuss…" rows="6" value={formData.message} maxLength={5000} onChange={handleChange} required />
                  <div aria-hidden="true" className="contact-honeypot"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex="-1" autoComplete="off" value={formData.website} onChange={handleChange} /></div>
                  <button className="btn ac_btn" type="submit" disabled={status.loading}>{status.loading ? "Sending…" : "Send message"} <span aria-hidden="true">→</span></button>
                  <p className="contact-privacy-note">Your details are used only to respond to your message.</p>
                </form>
              </section>
            </Col>
          </Row>
        </Container>
      </main>
      <div className={status.loading ? "loading-bar" : "d-none"} />
    </HelmetProvider>
  );
};
