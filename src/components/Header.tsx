"use client";

import { useEffect, useState } from "react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    // Section Observer to highlight active link
    const sections = document.querySelectorAll("section[id]");
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.getAttribute("id") || "");
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: "-20% 0px -60% 0px",
      }
    );

    sections.forEach((sec) => navObserver.observe(sec));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      navObserver.disconnect();
    };
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(prev => !prev);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#ai-integration", label: "AI Twin" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Journey" },
    { href: "#credentials", label: "Credentials" },
  ];

  return (
    <>
      <header className={isScrolled ? "scrolled" : ""}>
        <div className="nav-container">
          <a href="#" className="logo">
            <div className="logo-symbol">P</div>
            <span>PRAMOD.DEV</span>
          </a>
          <nav className="nav-menu">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link ${activeSection === link.href.substring(1) ? "active" : ""}`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="glass-badge nav-cta">
            <span className="text-gradient-cyan">Let's Talk</span>
          </a>
          <button
            className={`mobile-menu-btn ${mobileMenuOpen ? "active" : ""}`}
            id="mobile-menu-btn"
            onClick={toggleMobileMenu}
            aria-label="Toggle Navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <div className={`mobile-nav ${mobileMenuOpen ? "active" : ""}`} id="mobile-nav">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="nav-link"
            onClick={closeMobileMenu}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          className="glass-badge"
          style={{ marginTop: 16 }}
          onClick={closeMobileMenu}
        >
          <span className="text-gradient-cyan">Let's Talk</span>
        </a>
      </div>
    </>
  );
}
