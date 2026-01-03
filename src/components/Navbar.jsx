import React from 'react';

const Navbar = () => {
  return (
    <nav className="glass nav">
      <span className="logo">KK</span>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
        <a className="resume-btn" href="/Komaldeep_RESUME.pdf" download>
          Resume
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
