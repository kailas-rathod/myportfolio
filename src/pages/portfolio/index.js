import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { dataportfolio, meta } from "../../content_option";

export const Portfolio = () => {
  return (
    <HelmetProvider>
      <Container className="About-header professional-portfolio">
        <Helmet>
          <meta charSet="utf-8" />
          <title>Selected Work | {meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <p className="portfolio-eyebrow">PROJECTS & CASE STUDIES</p>
            <h1 className="display-4 mb-4">Selected work</h1>
            <p className="portfolio-intro">A look at the applications and interfaces I build, the problems I enjoy solving, and the technologies I use.</p>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        {dataportfolio.length > 0 ? (
          <div className="mb-5 po_items_ho">
            {dataportfolio.map((data, i) => (
              <article key={data.link && data.link !== "#" ? data.link : i} className="po_item">
                {data.img ? <img src={data.img} alt={data.title || data.description || `Project ${i + 1}`} loading="lazy" /> : null}
                <div className="content">
                  {data.title ? <h2>{data.title}</h2> : null}
                  <p>{data.description}</p>
                  {data.link && data.link !== "#" ? (
                    <a href={data.link} target="_blank" rel="noopener noreferrer">View project ↗</a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <section className="portfolio-empty">
            <span className="portfolio-empty-index">01 / SELECTED WORK</span>
            <h2>Thoughtful work is worth sharing.</h2>
            <p>Project case studies will appear here when verified project details and public links are ready. In the meantime, explore my technical background or get in touch.</p>
            <div className="portfolio-empty-actions">
              <Link to="/about" className="portfolio-action-link">Explore my skills <span aria-hidden="true">→</span></Link>
              <Link to="/contact" className="portfolio-action-link">Contact me <span aria-hidden="true">↗</span></Link>
            </div>
          </section>
        )}
      </Container>
    </HelmetProvider>
  );
};
