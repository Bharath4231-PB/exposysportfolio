import { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown, ExternalLink } from 'lucide-react';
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
    { label: 'Home', action: 'home' },
    {
      label: 'Services',
      dropdown: [
        { label: 'Software Development', action: 'service-software' },
        { label: 'Web App Development', action: 'service-web' },
        { label: 'IT Outsource Services', action: 'service-outsource' },
        { label: 'AI / ML Solutions', action: 'service-ai' },
      ],
    },
    {
      label: 'R&D',
      dropdown: [
        { label: 'Startup Solutions', action: 'promotions' },
        { label: 'Freelance Projects', action: 'contact' },
        { label: 'Consultancy', action: 'contact' },
      ],
    },
    {
      label: 'About',
      dropdown: [
        { label: 'About Us', action: 'about' },
        { label: 'Team', action: 'about' },
        { label: 'Executive Board', action: 'about' },
      ],
    },
    { label: 'Careers', action: 'careers' },
    { label: 'Contact', action: 'contact' },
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
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 w-[96%] max-w-7xl capsule-nav ${
        isScrolled ? 'capsule-nav--scrolled' : ''
      }`}
    >
      <div className="px-4 md:px-6">
        <div className="flex items-center justify-between h-[52px] md:h-[56px]">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center group shrink-0"
          >
            <img
              src="https://ik.imagekit.io/njxa1mbn3/63e5f682-62b7-4f65-8735-96474f85d697.png?updatedAt=1779783157289"
              alt="Exposys Data Labs"
              className="h-8 md:h-9 w-auto object-contain transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(124,58,237,0.45)]"
            />
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-0.5 mx-auto" ref={dropdownRef}>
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
                  className={`capsule-nav-item ${isActive(item.action) ? 'capsule-nav-item--active' : ''}`}
                >
                  {item.label}
                  {item.dropdown && (
                    <ChevronDown
                      size={13}
                      className={`transition-transform duration-300 opacity-50 group-hover:opacity-100 ${
                        activeDropdown === item.label ? 'rotate-180' : 'group-hover:rotate-180'
                      }`}
                    />
                  )}
                </button>

                {/* Desktop Dropdown */}
                {item.dropdown && (
                  <div className="absolute left-1/2 -translate-x-1/2 mt-3 w-64 capsule-dropdown opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
                    <div className="py-1.5">
                      {item.dropdown.map((subitem, subIdx) => (
                        <button
                          key={subIdx}
                          onClick={() => handleNavClick(subitem.action)}
                          className={`capsule-dropdown-item ${isActive(subitem.action) ? 'capsule-dropdown-item--active' : ''}`}
                        >
                          <span className="capsule-dropdown-dot" />
                          {subitem.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Button
              size="sm"
              className="hidden sm:flex items-center gap-1.5 capsule-cta-btn"
              onClick={() => window.open('https://www.instamojo.com/@Exposysdatalabs/', '_blank')}
            >
              <ExternalLink size={12} />
              Pay Online
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full capsule-mobile-toggle"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 pt-2 border-t border-[var(--gradient-violet)]/10 animate-fade-in-down">
            <div className="space-y-0.5">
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
                    className={`w-full px-4 py-2.5 text-left text-[13px] font-semibold transition-all duration-300 flex items-center justify-between rounded-xl ${
                      isActive(item.action)
                        ? 'bg-[var(--gradient-violet)]/10 text-[var(--gradient-violet)]'
                        : 'text-foreground/80 hover:bg-[var(--gradient-violet)]/5 hover:text-foreground'
                    }`}
                  >
                    {item.label}
                    {item.dropdown && (
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-300 opacity-50 ${
                          activeDropdown === item.label ? 'rotate-180 opacity-100' : ''
                        }`}
                      />
                    )}
                  </button>

                  {item.dropdown && activeDropdown === item.label && (
                    <div className="bg-[var(--gradient-violet)]/5 rounded-xl mx-2 my-1 overflow-hidden animate-fade-in-down">
                      {item.dropdown.map((subitem, subIdx) => (
                        <button
                          key={subIdx}
                          onClick={() => handleNavClick(subitem.action)}
                          className={`w-full px-6 py-2 text-left text-[12px] font-medium transition-all duration-200 flex items-center gap-2 ${
                            isActive(subitem.action)
                              ? 'text-[var(--gradient-violet)] bg-[var(--gradient-violet)]/8'
                              : 'text-foreground/60 hover:text-foreground hover:bg-[var(--gradient-violet)]/5'
                          }`}
                        >
                          <span className="w-1 h-1 rounded-full bg-[var(--gradient-violet)] opacity-50" />
                          {subitem.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={() => window.open('https://www.instamojo.com/@Exposysdatalabs/', '_blank')}
              className="w-full mt-2 px-4 py-2.5 text-left text-[13px] font-semibold text-[var(--gradient-violet)] hover:bg-[var(--gradient-violet)]/5 transition-all duration-300 border-t border-[var(--gradient-violet)]/10 rounded-xl flex items-center gap-2"
            >
              <ExternalLink size={13} />
              Online Payments
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

