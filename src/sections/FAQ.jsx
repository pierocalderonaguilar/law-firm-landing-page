import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import '../styles/FAQ.css';

const faqData = [
  {
    question: '¿Qué áreas del derecho corporativo abarcan?',
    answer: 'Cubrimos todas las necesidades legales de una empresa: constitución de sociedades, fusiones y adquisiciones, gobierno corporativo, compliance, contratos comerciales y reestructuración empresarial.'
  },
  {
    question: '¿Cómo funciona la primera consulta de evaluación?',
    answer: 'La primera consulta es una reunión exploratoria (presencial o virtual) donde evaluamos la situación legal de su empresa, identificamos contingencias y proponemos una ruta de acción estratégica sin compromiso.'
  },
  {
    question: '¿Ofrecen asesoría preventiva en material laboral?',
    answer: 'Sí, realizamos auditorías laborales preventivas para asegurar el cumplimiento normativo en Perú y evitar multas de SUNAFIL, así como asesoría en contratación y cese de personal.'
  },
  {
    question: '¿Asesoran a empresas extranjeras que desean invertir en Perú?',
    answer: 'Absolutamente. Tenemos amplia experiencia estructurando la entrada de capital extranjero al país, gestionando temas societarios, tributarios, laborales e inmobiliarios.'
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="section bg-light" id="faq">
      <div className="container">
        <h2 className="section-title">Preguntas Frecuentes</h2>
        <div className="faq-container">
          {faqData.map((faq, index) => (
            <div className={`faq-item ${openIndex === index ? 'active' : ''}`} key={index}>
              <div className="faq-header" onClick={() => toggleFAQ(index)}>
                <h3>{faq.question}</h3>
                {openIndex === index ? <ChevronUp className="faq-icon" /> : <ChevronDown className="faq-icon" />}
              </div>
              <div className="faq-body" style={{ maxHeight: openIndex === index ? '200px' : '0' }}>
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
