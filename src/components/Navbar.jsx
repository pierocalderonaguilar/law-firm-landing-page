import React, { useState, useEffect } from 'react';
import { Menu, X, Scale } from 'lucide-react';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#" className="navbar-logo">
          <Scale size={28} className="logo-icon" />
          <span className="logo-text">LexNova</span>
        </a>

        {/* Desktop Menu */}
        <div className="navbar-links desktop-only">
          <a href="#servicios">Servicios</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#equipo">Equipo Legal</a>
          <a href="#blog">Blog</a>
          <a href="#contacto" className="btn btn-primary">Consulta Gratis</a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="mobile-toggle mobile-only" onClick={toggleMenu} aria-label="Toggle menu">
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <a href="#servicios" onClick={toggleMenu}>Servicios</a>
        <a href="#nosotros" onClick={toggleMenu}>Nosotros</a>
        <a href="#equipo" onClick={toggleMenu}>Equipo Legal</a>
        <a href="#blog" onClick={toggleMenu}>Blog</a>
        <a href="#contacto" className="btn btn-primary" onClick={toggleMenu}>Consulta Gratis</a>
      </div>
    </nav>
  );
};

export default Navbar;
