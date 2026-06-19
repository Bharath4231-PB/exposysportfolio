import { Button } from '@/components/ui/button';
import {
  ArrowLeft, ArrowRight, Globe, Zap,
  TrendingUp, Shield, Layers, Layout,
  LayoutTemplate, Hexagon, Code2, Server,
  Database, Cloud, Box, Network, CheckCircle2, Rocket, LineChart
} from 'lucide-react';

/* ═══════════════════════════════════════════════════════════
   DESIGN TOKENS — Enterprise Blue Palette
   ═══════════════════════════════════════════════════════════ */
const T = {
  primary:      '#2563EB', // Enterprise Blue
  skyBlue:      '#3B82F6',
  lightBlue:    '#DBEAFE',
  softCyan:     '#E0F2FE',
  bg:           '#FFFFFF',
  sectionBg:    '#F8FAFF',
  altBg:        '#EFF6FF',
  headings:     '#0F172A',
  bodyText:     '#475569',
  muted:        '#64748B',
  border:       '#E2E8F0',
  shadow:       '0 10px 25px rgba(0,0,0,0.03)',
  radius:       20,
} as const;

interface ServiceWebProps {
  onNavigate: (section: string) => void;
}

export default function ServiceWeb({ onNavigate }: ServiceWebProps) {

  /* ── Data ──────────────────────────────────────────────── */
  const features = [
    {
      icon: <Layout className="w-5 h-5 text-white" />,
      title: 'Responsive Web Design',
      description: 'Beautiful, mobile-first web applications that work seamlessly across all screen dimensions.',
      image: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=600&q=80',
    },
    {
      icon: <Zap className="w-5 h-5 text-white" />,
      title: 'Fast Performance',
      description: 'Optimized for speed and SEO with modern frameworks, server-side caching, and best practices.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-white" />,
      title: 'Scalable Architecture',
      description: 'Built to grow with your business needs, utilizing serverless components and microservices.',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
    },
    {
      icon: <Shield className="w-5 h-5 text-white" />,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with SSL certificates, end-to-end data encryption, and regular backups.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const technologies = [
    { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'Next.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
    { name: 'Vue.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg' },
    { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    { name: 'Express', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
    { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
    { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
    { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
    { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
    { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
    { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
    { name: 'Nginx', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg' }
  ];

  const useCases = [
    {
      title: 'E-commerce Platforms',
      description: 'Full-featured online stores with multi-currency payment integration and robust inventory tracking.',
      image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=600&q=80',
      link: 'contact'
    },
    {
      title: 'SaaS Applications',
      description: 'Cloud-hosted software solutions featuring multi-tenant data isolation and subscription management.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
      link: 'contact'
    },
    {
      title: 'Content Management',
      description: 'Highly flexible content administration panels designed for custom publication flows and SEO routing.',
      image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=600&q=80',
      link: 'contact'
    },
  ];

  const steps = [
    { step: '01', title: 'Discovery', desc: 'Detailing project objectives, tech stack scoping, and database layout outlines.', icon: <Layers className="w-5 h-5 text-white" /> },
    { step: '02', title: 'Design', desc: 'Crafting premium interactive prototypes, design guides, and API architectures.', icon: <LayoutTemplate className="w-5 h-5 text-white" /> },
    { step: '03', title: 'Development', desc: 'Coding responsive layouts using clean frameworks and continuous integration pipelines.', icon: <Code2 className="w-5 h-5 text-white" /> },
    { step: '04', title: 'Launch', desc: 'Server deployments, testing cycles, speed benchmarks, and production handovers.', icon: <Rocket className="w-5 h-5 text-white" /> },
  ];

  const stats = [
    { value: '300+', label: 'Websites Delivered', desc: 'Interactive portals & platforms' },
    { value: '99.99%', label: 'Uptime Reliability', desc: 'Engineered on resilient CDNs' },
    { value: '50+', label: 'Enterprise Clients', desc: 'Partnered with global brands' },
    { value: '12+', label: 'Years Experience', desc: 'Industry-best practices' }
  ];

  const handleExternalNavigation = (target: string) => {
    if (target.startsWith('http')) {
      window.open(target, '_blank', 'noopener,noreferrer');
    } else {
      onNavigate(target);
    }
  };

  /* ── Render ────────────────────────────────────────────── */
  return (
    <div className="min-h-screen bg-white" style={{ color: T.bodyText }}>

      {/* ══════════════════════════════════════════════════════
          HERO SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="relative pt-32 pb-24 md:py-36 overflow-hidden">
        
        {/* Thick Background Image with overlay for text legibility */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80" 
            alt="Workspace Background" 
            className="w-full h-full object-cover"
          />
          {/* Light gradient overlay for enterprise look & text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F1F7FF] via-[#F8FAFF]/95 to-white/70" />
        </div>

        <div className="container relative z-10">
          
          {/* Back to Services link */}
          <button 
            onClick={() => onNavigate('services')}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] mb-8 hover:text-[#1D4ED8] transition-colors duration-300"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" strokeWidth={2} />
            Back to Services
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Headline and Actions */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E2E8F0] shadow-sm hover:border-[#2563EB]/40 hover:shadow-[0_0_12px_rgba(37,99,235,0.1)] transition-all duration-300">
                <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                  Web Development
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0F172A] leading-[1.1] tracking-tight">
                Modern Web Solutions <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#3B82F6]">
                  For Your Business
                </span>
              </h1>

              <p className="text-lg text-[#475569] leading-relaxed max-w-xl">
                Build responsive, scalable, and high-performance web applications using cutting-edge technologies.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                
                {/* Start Your Project Button with Refined Hover Action */}
                <Button 
                  size="lg"
                  className="bg-[#2563EB] hover:bg-[#1D4ED8] hover:scale-[1.05] active:scale-[0.98] text-white font-bold px-8 py-6 rounded-xl shadow-[0_4px_14px_rgba(37,99,235,0.3)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.4)] transition-all duration-300 flex items-center gap-2"
                  onClick={() => onNavigate('contact')}
                >
                  Start Your Project
                  <ArrowRight size={16} strokeWidth={2.5} />
                </Button>

                {/* Join Our Team Button with Refined Hover Action */}
                <Button 
                  size="lg" 
                  variant="outline"
                  className="bg-white text-[#0F172A] border-[#E2E8F0] hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] hover:shadow-[0_6px_20px_rgba(37,99,235,0.3)] hover:scale-[1.05] active:scale-[0.98] transition-all duration-300 font-bold px-8 py-6 rounded-xl"
                  onClick={() => onNavigate('careers')}
                >
                  Join Our Team
                </Button>
              </div>

              {/* Floating Badge list */}
              <div className="flex flex-wrap gap-3 pt-6">
                {['Responsive Design', 'SEO Optimized', 'Cloud Ready', 'Fast Performance'].map((badge, idx) => (
                  <span 
                    key={idx} 
                    className="px-3.5 py-1.5 text-xs font-bold text-[#2563EB] bg-[#DBEAFE]/40 border border-[#DBEAFE] rounded-full hover:border-[#2563EB] hover:shadow-[0_0_10px_rgba(37,99,235,0.1)] transition-all duration-300 cursor-default"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: Floating glassmorphic dashboard container */}
            <div className="lg:col-span-5 relative">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/60 bg-white/70 backdrop-blur-md p-4 group hover:border-[#2563EB]/40 hover:shadow-[0_20px_50px_rgba(37,99,235,0.15)] transition-all duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80" 
                  alt="Web Development Illustration" 
                  className="w-full h-full object-cover rounded-xl group-hover:scale-103 transition-transform duration-500"
                />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CAPABILITY CARDS SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#F8FAFF] relative">
        <div className="container">
          
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2E8F0] hover:border-[#2563EB]/40 hover:shadow-[0_0_10px_rgba(37,99,235,0.1)] transition-all duration-300">
              <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest">Capabilities</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Our Web Development Capabilities
            </h2>
            <p className="text-base text-[#475569] max-w-2xl mx-auto">
              Engineered with clean code configurations, responsive interfaces, and scalable layers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <div 
                key={i}
                className="group bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-sm hover:border-[#2563EB] hover:shadow-[0_15px_30px_rgba(37,99,235,0.08)] transition-all duration-300 flex flex-col h-full"
              >
                {/* Large visual image container */}
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={f.image} 
                    alt={f.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>

                {/* Card Body content */}
                <div className="p-6 relative flex-1 flex flex-col pt-8">
                  {/* Overlapping blue Accent icon */}
                  <div className="absolute -top-6 left-6 w-12 h-12 rounded-xl bg-[#2563EB] shadow-[0_4px_12px_rgba(37,99,235,0.3)] flex items-center justify-center border-2 border-white group-hover:scale-110 transition-all duration-300">
                    {f.icon}
                  </div>

                  <h3 className="text-lg font-bold text-[#0F172A] mb-2 group-hover:text-[#2563EB] transition-colors duration-300">
                    {f.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed flex-1">
                    {f.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          WHAT WE BUILD SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white relative">
        <div className="container">
          
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8FAFF] border border-[#E2E8F0] hover:border-[#2563EB]/40 hover:shadow-[0_0_10px_rgba(37,99,235,0.1)] transition-all duration-300">
              <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest">Applications</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              What We Build
            </h2>
            <p className="text-base text-[#475569] max-w-2xl mx-auto">
              Custom systems designed for business logic and high-audience engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {useCases.map((s, i) => (
              <div 
                key={i}
                onClick={() => handleExternalNavigation(s.link)}
                className="group bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-sm hover:border-[#2563EB] hover:shadow-[0_20px_40px_rgba(37,99,235,0.08)] cursor-pointer transition-all duration-300 flex flex-col h-full"
              >
                {/* Large Preview Image */}
                <div className="h-56 overflow-hidden relative">
                  <img 
                    src={s.image} 
                    alt={s.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors duration-300">
                      {s.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {s.description}
                    </p>
                  </div>

                  {/* Learn More CTA */}
                  <div className="flex items-center gap-1 text-sm font-semibold text-[#2563EB] pt-6 group-hover:gap-2 transition-all duration-300">
                    Custom Delivery
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          TECHNOLOGY STACK — Marquee Train style
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#F8FAFF] relative overflow-hidden">
        <div className="container">
          
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2E8F0] hover:border-[#2563EB]/40 hover:shadow-[0_0_10px_rgba(37,99,235,0.1)] transition-all duration-300">
              <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest">Tech Stack</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Technology Stack
            </h2>
            <p className="text-base text-[#475569] max-w-2xl mx-auto">
              We leverage modern architectures and standard infrastructure frameworks.
            </p>
          </div>

          {/* Marquee Train Track 1 */}
          <div className="train-track mb-6">
            <div className="train-belt">
              {[...technologies, ...technologies].map((p, i) => (
                <div 
                  key={i} 
                  className="train-card bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:shadow-[0_8px_20px_rgba(37,99,235,0.08)] transition-all duration-300"
                >
                  <div className="train-card-icon bg-[#DBEAFE]/40 p-1 flex items-center justify-center shrink-0 rounded-lg">
                    <img src={p.logo} alt={p.name} className="w-5 h-5 object-contain" />
                  </div>
                  <span className="font-bold text-sm text-[#0F172A]">{p.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Marquee Train Track 2 (Reverse direction) */}
          <div className="train-track">
            <div className="train-belt train-belt--reverse">
              {[...technologies.slice().reverse(), ...technologies.slice().reverse()].map((p, i) => (
                <div 
                  key={i} 
                  className="train-card bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:shadow-[0_8px_20px_rgba(37,99,235,0.08)] transition-all duration-300"
                >
                  <div className="train-card-icon bg-[#E0F2FE]/40 p-1 flex items-center justify-center shrink-0 rounded-lg">
                    <img src={p.logo} alt={p.name} className="w-5 h-5 object-contain" />
                  </div>
                  <span className="font-bold text-sm text-[#0F172A]">{p.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          DEVELOPMENT PROCESS SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white relative">
        <div className="container">
          
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8FAFF] border border-[#E2E8F0] hover:border-[#2563EB]/40 hover:shadow-[0_0_10px_rgba(37,99,235,0.1)] transition-all duration-300">
              <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest">Process</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Our Development Process
            </h2>
            <p className="text-base text-[#475569] max-w-2xl mx-auto">
              Agile sprints built for speed, security audits, and continuous staging reviews.
            </p>
          </div>

          {/* Connected timeline cards */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 relative">
            
            {/* Horizontal timeline connector lines for desktop */}
            <div className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-[2px] bg-[#E2E8F0] -z-10" />

            {steps.map((s, i) => (
              <div key={i} className="flex flex-col items-center relative space-y-6">
                
                {/* Number Indicator Button */}
                <div className="w-20 h-20 rounded-full bg-[#2563EB] border-4 border-white shadow-[0_4px_14px_rgba(37,99,235,0.25)] flex items-center justify-center text-white font-black text-xl hover:scale-110 transition-transform duration-300">
                  {s.step}
                </div>

                {/* Workflow Card */}
                <div className="w-full bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm hover:border-[#2563EB] hover:shadow-[0_15px_30px_rgba(37,99,235,0.06)] transition-all duration-300 flex flex-col h-full text-center items-center">
                  <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {s.desc}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          STATISTICS SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-20 bg-[#EFF6FF] relative border-y border-[#E2E8F0]">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((st, i) => (
              <div 
                key={i}
                className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm hover:border-[#2563EB] hover:shadow-[0_12px_24px_rgba(37,99,235,0.06)] hover:scale-[1.03] transition-all duration-300 space-y-2"
              >
                <div className="text-3xl md:text-4xl font-black text-[#2563EB] tracking-tight">
                  {st.value}
                </div>
                <div className="font-bold text-[#0F172A] text-sm">
                  {st.label}
                </div>
                <div className="text-xs text-[#64748B]">
                  {st.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CTA SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white relative">
        <div className="container">
          
          <div className="relative bg-gradient-to-r from-[#DBEAFE] via-[#E0F2FE] to-[#F1F7FF] border border-[#E2E8F0] rounded-3xl p-8 md:p-16 overflow-hidden shadow-lg hover:border-[#2563EB]/40 hover:shadow-[0_20px_50px_rgba(37,99,235,0.1)] transition-all duration-500 flex flex-col lg:flex-row items-center justify-between gap-12">
            
            {/* Visual background SVGs */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
              <svg width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="90%" cy="10%" r="200" stroke="#2563EB" strokeWidth="2" strokeDasharray="10 10" />
                <path d="M-50 200 C100 100 200 300 400 200" stroke="#3B82F6" strokeWidth="3" />
              </svg>
            </div>

            {/* Left Content */}
            <div className="relative z-10 max-w-xl space-y-6 text-center lg:text-left">
              <h2 className="text-3xl md:text-5xl font-black text-[#0F172A] leading-tight tracking-tight">
                Ready to Build Your <br className="hidden md:inline" /> Web Application?
              </h2>
              <p className="text-base text-[#475569] leading-relaxed">
                Launch responsive, scalable, and high-performance web applications designed for business growth.
              </p>
              
              <div className="pt-2 flex justify-center lg:justify-start">
                <Button 
                  size="lg"
                  className="bg-[#2563EB] hover:bg-[#1D4ED8] hover:scale-[1.05] active:scale-[0.98] text-white font-bold px-10 py-7 rounded-xl shadow-[0_4px_14px_rgba(37,99,235,0.3)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.4)] transition-all duration-300 flex items-center gap-2 text-base"
                  onClick={() => onNavigate('contact')}
                >
                  Schedule a Consultation
                  <ArrowRight size={18} strokeWidth={2.5} />
                </Button>
              </div>
            </div>

            {/* Right Side Graphics Placeholder/Artwork (Rocket, Analytics, Dashboard) */}
            <div className="relative w-full max-w-sm aspect-[4/3] shrink-0 hidden lg:block">
              <div className="absolute inset-0 bg-white/50 backdrop-blur-md border border-white rounded-2xl shadow-sm p-6 flex flex-col justify-between">
                
                {/* Growth Analytics Graphics mock */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-[#0F172A]">Project Delivery Index</span>
                    <LineChart className="w-5 h-5 text-[#2563EB]" />
                  </div>
                  
                  {/* Grid Lines & Chart Bar */}
                  <div className="h-24 flex items-end gap-3 pt-4 border-b border-l border-[#E2E8F0] px-2">
                    <div className="w-full bg-[#E2E8F0] h-[30%] rounded-t-sm" />
                    <div className="w-full bg-[#DBEAFE] h-[50%] rounded-t-sm" />
                    <div className="w-full bg-[#3B82F6] h-[75%] rounded-t-sm" />
                    <div className="w-full bg-[#2563EB] h-[95%] rounded-t-sm animate-pulse" />
                  </div>
                </div>

                {/* Dashboard mock item */}
                <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-[#E2E8F0] shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-[#DBEAFE] flex items-center justify-center text-[#2563EB] font-bold">
                    🚀
                  </div>
                  <div>
                    <div className="text-xs font-black text-[#0F172A]">Rocket Deployment</div>
                    <div className="text-[10px] text-[#64748B]">Automated release: Active</div>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
