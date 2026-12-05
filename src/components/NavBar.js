import React, { useEffect, useRef, useState } from "react";
import { Navbar, Nav } from "react-bootstrap";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import { graphql, useStaticQuery } from "gatsby";
import ScrollLink from "./ScrollLink";


const SLink = ({ id, text, onClick }) => (
  <ScrollLink 
    className="nav-link" 
    id={id}
    style={{ fontSize: "1.5rem" }}
    onClick={onClick}
  >
    {text}
  </ScrollLink>
);

const NavB = () => {
  const [expanded, setExpanded] = useState(false);
  const navbarRef = useRef(null);
  const data = useStaticQuery(graphql`
    query NavbarSealImage {
      floatingSeal: file(relativePath: { eq: "floating-seal.png" }) {
        childImageSharp {
          gatsbyImageData(height: 55, layout: FIXED)
        }
      }
    }
  `);

  useEffect(() => {
    if (!expanded) {
      return undefined;
    }

    const closeOnOutsideClick = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setExpanded(false);
      }
    };
    let touchStartY = null;
    const closeOnWheel = (event) => {
      if (event.deltaX !== 0 || event.deltaY !== 0) {
        setExpanded(false);
      }
    };
    const rememberTouchStart = (event) => {
      touchStartY = event.touches[0]?.clientY ?? null;
    };
    const closeOnTouchScroll = (event) => {
      const currentY = event.touches[0]?.clientY;
      if (touchStartY !== null && currentY !== undefined && Math.abs(currentY - touchStartY) > 10) {
        setExpanded(false);
      }
    };
    const closeOnKeyScroll = (event) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) {
        setExpanded(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    window.addEventListener("wheel", closeOnWheel, { passive: true });
    window.addEventListener("touchstart", rememberTouchStart, { passive: true });
    window.addEventListener("touchmove", closeOnTouchScroll, { passive: true });
    window.addEventListener("keydown", closeOnKeyScroll);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      window.removeEventListener("wheel", closeOnWheel);
      window.removeEventListener("touchstart", rememberTouchStart);
      window.removeEventListener("touchmove", closeOnTouchScroll);
      window.removeEventListener("keydown", closeOnKeyScroll);
    };
  }, [expanded]);

  return (
    <React.Fragment>
      <Navbar
        ref={navbarRef}
        style={{ paddingLeft: "1em", paddingRight: "1em" }}
        className="site-navbar bg-primary text-white navShadow pe-5 py-2"
        expand="lg"
        expanded={expanded}
        onToggle={setExpanded}
      >
        <Navbar.Brand href="/" className="p-0 ms-3">
          <GatsbyImage
            image={getImage(data.floatingSeal)}
            alt="Seal Sounds"
            className="d-block"
            loading="eager"
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="w-100 justify-content-end" activeKey="">
            <SLink id="sealSounds" text="Seal Sounds" onClick={() => setExpanded(false)} />
            <SLink id="sealArt" text="Seal Art" onClick={() => setExpanded(false)} />
            <SLink id="sealAnimations" text="Seal Animations" onClick={() => setExpanded(false)} />
          </Nav>
        </Navbar.Collapse>
      </Navbar>
    </React.Fragment>
  );
};

export default NavB;
