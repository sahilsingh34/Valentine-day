import { useEffect, useState } from 'react';

const ScrollProgress = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const totalScroll = document.documentElement.scrollTop;
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scroll = `${totalScroll / windowHeight}`;
            setProgress(Number(scroll));
        }

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="fixed top-0 left-0 w-full h-1 z-[60] pointer-events-none">
            <div
                className="h-full bg-gradient-to-r from-[#ff8ba7] via-[#ffc6c7] to-[#ff8ba7] shadow-[0_0_10px_#ff8ba7]"
                style={{ width: `${progress * 100}%`, transition: 'width 0.1s ease-out' }}
            />
        </div>
    );
};

export default ScrollProgress;
