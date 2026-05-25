import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Zap, Brain, Lock, Cpu, Lightbulb, Rocket } from 'lucide-react';

interface HomeProps {
  onNavigate: (section: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const solutions = [
    { icon: Brain, title: 'AI & ML', description: 'Intelligent automation and insights' },
    { icon: Lock, title: 'Blockchain', description: 'Secure and transparent systems' },
    { icon: Cpu, title: 'IoT', description: 'Connected device ecosystems' },
    { icon: Lightbulb, title: 'Energy', description: 'Sustainable solutions' },
    { icon: Zap, title: 'Robotics', description: 'Advanced automation' },
    { icon: Rocket, title: 'Defense', description: 'Cutting-edge technology' },
  ];

  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section with Glassmorphic Design */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663645096638/DD9Aa597j6bDWzxLdkzoUD/hero-section-bg-d8vV76Yc9dXdssSp5tSMMt.webp"
            alt="Hero Background"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-white" />
        </div>
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute w-96 h-96 bg-accent/20 rounded-full blur-3xl blob-rotate"
            style={{ top: '10%', left: '10%', animation: 'blob-rotate 25s linear infinite' }}
          />
          <div
            className="absolute w-96 h-96 bg-accent/10 rounded-full blur-3xl blob-rotate"
            style={{ bottom: '10%', right: '10%', animation: 'blob-rotate 30s linear infinite reverse' }}
          />
        </div>

        {/* Content */}
        <div className="container relative z-10 text-center">
          <div className="mb-8 inline-block glass-lg px-6 py-3 rounded-full animate-fade-in-down">
            <span className="text-sm font-semibold text-accent flex items-center gap-2">
              <Zap size={16} />
              Welcome to the Future
            </span>
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight animate-fade-in-up">
            <span className="block">Imagination</span>
            <span className="block bg-gradient-to-r from-accent via-accent to-foreground bg-clip-text text-transparent gradient-shift">
              Behind Technology™
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Building the Future with AI, Robotics, Blockchain, Energy Solutions, and Advanced Research Technologies.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white text-lg px-8 py-6 group border-2 border-accent font-semibold"
              onClick={() => onNavigate('services')}
            >
              Explore Services
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              className="text-accent text-lg px-8 py-6 border-2 border-accent hover:bg-accent/5 font-semibold"
              onClick={() => onNavigate('contact')}
            >
              Get in Touch
            </Button>
          </div>

          {/* Floating Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto">
            {[
              { number: '500+', label: 'Projects Delivered' },
              { number: '100+', label: 'Team Members' },
              { number: '50+', label: 'Enterprise Clients' },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="glass-lg p-6 rounded-lg animate-fade-in-up"
                style={{ animationDelay: `${0.6 + idx * 0.1}s` }}
              >
                <div className="text-2xl md:text-3xl font-bold text-accent">{stat.number}</div>
                <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
          <div className="w-6 h-10 border-2 border-accent rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-accent rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in-up">Our Solutions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              Cutting-edge technologies across multiple domains
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
            {solutions.map((solution, idx) => {
              const Icon = solution.icon;
              return (
                <Card
                  key={idx}
                  className="glass-lg p-8 hover-glass cursor-pointer group animate-fade-in-up"
                  style={{ animationDelay: `${idx * 0.08}s` }}
                  onClick={() => onNavigate('services')}
                >
                  <div className="mb-4 p-4 bg-accent/10 w-fit rounded-lg group-hover:bg-accent/20 transition-colors">
                    <Icon className="text-accent group-hover:scale-110 transition-transform" size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{solution.title}</h3>
                  <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                    {solution.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-accent via-accent/80 to-accent text-accent-foreground">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">Ready to Transform?</h2>
          <p className="text-lg mb-12 max-w-2xl mx-auto opacity-90 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Join hundreds of companies leveraging our innovative solutions to drive growth and innovation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <Button
              size="lg"
              className="bg-accent-foreground text-accent hover:bg-accent-foreground/90 px-8 py-6 text-lg"
              onClick={() => onNavigate('contact')}
            >
              Start Your Journey
              <ArrowRight className="ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-accent-foreground text-accent-foreground hover:bg-accent-foreground/10 px-8 py-6 text-lg"
              onClick={() => onNavigate('internship')}
            >
              Explore Internships
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
