import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, Zap, Users, TrendingUp, Shield } from 'lucide-react';

interface ServiceOutsourceProps {
  onNavigate: (section: string) => void;
}

export default function ServiceOutsource({ onNavigate }: ServiceOutsourceProps) {
  const features = [
    {
      icon: Users,
      title: 'Dedicated Teams',
      description: 'Experienced developers working exclusively on your projects.',
    },
    {
      icon: Zap,
      title: 'Full Stack Development',
      description: 'End-to-end development from frontend to backend and infrastructure.',
    },
    {
      icon: TrendingUp,
      title: 'Cost Effective',
      description: 'Reduce costs by 40-60% compared to in-house development.',
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Rigorous testing and QA processes for reliable software.',
    },
  ];

  const services = [
    'Dedicated Development Teams',
    'Project-Based Outsourcing',
    'Staff Augmentation',
    'Quality Assurance & Testing',
    'Cloud Services',
    'Technical Support',
    'Maintenance & Support',
    'Consulting Services',
  ];

  const benefits = [
    {
      title: 'Cost Savings',
      description: 'Significant reduction in development costs without compromising quality.',
    },
    {
      title: 'Faster Time to Market',
      description: 'Accelerate project delivery with experienced teams.',
    },
    {
      title: 'Access to Talent',
      description: 'Tap into a global pool of skilled developers and engineers.',
    },
    {
      title: '24/7 Support',
      description: 'Round-the-clock support across different time zones.',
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
                <Zap size={16} />
                IT Outsourcing Services
              </span>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in-up">
              Reliable IT Outsourcing Solutions
            </h1>

            <p className="text-xl text-muted-foreground mb-12 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              Scale your development capacity with our cost-effective IT outsourcing services. From dedicated teams to project-based engagements, we provide flexible solutions tailored to your needs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <Button
                size="lg"
                className="glass-lg hover:glass-glow text-lg px-8 py-6 group"
                onClick={() => onNavigate('contact')}
              >
                Discuss Your Needs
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
            Why Choose Our Outsourcing Services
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

      {/* Services Offered */}
      <section className="py-24 neon-section-bg-alt">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center animate-fade-in-up">
            Services We Offer
          </h2>

          <div className="train-track mb-4">
            <div className="train-belt">
              {[...services, ...services].map((service, idx) => (
                <div key={idx} className="train-card" style={{ width: 'auto', padding: '12px 24px' }}>
                  <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                  <span className="font-semibold text-sm text-foreground whitespace-nowrap">{service}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="train-track">
            <div className="train-belt train-belt--reverse">
              {[...services.slice().reverse(), ...services.slice().reverse()].map((service, idx) => (
                <div key={idx} className="train-card" style={{ width: 'auto', padding: '12px 24px' }}>
                  <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                  <span className="font-semibold text-sm text-foreground whitespace-nowrap">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 neon-section-bg">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center animate-fade-in-up">
            Key Benefits
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 stagger-children">
            {benefits.map((benefit, idx) => (
              <Card
                key={idx}
                className="glass-lg p-8 hover-glass group animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="mb-4 p-4 bg-accent/10 w-fit rounded-lg group-hover:bg-accent/20 transition-colors">
                  <TrendingUp className="text-accent group-hover:scale-110 transition-transform" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-24 neon-section-bg-alt">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center animate-fade-in-up">
            Flexible Engagement Models
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Dedicated Team',
                desc: 'Full-time team dedicated exclusively to your projects',
                price: 'Custom',
              },
              {
                title: 'Project-Based',
                desc: 'Fixed scope, timeline, and budget for specific projects',
                price: 'Fixed',
              },
              {
                title: 'Staff Augmentation',
                desc: 'Add skilled developers to your existing team as needed',
                price: 'Hourly',
              },
            ].map((model, idx) => (
              <div
                key={idx}
                className="glass-lg p-8 rounded-lg text-center animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <h3 className="text-xl font-bold mb-2">{model.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{model.desc}</p>
                <div className="text-accent font-semibold">{model.price} Pricing</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-accent via-accent/80 to-accent text-accent-foreground">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
            Ready to Scale Your Development?
          </h2>
          <p className="text-lg mb-12 max-w-2xl mx-auto opacity-90 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Let's discuss how our IT outsourcing services can help you achieve your business goals while reducing costs.
          </p>
          <Button
            size="lg"
            className="bg-accent-foreground text-accent hover:bg-accent-foreground/90 px-8 py-6 text-lg animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
            onClick={() => onNavigate('contact')}
          >
            Request a Proposal
            <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}
