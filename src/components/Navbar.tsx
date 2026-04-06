import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Features', path: '/features' },
  { name: 'About', path: '/about' },
  { name: 'Founder', path: '/founder' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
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

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-zhes-black/80 backdrop-blur-md border-b border-zhes-red/20 py-4 shadow-[0_4px_30px_rgba(139,0,0,0.1)]' : 'bg-transparent py-6'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="font-gothic text-3xl font-bold text-white group-hover:neon-text transition-all duration-300">ZHES</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  'font-tech text-sm tracking-widest uppercase transition-colors duration-300',
                  location.pathname === link.path
                    ? 'text-zhes-red-light neon-text'
                    : 'text-gray-400 hover:text-white'
                )}
              >
                {link.name}
              </Link>
            ))}
            <button className="px-6 py-2 border border-zhes-red text-zhes-red-light font-tech uppercase tracking-widest text-sm hover:bg-zhes-red/10 hover-neon transition-all duration-300">
              Initiate
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-300 hover:text-white"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-zhes-black/95 backdrop-blur-xl border-b border-zhes-red/20">
          <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  'font-tech text-lg tracking-widest uppercase py-2',
                  location.pathname === link.path
                    ? 'text-zhes-red-light neon-text'
                    : 'text-gray-400'
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
