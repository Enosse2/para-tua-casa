import { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const length = TESTIMONIALS.length;

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(
      () =>
        setActiveIndex((prevIndex) =>
          prevIndex === length - 1 ? 0 : prevIndex + 1
        ),
      4000
    );

    return () => {
      resetTimeout();
    };
  }, [activeIndex, length]);

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex === 0 ? length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex === length - 1 ? 0 : prevIndex + 1));
  };

  const renderStars = (count: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${
          i < count ? 'text-gold-light fill-gold-light' : 'text-stone-200'
        }`}
      />
    ));
  };

  return (
    <section className="py-20 sm:py-28 bg-white relative overflow-hidden" id="depoimentos">
      {/* Decorative quotes graphic in background */}
      <div className="absolute top-1/2 left-4 md:left-20 -translate-y-1/2 opacity-5 pointer-events-none select-none">
        <Quote className="h-64 w-64 text-gold-primary rotate-180" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Centered Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="font-montserrat text-xs sm:text-sm font-extrabold tracking-widest text-gold-primary uppercase">
            Satisfação Real
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-dark mt-2 tracking-tight">
            O Que Dizem Os Nossos Clientes
          </h2>
          <div className="w-16 h-1 bg-gold-primary mx-auto mt-4" />
        </div>

        {/* Carousel Slider Panel Container */}
        <div className="relative min-h-[350px] sm:min-h-[300px] flex items-center justify-center">
          
          {/* Slide item mapped dynamically */}
          {TESTIMONIALS.map((testimonial, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <div
                key={testimonial.id}
                className={`w-full transition-all duration-700 ease-in-out absolute flex flex-col items-center text-center ${
                  isCurrent
                    ? 'opacity-100 translate-x-0 scale-100 z-10 pointer-events-auto'
                    : 'opacity-0 translate-x-12 scale-95 -z-10 pointer-events-none'
                }`}
                id={`testimonial-slide-${testimonial.id}`}
              >
                {/* Rounded Avatar with double borders */}
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 mb-6" id="avatar-container">
                  <div className="absolute inset-0 rounded-full border-2 border-gold-light rotate-6" />
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-full h-full object-cover rounded-full border-3 border-white ring-2 ring-gold-primary/30 relative z-10"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Stars Indicator */}
                <div className="flex justify-center space-x-1 mb-4">
                  {renderStars(testimonial.stars)}
                </div>

                {/* Testimonial message in italics */}
                <blockquote className="font-sans italic text-base sm:text-lg text-stone-700 leading-relaxed font-medium max-w-2xl px-4 sm:px-8">
                  &ldquo;{testimonial.comment}&rdquo;
                </blockquote>

                {/* Client identity */}
                <div className="mt-6">
                  <h4 className="font-montserrat text-sm font-extrabold text-gold-primary uppercase tracking-wider mb-0.5">
                    {testimonial.name}
                  </h4>
                  <p className="font-montserrat text-[10px] font-bold text-gray-medium uppercase tracking-widest">
                    {testimonial.role} • <span className="text-gray-dark">{testimonial.location}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Left / Right manual navigation icons */}
        <div className="flex items-center justify-center space-x-6 mt-12">
          <button
            onClick={handlePrev}
            className="w-10 h-10 border border-gold-primary/30 text-gold-primary bg-white hover:bg-gold-soft/20 rounded-full flex items-center justify-center transition-colors cursor-pointer"
            id="testimonial-prev-btn"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Dots Indicator Indicators */}
          <div className="flex items-center space-x-2.5" id="testimonial-dots">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  i === activeIndex ? 'w-6 bg-gold-primary' : 'w-2.5 bg-gold-primary/30'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-10 h-10 border border-gold-primary/30 text-gold-primary bg-white hover:bg-gold-soft/20 rounded-full flex items-center justify-center transition-colors cursor-pointer"
            id="testimonial-next-btn"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
