import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Testimonial {
  id: number;
  quote: string;
  names: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "You are my today and all of my tomorrows. Every moment with you feels like a beautiful dream I never want to wake up from.",
    names: "Sarah & Michael",
    image: "/testimonial-1.jpg",
  },
  {
    id: 2,
    quote: "In your arms is where I belong. Your love gives me strength, your smile gives me hope, and your presence gives me peace.",
    names: "Emily & James",
    image: "/testimonial-2.jpg",
  },
  {
    id: 3,
    quote: "Every moment with you is a blessing. You make ordinary days extraordinary just by being in them.",
    names: "Anna & David",
    image: "/testimonial-3.jpg",
  },
];

const Testimonials = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.testimonials-title',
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
        '.testimonial-carousel',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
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

  const goToSlide = (index: number) => {
    if (isAnimating || index === activeIndex) return;
    setIsAnimating(true);

    const direction = index > activeIndex ? 1 : -1;

    gsap.to('.testimonial-content', {
      opacity: 0,
      x: -50 * direction,
      duration: 0.3,
      onComplete: () => {
        setActiveIndex(index);
        gsap.fromTo(
          '.testimonial-content',
          { opacity: 0, x: 50 * direction },
          { opacity: 1, x: 0, duration: 0.3, onComplete: () => setIsAnimating(false) }
        );
      },
    });
  };

  const nextSlide = () => {
    const next = (activeIndex + 1) % testimonials.length;
    goToSlide(next);
  };

  const prevSlide = () => {
    const prev = (activeIndex - 1 + testimonials.length) % testimonials.length;
    goToSlide(prev);
  };

  // Auto-advance slides
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating) {
        nextSlide();
      }
    }, 6000);

    return () => clearInterval(interval);
  }, [activeIndex, isAnimating]);

  const currentTestimonial = testimonials[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative py-20 sm:py-32 overflow-hidden scroll-section"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ff8ba7] rounded-full blur-[250px] opacity-15" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="testimonials-title text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-5 h-5 text-[#ff8ba7]" fill="#ff8ba7" />
            <span className="text-[#ff8ba7] font-semibold uppercase tracking-wider text-sm">
              Testimonials
            </span>
            <Heart className="w-5 h-5 text-[#ff8ba7]" fill="#ff8ba7" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#33272a] dark:text-[#fffffe] mb-4 font-['Petrona']">
            Love <span className="gradient-text">Stories</span>
          </h2>
          <p className="text-lg text-[#33272a] dark:text-[#fffffe]/90 max-w-xl mx-auto">
            Words from the heart that inspire us all
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="testimonial-carousel relative">
          {/* Main Card */}
          <div className="glass rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
            {/* Quote Icon */}
            <div className="absolute top-6 left-6 opacity-10">
              <Quote className="w-24 h-24 text-[#ff8ba7]" />
            </div>

            <div className="testimonial-content relative z-10">
              <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                {/* Image */}
                <div className="relative flex-shrink-0">
                  <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-4 border-white shadow-xl">
                    <img
                      src={currentTestimonial.image}
                      alt={currentTestimonial.names}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Decorative Ring */}
                  <div className="absolute inset-0 rounded-full border-4 border-[#ff8ba7]/30 animate-ping" />
                </div>

                {/* Content */}
                <div className="text-center lg:text-left flex-1">
                  <blockquote className="text-xl sm:text-2xl text-[#33272a] dark:text-[#fffffe] leading-relaxed mb-6 font-['Petrona'] italic">
                    "{currentTestimonial.quote}"
                  </blockquote>
                  <div className="flex items-center justify-center lg:justify-start gap-2">
                    <Heart className="w-4 h-4 text-[#ff8ba7]" fill="#ff8ba7" />
                    <span className="font-semibold text-[#ff8ba7]">
                      {currentTestimonial.names}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Hearts */}
            <div className="absolute bottom-4 right-4 opacity-20">
              <Heart className="w-16 h-16 text-[#ff8ba7]" fill="#ff8ba7" />
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            {/* Prev Button */}
            <button
              onClick={prevSlide}
              disabled={isAnimating}
              className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#ff8ba7] hover:bg-[#ff8ba7] hover:text-white transition-all duration-300 disabled:opacity-50"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${index === activeIndex
                      ? 'bg-[#ff8ba7] w-8'
                      : 'bg-[#ff8ba7]/30 hover:bg-[#ff8ba7]/50'
                    }`}
                />
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={nextSlide}
              disabled={isAnimating}
              className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#ff8ba7] hover:bg-[#ff8ba7] hover:text-white transition-all duration-300 disabled:opacity-50"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
