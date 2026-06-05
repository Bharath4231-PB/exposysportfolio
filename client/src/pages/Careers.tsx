import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Briefcase, MapPin, CheckCircle2, DollarSign, Heart, Clock, Laptop, Sparkles, Wrench, BookOpen, Folder, TrendingUp, Users } from 'lucide-react';
import { useState } from 'react';
import { careerApi } from '@/services/api';
import { toast } from 'sonner';

interface CareersProps {
  onNavigate: (section: string) => void;
}

const benefitColors = [
  'var(--gradient-violet)',
  'var(--gradient-cyan)',
  'var(--gradient-rose)',
  'var(--gradient-emerald)',
  'var(--gradient-amber)',
  'var(--gradient-indigo)',
  'var(--gradient-pink)',
  'var(--gradient-teal)',
];

const getBenefitIcon = (benefit: string, idx: number) => {
  const color = benefitColors[idx % benefitColors.length];
  const lower = benefit.toLowerCase();
  const cls = "flex-shrink-0";
  const style = { color };
  if (lower.includes('salary')) return <DollarSign size={18} className={cls} style={style} />;
  if (lower.includes('health') || lower.includes('insurance')) return <Heart size={18} className={cls} style={style} />;
  if (lower.includes('hours') || lower.includes('time') || lower.includes('flexible')) return <Clock size={18} className={cls} style={style} />;
  if (lower.includes('remote') || lower.includes('home')) return <Laptop size={18} className={cls} style={style} />;
  if (lower.includes('creative') || lower.includes('freedom') || lower.includes('culture')) return <Sparkles size={18} className={cls} style={style} />;
  if (lower.includes('tools') || lower.includes('software') || lower.includes('latest')) return <Wrench size={18} className={cls} style={style} />;
  if (lower.includes('team') || lower.includes('collaborative')) return <Users size={18} className={cls} style={style} />;
  if (lower.includes('learning') || lower.includes('opportunities')) return <BookOpen size={18} className={cls} style={style} />;
  if (lower.includes('projects')) return <Folder size={18} className={cls} style={style} />;
  if (lower.includes('growth') || lower.includes('career')) return <TrendingUp size={18} className={cls} style={style} />;
  return <CheckCircle2 size={18} className={cls} style={style} />;
};

