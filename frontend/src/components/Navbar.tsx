import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Sparkles, Heart, User as UserIcon, Menu, X, Calendar, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onOpenConsultation: () => void;
  onOpenAiStylist: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation, onOpenAiStylist }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout, wishlist } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Collections', path: '/collections' },
    { name: 'Custom Design', path: '/custom-design' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Instagram Feed', path: '/instagram' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'FAQs', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-nav py-3 shadow-md'
          : 'bg-gradient-to-b from-black/70 via-black/40 to-transparent py-3 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-full border-2 border-[#D4AF37] p-0.5 shadow-md overflow-hidden bg-black group-hover:scale-105 transition-transform flex items-center justify-center shrink-0">
              <img src="/logo.png" alt="Classy Missy Wardrobe Logo" className="w-full h-full object-cover rounded-full" />
            </div>
            <div className="flex flex-col text-left">
              <span className={`font-heading text-xl sm:text-2xl font-bold tracking-tight ${scrolled ? 'text-[#222222]' : 'text-white'}`}>
                Classy Missy
              </span>
              <span className="text-[9px] tracking-[0.2em] uppercase text-[#D4AF37] font-semibold">
                Wardrobe Boutique
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-xs font-semibold uppercase tracking-wider transition-colors hover:text-[#B76E79] ${
                    isActive
                      ? 'text-[#B76E79] border-b-2 border-[#B76E79] pb-0.5'
                      : scrolled
                      ? 'text-gray-700'
                      : 'text-gray-100 hover:text-white'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenAiStylist}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B76E79] text-white shadow-sm hover:opacity-90 transition-all hover:scale-105"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Stylist</span>
            </button>

            <Link
              to="/dashboard"
              className={`relative p-2 rounded-full transition-colors ${
                scrolled ? 'text-gray-700 hover:bg-rose-50' : 'text-white hover:bg-white/10'
              }`}
              title="Wishlist & Profile"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#B76E79] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              onClick={onOpenConsultation}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full border transition-all ${
                scrolled
                  ? 'border-[#B76E79] text-[#B76E79] hover:bg-[#B76E79] hover:text-white'
                  : 'border-white/60 text-white hover:bg-white hover:text-[#222222]'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Consultation</span>
            </button>

            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  to={user.role === 'admin' ? '/admin' : '/dashboard'}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#B76E79]/10 border border-[#B76E79]/30 text-[#B76E79] hover:bg-[#B76E79] hover:text-white transition-all text-xs font-semibold"
                >
                  {user.role === 'admin' ? <ShieldCheck className="w-3.5 h-3.5" /> : <UserIcon className="w-3.5 h-3.5" />}
                  <span>{user.name.split(' ')[0]} {user.role === 'admin' ? '(Admin)' : ''}</span>
                </Link>
                <button
                  onClick={logout}
                  className="p-1.5 text-gray-500 hover:text-rose-600 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-1 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white shadow-md hover:bg-[#9E5964] transition-all hover:scale-105"
              >
                <UserIcon className="w-3.5 h-3.5" />
                <span>Login</span>
              </Link>
            )}
          </div>

          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={onOpenAiStylist}
              className="p-2 text-[#D4AF37]"
              title="AI Stylist"
            >
              <Sparkles className="w-5 h-5" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg ${scrolled ? 'text-gray-800' : 'text-white'}`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden glass-nav border-b border-[#D4AF37]/30 px-4 pt-4 pb-6 space-y-3 bg-[#FFF7F5] text-[#222222] animate-fadeIn text-left">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `text-sm font-semibold py-2 px-3 rounded-lg transition-colors ${
                    isActive ? 'bg-[#B76E79] text-white' : 'hover:bg-[#B76E79]/10 text-gray-800'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
          <div className="pt-3 border-t border-gray-200 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-2.5 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#B76E79] text-white text-center shadow-sm"
            >
              Book Consultation
            </button>

            {user ? (
              <div className="flex items-center justify-between pt-2">
                <Link
                  to={user.role === 'admin' ? '/admin' : '/dashboard'}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs font-semibold text-[#B76E79]"
                >
                  Dashboard ({user.name})
                </Link>
                <button onClick={logout} className="text-xs text-rose-600 font-medium">
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2 text-xs font-semibold uppercase tracking-wider rounded-full border border-[#B76E79] text-[#B76E79] text-center"
              >
                Login / Register
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
