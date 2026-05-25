import { Home, Zap, MessageCircle } from 'lucide-react';

export default function ValueProp() {
  const pillars = [
    {
      icon: <Home className="h-8 w-8 text-gold-primary" />,
      title: 'Projeto Completo',
      subtitle: 'Da planta ao projeto estrutural',
      desc: 'Tudo incluso. Entregamos a arquitetura 3D, estrutura de betão armado, redes hidráulicas (águas e esgotos) e projeto solar/elétrico prontinho.',
    },
    {
      icon: <Zap className="h-8 w-8 text-gold-primary" />,
      title: 'Rapidez Extrema',
      subtitle: 'Iniciamos o projeto sem demoras',
      desc: 'Valorizamos o seu tempo. Se já tem o terreno ou quer avançar, o nosso fluxo é digital e otimizado, sem burocracias ou filas de espera desnecessárias.',
    },
    {
      icon: <MessageCircle className="h-8 w-8 text-gold-primary" />,
      title: 'Suporte Directo',
      subtitle: 'Acompanhamento contínuo no WhatsApp',
      desc: 'Esclareça dúvidas operacionais na hora. Criamos um grupo exclusivo para partilhar croquis, maquetes, aprovações e responder imediatamente.',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white relative z-30" id="pilares">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Subtle Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="font-montserrat text-xs sm:text-sm font-extrabold tracking-widest text-gold-primary uppercase">
            A Nossa Garantia
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-dark mt-2 tracking-tight">
            Porquê Escolher-nos Para Desegnar o Seu Lar?
          </h2>
          <div className="w-16 h-1 bg-gold-primary mx-auto mt-4" />
        </div>

        {/* 3 cards horizontal grid with gold top borders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, i) => (
            <div
              key={i}
              className="bg-white border border-stone-bege/60 rounded-xl p-8 shadow-[0_8px_30px_rgba(184,150,12,0.08)] hover:shadow-[0_12px_45px_rgba(184,150,12,0.16)] transition-all duration-300 hover:-translate-y-1.5 border-t-[3.5px] border-t-gold-primary relative flex flex-col justify-between"
              id={`pillar-card-${i}`}
            >
              <div>
                {/* Gold Circle Containing Icon */}
                <div className="inline-flex items-center justify-center p-3.5 bg-gold-soft/40 rounded-full mb-6">
                  {pillar.icon}
                </div>

                <div className="mb-4">
                  <h3 className="font-montserrat text-lg font-bold text-gray-dark uppercase tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="font-sans text-xs text-gold-primary font-bold uppercase tracking-widest mt-0.5">
                    {pillar.subtitle}
                  </p>
                </div>

                <p className="font-sans text-sm text-gray-600 leading-relaxed font-normal">
                  {pillar.desc}
                </p>
              </div>

              {/* Decorative mini bottom link */}
              <div className="mt-8 flex items-center text-xs font-montserrat font-extrabold tracking-wider text-gold-primary hover:text-gold-light transition-colors uppercase cursor-pointer">
                <span>Saber Mais</span>
                <span className="ml-1 text-sm">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
