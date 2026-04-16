import { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const dropdownTimeout = useRef(null);

  const navLinks = [
    { name: "Home", path: "/", items: [] },
    {
      name: "Service",
      path: "/service",
      items: [
        "Thread Detection and Monitoring",
        "Data Protection and Privacy",
        "Managed Security Services",
        "Application Security",
      ],
    },
    {
      name: "Projects",
      path: "/projects",
      items: ["ISMS Implementation", "ISMS Audit", "VAPT", "DLP", "vCISO"],
    },
    {
      name: "Products",
      path: "/products",
      items: ["2MFA", "Public Data Sharing", "SEIM", "GRC Tool", "MAC Patching"],
    },
    { name: "Industries", path: "/industries", items: [] },
    { name: "About", path: "/about", items: [] },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = () => {
      if (mobileOpen) setMobileOpen(false);
      if (openDropdown) setOpenDropdown(null);
    };
    if (mobileOpen) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [mobileOpen, openDropdown]);

  const handleMouseEnter = (name, hasItems) => {
    if (!hasItems) return;
    clearTimeout(dropdownTimeout.current);
    setOpenDropdown(name);
  };

  const handleMouseLeave = (hasItems) => {
    if (!hasItems) return;
    dropdownTimeout.current = setTimeout(() => setOpenDropdown(null), 80);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600&display=swap');

        .nav-root {
          font-family: 'Open Sans', sans-serif;
        }

        .brand-font {
          font-family: 'Open Sans', sans-serif;
        }

        /* Magnetic hover effect */
        .nav-link-wrap {
          position: relative;
          display: flex;
          align-items: center;
          gap: 4px;
          cursor: pointer;
        }

        .nav-link-text {
          position: relative;
          display: inline-block;
          overflow: hidden;
          line-height: 1.2;
          padding: 4px 0;
        }

        /* Dual line flip animation */
        .nav-link-text span {
          display: block;
          transition: transform 0.4s cubic-bezier(0.76, 0, 0.24, 1);
          will-change: transform;
        }

        .nav-link-text::after {
          content: attr(data-text);
          position: absolute;
          top: 100%;
          left: 0;
          color: #dc2626;
          font-weight: 600;
          transition: transform 0.4s cubic-bezier(0.76, 0, 0.24, 1);
          will-change: transform;
        }

        .nav-link-wrap:hover .nav-link-text span {
          transform: translateY(-100%);
        }

        .nav-link-wrap:hover .nav-link-text::after {
          transform: translateY(-100%);
        }

        /* Chevron smooth spin */
        .chevron-icon {
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), color 0.3s ease;
          will-change: transform;
        }
        .chevron-icon.open {
          transform: rotate(180deg);
          color: #dc2626;
        }

        /* Dropdown panel */
        .dropdown-panel {
          position: absolute;
          top: calc(100% + 12px);
          left: 50%;
          transform: translateX(-50%) translateY(-8px) scale(0.97);
          width: 220px;
          opacity: 0;
          visibility: hidden;
          transition:
            opacity 0.25s ease,
            transform 0.3s cubic-bezier(0.34, 1.2, 0.64, 1),
            visibility 0.25s ease;
          will-change: transform, opacity;
          pointer-events: none;
        }

        .dropdown-panel.open {
          opacity: 1;
          visibility: visible;
          transform: translateX(-50%) translateY(0) scale(1);
          pointer-events: auto;
        }

        .dropdown-inner {
          background: rgba(255,255,255,0.98);
          backdrop-filter: blur(16px);
          border-radius: 16px;
          border: 1px solid rgba(220, 38, 38, 0.1);
          padding: 8px;
          box-shadow:
            0 4px 6px -1px rgba(0,0,0,0.06),
            0 20px 40px -8px rgba(0,0,0,0.12),
            0 0 0 1px rgba(255,255,255,0.5) inset;
          overflow: hidden;
        }

        /* Dropdown items stagger */
        .dropdown-item {
          position: relative;
          display: block;
          padding: 10px 14px;
          border-radius: 10px;
          color: #374151;
          font-size: 0.875rem;
          font-weight: 400;
          transition:
            background 0.2s ease,
            color 0.2s ease,
            transform 0.2s ease,
            padding-left 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
          will-change: transform;
          overflow: hidden;
        }

        .dropdown-item::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          height: 100%;
          width: 3px;
          background: #dc2626;
          transform: scaleY(0);
          border-radius: 0 2px 2px 0;
          transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);
          will-change: transform;
        }

        .dropdown-item:hover {
          background: rgba(254, 226, 226, 0.6);
          color: #dc2626;
          padding-left: 20px;
          transform: translateX(2px);
        }

        .dropdown-item:hover::before {
          transform: scaleY(1);
        }

        /* Stagger entrance for dropdown items */
        .dropdown-panel.open .dropdown-item {
          animation: dropItemIn 0.3s cubic-bezier(0.34, 1.2, 0.64, 1) both;
        }

        .dropdown-panel.open .dropdown-item:nth-child(1) { animation-delay: 0.03s; }
        .dropdown-panel.open .dropdown-item:nth-child(2) { animation-delay: 0.06s; }
        .dropdown-panel.open .dropdown-item:nth-child(3) { animation-delay: 0.09s; }
        .dropdown-panel.open .dropdown-item:nth-child(4) { animation-delay: 0.12s; }
        .dropdown-panel.open .dropdown-item:nth-child(5) { animation-delay: 0.15s; }

        @keyframes dropItemIn {
          from {
            opacity: 0;
            transform: translateX(-6px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        /* Active dot indicator */
        .dropdown-panel::before {
          content: '';
          position: absolute;
          top: -6px;
          left: 50%;
          transform: translateX(-50%);
          width: 12px;
          height: 12px;
          background: white;
          border: 1px solid rgba(220,38,38,0.15);
          border-bottom: none;
          border-right: none;
          rotate: 45deg;
        }

        /* CTA button */
        .cta-btn {
          position: relative;
          background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
          color: white;
          border-radius: 12px;
          padding: 10px 24px;
          font-weight: 500;
          font-size: 0.9rem;
          overflow: hidden;
          transition: transform 0.2s ease, box-shadow 0.3s ease;
          will-change: transform;
        }

        .cta-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .cta-btn::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -60%;
          width: 40%;
          height: 200%;
          background: rgba(255,255,255,0.25);
          transform: skewX(-20deg);
          transition: left 0.5s ease;
          will-change: left;
        }

        .cta-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(220, 38, 38, 0.35), 0 2px 8px rgba(220,38,38,0.2);
        }

        .cta-btn:hover::before {
          opacity: 1;
        }

        .cta-btn:hover::after {
          left: 120%;
        }

        /* Navbar glass */
        .navbar-scrolled {
          background: rgba(255,255,255,0.96) !important;
          backdrop-filter: blur(20px) !important;
          border-bottom: 1px solid rgba(220,38,38,0.08) !important;
          box-shadow: 0 2px 20px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04) !important;
        }

        /* Brand logo glow on hover */
        .brand-logo {
          transition: filter 0.3s ease;
        }
        .brand-logo:hover {
          filter: drop-shadow(0 0 12px rgba(220, 38, 38, 0.3));
        }

        /* Mobile menu slide */
        .mobile-menu {
          max-height: 0;
          opacity: 0;
          transform: translateY(-8px);
          pointer-events: none;
          transition:
            max-height 0.45s cubic-bezier(0.4, 0, 0.2, 1),
            opacity 0.35s ease,
            transform 0.35s cubic-bezier(0.34, 1.2, 0.64, 1);
          overflow: hidden;
        }

        .mobile-menu.open {
          max-height: 700px;
          opacity: 1;
          transform: translateY(0);
          pointer-events: auto;
        }

        .mobile-link-row {
          opacity: 0;
          transform: translateX(-14px);
          animation: none;
        }

        .mobile-menu.open .mobile-link-row {
          animation: mobileSlideIn 0.4s cubic-bezier(0.34, 1.2, 0.64, 1) both;
        }

        .mobile-menu.open .mobile-link-row:nth-child(1) { animation-delay: 0.04s; }
        .mobile-menu.open .mobile-link-row:nth-child(2) { animation-delay: 0.08s; }
        .mobile-menu.open .mobile-link-row:nth-child(3) { animation-delay: 0.12s; }
        .mobile-menu.open .mobile-link-row:nth-child(4) { animation-delay: 0.16s; }
        .mobile-menu.open .mobile-link-row:nth-child(5) { animation-delay: 0.20s; }
        .mobile-menu.open .mobile-link-row:nth-child(6) { animation-delay: 0.24s; }
        .mobile-menu.open .mobile-cta { animation-delay: 0.28s; }

        @keyframes mobileSlideIn {
          from { opacity: 0; transform: translateX(-14px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        .mobile-sub-item {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease;
          opacity: 0;
        }
        .mobile-sub-item.open {
          max-height: 300px;
          opacity: 1;
        }

        /* Hamburger morph */
        .hamburger-bar {
          display: block;
          width: 22px;
          height: 2px;
          background: #1f2937;
          border-radius: 2px;
          transition: transform 0.35s cubic-bezier(0.34, 1.2, 0.64, 1), opacity 0.25s ease;
          will-change: transform;
        }
        .hamburger-wrap {
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding: 8px;
          border-radius: 10px;
          transition: background 0.2s ease;
        }
        .hamburger-wrap:hover { background: rgba(220,38,38,0.06); }
        .hamburger-wrap.open .hamburger-bar:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .hamburger-wrap.open .hamburger-bar:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .hamburger-wrap.open .hamburger-bar:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
      `}</style>

      {/* Mobile backdrop */}
      <div
        onClick={() => setMobileOpen(false)}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.18)",
          backdropFilter: "blur(4px)",
          zIndex: 40,
          opacity: mobileOpen ? 1 : 0,
          visibility: mobileOpen ? "visible" : "hidden",
          transition: "opacity 0.3s ease, visibility 0.3s ease",
          display: "none",
        }}
        className="md:hidden"
      />

      <nav
        className={`nav-root fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? "navbar-scrolled" : "bg-white shadow-sm"}`}
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="brand-logo brand-font flex items-center gap-2 select-none">
            <span style={{ fontSize: "1.35rem", fontWeight: 300, letterSpacing: "0.01em" }}>
              <span style={{ color: "#dc2626" }}>cynera</span>
              <span style={{ color: "#111827" }}>security</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center" style={{ gap: "4px" }}>
            {navLinks.map((link) => (
              <div
                key={link.name}
                style={{ position: "relative" }}
                onMouseEnter={() => handleMouseEnter(link.name, link.items.length > 0)}
                onMouseLeave={() => handleMouseLeave(link.items.length > 0)}
              >
                <Link
                  to={link.path}
                  className="nav-link-wrap"
                  style={{ padding: "8px 14px", borderRadius: 10 }}
                  onMouseEnter={() => setHoveredLink(link.name)}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  <span
                    className="nav-link-text"
                    data-text={link.name}
                    style={{ fontSize: "0.9rem", color: hoveredLink === link.name ? "#dc2626" : "#374151", fontWeight: 500 }}
                  >
                    <span>{link.name}</span>
                  </span>
                  {link.items.length > 0 && (
                    <ChevronDown
                      size={15}
                      className={`chevron-icon ${openDropdown === link.name ? "open" : ""}`}
                      style={{ color: openDropdown === link.name ? "#dc2626" : "#6b7280", marginTop: 1 }}
                    />
                  )}
                </Link>

                {/* Dropdown */}
                {link.items.length > 0 && (
                  <div className={`dropdown-panel ${openDropdown === link.name ? "open" : ""}`}>
                    <div className="dropdown-inner">
                      {link.items.map((item) => (
                        <Link
                          key={item}
                          to={`${link.path}/${item.toLowerCase().replace(/ /g, "-")}`}
                          className="dropdown-item"
                        >
                          {item}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <Link to="/contact" className="cta-btn">
              Contact Us
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden"
            onClick={(e) => { e.stopPropagation(); setMobileOpen(!mobileOpen); }}
            aria-label="Toggle menu"
          >
            <div className={`hamburger-wrap ${mobileOpen ? "open" : ""}`}>
              <span className="hamburger-bar" />
              <span className="hamburger-bar" />
              <span className="hamburger-bar" />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`mobile-menu md:hidden ${mobileOpen ? "open" : ""}`}
          onClick={(e) => e.stopPropagation()}
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            width: "100%",
            background: "rgba(255,255,255,0.98)",
            backdropFilter: "blur(16px)",
            borderTop: "1px solid rgba(220,38,38,0.08)",
            boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
          }}
        >
          <div style={{ padding: "16px 20px 24px" }}>
            {navLinks.map((link) => (
              <div key={link.name} className="mobile-link-row" style={{ marginBottom: 4 }}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (link.items.length > 0) {
                      setOpenDropdown(openDropdown === link.name ? null : link.name);
                    } else {
                      setMobileOpen(false);
                    }
                  }}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px 16px",
                    borderRadius: 12,
                    background: openDropdown === link.name ? "rgba(254,226,226,0.4)" : "transparent",
                    transition: "background 0.2s ease",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  <Link
                    to={link.path}
                    style={{
                      fontFamily: "'Open Sans', sans-serif",
                      fontSize: "1rem",
                      fontWeight: 500,
                      color: openDropdown === link.name ? "#dc2626" : "#1f2937",
                    }}
                    onClick={() => !link.items.length && setMobileOpen(false)}
                  >
                    {link.name}
                  </Link>
                  {link.items.length > 0 && (
                    <ChevronDown
                      size={16}
                      className={`chevron-icon ${openDropdown === link.name ? "open" : ""}`}
                      style={{ color: openDropdown === link.name ? "#dc2626" : "#9ca3af" }}
                    />
                  )}
                </button>

                <div className={`mobile-sub-item ${openDropdown === link.name && link.items.length > 0 ? "open" : ""}`}>
                  <div style={{ padding: "4px 0 8px 16px" }}>
                    {link.items.map((item) => (
                      <Link
                        key={item}
                        to={`${link.path}/${item.toLowerCase().replace(/ /g, "-")}`}
                        style={{
                          display: "block",
                          padding: "9px 16px",
                          borderRadius: 8,
                          fontSize: "0.875rem",
                          color: "#6b7280",
                          fontFamily: "'Open Sans', sans-serif",
                          borderLeft: "2px solid rgba(220,38,38,0.2)",
                          marginBottom: 2,
                          transition: "color 0.2s, background 0.2s",
                        }}
                        onClick={() => setMobileOpen(false)}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = "#dc2626";
                          e.currentTarget.style.background = "rgba(254,226,226,0.3)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = "#6b7280";
                          e.currentTarget.style.background = "transparent";
                        }}
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            <Link
              to="/contact"
              className="cta-btn mobile-cta"
              style={{ display: "block", textAlign: "center", marginTop: 16, animation: mobileOpen ? "mobileSlideIn 0.4s cubic-bezier(0.34, 1.2, 0.64, 1) 0.28s both" : "none" }}
              onClick={() => setMobileOpen(false)}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </nav>

      {/* Spacer */}
      <div style={{ height: 72 }} />
    </>
  );
}