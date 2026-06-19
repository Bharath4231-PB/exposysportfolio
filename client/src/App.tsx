import { useEffect, useState } from 'react';
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdvancedLoader from "@/components/AdvancedLoader";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { motion, AnimatePresence } from 'framer-motion';
import { FloatingChatbot } from "@/components/FloatingChatbot";

// Pages
import Home from "@/pages/Home";
import Services from "@/pages/Services";
import AboutUs from "@/pages/AboutUs";
import Internship from "@/pages/Internship";
import Workshop from "@/pages/Workshop";
import Careers from "@/pages/Careers";
import Contact from "@/pages/Contact";
import Promotions from "@/pages/Promotions";
import ServiceAI from "@/pages/ServiceAI";
import ServiceWeb from "@/pages/ServiceWeb";
import ServiceSoftware from "@/pages/ServiceSoftware";
import ServiceOutsource from "@/pages/ServiceOutsource";
import Consultancy from "@/pages/Consultancy";
import Freelancer from "@/pages/Freelancer";
import FreelanceProjects from "@/pages/FreelanceProjects";
import { Route, Switch, useLocation } from 'wouter';
import AdminDashboard from "@/pages/AdminDashboard";
import AdminLogin from "@/pages/AdminLogin";
import { authApi } from '@/services/api';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isLoading, setIsLoading] = useState(true);
  const [location, setLocation] = useLocation();

  useEffect(() => {
    // Lock scroll during loader
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = 'auto';
    }, 3200);
    return () => clearTimeout(timer);
  }, []);

  // Synchronize location path with activeSection state
  useEffect(() => {
    if (location.startsWith('/admin')) {
      return;
    }

    const section = location === '/' ? 'home' : location.slice(1);
    const validSections = [
      'home', 'services', 'about', 'about-team', 'about-board',
      'careers', 'internship', 'workshop', 'contact', 'promotions',
      'service-ai', 'service-web', 'service-software', 'service-outsource',
      'consultancy', 'freelancer', 'startup-solutions', 'freelance-projects'
    ];

    if (validSections.includes(section)) {
      setActiveSection(section);
    } else {
      setActiveSection('home');
    }
  }, [location]);

  const handleNavigate = (section: string) => {
    if (section === 'admin') {
      setLocation('/admin');
    } else if (section === 'home') {
      setLocation('/');
    } else {
      setLocation(`/${section}`);
    }
    // Scroll to top instantly so page transition starts clean
    window.scrollTo(0, 0);
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'services':
        return <Services onNavigate={handleNavigate} />;
      case 'about':
      case 'about-team':
      case 'about-board':
        return <AboutUs onNavigate={handleNavigate} activeSection={activeSection} />;
      case 'careers':
        return <Careers onNavigate={handleNavigate} />;
      case 'internship':
        return <Internship onNavigate={handleNavigate} />;
      case 'workshop':
        return <Workshop onNavigate={handleNavigate} />;
      case 'contact':
        return <Contact onNavigate={handleNavigate} />;
      case 'promotions':
      case 'startup-solutions':
        return <Promotions onNavigate={handleNavigate} />;
      case 'freelance-projects':
        return <FreelanceProjects onNavigate={handleNavigate} />;
      case 'service-ai':
        return <ServiceAI onNavigate={handleNavigate} />;
      case 'service-web':
        return <ServiceWeb onNavigate={handleNavigate} />;
      case 'service-software':
        return <ServiceSoftware onNavigate={handleNavigate} />;
      case 'service-outsource':
        return <ServiceOutsource onNavigate={handleNavigate} />;
      case 'consultancy':
        return <Consultancy onNavigate={handleNavigate} />;
      case 'freelancer':
        return <Freelancer onNavigate={handleNavigate} />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light" switchable={false}>
        <AdvancedLoader isLoading={isLoading} />
        {!isLoading && (
          <TooltipProvider>
            <Toaster />
            <Switch>
              <Route path="/admin/login">
                <AdminLogin onNavigate={handleNavigate} />
              </Route>
              <Route path="/admin">
                {() => {
                  const currentUser = authApi.getCurrentUser();
                  const isAuth = authApi.isAuthenticated() && currentUser && currentUser.role === 'admin';
                  if (!isAuth) {
                    // Redirect to login using setLocation inside render callback
                    setTimeout(() => setLocation('/admin/login'), 0);
                    return null;
                  }
                  return <AdminDashboard onNavigate={handleNavigate} />;
                }}
              </Route>
              <Route path="/:section?">
                {() => (
                  <div className="flex flex-col min-h-screen">
                    <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
                    <main className="flex-1 overflow-hidden relative">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeSection}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -15 }}
                          transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
                          className="w-full h-full"
                        >
                          {renderSection()}
                        </motion.div>
                      </AnimatePresence>
                    </main>
                    <Footer onNavigate={handleNavigate} />
                    <FloatingChatbot />
                  </div>
                )}
              </Route>
            </Switch>
          </TooltipProvider>
        )}
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
