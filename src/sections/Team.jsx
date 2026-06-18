import React from 'react';
import { Link, Mail } from 'lucide-react';
import '../styles/Team.css';

const teamData = [
  {
    name: 'Carlos Mendoza',
    role: 'Socio Principal - Corporativo',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    bio: 'Especialista en M&A y reestructuración empresarial con más de 20 años de experiencia en el mercado peruano.'
  },
  {
    name: 'Elena Valdez',
    role: 'Socia - Laboral',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    bio: 'Experta en negociaciones colectivas y auditorías preventivas. Reconocida entre los principales abogados laborales de Perú.'
  },
  {
    name: 'Roberto Castillo',
    role: 'Socio - Inmobiliario',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    bio: 'Líder en el saneamiento y estructuración de proyectos de infraestructura y desarrollo urbano en Lima.'
  }
];

const Team = () => {
  return (
    <section className="section" id="equipo">
      <div className="container">
        <h2 className="section-title">Nuestro Equipo Legal</h2>
        <div className="team-grid">
          {teamData.map((member, index) => (
            <div className="team-card" key={index}>
              <div className="team-image-wrapper">
                <img src={member.image} alt={`Retrato de ${member.name}`} className="team-image" />
                <div className="team-social">
                  <a href="#" aria-label="LinkedIn"><Link size={20} /></a>
                  <a href="#" aria-label="Email"><Mail size={20} /></a>
                </div>
              </div>
              <div className="team-info">
                <h3 className="team-name">{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p className="team-bio">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
