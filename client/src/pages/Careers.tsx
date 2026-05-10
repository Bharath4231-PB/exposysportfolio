import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Briefcase, MapPin, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

interface CareersProps {
  onNavigate: (section: string) => void;
}

export default function Careers({ onNavigate }: CareersProps) {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    position: 'Software Developer - Python, Django Full Stack',
    experience: '',
    resume: '',
    coverLetter: '',
  });

  const submitApplication = trpc.career.submitApplication.useMutation({
    onSuccess: () => {
      toast.success('Application submitted successfully!');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        position: 'Software Developer - Python, Django Full Stack',
        experience: '',
        resume: '',
        coverLetter: '',
      });
      setSelectedJob(null);
    },
    onError: () => {
      toast.error('Failed to submit application. Please try again.');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitApplication.mutate(formData);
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
    },
    {
      id: '3d-animator',
      title: 'Designer - 3D Animator',
      location: 'Bengaluru, India',
      type: 'Full-time',
      description: 'Create stunning 3D animations and visual effects for our projects.',
      requirements: ['5+ years 3D animation experience', 'Blender/Maya proficiency', 'VFX knowledge', 'Motion graphics', 'Portfolio required'],
      benefits: ['Competitive salary', 'Creative freedom', 'Latest tools', 'Collaborative team'],
    },
    {
      id: 'web-dev',
      title: 'Web Developer',
      location: 'Bengaluru, India',
      type: 'Full-time',
      description: 'Build modern, responsive web applications using latest technologies.',
      requirements: ['3+ years web development', 'React/Vue expertise', 'TypeScript', 'CSS/Tailwind', 'API integration'],
      benefits: ['Competitive salary', 'Learning opportunities', 'Team projects', 'Career growth'],
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-card to-background">
        <div className="container">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">Careers</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in-up">
              Join our team and help build the future of technology
            </p>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center">Open Positions</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Job List */}
            <div className="lg:col-span-1 space-y-4">
              {jobs.map((job) => (
                <Card
                  key={job.id}
                  className={`p-6 border-border cursor-pointer transition-all-smooth ${
                    selectedJob === job.id
                      ? 'border-accent bg-accent/5'
                      : 'hover:border-accent hover:shadow-md'
                  }`}
                  onClick={() => setSelectedJob(job.id)}
                >
                  <h3 className="font-bold mb-2">{job.title}</h3>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p className="flex items-center gap-2">
                      <MapPin size={16} />
                      {job.location}
                    </p>
                    <p className="flex items-center gap-2">
                      <Briefcase size={16} />
                      {job.type}
                    </p>
                  </div>
                </Card>
              ))}
            </div>

            {/* Job Details */}
            <div className="lg:col-span-2">
              {selectedJob ? (
                <Card className="p-8 border-border animate-fade-in-up">
                  {(() => {
                    const job = jobs.find((j) => j.id === selectedJob);
                    if (!job) return null;
                    return (
                      <>
                        <h2 className="text-3xl font-bold mb-4">{job.title}</h2>
                        <div className="flex flex-wrap gap-4 mb-6">
                          <div className="flex items-center gap-2">
                            <MapPin className="text-accent" size={20} />
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Briefcase className="text-accent" size={20} />
                            <span>{job.type}</span>
                          </div>
                        </div>

                        <p className="text-lg text-muted-foreground mb-6">{job.description}</p>

                        <h3 className="text-xl font-bold mb-4">Requirements</h3>
                        <ul className="space-y-2 mb-6">
                          {job.requirements.map((req, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              <CheckCircle2 size={18} className="text-accent flex-shrink-0" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>

                        <h3 className="text-xl font-bold mb-4">Benefits</h3>
                        <ul className="space-y-2">
                          {job.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              <CheckCircle2 size={18} className="text-accent flex-shrink-0" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>

                        <Button
                          size="lg"
                          className="w-full mt-8 bg-accent hover:bg-accent/90 text-accent-foreground"
                          onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
                        >
                          Apply Now
                        </Button>
                      </>
                    );
                  })()}
                </Card>
              ) : (
                <Card className="p-8 border-border text-center">
                  <p className="text-muted-foreground text-lg">Select a position to view details</p>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 bg-card">
        <div className="container max-w-2xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Apply for Position</h2>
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
                  <label className="block text-sm font-semibold mb-2">Position *</label>
                  <select
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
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
                <label className="block text-sm font-semibold mb-2">Years of Experience *</label>
                <Input
                  type="text"
                  placeholder="e.g., 5 years"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Resume / Portfolio Link</label>
                <Input
                  type="url"
                  placeholder="https://..."
                  value={formData.resume}
                  onChange={(e) => setFormData({ ...formData, resume: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Cover Letter</label>
                <Textarea
                  placeholder="Tell us why you are a great fit for this role..."
                  value={formData.coverLetter}
                  onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                  rows={5}
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                disabled={submitApplication.isPending}
              >
                {submitApplication.isPending ? 'Submitting...' : 'Submit Application'}
              </Button>
            </form>
          </Card>
        </div>
      </section>
    </div>
  );
}
