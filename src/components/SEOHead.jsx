import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEOHead = ({ title, description, keywords }) => {
  const defaultTitle = "LexNova Abogados Asociados | Estudio Jurídico en Lima";
  const defaultDescription = "Firma de abogados corporativos en Lima, Perú. Especialistas en asesoría legal empresarial, derecho laboral e inmobiliario. Agenda tu consulta.";
  const defaultKeywords = "abogados corporativos en Lima, estudio jurídico Lima, abogados laborales Perú, asesoría legal empresarial, abogados inmobiliarios Lima";

  return (
    <Helmet>
      <title>{title ? `${title} | LexNova` : defaultTitle}</title>
      <meta name="description" content={description || defaultDescription} />
      <meta name="keywords" content={keywords || defaultKeywords} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title || defaultTitle} />
      <meta property="og:description" content={description || defaultDescription} />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:title" content={title || defaultTitle} />
      <meta property="twitter:description" content={description || defaultDescription} />
    </Helmet>
  );
};

export default SEOHead;
