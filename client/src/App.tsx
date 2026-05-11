import { useState } from 'react';
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

// Pages
import Home from "@/pages/Home";
import Services from "@/pages/Services";
import About from "@/pages/About";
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

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const handleNavigate = (section: string) => {
    setActiveSection(section);
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'services':
        return <Services onNavigate={handleNavigate} />;
      case 'about':
        return <AboutUs onNavigate={handleNavigate} />;
      case 'internship':
        return <Internship onNavigate={handleNavigate} />;
      case 'workshop':
        return <Workshop onNavigate={handleNavigate} />;
      case 'careers':
        return <Careers onNavigate={handleNavigate} />;
      case 'contact':
        return <Contact onNavigate={handleNavigate} />;
      case 'promotions':
        return <Promotions onNavigate={handleNavigate} />;
      case 'service-ai':
        return <ServiceAI onNavigate={handleNavigate} />;
      case 'service-web':
        return <ServiceWeb onNavigate={handleNavigate} />;
      case 'service-software':
        return <ServiceSoftware onNavigate={handleNavigate} />;
      case 'service-outsource':
        return <ServiceOutsource onNavigate={handleNavigate} />;
      case 'about-team':
        return <AboutUs onNavigate={handleNavigate} />;
      case 'about-board':
        return <AboutUs onNavigate={handleNavigate} />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <div className="flex flex-col min-h-screen">
            <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
            <main className="flex-1">
              {renderSection()}
            </main>
            <Footer />
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
