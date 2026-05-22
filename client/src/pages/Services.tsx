import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle2, Code2, Globe, Zap, ArrowRight } from 'lucide-react';

interface ServicesProps {
  onNavigate: (section: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  const services = [
    {
      id: 'software',
      icon: Code2,
      title: 'Software Development',
      description: 'We design and develop products that wow users with fast delivery, security, and high quality standards.',
      features: ['Fast Delivery', 'Security', 'High Quality Standards', 'Enterprise Applications', 'Desktop Applications', 'Mobile Applications'],
    },
    {
      id: 'web',
      icon: Globe,
      title: 'Web Application Development',
      description: 'Help brands grow through digital transformation with modern web technologies.',
      features: ['Ecommerce Platforms', 'CMS Systems', 'SaaS Platforms', 'React Applications', 'Cloud Applications'],
    },
    {
      id: 'outsource',
      icon: Zap,
      title: 'IT Outsource Services',
      description: 'Cost-effective and reliable IT outsourcing for startups and enterprises.',
      features: ['Dedicated Teams', 'Full Stack Development', 'Technical Support', 'Cloud Services', 'QA Testing'],
    },
  ];

  const serviceShowcases = [
    {
      title: 'AI & Machine Learning',
      image: '/manus-storage/ai-project-showcase_842537c9.png',
    },
    {
      title: 'Data Science & Analytics',
      image: '/manus-storage/data-science-project_93d3bffe.png',
    },
    {
      title: 'Web Development',
      image: '/manus-storage/web-development-showcase_f21f8258.png',
    },
  ];

  const specializations = [
    {
      title: 'Internship Program',
      description: 'Comprehensive internship with real-time projects, mentorship, and placement opportunities.',
      duration: '1 Week – 6 Months',
      benefits: ['Internship Certificate', 'Real Time Projects', 'Placement Opportunity', 'Industry Exposure', 'Guidance from Experts'],
    },
    {
      title: 'Training Programs',
      description: 'Industry-leading courses in emerging technologies.',
      courses: ['Python with Machine Learning', 'Python with NLP', 'Python with AI', 'Data Science', 'Java/J2EE', 'Web Development', 'Chatbot Development'],
    },
    {
      title: 'Research & Development',
      description: 'Innovative solutions for startups and enterprises.',
      offerings: ['Domain Hosting', 'Ecommerce Development', 'Mobile App Development', 'Quality Analysis', 'Strategic Digital Marketing', 'Maintenance and Support'],
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-card to-background">
        <div className="container">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">Our Services</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in-up">
              Comprehensive technology solutions tailored to your business needs
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
            {services.map((service: any, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={index}
                  className="p-8 glass-lg hover-glass transition-all-smooth hover:shadow-lg hover:-translate-y-2 cursor-pointer group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => onNavigate(`service-${service.id}`)}
                >
                  <div className="mb-4 p-3 bg-accent/10 w-fit rounded-lg group-hover:bg-accent/20 transition-colors">
                    <Icon className="text-accent group-hover:scale-110 transition-transform" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">{service.description}</p>
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle2 size={18} className="text-accent flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full group-hover:border-accent" onClick={(e) => {
                    e.stopPropagation();
                    onNavigate(`service-${service.id}`);
                  }}>
                    Explore More <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                  </Button>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Showcase */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center">Project Showcase</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
            {serviceShowcases.map((showcase, index) => (
              <Card
                key={index}
                className="overflow-hidden glass-lg hover-glass transition-all-smooth hover:shadow-lg hover:-translate-y-2 cursor-pointer group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="h-64 overflow-hidden bg-gradient-to-br from-accent/10 to-accent/5">
                  <img
                    src={showcase.image}
                    alt={showcase.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">{showcase.title}</h3>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-20 bg-card">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center">Specialized Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
            {specializations.map((spec, index) => (
              <Card
                key={index}
                className="p-8 glass-lg hover-glass transition-all-smooth"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-2xl font-bold mb-3">{spec.title}</h3>
                <p className="text-muted-foreground mb-6">{spec.description}</p>
                {'duration' in spec && (
                  <p className="text-sm font-semibold text-accent mb-4">Duration: {spec.duration}</p>
                )}
                <div className="space-y-2">
                  {('benefits' in spec ? spec.benefits : 'courses' in spec ? spec.courses : (spec as any).offerings).map(
                    (item: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-accent rounded-full" />
                        <span className="text-sm">{item}</span>
                      </div>
                    )
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent text-accent-foreground">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Choose the service that best fits your needs and let's build something amazing together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-accent-foreground text-accent hover:bg-accent-foreground/90"
              onClick={() => onNavigate('contact')}
            >
              Contact Us
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-accent-foreground text-accent-foreground hover:bg-accent-foreground/10"
              onClick={() => onNavigate('internship')}
            >
              Join Our Internship
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
