import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloat() {
  return (
    <div className="fixed bottom-6 right-6 z-40 group" id="whatsapp-floating-action shadow-lg">
      
      {/* Tooltip that slides in leftwards on Hover */}
      <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-gray-dark text-white text-xs font-montserrat font-bold tracking-wider uppercase px-4 py-2.5 rounded-lg shadow-xl opacity-0 translate-x-3 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap border border-gold-primary">
        Falar Connosco (Sempre Ativos) ⚡
      </span>

      {/* Floating Button with pulsing double rings */}
      <a
        href="https://wa.me/258834666316?text=Olá!%20Visitei%20o%20vosso%20website%20e%20gostaria%20de%20esclarecer%20algumas%20dúvidas%20sobre%20os%20vossos%20projetos."
        target="_blank"
        referrerPolicy="no-referrer"
        className="pulse-ripple h-14 w-14 bg-emerald-500 hover:bg-emerald-600 hover:scale-110 flex items-center justify-center rounded-full text-white shadow-2xl transition-all duration-300 relative z-15"
      >
        {/* Custom filled WhatsApp bubble design */}
        <MessageCircle className="h-7 w-7 fill-white text-emerald-500" />
      </a>
    </div>
  );
}
