import { Button } from '@/components/ui/button';
import TiltCard from '@/components/ui/TiltCard';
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
      description: 'We design and develop premium software products that excel in performance, safety, and high-quality standards.',
      features: ['Fast Delivery Systems', 'Enterprise Security', 'High Quality Standards', 'Custom Enterprise Apps', 'Desktop Applications', 'Mobile Solutions'],
      gradient: 'from-[var(--gradient-violet)] to-[var(--gradient-indigo)]',
      iconBg: 'bg-[var(--gradient-violet)]/10',
      iconColor: 'text-[var(--gradient-violet)]',
      checkColor: 'text-[var(--gradient-violet)]',
    },
    {
      id: 'web',
      icon: Globe,
      title: 'Web Application Development',
      description: 'Propelling digital transformation with highly scalable, state-of-the-art web architectures.',
      features: ['E-Commerce Architectures', 'Dynamic SaaS Platforms', 'React & Next.js Systems', 'High-Performance APIs', 'Cloud-Native Deployment'],
      gradient: 'from-[var(--gradient-cyan)] to-[var(--gradient-blue)]',
      iconBg: 'bg-[var(--gradient-cyan)]/10',
      iconColor: 'text-[var(--gradient-cyan)]',
      checkColor: 'text-[var(--gradient-cyan)]',
    },
    {
      id: 'outsource',
      icon: Zap,
      title: 'IT Outsource Services',
      description: 'Reliable, cost-effective tech outsourcing to extend and empower your core development teams.',
      features: ['Dedicated Developer Squads', 'Full-Stack Technical Staff', 'Continuous QA & Support', 'Modern Tech Migrations', 'Product Engineering'],
      gradient: 'from-[var(--gradient-rose)] to-[var(--gradient-violet)]',
      iconBg: 'bg-[var(--gradient-rose)]/10',
      iconColor: 'text-[var(--gradient-rose)]',
      checkColor: 'text-[var(--gradient-rose)]',
    },
  ];

  const serviceShowcases = [
    {
      title: 'AI & Machine Learning',
      image: '/images/ai_showcase.png',
      frameClass: 'image-frame-animated',
    },
    {
      title: 'Data Science & Analytics',
      image: '/images/data_showcase.png',
      frameClass: 'image-frame',
    },
    {
      title: 'Web Development',
      image: '/images/web_showcase.png',
      frameClass: 'image-frame-corners',
    },
  ];

  const specializations = [
    {
      title: 'Research & Development',
      description: 'Pioneering custom technology strategies and architectures for startup growth and enterprises.',
      offerings: ['Dynamic Domain Setup', 'Custom E-Commerce Hubs', 'Mobile App Prototyping', 'Rigorous Quality Audits', 'Strategic Digital Growth', 'Ongoing Tech Maintenances'],
      dotColor: 'bg-[var(--gradient-violet)]',
    },
    {
      title: 'AI & Machine Learning',
      description: 'Deploying neural logic models to drive business automation and predictive insight generation.',
      offerings: ['Computer Vision Systems', 'Natural Language Processing', 'Deep Predictive Models', 'Intelligent Chat Agents', 'Algorithmic Recommendations', 'Neural Net Training'],
      dotColor: 'bg-[var(--gradient-cyan)]',
    },
    {
      title: 'Data Science & Analytics',
      description: 'Consolidating and parsing complex data streams into clean, actionable visual representations.',
      offerings: ['Big Data Processing Pipelines', 'Business Intelligence Panels', 'Interactive Data Visuals', 'Data Mining Frameworks', 'Custom Analytical Modellers', 'Anomaly Detectors'],
      dotColor: 'bg-[var(--gradient-rose)]',
    },
  ];

  return (
    <div className="w-full relative overflow-hidden">
      {/* High-tech grid background overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(124,58,237,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(124,58,237,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      {/* Header Section */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/web_showcase.png"
            alt="Services Background"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--gradient-violet)]/90 via-[var(--gradient-indigo)]/75 to-[var(--gradient-cyan)]/90" />
        </div>
        <div className="container relative z-10 text-center">
          <div className="max-w-xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-3 text-white">Our Technical <span className="text-[var(--gradient-cyan)]">Services</span></h1>
            <p className="text-base text-white/80 leading-relaxed">
              Tailored high-performance software engineering and R&D solutions for businesses ready to scale.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16 neon-section-bg">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <TiltCard
                  key={index}
                  className="p-8 neon-card flex flex-col h-full cursor-pointer hover-reveal-glow"
                  onClick={() => onNavigate(`service-${service.id}`)}
                >
                  <div className={`mb-6 p-4 ${service.iconBg} w-fit rounded-2xl`}>
                    <Icon className={service.iconColor} size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">{service.description}</p>
                  
                  <div className="space-y-2.5 mb-8 mt-auto">
                    {service.features.map((feature: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle2 size={16} className={`${service.checkColor} flex-shrink-0`} />
                        <span className="text-sm text-foreground/80">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    variant="outline"
                    className="w-full py-5 neon-btn-outline group"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate(`service-${service.id}`);
                    }}
                  >
                    Explore Details
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                  </Button>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Showcase */}
      <section className="py-16 neon-section-bg-alt">
        <div className="container">
          <h2 className="text-3xl font-extrabold mb-12 text-center text-foreground">Innovative <span className="text-gradient">Showcases</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {serviceShowcases.map((showcase, index) => (
              <div key={index} className="flex flex-col gap-4">
                {showcase.frameClass === 'image-frame-animated' ? (
                  <div className="image-frame-animated img-shimmer-hover">
                    <div className="frame-inner">
                      <img src={showcase.image} alt={showcase.title} className="w-full h-56 object-cover" />
                    </div>
                  </div>
                ) : showcase.frameClass === 'image-frame-corners' ? (
                  <div className="image-frame-corners img-shimmer-hover">
                    <img src={showcase.image} alt={showcase.title} className="w-full h-56 object-cover" />
                  </div>
                ) : (
                  <div className="image-frame img-shimmer-hover">
                    <img src={showcase.image} alt={showcase.title} className="w-full h-56 object-cover" />
                  </div>
                )}
                <h3 className="text-lg font-bold text-foreground text-center">{showcase.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-16 neon-section-bg">
        <div className="container">
          <h2 className="text-3xl font-extrabold mb-12 text-center text-foreground">Specialized <span className="text-gradient">Programs</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {specializations.map((spec, index) => (
              <TiltCard
                key={index}
                className="p-8 glass-lg rounded-3xl border border-[var(--gradient-violet)]/8 shadow-md flex flex-col h-full gradient-border-card hover:-translate-y-2 transition-all duration-400"
              >
                <h3 className="text-xl font-bold mb-3 text-foreground">{spec.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{spec.description}</p>
                <div className="space-y-2 mt-auto">
                  {spec.offerings.map((item: string, idx: number) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 ${spec.dotColor} rounded-full`} />
                      <span className="text-xs text-foreground/80">{item}</span>
                    </div>
                  ))}
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--gradient-violet)] via-[var(--gradient-indigo)] to-[var(--gradient-cyan)] animate-aurora bg-[length:400%_400%]" />
        <div className="container relative z-10 text-center">
          <h2 className="text-3xl font-extrabold mb-4 text-white">Choose Your Solution</h2>
          <p className="text-md opacity-90 max-w-lg mx-auto mb-8 text-white/80">
            Reach out to our experts and discover how we can tailor our R&D methodologies to optimize your product roadmap.
          </p>
          <Button
            size="lg"
            className="bg-white hover:bg-white/90 text-[var(--gradient-violet)] rounded-2xl font-bold py-6 px-8 shadow-md hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)] transition-all duration-300"
            onClick={() => onNavigate('contact')}
          >
            Contact Our Team
          </Button>
        </div>
      </section>
    </div>
  );
}
