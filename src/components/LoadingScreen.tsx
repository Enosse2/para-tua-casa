import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onFinish: () => void;
}

export default function LoadingScreen({ onFinish }: LoadingScreenProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [textVisible, setTextVisible] = useState(false);

  useEffect(() => {
    // Show text slightly after sketch starts
    const textTimer = setTimeout(() => {
      setTextVisible(true);
    }, 400);

    // Hide loader after 1.8 seconds (giving ample space for the drawing effect)
    const fadeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 1500);

    const finishTimer = setTimeout(() => {
      onFinish();
    }, 1800);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(fadeTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gray-light transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      id="loading-screen"
    >
      <div className="flex flex-col items-center max-w-xs text-center">
        {/* Animated SVG logo comprising of overlapping houses outline */}
        <svg
          className="w-24 h-24 mb-6 text-gold-primary"
          id="loading-svg"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Back house (Gray) */}
          <path
            d="M35 55 L35 80 L65 80 L65 65 L50 65 L50 55 Z"
            stroke="#8A8A8A"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-draw opacity-70"
            style={{ animationDelay: '0s' }}
          />
          <path
            d="M30 55 L50 35 L70 55"
            stroke="#8A8A8A"
            strokeWidth="3"
            strokeLinecap="round"
            className="animate-draw opacity-70"
            style={{ animationDelay: '0.1s' }}
          />

          {/* Front House (Gold) */}
          <path
            d="M45 45 L75 45 L90 60 L75 60 L75 85 L45 85 Z"
            stroke="#B8960C"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-draw"
            style={{ animationDelay: '0.3s' }}
          />
          <path
            d="M50 45 L75 20 L100 45 M75 20 L75 10 H85 L85 28"
            stroke="#B8960C"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-draw"
            style={{ animationDelay: '0.4s' }}
          />

          {/* Shared Floor Foundation */}
          <line
            x1="10"
            y1="85"
            x2="90"
            y2="85"
            stroke="#3D3D3D"
            strokeWidth="3"
            strokeLinecap="round"
            className="animate-draw"
            style={{ animationDelay: '0.6s' }}
          />
        </svg>

        {/* Fading house branding text */}
        <div
          className={`transform transition-all duration-700 ease-out ${
            textVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <h1 className="font-serif text-3xl font-extrabold tracking-tight text-gray-dark">
            <span className="text-gold-primary">Projeto</span> para Tua Casa
          </h1>
          <p className="mt-2 text-xs font-semibold tracking-widest text-gray-medium uppercase font-montserrat">
            Matola • Moçambique
          </p>
          
          <div className="absolute left-1/2 -translate-x-1/2 mt-8 w-16 h-1 rounded bg-gradient-to-r from-transparent via-gold-primary to-transparent animate-pulse" />
        </div>
      </div>
    </div>
  );
}
