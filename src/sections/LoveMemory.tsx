import { useState, useEffect, useCallback } from 'react';
import { Heart, Star, Sparkles, Moon, Sun, Cloud, Music, Ghost, Gift, Coffee } from 'lucide-react';
import gsap from 'gsap';

interface Card {
    id: number;
    icon: React.ReactNode;
    type: string;
    isFlipped: boolean;
    isMatched: boolean;
}

const icons = [
    { type: 'heart', icon: <Heart className="w-8 h-8 text-[#ff8ba7]" fill="#ff8ba7" /> },
    { type: 'star', icon: <Star className="w-8 h-8 text-amber-400" fill="currentColor" /> },
    { type: 'sparkle', icon: <Sparkles className="w-8 h-8 text-blue-400" /> },
    { type: 'moon', icon: <Moon className="w-8 h-8 text-indigo-400" fill="currentColor" /> },
    { type: 'sun', icon: <Sun className="w-8 h-8 text-orange-400" fill="currentColor" /> },
    { type: 'cloud', icon: <Cloud className="w-8 h-8 text-cyan-400" fill="currentColor" /> },
    { type: 'music', icon: <Music className="w-8 h-8 text-purple-400" /> },
    { type: 'gift', icon: <Gift className="w-8 h-8 text-rose-400" fill="currentColor" /> },
];

