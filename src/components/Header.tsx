import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';
import { useToast } from './Toast';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    const handleScrollEvent = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScrollEvent);
    return () => window.removeEventListener('scroll', handleScrollEvent);
  }, []);

  const navItems = [
    { label: 'Events', targetId: 'events' },
    { label: 'Programs', targetId: 'programs' },
    { label: 'Community', targetId: 'community' },
    { label: 'Ranks', targetId: 'ranks' },
  ];

  const handleNavClick = (targetId: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      // Offset for sticky header
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleBackendDependentAction = (action: string) => {
    showToast(`${action} functionality is not implemented in this demo.`, 'info');
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-bg-dark/95 backdrop-blur-md border-b border-white/5 py-4 shadow-lg shadow-black/30'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center"
        >
          <img
            src="/images/logo.png"
            alt="BotLeague Logo"
            className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 hover:scale-105"
            onError={(e) => {
              // Fallback if image fails to render
              const target = e.target as HTMLImageElement;
              target.src = 'https://placehold.co/290x58/000000/ff4c4c?text=BOTLEAGUE';
            }}
          />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.targetId)}
              className="text-white/80 hover:text-brand-red font-orbitron text-sm font-semibold tracking-widest transition-colors duration-300 cursor-pointer relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-brand-red after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <Button variant="outline" size="sm" onClick={() => handleBackendDependentAction('Login')}>
            LOGIN
          </Button>
          <Button variant="red" size="sm" onClick={() => handleNavClick('community')}>
            REGISTER NOW
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white hover:text-brand-red transition-colors cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed top-[72px] left-0 w-full bg-bg-dark border-b border-white/5 shadow-2xl transition-all duration-300 md:hidden overflow-hidden ${
          isMenuOpen ? 'max-h-screen opacity-100 py-6 border-t border-white/5' : 'max-h-0 opacity-0 py-0'
        }`}
      >
        <div className="flex flex-col px-6 gap-6">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.targetId)}
              className="text-left text-white/90 hover:text-brand-red font-orbitron text-lg font-semibold tracking-widest py-2 border-b border-white/5 transition-colors duration-300 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button
              variant="outline"
              fullWidth
              onClick={() => {
                setIsMenuOpen(false);
                handleBackendDependentAction('Login');
              }}
            >
              LOGIN
            </Button>
            <Button
              variant="red"
              fullWidth
              onClick={() => handleNavClick('community')}
            >
              REGISTER NOW
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
