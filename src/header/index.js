import React, { useEffect, useRef, useState } from "react";
import "./style.css";
import { VscGrabber, VscClose } from "react-icons/vsc";
import { NavLink, Link } from "react-router-dom";
import { logotext } from "../content_option";
import Themetoggle from "../components/themetoggle";

const Headermain = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    document.body.classList.toggle("ovhidden", isOpen);
    return () => document.body.classList.remove("ovhidden");
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header className="fixed-top site__header reference-header">
        <div className="reference-header-inner">
          <Link className="reference-brand" to="/" onClick={closeMenu}><strong>KR</strong><span>{logotext}</span></Link>
          <nav className={`reference-nav ${isOpen ? "is-open" : ""}`} id="site-navigation" aria-label="Main navigation">
            <NavLink end to="/" onClick={closeMenu}>Home</NavLink>
            <NavLink to="/about" onClick={closeMenu}>About</NavLink>
            <NavLink to="/portfolio" onClick={closeMenu}>Portfolio</NavLink>
            <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
          </nav>
          <div className="reference-header-actions">
            <Themetoggle />
            <Link to="/contact" className="reference-header-cta" onClick={closeMenu}>Let’s Talk <span>→</span></Link>
            <button ref={menuButtonRef} className="reference-menu-button" type="button" onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isOpen} aria-controls="site-navigation">
              {isOpen ? <VscClose aria-hidden="true" /> : <VscGrabber aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      <div className="reference-header-spacer" />
    </>
  );
};
export default Headermain;