const LoveMemory = () => {
    const [cards, setCards] = useState<Card[]>([]);
    const [flippedCards, setFlippedCards] = useState<number[]>([]);
    const [moves, setMoves] = useState(0);
    const [matches, setMatches] = useState(0);
    const [isLocked, setIsLocked] = useState(false);
    const [gameStatus, setGameStatus] = useState<'idle' | 'playing' | 'won'>('idle');

    const initializeGame = useCallback(() => {
        const duplicatedIcons = [...icons, ...icons];
        const shuffledCards = duplicatedIcons
            .sort(() => Math.random() - 0.5)
            .map((item, index) => ({
                id: index,
                icon: item.icon,
                type: item.type,
                isFlipped: false,
                isMatched: false,
            }));
        setCards(shuffledCards);
        setMoves(0);
        setMatches(0);
        setFlippedCards([]);
        setGameStatus('playing');
        setIsLocked(false);
    }, []);

    useEffect(() => {
        if (flippedCards.length === 2) {
            setIsLocked(true);
            const [first, second] = flippedCards;

            if (cards[first].type === cards[second].type) {
                // Match found
                setTimeout(() => {
                    setCards(prev => prev.map((card, idx) =>
                        idx === first || idx === second ? { ...card, isMatched: true } : card
                    ));
                    setMatches(prev => prev + 1);
                    setFlippedCards([]);
                    setIsLocked(false);
                }, 600);
            } else {
                // No match
                setTimeout(() => {
                    setCards(prev => prev.map((card, idx) =>
                        idx === first || idx === second ? { ...card, isFlipped: false } : card
                    ));
                    setFlippedCards([]);
                    setIsLocked(false);
                }, 1000);
            }
            setMoves(prev => prev + 1);
        }
    }, [flippedCards, cards]);

    useEffect(() => {
        if (matches === icons.length && gameStatus === 'playing') {
            setGameStatus('won');
            gsap.to('.victory-confetti', {
                opacity: 1,
                scale: 1,
                duration: 0.5,
                stagger: 0.1,
                ease: 'back.out',
            });
        }
    }, [matches, gameStatus]);

    const handleCardClick = (index: number) => {
        if (isLocked || cards[index].isFlipped || cards[index].isMatched) return;

        setCards(prev => prev.map((card, idx) =>
            idx === index ? { ...card, isFlipped: true } : card
        ));
        setFlippedCards(prev => [...prev, index]);
    };

    return (
        <section id="memory-game" className="py-24 premium-bg dark:premium-bg-dark relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <span className="text-[#ff8ba7] font-semibold uppercase tracking-wider text-xs mb-2 block">
                    🧠 Test Your Memory
                </span>
                <h2 className="text-3xl sm:text-5xl font-bold text-[#33272a] dark:text-white mb-6 font-['Petrona']">
                    Love <span className="text-[#ff8ba7]">Memory</span> Match
                </h2>

                {gameStatus === 'idle' ? (
                    <div className="flex flex-col items-center justify-center h-[500px] liquid-glass rounded-3xl p-12">
                        <Heart className="w-16 h-16 text-[#ff8ba7] mb-6 animate-pulse" fill="#ff8ba7" />
                        <h3 className="text-2xl font-bold text-[#33272a] dark:text-white mb-4">Ready to start?</h3>
                        <p className="text-[#33272a]/60 dark:text-white/60 mb-8 max-w-sm">
                            Match all the aesthetic icons to win! It's harder than it looks.
                        </p>
                        <button
                            onClick={initializeGame}
                            className="bg-gradient-to-r from-[#ff8ba7] to-[#ff6b9d] text-white px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform"
                        >
                            Start Game
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="flex justify-between items-center mb-8 bg-white/50 dark:bg-white/10 px-6 py-4 rounded-2xl max-w-sm mx-auto backdrop-blur-sm">
                            <div className="text-center">
                                <p className="text-xs text-[#33272a]/60 dark:text-white/60">Moves</p>
                                <p className="text-xl font-bold text-[#33272a] dark:text-white">{moves}</p>
                            </div>
                            <div className="w-px h-8 bg-[#ff8ba7]/30" />
                            <div className="text-center">
                                <p className="text-xs text-[#33272a]/60 dark:text-white/60">Matches</p>
                                <p className="text-xl font-bold text-[#33272a] dark:text-white">{matches}/{icons.length}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto">
                            {cards.map((card, index) => (
                                <div
                                    key={card.id}
                                    onClick={() => handleCardClick(index)}
                                    className={`aspect-square relative cursor-pointer transform transition-all duration-500 preserve-3d ${card.isFlipped || card.isMatched ? 'rotate-y-180' : ''}`}
                                >
                                    {/* Front (Hidden) */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#ffc6c7] to-[#ff8ba7] rounded-xl backface-hidden flex items-center justify-center shadow-lg border-2 border-white/20">
                                        <Heart className="w-8 h-8 text-white/50" />
                                    </div>

                                    {/* Back (Visible Icon) */}
                                    <div className="absolute inset-0 liquid-glass rounded-xl backface-hidden rotate-y-180 flex items-center justify-center border-2 border-[#ff8ba7]/30 shadow-inner">
                                        {card.icon}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={initializeGame}
                            className="mt-12 text-[#ff8ba7] hover:text-[#ff6b9d] font-semibold flex items-center gap-2 mx-auto"
                        >
                            Restart Game
                        </button>
                    </>
                )}

                {/* Victory Modal */}
                {gameStatus === 'won' && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
                        <div className="liquid-glass-pink max-w-sm w-full p-10 rounded-3xl text-center relative overflow-hidden">
                            <Sparkles className="w-12 h-12 text-white mx-auto mb-4" />
                            <h2 className="text-4xl font-bold text-white mb-2">Amazing!</h2>
                            <p className="text-white/80 mb-8">You finished in {moves} moves.</p>
                            <button
                                onClick={initializeGame}
                                className="w-full bg-white text-[#ff8ba7] py-3 rounded-xl font-bold hover:bg-[#faeee7] transition-colors"
                            >
                                Play Again
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <style>{`
                .preserve-3d { transform-style: preserve-3d; }
                .backface-hidden { backface-visibility: hidden; }
                .rotate-y-180 { transform: rotateY(180deg); }
                .shadow-inner { box-shadow: inset 0 2px 10px rgba(0,0,0,0.05); }
            `}</style>
        </section>
    );
};

export default LoveMemory;
