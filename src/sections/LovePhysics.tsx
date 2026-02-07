import { useEffect, useRef, useCallback } from 'react';

interface Particle {
    x: number;
    y: number;
    originX: number;
    originY: number;
    vx: number;
    vy: number;
    size: number;
    color: string;
    life: number;
}

const LovePhysics = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const particlesRef = useRef<Particle[]>([]);
    const mouseRef = useRef({ x: 0, y: 0, pressed: false });
    const frameRef = useRef<number>(0);
    const pulseRef = useRef(0);

    const createHeartShape = useCallback((width: number, height: number, count: number) => {
        const particles: Particle[] = [];
        const centerX = width / 2;
        const centerY = height / 2;
        const scale = Math.min(width, height) * 0.35;

        for (let i = 0; i < count; i++) {
            // Heart parametric equation
            const t = (i / count) * Math.PI * 2;
            const x = 16 * Math.pow(Math.sin(t), 3);
            const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

            const px = centerX + (x / 16) * scale;
            const py = centerY + (y / 16) * scale;

            particles.push({
                x: px + (Math.random() - 0.5) * 20,
                y: py + (Math.random() - 0.5) * 20,
                originX: px,
                originY: py,
                vx: 0,
                vy: 0,
                size: Math.random() * 3 + 2,
                color: `hsl(${340 + Math.random() * 30}, ${70 + Math.random() * 30}%, ${60 + Math.random() * 20}%)`,
                life: 1
            });
        }

        // Fill inside with more particles
        for (let i = 0; i < count * 0.5; i++) {
            const t = Math.random() * Math.PI * 2;
            const r = Math.random() * 0.8;
            const x = 16 * Math.pow(Math.sin(t), 3) * r;
            const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * r;

            const px = centerX + (x / 16) * scale;
            const py = centerY + (y / 16) * scale;

            particles.push({
                x: px,
                y: py,
                originX: px,
                originY: py,
                vx: 0,
                vy: 0,
                size: Math.random() * 2 + 1,
                color: `hsl(${350 + Math.random() * 20}, 80%, ${70 + Math.random() * 20}%)`,
                life: 1
            });
        }

        return particles;
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = container.clientWidth;
        let height = container.clientHeight;

        const init = () => {
            width = container.clientWidth;
            height = container.clientHeight;
            canvas.width = width;
            canvas.height = height;
            particlesRef.current = createHeartShape(width, height, 200);
        };

        init();
        window.addEventListener('resize', init);

        const handleMouseMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            mouseRef.current.x = e.clientX - rect.left;
            mouseRef.current.y = e.clientY - rect.top;
        };

        const handleMouseDown = () => {
            mouseRef.current.pressed = true;
        };

        const handleMouseUp = () => {
            mouseRef.current.pressed = false;
        };

        const handleClick = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const clickY = e.clientY - rect.top;

            // Create explosion effect
            for (let i = 0; i < 30; i++) {
                const angle = (Math.PI * 2 * i) / 30;
                const speed = 5 + Math.random() * 10;
                particlesRef.current.push({
                    x: clickX,
                    y: clickY,
                    originX: clickX,
                    originY: clickY,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    size: Math.random() * 4 + 2,
                    color: `hsl(${340 + Math.random() * 40}, 90%, 60%)`,
                    life: 1
                });
            }
        };

        container.addEventListener('mousemove', handleMouseMove);
        container.addEventListener('mousedown', handleMouseDown);
        container.addEventListener('mouseup', handleMouseUp);
        container.addEventListener('click', handleClick);

        const animate = () => {
            ctx.fillStyle = 'rgba(250, 238, 231, 0.15)'; // Soft fade for trail
            ctx.fillRect(0, 0, width, height);

            pulseRef.current += 0.05;
            const pulse = Math.sin(pulseRef.current) * 0.1 + 1;

            particlesRef.current.forEach((p, index) => {
                // Mouse repulsion
                const dx = p.x - mouseRef.current.x;
                const dy = p.y - mouseRef.current.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const force = mouseRef.current.pressed ? 300 : 150;

                if (dist < force) {
                    const angle = Math.atan2(dy, dx);
                    const pushForce = (force - dist) / force;
                    p.vx += Math.cos(angle) * pushForce * 3;
                    p.vy += Math.sin(angle) * pushForce * 3;
                }

                // Return to origin with pulse effect
                const targetX = p.originX + (p.originX - width / 2) * (pulse - 1) * 0.5;
                const targetY = p.originY + (p.originY - height / 2) * (pulse - 1) * 0.5;

                p.vx += (targetX - p.x) * 0.03;
                p.vy += (targetY - p.y) * 0.03;

                // Apply friction
                p.vx *= 0.92;
                p.vy *= 0.92;

                // Update position
                p.x += p.vx;
                p.y += p.vy;

                // Explosion particles fade out
                if (p.life < 1) {
                    p.life -= 0.02;
                }

                // Remove dead particles (explosion particles only)
                if (p.life <= 0) {
                    particlesRef.current.splice(index, 1);
                    return;
                }

                // Draw particle with glow
                const glowSize = p.size * 2;
                const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowSize);
                gradient.addColorStop(0, p.color);
                gradient.addColorStop(0.4, p.color.replace(')', ', 0.5)').replace('hsl', 'hsla'));
                gradient.addColorStop(1, 'transparent');

                ctx.beginPath();
                ctx.arc(p.x, p.y, glowSize, 0, Math.PI * 2);
                ctx.fillStyle = gradient;
                ctx.fill();

                // Core particle
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();
            });

            frameRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', init);
            container.removeEventListener('mousemove', handleMouseMove);
            container.removeEventListener('mousedown', handleMouseDown);
            container.removeEventListener('mouseup', handleMouseUp);
            container.removeEventListener('click', handleClick);
            cancelAnimationFrame(frameRef.current);
        };
    }, [createHeartShape]);

    return (
        <section id="about" className="relative py-20 sm:py-32 bg-[#faeee7] dark:bg-[#1a1012] overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-10">
                    <span className="text-[#ff8ba7] font-semibold uppercase tracking-wider text-xs mb-2 block">
                        ✨ Interactive Magic
                    </span>
                    <h2 className="text-3xl sm:text-5xl font-bold text-[#33272a] dark:text-white mb-4 font-['Petrona']">
                        Touch Our <span className="text-[#ff8ba7]">Heart</span>
                    </h2>
                    <p className="text-[#33272a]/60 dark:text-white/60 max-w-md mx-auto">
                        Move your mouse to interact with the heart, or click to create explosions of love!
                    </p>
                </div>

                {/* Interactive Canvas */}
                <div
                    ref={containerRef}
                    className="relative w-full h-[500px] rounded-3xl overflow-hidden cursor-pointer bg-[#faeee7] dark:bg-[#1a1012] border border-[#ff8ba7]/10"
                >
                    <canvas ref={canvasRef} className="block w-full h-full" />

                    {/* Hint overlay */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center pointer-events-none">
                        <p className="text-sm text-[#33272a]/40 dark:text-white/40 bg-white/50 dark:bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full">
                            🖱️ Move to disturb • Click to explode • Hold for more force
                        </p>
                    </div>
                </div>

                {/* Love Message */}
                <div className="text-center mt-10">
                    <p className="text-xl text-[#33272a] dark:text-white/90 font-['Petrona'] italic max-w-2xl mx-auto">
                        "Every particle represents a moment we've shared. Together, they form something beautiful — just like us."
                    </p>
                </div>
            </div>
        </section>
    );
};

export default LovePhysics;
