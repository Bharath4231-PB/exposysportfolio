import { Button } from '@/components/ui/button';
import {
  ArrowRight, CheckCircle2, Award, Calendar, Clock, Home,
  BookOpen, Users, Building2, Mail, TrendingUp, Star,
  Zap, Globe, Briefcase, GraduationCap, MapPin
} from 'lucide-react';

interface FreelancerProps {
  onNavigate: (section: string) => void;
}

/* ─── Reusable floating hero card ─────────────────────── */
function HeroFloatCard({
  icon, title, sub, style,
}: {
  icon: React.ReactNode;
  title: string;
  sub: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className="absolute z-20 bg-white/95 backdrop-blur-md border border-[#E2E8F0] rounded-2xl shadow-xl
                 flex items-start gap-3 px-4 py-3 w-[195px]
                 hover:border-[#2563EB]/60 hover:shadow-[0_8px_28px_rgba(37,99,235,0.15)]
                 hover:scale-[1.03] transition-all duration-300 animate-float"
      style={style}
    >
      <div className="w-9 h-9 rounded-xl bg-[#DBEAFE] flex items-center justify-center shrink-0 mt-0.5">
        {icon}
      </div>
      <div>
        <div className="text-xs font-bold text-[#0F172A] leading-tight">{title}</div>
        <div className="text-[10px] text-[#64748B] leading-snug mt-0.5">{sub}</div>
      </div>
    </div>
  );
}

/* ─── Benefit card for the "Benefits For Students" grid ── */
function BenefitCard({
  icon, emoji, title, desc,
}: {
  icon: React.ReactNode;
  emoji: string;
  title: string;
  desc: string;
}) {
  return (
    <div
      className="group bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-sm
                 hover:border-[#2563EB] hover:shadow-[0_15px_35px_rgba(37,99,235,0.10)]
                 hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300 flex flex-col items-center text-center space-y-4"
    >
      {/* Illustration area */}
      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE] flex items-center justify-center text-4xl
                      group-hover:from-[#DBEAFE] group-hover:to-[#BFDBFE] transition-all duration-300">
        {emoji}
      </div>
      <div>
        <h3 className="text-sm font-bold text-[#0F172A] mb-1 group-hover:text-[#2563EB] transition-colors duration-300">
          {title}
        </h3>
        <p className="text-xs text-[#64748B] leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

export default function Freelancer({ onNavigate }: FreelancerProps) {

  const benefits = [
    { emoji: '🎓', title: 'Experience Certificate', desc: 'Get a recognized experience certificate after successful completion.' },
    { emoji: '📅', title: 'Duration – 4 Months',   desc: 'Program duration is 4 months with flexible learning structure.' },
    { emoji: '🕐', title: 'Flexible Timings',      desc: 'Learn and work at your convenience with flexible timings.' },
    { emoji: '🏠', title: 'Work From Home',        desc: 'Complete the program from the comfort of your home.' },
    { emoji: '📚', title: 'Training – 20 Hours',   desc: '20 hours of structured training from industry professionals.' },
    { emoji: '👥', title: 'Work With IIT/NIT Team', desc: 'Work on live projects guided by IIT/NIT experts and mentors.' },
    { emoji: '🏢', title: 'Industry Exposure',     desc: 'Gain real-world exposure and experience in industrial projects.' },
    { emoji: '📩', title: 'Offer Letter',          desc: 'Receive an offer letter based on performance and project evaluation.' },
  ];

  const stats = [
    { value: '500+', label: 'Students Trained',  icon: <Users    className="w-6 h-6" /> },
    { value: '100+', label: 'Live Projects',      icon: <Briefcase className="w-6 h-6" /> },
    { value: '95%',  label: 'Completion Rate',    icon: <CheckCircle2 className="w-6 h-6" /> },
    { value: '4',    label: 'Months Program',     icon: <Calendar  className="w-6 h-6" /> },
    { value: '20',   label: 'Hours Training',     icon: <Clock     className="w-6 h-6" /> },
    { value: '⭐',   label: 'Industry Mentorship', icon: <Star     className="w-6 h-6" /> },
  ];

  const checkList = [
    'Freelancer Registration Fee ₹5000 (Registration Fee Includes)',
    'Experience Certificate',
    'Duration – 4M (Flexible Timings)',
    'Work from Home',
    'Training 20hrs',
    'Working With Team from IIT/NIT',
    'Industry Exposure',
    'Offer Letter',
  ];

  return (
    <div className="min-h-screen bg-white text-[#475569]">

      {/* ══════════════════════════════════════════════════════
          HERO SECTION
          ══════════════════════════════════════════════════════ */}
      <section
        className="relative pt-28 pb-20 overflow-hidden"
        style={{ background: 'linear-gradient(145deg, #EEF4FF 0%, #F3F8FF 50%, #FAFCFF 100%)' }}
      >
        {/* Dotted background */}
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="fdots" x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
                <circle cx="1.5" cy="1.5" r="1" fill="#2563EB" fillOpacity="0.2" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#fdots)" />
          </svg>
        </div>

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

            {/* ── Left copy ── */}
            <div className="lg:col-span-5 space-y-6">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E2E8F0] shadow-sm
                              hover:border-[#2563EB]/50 hover:shadow-[0_0_14px_rgba(37,99,235,0.12)] transition-all duration-300">
                <GraduationCap size={13} className="text-[#2563EB]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">Freelancer Program</span>
              </div>

              {/* Heading */}
              <div>
                <h1 className="text-6xl md:text-7xl font-black text-[#2563EB] leading-none tracking-tight">
                  Freelancer
                </h1>
                <p className="text-xl md:text-2xl font-bold text-[#0F172A] mt-2 leading-snug">
                  Freelancer Program
                </p>
              </div>

              {/* Sub description */}
              <p className="text-base text-[#475569] leading-relaxed max-w-lg">
                Join our 4-month freelancer program and build real-world experience by working on live projects from
                the comfort of your home.
              </p>

              {/* Benefits checklist */}
              <div className="space-y-1.5">
                <p className="text-sm font-bold text-[#0F172A] mb-3">Benefits For Students:</p>
                {checkList.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 group hover:translate-x-1 transition-transform duration-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-200" />
                    <span className="text-sm text-[#475569] group-hover:text-[#0F172A] transition-colors duration-200">{item}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="pt-2">
                <Button
                  size="lg"
                  className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold px-8 py-6 rounded-xl
                             shadow-[0_4px_14px_rgba(37,99,235,0.30)] hover:shadow-[0_6px_22px_rgba(37,99,235,0.42)]
                             hover:scale-[1.04] active:scale-[0.97] transition-all duration-300 flex items-center gap-2 text-base"
                  onClick={() => onNavigate('contact')}
                >
                  Apply Now
                  <ArrowRight size={17} strokeWidth={2.5} />
                </Button>
              </div>
            </div>

            {/* ── Right illustration + floating cards ── */}
            <div className="lg:col-span-7 relative" style={{ minHeight: 440 }}>
              <div className="relative mx-auto" style={{ maxWidth: 560 }}>

                {/* Main student image */}
                <img
                  src="/freelancer_hero.png"
                  alt="Student Freelancer – working on laptop from home"
                  className="w-full h-auto object-contain select-none relative z-10"
                  style={{ filter: 'drop-shadow(0 20px 40px rgba(37,99,235,0.10))' }}
                />

                {/* Floating cards */}
                <HeroFloatCard
                  icon={<Home size={17} className="text-[#2563EB]" />}
                  title="Work From Home"
                  sub="Work from anywhere with comfort"
                  style={{ top: '5%', right: '2%', animationDelay: '0s' }}
                />
                <HeroFloatCard
                  icon={<Clock size={17} className="text-[#2563EB]" />}
                  title="Flexible Timings"
                  sub="Learn and work as per your convenience"
                  style={{ top: '22%', left: '2%', animationDelay: '0.7s' }}
                />
                <HeroFloatCard
                  icon={<Award size={17} className="text-[#2563EB]" />}
                  title="Experience Certificate"
                  sub="Get recognized for your skills"
                  style={{ top: '8%', left: '28%', animationDelay: '1.3s' }}
                />
                <HeroFloatCard
                  icon={<Building2 size={17} className="text-[#2563EB]" />}
                  title="Industry Exposure"
                  sub="Gain real-world industry experience"
                  style={{ top: '44%', left: '0%', animationDelay: '1.8s' }}
                />
                <HeroFloatCard
                  icon={<GraduationCap size={17} className="text-[#2563EB]" />}
                  title="IIT/NIT Mentorship"
                  sub="Learn from experts and professionals"
                  style={{ bottom: '10%', right: '2%', animationDelay: '0.4s' }}
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          BENEFITS FOR STUDENTS SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center mb-14 space-y-3">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] tracking-tight">Benefits For Students</h2>
            <div className="w-16 h-1 bg-[#2563EB] rounded-full mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <BenefitCard key={i} emoji={b.emoji} icon={null} title={b.title} desc={b.desc} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          STATISTICS STRIP
          ══════════════════════════════════════════════════════ */}
      <section className="py-14" style={{ background: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 50%, #3B82F6 100%)' }}>
        <div className="container">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
            {stats.map((st, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center text-white space-y-2 group
                           hover:scale-[1.08] transition-transform duration-300 cursor-default"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center
                                group-hover:bg-white/25 transition-colors duration-300">
                  {st.icon}
                </div>
                <div className="text-2xl font-black tracking-tight">{st.value}</div>
                <div className="text-xs font-semibold text-blue-100 leading-tight text-center">{st.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CTA SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-20 bg-[#F8FAFF]">
        <div className="container">
          <div
            className="relative bg-white border border-[#E2E8F0] rounded-3xl shadow-lg overflow-hidden
                       flex flex-col lg:flex-row items-center gap-8 px-8 md:px-14 py-12
                       hover:border-[#2563EB]/30 hover:shadow-[0_20px_50px_rgba(37,99,235,0.08)] transition-all duration-500"
          >
            {/* Dotted ring decoration */}
            <div className="absolute -top-8 -right-8 w-48 h-48 rounded-full border-2 border-dashed border-[#DBEAFE] opacity-60 pointer-events-none" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full border-2 border-dashed border-[#DBEAFE] opacity-40 pointer-events-none" />

            {/* Left student */}
            <div className="shrink-0 hidden lg:block">
              <img
                src="/freelancer_hero.png"
                alt="Student celebrating achievement"
                className="w-48 h-48 object-cover rounded-2xl"
                style={{ filter: 'drop-shadow(0 10px 20px rgba(37,99,235,0.12))' }}
              />
            </div>

            {/* Center text */}
            <div className="flex-1 text-center lg:text-left space-y-5 relative z-10">
              <h2 className="text-2xl md:text-4xl font-black text-[#0F172A] leading-tight tracking-tight">
                Start Your Freelancer Journey Today!
              </h2>
              <p className="text-sm md:text-base text-[#475569] leading-relaxed max-w-xl">
                Gain practical experience, industry mentorship, and career-ready skills through our structured
                freelancer program.
              </p>
              <div className="flex justify-center lg:justify-start">
                <Button
                  size="lg"
                  className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold px-8 py-6 rounded-xl
                             shadow-[0_4px_14px_rgba(37,99,235,0.30)] hover:shadow-[0_6px_22px_rgba(37,99,235,0.42)]
                             hover:scale-[1.05] active:scale-[0.97] transition-all duration-300 flex items-center gap-2 text-base"
                  onClick={() => onNavigate('contact')}
                >
                  Apply Now
                  <ArrowRight size={17} strokeWidth={2.5} />
                </Button>
              </div>
            </div>

            {/* Right trophy */}
            <div className="shrink-0 hidden lg:block">
              <img
                src="/freelancer_trophy.png"
                alt="Career Growth Trophy"
                className="w-44 h-44 object-contain"
                style={{ filter: 'drop-shadow(0 10px 24px rgba(37,99,235,0.12))' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          MINI FOOTER STRIP
          ══════════════════════════════════════════════════════ */}
      <section className="py-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)' }}>
        {/* World map dots */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="wmap" x="0" y="0" width="18" height="18" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="0.8" fill="#60A5FA" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#wmap)" />
          </svg>
        </div>
        <div className="container relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-white/40 text-sm text-center md:text-left">
            Exposys Data Labs Freelancer Program
          </div>
          <div className="text-center space-y-1">
            <div className="text-white font-black text-lg tracking-wider">EXPOSYS DATA LABS</div>
            <div className="flex items-center justify-center gap-1.5 text-blue-300 text-sm">
              <MapPin className="w-3.5 h-3.5" />
              <span>Bangaluru - India</span>
            </div>
          </div>
          <div className="text-white/40 text-sm text-center md:text-right">
            © 2026 All Rights Reserved
          </div>
        </div>
      </section>

    </div>
  );
}
