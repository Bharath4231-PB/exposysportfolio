import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Send, Facebook, Youtube, Instagram, Linkedin } from 'lucide-react';
import { useState } from 'react';
import { contactApi } from '@/services/api';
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
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPending(true);
    try {
      await contactApi.submit({
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
      });
      toast.success('Message sent successfully! We will get back to you soon.');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        category: 'general',
      });
    } catch (error: any) {
      console.error(error);
      const errMsg = error.response?.data?.message || 'Failed to send message. Please try again.';
      toast.error(errMsg);
    } finally {
      setIsPending(false);
    }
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
      value: '4th floor, YVR Cave, 56, Kakolu Rd, Yelahanka, Rajanukunte, Bengaluru, Karnataka 560064, India',
      link: 'https://www.google.com/maps/search/?api=1&query=Exposys+Data+Labs,+4th+floor,+YVR+Cave,+56,+Kakolu+Rd,+Yelahanka,+Rajanukunte,+Bengaluru,+Karnataka+560064,+India',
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 stagger-children items-stretch">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              const neonDefs = [
                { color: '#00FF9D', a08: 'rgba(0,255,157,0.08)', a12: 'rgba(0,255,157,0.12)', a15: 'rgba(0,255,157,0.15)', a25: 'rgba(0,255,157,0.25)', a35: 'rgba(0,255,157,0.35)', a50: 'rgba(0,255,157,0.50)', a60: 'rgba(0,255,157,0.60)', a80: 'rgba(0,255,157,0.80)' },
                { color: '#00E5FF', a08: 'rgba(0,229,255,0.08)',  a12: 'rgba(0,229,255,0.12)',  a15: 'rgba(0,229,255,0.15)', a25: 'rgba(0,229,255,0.25)', a35: 'rgba(0,229,255,0.35)', a50: 'rgba(0,229,255,0.50)', a60: 'rgba(0,229,255,0.60)', a80: 'rgba(0,229,255,0.80)' },
                { color: '#B026FF', a08: 'rgba(176,38,255,0.08)', a12: 'rgba(176,38,255,0.12)', a15: 'rgba(176,38,255,0.15)', a25: 'rgba(176,38,255,0.25)', a35: 'rgba(176,38,255,0.35)', a50: 'rgba(176,38,255,0.50)', a60: 'rgba(176,38,255,0.60)', a80: 'rgba(176,38,255,0.80)' },
              ];
              const neon = neonDefs[index];
              return (
                <a
                  key={index}
                  href={info.link}
                  target={info.link.startsWith('http') ? '_blank' : undefined}
                  rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="block contact-neon-card-wrapper h-full"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                    ['--neon-color' as string]: neon.color,
                    ['--neon-color-a08' as string]: neon.a08,
                    ['--neon-color-a12' as string]: neon.a12,
                    ['--neon-color-a15' as string]: neon.a15,
                    ['--neon-color-a25' as string]: neon.a25,
                    ['--neon-color-a35' as string]: neon.a35,
                    ['--neon-color-a50' as string]: neon.a50,
                    ['--neon-color-a60' as string]: neon.a60,
                    ['--neon-color-a80' as string]: neon.a80,
                  }}
                >
                  <Card className="contact-neon-card h-full p-8 text-center cursor-pointer rounded-[20px] border border-border bg-white flex flex-col items-center justify-center gap-2">
                    <div className="mb-4 p-3 w-fit rounded-2xl mx-auto bg-primary/10 contact-neon-icon-wrap">
                      <Icon className="text-primary contact-neon-icon" size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">{info.title}</h3>
                    <p className="text-muted-foreground">{info.value}</p>
                  </Card>
                </a>
              );
            })}
          </div>

          {/* Social Connect Section */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h3 className="text-2xl font-bold mb-6 text-foreground font-[Space_Grotesk]">Follow & Connect Us</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://www.facebook.com/Exposysdatalabs/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#1877F2]/10 hover:bg-[#1877F2] text-[#1877F2] hover:text-white border border-[#1877F2]/20 font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <Facebook size={20} />
                <span>Facebook</span>
              </a>
              <a
                href="https://www.instagram.com/exposysdatalabs/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#E1306C]/10 hover:bg-[#E1306C] text-[#E1306C] hover:text-white border border-[#E1306C]/20 font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <Instagram size={20} />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.youtube.com/channel/UCCdSuhhzWqmj9h9uyEl-JSA"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#FF0000]/10 hover:bg-[#FF0000] text-[#FF0000] hover:text-white border border-[#FF0000]/20 font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <Youtube size={20} />
                <span>YouTube</span>
              </a>
              <a
                href="https://www.linkedin.com/company/exposys-data-labs/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#0A66C2]/10 hover:bg-[#0A66C2] text-[#0A66C2] hover:text-white border border-[#0A66C2]/20 font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <Linkedin size={20} />
                <span>LinkedIn</span>
              </a>
            </div>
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
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-24 relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/contact_office.png"
            alt="Office Contact"
            className="w-full h-full object-cover scale-105 opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1033]/95 via-[#12082a]/97 to-[#0a0515]/98" />
        </div>

        <div className="container max-w-2xl relative z-10">
          <h2 className="text-4xl font-bold mb-12 text-center text-white font-[Space_Grotesk]">
            Send us a <span className="text-[var(--gradient-cyan)]">Message</span>
          </h2>
          <Card className="p-8 bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl rounded-3xl text-white">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-white/80">Full Name *</label>
                  <Input
                    type="text"
                    placeholder="Your name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    required
                    className="rounded-xl bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-[var(--gradient-cyan)] focus:ring-[var(--gradient-cyan)]/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-white/80">Email *</label>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="rounded-xl bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-[var(--gradient-cyan)] focus:ring-[var(--gradient-cyan)]/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-white/80">Phone</label>
                  <Input
                    type="tel"
                    placeholder="+91 XXXXXXXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="rounded-xl bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-[var(--gradient-cyan)] focus:ring-[var(--gradient-cyan)]/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-white/80">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 border border-white/10 rounded-xl bg-white/5 text-white/90 focus:border-[var(--gradient-cyan)] focus:ring-[var(--gradient-cyan)]/20 transition-colors"
                  >
                    <option value="general" className="bg-[#12082a] text-white">General Inquiry</option>
                    <option value="internship" className="bg-[#12082a] text-white">Internship</option>
                    <option value="services" className="bg-[#12082a] text-white">Services</option>
                    <option value="partnership" className="bg-[#12082a] text-white">Partnership</option>
                    <option value="other" className="bg-[#12082a] text-white">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-white/80">Subject *</label>
                <Input
                  type="text"
                  placeholder="What is this about?"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                  className="rounded-xl bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-[var(--gradient-cyan)] focus:ring-[var(--gradient-cyan)]/20"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-white/80">Message *</label>
                <Textarea
                  placeholder="Tell us more about your inquiry..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  required
                  className="rounded-xl bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-[var(--gradient-cyan)] focus:ring-[var(--gradient-cyan)]/20"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-gradient-to-r from-[var(--gradient-violet)] to-[var(--gradient-cyan)] hover:opacity-95 text-white rounded-2xl font-bold shadow-lg transition-all duration-300 hover:shadow-[var(--gradient-violet)]/20"
                disabled={isPending}
              >
                <Send className="mr-2" size={20} />
                {isPending ? 'Sending...' : 'Send Message'}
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
