import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page change
  useEffect(() => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Properties', path: '/properties' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-slate-950/90 backdrop-blur-md shadow-lg border-b border-slate-900 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      {/* Top micro-bar for premium feel */}
      <div className={`max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center text-[11px] tracking-[0.15em] uppercase text-slate-400 pb-2 border-b border-slate-800/20 mb-3 transition-opacity duration-500 ${
        isScrolled ? 'opacity-0 h-0 overflow-hidden pb-0 mb-0' : 'opacity-100 h-auto'
      }`}>
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-amber-500/80" />
            +1 (310) 555-0100
          </span>
          <span className="flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-amber-500/80" />
            concierge@aureliaestates.com
          </span>
        </div>
        <div className="text-amber-500/90 font-medium">
          The Pinnacle of Luxury Living
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex flex-col group">
            <span className="text-xl md:text-2xl font-normal tracking-[0.25em] text-white font-serif group-hover:text-amber-400 transition-colors duration-300">
              AURELIA
            </span>
            <span className="text-[9px] md:text-[10px] tracking-[0.4em] text-amber-500 font-light -mt-1 group-hover:text-white transition-colors duration-300">
              LUXURY ESTATES
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 relative py-1.5 ${
                  isActive(link.path)
                    ? 'text-amber-400'
                    : 'text-slate-200 hover:text-amber-400'
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-amber-500" />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <Link
              to="/contact"
              className="px-5 py-2.5 bg-transparent border border-amber-500/50 hover:border-amber-400 text-amber-400 hover:text-slate-950 hover:bg-amber-400 text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 rounded-sm"
            >
              Book Viewing
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-slate-200 hover:text-amber-400 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 top-[72px] md:hidden bg-slate-950/98 backdrop-blur-lg z-40 transition-all duration-500 ease-in-out border-t border-slate-900 ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10 pointer-events-none'
        }`}
      >
        <div className="flex flex-col p-8 gap-8 h-full justify-between pb-24">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-base uppercase tracking-[0.25em] font-medium py-2 border-b border-slate-900 ${
                  isActive(link.path) ? 'text-amber-400 pl-2' : 'text-slate-300 hover:text-amber-400'
                } transition-all duration-300`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3 text-xs text-slate-400 tracking-wider">
              <span className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500" />
                +1 (310) 555-0100
              </span>
              <span className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-500" />
                concierge@aureliaestates.com
              </span>
            </div>
            <Link
              to="/contact"
              className="w-full py-4 text-center bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs uppercase tracking-[0.25em] font-bold transition-all duration-300 rounded-sm"
            >
              Book Viewing
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};
