import React from 'react';
import { ArrowRight } from 'lucide-react';
import '../styles/Blog.css';

const blogPosts = [
  {
    title: 'Nuevas regulaciones laborales para el trabajo remoto en Perú 2026',
    category: 'Derecho Laboral',
    date: '15 Mayo, 2026',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    excerpt: 'Análisis detallado sobre las recientes modificaciones en la ley de teletrabajo y cómo las empresas deben adaptar sus políticas internas.'
  },
  {
    title: 'Guía legal para fusiones y adquisiciones en el sector inmobiliario',
    category: 'Derecho Corporativo',
    date: '02 Mayo, 2026',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    excerpt: 'Aspectos clave y contingencias a evaluar antes de estructurar una operación de M&A en el mercado inmobiliario limeño.'
  },
  {
    title: 'Impacto de la Inteligencia Artificial en la Propiedad Intelectual',
    category: 'Propiedad Intelectual',
    date: '18 Abril, 2026',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    excerpt: 'Desafíos legales actuales en la protección de derechos de autor para obras y desarrollos generados por IA.'
  }
];

const Blog = () => {
  return (
    <section className="section bg-light" id="blog">
      <div className="container">
        <h2 className="section-title">Blog Jurídico</h2>
        <div className="blog-grid">
          {blogPosts.map((post, index) => (
            <article className="blog-card" key={index}>
              <div className="blog-image-container">
                <img src={post.image} alt={post.title} className="blog-image" />
                <span className="blog-category">{post.category}</span>
              </div>
              <div className="blog-content">
                <span className="blog-date">{post.date}</span>
                <h3 className="blog-title">{post.title}</h3>
                <p className="blog-excerpt">{post.excerpt}</p>
                <a href="#" className="blog-link">
                  Leer artículo completo <ArrowRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
