import { useRef, useEffect, useState, useCallback } from 'react';
import { Sparkles, Star, Heart } from 'lucide-react';
import gsap from 'gsap';

interface Point {
    x: number;
    y: number;
    id: number;
    isTarget: boolean;
    connected: boolean;
}

const LoveConstellation = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [points, setPoints] = useState<Point[]>([]);
    const [connections, setConnections] = useState<number[][]>([]);
    const [isComplete, setIsComplete] = useState(false);
    const [score, setScore] = useState(0);

    const generateHeartPoints = useCallback((width: number, height: number) => {
        const center = { x: width / 2, y: height / 2 };
        const heartPoints: Point[] = [];
        const scale = Math.min(width, height) / 10;

        // Define heart shape points (simplified)
        const tValues = [0, 0.4, 0.8, 1.2, 1.6, 2.0, 2.4, 2.8, 3.14, 3.5, 3.9, 4.3, 4.7, 5.1, 5.5, 5.9, 6.28];
        tValues.forEach((t, i) => {
            const x = 16 * Math.pow(Math.sin(t), 3);
            const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            heartPoints.push({
                id: i,
                x: center.x + x * scale,
                y: center.y + y * scale,
                isTarget: true,
                connected: false
            });
        });

        // Add some random "filler" stars
        for (let i = 0; i < 20; i++) {
            heartPoints.push({
                id: heartPoints.length,
                x: Math.random() * width,
                y: Math.random() * height,
                isTarget: false,
                connected: false
            });
        }

        return heartPoints.sort(() => Math.random() - 0.5);
    }, []);

    useEffect(() => {
        const resize = () => {
            if (containerRef.current && canvasRef.current) {
                canvasRef.current.width = containerRef.current.clientWidth;
                canvasRef.current.height = containerRef.current.clientHeight;
                setPoints(generateHeartPoints(canvasRef.current.width, canvasRef.current.height));
            }
        };

        window.addEventListener('resize', resize);
        resize();
        return () => window.removeEventListener('resize', resize);
    }, [generateHeartPoints]);

    const draw = useCallback(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!ctx || !canvas) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw connections
        connections.forEach(([p1Idx, p2Idx]) => {
            const p1 = points[p1Idx];
            const p2 = points[p2Idx];
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = 'rgba(255, 139, 167, 0.5)';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Glow effect for lines
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#ff8ba7';
            ctx.stroke();
            ctx.shadowBlur = 0;
        });

        // Draw points
        points.forEach((p) => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.isTarget ? 4 : 2, 0, Math.PI * 2);
            ctx.fillStyle = p.connected ? '#ff8ba7' : p.isTarget ? '#fff' : 'rgba(255, 255, 255, 0.3)';
            ctx.fill();

            if (p.isTarget) {
                ctx.shadowBlur = 15;
                ctx.shadowColor = '#fff';
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        });
    }, [points, connections]);

    useEffect(() => {
        draw();
    }, [draw]);

    const handleCanvasClick = (e: React.MouseEvent) => {
        const rect = canvasRef.current?.getBoundingClientRect();
        if (!rect) return;

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Find clicked star
        const clickedPointIdx = points.findIndex(p =>
            Math.sqrt(Math.pow(p.x - x, 2) + Math.pow(p.y - y, 2)) < 15
        );

        if (clickedPointIdx !== -1) {
            const point = points[clickedPointIdx];
            if (point.isTarget && !point.connected) {
                // Connect to previous matched target or just mark as found
                setPoints(prev => prev.map((p, idx) =>
                    idx === clickedPointIdx ? { ...p, connected: true } : p
                ));
                setScore(prev => prev + 100);

                // Trigger small sparkle animation at point
                gsap.to(`.sparkle-${point.id}`, {
                    opacity: 1,
                    scale: 3,
                    duration: 0.5,
                    onComplete: () => {
                        gsap.to(`.sparkle-${point.id}`, { opacity: 0, scale: 0, duration: 0.2 });
                    }
                });
            }
        }
    };

    const reset = () => {
        setIsComplete(false);
        setScore(0);
        setConnections([]);
        if (canvasRef.current) {
            setPoints(generateHeartPoints(canvasRef.current.width, canvasRef.current.height));
        }
    };

    return (
        <section className="py-24 bg-[#0a0510] relative overflow-hidden">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(40,10,40,1)_0%,rgba(10,5,16,1)_100%)]" />

            <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
                <span className="text-purple-400 font-semibold uppercase tracking-wider text-xs mb-2 block font-mono">
                    ✨ Celestial Discovery
                </span>
                <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4 font-['Petrona']">
                    Heart <span className="text-[#ff8ba7]">Constellation</span>
                </h2>
                <p className="text-white/40 mb-10 max-w-md mx-auto">
                    Connect the glowing stars in the night sky to reveal the hidden constellation of love.
                </p>

                <div className="flex justify-center items-center gap-8 mb-6">
                    <div className="bg-white/5 border border-white/10 px-6 py-3 rounded-full backdrop-blur-md">
                        <span className="text-white/60 text-sm mr-2">Energy:</span>
                        <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-[#ff8ba7]">
                            {score}
                        </span>
                    </div>
                </div>

                <div
                    ref={containerRef}
                    className="relative w-full h-[500px] rounded-3xl border border-white/10 bg-black/40 overflow-hidden cursor-crosshair group"
                >
                    <canvas
                        ref={canvasRef}
                        onClick={handleCanvasClick}
                        className="w-full h-full"
                    />

                    {/* Hint overlay */}
                    {score === 0 && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity group-hover:opacity-0">
                            <div className="text-center">
                                <Star className="w-12 h-12 text-white/20 mx-auto mb-4 animate-twinkle" />
                                <p className="text-white/20 font-medium">Click the bright stars to connect them</p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="mt-8 flex justify-center gap-4">
                    <button
                        onClick={reset}
                        className="text-white/40 hover:text-white transition-colors text-sm underline underline-offset-4"
                    >
                        Reset Constellation
                    </button>
                </div>
            </div>

            <style>{`
                @keyframes twinkle {
                    0%, 100% { transform: scale(1); opacity: 0.2; }
                    50% { transform: scale(1.2); opacity: 0.4; }
                }
                .animate-twinkle { animation: twinkle 3s infinite; }
            `}</style>
        </section>
    );
};

export default LoveConstellation;
