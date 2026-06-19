import { Button } from '@/components/ui/button';
import { useState } from 'react';
import {
  ArrowLeft, ArrowRight, CheckCircle2, Shield, Cpu, Zap, Lock,
  Monitor, Smartphone, Activity, Terminal, Cloud, Database,
  Globe, CpuIcon, Layers, Network, Code2, LineChart, Binary, Check
} from 'lucide-react';

/* ═══════════════════════════════════════════════════════════
   DESIGN TOKENS — Enterprise Blue Edition
   ═══════════════════════════════════════════════════════════ */
const T = {
  bg:        '#FFFFFF',
  sectionBg: '#F8FAFF',
  altBg:     '#F1F7FF',
  primary:   '#2563EB', // Enterprise Blue
  skyBlue:   '#3B82F6',
  lightBlue: '#DBEAFE',
  softCyan: '#E0F2FE',
  heading:   '#0F172A',
  body:      '#475569',
  muted:     '#64748B',
  border:    '#E2E8F0',
} as const;

interface ServiceSoftwareProps {
  onNavigate: (section: string) => void;
}

export default function ServiceSoftware({ onNavigate }: ServiceSoftwareProps) {
  /* ── Data ──────────────────────────────────────────────── */
  const features = [
    {
      title: 'Custom Development',
      description: 'Tailored software solutions built from scratch for your specific business requirements.',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
      icon: <Code2 className="w-5 h-5 text-white" />
    },
    {
      title: 'Fast Delivery',
      description: 'Agile development methodology for rapid iteration, continuous deployment, and quick turnarounds.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
      icon: <Zap className="w-5 h-5 text-white" />
    },
    {
      title: 'Scalable Solutions',
      description: 'Cloud-ready software architecture designed to handle growth and high concurrent user demands.',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
      icon: <Layers className="w-5 h-5 text-white" />
    },
    {
      title: 'Enterprise Security',
      description: 'Industry-standard security practices, end-to-end data encryption, and compliance-first safety.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80',
      icon: <Lock className="w-5 h-5 text-white" />
    },
  ];

  const services = [
    {
      title: 'Enterprise Applications',
      description: 'Large-scale systems optimized for complex corporate processes, workflow management, and data integration.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      icon: <Layers className="w-5 h-5 text-white" />,
      link: 'service-web'
    },
    {
      title: 'Desktop Applications',
      description: 'High-performance desktop software utilizing rich user interfaces, hardware access, and offline capability.',
      image: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=800&q=80',
      icon: <Monitor className="w-5 h-5 text-white" />,
      link: 'service-ai'
    },
    {
      title: 'Mobile Applications',
      description: 'Feature-rich native and cross-platform mobile apps targeting seamless iOS and Android user experiences.',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
      icon: <Smartphone className="w-5 h-5 text-white" />,
      link: 'service-outsource'
    },
  ];

  const platforms = [
    { name: 'Desktop', icon: <Monitor className="w-4 h-4 text-[#2563EB]" /> },
    { name: 'Mobile', icon: <Smartphone className="w-4 h-4 text-[#2563EB]" /> },
    { name: 'Hybrid', icon: <Network className="w-4 h-4 text-[#2563EB]" /> },
    { name: 'Windows', icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg" alt="Windows" className="w-4 h-4" /> },
    { name: 'macOS', icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg" alt="macOS" className="w-4 h-4" /> },
    { name: 'Linux', icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" alt="Linux" className="w-4 h-4" /> },
    { name: 'Embedded Systems', icon: <Cpu className="w-4 h-4 text-[#2563EB]" /> },
    { name: 'Cloud', icon: <Cloud className="w-4 h-4 text-[#2563EB]" /> },
    { name: 'Web', icon: <Globe className="w-4 h-4 text-[#2563EB]" /> },
    { name: 'Android', icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg" alt="Android" className="w-4 h-4" /> },
    { name: 'iOS', icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg" alt="iOS" className="w-4 h-4" /> },
    { name: 'Libraries', icon: <Binary className="w-4 h-4 text-[#2563EB]" /> },
  ];

  const qaSteps = [
    {
      step: '01',
      title: 'Unit Testing',
      desc: 'Robust test coverage isolated for individual functions and UI components.',
      image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=600&q=80' // Relevant high-quality unit testing/coding image
    },
    {
      step: '02',
      title: 'Integration Testing',
      desc: 'Validating correct coordination between microservices, modules, and database structures.',
      image: 'https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?auto=format&fit=crop&w=600&q=80'
    },
    {
      step: '03',
      title: 'Performance Testing',
      desc: 'Optimizing load times, memory consumption, and network payloads under heavy simulated traffic.',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80'
    },
  ];

  const stats = [
    { value: '500+', label: 'Projects Delivered', desc: 'Enterprise & startup systems' },
    { value: '99.99%', label: 'Uptime Achieved', desc: 'Highly reliable infrastructure' },
    { value: '50+', label: 'Enterprise Clients', desc: 'Trusted by global companies' },
    { value: '15+', label: 'Years Experience', desc: 'Industry-leading experts' }
  ];

  const handleExternalNavigation = (target: string) => {
    if (target.startsWith('http')) {
      window.open(target, '_blank', 'noopener,noreferrer');
    } else {
      onNavigate(target);
    }
  };

  return (
    <div className="min-h-screen bg-white" style={{ color: T.body }}>

      {/* ══════════════════════════════════════════════════════
          HERO SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="relative pt-32 pb-24 md:py-36 overflow-hidden" style={{ background: 'linear-gradient(145deg,#EEF4FF 0%,#F3F8FF 50%,#FAFCFF 100%)' }}>

        {/* Dotted background grid */}
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="swdots" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="1" fill="#2563EB" fillOpacity="0.18" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#swdots)" />
          </svg>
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
            <div className="lg:col-span-6 space-y-6">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E2E8F0] shadow-sm hover:border-[#2563EB]/40 hover:shadow-[0_0_12px_rgba(37,99,235,0.1)] transition-all duration-300">
                <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                  Software Development
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0F172A] leading-[1.1] tracking-tight">
                Custom Software <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#3B82F6]">
                  That Powers
                </span> <br />
                Your Business
              </h1>

              <p className="text-lg text-[#475569] leading-relaxed max-w-xl">
                Design and develop enterprise-grade software solutions that streamline operations, automate workflows, and accelerate business growth.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                
                {/* Start Your Project Button */}
                <Button 
                  size="lg"
                  className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold px-8 py-6 rounded-xl shadow-[0_4px_14px_rgba(37,99,235,0.3)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.4)] hover:scale-[1.04] active:scale-[0.97] transition-all duration-300 flex items-center gap-2"
                  onClick={() => onNavigate('contact')}
                >
                  Start Your Project
                  <ArrowRight size={16} strokeWidth={2.5} />
                </Button>

                {/* Join Our Team Button with Refined Hover State: Transforms to Filled Blue */}
                <Button 
                  size="lg" 
                  variant="outline"
                  className="bg-white text-[#0F172A] border-[#E2E8F0] hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] hover:shadow-[0_6px_20px_rgba(37,99,235,0.3)] hover:scale-[1.05] active:scale-[0.98] transition-all duration-300 font-bold px-8 py-6 rounded-xl"
                  onClick={() => onNavigate('careers')}
                >
                  Join Our Team
                </Button>
              </div>
            </div>

            {/* Right Column: Real developer image + 4 floating feature cards */}
            <div className="lg:col-span-6 relative" style={{ minHeight: 420 }}>

              {/* Real-world software dev team image */}
              <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(37,99,235,0.12)] border border-[#E2E8F0]">
                <img
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80"
                  alt="Software engineers collaborating on enterprise development"
                  className="w-full h-[420px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#1D4ED8]/40 via-[#2563EB]/15 to-transparent" />
              </div>

              {/* Floating card – top left */}
              <div className="absolute -top-4 -left-4 z-20 bg-white/95 backdrop-blur-md border border-[#E2E8F0] rounded-2xl shadow-xl
                              flex items-start gap-3 px-4 py-3 w-[175px]
                              hover:border-[#2563EB]/60 hover:shadow-[0_8px_28px_rgba(37,99,235,0.15)]
                              hover:scale-[1.03] transition-all duration-300 animate-float">
                <div className="w-8 h-8 rounded-lg bg-[#DBEAFE] flex items-center justify-center shrink-0">
                  <Code2 size={16} className="text-[#2563EB]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">Clean Code</div>
                  <div className="text-[10px] text-[#64748B] mt-0.5">SOLID principles applied</div>
                </div>
              </div>

              {/* Floating card – top right */}
              <div className="absolute -top-4 -right-4 z-20 bg-white/95 backdrop-blur-md border border-[#E2E8F0] rounded-2xl shadow-xl
                              flex items-start gap-3 px-4 py-3 w-[175px]
                              hover:border-[#2563EB]/60 hover:shadow-[0_8px_28px_rgba(37,99,235,0.15)]
                              hover:scale-[1.03] transition-all duration-300 animate-float"
                   style={{ animationDelay: '0.8s' }}>
                <div className="w-8 h-8 rounded-lg bg-[#DBEAFE] flex items-center justify-center shrink-0">
                  <Zap size={16} className="text-[#2563EB]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">Agile Delivery</div>
                  <div className="text-[10px] text-[#64748B] mt-0.5">Sprint-based releases</div>
                </div>
              </div>

              {/* Floating card – bottom left */}
              <div className="absolute -bottom-4 -left-4 z-20 bg-white/95 backdrop-blur-md border border-[#E2E8F0] rounded-2xl shadow-xl
                              flex items-start gap-3 px-4 py-3 w-[175px]
                              hover:border-[#2563EB]/60 hover:shadow-[0_8px_28px_rgba(37,99,235,0.15)]
                              hover:scale-[1.03] transition-all duration-300 animate-float"
                   style={{ animationDelay: '1.4s' }}>
                <div className="w-8 h-8 rounded-lg bg-[#DBEAFE] flex items-center justify-center shrink-0">
                  <Shield size={16} className="text-[#2563EB]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">Enterprise Security</div>
                  <div className="text-[10px] text-[#64748B] mt-0.5">End-to-end encryption</div>
                </div>
              </div>

              {/* Floating card – bottom right */}
              <div className="absolute -bottom-4 -right-4 z-20 bg-white/95 backdrop-blur-md border border-[#E2E8F0] rounded-2xl shadow-xl
                              flex items-start gap-3 px-4 py-3 w-[175px]
                              hover:border-[#2563EB]/60 hover:shadow-[0_8px_28px_rgba(37,99,235,0.15)]
                              hover:scale-[1.03] transition-all duration-300 animate-float"
                   style={{ animationDelay: '0.4s' }}>
                <div className="w-8 h-8 rounded-lg bg-[#DBEAFE] flex items-center justify-center shrink-0">
                  <Cloud size={16} className="text-[#2563EB]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">Cloud Ready</div>
                  <div className="text-[10px] text-[#64748B] mt-0.5">Scalable infrastructure</div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          DEVELOPMENT APPROACH SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#F8FAFF] relative">
        <div className="container">
          
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2E8F0] hover:border-[#2563EB]/40 hover:shadow-[0_0_10px_rgba(37,99,235,0.1)] transition-all duration-300">
              <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest">Our Approach</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Our Development Approach
            </h2>
            <p className="text-base text-[#475569] max-w-2xl mx-auto">
              Clean code, flexible architecture, and security-first engineering.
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
          SOFTWARE SOLUTIONS SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white relative">
        <div className="container">
          
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8FAFF] border border-[#E2E8F0] hover:border-[#2563EB]/40 hover:shadow-[0_0_10px_rgba(37,99,235,0.1)] transition-all duration-300">
              <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest">Solutions</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Software Solutions We Deliver
            </h2>
            <p className="text-base text-[#475569] max-w-2xl mx-auto">
              Custom applications optimized for performance across every environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((s, i) => (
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
                    Learn More
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          PLATFORMS WE SUPPORT — Marquee Train style
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#F8FAFF] relative overflow-hidden">
        <div className="container">
          
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2E8F0] hover:border-[#2563EB]/40 hover:shadow-[0_0_10px_rgba(37,99,235,0.1)] transition-all duration-300">
              <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest">Cross-Platform</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Platforms We Support
            </h2>
            <p className="text-base text-[#475569] max-w-2xl mx-auto">
              We engineer custom products that perform seamlessly across all modern ecosystem layers.
            </p>
          </div>

          {/* Marquee Train Track 1 */}
          <div className="train-track mb-6">
            <div className="train-belt">
              {[...platforms, ...platforms].map((p, i) => (
                <div 
                  key={i} 
                  className="train-card bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:shadow-[0_8px_20px_rgba(37,99,235,0.08)] transition-all duration-300"
                >
                  <div className="train-card-icon bg-[#DBEAFE]/40 p-1 flex items-center justify-center shrink-0 rounded-lg">
                    {p.icon}
                  </div>
                  <span className="font-bold text-sm text-[#0F172A]">{p.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Marquee Train Track 2 (Reverse direction) */}
          <div className="train-track">
            <div className="train-belt train-belt--reverse">
              {[...platforms.slice().reverse(), ...platforms.slice().reverse()].map((p, i) => (
                <div 
                  key={i} 
                  className="train-card bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:shadow-[0_8px_20px_rgba(37,99,235,0.08)] transition-all duration-300"
                >
                  <div className="train-card-icon bg-[#E0F2FE]/40 p-1 flex items-center justify-center shrink-0 rounded-lg">
                    {p.icon}
                  </div>
                  <span className="font-bold text-sm text-[#0F172A]">{p.name}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          QUALITY ASSURANCE & TESTING SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white relative">
        <div className="container">
          
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8FAFF] border border-[#E2E8F0] hover:border-[#2563EB]/40 hover:shadow-[0_0_10px_rgba(37,99,235,0.1)] transition-all duration-300">
              <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest">Quality First</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              Quality Assurance & Testing
            </h2>
            <p className="text-base text-[#475569] max-w-2xl mx-auto">
              Rigorous testing at every stage ensures bug-free, production-ready builds.
            </p>
          </div>

          {/* Testing Workflow Cards with numbered connectors */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
            
            {/* Horizontal timeline connector lines for desktop */}
            <div className="hidden lg:block absolute top-10 left-[15%] right-[15%] h-[2px] bg-[#E2E8F0] -z-10" />

            {qaSteps.map((s, i) => (
              <div key={i} className="flex flex-col items-center relative space-y-6">
                
                {/* Number Indicator Button */}
                <div className="w-20 h-20 rounded-full bg-[#2563EB] border-4 border-white shadow-[0_4px_14px_rgba(37,99,235,0.25)] flex items-center justify-center text-white font-black text-xl hover:scale-110 transition-transform duration-300">
                  {s.step}
                </div>

                {/* Workflow Card */}
                <div className="w-full bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-sm hover:border-[#2563EB] hover:shadow-[0_15px_30px_rgba(37,99,235,0.06)] transition-all duration-300 flex flex-col h-full">
                  <div className="h-44 overflow-hidden relative">
                    <img 
                      src={s.image} 
                      alt={s.title} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between text-center items-center">
                    <h3 className="text-lg font-bold text-[#0F172A] mb-2 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />
                      {s.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          STATISTICS SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-20 bg-[#F1F7FF] relative border-y border-[#E2E8F0]">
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
                Transform Your <br className="hidden md:inline" /> Ideas Into Software
              </h2>
              <p className="text-base text-[#475569] leading-relaxed">
                Let's discuss your software requirements and build a solution that delivers value and drives growth.
              </p>
              
              <div className="pt-2 flex justify-center lg:justify-start">
                <Button 
                  size="lg"
                  className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold px-10 py-7 rounded-xl shadow-[0_4px_14px_rgba(37,99,235,0.3)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.4)] transition-all duration-300 flex items-center gap-2 text-base"
                  onClick={() => onNavigate('contact')}
                >
                  Get Started Today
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
