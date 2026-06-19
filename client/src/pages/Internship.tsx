import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  CheckCircle2, Clock, Award, Briefcase, Users, ArrowRight,
  ChevronLeft, ChevronRight, BookOpen, UserCheck, Play, Send, Sparkles, LogIn
} from 'lucide-react';
import { internshipApi } from '@/services/api';
import { toast } from 'sonner';

/* ═══════════════════════════════════════════════════════════
   DESIGN TOKENS — Google Students / Microsoft Careers inspired Purple & Deep Navy theme
   ═══════════════════════════════════════════════════════════ */
const T = {
  primary:      '#6D5EF4', // Professional Purple
  secondary:    '#7C3AED', // Electric Violet
  navy:         '#0A1F44', // Deep Navy
  bg:           '#F8FAFC', // Main background
  sectionBg:    '#FFFFFF', // Alternate background
  softBg:       '#F3F4F6', // Soft Background
  headings:     '#0F172A',
  bodyText:     '#475569',
  mutedText:    '#64748B',
  border:       '#E2E8F0',
  radius:       18,
  shadow:       '0 10px 30px rgba(109,94,244,0.03)',
  shadowLg:     '0 20px 40px rgba(10,31,68,0.06)',
} as const;

interface InternshipProps {
  onNavigate: (section: string) => void;
}

