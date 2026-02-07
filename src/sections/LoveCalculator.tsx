import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Sparkles, RotateCcw, Calculator } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const LoveCalculator = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [name1, setName1] = useState('');
  const [name2, setName2] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.calculator-content',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Love calculation algorithm
  const calculateLove = () => {
    if (!name1.trim() || !name2.trim()) return;

    setIsCalculating(true);
    setShowResult(false);

    // Calculate based on names
    const combined = (name1 + name2).toLowerCase();
    let hash = 0;
    for (let i = 0; i < combined.length; i++) {
      hash = ((hash << 5) - hash + combined.charCodeAt(i)) | 0;
    }

    // Generate love percentage (ensure it's between 50-100 for positive vibes)
    const loveScore = Math.abs(hash % 51) + 50;

    // Simulate calculation delay
    setTimeout(() => {
      setResult(loveScore);
      setIsCalculating(false);
      setShowResult(true);

      // Animate result
      if (resultRef.current) {
        gsap.fromTo(
          resultRef.current,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' }
        );
      }
    }, 1500);
  };

  const reset = () => {
    setName1('');
    setName2('');
    setResult(null);
    setShowResult(false);
  };

  const getLoveMessage = (score: number) => {
    if (score >= 90) return "Perfect Match! You're soulmates! 💕";
    if (score >= 80) return "Amazing chemistry! True love! 💖";
    if (score >= 70) return "Great connection! Keep nurturing it! 💗";
    if (score >= 60) return "Good potential! Love is growing! 💝";
    return "There's something special here! 💓";
  };

  const getLoveEmoji = (score: number) => {
    if (score >= 90) return '💕💖💕';
    if (score >= 80) return '💖💗💖';
    if (score >= 70) return '💗💝💗';
    if (score >= 60) return '💝💓💝';
    return '💓💕💓';
  };

  return (
    <section
      ref={sectionRef}
      id="love-calculator"
      className="relative py-20 sm:py-32 overflow-hidden scroll-section"
    >
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#ff8ba7] rounded-full blur-[150px] opacity-20" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#ffc6c7] rounded-full blur-[180px] opacity-20" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="calculator-content">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Calculator className="w-5 h-5 text-[#ff8ba7]" />
              <span className="text-[#ff8ba7] font-semibold uppercase tracking-wider text-sm">
                Fun Feature
              </span>
              <Calculator className="w-5 h-5 text-[#ff8ba7]" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#33272a] dark:text-[#fffffe] mb-4 font-['Petrona']">
              Love <span className="gradient-text">Calculator</span>
            </h2>
            <p className="text-lg text-[#33272a] dark:text-[#fffffe]/90 max-w-xl mx-auto">
              Curious about your compatibility? Enter your names and discover your love match!
            </p>
          </div>

          {/* Calculator Card */}
          <div className="glass rounded-3xl p-8 sm:p-12 shadow-2xl">
            {!showResult ? (
              <div className="space-y-8">
                {/* Input Fields */}
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-[#33272a] dark:text-[#fffffe]/90">
                      Your Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={name1}
                        onChange={(e) => setName1(e.target.value)}
                        placeholder="Enter your name"
                        className="input-romantic w-full px-5 py-4 rounded-xl text-[#33272a] dark:text-[#33272a] placeholder:text-[#33272a]/60"
                        disabled={isCalculating}
                      />
                      <Heart className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#ff8ba7]" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-[#33272a] dark:text-[#fffffe]/90">
                      Partner's Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={name2}
                        onChange={(e) => setName2(e.target.value)}
                        placeholder="Enter partner's name"
                        className="input-romantic w-full px-5 py-4 rounded-xl text-[#33272a] dark:text-[#33272a] placeholder:text-[#33272a]/60"
                        disabled={isCalculating}
                      />
                      <Heart className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#ff8ba7]" />
                    </div>
                  </div>
                </div>

                {/* Calculate Button */}
                <button
                  onClick={calculateLove}
                  disabled={!name1.trim() || !name2.trim() || isCalculating}
                  className="btn-romantic w-full py-4 rounded-xl text-white font-semibold text-lg flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCalculating ? (
                    <>
                      <Sparkles className="w-5 h-5 animate-spin" />
                      <span>Calculating...</span>
                    </>
                  ) : (
                    <>
                      <Heart className="w-5 h-5" />
                      <span>Calculate Love</span>
                    </>
                  )}
                </button>

                {/* Loading Animation */}
                {isCalculating && (
                  <div className="flex justify-center gap-2">
                    {[...Array(5)].map((_, i) => (
                      <Heart
                        key={i}
                        className="w-6 h-6 text-[#ff8ba7] animate-bounce"
                        style={{ animationDelay: `${i * 0.1}s` }}
                        fill="#ff8ba7"
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div ref={resultRef} className="text-center space-y-6">
                {/* Result Display */}
                <div className="relative inline-block">
                  <div className="w-40 h-40 mx-auto relative">
                    {/* Animated Ring */}
                    <div className="absolute inset-0 rounded-full border-4 border-[#ff8ba7]/30 animate-ping" />
                    <div className="absolute inset-2 rounded-full border-4 border-[#ff8ba7]/50 animate-pulse" />

                    {/* Score Circle */}
                    <div className="absolute inset-4 rounded-full bg-gradient-to-br from-[#ff8ba7] to-[#ffc6c7] flex items-center justify-center shadow-xl">
                      <span className="text-4xl font-bold text-white">{result}%</span>
                    </div>
                  </div>
                </div>

                {/* Result Message */}
                <div className="space-y-2">
                  <p className="text-2xl">{result !== null && getLoveEmoji(result)}</p>
                  <p className="text-xl font-semibold text-[#33272a] dark:text-[#fffffe]">
                    {result !== null && getLoveMessage(result)}
                  </p>
                </div>

                {/* Fun Facts */}
                <div className="glass rounded-xl p-6 text-left">
                  <h4 className="font-semibold text-[#33272a] dark:text-[#33272a] mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#ff8ba7]" />
                    Love Insights
                  </h4>
                  <ul className="space-y-2 text-sm text-[#33272a] dark:text-[#33272a]/80">
                    <li>• Your names share a special cosmic connection</li>
                    <li>• The stars align for your relationship</li>
                    <li>• Your love has {result}% potential for happiness</li>
                  </ul>
                </div>

                {/* Reset Button */}
                <button
                  onClick={reset}
                  className="flex items-center gap-2 mx-auto text-[#ff8ba7] font-semibold hover:underline"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Calculate Again</span>
                </button>
              </div>
            )}
          </div>

          {/* Disclaimer */}
          <p className="text-center text-sm text-[#33272a] dark:text-[#fffffe]/60 mt-6">
            *This is just for fun! Real love is built on trust, respect, and communication. 💕
          </p>
        </div>
      </div>
    </section>
  );
};

export default LoveCalculator;
