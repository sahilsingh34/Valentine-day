import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="p-3 rounded-full glass hover:bg-white/40 transition-all duration-300 relative overflow-hidden group"
      aria-label="Toggle Theme"
    >
      <div className="relative z-10">
        {theme === 'dark' ? (
          <Moon className="w-5 h-5 text-[#ff8ba7] rotate-0 transition-transform duration-500 group-hover:-rotate-12" />
        ) : (
          <Sun className="w-5 h-5 text-[#ff8ba7] rotate-0 transition-transform duration-500 group-hover:rotate-90" />
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-tr from-[#ff8ba7]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </button>
  );
};

export default ThemeToggle;
