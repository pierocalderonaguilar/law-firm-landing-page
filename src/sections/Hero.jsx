import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="inicio">
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <h1 className="hero-title fade-in-up">
          Excelencia Legal para el Mundo Corporativo
        </h1>
        <p className="hero-subtitle fade-in-up" style={{ animationDelay: '0.2s' }}>
          Asesoría legal estratégica y especializada en derecho corporativo, laboral e inmobiliario en Lima.
        </p>
        <div className="hero-actions fade-in-up" style={{ animationDelay: '0.4s' }}>
          <a href="#contacto" className="btn btn-primary">Agendar Consulta</a>
          <a href="#servicios" className="btn btn-outline">Conoce Nuestros Servicios</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
