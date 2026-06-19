import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft, ArrowRight, Users, Shield, Globe, DollarSign,
  Clock, Headphones, Server, Settings, Zap, TrendingUp,
  Briefcase, BarChart2, Lock, CloudLightning, RefreshCw,
  LineChart, Activity
} from 'lucide-react';

interface ServiceOutsourceProps {
  onNavigate: (section: string) => void;
}

/* ── Small floating card used in Hero ───────────────────── */
function HeroCard({
  icon, label, sub, style,
}: {
  icon: React.ReactNode;
  label: string;
  sub: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className="absolute z-20 bg-white/95 backdrop-blur-md border border-[#E2E8F0] rounded-2xl shadow-xl
                 flex items-start gap-3 px-4 py-3 w-[170px]
                 hover:border-[#2563EB]/50 hover:shadow-[0_8px_25px_rgba(37,99,235,0.14)]
                 transition-all duration-300 animate-float"
      style={style}
    >
      <div className="w-8 h-8 rounded-lg bg-[#DBEAFE] flex items-center justify-center shrink-0 mt-0.5">
        {icon}
      </div>
      <div>
        <div className="text-xs font-bold text-[#0F172A] leading-tight">{label}</div>
        <div className="text-[10px] text-[#64748B] leading-tight mt-0.5">{sub}</div>
      </div>
    </div>
  );
}

/* ── Microsoft SVG Logo ─────────────────────────────────── */
function MicrosoftLogo() {
  return (
    <svg width="20" height="20" viewBox="0 0 21 21">
      <rect x="0"  y="0"  width="10" height="10" fill="#F25022"/>
      <rect x="11" y="0"  width="10" height="10" fill="#7FBA00"/>
      <rect x="0"  y="11" width="10" height="10" fill="#00A4EF"/>
      <rect x="11" y="11" width="10" height="10" fill="#FFB900"/>
    </svg>
  );
}

export default function ServiceOutsource({ onNavigate }: ServiceOutsourceProps) {

  /* ── Data ───────────────────────────────────────────── */
  const whyUs = [
    {
      title: 'Dedicated Teams',
      description: 'Experienced developers working exclusively on your projects under Agile workflow pipelines.',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80',
      icon: <Users className="w-5 h-5 text-white" />,
    },
    {
      title: 'Full Stack Development',
      description: 'End-to-end engineering from frontend UI rendering layers to backend APIs and hosting pipelines.',
      image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80',
      icon: <Zap className="w-5 h-5 text-white" />,
    },
    {
      title: 'Cost Effective',
      description: 'Achieve budget optimization and save 40-60% compared to local in-house team structures.',
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80',
      icon: <TrendingUp className="w-5 h-5 text-white" />,
    },
    {
      title: 'Quality Assurance',
      description: 'Rigorous manual and automated test suites ensuring stable, reliable, and bug-free builds.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80',
      icon: <Shield className="w-5 h-5 text-white" />,
    },
  ];

  const services = [
    { name: 'Quality Assurance',    icon: <Shield        className="w-6 h-6 text-[#2563EB]" /> },
    { name: 'Cloud Services',       icon: <CloudLightning className="w-6 h-6 text-[#2563EB]" /> },
    { name: 'Technical Support',    icon: <Headphones    className="w-6 h-6 text-[#2563EB]" /> },
    { name: 'Maintenance Services', icon: <Settings      className="w-6 h-6 text-[#2563EB]" /> },
    { name: 'IT Consulting',        icon: <Briefcase     className="w-6 h-6 text-[#2563EB]" /> },
    { name: 'Dedicated Teams',      icon: <Users         className="w-6 h-6 text-[#2563EB]" /> },
  ];

  const benefits = [
    {
      title: 'Cost Savings',
      description: 'Significant reduction in development costs without compromising software product quality.',
      image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80',
      icon: <DollarSign className="w-5 h-5 text-[#2563EB]" />,
    },
    {
      title: 'Faster Time to Market',
      description: 'Accelerate project delivery schedules utilizing pre-vetted global developer talent.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
      icon: <Clock className="w-5 h-5 text-[#2563EB]" />,
    },
    {
      title: 'Access to Talent',
      description: 'Connect with a global pool of skilled software engineers, analysts, and project managers.',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80',
      icon: <Globe className="w-5 h-5 text-[#2563EB]" />,
    },
    {
      title: '24/7 Support',
      description: 'Round-the-clock developer support across multiple regional time zones.',
      image: 'https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=600&q=80',
      icon: <Headphones className="w-5 h-5 text-[#2563EB]" />,
    },
  ];

  const partners = [
    { name: 'Microsoft Services', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg' },
    { name: 'Stripe',             logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
    { name: 'Accenture',          logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
    { name: 'Deloitte',           logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'IBM Consulting',     logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    { name: 'TCS',                logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
    { name: 'Infosys',            logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
    { name: 'Wipro',              logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  ];

  const stats = [
    { value: '500+',   label: 'Projects Delivered',    desc: 'Enterprise implementations' },
    { value: '98%',    label: 'Client Retention',       desc: 'Long-term partnerships' },
    { value: '120+',   label: 'Engineers',              desc: 'Global certified talent' },
    { value: '99.99%', label: 'Service Availability',   desc: 'Resilient infrastructure' },
  ];

  const engagementModels = [
    {
      title: 'Dedicated Team',
      desc: 'Full-time team dedicated exclusively to your project, aligned with your agile sprints.',
      pricing: 'Custom Model',
      icon: <Users className="w-8 h-8 text-[#2563EB]" />,
    },
    {
      title: 'Project-Based',
      desc: 'Fixed scope, timeline, and budget allocations for specific predefined milestones.',
      pricing: 'Fixed Model',
      icon: <Briefcase className="w-8 h-8 text-[#2563EB]" />,
    },
    {
      title: 'Staff Augmentation',
      desc: 'Add pre-vetted, skilled developers to your existing in-house structure as needed.',
      pricing: 'Hourly Model',
      icon: <RefreshCw className="w-8 h-8 text-[#2563EB]" />,
    },
  ];

  /* ── Render ─────────────────────────────────────────── */
  return (
    <div className="min-h-screen bg-white text-[#475569]">

      {/* ════════════════════════════════════════════════════
          HERO SECTION
          ════════════════════════════════════════════════════ */}
      <section
        className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: 'linear-gradient(145deg, #EEF4FF 0%, #F0F7FF 45%, #FAFCFF 100%)' }}
      >

        {/* Dotted world-map grid background */}
        <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.45 }}>
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="wdots" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="1" fill="#2563EB" fillOpacity="0.18" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#wdots)" />
          </svg>
        </div>

        <div className="container relative z-10">

          {/* Back button */}
          <button
            onClick={() => onNavigate('services')}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] mb-10
                       hover:text-[#1D4ED8] transition-colors duration-300"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" strokeWidth={2} />
            Back to Services
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">

            {/* ── Left Column ── */}
            <div className="lg:col-span-5 space-y-7">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E2E8F0] shadow-sm
                              hover:border-[#2563EB]/40 hover:shadow-[0_0_12px_rgba(37,99,235,0.12)] transition-all duration-300">
                <Users size={13} className="text-[#2563EB]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">IT Outsourcing</span>
              </div>

              {/* Headline */}
              <h1 className="text-5xl md:text-[3.4rem] font-black text-[#0F172A] leading-[1.05] tracking-tight">
                Reliable IT<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#3B82F6]">
                  Outsourcing
                </span>
                <br />
                Solutions
              </h1>

              {/* Description */}
              <p className="text-base text-[#475569] leading-relaxed max-w-lg">
                Scale your development capacity with dedicated teams, staff augmentation, and enterprise-grade
                engineering services <span className="font-bold text-[#0F172A]">delivered globally.</span>
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-1">
                <Button
                  size="lg"
                  className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold px-7 py-6 rounded-xl
                             shadow-[0_4px_14px_rgba(37,99,235,0.30)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.40)]
                             hover:scale-[1.04] active:scale-[0.97] transition-all duration-300 flex items-center gap-2"
                  onClick={() => onNavigate('contact')}
                >
                  Discuss Your Needs
                  <ArrowRight size={16} strokeWidth={2.5} />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white text-[#0F172A] border-[#CBD5E1] font-bold px-7 py-6 rounded-xl
                             hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB]
                             hover:shadow-[0_6px_20px_rgba(37,99,235,0.25)] hover:scale-[1.04]
                             active:scale-[0.97] transition-all duration-300"
                  onClick={() => onNavigate('careers')}
                >
                  Join Our Team
                </Button>
              </div>
            </div>

            {/* ── Right Column — Globe illustration + floating cards ── */}
            <div className="lg:col-span-7 relative" style={{ minHeight: 480 }}>

              {/* Globe + Team illustration (generated image) */}
              <div className="relative mx-auto" style={{ maxWidth: 560 }}>
                <img
                  src="/outsource_hero.png"
                  alt="Global IT Outsourcing – Professional team with enterprise globe"
                  className="w-full h-auto object-contain select-none"
                  style={{ filter: 'drop-shadow(0 20px 40px rgba(37,99,235,0.12))' }}
                />

                {/* ── 6 Floating Feature Cards ── */}
                {/* 1. Dedicated Teams — upper-left */}
                <HeroCard
                  icon={<Users size={16} className="text-[#2563EB]" />}
                  label="Dedicated Teams"
                  sub="Build. Collaborate. Succeed."
                  style={{ top: '8%', left: '-6%', animationDelay: '0s' }}
                />

                {/* 2. Agile Delivery — upper-right */}
                <HeroCard
                  icon={<Activity size={16} className="text-[#2563EB]" />}
                  label="Agile Delivery"
                  sub="Flexible. Adaptive. Results-driven."
                  style={{ top: '5%', right: '-6%', animationDelay: '0.8s' }}
                />

                {/* 3. Scalable Solutions — left-center */}
                <HeroCard
                  icon={<BarChart2 size={16} className="text-[#2563EB]" />}
                  label="Scalable Solutions"
                  sub="Scale your teams and projects with ease."
                  style={{ top: '38%', left: '-6%', animationDelay: '1.4s' }}
                />

                {/* 4. Cost Effective — right-center */}
                <HeroCard
                  icon={<DollarSign size={16} className="text-[#2563EB]" />}
                  label="Cost Effective"
                  sub="Optimize costs without compromising on quality."
                  style={{ top: '28%', right: '-6%', animationDelay: '0.4s' }}
                />

                {/* 5. Global Talent — bottom-left */}
                <HeroCard
                  icon={<Globe size={16} className="text-[#2563EB]" />}
                  label="Global Talent"
                  sub="Access top talent from around the world."
                  style={{ bottom: '14%', left: '-6%', animationDelay: '1.8s' }}
                />

                {/* 6. Secure Operations — bottom-right */}
                <HeroCard
                  icon={<Lock size={16} className="text-[#2563EB]" />}
                  label="Secure Operations"
                  sub="Your data, our priority. Always secure."
                  style={{ bottom: '8%', right: '-6%', animationDelay: '1.1s' }}
                />
              </div>
            </div>
          </div>

          {/* ── Trust Metrics Strip ── */}
          <div className="mt-14 pt-10 border-t border-[#E2E8F0] grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: <Headphones className="w-5 h-5 text-[#2563EB]" />, label: '24/7 Support',       sub: 'Always Available' },
              { icon: <Users      className="w-5 h-5 text-[#2563EB]" />, label: '120+ Experts',       sub: 'Skilled Professionals' },
              { icon: <Globe      className="w-5 h-5 text-[#2563EB]" />, label: '6 Global Regions',   sub: 'Worldwide Presence' },
              { icon: <Lock       className="w-5 h-5 text-[#2563EB]" />, label: 'Enterprise Compliance', sub: 'Secure & Compliant' },
            ].map((m, i) => (
              <div
                key={i}
                className="flex items-center gap-3 group hover:scale-[1.03] transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-[#DBEAFE] flex items-center justify-center shrink-0
                                group-hover:bg-[#2563EB] transition-colors duration-300">
                  <span className="group-hover:[&>*]:text-white transition-colors duration-300">{m.icon}</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors duration-300">{m.label}</div>
                  <div className="text-xs text-[#64748B]">{m.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          PARTNER LOGOS — TRUSTED BY LEADING COMPANIES
          ════════════════════════════════════════════════════ */}
      <section className="py-12 bg-white border-b border-[#E2E8F0]">
        <div className="container">
          <p className="text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[#64748B] mb-10">
            Trusted by&nbsp;
            <span className="text-[#0F172A]">Leading Companies</span>
            &nbsp;Worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">

            {/* Microsoft */}
            <div className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity duration-300 hover:scale-105 transition-transform cursor-default">
              <MicrosoftLogo />
              <span className="text-base font-semibold text-[#1a1a1a] tracking-tight">Microsoft</span>
            </div>

            {/* Stripe */}
            <div className="opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-105 cursor-default">
              <span className="text-xl font-black tracking-tight" style={{ color: '#635BFF', fontFamily: 'Georgia,serif' }}>stripe</span>
            </div>

            {/* Accenture */}
            <div className="opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-105 cursor-default">
              <span className="text-base font-bold text-[#A100FF] tracking-tight lowercase">accenture</span>
            </div>

            {/* Deloitte */}
            <div className="opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-105 cursor-default">
              <span className="text-xl font-black text-[#1a1a1a] tracking-tight">Deloitte.</span>
            </div>

            {/* IBM */}
            <div className="opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-105 cursor-default">
              <span className="text-2xl font-black text-[#0F62FE] tracking-widest" style={{ letterSpacing: 4 }}>IBM</span>
            </div>

            {/* TCS */}
            <div className="opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-105 cursor-default flex flex-col items-start leading-none">
              <span className="text-xl font-black text-[#0039A6] tracking-wide lowercase">tcs</span>
              <span className="text-[8px] font-semibold text-[#0039A6] tracking-[0.08em] uppercase">Tata Consultancy Services</span>
            </div>

            {/* Infosys */}
            <div className="opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-105 cursor-default">
              <span className="text-xl font-black text-[#007CC3] tracking-tight">Infosys</span>
            </div>

            {/* Wipro */}
            <div className="opacity-70 hover:opacity-100 transition-all duration-300 hover:scale-105 cursor-default flex items-center gap-1.5">
              {/* Wipro flower icon */}
              <svg width="22" height="22" viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="5" fill="#4D90FE"/>
                <ellipse cx="20" cy="9"  rx="4" ry="7" fill="#4D90FE" transform="rotate(0   20 20)"/>
                <ellipse cx="20" cy="9"  rx="4" ry="7" fill="#4D90FE" transform="rotate(45  20 20)"/>
                <ellipse cx="20" cy="9"  rx="4" ry="7" fill="#4D90FE" transform="rotate(90  20 20)"/>
                <ellipse cx="20" cy="9"  rx="4" ry="7" fill="#4D90FE" transform="rotate(135 20 20)"/>
                <ellipse cx="20" cy="9"  rx="4" ry="7" fill="#4D90FE" transform="rotate(180 20 20)"/>
                <ellipse cx="20" cy="9"  rx="4" ry="7" fill="#4D90FE" transform="rotate(225 20 20)"/>
                <ellipse cx="20" cy="9"  rx="4" ry="7" fill="#4D90FE" transform="rotate(270 20 20)"/>
                <ellipse cx="20" cy="9"  rx="4" ry="7" fill="#4D90FE" transform="rotate(315 20 20)"/>
              </svg>
              <span className="text-xl font-black text-[#1A73E8] tracking-tight lowercase">wipro</span>
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          WHY CHOOSE US
          ════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#F8FAFF]">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2E8F0]
                            hover:border-[#2563EB]/40 hover:shadow-[0_0_10px_rgba(37,99,235,0.1)] transition-all duration-300">
              <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest">Why Us</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] tracking-tight">Why Choose Us</h2>
            <p className="text-base text-[#475569] max-w-2xl mx-auto">
              Accelerate development roadmaps and reduce overheads with our certified delivery infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyUs.map((f, i) => (
              <div
                key={i}
                className="group bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-sm
                           hover:border-[#2563EB] hover:shadow-[0_15px_35px_rgba(37,99,235,0.08)]
                           hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="h-44 overflow-hidden relative">
                  <img src={f.image} alt={f.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>
                <div className="p-5 relative flex-1 flex flex-col pt-8">
                  <div className="absolute -top-6 left-5 w-11 h-11 rounded-xl bg-[#2563EB] shadow-[0_4px_12px_rgba(37,99,235,0.3)]
                                  flex items-center justify-center border-2 border-white group-hover:scale-110 transition-all duration-300">
                    {f.icon}
                  </div>
                  <h3 className="text-base font-bold text-[#0F172A] mb-1 group-hover:text-[#2563EB] transition-colors duration-300">{f.title}</h3>
                  <p className="text-xs text-[#475569] leading-relaxed flex-1">{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          SERVICES WE OFFER
          ════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8FAFF] border border-[#E2E8F0]
                            hover:border-[#2563EB]/40 hover:shadow-[0_0_10px_rgba(37,99,235,0.1)] transition-all duration-300">
              <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest">Services</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] tracking-tight">Services We Offer</h2>
            <p className="text-base text-[#475569] max-w-2xl mx-auto">
              Modern outsourcing capabilities mapped to your business engineering criteria.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {services.map((s, i) => (
              <div
                key={i}
                className="group flex flex-col items-center justify-center text-center p-5 bg-white border border-[#E2E8F0]
                           rounded-2xl shadow-sm hover:border-[#2563EB] hover:shadow-[0_10px_20px_rgba(37,99,235,0.08)]
                           hover:scale-[1.05] transition-all duration-300 cursor-default space-y-3"
              >
                <div className="w-12 h-12 rounded-xl bg-[#DBEAFE]/50 flex items-center justify-center
                                group-hover:bg-[#2563EB] transition-colors duration-300">
                  <span className="group-hover:[&>*]:text-white transition-colors duration-300">{s.icon}</span>
                </div>
                <span className="text-xs font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors duration-300">{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          KEY BENEFITS
          ════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#F8FAFF]">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2E8F0]
                            hover:border-[#2563EB]/40 hover:shadow-[0_0_10px_rgba(37,99,235,0.1)] transition-all duration-300">
              <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest">Benefits</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] tracking-tight">Key Benefits</h2>
            <p className="text-base text-[#475569] max-w-2xl mx-auto">
              Accelerate release schedules and access global technical intelligence.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {benefits.map((b, i) => (
              <div
                key={i}
                className="group flex flex-col sm:flex-row overflow-hidden bg-white border border-[#E2E8F0]
                           rounded-2xl shadow-sm hover:border-[#2563EB] hover:shadow-[0_15px_30px_rgba(37,99,235,0.08)]
                           hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="w-full sm:w-48 h-44 sm:h-auto shrink-0 overflow-hidden">
                  <img src={b.image} alt={b.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex flex-col justify-center space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[#DBEAFE] flex items-center justify-center">{b.icon}</div>
                    <h3 className="font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors duration-300">{b.title}</h3>
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed">{b.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          PARTNER MARQUEE TRAIN (Double track)
          ════════════════════════════════════════════════════ */}
      <section className="py-14 bg-white border-y border-[#E2E8F0] overflow-hidden">
        <div className="train-track mb-4">
          <div className="train-belt">
            {[...partners, ...partners].map((p, i) => (
              <div key={i} className="train-card bg-white border border-[#E2E8F0] hover:border-[#2563EB]
                                     hover:shadow-[0_6px_18px_rgba(37,99,235,0.08)] transition-all duration-300 rounded-2xl">
                <div className="train-card-icon bg-[#DBEAFE]/40 flex items-center justify-center rounded-lg">
                  <img src={p.logo} alt={p.name} className="w-5 h-5 object-contain" />
                </div>
                <span className="font-bold text-sm text-[#0F172A]">{p.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="train-track">
          <div className="train-belt train-belt--reverse">
            {[...partners.slice().reverse(), ...partners.slice().reverse()].map((p, i) => (
              <div key={i} className="train-card bg-white border border-[#E2E8F0] hover:border-[#2563EB]
                                     hover:shadow-[0_6px_18px_rgba(37,99,235,0.08)] transition-all duration-300 rounded-2xl">
                <div className="train-card-icon bg-[#E0F2FE]/40 flex items-center justify-center rounded-lg">
                  <img src={p.logo} alt={p.name} className="w-5 h-5 object-contain" />
                </div>
                <span className="font-bold text-sm text-[#0F172A]">{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          FLEXIBLE ENGAGEMENT MODELS
          ════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#F8FAFF]">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2E8F0]
                            hover:border-[#2563EB]/40 hover:shadow-[0_0_10px_rgba(37,99,235,0.1)] transition-all duration-300">
              <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest">Models</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] tracking-tight">Flexible Engagement Models</h2>
            <p className="text-base text-[#475569] max-w-2xl mx-auto">
              Pick the model that fits your scope, sprint agility, and timeline budgets.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {engagementModels.map((m, i) => (
              <div
                key={i}
                className="group bg-white border border-[#E2E8F0] rounded-2xl p-8 shadow-sm
                           hover:border-[#2563EB] hover:shadow-[0_20px_40px_rgba(37,99,235,0.08)]
                           hover:scale-[1.02] transition-all duration-300 cursor-pointer text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#DBEAFE] flex items-center justify-center mb-6
                                group-hover:bg-[#2563EB] transition-colors duration-300">
                  <span className="group-hover:[&>*]:text-white transition-colors duration-300">{m.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-3 group-hover:text-[#2563EB] transition-colors duration-300">{m.title}</h3>
                <p className="text-sm text-[#475569] leading-relaxed mb-8 flex-1">{m.desc}</p>
                <div className="w-full pt-5 border-t border-[#E2E8F0]">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#2563EB] mb-1">Pricing Structure</div>
                  <div className="text-lg font-extrabold text-[#0F172A]">{m.pricing}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          STATISTICS
          ════════════════════════════════════════════════════ */}
      <section className="py-20 bg-[#EFF6FF] border-y border-[#E2E8F0]">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((st, i) => (
              <div
                key={i}
                className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm
                           hover:border-[#2563EB] hover:shadow-[0_12px_24px_rgba(37,99,235,0.07)]
                           hover:scale-[1.03] transition-all duration-300 space-y-2"
              >
                <div className="text-3xl md:text-4xl font-black text-[#2563EB] tracking-tight">{st.value}</div>
                <div className="font-bold text-[#0F172A] text-sm">{st.label}</div>
                <div className="text-xs text-[#64748B]">{st.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          CTA SECTION
          ════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="container">
          <div
            className="relative bg-gradient-to-r from-[#DBEAFE] via-[#E0F2FE] to-[#EFF6FF] border border-[#E2E8F0]
                       rounded-3xl p-8 md:p-16 overflow-hidden shadow-lg
                       hover:border-[#2563EB]/40 hover:shadow-[0_20px_50px_rgba(37,99,235,0.1)] transition-all duration-500
                       flex flex-col lg:flex-row items-center justify-between gap-12"
          >
            {/* Dashed ring decoration */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.10]">
              <svg width="100%" height="100%" fill="none">
                <circle cx="92%" cy="20%" r="160" stroke="#2563EB" strokeWidth="2" strokeDasharray="10 10" />
              </svg>
            </div>

            {/* Text */}
            <div className="relative z-10 max-w-xl space-y-6 text-center lg:text-left">
              <h2 className="text-3xl md:text-5xl font-black text-[#0F172A] leading-tight tracking-tight">
                Ready to Scale Your<br className="hidden md:inline" /> Development?
              </h2>
              <p className="text-base text-[#475569] leading-relaxed">
                Build faster with dedicated teams and enterprise outsourcing solutions. Contact our consultancy advisors
                to set up your team structures and request a detailed project proposal.
              </p>
              <div className="pt-2 flex justify-center lg:justify-start">
                <Button
                  size="lg"
                  className="bg-[#2563EB] hover:bg-[#1D4ED8] hover:scale-[1.05] active:scale-[0.98] text-white font-bold
                             px-10 py-7 rounded-xl shadow-[0_4px_14px_rgba(37,99,235,0.3)]
                             hover:shadow-[0_6px_20px_rgba(37,99,235,0.4)] transition-all duration-300
                             flex items-center gap-2 text-base"
                  onClick={() => onNavigate('contact')}
                >
                  Request a Proposal
                  <ArrowRight size={18} strokeWidth={2.5} />
                </Button>
              </div>
            </div>

            {/* Right dashboard mock */}
            <div className="relative w-full max-w-sm aspect-[4/3] shrink-0 hidden lg:block">
              <div className="absolute inset-0 bg-white/60 backdrop-blur-md border border-white rounded-2xl shadow-sm p-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-[#0F172A]">Team Deployment</span>
                    <LineChart className="w-5 h-5 text-[#2563EB]" />
                  </div>
                  <div className="h-20 flex items-end gap-2 border-b border-l border-[#E2E8F0] px-2">
                    <div className="w-full bg-[#E2E8F0] h-[25%] rounded-t-sm" />
                    <div className="w-full bg-[#DBEAFE] h-[55%] rounded-t-sm" />
                    <div className="w-full bg-[#3B82F6] h-[75%] rounded-t-sm" />
                    <div className="w-full bg-[#2563EB] h-[98%] rounded-t-sm animate-pulse" />
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-[#E2E8F0] shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-[#DBEAFE] flex items-center justify-center font-bold text-lg">🚀</div>
                  <div>
                    <div className="text-xs font-black text-[#0F172A]">Rocket Deployment</div>
                    <div className="text-[10px] text-[#64748B]">Team ready: Active</div>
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