export default function Internship({ onNavigate }: InternshipProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    education: '',
    domain: 'AI',
    duration: '1-3 months',
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeFile) {
      toast.error('Please upload your resume.');
      return;
    }

    setIsPending(true);
    try {
      await internshipApi.apply({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        education: formData.education,
        domain: formData.domain,
        duration: formData.duration,
        resume: resumeFile,
      });
      toast.success('Application submitted successfully!');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        education: '',
        domain: 'AI',
        duration: '1-3 months',
      });
      setResumeFile(null);
      const fileInput = document.getElementById('internship-resume-input') as HTMLInputElement;
      if (fileInput) {
        fileInput.value = '';
      }
    } catch (error: any) {
      console.error(error);
      const errMsg = error.response?.data?.message || 'Failed to submit application. Please try again.';
      toast.error(errMsg);
    } finally {
      setIsPending(false);
    }
  };

  const domains = ['AI', 'Machine Learning', 'Data Science', 'Blockchain', 'IoT', 'NLP', 'Image Processing', 'Cloud Computing'];
  const durations = ['1 Week', '1-3 months', '3-6 months'];

  const benefits = [
    {
      icon: Award,
      title: 'Internship Certificate',
      desc: 'Recognized industry credential verifying completed project builds and key capabilities.',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: Briefcase,
      title: 'Real-Time Projects',
      desc: 'Work on actual commercial requirements and scale applications deployed in production environments.',
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: CheckCircle2,
      title: 'Placement Opportunity',
      desc: 'Get fast-tracked to full-time interviews or receive recommendations based on your execution metrics.',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: Clock,
      title: 'Industry Exposure',
      desc: 'Participate in team daily standups, technical design sprints, and direct mentor sessions.',
      image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600&q=80'
    },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Application',
      sub1: 'Submit Resume',
      sub2: 'Profile Verification',
      desc: 'Complete our online application and share your resume to initiate profile review.',
      icon: Send
    },
    {
      step: '02',
      title: 'Mini Project',
      sub1: 'Practical Assignment',
      sub2: 'Skill Evaluation',
      desc: 'Build a short technical coding prototype to demonstrate hands-on software logic.',
      icon: Play
    },
    {
      step: '03',
      title: 'Evaluation',
      sub1: 'Technical Review',
      sub2: 'Feedback Session',
      desc: 'Receive direct developer code assessment and insights on code modularity.',
      icon: UserCheck
    },
    {
      step: '04',
      title: 'Internship Begins',
      sub1: 'Project Allocation',
      sub2: 'Mentor Assignment',
      desc: 'Get onboarded to active engineering slack channels, project branches, and start coding!',
      icon: LogIn
    }
  ];

  const testimonials = [
    {
      name: 'Sneha Rao',
      college: 'RV College of Engineering',
      feedback: 'The internship program exposed me to actual CI/CD pipelines and production deployments. Working directly under a senior architect helped me bridge the gap between classroom theory and real enterprise development.',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&h=200&q=80'
    },
    {
      name: 'Aditya Patel',
      college: 'PES University',
      feedback: 'Collaborating on deep learning tasks during my AI internship gave me strong portfolio credentials. The code review sessions taught me how to write highly modular, production-ready TypeScript.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80'
    }
  ];

  const stats = [
    { value: '1200+', label: 'Students Trained' },
    { value: '500+', label: 'Internship Completions' },
    { value: '94%', label: 'Placement Assistance' },
    { value: '25+', label: 'Industry Mentors' }
  ];

  const scrollToApply = () => {
    const section = document.getElementById('apply-form-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full font-sans antialiased text-[#475569] bg-[#F8FAFC]">
      {/* ══════════════════════════════════════════════════════
          HERO SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#F8FAFC] py-20 border-b border-[#E2E8F0]">
        {/* Soft abstract blobs & glowing lights */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute rounded-full blur-3xl animate-float"
            style={{ width: 600, height: 600, background: 'rgba(109,94,244,0.06)', top: '-15%', left: '-5%' }} />
          <div className="absolute rounded-full blur-3xl animate-float"
            style={{ width: 500, height: 500, background: 'rgba(124,58,237,0.06)', bottom: '10%', right: '-5%', animationDelay: '3s' }} />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left side text column */}
            <div className="lg:col-span-6 space-y-8 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full"
                style={{ background: 'rgba(109,94,244,0.06)', border: `1.5px solid rgba(109,94,244,0.15)` }}>
                <Sparkles size={14} className="text-[#6D5EF4] animate-pulse" />
                <span className="text-[11px] font-bold tracking-widest uppercase text-[#6D5EF4]">
                  Internship Program
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-[#0F172A]">
                Launch Your Career
                <br />
                <span className="bg-gradient-to-r from-[#6D5EF4] to-[#7C3AED] bg-clip-text text-transparent">With Industry Leaders</span>
              </h1>

              <p className="text-[1.05rem] leading-relaxed max-w-xl text-[#475569]">
                Launch your career with real-world projects, industry mentorship, and hands-on experience in emerging technologies. Build the skill credentials that Fortune 500 tech firms seek.
              </p>

              {/* Feature Badges with thick border hover animation */}
              <div className="grid grid-cols-2 gap-3 max-w-md pt-2">
                {[
                  { name: 'Learn From Experts', icon: Users },
                  { name: 'Build Real Projects', icon: Briefcase },
                  { name: 'Grow Your Career', icon: Sparkles },
                  { name: 'Secure Future Opportunities', icon: CheckCircle2 }
                ].map((badge, idx) => {
                  const Icon = badge.icon;
                  return (
                    <div key={idx}
                      className="group relative flex items-center gap-2 px-4 py-3 bg-white border border-[#E2E8F0] transition-all duration-300 hover:shadow-md cursor-pointer"
                      style={{ borderRadius: 12 }}>
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[12px] pointer-events-none"
                        style={{ border: `2px solid ${T.primary}` }} />
                      <Icon size={14} className="text-[#6D5EF4] transition-transform duration-300 group-hover:scale-110" />
                      <span className="text-[11.5px] font-bold text-[#0F172A]">{badge.name}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button size="lg"
                  className="group text-white font-semibold px-8 py-6 text-[0.95rem] shadow-lg shadow-purple-500/20 hover:scale-[1.02] transition-all duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${T.primary}, ${T.secondary})`,
                    borderRadius: 12,
                  }}
                  onClick={scrollToApply}>
                  Apply Now
                  <ArrowRight size={15} className="ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                </Button>
                <Button size="lg" variant="outline"
                  className="group font-semibold px-8 py-6 text-[0.95rem] hover:bg-slate-50 hover:scale-[1.02] transition-all duration-300"
                  style={{
                    background: '#FFFFFF', color: T.headings,
                    border: `1.5px solid ${T.border}`, borderRadius: 12,
                  }}
                  onClick={scrollToApply}>
                  Explore Domains
                  <BookOpen size={15} className="ml-2 group-hover:scale-110 transition-transform duration-300" />
                </Button>
              </div>
            </div>

            {/* Right side Image & Floating Cards */}
            <div className="lg:col-span-6 relative animate-scale-in" style={{ animationDelay: '0.15s' }}>
              <div className="relative mx-auto max-w-[500px]">
                {/* Floating metrics */}
                <div className="absolute -left-8 top-12 z-20 bg-white/95 backdrop-blur px-5 py-3.5 rounded-2xl border border-[#E2E8F0] shadow-xl flex items-center gap-3 animate-float">
                  <div className="p-2.5 bg-purple-50 rounded-xl">
                    <Users size={18} className="text-[#6D5EF4]" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Placement Support</div>
                    <div className="text-xs font-bold text-slate-800">94% Success Rate</div>
                  </div>
                </div>

                <div className="absolute -right-8 top-1/2 z-20 bg-white/95 backdrop-blur px-5 py-3.5 rounded-2xl border border-[#E2E8F0] shadow-xl flex items-center gap-3 animate-float" style={{ animationDelay: '1.5s' }}>
                  <div className="p-2.5 bg-violet-50 rounded-xl">
                    <Briefcase size={18} className="text-[#7C3AED]" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Mentors</div>
                    <div className="text-xs font-bold text-slate-800">25+ Tech Experts</div>
                  </div>
                </div>

                {/* Main Office Image */}
                <div className="rounded-[24px] overflow-hidden border-4 border-white shadow-2xl relative">
                  <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=80"
                    alt="Intern Collaboration" className="w-full h-[380px] object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          WHY JOIN OUR INTERNSHIP SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white border-b border-[#E2E8F0]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-4">Why Join Our Internship?</h2>
            <p className="text-slate-500">Accelerate your software capabilities and secure placement roadmap credentials.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div key={idx}
                  className="group relative bg-[#FFFFFF] border border-[#E2E8F0] p-5 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
                  style={{
                    borderRadius: 20,
                    boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                  }}>
                  {/* Thick border on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[20px] pointer-events-none"
                    style={{ border: `2px solid ${T.primary}` }} />

                  <div className="space-y-4">
                    {/* Visual image */}
                    <div className="w-full h-36 rounded-xl overflow-hidden border border-slate-100 shrink-0">
                      <img src={feat.image} alt={feat.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-purple-50/50 text-[#6D5EF4]">
                        <Icon size={18} strokeWidth={1.8} />
                      </div>
                      <h3 className="text-base font-bold text-[#0F172A]">{feat.title}</h3>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed min-h-[48px]">{feat.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          PROGRAM DETAILS SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#F3F4F6] border-b border-[#E2E8F0]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-4">Program Details</h2>
            <p className="text-slate-500">Key metrics, processes, and applicant criteria for the upcoming intake cohort.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-[20px] border border-[#E2E8F0] shadow-sm space-y-4">
              <div className="p-3 bg-purple-50 rounded-xl w-fit text-[#6D5EF4]">
                <Clock size={24} />
              </div>
              <h3 className="text-lg font-bold text-[#0F172A]">Duration</h3>
              <p className="text-sm text-slate-500">Flexible engagements spanning: </p>
              <div className="text-xl font-extrabold text-[#0F172A]">1 Week – 6 Months</div>
            </div>

            <div className="bg-white p-8 rounded-[20px] border border-[#E2E8F0] shadow-sm space-y-4">
              <div className="p-3 bg-violet-50 rounded-xl w-fit text-[#7C3AED]">
                <CheckCircle2 size={24} />
              </div>
              <h3 className="text-lg font-bold text-[#0F172A]">Process</h3>
              <ul className="space-y-2 text-xs text-slate-500">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6D5EF4]" />
                  Mini Project Assignment
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6D5EF4]" />
                  Report Submission Scopes
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6D5EF4]" />
                  Final Evaluation & Verification
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-[20px] border border-[#E2E8F0] shadow-sm space-y-4">
              <div className="p-3 bg-blue-50 rounded-xl w-fit text-[#2563EB]">
                <Users size={24} />
              </div>
              <h3 className="text-lg font-bold text-[#0F172A]">Eligibility</h3>
              <p className="text-sm text-slate-500">Open to students pursuing degrees: </p>
              <div className="text-sm font-bold text-slate-700">BCA, MCA, B.Tech, M.Tech, MBA, Ph.D</div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          INTERNSHIP PROCESS TIMELINE FLOW
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white border-b border-[#E2E8F0]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-4">Internship Process</h2>
            <p className="text-slate-500">Our seamless application-to-onboarding milestone workflow.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto relative">
            {/* Connecting Timeline Line */}
            <div className="hidden md:block absolute top-12 left-1/8 right-1/8 h-0.5 bg-[#E2E8F0] z-0" />

            {processSteps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx}
                  className="group relative bg-[#F8FAFC] border border-[#E2E8F0] p-6 hover:bg-white hover:shadow-xl transition-all duration-300 z-10 flex flex-col justify-between"
                  style={{ borderRadius: 16 }}>
                  {/* Thick outline border hover highlight */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[16px] pointer-events-none"
                    style={{ border: `2.5px solid ${T.primary}` }} />

                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <div className="w-12 h-12 bg-white rounded-full border border-slate-100 flex items-center justify-center text-[#6D5EF4] shadow-sm group-hover:bg-[#6D5EF4] group-hover:text-white transition-colors duration-300">
                        <Icon size={20} />
                      </div>
                      <span className="text-2xl font-black text-slate-200 group-hover:text-[#6D5EF4] transition-colors">{item.step}</span>
                    </div>

                    <h3 className="text-lg font-bold text-[#0F172A] mb-1">{item.title}</h3>
                    <div className="text-[10px] text-[#6D5EF4] font-bold uppercase tracking-wider mb-3 flex flex-wrap gap-1">
                      <span>{item.sub1}</span>
                      <span className="text-slate-300">•</span>
                      <span>{item.sub2}</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          APPLICATION FORM SECTION
          ══════════════════════════════════════════════════════ */}
      <section id="apply-form-section" className="py-24 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left side Workspace Photo */}
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-3xl font-extrabold text-[#0F172A]">Start Your Application</h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                Take the first step toward career acceleration. Submit your domain interests, education criteria, and developer resume to our evaluation board.
              </p>
              <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-md">
                <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80"
                  alt="Students Working" className="w-full h-64 object-cover" />
              </div>
            </div>

            {/* Right side Application Form */}
            <div className="lg:col-span-7">
              <Card className="p-8 border border-[#E2E8F0] bg-white rounded-[20px] shadow-sm">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Full Name *</label>
                      <Input
                        type="text"
                        placeholder="Your name"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        required
                        className="rounded-lg border-slate-200 focus:border-[#6D5EF4]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Email *</label>
                      <Input
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="rounded-lg border-slate-200 focus:border-[#6D5EF4]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Phone *</label>
                      <Input
                        type="tel"
                        placeholder="+91 XXXXXXXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        className="rounded-lg border-slate-200 focus:border-[#6D5EF4]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Education *</label>
                      <Input
                        type="text"
                        placeholder="e.g., B.Tech CSE"
                        value={formData.education}
                        onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                        required
                        className="rounded-lg border-slate-200 focus:border-[#6D5EF4]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Domain *</label>
                      <select
                        value={formData.domain}
                        onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-background text-sm focus:border-[#6D5EF4] outline-none"
                        required
                      >
                        {domains.map((domain) => (
                          <option key={domain} value={domain}>
                            {domain}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Duration *</label>
                      <select
                        value={formData.duration}
                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-background text-sm focus:border-[#6D5EF4] outline-none"
                        required
                      >
                        {durations.map((dur) => (
                          <option key={dur} value={dur}>
                            {dur}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Upload Resume (PDF, DOC, DOCX) *</label>
                    <Input
                      id="internship-resume-input"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => {
                        if (e.target.files && e.target.files.length > 0) {
                          setResumeFile(e.target.files[0]);
                        }
                      }}
                      required
                      className="cursor-pointer rounded-lg border-slate-200"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full text-white font-semibold py-6 shadow-lg shadow-purple-500/10 hover:scale-[1.01] transition-transform duration-300"
                    style={{
                      background: `linear-gradient(135deg, ${T.primary}, ${T.secondary})`,
                      borderRadius: 10,
                    }}
                    disabled={isPending}
                  >
                    {isPending ? 'Submitting...' : 'Submit Application'}
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          STATISTICS SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white border-b border-[#E2E8F0]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center space-y-1">
                <div className="text-4xl md:text-5xl font-black text-[#6D5EF4]">{stat.value}</div>
                <div className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          TESTIMONIALS SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-[#0F172A] mb-2">Student Success Stories</h2>
            <p className="text-sm text-slate-500">Read what our engineering cohort alumni say about their growth experience.</p>
          </div>

          <div className="relative bg-white rounded-3xl p-8 md:p-12 border border-[#E2E8F0] shadow-sm">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-24 h-24 rounded-full overflow-hidden shrink-0 border-2 border-[#6D5EF4]/20 shadow-md">
                <img src={testimonials[activeTestimonial].image} alt={testimonials[activeTestimonial].name} className="w-full h-full object-cover" />
              </div>
              <div className="space-y-4 text-center md:text-left">
                <p className="text-sm italic leading-relaxed text-[#475569]">"{testimonials[activeTestimonial].feedback}"</p>
                <div>
                  <h4 className="font-bold text-[#0F172A]">{testimonials[activeTestimonial].name}</h4>
                  <p className="text-xs text-[#6D5EF4] font-semibold">{testimonials[activeTestimonial].college}</p>
                </div>
              </div>
            </div>

            {/* Slider Navigation */}
            <div className="flex justify-end gap-2 mt-8 md:-mt-4 relative md:absolute bottom-8 right-12">
              <button onClick={() => setActiveTestimonial((activeTestimonial - 1 + testimonials.length) % testimonials.length)}
                className="p-2.5 rounded-full border border-slate-100 hover:bg-slate-50 transition-colors shadow-sm text-slate-600 bg-white">
                <ChevronLeft size={16} />
              </button>
              <button onClick={() => setActiveTestimonial((activeTestimonial + 1) % testimonials.length)}
                className="p-2.5 rounded-full border border-slate-100 hover:bg-slate-50 transition-colors shadow-sm text-slate-600 bg-white">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CTA SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-br from-[#0A1F44] to-[#122e5c] text-white">
        {/* Connection lines background */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        <div className="container relative z-10 mx-auto px-4 md:px-8 text-center max-w-3xl space-y-8">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Start Your Professional Journey Today</h2>
          <p className="text-sm text-slate-300 leading-relaxed max-w-xl mx-auto">
            Join our internship program and gain industry-ready skills through real-world projects and expert mentorship.
          </p>
          <div className="pt-4">
            <Button size="lg"
              className="group text-[#6D5EF4] font-bold px-8 py-6 text-sm hover:bg-slate-50 bg-white hover:scale-105 transition-all duration-300"
              style={{ borderRadius: 12 }}
              onClick={scrollToApply}>
              Apply for Internship
              <ArrowRight size={15} className="ml-2 group-hover:translate-x-2 transition-transform duration-300" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

