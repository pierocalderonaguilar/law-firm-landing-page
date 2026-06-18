import React from 'react';
import { Briefcase, Users, Home, Shield, FileText, Landmark } from 'lucide-react';
import '../styles/Services.css';

const servicesData = [
  {
    icon: <Briefcase size={40} />,
    title: 'Derecho Corporativo',
    description: 'Asesoría legal empresarial en Lima. Constitución de empresas, fusiones, adquisiciones y gobierno corporativo.'
  },
  {
    icon: <Users size={40} />,
    title: 'Derecho Laboral',
    description: 'Abogados laborales en Perú. Gestión de contratos, prevención de conflictos y representación en litigios.'
  },
  {
    icon: <Home size={40} />,
    title: 'Derecho Inmobiliario',
    description: 'Abogados inmobiliarios en Lima. Saneamiento legal, estructuración de proyectos y contratos de construcción.'
  },
  {
    icon: <Shield size={40} />,
    title: 'Propiedad Intelectual',
    description: 'Protección de marcas, patentes y derechos de autor a nivel nacional e internacional.'
  },
  {
    icon: <FileText size={40} />,
    title: 'Contratos Comerciales',
    description: 'Redacción y negociación de contratos comerciales complejos para blindar sus operaciones.'
  },
  {
    icon: <Landmark size={40} />,
    title: 'Resolución de Conflictos',
    description: 'Representación experta en arbitrajes y litigios judiciales de alta complejidad.'
  }
];

const Services = () => {
  return (
    <section className="section bg-light" id="servicios">
      <div className="container">
        <h2 className="section-title">Áreas de Práctica</h2>
        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
