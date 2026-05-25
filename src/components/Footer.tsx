import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-brown-dark text-white relative select-none" id="footer">
      
      {/* Upper footer golden trim line */}
      <div className="h-1 bg-gradient-to-r from-gold-primary via-gold-light to-gold-primary" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          
          {/* Column 1: Custom Branding house logo + Slogan */}
          <div className="lg:col-span-5 space-y-4">
            <div
              className="flex items-center space-x-3 cursor-pointer"
              onClick={() => handleScrollTo('hero')}
              id="footer-brand"
            >
              {/* White overlay SVG Overlapping Houses */}
              <div className="w-12 h-12 flex-shrink-0">
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-full"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Back house - white styled with gray opacity */}
                  <path
                    d="M15 50 L15 80 L55 80 L55 58 L35 58 L35 50 Z"
                    stroke="#D4AF37"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10 50 L35 25 L60 50"
                    stroke="#D4AF37"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  
                  {/* Front House - pure white highlight */}
                  <path
                    d="M40 40 L80 40 L80 85 L40 85 Z"
                    fill="#2A2200"
                    stroke="#FFFFFF"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M33 40 L60 15 L87 40"
                    stroke="#FFFFFF"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  
                  {/* Base floor */}
                  <line
                    x1="5"
                    y1="85"
                    x2="95"
                    y2="85"
                    stroke="#D4AF37"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-lg font-black tracking-tight uppercase text-white">
                  Projeto
                </span>
                <span className="font-montserrat text-[10px] font-bold text-gold-light tracking-widest uppercase">
                  Para Tua Casa
                </span>
              </div>
            </div>

            <p className="font-sans text-sm text-stone-300 leading-relaxed max-w-sm">
              &ldquo;Transformamos ideias em projetos prontos para construir&rdquo; — maquetes em 3D realistas, projetos de estruturas, eletricidade, e águas na Matola, Moçambique.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-montserrat text-xs font-black uppercase tracking-widest text-gold-light">
              Navegação Rápida
            </h4>
            
            <ul className="space-y-2.5 font-montserrat text-xs font-bold uppercase tracking-wider text-stone-300" id="footer-links">
              <li>
                <button
                  onClick={() => handleScrollTo('hero')}
                  className="hover:text-gold-light transition-colors cursor-pointer flex items-center space-x-1"
                >
                  <span>Início</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo('servicos')}
                  className="hover:text-gold-light transition-colors cursor-pointer flex items-center space-x-1"
                >
                  <span>Serviços Principais</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo('projetos')}
                  className="hover:text-gold-light transition-colors cursor-pointer flex items-center space-x-1"
                >
                  <span>Portfólio / Projetos</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo('sobre')}
                  className="hover:text-gold-light transition-colors cursor-pointer flex items-center space-x-1"
                >
                  <span>Sobre Nós</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo('processo')}
                  className="hover:text-gold-light transition-colors cursor-pointer flex items-center space-x-1"
                >
                  <span>Como Funciona</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollTo('contacto')}
                  className="hover:text-gold-light transition-colors cursor-pointer flex items-center space-x-1 animate-pulse"
                >
                  <span className="border-b border-dashed border-gold-light">Pedir Orçamento</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="lg:col-span-4 space-y-4" id="footer-contact-column">
            <h4 className="font-montserrat text-xs font-black uppercase tracking-widest text-gold-light">
              Sede e Coordenadas
            </h4>
            
            <ul className="space-y-3 font-sans text-sm text-stone-300" id="footer-details">
              <li className="flex items-start">
                <span className="text-gold-light font-bold mr-2">📍</span>
                <span>Matola C700, Matola, Moçambique</span>
              </li>
              <li className="flex items-center">
                <span className="text-gold-light font-bold mr-2">📞</span>
                <span>+258 834 666 316</span>
              </li>
              <li className="flex items-center">
                <span className="text-gold-light font-bold mr-2">💬</span>
                <span>Fale connosco 24 horas por dia via WhatsApp.</span>
              </li>
              <li className="inline-block mt-2">
                <a
                  href="https://wa.me/258834666316"
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="inline-flex items-center space-x-1 text-xs font-montserrat font-bold text-gold-light hover:text-white transition-colors uppercase tracking-widest"
                >
                  <span>Ir para chat oficial</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Gold Separator Line above the copyright notices */}
        <div className="border-t border-gold-light/20 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-stone-300">
          <p id="copyright-notice">
            © 2025 Projeto para Tua Casa. Todos os direitos reservados. Matola, Moçambique.
          </p>
          <p className="text-[10px] text-stone-400">
            Design Acolhedor de Habitações • Sonhe, Desenhe e Construa.
          </p>
        </div>

      </div>
    </footer>
  );
}
