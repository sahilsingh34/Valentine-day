import { useState, useEffect, useCallback, useRef } from 'react';
import { Heart, Zap } from 'lucide-react';

interface Bubble {
    id: number;
    x: number;
    y: number;
    size: number;
    speed: number;
    color: string;
    popped: boolean;
}

const colors = ['#ff8ba7', '#ff6b9d', '#ffc6c7', '#ffb6c1', '#ff69b4', '#ff1493'];

const LoveBubbles = () => {
    const [bubbles, setBubbles] = useState<Bubble[]>([]);
    const [score, setScore] = useState(0);
    const [combo, setCombo] = useState(0);
    const [showCombo, setShowCombo] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const lastPopTime = useRef(Date.now());
    const idCounter = useRef(0);

    // Spawn bubbles
    useEffect(() => {
        const spawnBubble = () => {
            const container = containerRef.current;
            if (!container) return;
            const rect = container.getBoundingClientRect();

            const newBubble: Bubble = {
                id: idCounter.current++,
                x: Math.random() * (rect.width - 80) + 40,
                y: rect.height + 50,
                size: 40 + Math.random() * 40,
                speed: 1 + Math.random() * 2,
                color: colors[Math.floor(Math.random() * colors.length)],
                popped: false,
            };

            setBubbles(prev => [...prev.slice(-15), newBubble]); // Keep max 15 bubbles
        };

        const interval = setInterval(spawnBubble, 800);
        return () => clearInterval(interval);
    }, []);

    // Move bubbles up
    useEffect(() => {
        const moveInterval = setInterval(() => {
            setBubbles(prev =>
                prev
                    .map(b => ({ ...b, y: b.y - b.speed }))
                    .filter(b => b.y > -100 && !b.popped)
            );
        }, 16);
        return () => clearInterval(moveInterval);
    }, []);

    // Pop bubble
    const popBubble = useCallback((id: number, size: number) => {
        const now = Date.now();
        const timeDiff = now - lastPopTime.current;
        lastPopTime.current = now;

        // Combo system - if popped within 500ms
        if (timeDiff < 500) {
            setCombo(prev => prev + 1);
            setShowCombo(true);
            setTimeout(() => setShowCombo(false), 300);
        } else {
            setCombo(0);
        }

        const points = Math.round(10 + (100 - size) / 2 + combo * 5);
        setScore(prev => prev + points);

        setBubbles(prev => prev.filter(b => b.id !== id));
    }, [combo]);

    return (
        <section className="py-20 bg-gradient-to-b from-[#1a1012] to-[#2a1a1d] relative overflow-hidden">
            <div className="max-w-5xl mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-6 relative z-10">
                    <span className="text-[#ff8ba7] font-semibold uppercase tracking-wider text-xs mb-2 block">
                        🫧 Pop the Bubbles!
                    </span>
                    <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4 font-['Petrona']">
                        Love <span className="text-[#ff8ba7]">Bubbles</span>
                    </h2>

                    {/* Score */}
                    <div className="flex items-center justify-center gap-6">
                        <div className="flex items-center gap-2 bg-white/10 px-6 py-3 rounded-full">
                            <Heart className="w-5 h-5 text-[#ff8ba7]" fill="#ff8ba7" />
                            <span className="text-2xl font-bold text-white">{score}</span>
                        </div>

                        {/* Combo indicator */}
                        {combo > 1 && (
                            <div className={`flex items-center gap-2 bg-gradient-to-r from-[#ff8ba7] to-[#ff6b9d] px-4 py-2 rounded-full transition-all duration-200 ${showCombo ? 'scale-125' : 'scale-100'}`}>
                                <Zap className="w-4 h-4 text-white" />
                                <span className="text-white font-bold">{combo}x COMBO!</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Game Area */}
                <div
                    ref={containerRef}
                    className="relative h-[400px] rounded-3xl border border-[#ff8ba7]/20 overflow-hidden"
                    style={{ background: 'linear-gradient(to bottom, rgba(255,139,167,0.05) 0%, transparent 50%)' }}
                >
                    {bubbles.map(bubble => (
                        <button
                            key={bubble.id}
                            onClick={() => popBubble(bubble.id, bubble.size)}
                            className="absolute rounded-full transition-transform hover:scale-110 active:scale-90 cursor-pointer"
                            style={{
                                left: bubble.x,
                                top: bubble.y,
                                width: bubble.size,
                                height: bubble.size,
                                background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.8) 0%, ${bubble.color} 50%, ${bubble.color}aa 100%)`,
                                boxShadow: `0 0 20px ${bubble.color}50, inset 0 0 20px rgba(255,255,255,0.3)`,
                                transform: 'translate(-50%, -50%)',
                            }}
                        />
                    ))}

                    {/* Hint when empty */}
                    {bubbles.length < 3 && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <p className="text-white/30 text-lg">Pop the bubbles! 🫧</p>
                        </div>
                    )}
                </div>

                <p className="text-center text-white/40 text-sm mt-4">
                    💡 Pop quickly for combos! Smaller bubbles = more points
                </p>
            </div>
        </section>
    );
};

export default LoveBubbles;
