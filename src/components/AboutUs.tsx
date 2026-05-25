import { Check } from 'lucide-react';

export default function AboutUs() {
  const bulletPoints = [
    'Projectos residenciais personalizados',
    'Remodelações e ampliações estruturais',
    'Construção rápida e supervisionada',
    'Acompanhamento próximo direto via WhatsApp',
  ];

  return (
    <section className="py-20 sm:py-28 bg-gray-light relative" id="sobre">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          
          {/* Left panel: Architecture Image wrapped in majestic gold borders */}
          <div className="lg:col-span-5 relative" id="about-image-pane">
            <div className="relative group max-w-sm sm:max-w-md mx-auto">
              {/* Outer decorative gold offset box */}
              <div className="absolute -inset-3 rounded-2xl border-3 border-gold-primary translate-x-3 translate-y-3 opacity-60 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300 pointer-events-none" />
              
              {/* Main Image Frame */}
              <div className="rounded-2xl overflow-hidden shadow-[0_15px_35px_rgba(184,150,12,0.2)] border-3 border-gold-primary aspect-4/3 relative z-10 bg-white">
                <img
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80"
                  alt="Construção civil moderna e plantas de arquitetura"
                  loading="lazy"
                  className="w-full h-full object-cover transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Overlaid stats badge */}
              <div className="absolute -bottom-6 -right-3 z-20 bg-white border border-stone-bege p-4 rounded-xl shadow-xl flex items-center space-x-3">
                <div className="text-3xl font-extrabold font-serif text-gold-primary">
                  100%
                </div>
                <div className="text-[10px] font-montserrat font-extrabold text-gray-dark uppercase tracking-widest leading-tight">
                  Moçambicana <br />& Focada na Matola
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Content with 4px vertical brand gold stroke line */}
          <div className="lg:col-span-7 flex flex-col justify-center" id="about-text-pane">
            {/* Section Tag */}
            <span className="font-montserrat text-xs sm:text-sm font-extrabold tracking-widest text-gold-primary uppercase">
              Quem Somos
            </span>
            
            {/* Elegant Header with 4px left-hand border */}
            <div className="border-l-4 border-gold-primary pl-4 sm:pl-6 my-4">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-gray-dark tracking-tight leading-none">
                Transformando o Sonho <br />
                <span className="text-gold-primary">Da Casa Própria</span> Em Matola
              </h2>
            </div>

            {/* Core Story text in Lato */}
            <p className="font-sans text-stone-600 text-base leading-relaxed tracking-wide mb-6">
              A <strong>Projeto para Tua Casa</strong> é uma empresa orgulhosamente moçambicana, especialista no desenvolvimento de projetos de arquitetura e especialidades de engenharia civil. Baseados em <strong>Matola</strong>, compreendemos profundamente as especificações locais, desde os solos aos ventos do vale.
            </p>
            <p className="font-sans text-stone-600 text-sm leading-relaxed mb-8">
              Ajudamos as famílias a dar o passo decisivo para construir ou ampliar o seu imóvel, com soluções que equilibram estética de alto padrão e inteligência de custos. Se já tem terreno connosco tem início imediato, sem esperas burocráticas frustrantes.
            </p>

            {/* Differentiators Bullet Points List with Checkmarks SVG */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="about-differentiators">
              {bulletPoints.map((point, i) => (
                <div key={i} className="flex items-start space-x-3">
                  <div className="mt-1 flex-shrink-0 bg-gold-soft/65 rounded-full p-1 text-gold-primary">
                    <Check className="h-4 w-4 stroke-[3]" />
                  </div>
                  <span className="font-sans text-sm font-semibold text-gray-dark">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* Call to action within section */}
            <div className="mt-10">
              <a
                href="https://wa.me/258834666316"
                target="_blank"
                referrerPolicy="no-referrer"
                className="inline-flex items-center justify-center space-x-2 bg-gold-primary hover:bg-gold-light text-white font-montserrat font-bold text-xs tracking-wider uppercase px-6 py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all"
              >
                <span>Conhecer a Equipa no WhatsApp</span>
                <span className="text-sm">→</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
