import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import { MapView } from '@/components/Map';

interface ContactProps {
  onNavigate: (section: string) => void;
}



export default function Contact({ onNavigate }: ContactProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    category: 'general',
  });

  const submitContact = trpc.contact.submit.useMutation({
    onSuccess: () => {
      toast.success('Message sent successfully! We will get back to you soon.');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        category: 'general',
      });
    },
    onError: () => {
      toast.error('Failed to send message. Please try again.');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitContact.mutate(formData);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      value: '+91 7795207065',
      link: 'tel:+917795207065',
      color: 'var(--gradient-violet)',
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'hr@exposysdata.com',
      link: 'mailto:hr@exposysdata.com',
      color: 'var(--gradient-cyan)',
    },
    {
      icon: MapPin,
      title: 'Address',
      value: 'Bengaluru, India',
      link: '#',
      color: 'var(--gradient-rose)',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/contact_office.png" alt="Contact Hero" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--gradient-violet)]/85 via-[var(--gradient-indigo)]/70 to-[var(--gradient-cyan)]/85" />
        </div>
        <div className="container relative z-10">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">Contact <span className="text-[var(--gradient-cyan)]">Us</span></h1>
            <p className="text-base text-white/80 max-w-2xl mx-auto">
              Have questions? We would love to hear from you. Send us a message and we will respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 neon-section-bg">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 stagger-children">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <a
                  key={index}
                  href={info.link}
                  className="block"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Card className="p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-3 text-center cursor-pointer group rounded-3xl border border-border bg-white">
                    <div className="mb-4 p-3 w-fit rounded-2xl mx-auto group-hover:scale-110 transition-transform bg-primary/10">
                      <Icon className="group-hover:scale-110 transition-transform text-primary" size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">{info.title}</h3>
                    <p className="text-muted-foreground">{info.value}</p>
                  </Card>
                </a>
              );
            })}
          </div>

          {/* Map Section */}
          <div className="mb-8 rounded-3xl overflow-hidden bg-white shadow-sm h-96 border border-border">
            <iframe 
              src="https://www.google.com/maps?q=YVR+CAVE-+Exposys+Data+Labs&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <p className="text-center text-muted-foreground mb-8 text-sm animate-fade-in-up">
            📍 YVR CAVE- Exposys Data Labs, Bengaluru
          </p>

          {/* Office team image with frame */}
          <div className="image-frame-animated img-shimmer-hover mt-8">
            <div className="frame-inner">
              <img src="/images/contact_office.png" alt="Our Office Team" className="w-full h-64 object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-muted/30">
        <div className="container max-w-2xl">
          <h2 className="text-4xl font-bold mb-12 text-center text-foreground">Send us a <span className="text-primary">Message</span></h2>
          <Card className="p-8 bg-white shadow-sm rounded-3xl border border-border">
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
                    className="rounded-xl border-[var(--gradient-violet)]/15 focus:border-[var(--gradient-violet)]/40 focus:ring-[var(--gradient-violet)]/20"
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
                    className="rounded-xl border-[var(--gradient-violet)]/15 focus:border-[var(--gradient-violet)]/40 focus:ring-[var(--gradient-violet)]/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-[#1a1033]">Phone</label>
                  <Input
                    type="tel"
                    placeholder="+91 XXXXXXXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="rounded-xl border-[var(--gradient-violet)]/15 focus:border-[var(--gradient-violet)]/40 focus:ring-[var(--gradient-violet)]/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-[#1a1033]">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 border border-[var(--gradient-violet)]/15 rounded-xl bg-white/60 backdrop-blur-md focus:border-[var(--gradient-violet)]/40 focus:ring-[var(--gradient-violet)]/20 transition-colors"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="internship">Internship</option>
                    <option value="services">Services</option>
                    <option value="partnership">Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-[#1a1033]">Subject *</label>
                <Input
                  type="text"
                  placeholder="What is this about?"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                  className="rounded-xl border-[var(--gradient-violet)]/15 focus:border-[var(--gradient-violet)]/40 focus:ring-[var(--gradient-violet)]/20"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-[#1a1033]">Message *</label>
                <Textarea
                  placeholder="Tell us more about your inquiry..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  required
                  className="rounded-xl border-[var(--gradient-violet)]/15 focus:border-[var(--gradient-violet)]/40 focus:ring-[var(--gradient-violet)]/20"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-2xl font-semibold shadow-sm"
                disabled={submitContact.isPending}
              >
                <Send className="mr-2" size={20} />
                {submitContact.isPending ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden bg-primary">
        <div className="container text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6 text-white">Let us Help You</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto text-white/80">
            Whether you are interested in our services, internship programs, or have any other questions, we are here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-[var(--gradient-violet)] hover:bg-white/90 rounded-2xl font-bold hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)] transition-all duration-300"
              onClick={() => onNavigate('services')}
            >
              Explore Services
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 rounded-2xl font-bold transition-all duration-300"
              onClick={() => onNavigate('careers')}
            >
              View Careers
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
