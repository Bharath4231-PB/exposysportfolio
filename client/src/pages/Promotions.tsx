import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  CheckCircle2, Zap, Globe, Smartphone, Brain, Cpu, Network, 
  LineChart, Database, Shield, Wifi, MessageSquare, ShieldAlert, 
  GraduationCap, Target, Award, Rocket, Sparkles, ChevronRight,
  TrendingUp, HelpCircle, Activity, Heart, ArrowUp, Briefcase, MapPin,
  Facebook, Instagram, Youtube, Linkedin, Phone, Mail
} from 'lucide-react';

interface PromotionsProps {
  onNavigate: (section: string) => void;
}

const getDomainIcon = (domain: string) => {
  switch (domain.toLowerCase()) {
    case 'iot': return <Wifi className="text-[#7C3AED]" size={16} />;
    case 'energy': return <Zap className="text-[#7C3AED]" size={16} />;
    case 'healthtech': return <Heart className="text-[#7C3AED]" size={16} />;
    case 'defence': return <ShieldAlert className="text-[#7C3AED]" size={16} />;
    case 'fintech': return <TrendingUp className="text-[#7C3AED]" size={16} />;
    case 'ai & ml': return <Brain className="text-[#7C3AED]" size={16} />;
    default: return <Sparkles className="text-[#7C3AED]" size={16} />;
  }
};

