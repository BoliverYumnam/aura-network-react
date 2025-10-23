import React, { useState, useEffect } from 'react';
import '../styles/components.css';

const BREAKPOINT = 768; // keep in sync with CSS media query

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    const handleResize = () => {
      // when resizing to desktop, ensure mobile menu is closed
      if (window.innerWidth >= BREAKPOINT && menuOpen) setMenuOpen(false);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  // close menu when clicking a link (mobile-friendly)
  const handleLinkClick = () => {
    if (menuOpen) setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Main Navigation">
      <div className="container navbar-inner">
        {/* Logo + Brand */}
        <a className="brand" href="/" onClick={handleLinkClick}>
          <div className="logo">AN</div>
          <div className="brand-text">
            <strong className="brand-title">THE AURA NETWORK</strong>
            <small className="brand-sub">Creators • Courses • Community</small>
          </div>
        </a>

        {/* Hamburger / Mobile Menu */}
        <button
          className={`nav-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen((s) => !s)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className="hamburger-line line1"></span>
          <span className="hamburger-line line2"></span>
          <span className="hamburger-line line3"></span>
        </button>

        {/* Nav Links */}
        <ul className={`nav-list ${menuOpen ? 'open' : ''}`}>
          <li><a href="/" onClick={handleLinkClick}>Home</a></li>
          <li><a href="/about" onClick={handleLinkClick}>About</a></li>
          <li><a href="/brands" onClick={handleLinkClick}>Brands</a></li>
          <li><a href="/learn" onClick={handleLinkClick}>Learn</a></li>
          <li><a href="/work-with-me" onClick={handleLinkClick}>Work With Me</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
