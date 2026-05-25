import { useEffect, useRef } from 'react';
import { Sparkles, ArrowRight, MessageCircle } from 'lucide-react';

interface HeroProps {
  onOpenBudgetModal: () => void;
}

export default function Hero({ onOpenBudgetModal }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      x: number;
      y: number;
      radius: number;
      speedY: number;
      speedX: number;
      opacity: number;
      fadeSpeed: number;
    }> = [];

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initial particles
    const particleCount = 45;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 1,
        speedY: -(Math.random() * 0.4 + 0.1),
        speedX: (Math.random() - 0.5) * 0.2,
        opacity: Math.random() * 0.7 + 0.2,
        fadeSpeed: Math.random() * 0.005 + 0.002,
      });
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, idx) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#D4AF37';
        ctx.fill();

        // Update positions
        p.y += p.speedY;
        p.x += p.speedX;

        // Reset if it goes off top or fades out
        if (p.y < 0) {
          p.y = canvas.height;
          p.x = Math.random() * canvas.width;
          p.opacity = Math.random() * 0.7 + 0.3;
        }

        // Slight horizontal wave
        p.speedX += (Math.random() - 0.5) * 0.02;
        if (p.speedX > 0.4) p.speedX = 0.4;
        if (p.speedX < -0.4) p.speedX = -0.4;
      });

      animationFrameId = requestAnimationFrame(drawParticles);
    };

    drawParticles();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  const handleScrollToProjects = () => {
    const element = document.getElementById('projetos');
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
    <section
      className="relative min-h-[95vh] sm:min-h-screen flex items-center justify-center overflow-hidden pt-16 bg-cover bg-center"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=80')`,
      }}
      id="hero"
    >
      {/* Warm Golden-Brown Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-dark/95 via-gray-dark/85 to-gold-primary/70 z-10" />

      {/* Subtle Glowing Gold Particles Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-20 pointer-events-none mix-blend-screen opacity-85"
        id="hero-particles"
      />

      {/* Main Hero Content Frame */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white z-30 pt-8 pb-20 select-none">
        {/* Superior Badge */}
        <div
          className="inline-flex items-center space-x-2 bg-white/11 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-6 sm:mb-8 animate-pulse shadow-lg"
          id="hero-badge"
        >
          <span className="text-gold-light text-sm">✦</span>
          <span className="font-montserrat text-xs sm:text-sm font-bold tracking-widest uppercase">
            Matola, Moçambique — Sempre Disponível
          </span>
        </div>

        {/* Hero Headline heading in Elegant Playfair display font */}
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none mb-6">
          O Projeto da Sua Casa <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-light via-yellow-400 to-gold-primary">
            Começa Hoje
          </span>
        </h1>

        {/* Descriptive subtitle in Lato body font */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-stone-200/90 leading-relaxed tracking-wide font-sans mb-8">
          Transformamos a sua ideia num projeto moderno, aprovado e completo, pronto para construir rápido e sem complicações na Matola.
        </p>

        {/* Hero CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto" id="hero-actions">
          <a
            href="https://wa.me/258834666316"
            target="_blank"
            referrerPolicy="no-referrer"
            className="w-full sm:w-auto shimmer-btn inline-flex items-center justify-center space-x-2 bg-gold-primary hover:bg-gold-light text-white font-montserrat font-extrabold text-sm tracking-wide px-7 py-4 rounded-full transition-all shadow-lg shadow-gold-primary/30"
          >
            <MessageCircle className="h-5 w-5 fill-current" />
            <span>Falar no WhatsApp</span>
          </a>

          <button
            onClick={handleScrollToProjects}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-1 border-2 border-white text-white hover:bg-white/10 font-montserrat font-bold text-sm tracking-wide px-7 py-4 rounded-full transition-all cursor-pointer"
          >
            <span>Ver Nossos Projetos</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Interactive Floating Card inside Left Corner */}
        <div
          className="hidden md:flex absolute bottom-8 left-8 bg-white/10 hover:bg-white/15 backdrop-blur-lg border border-white/15 rounded-xl p-4 text-left items-center space-x-3 transition-transform hover:-translate-y-1 shadow-2xl z-20 max-w-xs"
          id="hero-floating-card"
        >
          <div className="bg-gold-primary rounded-full p-2.5 text-white animate-bounce">
            <span className="text-xl font-black">⚡</span>
          </div>
          <div>
            <h4 className="font-montserrat text-xs font-extrabold tracking-wide uppercase text-gold-light">
              Início Imediato
            </h4>
            <p className="text-xs text-stone-200 mt-0.5">
              Sem listas de espera. Iniciamos a maquete em escassas horas.
            </p>
          </div>
        </div>
      </div>

      {/* Overlapping layered SVG Waves to transition smoothly into Value Props */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden h-20 w-full z-20 pointer-events-none">
        <svg
          className="absolute scroll-smooth bottom-0 w-[200%] h-full text-white/40 translate-z-0"
          id="waves-vector-background"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,60 C150,90 350,30 500,60 C650,90 850,30 1000,60 C1150,90 1350,30 1500,60 C1650,90 1850,30 2000,60 L2000,120 L0,120 Z"
            fill="#FFFFFF"
            className="wave-slow opacity-40"
          />
          <path
            d="M0,50 C180,80 300,20 480,50 C660,80 780,20 960,50 C1140,80 1260,20 1440,50 C1620,80 1740,20 1920,50 L1920,120 L0,120 Z"
            fill="#F0EFED"
            className="wave-fast opacity-50"
          />
          <path
            d="M0,45 C200,75 400,15 600,45 C800,75 1000,15 1200,45 C1400,75 1600,15 1800,45 C2000,75 2200,15 2400,45 L2400,120 L0,120 Z"
            fill="#FFFFFF"
            className="wave-slow"
          />
        </svg>
      </div>
    </section>
  );
}
