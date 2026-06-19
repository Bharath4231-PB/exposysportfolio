import { Button } from '@/components/ui/button';
import {
  CheckCircle2, Code2, Globe, Zap, ArrowRight, Lightbulb,
  Layers, Shield, TrendingUp, Users, Star, BarChart3,
  Brain, FlaskConical, Database, Cpu, Rocket, ChevronRight
} from 'lucide-react';

interface ServicesProps {
  onNavigate: (section: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {

  /* ── Data ──────────────────────────────────────────────────── */
  const services = [
    {
      id: 'software',
      icon: <Code2 className="w-7 h-7 text-[#6D5EF4]" />,
      iconBg: 'bg-[#F0EEFF]',
      accent: '#6D5EF4',
      title: 'Software Development',
      description: 'We design and develop premium software products that excel in performance, safety, and high-quality standards.',
      features: ['Fast Delivery Systems', 'Enterprise Security', 'High Quality Standards', 'Custom Enterprise Apps', 'Desktop Applications', 'Mobile Solutions'],
      checkColor: 'text-[#6D5EF4]',
      link: 'service-software',
    },
    {
      id: 'web',
      icon: <Globe className="w-7 h-7 text-[#2563EB]" />,
      iconBg: 'bg-[#EFF6FF]',
      accent: '#2563EB',
      title: 'Web Application Development',
      description: 'Propelling digital transformation with highly scalable, state-of-the-art web architectures.',
      features: ['E-Commerce Architectures', 'Dynamic SaaS Platforms', 'React & Next.js Systems', 'High-Performance APIs', 'Cloud-Native Deployment'],
      checkColor: 'text-[#2563EB]',
      link: 'service-web',
    },
    {
      id: 'outsource',
      icon: <Zap className="w-7 h-7 text-[#EF4444]" />,
      iconBg: 'bg-[#FEF2F2]',
      accent: '#EF4444',
      title: 'IT Outsource Services',
      description: 'Reliable, cost-effective tech outsourcing to extend and empower your core development teams.',
      features: ['Dedicated Developer Squads', 'Full-Stack Technical Staff', 'Continuous QA & Support', 'Modern Tech Migrations', 'Product Engineering'],
      checkColor: 'text-[#EF4444]',
      link: 'service-outsource',
    },
  ];

  const showcases = [
    {
      title: 'AI & Machine Learning',
      image: '/images/ai_showcase.png',
      icon: <Brain className="w-4 h-4 text-white" />,
      color: '#6D5EF4',
    },
    {
      title: 'Data Science & Analytics',
      image: '/images/data_showcase.png',
      icon: <BarChart3 className="w-4 h-4 text-white" />,
      color: '#2563EB',
    },
    {
      title: 'Web Development',
      image: '/images/web_showcase.png',
      icon: <Code2 className="w-4 h-4 text-white" />,
      color: '#06B6D4',
    },
  ];

  const programs = [
    {
      icon: <FlaskConical className="w-6 h-6 text-white" />,
      iconBg: 'linear-gradient(135deg,#6D5EF4,#7C3AED)',
      title: 'Research & Development',
      description: 'Pioneering custom technology strategies and architectures for startup growth and enterprises.',
      offerings: ['Dynamic Domain Setup', 'Custom E-Commerce Hubs', 'Mobile App Prototyping', 'Rigorous Quality Audits', 'Strategic Digital Growth', 'Ongoing Tech Maintenances'],
      dotColor: 'bg-[#6D5EF4]',
      image: 'https://images.unsplash.com/photo-1532094349884-543559b08b15?auto=format&fit=crop&w=400&q=80',
      accent: '#6D5EF4',
    },
    {
      icon: <Brain className="w-6 h-6 text-white" />,
      iconBg: 'linear-gradient(135deg,#2563EB,#06B6D4)',
      title: 'AI & Machine Learning',
      description: 'Deploying neural logic models to drive business automation and predictive insight generation.',
      offerings: ['Computer Vision Systems', 'Natural Language Processing', 'Deep Predictive Models', 'Intelligent Chat Agents', 'Algorithmic Recommendations', 'Neural Net Training'],
      dotColor: 'bg-[#2563EB]',
      image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&w=400&q=80',
      accent: '#2563EB',
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-white" />,
      iconBg: 'linear-gradient(135deg,#EC4899,#F97316)',
      title: 'Data Science & Analytics',
      description: 'Consolidating and parsing complex data streams into clean, actionable visual representations.',
      offerings: ['Big Data Processing Pipelines', 'Business Intelligence Panels', 'Interactive Data Visuals', 'Data Mining Frameworks', 'Custom Analytical Modellers', 'Anomaly Detectors'],
      dotColor: 'bg-[#EC4899]',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80',
      accent: '#EC4899',
    },
  ];

  const stats = [
    { value: '150+', label: 'Projects Delivered', icon: <Rocket className="w-5 h-5 text-[#6D5EF4]" /> },
    { value: '50+',  label: 'Enterprise Clients', icon: <Users   className="w-5 h-5 text-[#2563EB]" /> },
    { value: '20+',  label: 'Technology Domains', icon: <Cpu     className="w-5 h-5 text-[#06B6D4]" /> },
    { value: '99%',  label: 'Client Satisfaction', icon: <Star   className="w-5 h-5 text-[#EC4899]" /> },
  ];

  const heroFeatures = [
    { icon: <Lightbulb className="w-4 h-4 text-[#6D5EF4]" />, label: 'Innovation Driven' },
    { icon: <Layers    className="w-4 h-4 text-[#2563EB]" />, label: 'Scalable Solutions' },
    { icon: <Users     className="w-4 h-4 text-[#06B6D4]" />, label: 'Expert Team' },
    { icon: <Rocket    className="w-4 h-4 text-[#EC4899]" />, label: 'Future Ready' },
  ];

  return (
    <div className="min-h-screen bg-white text-[#475569]">

      {/* ═══════════════════════════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════════════════════════ */}
      <section className="relative pt-24 pb-20 overflow-hidden"
               style={{ background: 'linear-gradient(150deg,#F0EEFF 0%,#EFF6FF 40%,#F8FAFF 100%)' }}>

        {/* Dotted background pattern */}
        <div className="absolute inset-0 pointer-events-none opacity-50">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="svcdots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="1" fill="#6D5EF4" fillOpacity="0.15" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#svcdots)" />
          </svg>
        </div>

        {/* Glow blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#6D5EF4]/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#2563EB]/8 rounded-full blur-3xl pointer-events-none" />

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* ── Left copy ── */}
            <div className="lg:col-span-6 space-y-7">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 border border-[#E2E8F0] shadow-sm
                              hover:border-[#6D5EF4]/40 hover:shadow-[0_0_12px_rgba(109,94,244,0.1)] transition-all duration-300">
                <span className="w-2 h-2 rounded-full bg-[#6D5EF4] animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#6D5EF4]">Powering Innovation</span>
                <ChevronRight size={13} className="text-[#6D5EF4]" />
              </div>

              {/* Heading */}
              <div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0F172A] leading-[1.1] tracking-tight">
                  Our Technical
                </h1>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight"
                    style={{ background: 'linear-gradient(135deg,#6D5EF4,#2563EB,#06B6D4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  Services
                </h1>
              </div>

              <p className="text-base text-[#475569] leading-relaxed max-w-lg">
                Tailored high-performance software engineering and R&D solutions for businesses ready to scale and succeed.
              </p>

              {/* Feature pills */}
              <div className="flex flex-wrap gap-3">
                {heroFeatures.map((f, i) => (
                  <div key={i}
                       className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E2E8F0] rounded-xl shadow-sm text-sm font-semibold text-[#0F172A]
                                  hover:border-[#6D5EF4]/50 hover:shadow-[0_4px_12px_rgba(109,94,244,0.08)] hover:scale-[1.03] transition-all duration-300">
                    {f.icon}
                    {f.label}
                  </div>
                ))}
              </div>

              <div className="flex gap-4 pt-2">
                <Button
                  size="lg"
                  className="font-bold px-8 py-6 rounded-xl text-white hover:scale-[1.04] active:scale-[0.97] transition-all duration-300 flex items-center gap-2"
                  style={{ background: 'linear-gradient(135deg,#6D5EF4,#2563EB)', boxShadow: '0 4px 18px rgba(109,94,244,0.3)' }}
                  onClick={() => onNavigate('contact')}
                >
                  Get Started <ArrowRight size={16} />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="font-bold px-8 py-6 rounded-xl bg-white border-[#E2E8F0] text-[#0F172A]
                             hover:border-[#6D5EF4] hover:text-[#6D5EF4] hover:scale-[1.04] transition-all duration-300"
                  onClick={() => onNavigate('about')}
                >
                  Learn More
                </Button>
              </div>
            </div>

            {/* ── Right illustration ── */}
            <div className="lg:col-span-6 relative hidden lg:block" style={{ minHeight: 400 }}>

              {/* Main tech image */}
              <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(109,94,244,0.15)] border border-[#E2E8F0]">
                <img
                  src="https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=900&q=80"
                  alt="Technology innovation workspace"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#6D5EF4]/50 via-[#2563EB]/20 to-transparent" />
              </div>

              {/* Floating card – top left */}
              <div className="absolute -top-4 -left-4 z-20 bg-white/95 backdrop-blur-md border border-[#E2E8F0] rounded-2xl shadow-xl px-4 py-3
                              flex items-center gap-3 hover:border-[#6D5EF4]/60 hover:scale-[1.03] transition-all duration-300 animate-float">
                <div className="w-9 h-9 rounded-xl bg-[#F0EEFF] flex items-center justify-center shrink-0">
                  <Code2 size={16} className="text-[#6D5EF4]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">Clean Code</div>
                  <div className="text-[10px] text-[#64748B]">SOLID & Best Practices</div>
                </div>
              </div>

              {/* Floating card – top right */}
              <div className="absolute -top-4 -right-4 z-20 bg-white/95 backdrop-blur-md border border-[#E2E8F0] rounded-2xl shadow-xl px-4 py-3
                              flex items-center gap-3 hover:border-[#2563EB]/60 hover:scale-[1.03] transition-all duration-300 animate-float"
                   style={{ animationDelay: '0.8s' }}>
                <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] flex items-center justify-center shrink-0">
                  <Shield size={16} className="text-[#2563EB]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">Enterprise Security</div>
                  <div className="text-[10px] text-[#64748B]">End-to-end encryption</div>
                </div>
              </div>

              {/* Floating card – bottom left */}
              <div className="absolute -bottom-4 -left-4 z-20 bg-white/95 backdrop-blur-md border border-[#E2E8F0] rounded-2xl shadow-xl px-4 py-3
                              flex items-center gap-3 hover:border-[#06B6D4]/60 hover:scale-[1.03] transition-all duration-300 animate-float"
                   style={{ animationDelay: '1.4s' }}>
                <div className="w-9 h-9 rounded-xl bg-[#ECFEFF] flex items-center justify-center shrink-0">
                  <TrendingUp size={16} className="text-[#06B6D4]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">Scalable Growth</div>
                  <div className="text-[10px] text-[#64748B]">Cloud-native architecture</div>
                </div>
              </div>

              {/* Floating card – bottom right */}
              <div className="absolute -bottom-4 -right-4 z-20 bg-white/95 backdrop-blur-md border border-[#E2E8F0] rounded-2xl shadow-xl px-4 py-3
                              flex items-center gap-3 hover:border-[#EC4899]/60 hover:scale-[1.03] transition-all duration-300 animate-float"
                   style={{ animationDelay: '0.4s' }}>
                <div className="w-9 h-9 rounded-xl bg-[#FDF2F8] flex items-center justify-center shrink-0">
                  <Brain size={16} className="text-[#EC4899]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">AI-Powered</div>
                  <div className="text-[10px] text-[#64748B]">Neural intelligence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SERVICE CARDS
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0EEFF] border border-[#E2E8F0]
                            hover:border-[#6D5EF4]/40 transition-all duration-300">
              <span className="text-xs font-bold text-[#6D5EF4] uppercase tracking-widest">What We Offer</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A]">Our Core <span style={{ background:'linear-gradient(135deg,#6D5EF4,#2563EB)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Services</span></h2>
            <p className="text-[#475569] max-w-xl mx-auto">Enterprise-grade solutions built for performance, scale, and reliability.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {services.map((svc, i) => (
              <div
                key={i}
                className="group bg-white border border-[#E2E8F0] rounded-2xl p-7 flex flex-col shadow-sm
                           hover:border-[#6D5EF4]/60 hover:shadow-[0_16px_40px_rgba(109,94,244,0.1)]
                           hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                onClick={() => onNavigate(svc.link)}
              >
                {/* Icon */}
                <div className={`${svc.iconBg} w-14 h-14 rounded-2xl flex items-center justify-center mb-5 shrink-0
                                 group-hover:scale-110 transition-transform duration-300`}>
                  {svc.icon}
                </div>

                <h3 className="text-xl font-bold text-[#0F172A] mb-2 group-hover:text-[#6D5EF4] transition-colors duration-300">{svc.title}</h3>
                <p className="text-sm text-[#475569] leading-relaxed mb-5">{svc.description}</p>

                <div className="space-y-2 mb-7 flex-1">
                  {svc.features.map((f, fi) => (
                    <div key={fi} className="flex items-center gap-2 text-sm text-[#475569]">
                      <CheckCircle2 size={15} className={`shrink-0 ${svc.checkColor}`} />
                      {f}
                    </div>
                  ))}
                </div>

                {/* Divider */}
                <div className="h-px bg-[#E2E8F0] mb-5" />

                <button
                  className="flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3"
                  style={{ color: svc.accent }}
                  onClick={e => { e.stopPropagation(); onNavigate(svc.link); }}
                >
                  Explore Details <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          INNOVATIVE SHOWCASES (keep existing images)
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#F8FAFF]">
        <div className="container">
          <div className="flex items-center justify-center gap-4 mb-14">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#6D5EF4]" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A]">
              Innovative <span style={{ background:'linear-gradient(135deg,#6D5EF4,#2563EB)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Showcases</span>
            </h2>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#2563EB]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {showcases.map((sc, i) => (
              <div
                key={i}
                className="group relative rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm cursor-pointer
                           hover:border-[#6D5EF4]/50 hover:shadow-[0_16px_40px_rgba(109,94,244,0.12)]
                           hover:-translate-y-1 transition-all duration-300"
              >
                {/* Image */}
                <div className="h-60 overflow-hidden">
                  <img
                    src={sc.image}
                    alt={sc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                </div>

                {/* Label at bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 backdrop-blur-md border border-white/20"
                       style={{ background: `${sc.color}cc` }}>
                    {sc.icon}
                  </div>
                  <span className="text-sm font-bold text-white drop-shadow">{sc.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SPECIALIZED PROGRAMS
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="flex items-center justify-center gap-4 mb-14">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#6D5EF4]" />)}
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A]">
              Specialized <span style={{ background:'linear-gradient(135deg,#6D5EF4,#2563EB)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Programs</span>
            </h2>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {programs.map((prog, i) => (
              <div
                key={i}
                className="group bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-sm
                           hover:border-[#6D5EF4]/60 hover:shadow-[0_16px_40px_rgba(109,94,244,0.10)]
                           hover:-translate-y-1 transition-all duration-300"
              >
                {/* Real world image */}
                <div className="h-40 overflow-hidden relative">
                  <img src={prog.image} alt={prog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>

                <div className="p-6 relative pt-9">
                  {/* Floating icon badge */}
                  <div className="absolute -top-6 left-6 w-12 h-12 rounded-2xl flex items-center justify-center border-2 border-white shadow-lg
                                  group-hover:scale-110 transition-transform duration-300"
                       style={{ background: prog.iconBg }}>
                    {prog.icon}
                  </div>

                  <h3 className="text-lg font-bold text-[#0F172A] mb-2 group-hover:text-[#6D5EF4] transition-colors duration-300">{prog.title}</h3>
                  <p className="text-xs text-[#475569] leading-relaxed mb-4">{prog.description}</p>

                  <div className="space-y-1.5">
                    {prog.offerings.map((item, oi) => (
                      <div key={oi} className="flex items-center gap-2 text-xs text-[#475569]">
                        <div className={`w-1.5 h-1.5 ${prog.dotColor} rounded-full shrink-0`} />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          STATISTICS STRIP
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-14 bg-[#F8FAFF] border-y border-[#E2E8F0]">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((st, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-5 bg-white border border-[#E2E8F0] rounded-2xl shadow-sm
                           hover:border-[#6D5EF4]/50 hover:shadow-[0_8px_24px_rgba(109,94,244,0.08)]
                           hover:scale-[1.02] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F8FAFF] border border-[#E2E8F0] flex items-center justify-center shrink-0">
                  {st.icon}
                </div>
                <div>
                  <div className="text-2xl font-black text-[#0F172A]">{st.value}</div>
                  <div className="text-xs text-[#64748B] font-semibold">{st.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CTA SECTION
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-16" style={{ background: 'linear-gradient(135deg,#4F46E5 0%,#6D5EF4 40%,#2563EB 100%)' }}>
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">

            {/* Left */}
            <div className="flex items-start gap-5 md:max-w-xl">
              <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center shrink-0 border border-white/25
                              hover:bg-white/25 transition-colors duration-300">
                <Users className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-white leading-tight">Choose Your Solution</h2>
                <p className="text-white/80 text-sm mt-2 leading-relaxed">
                  Reach out to our experts and discover how we can tailor our R&D methodologies to optimize your product roadmap.
                </p>
              </div>
            </div>

            {/* Right CTA */}
            <Button
              size="lg"
              className="bg-white text-[#6D5EF4] hover:bg-white/90 font-bold px-10 py-6 rounded-xl text-base shrink-0
                         hover:scale-[1.05] active:scale-[0.97] transition-all duration-300 flex items-center gap-2
                         shadow-[0_4px_18px_rgba(0,0,0,0.15)]"
              onClick={() => onNavigate('contact')}
            >
              Contact Our Team <ArrowRight size={16} strokeWidth={2.5} />
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
