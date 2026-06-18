import React from 'react';
import { Award, Clock, Globe, ShieldCheck } from 'lucide-react';
import '../styles/About.css';

const About = () => {
  return (
    <section className="section" id="nosotros">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <h2 className="section-title" style={{ textAlign: 'left' }}>Por Qué Elegirnos</h2>
            <p className="about-lead">
              Más de 20 años defendiendo los intereses corporativos de las empresas líderes en el Perú y Latinoamérica.
            </p>
            <p className="about-text">
              LexNova se distingue por su enfoque estratégico, preventivo y resolutivo. Nuestro equipo de abogados corporativos en Lima ofrece un servicio boutique altamente personalizado, combinando rigor académico con pragmatismo comercial.
            </p>
            
            <div className="features-list">
              <div className="feature-item">
                <ShieldCheck className="feature-icon" />
                <div>
                  <h4>Seguridad Jurídica</h4>
                  <p>Blindaje legal integral para sus operaciones comerciales.</p>
                </div>
              </div>
              <div className="feature-item">
                <Globe className="feature-icon" />
                <div>
                  <h4>Estándar Internacional</h4>
                  <p>Asesoría alineada con las mejores prácticas globales.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-image-container">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Oficina moderna LexNova" 
              className="about-image"
            />
            <div className="experience-badge">
              <span className="years">20+</span>
              <span className="text">Años de<br/>Experiencia</span>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-container">
          <div className="stat-item">
            <h3 className="stat-number">98%</h3>
            <p className="stat-label">Casos de Éxito</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-number">500+</h3>
            <p className="stat-label">Empresas Asesoradas</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-number">$2B+</h3>
            <p className="stat-label">Transacciones Estructuradas</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-number">24/7</h3>
            <p className="stat-label">Atención Prioritaria</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
