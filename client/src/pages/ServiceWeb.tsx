import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, Globe, Zap, TrendingUp, Shield, Layers, Layout, LayoutTemplate, Hexagon, Code2, Server, Database, Cloud, Box, Network } from 'lucide-react';

interface ServiceWebProps {
  onNavigate: (section: string) => void;
}

export default function ServiceWeb({ onNavigate }: ServiceWebProps) {
  const features = [
    {
      icon: Globe,
      title: 'Responsive Web Design',
      description: 'Beautiful, mobile-first web applications that work seamlessly across all devices.',
    },
    {
      icon: Zap,
      title: 'Fast Performance',
      description: 'Optimized for speed with modern frameworks and best practices.',
    },
    {
      icon: TrendingUp,
      title: 'Scalable Architecture',
      description: 'Built to grow with your business needs and user base.',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with SSL, data encryption, and regular backups.',
    },
  ];

  const technologies = [
    { name: 'React', icon: Layers },
    { name: 'Next.js', icon: Layout },
    { name: 'Vue.js', icon: LayoutTemplate },
    { name: 'Angular', icon: Hexagon },
    { name: 'TypeScript', icon: Code2 },
    { name: 'Node.js', icon: Server },
    { name: 'Express', icon: Zap },
    { name: 'MongoDB', icon: Database },
    { name: 'PostgreSQL', icon: Database },
    { name: 'AWS', icon: Cloud },
    { name: 'Docker', icon: Box },
    { name: 'Kubernetes', icon: Network }
  ];

  const useCases = [
    {
      title: 'E-commerce Platforms',
      description: 'Full-featured online stores with payment integration and inventory management.',
    },
    {
      title: 'SaaS Applications',
      description: 'Cloud-based software solutions with multi-tenant architecture.',
    },
    {
      title: 'Content Management Systems',
      description: 'Flexible CMS platforms for easy content creation and management.',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-card to-background overflow-hidden py-20">
        {/* Background Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 bg-accent/20 rounded-full blur-3xl" style={{ top: '10%', left: '10%' }} />
          <div className="absolute w-96 h-96 bg-accent/10 rounded-full blur-3xl" style={{ bottom: '10%', right: '10%' }} />
        </div>

        <div className="container relative z-10">
          <button
            onClick={() => onNavigate('services')}
            className="flex items-center gap-2 text-accent hover:text-accent/80 mb-8 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Services
          </button>

          <div className="max-w-4xl">
            <div className="inline-block glass-lg px-6 py-3 rounded-full mb-6 animate-fade-in-down">
              <span className="text-sm font-semibold text-accent flex items-center gap-2">
                <Globe size={16} />
                Web Application Development
              </span>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in-up">
              Modern Web Solutions for Your Business
            </h1>

            <p className="text-xl text-muted-foreground mb-12 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              We build responsive, scalable web applications using cutting-edge technologies. From startups to enterprises, we deliver solutions that drive growth and engagement.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <Button
                size="lg"
                className="glass-lg hover:glass-glow text-lg px-8 py-6 group text-foreground font-bold border-2 border-accent/50 hover:border-accent"
                onClick={() => onNavigate('contact')}
              >
                Start Your Project
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="glass-lg hover:glass text-lg px-8 py-6"
                onClick={() => onNavigate('internship')}
              >
                Join Our Team
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 neon-section-bg">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center animate-fade-in-up">
            Our Web Development Capabilities
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 stagger-children">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  className="glass-lg p-8 hover-glass animate-fade-in-up"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="mb-4 p-4 bg-accent/10 w-fit rounded-lg">
                    <Icon className="text-accent" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-24 neon-section-bg-alt">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center animate-fade-in-up">
            What We Build
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
            {useCases.map((useCase, idx) => (
              <Card
                key={idx}
                className="glass-lg p-8 hover-glass group animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="mb-4 p-4 bg-accent/10 w-fit rounded-lg group-hover:bg-accent/20 transition-colors">
                  <Globe className="text-accent group-hover:scale-110 transition-transform" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3">{useCase.title}</h3>
                <p className="text-muted-foreground">{useCase.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-24 neon-section-bg">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center animate-fade-in-up">
            Technology Stack
          </h2>
        </div>

        {/* Train Row 1 */}
        <div className="train-track mb-4">
          <div className="train-belt">
            {[...technologies, ...technologies, ...technologies].map((tech, idx) => {
              const TechIcon = tech.icon;
              return (
                <div key={idx} className="train-card">
                  <div className="train-card-icon">
                    <TechIcon className="text-accent" size={20} />
                  </div>
                  <span className="font-semibold text-sm text-foreground">{tech.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Train Row 2 (reverse direction) */}
        <div className="train-track">
          <div className="train-belt train-belt--reverse">
            {[...technologies.slice().reverse(), ...technologies.slice().reverse(), ...technologies.slice().reverse()].map((tech, idx) => {
              const TechIcon = tech.icon;
              return (
                <div key={idx} className="train-card">
                  <div className="train-card-icon">
                    <TechIcon className="text-accent" size={20} />
                  </div>
                  <span className="font-semibold text-sm text-foreground">{tech.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 neon-section-bg-alt">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center animate-fade-in-up">
            Our Development Process
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Discovery', desc: 'Understand your goals and requirements' },
              { step: '02', title: 'Design', desc: 'Create wireframes and prototypes' },
              { step: '03', title: 'Development', desc: 'Build with modern best practices' },
              { step: '04', title: 'Launch', desc: 'Deploy and monitor performance' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="glass-lg p-8 rounded-lg text-center animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="text-4xl font-bold text-accent mb-4">{item.step}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-accent via-accent/80 to-accent text-accent-foreground">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
            Ready to Build Your Web Application?
          </h2>
          <p className="text-lg mb-12 max-w-2xl mx-auto opacity-90 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Let's discuss your project requirements and create a solution that exceeds your expectations.
          </p>
          <Button
            size="lg"
            className="bg-accent-foreground text-accent hover:bg-accent-foreground/90 px-8 py-6 text-lg animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
            onClick={() => onNavigate('contact')}
          >
            Schedule a Consultation
            <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}
