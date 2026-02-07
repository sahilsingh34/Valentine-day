import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Sparkles, Calendar, Clock, Star } from 'lucide-react';
import PremiumGlow from '../components/PremiumGlow';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image reveal with diagonal wipe
      gsap.fromTo(
        imageRef.current,
        {
          clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)',
          opacity: 0,
          scale: 1.1,
        },
        {
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
          opacity: 1,
          scale: 1,
          duration: 1.5,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Content animations with stagger
      const contentElements = contentRef.current?.querySelectorAll('.animate-item');
      if (contentElements) {
        gsap.fromTo(
          contentElements,
          { y: 50, opacity: 0, rotateX: -15 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Stats counter animation
      const statNumbers = sectionRef.current?.querySelectorAll('.stat-number');
      statNumbers?.forEach((stat) => {
        const target = parseInt(stat.getAttribute('data-target') || '0');
        gsap.fromTo(
          stat,
          { innerText: 0 },
          {
            innerText: target,
            duration: 2,
            ease: 'power2.out',
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: stat,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // Parallax on image
      gsap.to(imageRef.current, {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Floating decoration animation
      gsap.to('.floating-stat', {
        y: -10,
        duration: 2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: 0.3,
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { icon: <Calendar className="w-5 h-5" />, value: 14, suffix: '', label: 'February', color: '#ff8ba7' },
    { icon: <Heart className="w-5 h-5" />, value: 365, suffix: '', label: 'Days of Love', color: '#ffc6c7' },
    { icon: <Star className="w-5 h-5" />, value: 100, suffix: '%', label: 'Happiness', color: '#ff6b9d' },
    { icon: <Clock className="w-5 h-5" />, value: 24, suffix: '/7', label: 'Together', color: '#ffb4c7' },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-20 sm:py-32 overflow-hidden scroll-section"
    >
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#ffc6c7]/30 to-transparent rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#ff8ba7]/20 to-transparent rounded-full blur-[120px]" />

      {/* Floating Hearts Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute heart-float-advanced"
            style={{
              left: `${10 + i * 20}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.8}s`,
              opacity: 0.15,
            }}
          >
            <Heart size={30 + i * 10} fill="#ff8ba7" color="#ff8ba7" />
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <div ref={imageRef} className="relative group">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div className="w-full h-[500px] lg:h-[650px] bg-[#33272a] transition-transform duration-700 group-hover:scale-105 relative overflow-hidden">
                <PremiumGlow />
              </div>
            </div>

            {/* Floating Stats Cards */}
            <div className="absolute -top-4 -right-4 sm:top-4 sm:right-4 grid grid-cols-2 gap-3">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="floating-stat glass rounded-xl p-3 cursor-pointer transition-all duration-300 hover:scale-110"
                  style={{
                    transform: hoveredStat === i ? 'scale(1.1) translateY(-5px)' : undefined,
                    boxShadow: hoveredStat === i ? `0 10px 30px ${stat.color}40` : undefined,
                  }}
                  onMouseEnter={() => setHoveredStat(i)}
                  onMouseLeave={() => setHoveredStat(null)}
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center mb-2"
                    style={{ backgroundColor: `${stat.color}30`, color: stat.color }}
                  >
                    {stat.icon}
                  </div>
                  <p className="text-xl font-bold text-[#33272a] dark:text-[#fffffe]">
                    <span className="stat-number" data-target={stat.value}>0</span>
                    {stat.suffix}
                  </p>
                  <p className="text-xs text-[#33272a] dark:text-[#fffffe]/70">{stat.label}</p>
                </div>
              ))}
            </div>

          </div>

          {/* Content Column */}
          <div ref={contentRef} className="lg:pl-8">
            <div className="animate-item flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-[#ff8ba7]" />
              <span className="text-[#ff8ba7] font-semibold uppercase tracking-wider text-sm">
                Our Story
              </span>
            </div>

            <h2 className="animate-item text-3xl sm:text-4xl lg:text-5xl font-bold text-[#33272a] dark:text-[#fffffe] mb-6 leading-tight font-['Petrona']">
              A Journey of{' '}
              <span className="gradient-text">Love</span> & Togetherness
            </h2>

            <p className="animate-item text-lg text-[#33272a] dark:text-[#fffffe]/90 mb-6 leading-relaxed">
              Every love story is beautiful, but ours is my favorite. From the moment we met,
              I knew our hearts were written in the stars. The way our eyes met across the room,
              the way time seemed to stand still - it was pure magic.
            </p>

            <p className="animate-item text-lg text-[#33272a] dark:text-[#fffffe]/90 mb-8 leading-relaxed">
              This Valentine's Day, we celebrate not just the love we share, but the journey
              that brought us together. Through every laugh, every tear, and every moment in between,
              our love has only grown stronger and deeper.
            </p>

            {/* Feature List with Animation */}
            <div className="animate-item space-y-4 mb-8">
              {[
                { text: 'Cherished memories that last forever', icon: '💕' },
                { text: 'Moments of pure joy and happiness', icon: '💖' },
                { text: 'A bond that grows stronger every day', icon: '💗' },
                { text: 'Dreams we build together', icon: '💝' },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 group cursor-pointer"
                >
                  <div className="w-8 h-8 bg-[#ff8ba7]/20 rounded-full flex items-center justify-center group-hover:bg-[#ff8ba7] group-hover:scale-110 transition-all duration-300">
                    <span className="text-sm">{item.icon}</span>
                  </div>
                  <span className="text-[#33272a] dark:text-[#fffffe]/90 group-hover:text-[#ff8ba7] transition-colors duration-300">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Signature with Animation */}
            <div className="animate-item flex items-center gap-4">
              <div className="h-px w-12 bg-[#ff8ba7]" />
              <p className="font-['Dancing_Script'] text-2xl text-[#ff8ba7]">
                Forever Yours
              </p>
              <div className="h-px w-12 bg-[#ff8ba7]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
