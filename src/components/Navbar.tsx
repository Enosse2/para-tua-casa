import { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';

interface NavbarProps {
  onOpenBudgetModal: () => void;
}

export default function Navbar({ onOpenBudgetModal }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll to style the navbar dynamically
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { label: 'Início', target: 'hero' },
    { label: 'Serviços', target: 'servicos' },
    { label: 'Projetos', target: 'projetos' },
    { label: 'Sobre Nós', target: 'sobre' },
    { label: 'Como Funciona', target: 'processo' },
    { label: 'Depoimentos', target: 'depoimentos' },
    { label: 'Contactos', target: 'contacto' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 bg-white transition-all duration-300 ${
        scrolled
          ? 'shadow-[0_2px_15px_rgba(184,150,12,0.15)] py-2'
          : 'border-b border-gray-lighter py-4'
      }`}
      id="navbar-container"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* SVG Inline Overlapping Houses Logo */}
          <div
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => scrollToSection('hero')}
            id="brand-logo-container"
          >
            <div className="relative w-12 h-12 flex-shrink-0" id="brand-logo-svg bg-transparent">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Back house - Gray */}
                <path
                  d="M15 50 L15 80 L55 80 L55 58 L35 58 L35 50 Z"
                  stroke="#8A8A8A"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 50 L35 25 L60 50"
                  stroke="#8A8A8A"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                
                {/* Front House - Gold */}
                <path
                  d="M40 40 L80 40 L80 85 L40 85 Z"
                  fill="white"
                  stroke="#B8960C"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M33 40 L60 15 L87 40"
                  stroke="#B8960C"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                
                {/* Base foundation line */}
                <line
                  x1="5"
                  y1="85"
                  x2="95"
                  y2="85"
                  stroke="#3D3D3D"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl font-black text-gold-primary tracking-tight leading-none uppercase">
                Projeto
              </span>
              <span className="font-montserrat text-[10px] sm:text-[11px] font-bold text-gray-dark tracking-widest uppercase">
                Para Tua Casa
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-7" id="navbar-desktop-links">
            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => scrollToSection(link.target)}
                className="font-montserrat text-sm font-semibold text-gray-dark hover:text-gold-primary transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden lg:flex items-center" id="navbar-desktop-cta">
            <button
              onClick={onOpenBudgetModal}
              className="shimmer-btn bg-gold-primary hover:bg-gold-light text-white font-montserrat text-xs sm:text-sm font-bold tracking-wide px-5 py-3 rounded-full transition-all shadow-[0_4px_14px_rgba(184,150,12,0.25)] hover:shadow-[0_6px_20px_rgba(184,150,12,0.4)] cursor-pointer"
              id="cta-budget-nav"
            >
              Pedir Orçamento Grátis
            </button>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex lg:hidden items-center" id="navbar-mobile-toggler">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gold-primary hover:text-gold-light focus:outline-none p-1 cursor-pointer"
            >
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* 2px Gold Bottom Trim */}
      <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-gold-primary via-gold-light to-gold-primary" />

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-stone-bege shadow-xl px-4 py-6 space-y-4 animate-fade-in-down" id="navbar-mobile-drawer">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => scrollToSection(link.target)}
                className="text-left py-2 font-montserrat text-base font-semibold text-gray-dark hover:text-gold-primary transition-colors border-b border-gray-100 pb-1"
              >
                {link.label}
              </button>
            ))}
            
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenBudgetModal();
              }}
              className="w-full text-center shimmer-btn bg-gold-primary hover:bg-gold-light text-white font-montserrat font-bold py-3 px-5 rounded-lg shadow-md transition-all self-center mt-4"
              id="cta-budget-nav-mobile"
            >
              Pedir Orçamento Grátis
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
