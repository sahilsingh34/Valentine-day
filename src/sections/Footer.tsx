import { useRef } from 'react';
import { Heart, Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';
import MagneticEffect from '../components/MagneticEffect';

const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: '#', label: 'Facebook' },
    { icon: <Twitter className="w-5 h-5" />, href: '#', label: 'Twitter' },
    { icon: <Instagram className="w-5 h-5" />, href: '#', label: 'Instagram' },
    { icon: <Linkedin className="w-5 h-5" />, href: '#', label: 'LinkedIn' },
  ];

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Our Story', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer ref={footerRef} className="relative py-20 bg-[#f8f8f8] dark:bg-[#1a1a1a] overflow-hidden">
      {/* Grain Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-12 gap-12 mb-16 border-b border-black/5 dark:border-white/5 pb-16">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#ff8ba7] rounded-full flex items-center justify-center text-white">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <span className="text-3xl font-bold text-[#33272a] dark:text-white font-['Petrona'] tracking-tight">
                Valentine's
              </span>
            </div>
            <p className="text-[#33272a]/60 dark:text-white/60 max-w-sm leading-relaxed">
              Crafting unforgettable moments of love and connection. Because every story deserves a beautiful beginning.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <h4 className="font-bold text-[#33272a] dark:text-white mb-6 uppercase tracking-wider text-sm">Navigation</h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-[#33272a]/70 dark:text-white/70 hover:text-[#ff8ba7] transition-colors duration-300 flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff8ba7] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-3">
            <h4 className="font-bold text-[#33272a] dark:text-white mb-6 uppercase tracking-wider text-sm">Follow Us</h4>
            <div className="flex gap-4">
              {socialLinks.map((social, i) => (
                <MagneticEffect key={i}>
                  <a href={social.href} className="w-10 h-10 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center text-[#33272a] dark:text-white hover:bg-[#ff8ba7] hover:text-white hover:border-[#ff8ba7] transition-all duration-300">
                    {social.icon}
                  </a>
                </MagneticEffect>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-4">
          <p className="text-sm text-[#33272a]/40 dark:text-white/40 font-medium">
            © 2024 Valentine's Inc.
          </p>
          <div className="flex items-center gap-6">
            <MagneticEffect>
              <button onClick={scrollToTop} className="flex items-center gap-2 text-sm font-bold text-[#33272a] dark:text-white uppercase tracking-wider group">
                Back to Top
                <ArrowUp className="w-4 h-4 transition-transform group-hover:-translate-y-1" />
              </button>
            </MagneticEffect>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
