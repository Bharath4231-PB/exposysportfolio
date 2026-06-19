import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  ShieldCheck, CreditCard, Award, Headset, 
  Briefcase, DollarSign, Clock, Users, Star, 
  ArrowUpRight, Play, Sparkles
} from 'lucide-react';

interface FreelanceProjectsProps {
  onNavigate: (section: string) => void;
}

export default function FreelanceProjects({ onNavigate }: FreelanceProjectsProps) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Web Development', 'Design', 'Marketing', 'Writing'];

  const features = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#6D5EF4]" />,
      title: 'Verified Projects',
      description: 'All projects are reviewed and verified.'
    },
    {
      icon: <CreditCard className="w-5 h-5 text-[#2563EB]" />,
      title: 'Secure Payments',
      description: 'Safe and transparent payments.'
    },
    {
      icon: <Award className="w-5 h-5 text-[#7C3AED]" />,
      title: 'Build Reputation',
      description: 'Earn ratings and reviews.'
    },
    {
      icon: <Headset className="w-5 h-5 text-[#3B82F6]" />,
      title: '24/7 Support',
      description: 'Dedicated support team.'
    }
  ];

  const projects = [
    {
      title: 'E-commerce Website Development',
      category: 'Web Development',
      budget: '$1,500 - $3,000',
      duration: '5 - 10 Days',
      skills: ['React', 'Node.js', 'TailwindCSS', 'Stripe'],
      badge: 'Featured',
      badgeStyle: 'bg-purple-100 text-purple-700'
    },
    {
      title: 'Mobile App UI/UX Design',
      category: 'Design',
      budget: '$800 - $1,500',
      duration: '3 - 7 Days',
      skills: ['Figma', 'UI/UX', 'Mobile Design', 'Wireframing'],
      badge: 'New',
      badgeStyle: 'bg-green-100 text-green-700'
    },
    {
      title: 'WordPress Customization',
      category: 'Web Development',
      budget: '$300 - $800',
      duration: '2 - 5 Days',
      skills: ['WordPress', 'PHP', 'CSS3', 'Elementor'],
      badge: 'Hot',
      badgeStyle: 'bg-red-100 text-red-700'
    },
    {
      title: 'Social Media Marketing',
      category: 'Marketing',
      budget: '$200 - $500',
      duration: '7 - 15 Days',
      skills: ['SEO', 'Copywriting', 'Ad Campaigns', 'Analytics'],
      badge: 'New',
      badgeStyle: 'bg-blue-100 text-blue-700'
    }
  ];

  const stats = [
    { 
      value: '500+', 
      label: 'FREELANCERS',
      icon: <Users className="w-6 h-6 text-[#6D5EF4]" />
    },
    { 
      value: '1,200+', 
      label: 'PROJECTS COMPLETED',
      icon: <Briefcase className="w-6 h-6 text-[#7C3AED]" />
    },
    { 
      value: '95%', 
      label: 'CLIENT SATISFACTION',
      icon: <Star className="w-6 h-6 text-[#2563EB]" />
    },
    { 
      value: '24/7', 
      label: 'SUPPORT',
      icon: <Headset className="w-6 h-6 text-[#3B82F6]" />
    }
  ];

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="w-full bg-[#FFFFFF] font-sans antialiased text-[#475569]">
      {/* ═══════════════════════════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════════════════════════ */}
      <section 
        className="relative overflow-hidden pt-32 pb-24 lg:py-40 bg-cover bg-center"
        style={{ backgroundImage: `url('/images/freelance_hero_real.png')` }}
      >
        {/* Dark Blue-Purple Overlay matching reference image */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#030712]/95 via-[#030712]/85 to-[#030712]/70" />

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6 text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#6D5EF4]/15 border border-[#6D5EF4]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6D5EF4] animate-ping" />
                <span className="text-[10px] md:text-xs font-bold text-[#A78BFA] uppercase tracking-widest">
                  AI-Powered Freelance Opportunities
                </span>
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
                Freelance <span className="bg-gradient-to-r from-[#6D5EF4] to-[#00C2FF] bg-clip-text text-transparent">Projects</span> <br className="hidden md:inline" />
                Opportunities
              </h1>

              {/* Description */}
              <p className="text-sm md:text-base text-gray-300 leading-relaxed max-w-xl">
                Find exciting freelance projects, showcase your skills, collaborate with global clients, and build your professional portfolio through real-world opportunities.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <Button 
                  size="lg"
                  className="bg-[#6D5EF4] hover:bg-[#5C4EE3] text-white font-bold px-8 py-6 rounded-xl text-sm md:text-base shadow-lg shadow-[#6D5EF4]/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center gap-2"
                  onClick={() => {
                    const el = document.getElementById('popular-projects');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Browse Projects <ArrowUpRight size={16} />
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-white/20 hover:bg-white/5 text-white font-bold px-8 py-6 rounded-xl text-sm md:text-base hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center gap-2 bg-transparent"
                  onClick={() => onNavigate('contact')}
                >
                  <Play size={14} fill="currentColor" className="stroke-none" /> How It Works
                </Button>
              </div>
            </div>

            {/* Right Content - Floating Dashboard Cards */}
            <div className="lg:col-span-6 relative h-[300px] md:h-[400px] flex justify-center items-center">
              {/* Overlay graphics */}
              <div className="absolute inset-0 bg-[#00C2FF]/5 rounded-full blur-[100px]" />
              
              <div className="relative w-full max-w-[480px] h-full flex flex-col justify-center gap-6">
                
                {/* Active Projects Card */}
                <div className="bg-white/10 backdrop-blur-md border border-white/10 p-5 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.3)] flex items-center gap-4 hover:translate-y-[-4px] transition-transform duration-300 w-fit self-start ml-[10%]">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-[#00C2FF]">
                    <Briefcase size={22} className="stroke-[2.5]" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 font-bold tracking-wider">Active Projects</div>
                    <div className="text-xl font-black text-white">24</div>
                  </div>
                </div>

                {/* Earnings Card */}
                <div className="bg-white/10 backdrop-blur-md border border-white/10 p-5 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.3)] flex items-center gap-4 hover:translate-y-[-4px] transition-transform duration-300 w-fit self-end mr-[5%]">
                  <div className="w-12 h-12 rounded-xl bg-green-500/20 border border-green-500/30 flex items-center justify-center text-green-400">
                    <DollarSign size={22} className="stroke-[2.5]" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 font-bold tracking-wider">Earnings</div>
                    <div className="text-xl font-black text-white">$12,540</div>
                  </div>
                </div>

                {/* Client Rating Card */}
                <div className="bg-white/10 backdrop-blur-md border border-white/10 p-5 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.3)] flex items-center gap-4 hover:translate-y-[-4px] transition-transform duration-300 w-fit self-end mr-[15%]">
                  <div className="w-12 h-12 rounded-xl bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center text-yellow-400">
                    <Star size={20} fill="currentColor" className="stroke-none" />
                  </div>
                  <div>
                    <div className="text-[10px] text-gray-400 font-bold tracking-wider">Client Rating</div>
                    <div className="text-xl font-black text-white">4.9 <span className="text-[10px] text-gray-400 font-normal">(128)</span></div>
                  </div>
                </div>

                {/* Skills Card */}
                <div className="bg-white/10 backdrop-blur-md border border-white/10 p-5 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.3)] flex flex-col gap-2.5 hover:translate-y-[-4px] transition-transform duration-300 w-fit self-start ml-[5%]">
                  <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Skills</div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="text-[10px] bg-[#6D5EF4]/20 text-[#A78BFA] px-3 py-1 rounded-full font-bold border border-[#6D5EF4]/30">Web Dev</span>
                    <span className="text-[10px] bg-[#2563EB]/20 text-blue-300 px-3 py-1 rounded-full font-bold border border-blue-500/30">UI/UX</span>
                    <span className="text-[10px] bg-white/5 text-gray-300 px-3 py-1 rounded-full font-bold border border-white/10">React</span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FEATURES SECTION
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="bg-[#0F172A] rounded-[32px] p-6 md:p-10 shadow-2xl relative overflow-hidden border border-white/10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/5 to-transparent pointer-events-none" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {features.map((feat, i) => (
                <div 
                  key={i} 
                  className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all duration-300 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10 group-hover:scale-110 transition-transform duration-300">
                    {feat.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-sm md:text-base mb-1 group-hover:text-[#6D5EF4] transition-colors duration-200">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          POPULAR PROJECTS SECTION
          ═══════════════════════════════════════════════════════════ */}
      <section id="popular-projects" className="py-20 bg-[#F8FAFF]">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          {/* Header */}
          <div className="text-center mb-12 space-y-3">
            <h2 className="text-3xl md:text-5xl font-black text-[#0F172A] tracking-tight">
              Popular Projects
            </h2>
            <p className="text-xs md:text-sm text-[#64748B] font-bold uppercase tracking-wider">
              Explore top freelance projects posted by clients worldwide.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-10">
            {categories.map((cat, i) => (
              <button
                key={i}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-[#6D5EF4] text-white shadow-md shadow-[#6D5EF4]/20'
                    : 'bg-white border border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFF] hover:border-[#6D5EF4]/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProjects.map((proj, i) => (
              <div
                key={i}
                className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col justify-between
                           hover:border-[#6D5EF4]/50 hover:shadow-[0_16px_40px_rgba(109,94,244,0.08)]
                           hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden"
              >
                {/* Accent line top */}
                <div className="absolute top-0 left-0 w-full h-[3px] bg-[#E2E8F0] group-hover:bg-[#6D5EF4] transition-colors duration-300" />

                <div>
                  {/* Category & Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[9px] font-bold text-[#6D5EF4] bg-[#6D5EF4]/5 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {proj.category}
                    </span>
                    {proj.badge && (
                      <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full ${proj.badgeStyle}`}>
                        {proj.badge}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-sm md:text-base font-bold text-[#0F172A] mb-4 group-hover:text-[#6D5EF4] transition-colors duration-200 line-clamp-2">
                    {proj.title}
                  </h3>

                  {/* Pricing and duration */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <DollarSign size={14} className="text-[#6D5EF4]" />
                      <span className="font-semibold text-[#0F172A]">{proj.budget}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <Clock size={14} className="text-[#2563EB]" />
                      <span>{proj.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Skills tags and apply action */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {proj.skills.map((skill, skIdx) => (
                      <span key={skIdx} className="text-[9px] bg-slate-50 text-slate-600 px-2.5 py-1 rounded font-semibold border border-slate-100">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => onNavigate('contact')}
                    className="w-full py-2.5 rounded-xl border border-[#E2E8F0] group-hover:border-[#6D5EF4]/40 group-hover:bg-[#6D5EF4] group-hover:text-white
                               text-xs font-bold text-[#0F172A] flex items-center justify-center gap-1.5 transition-all duration-300"
                  >
                    Apply Now <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          STATISTICS SECTION
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-14 bg-white border-y border-[#E2E8F0]">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((st, i) => (
              <div 
                key={i} 
                className="flex flex-col items-center text-center space-y-2 group hover:scale-[1.03] transition-transform duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#F8FAFF] border border-[#E2E8F0] flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm">
                  {st.icon}
                </div>
                <div className="text-2xl md:text-3xl font-black text-[#0F172A]">
                  {st.value}
                </div>
                <div className="text-[10px] text-[#64748B] font-bold uppercase tracking-wider">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CTA SECTION
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div 
            className="relative rounded-[40px] overflow-hidden p-8 md:p-16 text-center shadow-2xl bg-cover bg-center"
            style={{ backgroundImage: `url('/images/freelance_cta_real.png')` }}
          >
            {/* Dark Blue-Purple Overlay matching reference image */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#030712]/90 via-[#030712]/80 to-[#030712]/70" />

            <div className="relative z-10 max-w-xl mx-auto space-y-6">
              <h2 className="text-2xl md:text-4xl font-black text-white leading-tight">
                Start Your Freelance Journey Today
              </h2>
              <p className="text-xs md:text-sm text-gray-300 leading-relaxed max-w-md mx-auto">
                Connect with clients, build your portfolio, and grow your professional career.
              </p>
              <Button
                size="lg"
                className="bg-white text-[#6D5EF4] hover:bg-white/95 font-extrabold px-10 py-6 rounded-xl text-sm md:text-base hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 shadow-xl"
                onClick={() => onNavigate('contact')}
              >
                Join Now <ArrowUpRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
