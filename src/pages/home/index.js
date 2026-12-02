import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Typewriter from "typewriter-effect";
import { introdata, meta } from "../../content_option";
import { Link } from "react-router-dom";

export const Home = () => {
  return (
    <HelmetProvider>
      <section id="home" className="home">
        <Helmet>
          <meta charSet="utf-8" />
          <title>{meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <div className="intro_sec d-block d-lg-flex align-items-center">
          <div className="h_bg-image hero-visual order-1 order-lg-2" aria-hidden="true">
            <div className="hero-visual__grid"></div>
            <span className="hero-visual__eyebrow">DEVELOPER / CREATOR</span>
            <span className="hero-visual__monogram">KR</span>
            <span className="hero-visual__caption">Building thoughtful digital experiences</span>
          </div>
          <div className="text order-2 order-lg-1 d-lg-flex justify-content-center">
            <div className="align-self-center">
              <div className="intro mx-auto">
                <p className="hero-kicker mb-3">HELLO, I'M</p>
                <h1 className="hero-name mb-3">{introdata.title.replace(/^I’m\s*/, "")}</h1>
                <h2 className="hero-role mb-4">
                  <Typewriter
                    options={{
                      strings: [introdata.animated.first, introdata.animated.second, introdata.animated.third],
                      autoStart: true,
                      loop: true,
                      deleteSpeed: 18,
                    }}
                  />
                </h2>
                <p className="hero-description mb-4">{introdata.description}</p>
                <div className="intro_btn-action d-flex flex-wrap align-items-center">
                  <Link to="/portfolio" className="hero-primary-link">Explore my work <span aria-hidden="true">↗</span></Link>
                  <Link to="/contact" className="hero-secondary-link">Get in touch</Link>
                </div>
                <div className="hero-social-proof mt-5">
                  <span>React Native</span><span>React</span><span>JavaScript</span><span>TypeScript</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </HelmetProvider>
  );
};
