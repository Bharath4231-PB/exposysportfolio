import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Briefcase, MapPin, CheckCircle2, DollarSign, Heart, Clock,
  Laptop, Sparkles, Wrench, BookOpen, Folder, TrendingUp, Users,
  ArrowRight, Star, Zap, Globe, Award, Upload, ChevronRight,
  Code2, Palette, Monitor, GraduationCap, Target, Lightbulb
} from 'lucide-react';
import { useState } from 'react';
import { careerApi } from '@/services/api';
import { toast } from 'sonner';

interface CareersProps {
  onNavigate: (section: string) => void;
}

/* ── benefit icon helper ───────────────────────────────── */
const getBenefitIcon = (benefit: string) => {
  const l = benefit.toLowerCase();
  if (l.includes('salary'))                               return <DollarSign  size={15} className="text-[#6D5EF4]" />;
  if (l.includes('health') || l.includes('insurance'))   return <Heart        size={15} className="text-[#6D5EF4]" />;
  if (l.includes('hours') || l.includes('flexible'))     return <Clock        size={15} className="text-[#6D5EF4]" />;
  if (l.includes('remote') || l.includes('home'))        return <Laptop       size={15} className="text-[#6D5EF4]" />;
  if (l.includes('creative') || l.includes('freedom'))   return <Sparkles     size={15} className="text-[#6D5EF4]" />;
  if (l.includes('tools') || l.includes('latest'))       return <Wrench       size={15} className="text-[#6D5EF4]" />;
  if (l.includes('team') || l.includes('collaborative')) return <Users        size={15} className="text-[#6D5EF4]" />;
  if (l.includes('learning') || l.includes('opportunities')) return <BookOpen size={15} className="text-[#6D5EF4]" />;
  if (l.includes('projects'))                            return <Folder       size={15} className="text-[#6D5EF4]" />;
  if (l.includes('growth') || l.includes('career'))     return <TrendingUp   size={15} className="text-[#6D5EF4]" />;
  return <CheckCircle2 size={15} className="text-[#6D5EF4]" />;
};

