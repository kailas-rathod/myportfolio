import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  BrowserRouter as Router,
  useLocation,
} from "react-router-dom";
import withRouter from "../hooks/withRouter";
import AppRoutes from "./routes";
import Headermain from "../header";
import AnimatedCursor  from "../hooks/AnimatedCursor";
import "./App.css";
import "../responsive.css";

function _ScrollToTop(props) {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return props.children;
}
const ScrollToTop = withRouter(_ScrollToTop);

export default function App() {
  return (
    <Router basename={process.env.PUBLIC_URL}>
      <div className="cursor__dot">
        <AnimatedCursor
          innerSize={15}
          outerSize={15}
          color="255, 255 ,255"
          outerAlpha={0.4}
          innerScale={0.7}
          outerScale={5}
        />
      </div>
      <ScrollToTop>
        <Headermain />
        <AppRoutes />
        <footer className="site-footer">
          <svg className="site-footer-wave" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d="M0,64 C180,12 310,112 520,66 C730,20 850,8 1050,54 C1220,94 1330,54 1440,22 L1440,110 L0,110 Z" />
          </svg>
          <div className="site-footer-inner">
            <a className="site-footer-brand" href={`${process.env.PUBLIC_URL || ""}/`} aria-label="Kailas Rathod home">KR <span>Kailas Rathod</span></a>
            <p>Mobile Application Developer · React Native · React</p>
            <div className="site-footer-links">
              <a href="https://github.com/kailas-rathod" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://linkedin.com/in/kailas-rathod" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="mailto:kailas.rathod@yahoo.com">Email</a>
            </div>
            <small>© {new Date().getFullYear()} Kailas Rathod. All rights reserved.</small>
          </div>
        </footer>
      </ScrollToTop>
    </Router>
  );
}
