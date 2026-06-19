import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import TiltCard from '@/components/ui/TiltCard';
import { ArrowRight, Zap, Brain, Lock, Cpu, Lightbulb, Rocket, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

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

  const showcases = [
    {
      title: "AI & Machine Learning",
      image: "/images/ai_showcase.png",
      iconBg: "bg-primary/10",
      iconColor: "text-primary",
      description: "Intelligent automation and predictive systems powered by neural networks.",
      frameClass: "image-frame-animated",
      link: "service-ai"
    },
    {
      title: "Data Science & Analytics",
      image: "/images/data_showcase.png",
      iconBg: "bg-primary/10",
      iconColor: "text-primary",
      description: "Extracting actionable insights from complex real-world data streams.",
      frameClass: "image-frame",
      link: "service-ai"
    },
    {
      title: "Web Development",
      image: "/images/web_showcase.png",
      iconBg: "bg-primary/10",
      iconColor: "text-primary",
      description: "Scalable, lightning-fast enterprise web applications and SaaS platforms.",
      frameClass: "image-frame-corners",
      link: "service-web"
    }
  ];

  return (
    <div className="w-full overflow-hidden relative min-h-screen">
      
      {/* Premium Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-24 px-4 bg-gradient-to-b from-[rgba(124,58,237,0.08)] via-[rgba(6,182,212,0.03)] to-transparent">
        {/* Floating color blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-[600px] h-[600px] bg-[var(--gradient-violet)]/20 rounded-full blur-[120px] animate-float" style={{ top: '-15%', left: '-10%' }} />
          <div className="absolute w-[500px] h-[500px] bg-[var(--gradient-cyan)]/15 rounded-full blur-[100px] animate-float" style={{ bottom: '10%', right: '-10%', animationDelay: '2s' }} />
          <div className="absolute w-[400px] h-[400px] bg-[var(--gradient-rose)]/10 rounded-full blur-[90px] animate-float" style={{ top: '30%', left: '50%', animationDelay: '4s' }} />
          <div className="absolute w-[300px] h-[300px] bg-[var(--gradient-amber)]/8 rounded-full blur-[80px]" style={{ bottom: '15%', left: '15%' }} />
        </div>
        <div className="container relative z-10 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="flex flex-col items-start text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8 inline-flex items-center gap-2 px-6 py-2 rounded-full border border-border bg-white shadow-sm font-medium text-sm tracking-wide"
            >
              <span className="flex h-2.5 w-2.5 rounded-full bg-primary animate-pulse" />
              <span className="text-primary font-semibold">Empowering the Future of Technology</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 text-foreground tracking-tight leading-[1.1]"
            >
              Create, collaborate, and innovate with <span className="text-primary">Exposys AI</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base text-muted-foreground mb-8 max-w-lg leading-relaxed"
            >
              Deliver state-of-the-art technological systems, consulting, and custom software designed to elevate modern businesses globally.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-[var(--gradient-violet)] to-[var(--gradient-cyan)] text-white text-base px-8 py-5 rounded-full font-semibold border-0 shadow-md hover:opacity-90 hover:-translate-y-0.5 transition-all"
                onClick={() => onNavigate('services')}
              >
                Get started
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white text-foreground text-base px-8 py-5 rounded-full font-semibold border border-border hover:bg-muted transition-all duration-300 shadow-sm"
                onClick={() => onNavigate('contact')}
              >
                Contact sales
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="w-full h-full flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-lg">
              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 z-10 badge-float">
                <div className="bg-primary text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg ring-pulse">
                  🚀 Exposys AI
                </div>
              </div>
              {/* Stats badge */}
              <div className="absolute -bottom-4 -left-4 z-10 badge-float" style={{ animationDelay: '1.5s' }}>
                <div className="bg-white border border-border shadow-xl rounded-2xl px-4 py-3">
                  <div className="text-xl font-bold text-primary">150+</div>
                  <div className="text-xs text-muted-foreground">Projects Done</div>
                </div>
              </div>
              {/* Animated gradient frame */}
              <div className="image-frame-animated">
                <div className="frame-inner">
                  <img 
                    src="/images/exposys_hero_building.png" 
                    alt="Modern Office Building" 
                    className="w-full h-auto object-cover aspect-[4/5] sm:aspect-square"
                  />
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Brand Train (Infinite Marquee) */}
      <section className="py-16 neon-section-bg-alt backdrop-blur-md overflow-hidden relative z-10">
        <div className="container mb-8">
          <p className="text-center text-sm font-bold text-[var(--muted-foreground)] uppercase tracking-widest">
            Trusted by top enterprises worldwide
          </p>
        </div>
        
        {/* Dual Direction Marquee Train Tracks */}
        <div className="train-track mb-4">
          <div className="train-belt">
            {[
              { name: 'Google Cloud', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg', bg: 'rgba(66,133,244,0.08)' },
              { name: 'Windows', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg', bg: 'rgba(0,188,242,0.08)' },
              { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', bg: 'rgba(255,153,0,0.08)' },
              { name: 'Android', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg', bg: 'rgba(143,188,143,0.08)' },
              { name: 'Oracle', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg', bg: 'rgba(248,0,0,0.08)' },
              { name: 'Apple', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg', bg: 'rgba(0,0,0,0.06)' },
              { name: 'Linux', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg', bg: 'rgba(0,0,0,0.04)' },
              { name: 'RedHat', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redhat/redhat-original.svg', bg: 'rgba(204,0,0,0.08)' }
            ].map((b, idx) => (
              <div key={idx} className="train-card" style={{ padding: '12px 24px', minWidth: '170px', height: '60px', border: '1.5px solid #2B2B2B', borderRadius: '14px', background: '#fff' }}>
                <div className="train-card-icon flex items-center justify-center p-1" style={{ background: b.bg }}>
                  <img src={b.logo} alt={b.name} className="w-5 h-5 object-contain" />
                </div>
                <span className="font-semibold text-sm" style={{ color: '#0F172A' }}>{b.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="train-track">
          <div className="train-belt train-belt--reverse">
            {[
              { name: 'RedHat', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redhat/redhat-original.svg', bg: 'rgba(204,0,0,0.08)' },
              { name: 'Linux', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg', bg: 'rgba(0,0,0,0.04)' },
              { name: 'Apple', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg', bg: 'rgba(0,0,0,0.06)' },
              { name: 'Oracle', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg', bg: 'rgba(248,0,0,0.08)' },
              { name: 'Android', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg', bg: 'rgba(143,188,143,0.08)' },
              { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', bg: 'rgba(255,153,0,0.08)' },
              { name: 'Windows', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg', bg: 'rgba(0,188,242,0.08)' },
              { name: 'Google Cloud', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg', bg: 'rgba(66,133,244,0.08)' }
            ].map((b, idx) => (
              <div key={idx} className="train-card" style={{ padding: '12px 24px', minWidth: '170px', height: '60px', border: '1.5px solid #2B2B2B', borderRadius: '14px', background: '#fff' }}>
                <div className="train-card-icon flex items-center justify-center p-1" style={{ background: b.bg }}>
                  <img src={b.logo} alt={b.name} className="w-5 h-5 object-contain" />
                </div>
                <span className="font-semibold text-sm" style={{ color: '#0F172A' }}>{b.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Innovative Showcases */}
      <section className="py-16 relative neon-section-bg">
        <div className="container max-w-7xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Innovative <span className="text-primary">Showcases</span></h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              Real-world applications built with precision and modern design aesthetics.
            </p>
          </div>
          <div className="flex flex-col gap-24">
            {showcases.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-14`}
              >
                <div className="w-full lg:w-1/2">
                  <div className={`${item.frameClass} img-shimmer-hover`}>
                    {item.frameClass === 'image-frame-animated' ? (
                      <div className="frame-inner">
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          className="w-full h-auto object-cover aspect-[4/3]"
                        />
                      </div>
                    ) : (
                      <img 
                        src={item.image} 
                          alt={item.title} 
                          className="w-full h-auto object-cover aspect-[4/3]"
                      />
                    )}
                  </div>
                </div>
                <div className="w-full lg:w-1/2 text-left px-4">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 shadow-md ${item.iconBg}`}>
                    <Rocket size={32} className={item.iconColor} />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">{item.title}</h3>
                  <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                    {item.description} Explore how we implement cutting-edge frameworks to bring these concepts to life.
                  </p>
                  <Button 
                    className="rounded-2xl px-8 py-6 text-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1"
                    onClick={() => onNavigate(item.link)}
                  >
                    View details
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Freelancing & Consultancy Projects */}
      <section className="py-24 relative overflow-hidden neon-section-bg-alt">
        
        <div className="container relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Freelancing & <span className="text-primary">Consultancy</span></h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Delivering customized, high-quality projects and expert consultancy for businesses worldwide.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Freelancing Card */}
            <TiltCard className="toon-card p-10 flex flex-col h-full hover:-translate-y-3 transition-all duration-400 relative overflow-hidden group hover:shadow-lg border border-white/10">
              {/* Background Image & Overlay */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                style={{ backgroundImage: "url('/images/freelance_bg.png')" }} 
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/95 via-[#0F172A]/80 to-[#0F172A]/95" />

              {/* Content */}
              <div className="relative z-10 flex flex-col h-full">
                <div className="mb-8 p-5 bg-white/10 w-fit rounded-2xl group-hover:scale-110 transition-transform border border-white/10">
                  <Rocket className="text-[#A78BFA]" size={40} />
                </div>
                <h3 className="text-3xl font-bold mb-4 text-white">Freelance Projects</h3>
                <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                  From full-stack web applications to AI-driven tools, we build bespoke solutions tailored perfectly to your specific requirements.
                </p>
                <ul className="space-y-4 mb-10 mt-auto">
                  {['Custom Web & Mobile Apps', 'AI & Machine Learning Models', 'Data Analytics Dashboards', 'E-commerce Platforms'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-4">
                      <CheckCircle2 size={24} className="text-[#A78BFA] flex-shrink-0" />
                      <span className="text-lg font-medium text-white">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  onClick={() => onNavigate('contact')} 
                  className="w-full bg-[#6D5EF4] text-white py-6 text-xl mt-4 rounded-2xl font-semibold border-0 hover:bg-[#5C4EE3] shadow-lg shadow-[#6D5EF4]/20"
                >
                  Hire Us for Project
                </Button>
              </div>
            </TiltCard>
            
            {/* Consultancy Card */}
            <TiltCard className="toon-card p-10 flex flex-col h-full hover:-translate-y-3 transition-all duration-400 relative overflow-hidden group hover:shadow-lg border border-white/10">
              {/* Background Image & Overlay */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                style={{ backgroundImage: "url('/images/consultancy_bg.png')" }} 
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/95 via-[#0F172A]/80 to-[#0F172A]/95" />

              {/* Content */}
              <div className="relative z-10 flex flex-col h-full">
                <div className="mb-8 p-5 bg-white/10 w-fit rounded-2xl group-hover:scale-110 transition-transform border border-white/10">
                  <Lightbulb className="text-[#3B82F6]" size={40} />
                </div>
                <h3 className="text-3xl font-bold mb-4 text-white">IT Consultancy</h3>
                <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                  Navigate the complex technology landscape with our expert guidance. We help you make strategic decisions on architecture and tech stacks.
                </p>
                <ul className="space-y-4 mb-10 mt-auto">
                  {['Digital Transformation Strategy', 'Cloud Migration Consulting', 'Architecture Audits', 'Tech Stack Selection'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-4">
                      <CheckCircle2 size={24} className="text-[#3B82F6] flex-shrink-0" />
                      <span className="text-lg font-medium text-white">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  onClick={() => onNavigate('consultancy')} 
                  className="w-full bg-[#2563EB] text-white py-6 text-xl mt-4 rounded-2xl font-semibold border-0 hover:bg-[#1D4ED8] shadow-lg shadow-[#2563EB]/20"
                >
                  Schedule Consultation
                </Button>
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* Clean CTA */}
      <section className="py-24 relative overflow-hidden bg-primary">
        
        <div className="container text-center relative z-10 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-white">Ready to Digitalize?</h2>
          <p className="text-xl mb-12 mx-auto text-white/80 leading-relaxed">
            Collaborate with Exposys Data Labs to construct scalable systems, launch software products, and run intelligent analytics. Join us in shaping the future.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              size="lg"
              className="bg-white text-primary text-2xl px-14 py-10 rounded-2xl font-bold hover:bg-white/90 shadow-lg transition-all duration-300 border-0"
              onClick={() => onNavigate('contact')}
            >
              Start Your Journey
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