export default function Careers({ onNavigate }: CareersProps) {

  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '',
    position: 'Software Developer - Python, Django Full Stack',
    experience: '', coverLetter: '',
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeFile) { toast.error('Please upload your resume.'); return; }
    setIsPending(true);
    try {
      await careerApi.apply({ fullName: formData.fullName, email: formData.email, phone: formData.phone, position: formData.position, resume: resumeFile });
      toast.success('Application submitted successfully!');
      setFormData({ fullName: '', email: '', phone: '', position: 'Software Developer - Python, Django Full Stack', experience: '', coverLetter: '' });
      setResumeFile(null);
      const fi = document.getElementById('resume-file-input') as HTMLInputElement;
      if (fi) fi.value = '';
      setSelectedJob(null);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to submit application. Please try again.');
    } finally { setIsPending(false); }
  };

  const jobs = [
    {
      id: 'python-dev',
      icon: <Code2 className="w-5 h-5 text-white" />,
      title: 'Software Developer – Python, Django Full Stack',
      location: 'Bengaluru, India',
      type: 'Full-time',
      color: '#6D5EF4',
      description: 'We are looking for experienced Python developers to build scalable web applications using Django and modern web technologies.',
      responsibilities: ['Design and develop robust REST APIs', 'Build scalable database schemas', 'Collaborate in Agile sprints', 'Code review and mentorship', 'Write clean, documented code'],
      requirements: ['3+ years Python experience', 'Django expertise', 'REST API development', 'PostgreSQL/MySQL', 'Git proficiency'],
      skills: ['Python', 'Django', 'REST APIs', 'SQL', 'Docker', 'Git'],
      benefits: ['Competitive salary', 'Health insurance', 'Flexible hours', 'Remote work options'],
    },
    {
      id: '3d-animator',
      icon: <Palette className="w-5 h-5 text-white" />,
      title: 'Designer – 3D Animator',
      location: 'Bengaluru, India',
      type: 'Full-time',
      color: '#2563EB',
      description: 'Create stunning 3D animations and visual effects for our cutting-edge AI, Robotics, and Blockchain projects.',
      responsibilities: ['Create 3D models and animations', 'VFX for product demos', 'Motion graphics for marketing', 'Collaborate with product team', 'Deliver high-quality renders'],
      requirements: ['5+ years 3D animation experience', 'Blender/Maya proficiency', 'VFX knowledge', 'Motion graphics', 'Portfolio required'],
      skills: ['Blender', 'Maya', 'After Effects', 'Cinema 4D', 'VFX', 'Motion Graphics'],
      benefits: ['Competitive salary', 'Creative freedom', 'Latest tools', 'Collaborative team'],
    },
    {
      id: 'web-dev',
      icon: <Monitor className="w-5 h-5 text-white" />,
      title: 'Web Developer',
      location: 'Bengaluru, India',
      type: 'Full-time',
      color: '#7C3AED',
      description: 'Build modern, responsive web applications using the latest technologies for our global enterprise clients.',
      responsibilities: ['Develop responsive React applications', 'Implement UI/UX designs', 'API integration and testing', 'Performance optimization', 'Cross-browser compatibility'],
      requirements: ['3+ years web development', 'React/Vue expertise', 'TypeScript', 'CSS/Tailwind', 'API integration'],
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'REST APIs', 'Git'],
      benefits: ['Competitive salary', 'Learning opportunities', 'Team projects', 'Career growth'],
    },
  ];

  const whyJoin = [
    {
      icon: <Lightbulb className="w-6 h-6 text-white" />,
      title: 'Innovative Environment',
      desc: 'Work on cutting-edge technologies in AI, Robotics, Blockchain and Advanced Research.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
      color: '#6D5EF4',
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-white" />,
      title: 'Career Growth',
      desc: 'Continuous learning, promotions, and leadership opportunities for every team member.',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=600&q=80',
      color: '#2563EB',
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-white" />,
      title: 'Learning Programs',
      desc: '20+ hours of structured training, workshops and mentorship from IIT/NIT experts.',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80',
      color: '#7C3AED',
    },
    {
      icon: <Target className="w-6 h-6 text-white" />,
      title: 'Impactful Work',
      desc: 'Build products that transform industries and positively impact thousands of lives.',
      image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=600&q=80',
      color: '#3B82F6',
    },
  ];

  const stats = [
    { value: '120+', label: 'Employees', icon: <Users className="w-6 h-6 text-[#6D5EF4]" /> },
    { value: '25+',  label: 'Mentors',   icon: <GraduationCap className="w-6 h-6 text-[#2563EB]" /> },
    { value: '15+',  label: 'Technology Domains', icon: <Globe className="w-6 h-6 text-[#7C3AED]" /> },
    { value: '94%',  label: 'Employee Satisfaction', icon: <Star className="w-6 h-6 text-[#3B82F6]" /> },
  ];

  const cultureImages = [
    { src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80', label: 'Team Collaboration' },
    { src: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80', label: 'Innovation Lab' },
    { src: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=600&q=80', label: 'Mentorship Sessions' },
    { src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=80', label: 'Workshops' },
    { src: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=600&q=80', label: 'Hackathons' },
  ];

  const selectedJobData = jobs.find(j => j.id === selectedJob);

  return (
    <div className="min-h-screen bg-white text-[#475569]">

      {/* ═══════════════════════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════════════════════ */}
      <section className="relative min-h-[72vh] flex items-center overflow-hidden pt-20 pb-16">

        {/* Background workplace image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
            alt="Modern tech office"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/80 via-[#1E1B4B]/70 to-[#0F172A]/60" />
        </div>

        {/* Floating glow blobs */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-[#6D5EF4]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-[#2563EB]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* ── Left copy ── */}
            <div className="lg:col-span-6 space-y-7">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20
                              hover:bg-white/20 hover:border-white/40 transition-all duration-300">
                <span className="w-2 h-2 rounded-full bg-[#6D5EF4] animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-white">We Are Hiring</span>
              </div>

              {/* Headline */}
              <div>
                <h1 className="text-6xl md:text-7xl font-black leading-none tracking-tight"
                    style={{ background: 'linear-gradient(135deg,#A78BFA,#6D5EF4,#3B82F6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  Careers
                </h1>
                <p className="text-xl md:text-2xl font-bold text-white mt-3 leading-snug">
                  Join Our Team and Help Build the<br className="hidden md:inline" /> Future of Technology
                </p>
              </div>

              <p className="text-base text-white/80 leading-relaxed max-w-lg">
                Work alongside talented engineers, researchers, designers, and innovators. Build impactful products and accelerate your professional growth.
              </p>

              <div className="flex flex-wrap gap-4 pt-1">
                <Button
                  size="lg"
                  className="font-bold px-8 py-6 rounded-xl text-white hover:scale-[1.04] active:scale-[0.97] transition-all duration-300 flex items-center gap-2"
                  style={{ background: 'linear-gradient(135deg,#6D5EF4,#2563EB)', boxShadow: '0 4px 18px rgba(109,94,244,0.35)' }}
                  onClick={() => document.getElementById('open-positions')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Explore Open Roles <ArrowRight size={16} strokeWidth={2.5} />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 backdrop-blur-md text-white border-white/25 hover:bg-white/20 hover:border-white/50
                             hover:scale-[1.04] active:scale-[0.97] transition-all duration-300 font-bold px-8 py-6 rounded-xl"
                  onClick={() => document.getElementById('why-join')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Learn About Culture
                </Button>
              </div>
            </div>

            {/* ── Right floating cards ── */}
            <div className="lg:col-span-6 hidden lg:grid grid-cols-2 gap-4">
              {[
                { icon: <TrendingUp className="w-5 h-5 text-[#6D5EF4]" />, title: 'Career Growth', sub: 'Promotion & leadership tracks' },
                { icon: <BookOpen   className="w-5 h-5 text-[#2563EB]" />, title: 'Learning Opportunities', sub: '20+ training hours/year' },
                { icon: <Lightbulb  className="w-5 h-5 text-[#7C3AED]" />, title: 'Innovative Environment', sub: 'AI, Robotics, Blockchain' },
                { icon: <Target     className="w-5 h-5 text-[#3B82F6]" />, title: 'Make a Difference', sub: 'Impact thousands of lives' },
              ].map((card, i) => (
                <div
                  key={i}
                  className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 flex flex-col gap-3
                             hover:bg-white/20 hover:border-white/40 hover:scale-[1.03] hover:shadow-[0_8px_25px_rgba(109,94,244,0.2)]
                             transition-all duration-300 cursor-default animate-float"
                  style={{ animationDelay: `${i * 0.4}s` }}
                >
                  <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">{card.icon}</div>
                  <div>
                    <div className="text-sm font-bold text-white">{card.title}</div>
                    <div className="text-xs text-white/70 mt-0.5">{card.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          STATISTICS STRIP
          ═══════════════════════════════════════════════════════ */}
      <section className="py-12 bg-[#F8FAFF] border-y border-[#E2E8F0]">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((st, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-5 bg-white border border-[#E2E8F0] rounded-2xl shadow-sm
                           hover:border-[#6D5EF4] hover:shadow-[0_8px_24px_rgba(109,94,244,0.08)]
                           hover:scale-[1.02] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F5F3FF] flex items-center justify-center shrink-0">{st.icon}</div>
                <div>
                  <div className="text-2xl font-black text-[#0F172A]">{st.value}</div>
                  <div className="text-xs text-[#64748B] font-semibold">{st.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          OPEN POSITIONS
          ═══════════════════════════════════════════════════════ */}
      <section id="open-positions" className="py-24 bg-white">
        <div className="container">
          <div className="text-center mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F3FF] border border-[#E2E8F0]
                            hover:border-[#6D5EF4]/40 hover:shadow-[0_0_10px_rgba(109,94,244,0.1)] transition-all duration-300">
              <span className="text-xs font-bold text-[#6D5EF4] uppercase tracking-widest">Opportunities</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A]">
              Open <span style={{ background: 'linear-gradient(135deg,#6D5EF4,#2563EB)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Positions</span>
            </h2>
            <p className="text-[#475569] max-w-xl mx-auto">Find a role that matches your passion and expertise.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* ── Job list ── */}
            <div className="lg:col-span-1 space-y-4">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  onClick={() => setSelectedJob(job.id)}
                  className={`group cursor-pointer bg-white border rounded-2xl p-5 transition-all duration-300
                    ${selectedJob === job.id
                      ? 'border-[#6D5EF4] shadow-[0_8px_30px_rgba(109,94,244,0.14)] -translate-y-0.5'
                      : 'border-[#E2E8F0] hover:border-[#6D5EF4] hover:shadow-[0_8px_24px_rgba(109,94,244,0.08)] hover:-translate-y-0.5'
                    }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                         style={{ background: `linear-gradient(135deg,${job.color},${job.color}cc)` }}>
                      {job.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className={`font-bold text-sm leading-snug transition-colors duration-300 ${selectedJob === job.id ? 'text-[#6D5EF4]' : 'text-[#0F172A] group-hover:text-[#6D5EF4]'}`}>
                        {job.title}
                      </h3>
                      <div className="mt-2 space-y-1">
                        <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
                          <MapPin size={12} style={{ color: job.color }} />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
                          <Briefcase size={12} style={{ color: job.color }} />
                          {job.type}
                        </div>
                      </div>
                    </div>
                    <ChevronRight size={16} className={`shrink-0 mt-1 transition-all duration-300 ${selectedJob === job.id ? 'text-[#6D5EF4] translate-x-0.5' : 'text-[#94A3B8] group-hover:text-[#6D5EF4] group-hover:translate-x-0.5'}`} />
                  </div>
                </div>
              ))}
            </div>

            {/* ── Job details panel ── */}
            <div className="lg:col-span-2">
              {selectedJobData ? (
                <div className="bg-white border border-[#6D5EF4]/20 rounded-3xl p-8 shadow-[0_8px_30px_rgba(109,94,244,0.06)]
                               hover:shadow-[0_12px_40px_rgba(109,94,244,0.10)] transition-shadow duration-300">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                         style={{ background: `linear-gradient(135deg,${selectedJobData.color},${selectedJobData.color}cc)` }}>
                      {selectedJobData.icon}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-[#0F172A]">{selectedJobData.title}</h2>
                      <div className="flex flex-wrap gap-3 mt-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] bg-[#F8FAFF] px-3 py-1 rounded-full border border-[#E2E8F0]">
                          <MapPin size={11} style={{ color: selectedJobData.color }} /> {selectedJobData.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] bg-[#F8FAFF] px-3 py-1 rounded-full border border-[#E2E8F0]">
                          <Briefcase size={11} style={{ color: selectedJobData.color }} /> {selectedJobData.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-[#475569] leading-relaxed mb-6">{selectedJobData.description}</p>

                  {/* Responsibilities */}
                  <div className="mb-5">
                    <h3 className="text-sm font-bold text-[#0F172A] mb-3">Responsibilities</h3>
                    <ul className="space-y-2">
                      {selectedJobData.responsibilities.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-[#475569]">
                          <CheckCircle2 size={14} className="shrink-0 mt-0.5" style={{ color: selectedJobData.color }} />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skills */}
                  <div className="mb-5">
                    <h3 className="text-sm font-bold text-[#0F172A] mb-3">Required Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedJobData.skills.map((sk, i) => (
                        <span key={i} className="text-xs font-bold px-3 py-1 rounded-full border border-[#E2E8F0] text-[#475569]
                                                  hover:border-[#6D5EF4] hover:text-[#6D5EF4] hover:bg-[#F5F3FF] transition-all duration-200 cursor-default">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Requirements */}
                  <div className="mb-5">
                    <h3 className="text-sm font-bold text-[#0F172A] mb-3">Requirements</h3>
                    <ul className="space-y-2">
                      {selectedJobData.requirements.map((req, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-[#475569]">
                          <Star size={13} className="shrink-0 mt-0.5" style={{ color: selectedJobData.color }} />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefits */}
                  <div className="mb-6">
                    <h3 className="text-sm font-bold text-[#0F172A] mb-3">Benefits</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedJobData.benefits.map((b, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-[#475569] bg-[#F8FAFF] border border-[#E2E8F0] px-3 py-2 rounded-xl
                                               hover:border-[#6D5EF4]/40 hover:bg-[#F5F3FF] transition-all duration-200">
                          {getBenefitIcon(b)}
                          <span className="text-xs font-semibold">{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button
                    size="lg"
                    className="w-full font-bold text-white rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                    style={{ background: 'linear-gradient(135deg,#6D5EF4,#2563EB)', boxShadow: '0 4px 14px rgba(109,94,244,0.3)' }}
                    onClick={() => document.getElementById('apply-form')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Apply Now <ArrowRight size={15} strokeWidth={2.5} className="ml-1" />
                  </Button>
                </div>
              ) : (
                <div className="bg-white border border-[#E2E8F0] rounded-3xl p-10 text-center flex flex-col items-center justify-center min-h-[300px] gap-4
                               hover:border-[#6D5EF4]/30 hover:shadow-[0_8px_24px_rgba(109,94,244,0.06)] transition-all duration-300">
                  <div className="w-16 h-16 rounded-2xl bg-[#F5F3FF] flex items-center justify-center">
                    <Briefcase className="w-7 h-7 text-[#6D5EF4]" />
                  </div>
                  <p className="text-[#64748B] font-semibold">Select a position to view details</p>
                  <p className="text-xs text-[#94A3B8]">Click any job on the left to learn more</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          WHY JOIN EXPOSYS
          ═══════════════════════════════════════════════════════ */}
      <section id="why-join" className="py-24 bg-[#F8FAFF]">
        <div className="container">
          <div className="text-center mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2E8F0]
                            hover:border-[#6D5EF4]/40 hover:shadow-[0_0_10px_rgba(109,94,244,0.1)] transition-all duration-300">
              <span className="text-xs font-bold text-[#6D5EF4] uppercase tracking-widest">Culture</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A]">Why Join Exposys?</h2>
            <p className="text-[#475569] max-w-xl mx-auto">We believe great teams build great products. Here's what makes us different.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyJoin.map((w, i) => (
              <div
                key={i}
                className="group bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-sm
                           hover:border-[#6D5EF4] hover:shadow-[0_15px_35px_rgba(109,94,244,0.10)]
                           hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                {/* Image */}
                <div className="h-44 overflow-hidden relative">
                  <img src={w.image} alt={w.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>
                {/* Content */}
                <div className="p-5 relative flex-1 flex flex-col pt-8">
                  <div className="absolute -top-6 left-5 w-11 h-11 rounded-xl flex items-center justify-center border-2 border-white shadow-md group-hover:scale-110 transition-transform duration-300"
                       style={{ background: `linear-gradient(135deg,${w.color},${w.color}cc)` }}>
                    {w.icon}
                  </div>
                  <h3 className="text-sm font-bold text-[#0F172A] mb-1 group-hover:text-[#6D5EF4] transition-colors duration-300">{w.title}</h3>
                  <p className="text-xs text-[#64748B] leading-relaxed flex-1">{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          COMPANY CULTURE GALLERY
          ═══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F3FF] border border-[#E2E8F0]
                            hover:border-[#6D5EF4]/40 transition-all duration-300">
              <span className="text-xs font-bold text-[#6D5EF4] uppercase tracking-widest">Life at Exposys</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A]">Our Culture in Pictures</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {cultureImages.map((img, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] aspect-square
                           hover:border-[#6D5EF4] hover:shadow-[0_10px_24px_rgba(109,94,244,0.12)]
                           hover:scale-[1.03] transition-all duration-300"
              >
                <img src={img.src} alt={img.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#6D5EF4]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <span className="text-xs font-bold text-white">{img.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          APPLICATION FORM
          ═══════════════════════════════════════════════════════ */}
      <section id="apply-form" className="py-24 bg-[#F8FAFF]">
        <div className="container max-w-3xl">
          <div className="text-center mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2E8F0]
                            hover:border-[#6D5EF4]/40 transition-all duration-300">
              <span className="text-xs font-bold text-[#6D5EF4] uppercase tracking-widest">Applications</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A]">
              Apply for{' '}
              <span style={{ background: 'linear-gradient(135deg,#6D5EF4,#2563EB)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Position
              </span>
            </h2>
            <p className="text-[#475569]">Fill in your details and we'll get back to you within 3 business days.</p>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-3xl p-8 md:p-10 shadow-sm
                         hover:border-[#6D5EF4]/30 hover:shadow-[0_20px_50px_rgba(109,94,244,0.06)] transition-all duration-500">
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-[#0F172A]">Full Name <span className="text-[#6D5EF4]">*</span></label>
                  <Input
                    type="text" placeholder="Your name" value={formData.fullName} required
                    onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                    className="rounded-xl border-[#E2E8F0] focus:border-[#6D5EF4] focus:ring-[#6D5EF4]/20 hover:border-[#6D5EF4]/50 transition-all duration-200"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-[#0F172A]">Email <span className="text-[#6D5EF4]">*</span></label>
                  <Input
                    type="email" placeholder="your@email.com" value={formData.email} required
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="rounded-xl border-[#E2E8F0] focus:border-[#6D5EF4] focus:ring-[#6D5EF4]/20 hover:border-[#6D5EF4]/50 transition-all duration-200"
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-[#0F172A]">Phone <span className="text-[#6D5EF4]">*</span></label>
                  <Input
                    type="tel" placeholder="+91 XXXXXXXXXX" value={formData.phone} required
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="rounded-xl border-[#E2E8F0] focus:border-[#6D5EF4] focus:ring-[#6D5EF4]/20 hover:border-[#6D5EF4]/50 transition-all duration-200"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-[#0F172A]">Position <span className="text-[#6D5EF4]">*</span></label>
                  <select
                    value={formData.position} required
                    onChange={e => setFormData({ ...formData, position: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-xl bg-white text-[#0F172A]
                               focus:border-[#6D5EF4] focus:outline-none hover:border-[#6D5EF4]/50 transition-all duration-200"
                  >
                    {jobs.map(j => <option key={j.id} value={j.title}>{j.title}</option>)}
                  </select>
                </div>
              </div>

              {/* Experience */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-[#0F172A]">Years of Experience <span className="text-[#6D5EF4]">*</span></label>
                <Input
                  type="text" placeholder="e.g., 5 years" value={formData.experience} required
                  onChange={e => setFormData({ ...formData, experience: e.target.value })}
                  className="rounded-xl border-[#E2E8F0] focus:border-[#6D5EF4] focus:ring-[#6D5EF4]/20 hover:border-[#6D5EF4]/50 transition-all duration-200"
                />
              </div>

              {/* Resume Upload */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-[#0F172A]">Upload Resume (PDF, DOC, DOCX) <span className="text-[#6D5EF4]">*</span></label>
                <label
                  htmlFor="resume-file-input"
                  className="flex items-center gap-3 px-4 py-3 border-2 border-dashed border-[#E2E8F0] rounded-xl cursor-pointer bg-[#F8FAFF]
                             hover:border-[#6D5EF4] hover:bg-[#F5F3FF] transition-all duration-300 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#E2E8F0] flex items-center justify-center shrink-0
                                  group-hover:border-[#6D5EF4] group-hover:bg-[#F5F3FF] transition-all duration-300">
                    <Upload size={16} className="text-[#6D5EF4]" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#0F172A] group-hover:text-[#6D5EF4] transition-colors duration-200">
                      {resumeFile ? resumeFile.name : 'Choose File'}
                    </div>
                    <div className="text-xs text-[#64748B]">PDF, DOC or DOCX (max 10MB)</div>
                  </div>
                </label>
                <input
                  id="resume-file-input" type="file" accept=".pdf,.doc,.docx" required className="hidden"
                  onChange={e => { if (e.target.files?.[0]) setResumeFile(e.target.files[0]); }}
                />
              </div>

              {/* Cover Letter */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-[#0F172A]">Cover Letter</label>
                <Textarea
                  placeholder="Tell us why you are a great fit for this role..." value={formData.coverLetter} rows={5}
                  onChange={e => setFormData({ ...formData, coverLetter: e.target.value })}
                  className="rounded-xl border-[#E2E8F0] focus:border-[#6D5EF4] focus:ring-[#6D5EF4]/20 hover:border-[#6D5EF4]/50 transition-all duration-200 resize-none"
                />
              </div>

              {/* Submit */}
              <Button
                type="submit" size="lg" disabled={isPending}
                className="w-full font-bold text-white rounded-xl py-6 text-base
                           hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                style={{ background: 'linear-gradient(135deg,#6D5EF4,#2563EB)', boxShadow: '0 4px 18px rgba(109,94,244,0.3)' }}
              >
                {isPending ? 'Submitting…' : 'Submit Application'}
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          CTA SECTION
          ═══════════════════════════════════════════════════════ */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg,#4F46E5 0%,#6D5EF4 40%,#2563EB 100%)' }}>
        <div className="container text-center space-y-7">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25
                          hover:bg-white/25 hover:border-white/40 transition-all duration-300">
            <Zap size={13} className="text-white" />
            <span className="text-xs font-bold uppercase tracking-wider text-white">Get Started</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white leading-tight tracking-tight max-w-3xl mx-auto">
            Ready to Shape the Future With Us?
          </h2>
          <p className="text-white/80 text-base leading-relaxed max-w-xl mx-auto">
            Explore exciting opportunities and become part of a team that values innovation, collaboration, and growth.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Button
              size="lg"
              className="bg-white text-[#6D5EF4] hover:bg-white/90 font-bold px-10 py-6 rounded-xl
                         hover:scale-[1.05] active:scale-[0.97] transition-all duration-300 flex items-center gap-2 text-base
                         shadow-[0_4px_18px_rgba(0,0,0,0.15)]"
              onClick={() => document.getElementById('apply-form')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Apply Now <ArrowRight size={16} strokeWidth={2.5} />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent text-white border-white/40 hover:bg-white/15 hover:border-white/70
                         font-bold px-10 py-6 rounded-xl hover:scale-[1.05] active:scale-[0.97] transition-all duration-300 text-base"
              onClick={() => document.getElementById('open-positions')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Open Roles
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
