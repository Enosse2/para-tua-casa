import { Zap, Check, ShieldCheck, Sparkles, MessageSquare } from 'lucide-react';

export default function CTAUrgencia() {
  const guarantees = [
    { icon: <Zap className="h-4 w-4 text-gold-light" />, text: 'Entrega em Tempo Recorde' },
    { icon: <Check className="h-4 w-4 text-gold-light" />, text: 'Orcamento Inicial Sem Compromisso' },
    { icon: <Sparkles className="h-4 w-4 text-gold-light" />, text: 'Projeto 100% Personalizado ao Terreno' },
  ];

  return (
    <section className="py-20 bg-gray-dark text-white relative z-20 overflow-hidden" id="cta-urgencia">
      {/* Absolute background geometry styling */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 select-none">
        
        {/* Urgent Badge indicator */}
        <div className="inline-flex items-center space-x-1 px-3.5 py-1 bg-gold-primary/20 border border-gold-primary/35 rounded-md mb-4 sm:mb-6">
          <span className="text-[10px] font-montserrat font-extrabold text-gold-light tracking-widest uppercase animate-pulse">
            Oportunidade de Construção
          </span>
        </div>

        {/* Big Bold Headline */}
        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black mb-4 tracking-tight leading-none text-white">
          Já Tem Terreno? <br className="hidden sm:inline" />
          <span className="text-gold-light">Comece Agora Mesmo!</span>
        </h2>

        {/* Subheading prompt */}
        <p className="max-w-xl mx-auto text-sm sm:text-base text-stone-300 leading-relaxed font-sans mb-8">
          Não adie mais o seu sonho de construir ou remodelar. O seu dossier técnico detalhado pode estar pronto para aprovação em poucos dias.
        </p>

        {/* Master Pulse Gold Shimmering WhatsApp CTA Trigger */}
        <div className="flex justify-center mb-10">
          <a
            href="https://wa.me/258834666316?text=Olá!%20Tenho%20terreno%20disponivel%20e%20gostaria%20de%20começar%20o%20meu%20projeto%20com%20prioridade."
            target="_blank"
            referrerPolicy="no-referrer"
            className="shimmer-btn pulse-ripple inline-flex items-center justify-center space-x-3 bg-gold-primary hover:bg-gold-light text-white font-montserrat font-black text-sm sm:text-base tracking-wider uppercase px-8 py-5 rounded-full transition-all shadow-[0_0_0_0_rgba(184,150,12,0.4)]"
            id="main-pulse-cta"
          >
            <MessageSquare className="h-5 w-5 fill-current" />
            <span>💬 Falar No WhatsApp Agora</span>
          </a>
        </div>

        {/* Sub features row layout */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 pt-4 border-t border-white/5 max-w-2xl mx-auto"
          id="cta-badges-row animate-fade-in"
        >
          {guarantees.map((item, i) => (
            <div key={i} className="flex items-center space-x-2">
              <div className="bg-white/10 rounded-full p-1" id={`badge-icon-${i}`}>
                {item.icon}
              </div>
              <span className="font-montserrat text-xs font-semibold uppercase tracking-wider text-stone-200">
                {item.text}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
