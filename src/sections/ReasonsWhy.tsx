import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

const reasons = [
    {
        id: 1,
        title: "Your Smile",
        text: "It lights up my darkest days and makes everything better instantly.",
        icon: "✨"
    },
    {
        id: 2,
        title: "Your Laughter",
        text: "The most beautiful melody I've ever heard. It's contagious!",
        icon: "🎵"
    },
    {
        id: 3,
        title: "Your Kindness",
        text: "You have a heart of gold that cares for everyone around you.",
        icon: "💝"
    },
    {
        id: 4,
        title: "Your Support",
        text: "You're always there for me, cheering me on and believing in me.",
        icon: "🛡️"
    },
    {
        id: 5,
        title: "Your Eyes",
        text: "I could get lost in them forever. They speak a thousand words.",
        icon: "👁️"
    },
    {
        id: 6,
        title: "Just You",
        text: "I love everything about you. You are my perfect match.",
        icon: "💑"
    }
];

const ReasonsWhy = () => {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.reason-card',
                { y: 100, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse',
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="reasons" className="py-20 sm:py-32 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-0 w-64 h-64 bg-[#ff8ba7]/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-[#ffc6c7]/10 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <Heart className="w-5 h-5 text-[#ff8ba7] fill-[#ff8ba7]" />
                        <span className="text-[#ff8ba7] font-semibold uppercase tracking-wider text-sm">
                            From My Heart
                        </span>
                        <Heart className="w-5 h-5 text-[#ff8ba7] fill-[#ff8ba7]" />
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#33272a] dark:text-white mb-6 font-['Petrona']">
                        Reasons Why I <span className="gradient-text">Love You</span>
                    </h2>
                    <p className="text-lg text-[#33272a]/60 dark:text-white/60 max-w-2xl mx-auto">
                        There are infinite reasons, but here are just a few that make my heart skip a beat.
                        Click on a card to reveal the secret!
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {reasons.map((reason) => (
                        <FlipCard key={reason.id} reason={reason} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const FlipCard = ({ reason }: { reason: typeof reasons[0] }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div
            className="reason-card h-[300px] perspective-1000 cursor-pointer group"
            onClick={() => setIsFlipped(!isFlipped)}
        >
            <div
                className={cn(
                    "relative w-full h-full duration-600 transform-style-3d transition-all",
                    isFlipped ? "rotate-y-180" : ""
                )}
                style={{ transformStyle: 'preserve-3d', transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
            >
                {/* Front */}
                <div className="absolute inset-0 w-full h-full backface-hidden">
                    <div className="h-full w-full glass hover:bg-white/40 dark:hover:bg-black/40 rounded-3xl p-8 flex flex-col items-center justify-center gap-6 shadow-lg border border-white/20 transition-all duration-300 group-hover:-translate-y-2">
                        <div className="text-6xl filter drop-shadow-md transform transition-transform duration-500 group-hover:scale-110">
                            {reason.icon}
                        </div>
                        <h3 className="text-2xl font-bold text-[#33272a] dark:text-white font-['Petrona']">
                            {reason.title}
                        </h3>
                        <div className="flex items-center gap-2 text-[#ff8ba7] text-sm font-medium animate-pulse">
                            <Sparkles className="w-4 h-4" />
                            <span>Click to Reveal</span>
                            <Sparkles className="w-4 h-4" />
                        </div>
                    </div>
                </div>

                {/* Back */}
                <div
                    className="absolute inset-0 w-full h-full backface-hidden rounded-3xl overflow-hidden"
                    style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' }}
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-[#ff8ba7] to-[#ffc6c7] opacity-90" />
                    <div className="relative h-full w-full p-8 flex flex-col items-center justify-center text-center text-white">
                        <Heart className="w-12 h-12 mb-4 fill-white/20 text-white animate-pulse" />
                        <p className="text-lg font-medium leading-relaxed font-['Petrona']">
                            "{reason.text}"
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReasonsWhy;