export default function Promotions({ onNavigate }: PromotionsProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const innovations = [
    {
      title: 'SMS Support',
      description: 'Adaptive routing and compliance engine mechanisms ensure optimal delivery.',
      features: ['Real-time delivery', 'Global reach', 'Compliance ready'],
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80',
      icon: MessageSquare,
    },
    {
      title: 'Chat Bot',
      description: 'Intelligent conversational AI for customer engagement and automation.',
      features: ['Travel Chat Bot', 'Shopping Chat Bot', 'Custom Solutions'],
      image: 'https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?auto=format&fit=crop&w=600&q=80',
      icon: Cpu,
    },
    {
      title: 'Ads Making',
      description: 'Professional promotional advertisements for various industries.',
      features: ['Car Dealers', 'Super Markets', 'Cloth Shops', 'More...'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
      icon: Globe,
    },
  ];

  const partners = [
    { name: 'Informatica', logo: 'https://img.icons8.com/color/48/informatica.png' },
    { name: 'Techflow', logo: 'https://img.icons8.com/color/48/salesforce.png' },
    { name: 'Datacore', logo: 'https://img.icons8.com/color/48/oracle.png' },
    { name: 'NextGen AI', logo: 'https://img.icons8.com/color/48/nvidia.png' },
    { name: 'Quantum Systems', logo: 'https://img.icons8.com/color/48/ibm.png' },
    { name: 'CloudScale', logo: 'https://img.icons8.com/color/48/amazon-web-services.png' }
  ];

  const focusDomains = ['AI & ML', 'Energy', 'HealthTech', 'Defence', 'FinTech', 'IoT'];
  const eligibility = ['BCA', 'MCA', 'B.Tech', 'M.Tech', 'MBA', 'Ph.D'];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full font-sans antialiased text-[#475569] bg-white"
         style={{
           background: 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFF 35%, #F5F3FF 70%, #FFFFFF 100%)'
         }}>
      {/* ══════════════════════════════════════════════════════
          HERO SECTION (Startup Funding Theme)
          ══════════════════════════════════════════════════════ */}
      <section className="relative pt-20 pb-32 overflow-hidden border-b border-[#E2E8F0]">
        {/* Soft glowing mesh gradient blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute rounded-full blur-3xl opacity-30"
            style={{ width: 600, height: 600, background: 'radial-gradient(circle, #A78BFA 0%, transparent 70%)', top: '-10%', left: '-5%' }} />
          <div className="absolute rounded-full blur-3xl opacity-30"
            style={{ width: 600, height: 600, background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)', bottom: '-10%', right: '-5%' }} />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column Description & Badges */}
            <div className="lg:col-span-6 space-y-8 animate-fade-in-up">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] text-[#0F172A] tracking-tight">
                  Promotions & <br />
                  <span className="bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] bg-clip-text text-transparent">Funding</span>
                </h1>
                <p className="text-lg md:text-xl text-[#475569] leading-relaxed max-w-xl">
                  Innovative solutions and funding opportunities for startups, entrepreneurs, and enterprises to build, grow, and transform the future.
                </p>
              </div>

              {/* Feature Badges */}
              <div className="flex flex-wrap gap-3">
                {[
                  { label: 'Innovation Driven', icon: Sparkles },
                  { label: 'Impact Focused', icon: Target },
                  { label: 'Growth Oriented', icon: Award }
                ].map((badge, idx) => {
                  const Icon = badge.icon;
                  return (
                    <div key={idx} 
                      className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E2E8F0] shadow-sm hover:border-[#7C3AED]/40 hover:shadow transition-all duration-300 cursor-pointer">
                      <Icon size={14} className="text-[#7C3AED] group-hover:scale-110 transition-transform" />
                      <span className="text-xs font-bold text-[#0F172A]">{badge.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column Founders Image & Floating Stats */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-[540px]">
                {/* Modern Coworking Image */}
                <div className="rounded-[32px] overflow-hidden border-8 border-white shadow-2xl relative">
                  <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80"
                    alt="Startups Collaborating" className="w-full h-[400px] object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
                </div>

                {/* Floating Statistics Cards aligned to bottom */}
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[95%] grid grid-cols-2 sm:grid-cols-4 gap-3 z-20">
                  {[
                    { value: '50+', label: 'Projects Funded' },
                    { value: '120+', label: 'Startups Supported' },
                    { value: '₹10 Cr+', label: 'Funding Facilitated' },
                    { value: '25+', label: 'Industry Mentors' }
                  ].map((stat, idx) => (
                    <div key={idx}
                      className="group bg-white/90 backdrop-blur-md border border-[#E2E8F0] p-3 rounded-2xl text-center shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#7C3AED] cursor-pointer">
                      <div className="text-base font-extrabold text-[#7C3AED] group-hover:scale-105 transition-transform">{stat.value}</div>
                      <div className="text-[9px] text-[#64748B] font-bold uppercase mt-1 leading-tight">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          OUR INNOVATIONS SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-28">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] tracking-tight">Our Innovations</h2>
            <div className="w-12 h-1 bg-[#7C3AED] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {innovations.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Card key={idx}
                  className="group relative bg-white border border-[#E2E8F0] rounded-[24px] overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl flex flex-col justify-between"
                  onMouseEnter={() => setHoveredCard(idx)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{ boxShadow: '0 10px 30px rgba(124,58,237,0.02)' }}>
                  
                  {/* Dynamic border reaction on hover */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#7C3AED]/30 rounded-[24px] pointer-events-none transition-all duration-300" />
                  
                  <div>
                    {/* Top Image */}
                    <div className="relative h-56 overflow-hidden bg-slate-50 border-b border-[#E2E8F0]">
                      <img src={item.image} alt={item.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      
                      {/* Floating Category Icon */}
                      <div className="absolute top-4 left-4 p-3 rounded-2xl bg-white/90 backdrop-blur border border-white/20 text-[#7C3AED] shadow-md">
                        <Icon size={20} className="group-hover:rotate-6 transition-transform" />
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-8 space-y-4">
                      <h3 className="text-2xl font-bold text-[#0F172A] group-hover:text-[#7C3AED] transition-colors">{item.title}</h3>
                      <p className="text-[#475569] text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>

                  {/* Checklist Features */}
                  <div className="px-8 pb-8 space-y-2.5">
                    {item.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-sm text-[#475569] font-medium">
                        <CheckCircle2 size={16} className="text-[#7C3AED] shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          OUR TRUSTED PARTNERS (Marquee scrolling)
          ══════════════════════════════════════════════════════ */}
      <section className="py-20 bg-slate-50/50 border-y border-[#E2E8F0] overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 mb-12">
          <h2 className="text-3xl font-extrabold text-[#0F172A] text-center tracking-tight">Our Trusted Partners</h2>
          <div className="w-8 h-1 bg-[#A78BFA] mx-auto mt-3 rounded-full" />
        </div>

        {/* Marquee Train Track 1 (Left to Right) */}
        <div className="w-full overflow-hidden relative flex">
          <div className="flex w-max gap-6 animate-marquee py-2">
            {[...partners, ...partners, ...partners, ...partners].map((partner, idx) => (
              <div key={idx}
                className="group flex items-center gap-3 bg-white border border-[#E2E8F0] px-6 py-3 rounded-2xl shadow-sm transition-all duration-300 hover:border-[#7C3AED]/40 hover:-translate-y-0.5 cursor-pointer min-w-[200px]">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-1 shrink-0">
                  <img src={partner.logo} alt={partner.name} className="w-full h-full object-contain" />
                </div>
                <span className="font-bold text-sm text-[#0F172A] group-hover:text-[#7C3AED] transition-colors">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Marquee Train Track 2 (Right to Left) */}
        <div className="w-full overflow-hidden relative flex mt-4">
          <div className="flex w-max gap-6 animate-marquee-reverse py-2">
            {[...partners, ...partners, ...partners, ...partners].reverse().map((partner, idx) => (
              <div key={idx}
                className="group flex items-center gap-3 bg-white border border-[#E2E8F0] px-6 py-3 rounded-2xl shadow-sm transition-all duration-300 hover:border-[#3B82F6]/40 hover:-translate-y-0.5 cursor-pointer min-w-[200px]">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-1 shrink-0">
                  <img src={partner.logo} alt={partner.name} className="w-full h-full object-contain" />
                </div>
                <span className="font-bold text-sm text-[#0F172A] group-hover:text-[#3B82F6] transition-colors">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          FUNDING PROGRAMS SECTION (Innovation Hub)
          ══════════════════════════════════════════════════════ */}
      <section className="py-28">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] tracking-tight">Funding Programs</h2>
            <div className="w-12 h-1 bg-[#7C3AED] mx-auto rounded-full" />
          </div>

          <Card className="group relative bg-white border border-[#E2E8F0] rounded-[32px] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 max-w-5xl mx-auto">
            {/* Outer border glow outline */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#7C3AED]/20 rounded-[32px] pointer-events-none transition-all duration-300" />
            
            <div className="grid grid-cols-1 lg:grid-cols-12">
              
              {/* Left Side: Innovation Hub Building Image */}
              <div className="lg:col-span-5 relative min-h-[320px]">
                <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80" 
                  alt="Innovation Hub building" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0F172A]/10" />
              </div>

              {/* Right Side Info Details */}
              <div className="lg:col-span-7 p-8 md:p-12 space-y-8">
                <div className="space-y-2">
                  <h3 className="text-3xl font-extrabold text-[#0F172A]">Innovation Hub</h3>
                  <p className="text-sm font-semibold text-[#7C3AED] flex items-center gap-1.5">
                    <MapPin size={16} />
                    Singanayakanahalli, Yelahanka, Bengaluru
                  </p>
                </div>

                {/* Focus Domains badges */}
                <div className="space-y-4">
                  <h4 className="text-sm font-extrabold uppercase tracking-widest text-[#64748B]">Focus Domains</h4>
                  <div className="flex flex-wrap gap-2.5">
                    {focusDomains.map((domain, idx) => (
                      <div key={idx}
                        className="group/pill flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-50 border border-[#E2E8F0] hover:border-[#7C3AED]/30 hover:bg-[#7C3AED]/5 transition-all duration-300 cursor-pointer">
                        {getDomainIcon(domain)}
                        <span className="text-xs font-bold text-slate-700 transition-colors group-hover/pill:text-[#7C3AED]">{domain}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Eligibility criteria badges */}
                <div className="space-y-4 pt-2 border-t border-slate-100">
                  <h4 className="text-sm font-extrabold uppercase tracking-widest text-[#64748B]">Eligibility Criteria</h4>
                  <div className="flex flex-wrap gap-2.5">
                    {eligibility.map((qual, idx) => (
                      <div key={idx}
                        className="group/pill flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-50 border border-[#E2E8F0] hover:border-[#3B82F6]/30 hover:bg-[#3B82F6]/5 transition-all duration-300 cursor-pointer">
                        <GraduationCap size={16} className="text-[#3B82F6] transition-transform group-hover/pill:scale-110" />
                        <span className="text-xs font-bold text-slate-700 transition-colors group-hover/pill:text-[#3B82F6]">{qual}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </Card>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          READY TO INNOVATE? CTA BANNER (Rocket Launch)
          ══════════════════════════════════════════════════════ */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="bg-gradient-to-r from-[#7C3AED] to-[#3B82F6] rounded-[32px] overflow-hidden text-white shadow-2xl relative">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] opacity-10 pointer-events-none" />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center p-8 md:p-16">
              
              {/* Left Column: Rocket Launch Illustration */}
              <div className="md:col-span-4 flex justify-center relative min-h-[200px]">
                <div className="absolute -top-10 bg-white/10 backdrop-blur-md p-6 rounded-full animate-bounce">
                  <Rocket size={48} className="text-white transform -rotate-45" />
                </div>
                <div className="w-32 h-32 rounded-full bg-white/5 border border-white/10 blur-xl absolute" />
              </div>

              {/* Right Column Content & CTA Action Buttons */}
              <div className="md:col-span-8 text-center md:text-left space-y-6">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Ready to Innovate?</h2>
                <p className="text-slate-100 text-base leading-relaxed max-w-xl">
                  Join our funding programs and accelerate your startup or research project with our support and resources.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <Button size="lg"
                    className="group bg-white text-[#7C3AED] hover:bg-slate-50 font-extrabold px-8 py-6 text-sm hover:scale-105 transition-all duration-300"
                    style={{ borderRadius: 12 }}
                    onClick={() => onNavigate('contact')}>
                    Apply for Funding
                    <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button size="lg" variant="outline"
                    className="group border-white/40 text-white hover:bg-white/10 font-bold px-8 py-6 text-sm hover:scale-105 transition-all duration-300"
                    style={{ borderRadius: 12 }}
                    onClick={() => onNavigate('services')}>
                    Learn More
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
