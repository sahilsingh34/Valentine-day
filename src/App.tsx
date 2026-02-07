import { useEffect, useRef, useCallback, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './sections/Hero';
import LovePhysics from './sections/LovePhysics';
import LoveMemory from './sections/LoveMemory';
import LoveConstellation from './sections/LoveConstellation';
import HeartCarousel from './sections/HeartCarousel';
import LoveBubbles from './sections/LoveBubbles';
import LoveClicker from './sections/LoveClicker';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import FloatingHearts from './components/FloatingHearts';
import RosePetals from './components/RosePetals';
import HeartCursor from './components/HeartCursor';
import LoveSparkles from './components/LoveSparkles';
import Navbar from './components/Navbar';
import LoveCalculator from './sections/LoveCalculator';
import MusicPlayer from './components/MusicPlayer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const toggleMusic = useCallback(() => {
    setIsMusicPlaying((prev: boolean) => !prev);
  }, []);

  useEffect(() => {
    // Simple scroll-triggered fade-in animations only
    const sections = document.querySelectorAll('section');

    sections.forEach((section) => {
      gsap.fromTo(
        section,
        { opacity: 0.8, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true, // Only animate once for performance
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div ref={mainRef} className="relative min-h-screen premium-bg dark:premium-bg-dark overflow-x-hidden transition-colors duration-500">
      <Navbar />
      {/* Heart Cursor - Desktop Only */}
      <HeartCursor />
      <LoveSparkles />

      {/* Global Background Effects */}
      <FloatingHearts />
      <RosePetals />

      {/* 3D Elements Removed */}

      {/* Main Content */}
      <main className="relative z-10">
        <Hero isPlaying={isMusicPlaying} onToggle={toggleMusic} />
        <LovePhysics />
        <LoveClicker />
        <LoveBubbles />
        <LoveConstellation />
        <LoveMemory />
        <HeartCarousel />
        <LoveCalculator />
        <Contact />
        <Footer />
      </main>

      {/* Music Player */}
      <MusicPlayer isPlaying={isMusicPlaying} onToggle={toggleMusic} />
      <ScrollProgress />
    </div>
  );
}

// ThreeDShowcase component removed

// Scroll Progress Component
const ScrollProgress = () => {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateProgress = () => {
      if (progressRef.current) {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        progressRef.current.style.width = `${progress}%`;
      }
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-[#ff8ba7]/20 z-[100]">
      <div
        ref={progressRef}
        className="h-full bg-gradient-to-r from-[#ff8ba7] to-[#ffc6c7] rounded-full transition-all duration-100"
        style={{ width: '0%' }}
      />
    </div>
  );
};

export default App;
