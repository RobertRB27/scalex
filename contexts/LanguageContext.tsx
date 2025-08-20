"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "es";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.services": "Services", 
    "nav.about": "About",
    "nav.benefits": "Benefits",
    "nav.faq": "FAQ",
    "nav.contact": "Contact",
    "nav.getstarted": "Get Started",

    // Hero Section
    "hero.badge": "🚀 Trusted by 500+ Growing Businesses",
    "hero.title1": "Driving Your Business",
    "hero.title2": "with Strategic Solutions",
    "hero.subtitle": "Driving your business with strategic and innovative solutions",
    "hero.description": "We empower small and medium-sized businesses with comprehensive solutions in accounting, procurement, technology, and operations to achieve sustainable growth and operational excellence.",
    "hero.benefit1": "Reduce costs by up to 40%",
    "hero.benefit2": "Increase efficiency by 30%",
    "hero.benefit3": "24/7 expert support",
    "hero.cta1": "Get Started Today",
    "hero.cta2": "Learn More",

    // Services
    "services.title": "Our Services",
    "services.subtitle": "Comprehensive solutions designed to accelerate your business growth and optimize operations across all key areas.",
    "services.accounting.title": "Accounting & Payroll",
    "services.accounting.description": "Comprehensive financial management and payroll processing solutions to keep your business compliant and financially healthy.",
    "services.procurement.title": "Procurement Management",
    "services.procurement.description": "Streamline your supply chain and optimize procurement processes for better cost control and vendor relationships.",
    "services.technology.title": "Strategic Technology",
    "services.technology.description": "Leverage cutting-edge technology solutions to modernize your operations and gain competitive advantages.",
    "services.operations.title": "Operations & Strategy (GEFCO)",
    "services.operations.description": "Optimize your business operations with our proven GEFCO methodology for sustainable growth and efficiency.",

    // Client Logos
    "clients.title": "Trusted by Industry Leaders",
    "clients.subtitle": "Join hundreds of successful companies that have chosen ScaleX Ventures to drive their business transformation.",

    // FAQ
    "faq.title": "Frequently Asked Questions",
    "faq.subtitle": "Get answers to the most common questions about our services, processes, and how we can help transform your business.",

    // Contact
    "contact.title": "Get Started Today",
    "contact.subtitle": "Ready to transform your business? Contact us for a free consultation and discover how ScaleX Ventures can drive your success."
  },
  es: {
    // Navigation
    "nav.home": "Inicio",
    "nav.services": "Servicios",
    "nav.about": "Nosotros", 
    "nav.benefits": "Beneficios",
    "nav.faq": "Preguntas",
    "nav.contact": "Contacto",
    "nav.getstarted": "Comenzar",

    // Hero Section
    "hero.badge": "🚀 Confiado por más de 500 empresas en crecimiento",
    "hero.title1": "Impulsando tu Negocio",
    "hero.title2": "con Soluciones Estratégicas",
    "hero.subtitle": "Impulsando tu negocio con soluciones estratégicas e innovadoras",
    "hero.description": "Empoderamos pequeñas y medianas empresas con soluciones integrales en contabilidad, adquisiciones, tecnología y operaciones para lograr crecimiento sostenible y excelencia operacional.",
    "hero.benefit1": "Reduce costos hasta un 40%",
    "hero.benefit2": "Aumenta eficiencia un 30%",
    "hero.benefit3": "Soporte experto 24/7",
    "hero.cta1": "Comenzar Hoy",
    "hero.cta2": "Saber Más",

    // Services
    "services.title": "Nuestros Servicios",
    "services.subtitle": "Soluciones integrales diseñadas para acelerar el crecimiento de tu negocio y optimizar operaciones en todas las áreas clave.",
    "services.accounting.title": "Contabilidad y Nómina",
    "services.accounting.description": "Soluciones integrales de gestión financiera y procesamiento de nómina para mantener tu negocio cumpliendo normativas y financieramente saludable.",
    "services.procurement.title": "Gestión de Adquisiciones",
    "services.procurement.description": "Optimiza tu cadena de suministro y procesos de adquisiciones para mejor control de costos y relaciones con proveedores.",
    "services.technology.title": "Tecnología Estratégica",
    "services.technology.description": "Aprovecha soluciones tecnológicas de vanguardia para modernizar tus operaciones y obtener ventajas competitivas.",
    "services.operations.title": "Operaciones y Estrategia (GEFCO)",
    "services.operations.description": "Optimiza las operaciones de tu negocio con nuestra metodología GEFCO probada para crecimiento sostenible y eficiencia.",

    // Client Logos
    "clients.title": "Confiado por Líderes de la Industria",
    "clients.subtitle": "Únete a cientos de empresas exitosas que han elegido ScaleX Ventures para impulsar su transformación empresarial.",

    // FAQ
    "faq.title": "Preguntas Frecuentes",
    "faq.subtitle": "Obtén respuestas a las preguntas más comunes sobre nuestros servicios, procesos y cómo podemos ayudar a transformar tu negocio.",

    // Contact
    "contact.title": "Comienza Hoy",
    "contact.subtitle": "¿Listo para transformar tu negocio? Contáctanos para una consulta gratuita y descubre cómo ScaleX Ventures puede impulsar tu éxito."
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as Language;
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === "en" ? "es" : "en");
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}