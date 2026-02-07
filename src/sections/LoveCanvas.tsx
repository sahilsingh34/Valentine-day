import { useRef, useState, useEffect, useCallback } from 'react';
import { Heart, Trash2, Sparkles } from 'lucide-react';

interface Point {
    x: number;
    y: number;
}

interface Stroke {
    points: Point[];
    color: string;
    width: number;
}

const colors = ['#ff8ba7', '#ff6b9d', '#ffc6c7', '#ff3366', '#ffb6c1', '#ffffff'];

const LoveCanvas = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [currentColor, setCurrentColor] = useState(colors[0]);
    const [strokes, setStrokes] = useState<Stroke[]>([]);
    const [currentStroke, setCurrentStroke] = useState<Point[]>([]);
    const [showSparkles, setShowSparkles] = useState(false);

    const draw = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Clear
        ctx.fillStyle = '#1a1012';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw grid pattern for premium look
        ctx.strokeStyle = 'rgba(255, 139, 167, 0.03)';
        ctx.lineWidth = 1;
        for (let i = 0; i < canvas.width; i += 40) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i, canvas.height);
            ctx.stroke();
        }
        for (let i = 0; i < canvas.height; i += 40) {
            ctx.beginPath();
            ctx.moveTo(0, i);
            ctx.lineTo(canvas.width, i);
            ctx.stroke();
        }

        // Draw all strokes
        [...strokes, { points: currentStroke, color: currentColor, width: 4 }].forEach(stroke => {
            if (stroke.points.length < 2) return;

            ctx.beginPath();
            ctx.strokeStyle = stroke.color;
            ctx.lineWidth = stroke.width;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';

            // Smooth curve through points
            ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
            for (let i = 1; i < stroke.points.length - 1; i++) {
                const xc = (stroke.points[i].x + stroke.points[i + 1].x) / 2;
                const yc = (stroke.points[i].y + stroke.points[i + 1].y) / 2;
                ctx.quadraticCurveTo(stroke.points[i].x, stroke.points[i].y, xc, yc);
            }
            ctx.stroke();

            // Glow effect
            ctx.shadowColor = stroke.color;
            ctx.shadowBlur = 15;
            ctx.stroke();
            ctx.shadowBlur = 0;
        });
    }, [strokes, currentStroke, currentColor]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;

        const handleResize = () => {
            canvas.width = container.clientWidth;
            canvas.height = container.clientHeight;
            draw();
        };

        window.addEventListener('resize', handleResize);
        draw();

        return () => window.removeEventListener('resize', handleResize);
    }, [draw]);

    useEffect(() => {
        draw();
    }, [draw]);

    const getPoint = (e: React.MouseEvent | React.TouchEvent): Point => {
        const canvas = canvasRef.current;
        if (!canvas) return { x: 0, y: 0 };
        const rect = canvas.getBoundingClientRect();

        if ('touches' in e) {
            return {
                x: e.touches[0].clientX - rect.left,
                y: e.touches[0].clientY - rect.top
            };
        }
        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    };

    const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
        setIsDrawing(true);
        const point = getPoint(e);
        setCurrentStroke([point]);
    };

    const continueDrawing = (e: React.MouseEvent | React.TouchEvent) => {
        if (!isDrawing) return;
        const point = getPoint(e);
        setCurrentStroke(prev => [...prev, point]);
    };

    const endDrawing = () => {
        if (currentStroke.length > 1) {
            setStrokes(prev => [...prev, { points: currentStroke, color: currentColor, width: 4 }]);
        }
        setCurrentStroke([]);
        setIsDrawing(false);
    };

    const clearCanvas = () => {
        setStrokes([]);
        setCurrentStroke([]);
    };

    const createMagic = () => {
        setShowSparkles(true);
        // Auto-draw a heart
        const canvas = canvasRef.current;
        if (!canvas) return;

        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const scale = 80;
        const heartPoints: Point[] = [];

        for (let t = 0; t <= Math.PI * 2; t += 0.1) {
            const x = 16 * Math.pow(Math.sin(t), 3);
            const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            heartPoints.push({
                x: centerX + (x / 16) * scale,
                y: centerY + (y / 16) * scale
            });
        }

        setStrokes(prev => [...prev, { points: heartPoints, color: '#ff3366', width: 6 }]);
        setTimeout(() => setShowSparkles(false), 1000);
    };

    return (
        <section id="gallery" className="py-20 sm:py-32 bg-[#1a1012] relative overflow-hidden">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-10">
                    <span className="text-[#ff8ba7] font-semibold uppercase tracking-wider text-xs mb-2 block">
                        🎨 Create Together
                    </span>
                    <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4 font-['Petrona']">
                        Draw Your <span className="text-[#ff8ba7]">Love</span>
                    </h2>
                    <p className="text-white/60 max-w-md mx-auto">
                        Express your feelings on this canvas. Draw hearts, write names, or create art together!
                    </p>
                </div>

                {/* Toolbar */}
                <div className="flex justify-center gap-4 mb-6 flex-wrap">
                    {colors.map(color => (
                        <button
                            key={color}
                            onClick={() => setCurrentColor(color)}
                            className={`w-10 h-10 rounded-full border-2 transition-all duration-300 hover:scale-110 ${currentColor === color ? 'border-white scale-110 shadow-lg' : 'border-transparent'}`}
                            style={{ backgroundColor: color, boxShadow: currentColor === color ? `0 0 20px ${color}` : 'none' }}
                        />
                    ))}
                    <div className="w-px h-10 bg-white/20 mx-2" />
                    <button
                        onClick={createMagic}
                        className="w-10 h-10 rounded-full bg-gradient-to-r from-[#ff8ba7] to-[#ff3366] flex items-center justify-center text-white hover:scale-110 transition-all duration-300"
                        title="Magic Heart"
                    >
                        <Sparkles className="w-5 h-5" />
                    </button>
                    <button
                        onClick={clearCanvas}
                        className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-red-500/50 hover:scale-110 transition-all duration-300"
                        title="Clear"
                    >
                        <Trash2 className="w-5 h-5" />
                    </button>
                </div>

                {/* Canvas */}
                <div
                    ref={containerRef}
                    className="relative w-full h-[450px] rounded-3xl overflow-hidden border border-[#ff8ba7]/20 cursor-crosshair"
                >
                    <canvas
                        ref={canvasRef}
                        onMouseDown={startDrawing}
                        onMouseMove={continueDrawing}
                        onMouseUp={endDrawing}
                        onMouseLeave={endDrawing}
                        onTouchStart={startDrawing}
                        onTouchMove={continueDrawing}
                        onTouchEnd={endDrawing}
                        className="block w-full h-full touch-none"
                    />

                    {/* Sparkle overlay */}
                    {showSparkles && (
                        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                            <Heart className="w-32 h-32 text-[#ff8ba7] animate-ping" fill="#ff8ba7" />
                        </div>
                    )}

                    {/* Hint */}
                    {strokes.length === 0 && currentStroke.length === 0 && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <p className="text-white/30 text-lg">Start drawing...</p>
                        </div>
                    )}
                </div>

                {/* Message */}
                <div className="text-center mt-8">
                    <p className="text-white/40 text-sm">
                        💡 Try the ✨ button for a magical surprise!
                    </p>
                </div>
            </div>
        </section>
    );
};

export default LoveCanvas;
