import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const HeartCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const cursor = cursorRef.current;
    const trail = trailRef.current;
    if (!cursor || !trail) return;

    const handleMouseMove = (e: MouseEvent) => {
      // Main cursor - follows smoothly
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15,
        ease: 'power2.out',
      });

      // Trail - follows with more delay for smooth effect
      gsap.to(trail, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.4,
        ease: 'power3.out',
      });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.matches('button, a, input, textarea, [role="button"], .interactive, canvas')) {
        setIsHovering(true);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.matches('button, a, input, textarea, [role="button"], .interactive, canvas')) {
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseout', handleMouseOut, { passive: true });
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // Animate cursor on state change
  useEffect(() => {
    const cursor = cursorRef.current;
    const trail = trailRef.current;
    if (!cursor || !trail) return;

    if (isClicking) {
      gsap.to(cursor, { scale: 0.6, duration: 0.1 });
      gsap.to(trail, { scale: 0.8, opacity: 0.8, duration: 0.1 });
    } else if (isHovering) {
      gsap.to(cursor, { scale: 1.5, duration: 0.3, ease: 'back.out' });
      gsap.to(trail, { scale: 2, opacity: 0.3, duration: 0.3 });
    } else {
      gsap.to(cursor, { scale: 1, duration: 0.3 });
      gsap.to(trail, { scale: 1, opacity: 0.5, duration: 0.3 });
    }
  }, [isHovering, isClicking]);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      {/* Trail/Glow - Large soft gradient */}
      <div
        ref={trailRef}
        className="fixed pointer-events-none z-[9998] hidden lg:block"
        style={{
          width: '60px',
          height: '60px',
          background: 'radial-gradient(circle, rgba(255,139,167,0.4) 0%, rgba(255,139,167,0.1) 40%, transparent 70%)',
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
          filter: 'blur(5px)',
        }}
      />

      {/* Main cursor - Beautiful gradient heart */}
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-[9999] hidden lg:flex items-center justify-center"
        style={{
          transform: 'translate(-50%, -50%)',
        }}
      >
        {/* Outer glow ring */}
        <div
          className="absolute"
          style={{
            width: '28px',
            height: '28px',
            background: 'linear-gradient(135deg, #ff8ba7 0%, #ffc6c7 50%, #ff8ba7 100%)',
            borderRadius: '50%',
            opacity: 0.3,
            filter: 'blur(8px)',
            animation: 'pulse 2s ease-in-out infinite',
          }}
        />

        {/* Inner gradient circle */}
        <div
          style={{
            width: '14px',
            height: '14px',
            background: 'linear-gradient(135deg, #ff8ba7 0%, #ff6b9d 50%, #ff8ba7 100%)',
            borderRadius: '50%',
            boxShadow: '0 0 15px rgba(255,139,167,0.8), 0 0 30px rgba(255,139,167,0.4)',
          }}
        />
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.3); opacity: 0.5; }
        }
      `}</style>
    </>
  );
};

export default HeartCursor;
