import React from 'react';
import { Vote } from 'lucide-react';

const Header = () => {
  return (
    <header className="site-header">
      <nav className="nav container">
        <div className="logo">
          <Vote size={28} className="logo-icon" />
          <span className="logo-text">ELECASSIST</span>
        </div>
        <ul className="nav-links">
          <li><a href="#assistant" className="nav-link">Assistant</a></li>
          <li><a href="#process" className="nav-link">Process</a></li>
          <li><a href="#timeline" className="nav-link">Timeline</a></li>
          <li><a href="#lookup" className="nav-link">Lookup</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
