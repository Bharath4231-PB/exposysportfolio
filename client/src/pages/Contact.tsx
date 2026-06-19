import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Mail, Phone, MapPin, Send, Facebook, Youtube, Instagram, Linkedin,
  Users, CheckCircle2, Briefcase, Sparkles, Clock, Shield, Activity, ChevronRight, GraduationCap, ArrowUp
} from 'lucide-react';
import { contactApi } from '@/services/api';
import { toast } from 'sonner';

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
  const [focusedField, setFocusedField] = useState<string | null>(null);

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
      toast.success('Message sent successfully!');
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
      const errMsg = error.response?.data?.message || 'Failed to send message.';
      toast.error(errMsg);
    } finally {
      setIsPending(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full font-sans antialiased text-[#475569] bg-[#F8FAFC]">
      {/* ══════════════════════════════════════════════════════
          HERO SECTION (Deep Navy & Support Image Banner)
          ══════════════════════════════════════════════════════ */}
      <section className="relative bg-[#081B4B] text-white pt-24 pb-32 overflow-hidden">
        {/* Subtle AI network background graphics */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#6D5EF4]/20 blur-3xl pointer-events-none" />

        <div className="container relative z-10 mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Side Content & Statistics */}
            <div className="lg:col-span-6 space-y-8 animate-fade-in-up">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
                  Contact <span className="text-[#6D5EF4]">Us</span>
                </h1>
                <p className="text-[#94A3B8] text-lg leading-relaxed max-w-xl">
                  Have questions? We'd love to hear from you. Reach out to our team and get expert assistance for services, internships, workshops, and career opportunities.
                </p>
              </div>

              {/* Statistics Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {[
                  { value: '120+', label: 'Active Interns', icon: Users },
                  { value: '94%', label: 'Placement Support Success', icon: CheckCircle2 },
                  { value: '25+', label: 'Industry Mentors', icon: GraduationCap },
                  { value: '15+', label: 'Technology Domains', icon: Briefcase }
                ].map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div key={idx}
                      className="group flex items-center gap-4 bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 cursor-pointer">
                      <div className="p-3 rounded-xl bg-[#6D5EF4]/20 text-[#6D5EF4] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#6D5EF4]/30">
                        <Icon size={20} />
                      </div>
                      <div>
                        <div className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#6D5EF4]">{stat.value}</div>
                        <div className="text-[11px] text-slate-400 font-semibold">{stat.label}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Side Customer Support Professionals */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-[500px]">
                {/* Floating Glassmorphism Cards */}
                <div className="absolute -left-6 top-10 z-20 bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/20 shadow-xl flex items-center gap-2.5 transition-all duration-300 hover:scale-105 cursor-pointer">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-white">Fast Response</span>
                </div>

                <div className="absolute -right-6 top-1/3 z-20 bg-[#6D5EF4]/95 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/20 shadow-xl flex items-center gap-2.5 text-white transition-all duration-300 hover:scale-105 cursor-pointer">
                  <Clock size={14} className="text-white animate-spin-slow" />
                  <span className="text-xs font-bold">24/7 Assistance</span>
                </div>

                <div className="absolute -left-8 bottom-20 z-20 bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/20 shadow-xl flex items-center gap-2.5 text-white transition-all duration-300 hover:scale-105 cursor-pointer">
                  <Shield size={14} className="text-blue-400" />
                  <span className="text-xs font-bold">Dedicated Support</span>
                </div>

                <div className="absolute right-4 bottom-4 z-20 bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/20 shadow-xl flex items-center gap-2.5 text-white transition-all duration-300 hover:scale-105 cursor-pointer">
                  <Activity size={14} className="text-[#6D5EF4] animate-bounce" />
                  <span className="text-xs font-bold">Industry Experts</span>
                </div>

                {/* Professional Customer Support Photography */}
                <div className="rounded-[32px] overflow-hidden border-4 border-white/10 shadow-2xl relative">
                  <img src="https://images.unsplash.com/photo-1549923746-c502d488b3ea?auto=format&fit=crop&w=700&q=80"
                    alt="Customer Support" className="w-full h-[380px] object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081B4B]/80 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Curved Wave Bottom Divider */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-16 text-[#F8FAFC] fill-current">
            <path d="M0,0 C300,90 900,90 1200,0 L1200,120 L0,120 Z"></path>
          </svg>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CONTACT INFORMATION SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
            {/* Phone Card */}
            <a href="tel:+917795207065" className="group relative bg-white border border-[#E2E8F0] p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl rounded-[18px]">
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#6D5EF4]/20 rounded-[18px] transition-all duration-300" />
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-[#6D5EF4]/10 flex items-center justify-center text-[#6D5EF4] transition-all duration-300 group-hover:bg-[#6D5EF4] group-hover:text-white transform group-hover:rotate-6">
                  <Phone size={22} />
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-[#6D5EF4] transition-colors">Phone</h3>
                <p className="text-base text-slate-800 font-bold leading-relaxed transition-colors group-hover:text-black">+91 7795207065</p>
                <p className="text-xs text-[#64748B] font-medium pt-2 border-t border-slate-100">Mon - Sat: 9:00 AM - 6:00 PM</p>
              </div>
            </a>

            {/* Email Card */}
            <a href="mailto:hr@exposysdata.com" className="group relative bg-white border border-[#E2E8F0] p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl rounded-[18px]">
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#6D5EF4]/20 rounded-[18px] transition-all duration-300" />
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-[#6D5EF4]/10 flex items-center justify-center text-[#6D5EF4] transition-all duration-300 group-hover:bg-[#6D5EF4] group-hover:text-white transform group-hover:rotate-6">
                  <Mail size={22} />
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-[#6D5EF4] transition-colors">Email</h3>
                <p className="text-base text-slate-800 font-bold leading-relaxed transition-colors group-hover:text-black">hr@exposysdata.com</p>
                <p className="text-xs text-[#64748B] font-medium pt-2 border-t border-slate-100">We reply within 24 hours</p>
              </div>
            </a>

            {/* Address Card (With Purple Glow Border and Illustration) */}
            <a href="https://www.google.com/maps/search/?api=1&query=Exposys+Data+Labs,+4th+floor,+YVR+Cave,+56,+Kakolu+Rd,+Yelahanka,+Rajanukunte,+Bengaluru,+Karnataka+560064,+India" target="_blank" rel="noopener noreferrer" className="group relative bg-white border-2 border-[#6D5EF4]/30 p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl rounded-[18px] overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#6D5EF4]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="space-y-6 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-[#6D5EF4]/10 flex items-center justify-center text-[#6D5EF4] transition-all duration-300 group-hover:bg-[#6D5EF4] group-hover:text-white transform group-hover:rotate-6">
                  <MapPin size={22} />
                </div>
                <h3 className="text-xl font-bold text-[#0F172A]">Address</h3>
                <p className="text-xs text-slate-800 font-bold leading-relaxed">
                  4th floor, YVR Cave, 56, Kakolu Rd, Yelahanka, Rajanukunte, Bengaluru, Karnataka 560064, India
                </p>
                
                {/* Building Illustration watermark style */}
                <div className="w-full h-16 relative bg-slate-50 rounded-xl border border-slate-100 overflow-hidden flex items-center justify-between px-4">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#6D5EF4]">Office Building</span>
                  <div className="text-slate-400 group-hover:text-[#6D5EF4] transition-colors duration-300">
                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                </div>
              </div>
            </a>
          </div>

          {/* Social Media Section */}
          <div className="text-center mt-24 max-w-2xl mx-auto space-y-6">
            <h3 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">Follow & Connect Us</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { name: 'Facebook', link: 'https://www.facebook.com/Exposysdatalabs/', color: 'text-blue-600 border-blue-200 hover:bg-blue-50' },
                { name: 'Instagram', link: 'https://www.instagram.com/exposysdatalabs/', color: 'text-pink-600 border-pink-200 hover:bg-pink-50' },
                { name: 'YouTube', link: 'https://www.youtube.com/channel/UCCdSuhhzWqmj9h9uyEl-JSA/', color: 'text-red-600 border-red-200 hover:bg-red-50' },
                { name: 'LinkedIn', link: 'https://www.linkedin.com/company/exposys-data-labs/', color: 'text-blue-800 border-blue-200 hover:bg-blue-50' }
              ].map((pill, idx) => (
                <a key={idx} href={pill.link} target="_blank" rel="noopener noreferrer"
                  className={`px-6 py-2.5 rounded-full border bg-white font-bold text-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${pill.color}`}>
                  {pill.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          INTERACTIVE LOCATION SECTION (Google Maps)
          ══════════════════════════════════════════════════════ */}
      <section className="py-16 bg-white border-b border-[#E2E8F0]">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="rounded-[24px] overflow-hidden border border-[#E2E8F0] shadow-lg bg-white p-4">
            <div className="h-[400px] rounded-2xl overflow-hidden shadow-inner relative">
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
            <div className="p-4 flex flex-col sm:flex-row items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 gap-2">
              <span className="text-[#6D5EF4] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                Office Location Marker
              </span>
              <span className="text-[#0F172A] font-extrabold text-center sm:text-right">YVR Cave – Exposys Data Labs, Bengaluru</span>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CONTACT FORM SECTION (Dark Navy Glassmorphism)
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="bg-[#081B4B] rounded-[32px] overflow-hidden shadow-2xl border border-white/10 p-8 md:p-12 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Side Illustration Concept */}
              <div className="lg:col-span-5 space-y-6">
                <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
                  Send us a <span className="text-[#6D5EF4]">Message</span>
                </h2>
                <p className="text-slate-300 leading-relaxed text-sm">
                  We're here to help and answer any question you might have. We look forward to hearing from you.
                </p>

                {/* Envelope artwork illustration design */}
                <div className="relative p-8 rounded-3xl bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center min-h-[200px]">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#6D5EF4]/10 to-transparent pointer-events-none" />
                  <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#6D5EF4]/20 flex items-center justify-center text-white animate-pulse">
                      <Mail size={32} />
                    </div>
                    <p className="text-xs uppercase tracking-widest font-extrabold text-slate-400">Communication Desk</p>
                  </div>
                </div>
              </div>

              {/* Right Side Glassmorphic Inputs Form */}
              <div className="lg:col-span-7">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="space-y-2">
                      <label className={`block text-xs font-bold uppercase tracking-wider transition-colors duration-200 ${focusedField === 'fullName' ? 'text-[#6D5EF4]' : 'text-slate-300'}`}>
                        Full Name *
                      </label>
                      <Input
                        type="text"
                        placeholder="Your name"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        onFocus={() => setFocusedField('fullName')}
                        onBlur={() => setFocusedField(null)}
                        required
                        className="rounded-xl bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-[#6D5EF4] focus:ring-[#6D5EF4] py-6"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className={`block text-xs font-bold uppercase tracking-wider transition-colors duration-200 ${focusedField === 'email' ? 'text-[#6D5EF4]' : 'text-slate-300'}`}>
                        Email *
                      </label>
                      <Input
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        required
                        className="rounded-xl bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-[#6D5EF4] focus:ring-[#6D5EF4] py-6"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div className="space-y-2">
                      <label className={`block text-xs font-bold uppercase tracking-wider transition-colors duration-200 ${focusedField === 'phone' ? 'text-[#6D5EF4]' : 'text-slate-300'}`}>
                        Phone
                      </label>
                      <Input
                        type="tel"
                        placeholder="+91 XXXXXXXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        onFocus={() => setFocusedField('phone')}
                        onBlur={() => setFocusedField(null)}
                        className="rounded-xl bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-[#6D5EF4] focus:ring-[#6D5EF4] py-6"
                      />
                    </div>

                    {/* Category */}
                    <div className="space-y-2">
                      <label className={`block text-xs font-bold uppercase tracking-wider transition-colors duration-200 ${focusedField === 'category' ? 'text-[#6D5EF4]' : 'text-slate-300'}`}>
                        Category
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        onFocus={() => setFocusedField('category')}
                        onBlur={() => setFocusedField(null)}
                        className="w-full px-4 py-3.5 border border-white/10 rounded-xl bg-[#081B4B] text-white text-sm focus:border-[#6D5EF4] outline-none cursor-pointer"
                      >
                        <option value="general">General Inquiry</option>
                        <option value="internship">Internship</option>
                        <option value="services">Services</option>
                        <option value="partnership">Partnership</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <label className={`block text-xs font-bold uppercase tracking-wider transition-colors duration-200 ${focusedField === 'subject' ? 'text-[#6D5EF4]' : 'text-slate-300'}`}>
                      Subject *
                    </label>
                    <Input
                      type="text"
                      placeholder="What is this about?"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      onFocus={() => setFocusedField('subject')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="rounded-xl bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-[#6D5EF4] focus:ring-[#6D5EF4] py-6"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className={`block text-xs font-bold uppercase tracking-wider transition-colors duration-200 ${focusedField === 'message' ? 'text-[#6D5EF4]' : 'text-slate-300'}`}>
                      Message *
                    </label>
                    <Textarea
                      placeholder="Tell us more about your inquiry..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      rows={5}
                      required
                      className="rounded-xl bg-white/5 border-white/10 text-white placeholder-white/30 focus:border-[#6D5EF4] focus:ring-[#6D5EF4]"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full text-white font-bold py-7 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] group/btn shadow-lg"
                    style={{
                      background: 'linear-gradient(135deg, #6D5EF4 0%, #2563EB 100%)',
                      borderRadius: 12,
                    }}
                    disabled={isPending}
                  >
                    <span className="flex items-center justify-center gap-2">
                      {isPending ? 'Sending...' : 'Send Message'}
                      <Send size={16} className="group-hover/btn:translate-x-1.5 transition-transform" />
                    </span>
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          HELP & SUPPORT CTA SECTION (Purple Banner with Girl Illustration)
          ══════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="bg-gradient-to-r from-[#6D5EF4] to-[#7C3AED] rounded-[32px] overflow-hidden text-white shadow-xl relative min-h-[300px] flex items-center">
            {/* Watermark headset graphic */}
            <div className="absolute right-10 bottom-0 opacity-10 pointer-events-none translate-y-10">
              <Activity size={240} className="text-white" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center p-8 md:p-12 w-full">
              {/* Left Side: Support Lady Illustration */}
              <div className="md:col-span-4 flex justify-center relative">
                <div className="relative">
                  <div className="absolute -top-6 -right-6 bg-white/20 backdrop-blur-md p-3 rounded-full animate-bounce">
                    <Activity size={20} />
                  </div>
                  <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=300&q=80"
                    alt="Support Consultant" className="w-48 h-48 rounded-full object-cover border-4 border-white/20 shadow-2xl" />
                </div>
              </div>

              {/* Right Side: Headline and CTA Buttons */}
              <div className="md:col-span-8 text-center md:text-left space-y-6">
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Let us Help You</h2>
                <p className="text-slate-100 text-sm leading-relaxed max-w-xl">
                  Whether you're interested in our services, internship programs, workshops, or have any other questions, we are here to help.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <Button size="lg"
                    className="group bg-white text-[#6D5EF4] hover:bg-slate-50 font-bold px-8 py-6 text-sm transition-all duration-300 hover:scale-105"
                    style={{ borderRadius: 12 }}
                    onClick={() => onNavigate('services')}>
                    Explore Services
                    <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button size="lg" variant="outline"
                    className="group border-white/40 text-white hover:bg-white/10 font-bold px-8 py-6 text-sm transition-all duration-300 hover:scale-105"
                    style={{ borderRadius: 12 }}
                    onClick={() => onNavigate('careers')}>
                    View Careers
                  </Button>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);
}
