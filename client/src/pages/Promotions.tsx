import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle2, Zap, Globe, Smartphone, Brain, Cpu, Network, LineChart, Database, Shield, Wifi, MessageSquare, ShieldAlert, GraduationCap } from 'lucide-react';

interface PromotionsProps {
  onNavigate: (section: string) => void;
}

const getDomainIcon = (domain: string) => {
  switch (domain.toLowerCase()) {
    case 'iot': return <Wifi className="text-accent" size={16} />;
    case 'data science': return <LineChart className="text-accent" size={16} />;
    case 'blockchain': return <Shield className="text-accent" size={16} />;
    case 'ai': return <Brain className="text-accent" size={16} />;
    case 'nlp': return <MessageSquare className="text-accent" size={16} />;
    case 'robotics': return <Cpu className="text-accent" size={16} />;
    case 'energy': return <Zap className="text-accent" size={16} />;
    case 'defence': return <ShieldAlert className="text-accent" size={16} />;
    default: return <Zap className="text-accent" size={16} />;
  }
};

export default function Promotions({ onNavigate }: PromotionsProps) {
  const innovations = [
    {
      icon: Zap,
      title: 'SMS Support',
      description: 'Adaptive routing and compliance engine mechanisms ensure optimal delivery.',
      features: ['Real-time delivery', 'Global reach', 'Compliance ready'],
    },
    {
      icon: Smartphone,
      title: 'Chat Bot',
      description: 'Intelligent conversational AI for customer engagement.',
      products: ['Travel Chat Bot', 'Shopping Chat Bot', 'Custom Solutions'],
    },
    {
      icon: Globe,
      title: 'Ads Making',
      description: 'Professional promotional advertisements for various industries.',
      targets: ['Car Dealers', 'Super Markets', 'Cloth Shops', 'More...'],
    },
  ];

  const fundingPrograms = [
    {
      title: 'Innovation Hub',
      location: 'Singanayakanahalli, Yelahanka, Bengaluru',
      domains: ['IoT', 'Data Science', 'Blockchain', 'AI', 'NLP', 'Robotics', 'Energy', 'Defence'],
      eligibility: ['BCA', 'MCA', 'B.Tech', 'M.Tech', 'MBA', 'Ph.D'],
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-card to-background overflow-hidden">
        {/* Background Graphic Overlay */}
        <div className="absolute inset-0 z-0 opacity-15 pointer-events-none mix-blend-overlay">
          <img src="/images/world_map.png" alt="World Map Pattern" className="w-full h-full object-cover" />
        </div>
        {/* Background Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 bg-accent/20 rounded-full blur-3xl" style={{ top: '10%', left: '10%' }} />
          <div className="absolute w-96 h-96 bg-accent/10 rounded-full blur-3xl" style={{ bottom: '10%', right: '10%' }} />
        </div>
        <div className="container relative z-10">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">Promotions & Funding</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in-up">
              Innovative solutions and funding opportunities for startups and enterprises
            </p>
          </div>
        </div>
      </section>

      {/* Innovations Section */}
      <section className="py-20 neon-section-bg">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Innovations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
            {innovations.map((innovation, index) => {
              const Icon = innovation.icon;
              return (
                <Card
                  key={index}
                  className="p-8 border-border hover:border-accent transition-all-smooth hover:shadow-lg hover:-translate-y-2"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="mb-4 p-3 bg-accent/10 w-fit rounded-lg">
                    <Icon className="text-accent" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{innovation.title}</h3>
                  <p className="text-muted-foreground mb-6">{innovation.description}</p>
                  <div className="space-y-2">
                    {('features' in innovation
                      ? innovation.features
                      : 'products' in innovation
                      ? innovation.products
                      : (innovation as any).targets
                    ).map((item: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle2 size={18} className="text-accent flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partner Logos */}
      <section className="py-20 neon-section-bg-alt overflow-hidden">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center font-classic">Our Trusted Partners</h2>
        </div>
        <div className="flex w-full overflow-hidden relative">
          <div className="flex w-max animate-marquee space-x-8 px-4">
            {['Rubrix', 'Infomatic', 'Techflow', 'Datacore', 'NextGen AI', 'Quantum Systems', 'CloudScale', 'InnovateX', 'Rubrix', 'Infomatic', 'Techflow', 'Datacore'].map((partner, idx) => (
              <div
                key={idx}
                className="w-48 h-24 bg-card border-2 border-accent/20 rounded-xl flex items-center justify-center hover:border-accent hover:bg-accent/5 transition-colors shadow-sm shrink-0"
              >
                <p className="text-lg font-bold text-center text-foreground font-classic tracking-wide">{partner}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Funding Programs */}
      <section className="py-20 neon-section-bg">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center">Funding Programs</h2>
          {fundingPrograms.map((program, index) => (
            <Card key={index} className="p-8 border-border mb-8 animate-fade-in-up">
              <h3 className="text-3xl font-bold mb-4">{program.title}</h3>
              <p className="text-lg text-accent font-semibold mb-6">{program.location}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xl font-bold mb-4">Focus Domains</h4>
                  <div className="train-track" style={{ maskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)' }}>
                    <div className="train-belt train-belt--fast">
                      {[...program.domains, ...program.domains, ...program.domains].map((domain, idx) => (
                        <div
                          key={idx}
                          className="train-card"
                        >
                          <div className="train-card-icon">
                            {getDomainIcon(domain)}
                          </div>
                          <span className="font-semibold text-sm">{domain}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xl font-bold mb-4">Eligibility</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {program.eligibility.map((qual, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-background border border-border rounded-lg text-center hover:border-accent transition-colors flex items-center justify-center gap-2"
                      >
                        <GraduationCap className="text-accent" size={16} />
                        <p className="font-semibold text-sm">{qual}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent text-accent-foreground">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Innovate?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Join our funding programs and accelerate your startup or research project with our support and resources.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-accent-foreground text-accent hover:bg-accent-foreground/90"
              onClick={() => onNavigate('contact')}
            >
              Apply for Funding
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-accent-foreground text-accent-foreground hover:bg-accent-foreground/10"
              onClick={() => onNavigate('services')}
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
