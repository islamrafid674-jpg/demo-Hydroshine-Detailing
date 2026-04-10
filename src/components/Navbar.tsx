import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-700 border-b',
        isScrolled 
          ? 'bg-background/80 backdrop-blur-xl border-white/5 py-4' 
          : 'bg-transparent border-transparent py-8'
      )}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group relative z-10">
          <img 
            src="https://i.imgur.com/6ni3iKm.png" 
            alt="Hydroshine Detailing" 
            className="h-12 md:h-16 object-contain transition-transform duration-700 group-hover:scale-105 drop-shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={cn(
                "text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 relative group",
                location.pathname === link.href ? "text-white" : "text-text-secondary hover:text-white"
              )}
            >
              {link.name}
              <span className={cn(
                "absolute -bottom-2 left-0 h-[1px] bg-accent transition-all duration-300",
                location.pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
              )}></span>
            </Link>
          ))}
          <div className="flex items-center gap-6 ml-4 pl-10 border-l border-white/10">
            <Link
              to="/contact"
              className="text-xs uppercase tracking-[0.2em] font-medium text-accent hover:text-white transition-colors duration-300"
            >
              Book Studio
            </Link>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white p-2 relative z-50"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-background/95 backdrop-blur-2xl z-40 flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-2xl uppercase tracking-[0.2em] font-light transition-colors",
                  location.pathname === link.href ? "text-accent" : "text-white hover:text-accent"
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="h-px bg-white/10 w-24 my-4" />
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-sm uppercase tracking-[0.2em] font-medium text-background bg-white px-8 py-4 hover:bg-accent hover:text-white transition-colors duration-300"
            >
              Book Studio
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
