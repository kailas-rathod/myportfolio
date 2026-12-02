import React, { useState } from "react";
import * as emailjs from "emailjs-com";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { meta, contactConfig } from "../../content_option";
import { Container, Row, Col, Alert } from "react-bootstrap";

const initialForm = { email: "", name: "", message: "", website: "" };

export const ContactUs = () => {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState({ loading: false, show: false, message: "", variant: "success" });

  const handleChange = (event) => setFormData(current => ({ ...current, [event.target.name]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status.loading) return;
    // Quiet honeypot: ordinary visitors never see or fill this field.
    if (formData.website) return;

    const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
    const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({ loading: false, show: true, variant: "danger", message: "The contact form is not configured yet. Please email me directly." });
      return;
    }

    setStatus({ loading: true, show: false, message: "", variant: "success" });
    try {
      await emailjs.send(serviceId, templateId, {
        from_name: formData.name.trim(),
        reply_to: formData.email.trim(),
        user_email: formData.email.trim(),
        to_name: contactConfig.YOUR_EMAIL,
        message: formData.message.trim(),
      }, publicKey);
      setFormData(initialForm);
      setStatus({ loading: false, show: true, variant: "success", message: "Thanks for your message. I’ll get back to you soon." });
    } catch (error) {
      setStatus({ loading: false, show: true, variant: "danger", message: "Sorry, your message could not be sent. Please try again or email me directly." });
    }
  };

  return (
    <HelmetProvider>
      <Container>
        <Helmet><meta charSet="utf-8" /><title>{meta.title} | Contact</title><meta name="description" content={meta.description} /></Helmet>
        <Row className="mb-5 mt-3 pt-md-3"><Col lg="8"><h1 className="display-4 mb-4">Contact Me</h1><hr className="t_border my-4 ml-0 text-left" /></Col></Row>
        <Row className="sec_sp">
          <Col lg="12">
            <Alert variant={status.variant} className={`rounded-0 co_alert ${status.show ? "d-block" : "d-none"}`} onClose={() => setStatus(current => ({ ...current, show: false }))} dismissible role="status">
              <p className="my-0">{status.message}</p>
            </Alert>
          </Col>
          <Col lg="5" className="mb-5">
            <h3 className="color_sec py-4">Get in touch</h3>
            <address><strong>Email:</strong>{" "}<a href={`mailto:${contactConfig.YOUR_EMAIL}`}>{contactConfig.YOUR_EMAIL}</a><br /><br />
              {contactConfig.YOUR_FONE ? <p><strong>Phone:</strong> {contactConfig.YOUR_FONE}</p> : null}
            </address>
            <p>{contactConfig.description}</p>
          </Col>
          <Col lg="7" className="d-flex align-items-center">
            <form onSubmit={handleSubmit} className="contact__form w-100">
              <Row>
                <Col lg="6" className="form-group"><label className="visually-hidden" htmlFor="name">Name</label><input className="form-control" id="name" name="name" placeholder="Name" autoComplete="name" value={formData.name} maxLength={100} required onChange={handleChange} /></Col>
                <Col lg="6" className="form-group"><label className="visually-hidden" htmlFor="email">Email</label><input className="form-control rounded-0" id="email" name="email" placeholder="Email" type="email" autoComplete="email" value={formData.email} maxLength={254} required onChange={handleChange} /></Col>
              </Row>
              <label className="visually-hidden" htmlFor="message">Message</label>
              <textarea className="form-control rounded-0" id="message" name="message" placeholder="Message" rows="5" value={formData.message} maxLength={5000} onChange={handleChange} required />
              <div aria-hidden="true" className="contact-honeypot"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex="-1" autoComplete="off" value={formData.website} onChange={handleChange} /></div>
              <br /><Row><Col lg="12" className="form-group"><button className="btn ac_btn" type="submit" disabled={status.loading}>{status.loading ? "Sending…" : "Send"}</button></Col></Row>
            </form>
          </Col>
        </Row>
      </Container>
      <div className={status.loading ? "loading-bar" : "d-none"} />
    </HelmetProvider>
  );
};
