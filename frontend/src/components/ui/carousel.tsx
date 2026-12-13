
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface CarouselSlide {
  image: string;
  title: string;
  subtitle: string;
  buttonLabel?: string;
  buttonLink?: string;
}

interface HeroCarouselProps {
  slides: CarouselSlide[];
  interval?: number;
  className?: string;
}

function HeroCarousel({
  slides,
  interval = 5000,
  className = "",
}: HeroCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((current) => (current + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrentSlide(
      (current) => (current - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setInterval(nextSlide, interval);

    return () => clearInterval(timer);
  }, [interval, slides.length]);

  if (slides.length === 0) return null;

  const slide = slides[currentSlide];

  return (
    <section
      className={`relative min-h-screen overflow-hidden bg-stone-900 ${className}`}
    >
      {/* Image de fond */}
      <img
        key={slide.image}
        src={slide.image}
        alt={slide.title}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Voile sombre */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Texte et bouton */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center text-white">

        <p className="mb-5 text-sm uppercase tracking-[0.3em]">
          AUPLIPRÈS
        </p>

        <h1 className="max-w-3xl font-serif text-4xl md:text-6xl">
          {slide.title}
        </h1>

        <p className="mt-6 max-w-xl text-lg">
          {slide.subtitle}
        </p>

        {slide.buttonLabel && (
          <a
            href={slide.buttonLink ?? "#"}
            className="mt-10 border border-white px-8 py-4 text-sm uppercase tracking-widest transition hover:bg-white hover:text-stone-900"
          >
            {slide.buttonLabel}
          </a>
        )}
      </div>

      {/* Flèche précédente */}
      {slides.length > 1 && (
        <>
          <button
            onClick={previousSlide}
            aria-label="Diapositive précédente"
            className="absolute left-5 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/50 p-3 text-white transition hover:bg-white hover:text-black"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Flèche suivante */}
          <button
            onClick={nextSlide}
            aria-label="Diapositive suivante"
            className="absolute right-5 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/50 p-3 text-white transition hover:bg-white hover:text-black"
          >
            <ChevronRight size={24} />
          </button>

          {/* Indicateurs */}
          <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Aller à la diapositive ${index + 1}`}
                aria-current={currentSlide === index ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? "w-10 bg-white"
                    : "w-2 bg-white/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default HeroCarousel;
