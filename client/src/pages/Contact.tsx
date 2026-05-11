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
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'hr@exposysdata.com',
      link: 'mailto:hr@exposysdata.com',
    },
    {
      icon: MapPin,
      title: 'Address',
      value: 'Bengaluru, India',
      link: '#',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-card to-background">
        <div className="container">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">Contact Us</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in-up">
              Have questions? We would love to hear from you. Send us a message and we will respond as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-background">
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
                  <Card className="p-8 glass-lg hover-glass transition-all-smooth hover:shadow-lg hover:-translate-y-2 text-center cursor-pointer group">
                    <div className="mb-4 p-3 bg-accent/10 w-fit rounded-lg mx-auto group-hover:bg-accent/20 transition-colors">
                      <Icon className="text-accent group-hover:scale-110 transition-transform" size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{info.title}</h3>
                    <p className="text-muted-foreground">{info.value}</p>
                  </Card>
                </a>
              );
            })}
          </div>

          {/* Map Section */}
          <div className="mb-16 rounded-xl overflow-hidden glass-lg h-96 shadow-lg animate-fade-in-up">
            <MapView
              className="w-full h-full"
              initialCenter={{ lat: 13.0827, lng: 80.2707 }}
              initialZoom={15}
              onMapReady={(map: any) => {
                // Add marker for company location
                if (window.google && window.google.maps) {
                  new window.google.maps.Marker({
                    position: { lat: 13.0827, lng: 80.2707 },
                    map: map,
                    title: 'Exposys Data Labs',
                  });
                }
              }}
            />
          </div>
          <p className="text-center text-muted-foreground mb-16 text-sm animate-fade-in-up">
            📍 Exposys Data Labs, Singanayakanahalli, Yelahanka, Bengaluru
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-card">
        <div className="container max-w-2xl">
          <h2 className="text-4xl font-bold mb-12 text-center">Send us a Message</h2>
          <Card className="p-8 glass-lg">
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
                  <label className="block text-sm font-semibold mb-2">Phone</label>
                  <Input
                    type="tel"
                    placeholder="+91 XXXXXXXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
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
                <label className="block text-sm font-semibold mb-2">Subject *</label>
                <Input
                  type="text"
                  placeholder="What is this about?"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Message *</label>
                <Textarea
                  placeholder="Tell us more about your inquiry..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  required
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full glass-lg hover:glass-glow text-accent-foreground bg-accent hover:bg-accent/90"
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
      <section className="py-20 bg-accent text-accent-foreground">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-6">Let us Help You</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Whether you are interested in our services, internship programs, or have any other questions, we are here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-accent-foreground text-accent hover:bg-accent-foreground/90"
              onClick={() => onNavigate('services')}
            >
              Explore Services
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-accent-foreground text-accent-foreground hover:bg-accent-foreground/10"
              onClick={() => onNavigate('internship')}
            >
              Join Internship
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
