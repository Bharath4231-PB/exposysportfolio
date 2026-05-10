import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Zap, Brain, Shield, Leaf, Cpu } from 'lucide-react';
import { useEffect, useState } from 'react';

interface HomeProps {
  onNavigate: (section: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const solutions = [
    {
      icon: Leaf,
      title: 'Energy',
      description: 'Solar and wind energy solutions creating sustainable BRICK energy for cost-effective power.',
    },
    {
      icon: Cpu,
      title: 'Humanoid',
      description: 'A 5ft robot for domestic automation, ordering, and education assistance.',
    },
    {
      icon: Shield,
      title: 'Defense',
      description: 'Advanced drone surveillance with intelligent monitoring capabilities.',
    },
    {
      icon: Brain,
      title: 'Blockchain',
      description: 'Secure record management systems using blockchain technology.',
    },
    {
      icon: Zap,
      title: 'Medical',
      description: 'Advanced healthcare monitoring and diagnostic technologies.',
    },
    {
      icon: Sparkles,
      title: 'AI & ML',
      description: 'Automation, predictive analysis, and intelligent systems.',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-background to-card">
        {/* Animated background particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-accent rounded-full opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 text-center py-20">
          <div className="animate-fade-in-down mb-6">
            <div className="inline-block px-4 py-2 bg-accent/10 border border-accent/20 rounded-full mb-6">
              <span className="text-sm font-semibold text-accent flex items-center gap-2">
                <Sparkles size={16} />
                Welcome to the Future
              </span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up leading-tight">
            Imagination Behind
            <span className="block text-accent">Technology™</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-fade-in-up">
            Building the Future with AI, Robotics, Blockchain, Energy Solutions, and Advanced Research Technologies.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
              onClick={() => onNavigate('services')}
            >
              Explore Services
              <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => onNavigate('internship')}
            >
              Internship Openings
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => onNavigate('contact')}
            >
              Contact Us
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-accent rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-accent rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Solutions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cutting-edge technologies designed to solve real-world challenges
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <div
                  key={index}
                  className="group p-8 bg-card border border-border rounded-xl hover:border-accent transition-all-smooth hover:shadow-lg hover:-translate-y-2 cursor-pointer"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <div className="mb-4 p-3 bg-accent/10 w-fit rounded-lg group-hover:bg-accent/20 transition-colors">
                    <Icon className="text-accent" size={28} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{solution.title}</h3>
                  <p className="text-muted-foreground">{solution.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent text-accent-foreground">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Business?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Join us in building innovative solutions that shape the future of technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-accent-foreground text-accent hover:bg-accent-foreground/90"
              onClick={() => onNavigate('contact')}
            >
              Get Started
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-accent-foreground text-accent-foreground hover:bg-accent-foreground/10"
              onClick={() => onNavigate('about')}
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
