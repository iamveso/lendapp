import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { APP_CONFIG } from "../config/app";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeDrawer = () => setMobileOpen(false);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/apply", label: "Apply Now" },
    { to: "/status", label: "Check Status" },
    { to: "/products", label: "Loan Products" },
    { to: "/faq", label: "FAQs" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">{APP_CONFIG.name}</span>
          </Link>

          {/* Desktop navigation */}
          <nav className="nav-desktop">
            <ul className="nav-list">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="nav-link"
                    activeProps={{ className: "nav-link--active" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <Link to="/apply" className="btn btn-primary btn-sm header-cta">
              Apply Now
            </Link>
            <button
              className={`mobile-toggle ${mobileOpen ? "mobile-toggle--open" : ""}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={`drawer-overlay ${mobileOpen ? "drawer-overlay--visible" : ""}`}
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Mobile drawer */}
      <aside
        className={`mobile-drawer ${mobileOpen ? "mobile-drawer--open" : ""}`}
        aria-label="Mobile navigation"
      >
        <div className="mobile-drawer-header">
          <span className="mobile-drawer-title">Menu</span>
          <button
            className="mobile-drawer-close"
            onClick={closeDrawer}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>
        <nav className="mobile-drawer-nav">
          <ul className="mobile-drawer-list">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="mobile-drawer-link"
                  activeProps={{ className: "mobile-drawer-link--active" }}
                  onClick={closeDrawer}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-drawer-footer">
          <Link
            to="/apply"
            className="btn btn-primary btn-lg mobile-drawer-cta"
            onClick={closeDrawer}
          >
            Apply Now
          </Link>
        </div>
      </aside>
    </>
  );
}
