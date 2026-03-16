import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Droplets } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { path: '/services', label: 'Services' },
    { path: '/maintenance-plans', label: 'Plans' },
    { path: '/opening-closing', label: 'Opening & Closing' },
    { path: '/about', label: 'About' },
    { path: '/faq', label: 'FAQ' },
    { path: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00C3FF] to-[#0088CC] flex items-center justify-center group-hover:scale-105 transition-transform">
                <Droplets className="w-6 h-6 text-white" />
              </div>
              <span className={`text-xl lg:text-2xl font-bold font-['Montserrat'] transition-colors ${
                isScrolled ? 'text-[#0B1B2D]' : 'text-[#0B1B2D]'
              }`}>
                PoolClean!
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-[#00C3FF] ${
                    isActive(link.path)
                      ? 'text-[#00C3FF]'
                      : isScrolled
                      ? 'text-[#0B1B2D]'
                      : 'text-[#0B1B2D]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:9055550142"
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  isScrolled ? 'text-[#0B1B2D]' : 'text-[#0B1B2D]'
                }`}
              >
                <Phone className="w-4 h-4" />
                (905) 555-0142
              </a>
              <Link to="/contact">
                <Button className="bg-[#00C3FF] hover:bg-[#0088CC] text-white font-semibold px-6">
                  Get a Quote
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-[#0B1B2D]" />
              ) : (
                <Menu className="w-6 h-6 text-[#0B1B2D]" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/20 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        <div
          className={`absolute top-16 left-0 right-0 bg-white shadow-xl transition-transform duration-300 ${
            isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block py-3 px-4 rounded-lg text-lg font-medium transition-colors ${
                  isActive(link.path)
                    ? 'bg-[#00C3FF]/10 text-[#00C3FF]'
                    : 'text-[#0B1B2D] hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-gray-100 space-y-3">
              <a
                href="tel:9055550142"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-gray-50 text-[#0B1B2D] font-medium"
              >
                <Phone className="w-5 h-5" />
                (905) 555-0142
              </a>
              <Link to="/contact">
                <Button className="w-full bg-[#00C3FF] hover:bg-[#0088CC] text-white font-semibold py-4">
                  Get a Free Quote
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
