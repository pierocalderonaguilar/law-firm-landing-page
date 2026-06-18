import React from 'react';
import { Scale, Link, Share2, Globe } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="footer-logo">
              <Scale size={32} />
              <span>LexNova</span>
            </a>
            <p className="footer-desc">
              Firma boutique especializada en derecho corporativo, laboral e inmobiliario. Brindamos soluciones legales estratégicas para el sector empresarial en el Perú y a nivel internacional.
            </p>
            <div className="social-links">
              <a href="#" aria-label="LinkedIn"><Link size={20} /></a>
              <a href="#" aria-label="Twitter"><Share2 size={20} /></a>
              <a href="#" aria-label="Facebook"><Globe size={20} /></a>
            </div>
          </div>

          <div className="footer-links">
            <h3>Áreas de Práctica</h3>
            <ul>
              <li><a href="#">Derecho Corporativo</a></li>
              <li><a href="#">Derecho Laboral</a></li>
              <li><a href="#">Derecho Inmobiliario</a></li>
              <li><a href="#">Propiedad Intelectual</a></li>
              <li><a href="#">Resolución de Conflictos</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>Nuestra Firma</h3>
            <ul>
              <li><a href="#nosotros">Por qué elegirnos</a></li>
              <li><a href="#equipo">Equipo Legal</a></li>
              <li><a href="#casos">Casos de Éxito</a></li>
              <li><a href="#blog">Blog Jurídico</a></li>
              <li><a href="#contacto">Contacto</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} LexNova Abogados Asociados. Todos los derechos reservados.</p>
          <div className="footer-legal">
            <a href="#">Políticas de Privacidad</a>
            <a href="#">Términos y Condiciones</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
