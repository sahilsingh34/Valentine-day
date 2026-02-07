import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CarouselItem {
  id: number;
  title: string;
  message: string;
  author: string;
  color: string;
}

const carouselItems: CarouselItem[] = [
  {
    id: 1,
    title: 'Eternal Love',
    message: 'Love is not about how many days, months, or years you have been together. Love is about how much you love each other every single day.',
    author: 'Unknown',
    color: '#ff8ba7',
  },
  {
    id: 2,
    title: 'True Connection',
    message: 'In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.',
    author: 'Maya Angelou',
    color: '#ffc6c7',
  },
  {
    id: 3,
    title: 'Soulmates',
    message: 'A true soul mate is probably the most important person you will ever meet, because they tear down your walls and smack you awake.',
    author: 'Elizabeth Gilbert',
    color: '#ff6b9d',
  },
  {
    id: 4,
    title: 'Forever Yours',
    message: 'I saw that you were perfect, and so I loved you. Then I saw that you were not perfect and I loved you even more.',
    author: 'Angelita Lim',
    color: '#ffb4c7',
  },
  {
    id: 5,
    title: 'Heart to Heart',
    message: 'You are my sun, my moon, and all my stars. Every beat of my heart whispers your name.',
    author: 'E.E. Cummings',
    color: '#ff8ba7',
  },
];

