import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'Poveste', href: '#poveste' },
    { name: 'Meniu', href: '#meniu' },
    { name: 'Vizită', href: '#vizita' }
  ];

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#FDFBF7]/95 backdrop-blur-md border-b border-black/5 py-2 md:py-3 shadow-[0_4px_30px_rgba(0,0,0,0.02)]' 
            : 'bg-[#FDFBF7] border-b border-transparent py-4 md:py-4'
        }`}
      >
        {/* Adjusted to grid for perfect Left-Center-Right alignment */}
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-3 items-center">
          
          {/* Logo (Left) */}
          <div className="flex justify-start">
            <a href="#" className="font-heading text-2xl md:text-3xl font-semibold tracking-tight text-brand-dark touch-target items-center justify-start min-w-[44px]">
              Glinka Cafe
            </a>
          </div>

          {/* Nav Links (Center) */}
          <nav className="hidden md:flex items-center justify-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href} 
                className="font-body text-sm font-medium text-primary hover:text-accent transition-colors touch-target px-2"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Hamburger Menu (Right) */}
          <div className="flex justify-end md:hidden">
            <button 
              className="touch-target text-brand-dark relative z-50 min-h-[44px] min-w-[44px] flex items-center justify-center p-2 rounded-md hover:bg-black/5 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Menu"
            >
              <div className="w-6 h-5 flex flex-col justify-between items-end">
                <span className={`block h-[2px] bg-current transition-all duration-300 ${isMenuOpen ? 'w-6 rotate-45 translate-y-[9px]' : 'w-6'}`} />
                <span className={`block h-[2px] bg-current transition-all duration-300 w-5 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
                <span className={`block h-[2px] bg-current transition-all duration-300 ${isMenuOpen ? 'w-6 -rotate-45 -translate-y-[9px]' : 'w-4'}`} />
              </div>
            </button>
          </div>
          
          {/* Empty div for right side spacing on desktop */}
          <div className="hidden md:block"></div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-brand-dark/20 backdrop-blur-sm md:hidden"
            onClick={() => setIsMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Drawer Panel */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-background z-50 shadow-2xl flex flex-col px-8 py-24 md:hidden border-l border-black/5"
          >
            <nav className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={handleLinkClick}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + (i * 0.1) }}
                  className="font-heading text-4xl text-brand-dark border-b border-black/5 pb-4 flex items-center justify-between touch-target w-full"
                >
                  {link.name}
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-accent opacity-50">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </motion.a>
              ))}
            </nav>
            <div className="mt-auto pt-8 font-body text-sm text-primary/60">
              <p>Strada Glinka Mihail nr. 7</p>
              <p className="mt-1">014192 București</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
