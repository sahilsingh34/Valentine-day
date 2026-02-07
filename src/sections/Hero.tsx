import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { Heart, Sparkles, ArrowDown, Music, Pause } from 'lucide-react';

interface HeroProps {
  isPlaying: boolean;
  onToggle: () => void;
}

const Hero = ({ isPlaying, onToggle }: HeroProps) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const heartsRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  // Removed local isPlaying state
  const [clickHearts, setClickHearts] = useState<{ id: number, x: number, y: number }[]>([]);

  // Mouse parallax effect
  const handleMouseMove = useCallback((e: MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;

    mouseRef.current = {
      x: (clientX / innerWidth - 0.5) * 2,
      y: (clientY / innerHeight - 0.5) * 2,
    };

    // Apply parallax to elements
    gsap.to('.parallax-bg', {
      x: mouseRef.current.x * 30,
      y: mouseRef.current.y * 20,
      duration: 1,
      ease: 'power2.out',
    });

    gsap.to('.parallax-hearts', {
      x: mouseRef.current.x * -50,
      y: mouseRef.current.y * -30,
      duration: 1.2,
      ease: 'power2.out',
    });

    gsap.to('.parallax-content', {
      x: mouseRef.current.x * -15,
      y: mouseRef.current.y * -10,
      duration: 0.8,
      ease: 'power2.out',
    });
  }, []);

  // Click to spawn hearts
  const handleClick = useCallback((e: React.MouseEvent) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();

    setClickHearts(prev => [...prev, { id, x, y }]);

    setTimeout(() => {
      setClickHearts(prev => prev.filter(h => h.id !== id));
    }, 2000);
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Background scale animation
      tl.fromTo(
        '.hero-bg',
        { scale: 1.2, opacity: 0 },
        { scale: 1, opacity: 1, duration: 2 }
      );

      // Title animation
      tl.fromTo(
        '.title-line-1',
        { y: 100, opacity: 0, rotateX: -90 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1 },
        '-=1.5'
      );

      tl.fromTo(
        '.title-line-2',
        { y: 100, opacity: 0, rotateX: -90 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1 },
        '-=0.7'
      );

      // Subtitle animation
      tl.fromTo(
        subtitleRef.current,
        { y: 40, opacity: 0, filter: 'blur(20px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.8 },
        '-=0.5'
      );

      // CTA buttons animation
      tl.fromTo(
        '.cta-group',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.3'
      );

      // Floating hearts animation
      if (heartsRef.current) {
        const hearts = heartsRef.current.querySelectorAll('.floating-heart');
        tl.fromTo(
          hearts,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'back.out(1.7)' },
          '-=0.5'
        );
      }

      // Continuous floating animation
      gsap.to('.floating-heart', {
        y: 'random(-30, -60)',
        x: 'random(-20, 20)',
        rotation: 'random(-15, 15)',
        duration: 'random(3, 5)',
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: {
          each: 0.5,
          from: 'random',
        },
      });

      // Sparkle animation
      gsap.to('.sparkle-icon', {
        rotation: 360,
        duration: 8,
        ease: 'none',
        repeat: -1,
      });

    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden cursor-pointer"
      onClick={handleClick}
    >
      {/* Parallax Background Layer */}
      <div className="parallax-bg absolute inset-0 z-0">
        <div className="hero-bg absolute inset-0">
          <img
            src="/hero-bg.jpg"
            alt="Valentine's Day Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#faeee7]/70 via-transparent to-[#faeee7]/90" />
        </div>
      </div>

      {/* Floating Decorative Hearts - Parallax Layer */}
      <div ref={heartsRef} className="parallax-hearts absolute inset-0 pointer-events-none z-10">
        <div className="floating-heart absolute top-[10%] left-[8%] text-[#ff8ba7]">
          <Heart size={70} fill="#ff8ba7" className="heart-glow" />
        </div>
        <div className="floating-heart absolute top-[20%] right-[12%] text-[#ffc6c7]">
          <Heart size={50} fill="#ffc6c7" className="heart-glow" />
        </div>
        <div className="floating-heart absolute bottom-[25%] left-[5%] text-[#ff8ba7]">
          <Heart size={40} fill="#ff8ba7" className="heart-glow" />
        </div>
        <div className="floating-heart absolute top-[55%] right-[8%] text-[#ffc6c7]">
          <Heart size={55} fill="#ffc6c7" className="heart-glow" />
        </div>
        <div className="floating-heart absolute bottom-[15%] right-[18%] text-[#ff8ba7]">
          <Heart size={45} fill="#ff8ba7" className="heart-glow" />
        </div>
        <div className="floating-heart absolute top-[40%] left-[15%] text-[#ffc6c7]">
          <Heart size={35} fill="#ffc6c7" className="heart-glow" />
        </div>
      </div>

      {/* Click Hearts */}
      {clickHearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute pointer-events-none z-30 animate-ping"
          style={{ left: heart.x, top: heart.y, transform: 'translate(-50%, -50%)' }}
        >
          <Heart size={60} fill="#ff8ba7" color="#ff8ba7" />
        </div>
      ))}

      {/* Main Content */}
      <div className="parallax-content relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Glassmorphism Card */}
        <div className="glass rounded-3xl p-8 sm:p-12 lg:p-16 mb-8 backdrop-blur-xl">
          {/* Sparkle Icon */}
          <div className="flex justify-center mb-6">
            <Sparkles className="sparkle-icon w-12 h-12 text-[#ff8ba7]" />
          </div>

          {/* Main Title */}
          <h1
            ref={titleRef}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
            style={{ perspective: '1000px' }}
          >
            <span className="title-line-1 block font-['Dancing_Script'] text-[#ff8ba7] drop-shadow-lg">
              Happy
            </span>
            <span className="title-line-2 block gradient-text font-['Petrona'] mt-2">
              Valentine's Day
            </span>
          </h1>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="text-lg sm:text-xl md:text-2xl text-[#33272a] dark:text-[#fffffe]/90 mb-8 max-w-2xl mx-auto font-['Poppins']"
          >
            Celebrate love in all its forms. Click anywhere to spread love,
            or explore the magic below.
          </p>

          {/* CTA Buttons Group */}
          <div className="cta-group flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              ref={ctaRef}
              onClick={(e) => {
                e.stopPropagation();
                scrollToSection();
              }}
              className="btn-romantic px-8 py-4 rounded-full text-white font-semibold text-lg flex items-center gap-3 group"
            >
              <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>Explore the Magic</span>
              <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggle();
              }}
              className="glass px-6 py-4 rounded-full text-[#ff8ba7] font-semibold text-lg flex items-center gap-3 hover:bg-[#ff8ba7]/10 transition-all group"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Music className="w-5 h-5" />}
              <span>{isPlaying ? 'Pause Music' : 'Play Love Song'}</span>
            </button>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="flex items-center justify-center gap-4">
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-[#ff8ba7]" />
          <Heart className="w-5 h-5 text-[#ff8ba7] animate-pulse" fill="#ff8ba7" />
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-[#ff8ba7]" />
        </div>

        {/* Stats Row */}
        <div className="mt-8 flex justify-center gap-8 sm:gap-16">
          {[
            { value: '14', label: 'February' },
            { value: '∞', label: 'Love' },
            { value: '💕', label: 'Hearts' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-[#ff8ba7]">{stat.value}</p>
              <p className="text-sm text-[#33272a] dark:text-[#fffffe]/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#faeee7] to-transparent z-10" />

      {/* Corner Decorations */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l-4 border-t-4 border-[#ff8ba7]/30 rounded-tl-3xl" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r-4 border-t-4 border-[#ff8ba7]/30 rounded-tr-3xl" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l-4 border-b-4 border-[#ff8ba7]/30 rounded-bl-3xl" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-4 border-b-4 border-[#ff8ba7]/30 rounded-br-3xl" />
    </section>
  );
};

export default Hero;
