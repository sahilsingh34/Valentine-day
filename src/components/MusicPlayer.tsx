import { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MusicPlayerProps {
    isPlaying: boolean;
    onToggle: () => void;
}

const MusicPlayer = ({ isPlaying, onToggle }: MusicPlayerProps) => {
    const [isMuted, setIsMuted] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        if (!audioRef.current) {
            // Using a reliable MP3 source
            audioRef.current = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
            audioRef.current.loop = true;
            audioRef.current.volume = 0.5;
        }

        return () => {
            // Cleanup if needed
        };
    }, []);

    useEffect(() => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.play().catch(e => console.error("Playback error:", e));
            } else {
                audioRef.current.pause();
            }
        }
    }, [isPlaying]);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.muted = isMuted;
        }
    }, [isMuted]);

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <div className={cn(
                "glass rounded-full p-3 flex items-center gap-3 transition-all duration-300",
                isPlaying ? "w-auto pr-6" : "w-12 h-12 justify-center overflow-hidden hover:w-auto hover:pr-6 group"
            )}>
                <button
                    onClick={onToggle}
                    className={cn(
                        "p-2 rounded-full bg-gradient-to-r from-[#ff8ba7] to-[#ffc6c7] text-white shadow-md hover:scale-105 transition-transform flex-shrink-0 relative overflow-hidden",
                        isPlaying && "animate-spin-slow"
                    )}
                >
                    {isPlaying ? (
                        <Pause className="w-4 h-4 fill-white animate-spin-reverse" />
                    ) : (
                        <Play className="w-4 h-4 fill-white pl-0.5" />
                    )}

                    {isPlaying && (
                        <div className="absolute inset-0 border-2 border-white rounded-full animate-ping opacity-75" />
                    )}
                </button>

                <div className={cn(
                    "flex items-center gap-3 overflow-hidden transition-all duration-300",
                    isPlaying ? "w-32 opacity-100" : "w-0 opacity-0 group-hover:w-32 group-hover:opacity-100"
                )}>
                    <div className="flex flex-col">
                        <span className="text-xs font-bold text-[#33272a] whitespace-nowrap">Our Melody</span>
                        <span className="text-[10px] text-[#33272a]/60">Click to pause</span>
                    </div>

                    <button onClick={() => setIsMuted(!isMuted)}>
                        {isMuted ? <VolumeX className="w-4 h-4 text-[#ff8ba7]" /> : <Volume2 className="w-4 h-4 text-[#ff8ba7]" />}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MusicPlayer;
