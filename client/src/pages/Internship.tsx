import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { CheckCircle2, Clock, Award, Briefcase } from 'lucide-react';
import { useState } from 'react';
import { internshipApi } from '@/services/api';
import { toast } from 'sonner';
import InternshipTimeline from '@/components/InternshipTimeline';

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
      // Clear file input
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
    { icon: Award, title: 'Internship Certificate', desc: 'Recognized credential' },
    { icon: Briefcase, title: 'Real Time Projects', desc: 'Hands-on experience' },
    { icon: CheckCircle2, title: 'Placement Opportunity', desc: 'Career growth' },
    { icon: Clock, title: 'Industry Exposure', desc: 'Learn from experts' },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/careers_hero.png"
            alt="Internship Hero"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--gradient-violet)]/80 via-[var(--gradient-indigo)]/60 to-[var(--gradient-cyan)]/80" />
        </div>
        <div className="container relative z-10">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in-up text-white">Internship <span className="text-[var(--gradient-cyan)]">Program</span></h1>
            <p className="text-base text-white/80 max-w-2xl mx-auto animate-fade-in-up">
              Launch your career with real-world projects and expert mentorship
            </p>
          </div>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-16 bg-gradient-to-br from-[rgba(124,58,237,0.04)] via-white to-[rgba(6,182,212,0.04)]">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-left">
              <h2 className="text-4xl font-bold mb-6">Why Join Our Internship?</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Our internship program is designed to provide hands-on experience with cutting-edge technologies while working on real-world projects.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={index} className="flex items-start gap-4">
                      <div className="p-2 bg-accent/10 rounded-lg">
                        <Icon className="text-accent" size={24} />
                      </div>
                      <div>
                        <h4 className="font-semibold">{benefit.title}</h4>
                        <p className="text-muted-foreground text-sm">{benefit.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="animate-fade-in-right">
              <Card className="p-8 border-border">
                <h3 className="text-2xl font-bold mb-6">Program Details</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-accent mb-1">Duration</p>
                    <p className="text-lg">1 Week – 6 Months</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-accent mb-1">Process</p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-accent" />
                        Mini Project Assignment
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-accent" />
                        Report Submission
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-accent" />
                        Final Evaluation
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-accent mb-1">Eligibility</p>
                    <p className="text-sm">BCA, MCA, B.Tech, M.Tech, MBA, Ph.D</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-background">
        <div className="container">
          <InternshipTimeline />
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 bg-card">
        <div className="container max-w-2xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Apply Now</h2>
          <Card className="p-8 border-border">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Full Name *</label>
                  <Input
                    type="text"
                    placeholder="Your name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email *</label>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Phone *</label>
                  <Input
                    type="tel"
                    placeholder="+91 XXXXXXXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Education *</label>
                  <Input
                    type="text"
                    placeholder="e.g., B.Tech CSE"
                    value={formData.education}
                    onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Domain *</label>
                  <select
                    value={formData.domain}
                    onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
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
                  <label className="block text-sm font-semibold mb-2">Duration *</label>
                  <select
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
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
                <label className="block text-sm font-semibold mb-2">Upload Resume (PDF, DOC, DOCX) *</label>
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
                  className="cursor-pointer"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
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
