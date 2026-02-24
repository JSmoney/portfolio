import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function NavBar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      <nav
        className="navbar"
        style={{
          padding: "0.75rem 1rem",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "4px solid #000",
          position: "relative",
          zIndex: 1002,
          backgroundColor: "var(--crt-bg)",
        }}
      >
        <Link
          to="/"
          className="navbar-brand"
          style={{
            fontFamily: "var(--font-header)",
            fontSize: "18px",
            color: "var(--crt-text)",
            textDecoration: "none",
          }}
        >
          Portfolio
        </Link>

        {/* Hamburger Menu Icon - Mobile Only */}
        <button
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label="Toggle menu"
          style={{
            flexDirection: "column",
            gap: "3px",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "0.5rem",
            position: "relative",
            zIndex: 1001,
            width: "32px",
            height: "32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <span
            className={`hamburger-line ${isMenuOpen ? "open" : ""}`}
            style={{
              width: "18px",
              height: "2px",
              backgroundColor: "var(--crt-text)",
              transition: "all 0.3s ease",
              display: "block",
            }}
          />
          <span
            className={`hamburger-line ${isMenuOpen ? "open" : ""}`}
            style={{
              width: "18px",
              height: "2px",
              backgroundColor: "var(--crt-text)",
              transition: "all 0.3s ease",
              display: "block",
            }}
          />
          <span
            className={`hamburger-line ${isMenuOpen ? "open" : ""}`}
            style={{
              width: "18px",
              height: "2px",
              backgroundColor: "var(--crt-text)",
              transition: "all 0.3s ease",
              display: "block",
            }}
          />
        </button>

        {/* Desktop Navigation - Hidden on Mobile */}
        <div className="navbar-links-desktop">
          <Link
            to="/"
            style={{
              color: "var(--crt-text)",
              textDecoration: "none",
              fontWeight: isActive("/") ? "bold" : "normal",
            }}
          >
            Home
          </Link>
          <Link
            to="/about"
            style={{
              color: "var(--crt-text)",
              textDecoration: "none",
              fontWeight: isActive("/about") ? "bold" : "normal",
            }}
          >
            About Me
          </Link>
          <Link
            to="/projects"
            style={{
              color: "var(--crt-text)",
              textDecoration: "none",
              fontWeight: isActive("/projects") ? "bold" : "normal",
            }}
          >
            Projects
          </Link>
          <Link
            to="/contact"
            style={{
              color: "var(--crt-text)",
              textDecoration: "none",
              fontWeight: isActive("/contact") ? "bold" : "normal",
            }}
          >
            Contact
          </Link>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-menu-overlay ${isMenuOpen ? "open" : ""}`}
        onClick={closeMenu}
      >
        <nav className="mobile-menu" onClick={(e) => e.stopPropagation()}>
          <div className="mobile-menu-title">Menu</div>
          <Link
            to="/"
            className={`mobile-menu-link mobile-menu-link-1 ${
              isActive("/") ? "active" : ""
            }`}
            onClick={closeMenu}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={`mobile-menu-link mobile-menu-link-2 ${
              isActive("/about") ? "active" : ""
            }`}
            onClick={closeMenu}
          >
            About Me
          </Link>
          <Link
            to="/projects"
            className={`mobile-menu-link mobile-menu-link-3 ${
              isActive("/projects") ? "active" : ""
            }`}
            onClick={closeMenu}
          >
            Projects
          </Link>
          <Link
            to="/contact"
            className={`mobile-menu-link mobile-menu-link-4 ${
              isActive("/contact") ? "active" : ""
            }`}
            onClick={closeMenu}
          >
            Contact
          </Link>
        </nav>
      </div>

      <style>{`
        /* Mobile Menu Toggle Button - Hidden by default, only visible on mobile (≤480px) */
        .menu-toggle {
          display: none !important;
        }

        .hamburger-line {
          display: block;
          position: relative;
        }

        .hamburger-line.open:nth-child(1) {
          transform: rotate(45deg) translate(4px, 4px);
        }

        .hamburger-line.open:nth-child(2) {
          opacity: 0;
          transform: scale(0);
        }

        .hamburger-line.open:nth-child(3) {
          transform: rotate(-45deg) translate(4px, -4px);
        }

        .menu-toggle {
          overflow: hidden;
          box-sizing: border-box;
          position: relative;
          flex-shrink: 0;
        }

        /* Desktop Navigation - Hidden on Mobile */
        .navbar-links-desktop {
          display: none;
        }

        /* Show hamburger menu only on mobile (≤480px) */
        @media (max-width: 480px) {
          .menu-toggle {
            display: flex !important;
          }
        }

        /* Mobile Menu Overlay */
        .mobile-menu-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          background-color: var(--crt-bg);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.3s ease, visibility 0.3s ease;
        }

        /* Ensure navbar stays above overlay when menu is open */
        .navbar {
          position: relative;
          z-index: 1002;
          background-color: var(--crt-bg);
        }

        .mobile-menu-overlay.open {
          opacity: 1;
          visibility: visible;
        }

        .mobile-menu {
          display: flex;
          flex-direction: column;
          gap: 0;
          align-items: stretch;
          font-family: var(--font-body);
          font-size: 20px;
          width: 100%;
          height: 100%;
          padding: 0;
        }

        .mobile-menu-title {
          font-family: var(--font-header);
          font-size: 20px;
          padding: 1rem;
          border-bottom: 4px solid #000;
          background-color: var(--crt-bg);
          text-align: center;
          width: 100%;
        }

        .mobile-menu-link {
          color: #ffffff;
          text-decoration: none;
          padding: 1.5rem 1rem;
          transition: all 0.3s ease;
          width: 100%;
          text-align: center;
          display: block;
          font-family: var(--font-header);
        }

        /* Progressively lighter CRT blue backgrounds */
        .mobile-menu-link-1 {
          background-color: rgba(41, 98, 255, 0.9);
        }

        .mobile-menu-link-2 {
          background-color: rgba(41, 98, 255, 0.75);
        }

        .mobile-menu-link-3 {
          background-color: rgba(41, 98, 255, 0.6);
        }

        .mobile-menu-link-4 {
          background-color: rgba(41, 98, 255, 0.45);
        }

        .mobile-menu-link:hover {
          opacity: 0.8;
        }

        .mobile-menu-link.active {
          color: rgba(255, 255, 255, 0.8);
        }

        /* Tablet and above: Show desktop nav, hide mobile menu */
        @media (min-width: 481px) {
          .menu-toggle {
            display: none;
          }

          .navbar-links-desktop {
            display: flex;
            flex-direction: row;
            gap: 1rem;
            font-family: var(--font-body);
            font-size: 16px;
            align-items: center;
          }

          .navbar-links-desktop a {
            text-decoration: none;
            transition: all 0.2s ease;
          }

          .navbar-links-desktop a:hover {
            opacity: 0.7;
          }

          .mobile-menu-overlay {
            display: none;
          }
        }

        /* Desktop: Full spacing */
        @media (min-width: 768px) {
          .navbar {
            padding: 1rem 2rem;
          }

          .navbar-brand {
            font-size: 24px;
          }

          .navbar-links-desktop {
            gap: 2rem;
            font-size: 20px;
          }
        }
      `}</style>
    </>
  );
}

export default NavBar;
