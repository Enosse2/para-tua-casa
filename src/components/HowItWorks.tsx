import { PhoneCall, ClipboardList, Ruler, HardHat } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      step: '01',
      icon: <PhoneCall className="h-6 w-6 text-gold-primary" />,
      title: 'Fale Connosco',
      subtitle: '(WhatsApp)',
      desc: 'Diga um simples "Olá" no nosso WhatsApp oficial. O nosso primeiro contacto é ágil e acolhedor.',
    },
    {
      step: '02',
      icon: <ClipboardList className="h-6 w-6 text-gold-primary" />,
      title: 'Conta-nos a Sua Ideia',
      subtitle: 'Definição do escopo',
      desc: 'Diga-nos onde é o seu terreno na Matola e o que imagina (tamanho, estilo de cozinha, suítes, quartos).',
    },
    {
      step: '03',
      icon: <Ruler className="h-6 w-6 text-gold-primary" />,
      title: 'Receba o Projeto',
      subtitle: 'Maquetes e plantas',
      desc: 'Criamos as maquetes 3D realistas e todas as plantas estruturais prontas já assinadas por engenheiros.',
    },
    {
      step: '04',
      icon: <HardHat className="h-6 w-6 text-gold-primary" />,
      title: 'Comece a Construir',
      subtitle: 'Sucesso garantido',
      desc: 'Com as plantas nas mãos e o nosso acompanhamento, a sua construção arranca segura, rápida e sem percalços.',
    },
  ];

  return (
    <section
      className="py-20 sm:py-28 bg-gradient-to-br from-gold-primary via-gold-light to-gold-primary/90 text-white relative overflow-hidden"
      id="processo"
    >
      {/* Decorative vector overlays */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-32 -translate-y-32 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-48 translate-y-48 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header containing Contrast White Styles */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-24">
          <span className="font-montserrat text-xs sm:text-sm font-extrabold tracking-widest text-stone-200 uppercase">
            Passo a Passo Simples
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-2 tracking-tight">
            Como Transformamos Ideias Em Realidade
          </h2>
          <div className="w-16 h-1 bg-white mx-auto mt-4" />
          <p className="mt-4 text-stone-100/90 text-sm font-sans">
            Sem tempo a perder. Nosso processo é estruturado e transparente do início à entrega das chaves técnicas.
          </p>
        </div>

        {/* Horizontal Steps container connected by white dashed lines */}
        <div className="relative" id="steps-row">
          {/* Horizontal dotted connection vector (visible on desktop) */}
          <div className="hidden lg:block absolute top-[43px] left-28 right-28 h-[3px] border-t-2 border-dashed border-white/50 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-8 relative z-10">
            {steps.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center group transition-all duration-300 transform hover:scale-[1.03]"
                id={`step-node-${idx}`}
              >
                {/* Overlaid Number and Icon Container */}
                <div className="relative mb-6">
                  {/* Circle number button */}
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center p-4 shadow-xl border border-stone-bege relative group-hover:shadow-2xl z-10 transition-transform duration-300 group-hover:rotate-6">
                    {item.icon}
                  </div>
                  
                  {/* Little absolute gold steps label */}
                  <div className="absolute -top-1 -right-1 bg-white font-montserrat font-black text-xs text-gold-primary rounded-full w-7 h-7 flex items-center justify-center border-2 border-gold-light shadow-md z-20">
                    {item.step}
                  </div>
                </div>

                {/* Step Title details */}
                <h3 className="font-montserrat text-lg sm:text-xl font-bold tracking-tight text-white uppercase min-h-[30px]">
                  {item.title}
                </h3>
                <span className="text-xs font-montserrat font-bold tracking-widest text-stone-200/80 uppercase block mb-3 leading-none">
                  {item.subtitle}
                </span>

                <p className="font-sans text-sm text-stone-100/90 max-w-xs leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Step-by-step footer actions */}
        <div className="mt-16 sm:mt-20 text-center">
          <a
            href="https://wa.me/258834666316?text=Olá!%20Adoraria%20saber%20como%20dar%20o%20primeiro%20passo%20no%20meu%20projeto%20com%20vocês."
            target="_blank"
            referrerPolicy="no-referrer"
            className="shimmer-btn inline-flex items-center justify-center space-x-2 bg-white text-gold-primary hover:bg-stone-50 font-montserrat font-black text-xs sm:text-sm tracking-wider uppercase px-8 py-4.5 rounded-full shadow-2xl transition-all"
          >
            <span>💬 Começar o Meu Projeto Agora</span>
          </a>
        </div>

      </div>
    </section>
  );
}
