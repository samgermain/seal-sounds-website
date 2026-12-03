import React, { useEffect, useRef, useState } from "react";
import { Navbar, Nav } from "react-bootstrap";
import ScrollLink from "./ScrollLink";


const SLink = ({ id, text }) => (
  <ScrollLink 
    className="nav-link" 
    id={id}
    style={{ fontSize: "1.5rem" }}
  >
    {text}
  </ScrollLink>
);

const NavB = () => {
  const [expanded, setExpanded] = useState(false);
  const navbarRef = useRef(null);

  useEffect(() => {
    if (!expanded) {
      return undefined;
    }

    const closeOnOutsideClick = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setExpanded(false);
      }
    };
    const closeOnScroll = () => setExpanded(false);

    document.addEventListener("pointerdown", closeOnOutsideClick);
    window.addEventListener("scroll", closeOnScroll, true);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      window.removeEventListener("scroll", closeOnScroll, true);
    };
  }, [expanded]);

  return (
    <React.Fragment>
      <Navbar
        ref={navbarRef}
        style={{ paddingLeft: "1em", paddingRight: "1em" }}
        className="bg-primary text-white navShadow pe-5"
        fixed="top"
        expand="lg"
        expanded={expanded}
        onToggle={setExpanded}
      >
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="w-100 justify-content-end" activeKey="">
            <SLink id="sealSounds" text="Seal Sounds" />
            <SLink id="sealAnimations" text="Seal Animations" />
            <SLink id="sealArt" text="Seal Art" />
          </Nav>
        </Navbar.Collapse>
      </Navbar>
      <div style={{ height: "56px" }}></div>
    </React.Fragment>
  );
};

export default NavB;
