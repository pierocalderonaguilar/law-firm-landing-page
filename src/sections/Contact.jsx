import React, { useState } from 'react';
import { MapPin, Phone, Mail, Calendar as CalendarIcon } from 'lucide-react';
import '../styles/Contact.css';

const Contact = () => {
  const [formStatus, setFormStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  return (
    <section className="section bg-light" id="contacto">
      <div className="container">
        <h2 className="section-title">Contáctenos</h2>
        
        <div className="contact-grid">
          {/* Contact Info & Map */}
          <div className="contact-info">
            <h3 className="contact-subtitle">Información Corporativa</h3>
            <div className="info-list">
              <div className="info-item">
                <MapPin className="info-icon" />
                <div>
                  <h4>Dirección</h4>
                  <p>Av. Víctor Andrés Belaúnde 147, San Isidro, Lima, Perú</p>
                </div>
              </div>
              <div className="info-item">
                <Phone className="info-icon" />
                <div>
                  <h4>Teléfono</h4>
                  <p>+51 1 555 1234</p>
                </div>
              </div>
              <div className="info-item">
                <Mail className="info-icon" />
                <div>
                  <h4>Email</h4>
                  <p>contacto@lexnova.pe</p>
                </div>
              </div>
            </div>
            
            <div className="map-container">
              {/* Mockup Map */}
              <div className="map-placeholder">
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Mapa de ubicación" />
                <div className="map-overlay">
                  <span className="btn btn-primary">Ver en Google Maps</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form & Calendar Mock */}
          <div className="contact-actions">
            <div className="action-tabs">
              <div className="tab active">Enviar Mensaje</div>
              <div className="tab">Agendar Reunión</div>
            </div>
            
            <div className="form-container">
              {formStatus === 'success' ? (
                <div className="success-message">
                  <h4>¡Mensaje Enviado!</h4>
                  <p>Un abogado de nuestro equipo se contactará con usted a la brevedad.</p>
                  <button className="btn btn-outline" onClick={() => setFormStatus('idle')}>Enviar otro mensaje</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name">Nombre Completo / Empresa</label>
                    <input type="text" id="name" required placeholder="Ej. Juan Pérez / Empresa S.A." />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Correo Electrónico</label>
                    <input type="email" id="email" required placeholder="correo@empresa.com" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="service">Servicio de Interés</label>
                    <select id="service">
                      <option>Derecho Corporativo</option>
                      <option>Derecho Laboral</option>
                      <option>Derecho Inmobiliario</option>
                      <option>Otro</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Mensaje</label>
                    <textarea id="message" rows="4" required placeholder="¿En qué podemos ayudarle?"></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary submit-btn" disabled={formStatus === 'submitting'}>
                    {formStatus === 'submitting' ? 'Enviando...' : 'Enviar Consulta'}
                  </button>
                </form>
              )}
            </div>

            {/* Mock Calendar UI (Hidden by default in this implementation, but structured for tab switching) */}
            <div className="calendar-mockup" style={{ display: 'none' }}>
              <div className="calendar-header">
                <CalendarIcon size={24} />
                <h4>Seleccione fecha y hora</h4>
              </div>
              <div className="calendar-grid">
                {/* Fake calendar days */}
                {[...Array(14)].map((_, i) => (
                  <div key={i} className={`calendar-day ${i === 3 ? 'selected' : ''} ${i < 2 ? 'disabled' : ''}`}>
                    {i + 1}
                  </div>
                ))}
              </div>
              <div className="time-slots">
                <span className="time-slot">09:00 AM</span>
                <span className="time-slot selected">11:00 AM</span>
                <span className="time-slot">03:00 PM</span>
              </div>
              <button className="btn btn-primary w-100">Confirmar Cita</button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
