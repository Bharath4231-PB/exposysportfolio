import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { CheckCircle2, Clock, Users, Zap } from 'lucide-react';
import { useState } from 'react';
import { workshopApi } from '@/services/api';
import { toast } from 'sonner';

interface WorkshopProps {
  onNavigate: (section: string) => void;
}

export default function Workshop({ onNavigate }: WorkshopProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    education: '',
    workshop: 'Free One Day Workshop on Artificial Intelligence',
  });
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPending(true);
    try {
      await workshopApi.register({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        education: formData.education,
        workshop: formData.workshop,
      });
      toast.success('Registration successful! See you at the workshop.');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        education: '',
        workshop: 'Free One Day Workshop on Artificial Intelligence',
      });
    } catch (error: any) {
      console.error(error);
      const errMsg = error.response?.data?.message || 'Registration failed. Please try again.';
      toast.error(errMsg);
    } finally {
      setIsPending(false);
    }
  };

  const workshops = [
    {
      title: 'Free One Day Workshop on Artificial Intelligence',
      description: 'Learn AI fundamentals and real-world applications',
      morning: ['AI Workflow', 'Industry Trends', 'Real World Applications'],
      afternoon: ['Facial Recognition', 'Voice Assistant', 'Flappy Bird AI'],
      included: ['Participation Certificate', 'Hands-on Sessions', 'Python & NLP Tools'],
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-card to-background">
        <div className="container">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">Workshops</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in-up">
              Hands-on learning experiences with industry experts
            </p>
          </div>
        </div>
      </section>

      {/* Workshop Details */}
      <section className="py-20 bg-background">
        <div className="container">
          {workshops.map((workshop, index) => (
            <div key={index} className="mb-12">
              <h2 className="text-4xl font-bold mb-8 text-center">{workshop.title}</h2>
              <p className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
                {workshop.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {/* Morning Session */}
                <Card className="p-8 border-border">
                  <div className="flex items-center gap-3 mb-6">
                    <Zap className="text-accent" size={28} />
                    <h3 className="text-2xl font-bold">Morning Session</h3>
                  </div>
                  <ul className="space-y-3">
                    {workshop.morning.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <CheckCircle2 size={20} className="text-accent flex-shrink-0" />
                        <span className="text-lg">{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                {/* Afternoon Session */}
                <Card className="p-8 border-border">
                  <div className="flex items-center gap-3 mb-6">
                    <Clock className="text-accent" size={28} />
                    <h3 className="text-2xl font-bold">Afternoon Session</h3>
                  </div>
                  <ul className="space-y-3">
                    {workshop.afternoon.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <CheckCircle2 size={20} className="text-accent flex-shrink-0" />
                        <span className="text-lg">{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>

              {/* What's Included */}
              <Card className="p-8 border-border bg-card mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <Users className="text-accent" size={28} />
                  <h3 className="text-2xl font-bold">What's Included</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {workshop.included.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 size={20} className="text-accent flex-shrink-0 mt-1" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          ))}
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-20 bg-card">
        <div className="container max-w-2xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Register Now</h2>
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

              <div>
                <label className="block text-sm font-semibold mb-2">Workshop *</label>
                <select
                  value={formData.workshop}
                  onChange={(e) => setFormData({ ...formData, workshop: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-md bg-background"
                  required
                >
                  <option value="Free One Day Workshop on Artificial Intelligence">
                    Free One Day Workshop on Artificial Intelligence
                  </option>
                </select>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                disabled={isPending}
              >
                {isPending ? 'Registering...' : 'Register for Workshop'}
              </Button>
            </form>
          </Card>
        </div>
      </section>
    </div>
  );
}