const HeartCarousel = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const getCardStyle = useCallback((index: number) => {
    const diff = index - activeIndex;
    const normalizedDiff = ((diff % carouselItems.length) + carouselItems.length) % carouselItems.length;
    const adjustedDiff = normalizedDiff > carouselItems.length / 2 ? normalizedDiff - carouselItems.length : normalizedDiff;

    const isActive = index === activeIndex;
    const isPrev = adjustedDiff === -1 || (activeIndex === 0 && index === carouselItems.length - 1);
    const isNext = adjustedDiff === 1 || (activeIndex === carouselItems.length - 1 && index === 0);

    let transform = '';
    let opacity = 0.3;
    let zIndex = 0;
    let scale = 0.7;

    if (isActive) {
      transform = 'translateX(0) translateZ(200px) rotateY(0deg)';
      opacity = 1;
      zIndex = 30;
      scale = 1;
    } else if (isPrev) {
      transform = 'translateX(-120%) translateZ(100px) rotateY(35deg)';
      opacity = 0.7;
      zIndex = 20;
      scale = 0.85;
    } else if (isNext) {
      transform = 'translateX(120%) translateZ(100px) rotateY(-35deg)';
      opacity = 0.7;
      zIndex = 20;
      scale = 0.85;
    } else {
      transform = `translateX(${adjustedDiff > 0 ? 200 : -200}%) translateZ(-100px) rotateY(${adjustedDiff > 0 ? -60 : 60}deg)`;
      opacity = 0;
      zIndex = 0;
      scale = 0.5;
    }

    return {
      transform,
      opacity,
      zIndex,
      scale,
    };
  }, [activeIndex]);

  const goToSlide = useCallback((index: number) => {
    if (isAnimating || index === activeIndex) return;
    setIsAnimating(true);
    setActiveIndex(index);

    setTimeout(() => setIsAnimating(false), 600);
  }, [isAnimating, activeIndex]);

  const nextSlide = useCallback(() => {
    const next = (activeIndex + 1) % carouselItems.length;
    goToSlide(next);
  }, [activeIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    const prev = (activeIndex - 1 + carouselItems.length) % carouselItems.length;
    goToSlide(prev);
  }, [activeIndex, goToSlide]);

  // Auto-advance
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating) {
        nextSlide();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isAnimating, nextSlide]);

  // Entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.carousel-title',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.carousel-container',
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="heart-carousel"
      className="relative py-20 sm:py-32 overflow-hidden scroll-section"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-[#ff8ba7]/20 to-[#ffc6c7]/20 rounded-full blur-[200px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="carousel-title text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-5 h-5 text-[#ff8ba7]" fill="#ff8ba7" />
            <span className="text-[#ff8ba7] font-semibold uppercase tracking-wider text-sm">
              Love Quotes
            </span>
            <Heart className="w-5 h-5 text-[#ff8ba7]" fill="#ff8ba7" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#33272a] dark:text-[#fffffe] mb-4 font-['Petrona']">
            Words of <span className="gradient-text">Love</span>
          </h2>
          <p className="text-lg text-[#33272a] dark:text-[#fffffe]/90 max-w-xl mx-auto">
            Timeless quotes that capture the essence of love
          </p>
        </div>

        {/* 3D Carousel */}
        <div
          className="carousel-container relative h-[500px] sm:h-[450px]"
          style={{ perspective: '1200px' }}
        >
          <div
            ref={carouselRef}
            className="relative w-full h-full"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {carouselItems.map((item, index) => {
              const style = getCardStyle(index);
              const isHovered = hoveredIndex === index;

              return (
                <div
                  key={item.id}
                  className="absolute top-1/2 left-1/2 w-full max-w-lg transition-all duration-600 ease-out cursor-pointer"
                  style={{
                    transform: `translate(-50%, -50%) ${style.transform} scale(${isHovered && index === activeIndex ? 1.05 : style.scale})`,
                    opacity: style.opacity,
                    zIndex: style.zIndex,
                    transitionDuration: '600ms',
                  }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => goToSlide(index)}
                >
                  <div
                    className="glass rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden"
                    style={{
                      boxShadow: index === activeIndex ? `0 25px 80px ${item.color}40` : undefined,
                    }}
                  >
                    {/* Heart Background */}
                    <div
                      className="absolute -top-10 -right-10 w-40 h-40 opacity-10"
                      style={{ color: item.color }}
                    >
                      <Heart size={160} fill={item.color} />
                    </div>

                    {/* Quote Icon */}
                    <div className="mb-6">
                      <Quote className="w-10 h-10" style={{ color: item.color }} />
                    </div>

                    {/* Title */}
                    <h3
                      className="text-2xl font-bold mb-4 font-['Petrona']"
                      style={{ color: item.color }}
                    >
                      {item.title}
                    </h3>

                    {/* Message */}
                    <p className="text-lg text-[#33272a] dark:text-[#33272a] mb-6 leading-relaxed italic">
                      "{item.message}"
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-2">
                      <div
                        className="w-8 h-px"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm text-[#33272a] dark:text-[#33272a]/70 font-medium">
                        — {item.author}
                      </span>
                    </div>

                    {/* Decorative Border */}
                    <div
                      className="absolute bottom-0 left-0 right-0 h-1"
                      style={{ backgroundColor: item.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            disabled={isAnimating}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full shadow-xl flex items-center justify-center text-[#ff8ba7] hover:bg-[#ff8ba7] hover:text-white transition-all duration-300 z-40 disabled:opacity-50 hover:scale-110"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>

          <button
            onClick={nextSlide}
            disabled={isAnimating}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full shadow-xl flex items-center justify-center text-[#ff8ba7] hover:bg-[#ff8ba7] hover:text-white transition-all duration-300 z-40 disabled:opacity-50 hover:scale-110"
          >
            <ChevronRight className="w-7 h-7" />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-3 mt-8">
          {carouselItems.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`relative w-4 h-4 rounded-full transition-all duration-300 ${index === activeIndex
                  ? 'bg-[#ff8ba7] scale-125'
                  : 'bg-[#ff8ba7]/30 hover:bg-[#ff8ba7]/50'
                }`}
            >
              {index === activeIndex && (
                <span className="absolute inset-0 rounded-full bg-[#ff8ba7] animate-ping opacity-50" />
              )}
            </button>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="max-w-md mx-auto mt-6">
          <div className="h-1 bg-[#ff8ba7]/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#ff8ba7] to-[#ffc6c7] rounded-full transition-all duration-500"
              style={{ width: `${((activeIndex + 1) / carouselItems.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeartCarousel;
