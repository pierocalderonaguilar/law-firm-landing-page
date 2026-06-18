import React from 'react';
import { MessageCircle } from 'lucide-react';
import '../styles/FloatingWhatsApp.css';

const FloatingWhatsApp = () => {
  return (
    <a 
      href="https://wa.me/51999999999" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="floating-whatsapp"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={32} color="#ffffff" />
    </a>
  );
};

export default FloatingWhatsApp;
