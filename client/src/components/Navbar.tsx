import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'services', label: 'SERVICES' },
    { id: 'about', label: 'ABOUT US' },
    { id: 'internship', label: 'INTERNSHIP' },
    { id: 'workshop', label: 'WORKSHOP' },
    { id: 'careers', label: 'CAREERS' },
    { id: 'promotions', label: 'PROMOTIONS' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const handleNavClick = (sectionId: string) => {
    onNavigate(sectionId);
    setIsOpen(false);
  };

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'glass shadow-lg'
          : 'bg-background/80 backdrop-blur-sm'
      }`}
    >
      <div className="container flex items-center justify-between h-20">
        {/* Logo & Brand */}
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => handleNavClick('home')}>
          <div className="relative w-10 h-10">
            <img
              src="/manus-storage/exposys-logo_15c422b6.jpg"
              alt="Exposys Data Labs"
              className="w-full h-full object-contain rounded-lg transition-transform group-hover:scale-110"
            />
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="font-bold text-lg leading-tight">Exposys</span>
            <span className="text-xs font-semibold text-accent">Data Labs</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`px-4 py-2 text-sm font-semibold transition-all duration-300 rounded-lg ${
                activeSection === item.id
                  ? 'bg-accent text-accent-foreground shadow-lg'
                  : 'text-foreground hover:glass hover:shadow-md'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 hover:glass rounded-lg transition-all duration-300"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden glass border-t border-border animate-fade-in-down">
          <div className="container py-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 font-medium ${
                  activeSection === item.id
                    ? 'bg-accent text-accent-foreground'
                    : 'text-foreground hover:glass'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
