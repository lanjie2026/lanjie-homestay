import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { to: '/', label: '首页' },
  { to: '/rooms', label: '客房浏览' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <img src="/images/logo-icon.jpg" alt="篮界民宿" className="w-9 h-9 rounded-full object-cover transition-transform group-hover:scale-110" />
            <span
              className={`text-xl font-bold tracking-wide transition-colors ${
                scrolled ? 'text-gray-900' : 'text-white'
              }`}
            >
              北京篮界民宿
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium tracking-wide transition-colors relative group ${
                  scrolled ? 'text-gray-700 hover:text-orange-500' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-orange-500 transition-all duration-300 ${
                    location.pathname === link.to ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
            <Link
              to="/rooms"
              className={`px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${
                scrolled
                  ? 'bg-gray-900 text-white hover:bg-orange-500'
                  : 'bg-white/20 text-white backdrop-blur-sm hover:bg-orange-500 hover:text-white'
              }`}
            >
              立即预订
            </Link>
          </div>

          <button
            className={`md:hidden transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-6 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`block text-base font-medium ${
                  location.pathname === link.to ? 'text-orange-500' : 'text-gray-700'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/rooms"
              className="block w-full text-center px-6 py-3 rounded-full bg-gray-900 text-white text-sm font-semibold"
            >
              立即预订
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}