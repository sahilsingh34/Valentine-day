import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { cn } from '@/lib/utils';;

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#hero' },
        { name: 'Our Story', href: '#about' },
        { name: 'Moments', href: '#gallery' },
        { name: 'Wishes', href: '#contact' },
    ];

    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            const offsetTop = element.getBoundingClientRect().top + window.scrollY - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            setMobileMenuOpen(false);
        }
    };

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-6 py-4',
                scrolled
                    ? 'glass-pure border-b border-white/20 shadow-lg bg-white/30 backdrop-blur-md dark:bg-black/30 dark:border-white/10'
                    : 'bg-transparent py-6'
            )}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <a
                    href="#hero"
                    className="group flex items-center gap-2 text-2xl font-bold font-['Petrona'] text-[#33272a] dark:text-[#fffffe]"
                    onClick={(e) => handleLinkClick(e, '#hero')}
                >
                    <Heart className="w-6 h-6 text-[#ff8ba7] fill-[#ff8ba7] group-hover:scale-110 transition-transform duration-300" />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#ff8ba7] to-[#ffc6c7]">
                        Our Love
                    </span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <div className="flex items-center gap-6">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => handleLinkClick(e, link.href)}
                                className="relative text-sm font-medium text-[#33272a] dark:text-[#fffffe] hover:text-[#ff8ba7] dark:hover:text-[#ff8ba7] transition-colors duration-300 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#ff8ba7] after:transition-all after:duration-300 hover:after:w-full"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    <div className="h-6 w-px bg-[#33272a]/20 dark:bg-white/20" />

                    <ThemeToggle />
                </div>

                {/* Mobile Menu Toggle */}
                <div className="flex items-center gap-4 md:hidden">
                    <ThemeToggle />
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="p-2 text-[#33272a] dark:text-white"
                        aria-label="Menu"
                    >
                        <div className="space-y-1.5 w-6">
                            <span className={cn("block w-full h-0.5 bg-current transition-transform duration-300", mobileMenuOpen && "rotate-45 translate-y-2")} />
                            <span className={cn("block w-full h-0.5 bg-current transition-opacity duration-300", mobileMenuOpen && "opacity-0")} />
                            <span className={cn("block w-full h-0.5 bg-current transition-transform duration-300", mobileMenuOpen && "-rotate-45 -translate-y-2")} />
                        </div>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={cn(
                    "absolute top-full left-0 right-0 glass border-b border-white/20 shadow-xl overflow-hidden transition-all duration-500 md:hidden",
                    mobileMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
                )}
            >
                <div className="flex flex-col p-6 space-y-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={(e) => handleLinkClick(e, link.href)}
                            className="text-lg font-medium text-[#33272a] dark:text-[#fffffe] hover:text-[#ff8ba7] transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