export default function Careers({ onNavigate }: CareersProps) {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    position: 'Software Developer - Python, Django Full Stack',
    experience: '',
    coverLetter: '',
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeFile) {
      toast.error('Please upload your resume.');
      return;
    }

    setIsPending(true);
    try {
      await careerApi.apply({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        position: formData.position,
        resume: resumeFile,
      });
      toast.success('Application submitted successfully!');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        position: 'Software Developer - Python, Django Full Stack',
        experience: '',
        coverLetter: '',
      });
      setResumeFile(null);
      // Clear file input
      const fileInput = document.getElementById('resume-file-input') as HTMLInputElement;
      if (fileInput) {
        fileInput.value = '';
      }
      setSelectedJob(null);
    } catch (error: any) {
      console.error(error);
      const errMsg = error.response?.data?.message || 'Failed to submit application. Please try again.';
      toast.error(errMsg);
    } finally {
      setIsPending(false);
    }
  };

  const jobs = [
    {
      id: 'python-dev',
      title: 'Software Developer - Python, Django Full Stack',
      location: 'Bengaluru, India',
      type: 'Full-time',
      description: 'We are looking for experienced Python developers to build scalable web applications.',
      requirements: ['3+ years Python experience', 'Django expertise', 'REST API development', 'Database design', 'Git proficiency'],
      benefits: ['Competitive salary', 'Health insurance', 'Flexible hours', 'Remote work options'],
      accent: 'var(--gradient-violet)',
    },
    {
      id: '3d-animator',
      title: 'Designer - 3D Animator',
      location: 'Bengaluru, India',
      type: 'Full-time',
      description: 'Create stunning 3D animations and visual effects for our projects.',
      requirements: ['5+ years 3D animation experience', 'Blender/Maya proficiency', 'VFX knowledge', 'Motion graphics', 'Portfolio required'],
      benefits: ['Competitive salary', 'Creative freedom', 'Latest tools', 'Collaborative team'],
      accent: 'var(--gradient-cyan)',
    },
    {
      id: 'web-dev',
      title: 'Web Developer',
      location: 'Bengaluru, India',
      type: 'Full-time',
      description: 'Build modern, responsive web applications using latest technologies.',
      requirements: ['3+ years web development', 'React/Vue expertise', 'TypeScript', 'CSS/Tailwind', 'API integration'],
      benefits: ['Competitive salary', 'Learning opportunities', 'Team projects', 'Career growth'],
      accent: 'var(--gradient-rose)',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden py-20">
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 bg-[var(--gradient-violet)]/15 rounded-full blur-[80px] animate-float" style={{ top: '10%', left: '10%' }} />
          <div className="absolute w-96 h-96 bg-[var(--gradient-cyan)]/10 rounded-full blur-[80px] animate-float" style={{ bottom: '10%', right: '10%', animationDelay: '2s' }} />
          <div className="absolute w-64 h-64 bg-[var(--gradient-rose)]/8 rounded-full blur-[60px] animate-float" style={{ top: '50%', right: '30%', animationDelay: '4s' }} />
        </div>

        <div className="absolute inset-0 z-0">
          <img
            src="/images/careers_hero.png"
            alt="Careers Hero"
            className="w-full h-full object-cover opacity-30 interactive-img"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)]/80 via-[var(--background)]/60 to-[var(--background)]" />
        </div>
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center glass-lg p-10 rounded-3xl border border-[var(--gradient-violet)]/10 shadow-2xl backdrop-blur-2xl gradient-border-card">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up text-[#1a1033]"><span className="text-gradient">Careers</span></h1>
            <p className="text-xl text-muted-foreground mx-auto animate-fade-in-up">
              Join our team and help build the future of technology
            </p>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-20 neon-section-bg">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center text-[#1a1033]">Open <span className="text-gradient">Positions</span></h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Job List */}
            <div className="lg:col-span-1 space-y-4">
              {jobs.map((job) => (
                <Card
                  key={job.id}
                  className={`p-6 cursor-pointer transition-all duration-300 rounded-2xl gradient-border-card ${
                    selectedJob === job.id
                      ? 'glass-lg shadow-[0_8px_30px_rgba(124,58,237,0.12)] -translate-y-1'
                      : 'glass-lg hover:shadow-[0_8px_30px_rgba(124,58,237,0.08)] hover:-translate-y-1'
                  }`}
                  style={selectedJob === job.id ? { borderColor: `${job.accent}30` } : {}}
                  onClick={() => setSelectedJob(job.id)}
                >
                  <h3 className="font-bold mb-2 text-[#1a1033]">{job.title}</h3>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p className="flex items-center gap-2">
                      <MapPin size={16} style={{ color: job.accent }} />
                      {job.location}
                    </p>
                    <p className="flex items-center gap-2">
                      <Briefcase size={16} style={{ color: job.accent }} />
                      {job.type}
                    </p>
                  </div>
                </Card>
              ))}
            </div>

            {/* Job Details */}
            <div className="lg:col-span-2">
              {selectedJob ? (
                <Card className="p-8 glass-lg animate-fade-in-up rounded-3xl border border-[var(--gradient-violet)]/10 gradient-border-card">
                  {(() => {
                    const job = jobs.find((j) => j.id === selectedJob);
                    if (!job) return null;
                    return (
                      <>
                        <h2 className="text-3xl font-bold mb-4 text-[#1a1033]">{job.title}</h2>
                        <div className="flex flex-wrap gap-4 mb-6">
                          <div className="flex items-center gap-2">
                            <MapPin size={20} style={{ color: job.accent }} />
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Briefcase size={20} style={{ color: job.accent }} />
                            <span>{job.type}</span>
                          </div>
                        </div>

                        <p className="text-lg text-muted-foreground mb-6">{job.description}</p>

                        <h3 className="text-xl font-bold mb-4 text-[#1a1033]">Requirements</h3>
                        <ul className="space-y-2 mb-6">
                          {job.requirements.map((req, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              <CheckCircle2 size={18} className="flex-shrink-0" style={{ color: job.accent }} />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>

                        <h3 className="text-xl font-bold mb-4 text-[#1a1033]">Benefits</h3>
                        <ul className="space-y-2">
                          {job.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              {getBenefitIcon(benefit, idx)}
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>

                        <Button
                          size="lg"
                          className="w-full mt-8 btn-gradient text-white rounded-2xl font-semibold"
                          onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
                        >
                          Apply Now
                        </Button>
                      </>
                    );
                  })()}
                </Card>
              ) : (
                <Card className="p-8 glass-lg text-center rounded-3xl border border-[var(--gradient-violet)]/8">
                  <p className="text-muted-foreground text-lg">Select a position to view details</p>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 neon-section-bg-alt">
        <div className="container max-w-2xl">
          <h2 className="text-4xl font-bold mb-12 text-center text-[#1a1033]">Apply for <span className="text-gradient">Position</span></h2>
          <Card className="p-8 glass-lg rounded-3xl border border-[var(--gradient-violet)]/10 gradient-border-card">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-[#1a1033]">Full Name *</label>
                  <Input
                    type="text"
                    placeholder="Your name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    required
                    className="rounded-xl border-[var(--gradient-violet)]/15 focus:border-[var(--gradient-violet)]/40"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-[#1a1033]">Email *</label>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="rounded-xl border-[var(--gradient-violet)]/15 focus:border-[var(--gradient-violet)]/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-[#1a1033]">Phone *</label>
                  <Input
                    type="tel"
                    placeholder="+91 XXXXXXXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="rounded-xl border-[var(--gradient-violet)]/15 focus:border-[var(--gradient-violet)]/40"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-[#1a1033]">Position *</label>
                  <select
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    className="w-full px-3 py-2 border border-[var(--gradient-violet)]/15 rounded-xl bg-white/60 backdrop-blur-md focus:border-[var(--gradient-violet)]/40 transition-colors"
                    required
                  >
                    {jobs.map((job) => (
                      <option key={job.id} value={job.title}>
                        {job.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-[#1a1033]">Years of Experience *</label>
                <Input
                  type="text"
                  placeholder="e.g., 5 years"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  required
                  className="rounded-xl border-[var(--gradient-violet)]/15 focus:border-[var(--gradient-violet)]/40"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-[#1a1033]">Upload Resume (PDF, DOC, DOCX) *</label>
                <Input
                  id="resume-file-input"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => {
                    if (e.target.files && e.target.files.length > 0) {
                      setResumeFile(e.target.files[0]);
                    }
                  }}
                  required
                  className="rounded-xl border-[var(--gradient-violet)]/15 focus:border-[var(--gradient-violet)]/40 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-[#1a1033]">Cover Letter</label>
                <Textarea
                  placeholder="Tell us why you are a great fit for this role..."
                  value={formData.coverLetter}
                  onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                  rows={5}
                  className="rounded-xl border-[var(--gradient-violet)]/15 focus:border-[var(--gradient-violet)]/40"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full btn-gradient text-white rounded-2xl font-semibold"
                disabled={isPending}
              >
                {isPending ? 'Submitting...' : 'Submit Application'}
              </Button>
            </form>
          </Card>
        </div>
      </section>
    </div>
  );
}
