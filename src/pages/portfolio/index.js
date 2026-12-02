import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { dataportfolio, meta } from "../../content_option";

export const Portfolio = () => {
  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title>Portfolio | {meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4">Portfolio</h1>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        {dataportfolio.length > 0 ? (
          <div className="mb-5 po_items_ho">
            {dataportfolio.map((data, i) => (
              <div key={data.link || i} className="po_item">
                <img src={data.img} alt={data.description || `Portfolio project ${i + 1}`} loading="lazy" />
                <div className="content">
                  <p>{data.description}</p>
                  {data.link && data.link !== "#" ? (
                    <a href={data.link} target="_blank" rel="noopener noreferrer">View project</a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="portfolio-empty mb-5" role="status">
            Project showcases are being updated. Please check back soon.
          </p>
        )}
      </Container>
    </HelmetProvider>
  );
};
