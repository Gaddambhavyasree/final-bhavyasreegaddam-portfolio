import React from "react";
import "./navbar.css";

const Navbar = () => {
  // FIX: smooth scroll with scroll-padding-top already handles offset via CSS
  const handleNav = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="navbar">
      <h4 className="logo">Bhavya</h4>

      <div className="nav-links">
        <a href="#home"           onClick={(e) => handleNav(e, "home")}>Home</a>
        <a href="#about"          onClick={(e) => handleNav(e, "about")}>About</a>
        <a href="#skills"         onClick={(e) => handleNav(e, "skills")}>Skills</a>
        <a href="#projects"       onClick={(e) => handleNav(e, "projects")}>Projects</a>
        <a href="#experience"     onClick={(e) => handleNav(e, "experience")}>Experience</a>
        <a href="#certifications" onClick={(e) => handleNav(e, "certifications")}>Certifications</a>
        <a href="#contact"        onClick={(e) => handleNav(e, "contact")}>Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;
