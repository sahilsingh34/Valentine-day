import { useState, useEffect, useRef } from 'react';
import { Heart, Star, Trophy, TrendingUp } from 'lucide-react';

const LoveClicker = () => {
    const [love, setLove] = useState(() => {
        const saved = localStorage.getItem('loveClicker');
        return saved ? parseInt(saved) : 0;
    });
    const [clickPower, setClickPower] = useState(1);
    const [floatingNumbers, setFloatingNumbers] = useState<{ id: number; x: number; y: number; value: number }[]>([]);
    const [isPressed, setIsPressed] = useState(false);
    const heartRef = useRef<HTMLButtonElement>(null);
    const idRef = useRef(0);

    // Save to localStorage
    useEffect(() => {
        localStorage.setItem('loveClicker', love.toString());
    }, [love]);

    // Click handler
    const handleClick = (e: React.MouseEvent) => {
        const rect = heartRef.current?.getBoundingClientRect();
        if (!rect) return;

        const power = clickPower;
        setLove(prev => prev + power);

        // Floating number animation
        const newFloat = {
            id: idRef.current++,
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            value: power,
        };
        setFloatingNumbers(prev => [...prev.slice(-10), newFloat]);

        setTimeout(() => {
            setFloatingNumbers(prev => prev.filter(f => f.id !== newFloat.id));
        }, 1000);
    };

    // Upgrade click power
    const upgrade = () => {
        const cost = clickPower * 100;
        if (love >= cost) {
            setLove(prev => prev - cost);
            setClickPower(prev => prev + 1);
        }
    };

    const upgradeCost = clickPower * 100;
    const canUpgrade = love >= upgradeCost;

    // Milestones
    const milestones = [100, 500, 1000, 5000, 10000, 50000, 100000];
    const nextMilestone = milestones.find(m => love < m) || milestones[milestones.length - 1];
    const progress = Math.min((love / nextMilestone) * 100, 100);

    return (
        <section className="py-20 bg-gradient-to-b from-[#faeee7] to-[#fff5f7] dark:from-[#1a1012] dark:to-[#2a1a1d] relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 text-center">
                {/* Header */}
                <span className="text-[#ff8ba7] font-semibold uppercase tracking-wider text-xs mb-2 block">
                    💗 Click for Love!
                </span>
                <h2 className="text-3xl sm:text-5xl font-bold text-[#33272a] dark:text-white mb-2 font-['Petrona']">
                    Love <span className="text-[#ff8ba7]">Clicker</span>
                </h2>

                {/* Love Counter */}
                <div className="flex items-center justify-center gap-3 mb-8">
                    <Heart className="w-8 h-8 text-[#ff8ba7]" fill="#ff8ba7" />
                    <span className="text-5xl font-bold text-[#33272a] dark:text-white">{love.toLocaleString()}</span>
                </div>

                {/* Progress to next milestone */}
                <div className="max-w-md mx-auto mb-8">
                    <div className="flex justify-between text-sm text-[#33272a]/60 dark:text-white/60 mb-2">
                        <span>Progress</span>
                        <span>{nextMilestone.toLocaleString()} ❤️</span>
                    </div>
                    <div className="h-3 bg-white/50 dark:bg-white/10 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-[#ff8ba7] to-[#ff6b9d] rounded-full transition-all duration-300"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                {/* Main Click Area */}
                <div className="relative inline-block mb-8">
                    <button
                        ref={heartRef}
                        onClick={handleClick}
                        onMouseDown={() => setIsPressed(true)}
                        onMouseUp={() => setIsPressed(false)}
                        onMouseLeave={() => setIsPressed(false)}
                        className={`relative w-48 h-48 rounded-full transition-all duration-100 ${isPressed ? 'scale-90' : 'scale-100 hover:scale-105'}`}
                        style={{
                            background: 'linear-gradient(135deg, #ff8ba7 0%, #ff6b9d 50%, #ff8ba7 100%)',
                            boxShadow: isPressed
                                ? '0 5px 20px rgba(255,139,167,0.4)'
                                : '0 15px 40px rgba(255,139,167,0.4), 0 0 60px rgba(255,139,167,0.2)',
                        }}
                    >
                        <Heart className="w-24 h-24 text-white mx-auto" fill="white" />
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-full text-sm font-bold text-[#ff8ba7]">
                            +{clickPower}
                        </div>
                    </button>

                    {/* Floating numbers */}
                    {floatingNumbers.map(f => (
                        <div
                            key={f.id}
                            className="absolute pointer-events-none text-2xl font-bold text-[#ff8ba7] animate-float-up"
                            style={{ left: f.x, top: f.y }}
                        >
                            +{f.value}
                        </div>
                    ))}
                </div>

                {/* Stats & Upgrades */}
                <div className="flex flex-wrap justify-center gap-4 max-w-lg mx-auto">
                    {/* Click Power */}
                    <div className="bg-white/50 dark:bg-white/10 px-6 py-4 rounded-2xl flex items-center gap-3">
                        <TrendingUp className="w-5 h-5 text-[#ff8ba7]" />
                        <div className="text-left">
                            <p className="text-xs text-[#33272a]/60 dark:text-white/60">Power</p>
                            <p className="font-bold text-[#33272a] dark:text-white">{clickPower}/click</p>
                        </div>
                    </div>

                    {/* Upgrade Button */}
                    <button
                        onClick={upgrade}
                        disabled={!canUpgrade}
                        className={`px-6 py-4 rounded-2xl flex items-center gap-3 transition-all ${canUpgrade
                                ? 'bg-gradient-to-r from-[#ff8ba7] to-[#ff6b9d] text-white hover:scale-105'
                                : 'bg-white/30 dark:bg-white/5 text-[#33272a]/40 dark:text-white/40 cursor-not-allowed'
                            }`}
                    >
                        <Star className="w-5 h-5" />
                        <div className="text-left">
                            <p className="text-xs opacity-80">Upgrade</p>
                            <p className="font-bold">{upgradeCost.toLocaleString()} ❤️</p>
                        </div>
                    </button>

                    {/* Achievements */}
                    {love >= 1000 && (
                        <div className="bg-gradient-to-r from-amber-400 to-amber-500 text-white px-6 py-4 rounded-2xl flex items-center gap-3">
                            <Trophy className="w-5 h-5" />
                            <div className="text-left">
                                <p className="text-xs opacity-80">Achievement</p>
                                <p className="font-bold">Love Master!</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <style>{`
                @keyframes float-up {
                    0% { opacity: 1; transform: translateY(0) scale(1); }
                    100% { opacity: 0; transform: translateY(-80px) scale(1.5); }
                }
                .animate-float-up {
                    animation: float-up 1s ease-out forwards;
                }
            `}</style>
        </section>
    );
};

export default LoveClicker;
