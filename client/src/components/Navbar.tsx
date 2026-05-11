import { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

interface DropdownItem {
  label: string;
  action: string;
}

interface NavItem {
  label: string;
  action?: string;
  dropdown?: DropdownItem[];
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems: NavItem[] = [
    { label: 'HOME', action: 'home' },
    {
      label: 'SERVICES',
      dropdown: [
        { label: 'Software Development', action: 'service-software' },
        { label: 'Web Application Development', action: 'service-web' },
        { label: 'IT Outsource Services', action: 'service-outsource' },
        { label: 'Internships', action: 'internship' },
        { label: 'Training', action: 'workshop' },
      ],
    },
    {
      label: 'RESEARCH & DEVELOPMENT',
      dropdown: [
        { label: 'Startup Solutions', action: 'promotions' },
        { label: 'Freelance Projects', action: 'contact' },
        { label: 'Consultancy Projects', action: 'contact' },
      ],
    },
    {
      label: 'ABOUT US',
      dropdown: [
        { label: 'About Us', action: 'about' },
        { label: 'Team', action: 'about' },
        { label: 'Executive Board', action: 'about' },
      ],
    },
    { label: 'CAREERS', action: 'careers' },
    { label: 'CONTACT US', action: 'contact' },
  ];

  const handleNavClick = (action?: string) => {
    if (action) {
      onNavigate(action);
      setMobileMenuOpen(false);
      setActiveDropdown(null);
    }
  };

  const toggleDropdown = (label: string) => {
    setActiveDropdown(activeDropdown === label ? null : label);
  };

  const isActive = (action?: string) => {
    if (!action) return false;
    return activeSection === action;
  };

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 border-b border-border/40 ${
        isScrolled ? 'glass shadow-lg' : 'bg-background/80 backdrop-blur-xl'
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity group"
          >
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
              <img
                src="/manus-storage/exposys-logo_15c422b6.jpg"
                alt="Exposys Data Labs"
                className="w-8 h-8 object-contain"
              />
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-bold leading-tight">Exposys</div>
              <div className="text-xs text-muted-foreground">Data Labs</div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1" ref={dropdownRef}>
            {navItems.map((item, idx) => (
              <div key={idx} className="relative group">
                <button
                  onClick={() => {
                    if (item.dropdown) {
                      toggleDropdown(item.label);
                    } else {
                      handleNavClick(item.action);
                    }
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-1 whitespace-nowrap ${
                    isActive(item.action)
                      ? 'bg-accent text-accent-foreground'
                      : 'text-foreground hover:bg-accent/10'
                  }`}
                >
                  {item.label}
                  {item.dropdown && (
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-300 ${
                        activeDropdown === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </button>

                {/* Desktop Dropdown */}
                {item.dropdown && (
                  <div className="absolute left-0 mt-0 w-56 bg-background/95 backdrop-blur-xl border border-border/40 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                    {item.dropdown.map((subitem, subIdx) => (
                      <button
                        key={subIdx}
                        onClick={() => handleNavClick(subitem.action)}
                        className={`w-full px-4 py-2.5 text-left text-sm transition-colors duration-200 flex items-center gap-2 ${
                          isActive(subitem.action)
                            ? 'bg-accent/20 text-accent font-semibold'
                            : 'text-foreground hover:bg-accent/10'
                        }`}
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                        {subitem.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <Button
              size="sm"
              className="hidden sm:flex glass-lg hover:glass-glow text-xs sm:text-sm"
              onClick={() => window.open('https://www.instamojo.com/@Exposysdatalabs/', '_blank')}
            >
              Online Payments
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-accent/10 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-border/40 animate-fade-in-down">
            {navItems.map((item, idx) => (
              <div key={idx}>
                <button
                  onClick={() => {
                    if (item.dropdown) {
                      toggleDropdown(item.label);
                    } else {
                      handleNavClick(item.action);
                    }
                  }}
                  className={`w-full px-4 py-3 text-left text-sm font-semibold transition-colors flex items-center justify-between ${
                    isActive(item.action)
                      ? 'bg-accent/20 text-accent'
                      : 'text-foreground hover:bg-accent/10'
                  }`}
                >
                  {item.label}
                  {item.dropdown && (
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-300 ${
                        activeDropdown === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </button>

                {/* Mobile Dropdown */}
                {item.dropdown && activeDropdown === item.label && (
                  <div className="bg-accent/5 animate-fade-in-down">
                    {item.dropdown.map((subitem, subIdx) => (
                      <button
                        key={subIdx}
                        onClick={() => handleNavClick(subitem.action)}
                        className={`w-full px-8 py-2.5 text-left text-sm transition-colors ${
                          isActive(subitem.action)
                            ? 'bg-accent/20 text-accent font-semibold'
                            : 'text-foreground hover:bg-accent/10'
                        }`}
                      >
                        {subitem.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Mobile Payment Button */}
            <button
              onClick={() => window.open('https://www.instamojo.com/@Exposysdatalabs/', '_blank')}
              className="w-full px-4 py-3 text-left text-sm font-semibold text-accent hover:bg-accent/10 transition-colors mt-2 border-t border-border/40"
            >
              Online Payments
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
