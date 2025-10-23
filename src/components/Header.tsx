import React, { useState } from 'react';
import '../styles/components.css';

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="/">
          <div className="logo">AN</div>
          <div className="brand-text">
            <strong className="brand-title">THE AURA NETWORK</strong>
            <small className="brand-sub">Creators • Courses • Community</small>
          </div>
        </a>
        <nav className="main-nav">
          <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? 'Close' : 'Menu'}
          </button>
          <ul className={`nav-list ${menuOpen ? 'open' : ''}`}>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/brands">Brands</a></li>
            <li><a href="/learn">Learn</a></li>
            <li><a href="/work-with-me">Work With Me</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
