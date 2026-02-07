import { useEffect, useRef } from 'react';

const PremiumGlow = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const frameIdRef = useRef<number | null>(null);
    const timeRef = useRef(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const ctx = canvas.getContext('2d', { alpha: false }); // Optimization
        if (!ctx) return;

        let width = container.clientWidth;
        let height = container.clientHeight;

        const colors = [
            { r: 255, g: 139, b: 167 }, // #ff8ba7
            { r: 255, g: 198, b: 199 }, // #ffc6c7
            { r: 100, g: 50, b: 70 },   // Darker tone
        ];

        interface Orb {
            x: number;
            y: number;
            vx: number;
            vy: number;
            radius: number;
            color: { r: number, g: number, b: number };
            baseRadius: number;
        }

        const orbs: Orb[] = [];

        const init = () => {
            width = container.clientWidth;
            height = container.clientHeight;
            canvas.width = width;
            canvas.height = height;

            orbs.length = 0;
            for (let i = 0; i < 4; i++) {
                orbs.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.3,
                    vy: (Math.random() - 0.5) * 0.3,
                    radius: Math.random() * 150 + 100,
                    baseRadius: Math.random() * 150 + 100,
                    color: colors[i % colors.length]
                });
            }
        };

        const mouse = { x: width / 2, y: height / 2 };

        const handleMouseMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        };

        // Use IntersectionObserver to pause animation when off-screen
        let isVisible = false;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                isVisible = entry.isIntersecting;
                if (isVisible) {
                    if (!frameIdRef.current) loop();
                } else {
                    if (frameIdRef.current) {
                        cancelAnimationFrame(frameIdRef.current);
                        frameIdRef.current = null;
                    }
                }
            });
        }, { threshold: 0.1 });

        observer.observe(container);

        const loop = () => {
            if (!isVisible) return;

            ctx.fillStyle = '#33272a';
            ctx.fillRect(0, 0, width, height);

            orbs.forEach(orb => {
                orb.x += orb.vx;
                orb.y += orb.vy;

                if (orb.x < -100 || orb.x > width + 100) orb.vx *= -1;
                if (orb.y < -100 || orb.y > height + 100) orb.vy *= -1;

                const dx = mouse.x - orb.x;
                const dy = mouse.y - orb.y;
                const dist = Math.hypot(dx, dy);

                if (dist < 300) {
                    orb.x += dx * 0.002;
                    orb.y += dy * 0.002;
                }

                // Optimized movement
                orb.x += Math.sin(timeRef.current * 0.0005 + orb.radius) * 0.1;
                orb.y += Math.cos(timeRef.current * 0.0005 + orb.radius) * 0.1;

                // Simple radial gradient (expensive but limited count)
                const gradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius);
                gradient.addColorStop(0, `rgba(${orb.color.r}, ${orb.color.g}, ${orb.color.b}, 0.6)`);
                gradient.addColorStop(1, `rgba(${orb.color.r}, ${orb.color.g}, ${orb.color.b}, 0)`);

                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
                ctx.fill();
            });

            timeRef.current += 16;
            frameIdRef.current = requestAnimationFrame(loop);
        };

        window.addEventListener('resize', init);
        container.addEventListener('mousemove', handleMouseMove);

        init();
        // loop() is started by observer

        return () => {
            window.removeEventListener('resize', init);
            container.removeEventListener('mousemove', handleMouseMove);
            observer.disconnect();
            if (frameIdRef.current) cancelAnimationFrame(frameIdRef.current);
        };
    }, []);

    return (
        <div ref={containerRef} className="absolute inset-0 w-full h-full overflow-hidden bg-[#33272a]">
            <canvas ref={canvasRef} className="block w-full h-full opacity-80" />
            <div className="absolute inset-0 pointer-events-none bg-black/10" />
        </div>
    );
};

export default PremiumGlow;
