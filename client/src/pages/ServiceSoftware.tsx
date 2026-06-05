import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, Code2, Zap, TrendingUp, Shield } from 'lucide-react';

interface ServiceSoftwareProps {
  onNavigate: (section: string) => void;
}

export default function ServiceSoftware({ onNavigate }: ServiceSoftwareProps) {
  const features = [
    {
      icon: Code2,
      title: 'Custom Development',
      description: 'Tailored software solutions built from scratch for your specific needs.',
    },
    {
      icon: Zap,
      title: 'Fast Delivery',
      description: 'Agile development methodology for rapid iteration and deployment.',
    },
    {
      icon: TrendingUp,
      title: 'Scalable Solutions',
      description: 'Architecture designed to handle growth and increased demand.',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Industry-standard security practices and compliance certifications.',
    },
  ];

  const platforms = [
    'Windows', 'macOS', 'Linux', 'iOS', 'Android', 'Web',
    'Cloud', 'Embedded Systems', 'IoT', 'Desktop', 'Mobile', 'Hybrid'
  ];

  const services = [
    {
      title: 'Enterprise Applications',
      description: 'Large-scale systems for complex business processes and workflows.',
    },
    {
      title: 'Desktop Applications',
      description: 'Powerful desktop software with rich user interfaces.',
    },
    {
      title: 'Mobile Applications',
      description: 'Native and cross-platform mobile apps for iOS and Android.',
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
                <Code2 size={16} />
                Software Development
              </span>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in-up">
              Custom Software That Powers Your Business
            </h1>

            <p className="text-xl text-muted-foreground mb-12 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              We design and develop high-quality software products across all platforms. From concept to deployment, we ensure fast delivery, security, and excellence.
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
            Our Development Approach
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

      {/* Services Section */}
      <section className="py-24 neon-section-bg-alt">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center animate-fade-in-up">
            Software Solutions We Deliver
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
            {services.map((service, idx) => (
              <Card
                key={idx}
                className="glass-lg p-8 hover-glass group animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="mb-4 p-4 bg-accent/10 w-fit rounded-lg group-hover:bg-accent/20 transition-colors">
                  <Code2 className="text-accent group-hover:scale-110 transition-transform" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="py-24 neon-section-bg">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center animate-fade-in-up">
            Platforms We Support
          </h2>

          <div className="train-track mb-4">
            <div className="train-belt">
              {[...platforms, ...platforms].map((platform, idx) => (
                <div key={idx} className="train-card">
                  <div className="train-card-icon">
                    <Code2 className="text-accent" size={20} />
                  </div>
                  <span className="font-semibold text-sm text-foreground">{platform}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="train-track">
            <div className="train-belt train-belt--reverse">
              {[...platforms.slice().reverse(), ...platforms.slice().reverse()].map((platform, idx) => (
                <div key={idx} className="train-card">
                  <div className="train-card-icon">
                    <Zap className="text-accent" size={20} />
                  </div>
                  <span className="font-semibold text-sm text-foreground">{platform}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance Section */}
      <section className="py-24 neon-section-bg-alt">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center animate-fade-in-up">
            Quality Assurance & Testing
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Unit Testing', desc: 'Comprehensive test coverage for all components' },
              { title: 'Integration Testing', desc: 'Verify all components work together seamlessly' },
              { title: 'Performance Testing', desc: 'Optimize for speed and resource efficiency' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="glass-lg p-8 rounded-lg text-center animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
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
            Transform Your Ideas Into Software
          </h2>
          <p className="text-lg mb-12 max-w-2xl mx-auto opacity-90 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Let's discuss your software requirements and build a solution that delivers value and drives growth.
          </p>
          <Button
            size="lg"
            className="bg-accent-foreground text-accent hover:bg-accent-foreground/90 px-8 py-6 text-lg animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
            onClick={() => onNavigate('contact')}
          >
            Get Started Today
            <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}
