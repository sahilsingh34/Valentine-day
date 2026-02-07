import { useState, useEffect, useRef, useCallback } from 'react';
import { Heart, Play, RotateCcw, Trophy } from 'lucide-react';

interface FallingHeart {
    id: number;
    x: number;
    y: number;
    speed: number;
    size: number;
    points: number;
    color: string;
}

const LoveGame = () => {
    const [gameState, setGameState] = useState<'idle' | 'playing' | 'ended'>('idle');
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30);
    const [hearts, setHearts] = useState<FallingHeart[]>([]);
    const gameAreaRef = useRef<HTMLDivElement>(null);
    const heartIdRef = useRef(0);

    // Load high score from localStorage
    useEffect(() => {
        const saved = localStorage.getItem('loveGameHighScore');
        if (saved) setHighScore(parseInt(saved));
    }, []);

    // Game timer
    useEffect(() => {
        if (gameState !== 'playing') return;

        if (timeLeft <= 0) {
            setGameState('ended');
            if (score > highScore) {
                setHighScore(score);
                localStorage.setItem('loveGameHighScore', score.toString());
            }
            return;
        }

        const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000);
        return () => clearTimeout(timer);
    }, [gameState, timeLeft, score, highScore]);

    // Spawn hearts
    useEffect(() => {
        if (gameState !== 'playing') return;

        const spawnInterval = setInterval(() => {
            const colors = ['#ff8ba7', '#ff6b9d', '#ffc6c7', '#ff3366'];
            const isGolden = Math.random() < 0.1; // 10% chance for golden heart

            const newHeart: FallingHeart = {
                id: heartIdRef.current++,
                x: Math.random() * 80 + 10, // 10-90%
                y: -10,
                speed: Math.random() * 1.5 + 1,
                size: isGolden ? 48 : Math.random() * 20 + 24,
                points: isGolden ? 50 : 10,
                color: isGolden ? '#FFD700' : colors[Math.floor(Math.random() * colors.length)]
            };

            setHearts(prev => [...prev, newHeart]);
        }, 600);

        return () => clearInterval(spawnInterval);
    }, [gameState]);

    // Move hearts down
    useEffect(() => {
        if (gameState !== 'playing') return;

        const moveInterval = setInterval(() => {
            setHearts(prev =>
                prev
                    .map(h => ({ ...h, y: h.y + h.speed }))
                    .filter(h => h.y < 110) // Remove if off screen
            );
        }, 30);

        return () => clearInterval(moveInterval);
    }, [gameState]);

    const catchHeart = useCallback((heartId: number, points: number) => {
        setScore(s => s + points);
        setHearts(prev => prev.filter(h => h.id !== heartId));

        // Create burst effect (simple visual feedback)
        // Could add particles here later
    }, []);

    const startGame = () => {
        setGameState('playing');
        setScore(0);
        setTimeLeft(30);
        setHearts([]);
        heartIdRef.current = 0;
    };

    const resetGame = () => {
        setGameState('idle');
        setScore(0);
        setTimeLeft(30);
        setHearts([]);
    };

    return (
        <section id="love-game" className="py-20 sm:py-32 bg-gradient-to-b from-[#faeee7] to-white dark:from-[#1a1012] dark:to-[#2a1a1d] relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-10">
                    <span className="text-[#ff8ba7] font-semibold uppercase tracking-wider text-xs mb-2 block">
                        Fun & Games
                    </span>
                    <h2 className="text-3xl sm:text-5xl font-bold text-[#33272a] dark:text-white mb-4 font-['Petrona']">
                        Catch the <span className="text-[#ff8ba7]">Hearts</span>
                    </h2>
                    <p className="text-[#33272a]/60 dark:text-white/60 max-w-md mx-auto">
                        Click on falling hearts to catch them! Golden hearts are worth more. How many can you collect in 30 seconds?
                    </p>
                </div>

                {/* Game Stats */}
                <div className="flex justify-center gap-8 mb-6">
                    <div className="text-center">
                        <p className="text-sm text-[#33272a]/60 dark:text-white/60 uppercase tracking-wider">Score</p>
                        <p className="text-4xl font-bold text-[#ff8ba7]">{score}</p>
                    </div>
                    <div className="text-center">
                        <p className="text-sm text-[#33272a]/60 dark:text-white/60 uppercase tracking-wider">Time</p>
                        <p className={`text-4xl font-bold ${timeLeft <= 5 ? 'text-red-500 animate-pulse' : 'text-[#33272a] dark:text-white'}`}>
                            {timeLeft}s
                        </p>
                    </div>
                    <div className="text-center">
                        <p className="text-sm text-[#33272a]/60 dark:text-white/60 uppercase tracking-wider flex items-center gap-1 justify-center">
                            <Trophy className="w-3 h-3" /> Best
                        </p>
                        <p className="text-4xl font-bold text-amber-500">{highScore}</p>
                    </div>
                </div>

                {/* Game Area */}
                <div
                    ref={gameAreaRef}
                    className="relative w-full h-[400px] bg-gradient-to-b from-[#fff5f7] to-[#ffe8ec] dark:from-[#2a1a1d] dark:to-[#3a2a2d] rounded-3xl border border-[#ff8ba7]/20 overflow-hidden shadow-inner"
                >
                    {/* Idle State */}
                    {gameState === 'idle' && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                            <Heart className="w-20 h-20 text-[#ff8ba7] mb-6 animate-pulse" fill="#ff8ba7" />
                            <button
                                onClick={startGame}
                                className="px-8 py-4 bg-[#ff8ba7] hover:bg-[#ff6b9d] text-white rounded-full font-bold text-lg flex items-center gap-3 transition-all duration-300 hover:scale-105 shadow-lg"
                            >
                                <Play className="w-5 h-5 fill-white" />
                                Start Game
                            </button>
                        </div>
                    )}

                    {/* Playing State - Falling Hearts */}
                    {gameState === 'playing' && hearts.map(heart => (
                        <button
                            key={heart.id}
                            onClick={() => catchHeart(heart.id, heart.points)}
                            className="absolute transition-transform duration-100 hover:scale-125 active:scale-90 cursor-pointer z-20"
                            style={{
                                left: `${heart.x}%`,
                                top: `${heart.y}%`,
                                transform: 'translate(-50%, -50%)',
                            }}
                        >
                            <Heart
                                style={{ width: heart.size, height: heart.size, color: heart.color, fill: heart.color }}
                                className={heart.points > 10 ? 'animate-spin' : 'animate-bounce'}
                            />
                        </button>
                    ))}

                    {/* Ended State */}
                    {gameState === 'ended' && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-black/20 backdrop-blur-sm">
                            <h3 className="text-4xl font-bold text-[#33272a] dark:text-white mb-2 font-['Petrona']">
                                {score >= highScore && score > 0 ? '🎉 New High Score!' : 'Game Over!'}
                            </h3>
                            <p className="text-6xl font-bold text-[#ff8ba7] mb-6">{score}</p>
                            <div className="flex gap-4">
                                <button
                                    onClick={startGame}
                                    className="px-6 py-3 bg-[#ff8ba7] hover:bg-[#ff6b9d] text-white rounded-full font-bold flex items-center gap-2 transition-all duration-300 hover:scale-105"
                                >
                                    <Play className="w-4 h-4 fill-white" />
                                    Play Again
                                </button>
                                <button
                                    onClick={resetGame}
                                    className="px-6 py-3 bg-white/80 dark:bg-black/40 text-[#33272a] dark:text-white rounded-full font-bold flex items-center gap-2 transition-all duration-300 hover:scale-105"
                                >
                                    <RotateCcw className="w-4 h-4" />
                                    Menu
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Decorative elements */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#ff8ba7]/30 to-transparent" />
                </div>

                {/* Tips */}
                <p className="text-center text-sm text-[#33272a]/40 dark:text-white/40 mt-6">
                    💡 Tip: Golden hearts spin and are worth <span className="text-amber-500 font-bold">50 points</span>!
                </p>
            </div>
        </section>
    );
};

export default LoveGame;
