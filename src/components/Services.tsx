import { useState } from 'react';
import { Home, Hammer, Ruler, HardHat, Leaf, ClipboardCheck, ArrowUpRight, X } from 'lucide-react';
import { SERVICES } from '../data';
import { Service } from '../types';

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Map icons from string to physical Lucide icon component
  const getIcon = (name: string) => {
    switch (name) {
      case 'Home':
        return <Home className="h-9 w-9 text-gold-primary group-hover:text-gold-light transition-colors" />;
      case 'Hammer':
        return <Hammer className="h-9 w-9 text-gold-primary group-hover:text-gold-light transition-colors" />;
      case 'Ruler':
        return <Ruler className="h-9 w-9 text-gold-primary group-hover:text-gold-light transition-colors" />;
      case 'HardHat':
        return <HardHat className="h-9 w-9 text-gold-primary group-hover:text-gold-light transition-colors" />;
      case 'Leaf':
        return <Leaf className="h-9 w-9 text-gold-primary group-hover:text-gold-light transition-colors" />;
      case 'ClipboardCheck':
        return <ClipboardCheck className="h-9 w-9 text-gold-primary group-hover:text-gold-light transition-colors" />;
      default:
        return <Home className="h-9 w-9 text-gold-primary" />;
    }
  };

  return (
    <section className="py-20 sm:py-28 bg-white" id="servicos">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Centered Title Section */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <span className="font-montserrat text-xs sm:text-sm font-extrabold tracking-widest text-gold-primary uppercase">
            Nossos Serviços
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-dark mt-2 tracking-tight">
            Tudo o Que Precisa Num Só Lugar
          </h2>
          <div className="w-16 h-1 bg-gold-primary mx-auto mt-4" />
          <p className="mt-4 text-stone-500 text-sm sm:text-base font-sans leading-relaxed">
            Oferecemos soluções integradas que cobrem desde a perspetiva inicial em modelo 3D até aos desenhos e acompanhamento executivo rigoroso da obra.
          </p>
        </div>

        {/* Services Grid (3 columns desktop, responsive layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="services-grid">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="group bg-white border border-stone-bege/50 rounded-xl p-8 transition-all duration-300 hover:-translate-y-2 hover:bg-gold-soft/10 hover:border-gold-primary/70 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_35px_rgba(184,150,12,0.12)] cursor-pointer flex flex-col justify-between"
              id={`service-card-${service.id}`}
            >
              <div>
                {/* Custom Big Icon on Top */}
                <div className="inline-flex items-center justify-center p-4 bg-gray-light rounded-2xl mb-6 transition-colors duration-300 group-hover:bg-white group-hover:shadow-[0_5px_15px_rgba(184,150,12,0.15)]">
                  {getIcon(service.iconName)}
                </div>

                <h3 className="font-serif text-xl font-bold text-gray-dark mb-3 group-hover:text-gold-primary transition-colors leading-tight">
                  {service.title}
                </h3>

                <p className="font-sans text-sm text-stone-500 leading-relaxed font-normal mb-6">
                  {service.description}
                </p>
              </div>

              {/* Read more triggers */}
              <div className="flex items-center space-x-1.5 text-xs font-montserrat font-extrabold tracking-wider text-gold-primary group-hover:text-gold-light transition-colors uppercase pt-2">
                <span>Ver Detalhes</span>
                <ArrowUpRight className="h-4 w-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Service Detail Modal/Slide-over */}
        {selectedService && (
          <div className="fixed inset-0 bg-gray-dark/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fade-in" id="service-modal-overlay">
            <div className="bg-white rounded-2xl w-full max-w-lg md:max-w-xl shadow-[0_25px_50px_-12px_rgba(184,150,12,0.25)] border-3 border-gold-primary overflow-hidden relative transform duration-300 scale-100 animate-scale-up" id="service-modal-content">
              
              {/* Gold Top Banner decor */}
              <div className="h-3 bg-gradient-to-r from-gold-primary via-gold-light to-gold-primary" />
              
              {/* Close button with circular gold border */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-5 right-5 text-gray-medium hover:text-gold-primary bg-gray-light hover:bg-gold-soft/40 rounded-full p-2 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="p-3.5 bg-gold-soft/30 rounded-full" id="service-modal-icon">
                    {getIcon(selectedService.iconName)}
                  </div>
                  <div>
                    <span className="text-[10px] font-montserrat font-extrabold text-gold-primary tracking-widest uppercase">
                      Serviço Oficial Matola
                    </span>
                    <h3 className="font-serif text-2xl font-black text-gray-dark leading-tight">
                      {selectedService.title}
                    </h3>
                  </div>
                </div>

                <div className="w-full h-[1px] bg-stone-bege my-4" />

                <div className="prose prose-sm text-stone-600 font-sans leading-relaxed">
                  <strong className="text-gray-dark block text-base mb-3 leading-snug">
                    {selectedService.description}
                  </strong>
                  <p className="text-sm">
                    {selectedService.longDescription}
                  </p>
                </div>

                {/* Sub-CTA within Modal */}
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-light/60 p-4 rounded-xl border border-stone-bege/50">
                  <div className="text-center sm:text-left">
                    <p className="text-[10px] font-montserrat font-extrabold tracking-wider uppercase text-gray-medium">
                      Início Rápido
                    </p>
                    <p className="text-xs font-semibold text-gray-dark">
                      Fale connosco para ajustar este serviço à sua ideia.
                    </p>
                  </div>
                  
                  <a
                    href={`https://wa.me/258834666316?text=Olá!%20Gostaria%20de%20saber%20mais%20detalhes%20sobre%20o%20serviço%3A%20${encodeURIComponent(selectedService.title)}`}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="w-full sm:w-auto text-center bg-gold-primary hover:bg-gold-light text-white font-montserrat font-extrabold text-xs tracking-wider uppercase px-5 py-3 rounded-lg shadow-sm hover:shadow-md transition-all whitespace-nowrap"
                  >
                    Falar no WhatsApp
                  </a>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
