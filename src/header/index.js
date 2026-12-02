import React, { useEffect, useState } from "react";
import "./style.css";
import { VscGrabber, VscClose } from "react-icons/vsc";
import { Link } from "react-router-dom";
import { logotext, socialprofils } from "../content_option";
import Themetoggle from "../components/themetoggle";

const Headermain = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("ovhidden", isOpen);
    return () => document.body.classList.remove("ovhidden");
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header className="fixed-top site__header">
        <div className="d-flex align-items-center justify-content-between">
          <Link className="navbar-brand nav_ac" to="/" onClick={closeMenu}>
            {logotext}
          </Link>
          <div className="d-flex align-items-center">
            <Themetoggle />
            <button
              className="menu__button nav_ac"
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="site-navigation"
            >
              {isOpen ? <VscClose /> : <VscGrabber />}
            </button>
          </div>
        </div>

        <div id="site-navigation" className={`site__navigation ${isOpen ? "menu__opend" : ""}`}>
          <div className="bg__menu h-100">
            <div className="menu__wrapper">
              <div className="menu__container p-3">
                <ul className="the_menu">
                  <li className="menu_item"><Link onClick={closeMenu} to="/" className="my-3">Home</Link></li>
                  <li className="menu_item"><Link onClick={closeMenu} to="/portfolio" className="my-3">Portfolio</Link></li>
                  <li className="menu_item"><Link onClick={closeMenu} to="/about" className="my-3">About</Link></li>
                  <li className="menu_item"><Link onClick={closeMenu} to="/resume" className="my-3">Resume</Link></li>
                  <li className="menu_item"><Link onClick={closeMenu} to="/contact" className="my-3">Contact</Link></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="menu_footer d-flex flex-column flex-md-row justify-content-between align-items-md-center position-absolute w-100 p-3">
            <div className="d-flex">
              {socialprofils.github && <a href={socialprofils.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
              {socialprofils.linkedin && <a href={socialprofils.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
              {socialprofils.facebook && <a href={socialprofils.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>}
              {socialprofils.twitter && <a href={socialprofils.twitter} target="_blank" rel="noopener noreferrer">Twitter</a>}
            </div>
            <p className="copyright m-0">copyright __ {logotext}</p>
          </div>
        </div>
      </header>
      <div className="br-top"></div>
      <div className="br-bottom"></div>
      <div className="br-left"></div>
      <div className="br-right"></div>
    </>
  );
};

export default Headermain;
