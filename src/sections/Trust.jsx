import React from 'react';
import { Quote, BriefcaseBusiness } from 'lucide-react';
import '../styles/Trust.css';

const successCases = [
  {
    title: 'Fusión de Líderes Retail',
    description: 'Asesoramiento integral en la fusión de dos de las cadenas retail más grandes del Perú, estructurando la operación por $150M.',
    category: 'M&A Corporativo'
  },
  {
    title: 'Desarrollo Megapuerto',
    description: 'Saneamiento legal y estructuración de contratos de concesión para uno de los proyectos logísticos más importantes del Pacífico Sur.',
    category: 'Infraestructura'
  },
  {
    title: 'Resolución Arbitral Internacional',
    description: 'Defensa exitosa de empresa minera en arbitraje internacional CIADI, evitando contingencias por $300M.',
    category: 'Litigios y Arbitraje'
  }
];

const testimonials = [
  {
    quote: "LexNova ha sido fundamental para la expansión de nuestras operaciones en la región andina. Su nivel de expertise corporativo es inigualable.",
    author: "Ricardo Vargas",
    position: "CEO, Grupo Inversor Sur"
  },
  {
    quote: "Encontramos en su equipo no solo abogados, sino verdaderos aliados estratégicos que entienden nuestro negocio y previenen contingencias.",
    author: "María del Carmen Silva",
    position: "Directora de RRHH, TechCorp Perú"
  }
];

const Trust = () => {
  return (
    <>
      <section className="section bg-light" id="casos">
        <div className="container">
          <h2 className="section-title">Casos de Éxito</h2>
          <div className="cases-grid">
            {successCases.map((item, index) => (
              <div className="case-card" key={index}>
                <BriefcaseBusiness className="case-icon" size={32} />
                <span className="case-category">{item.category}</span>
                <h3 className="case-title">{item.title}</h3>
                <p className="case-description">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section testimonials-section" id="testimonios">
        <div className="testimonials-overlay"></div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <h2 className="section-title text-white" style={{ color: '#fff' }}>Lo que dicen nuestros clientes</h2>
          <div className="testimonials-grid">
            {testimonials.map((item, index) => (
              <div className="testimonial-card" key={index}>
                <Quote className="quote-icon" size={40} />
                <p className="testimonial-quote">"{item.quote}"</p>
                <div className="testimonial-author">
                  <h4>{item.author}</h4>
                  <span>{item.position}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Trust;
