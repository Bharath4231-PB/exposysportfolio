import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { CheckCircle2, Clock, Sun, Gift, ChevronDown } from 'lucide-react';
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

  const workshop = {
    title: 'Artificial Intelligence',
    subtitle: 'Free One Day Workshop on',
    description: 'Learn AI fundamentals and real-world applications',
    morning: ['AI Workflow', 'Industry Trends', 'Real World Applications'],
    afternoon: ['Facial Recognition', 'Voice Assistant', 'Flappy Bird AI'],
    included: ['Participation Certificate', 'Hands-on Sessions', 'Python & NLP Tools'],
  };

  return (
    <div className="w-full bg-[#FFFFFF]">
      {/* ═══════════════════════════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden pt-24 pb-16 md:py-28 bg-gradient-to-br from-[#F8FAFF] via-[#FFFFFF] to-[#F3F0FF]">
        {/* Background Decorative Circles/Blur */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#6D5EF4]/5 blur-[80px] -z-10" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-[#3B82F6]/5 blur-[60px] -z-10" />

        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-5 space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#0F172A] tracking-tight">
                Workshops
              </h1>
              <p className="text-lg md:text-xl text-[#2563EB] font-medium leading-relaxed">
                Hands-on learning experiences with industry experts
              </p>
              {/* Accent Line */}
              <div className="w-16 h-1 bg-[#6D5EF4] rounded-full" />
            </div>

            {/* Right Tech Image Illustration */}
            <div className="lg:col-span-7 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(109,94,244,0.15)] border border-[#E2E8F0]">
                <img
                  src="/images/workshop_hero.png"
                  alt="AI Workshop Presentation"
                  className="w-full h-[300px] md:h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          WORKSHOP PROGRAM DETAILS
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-3">
            <span className="text-lg md:text-xl font-semibold text-[#0F172A]">
              {workshop.subtitle}
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-[#6D5EF4] tracking-tight">
              {workshop.title}
            </h2>
            <p className="text-sm md:text-base text-[#475569] max-w-xl mx-auto">
              {workshop.description}
            </p>
          </div>

          {/* Session Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Morning Session Card */}
            <div
              className="bg-white border border-[#E2E8F0] rounded-3xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.02)]
                         hover:border-[#6D5EF4]/40 hover:shadow-[0_16px_40px_rgba(109,94,244,0.08)]
                         hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-[#F3F0FF] flex items-center justify-center text-[#6D5EF4] group-hover:scale-110 transition-transform duration-300">
                  <Sun size={24} className="stroke-[2.5]" />
                </div>
                <h3 className="text-xl font-bold text-[#0F172A]">Morning Session</h3>
              </div>
              <ul className="space-y-4">
                {workshop.morning.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-[#6D5EF4] shrink-0" />
                    <span className="text-sm md:text-base text-[#475569] font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Afternoon Session Card */}
            <div
              className="bg-white border border-[#E2E8F0] rounded-3xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.02)]
                         hover:border-[#3B82F6]/40 hover:shadow-[0_16px_40px_rgba(59,130,246,0.08)]
                         hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-[#EBF3FF] flex items-center justify-center text-[#3B82F6] group-hover:scale-110 transition-transform duration-300">
                  <Clock size={22} className="stroke-[2.5]" />
                </div>
                <h3 className="text-xl font-bold text-[#0F172A]">Afternoon Session</h3>
              </div>
              <ul className="space-y-4">
                {workshop.afternoon.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-[#3B82F6] shrink-0" />
                    <span className="text-sm md:text-base text-[#475569] font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* What's Included Card */}
          <div
            className="bg-[#F8FAFF] border border-[#E2E8F0] rounded-3xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.02)]
                       hover:border-[#6D5EF4]/30 hover:shadow-[0_16px_40px_rgba(109,94,244,0.06)]
                       hover:-translate-y-0.5 transition-all duration-300 group"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-white border border-[#E2E8F0] flex items-center justify-center text-[#6D5EF4] group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <Gift size={22} className="stroke-[2.5]" />
              </div>
              <h3 className="text-xl font-bold text-[#0F172A]">What's Included</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {workshop.included.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-[#6D5EF4] shrink-0" />
                  <span className="text-sm md:text-base text-[#475569] font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          REGISTRATION & CTA SECTION
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="relative rounded-[40px] overflow-hidden p-8 md:p-12 lg:p-16 shadow-[0_30px_70px_rgba(109,94,244,0.2)]"
               style={{ background: 'linear-gradient(135deg, #2563EB 0%, #6D5EF4 50%, #7C3AED 100%)' }}>
            
            {/* Decorative background grid/dots */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent opacity-60 pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
              {/* Left Column - Headline + Image */}
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight">
                    Register Now
                  </h2>
                  <div className="w-16 h-1 bg-white rounded-full" />
                  <p className="text-sm md:text-base text-white/80 leading-relaxed max-w-md">
                    Secure your spot and enhance your skills with hands-on learning.
                  </p>
                </div>
                {/* Embedded Illustration / Real Image */}
                <div className="relative max-w-xs mx-auto lg:mx-0">
                  <div className="absolute -inset-1 rounded-2xl bg-white/20 blur-lg" />
                  <img
                    src="/images/workshop_register.png"
                    alt="Registration Desk"
                    className="relative rounded-2xl shadow-lg w-full max-h-[220px] object-cover"
                  />
                </div>
              </div>

              {/* Right Column - Registration Form Card */}
              <div className="lg:col-span-7">
                <div className="bg-white rounded-3xl p-6 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Full Name */}
                      <div className="space-y-2">
                        <label className="block text-xs md:text-sm font-bold text-[#0F172A]">Full Name *</label>
                        <Input
                          type="text"
                          placeholder="Your name"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          required
                          className="w-full bg-[#F8FAFF] border-[#E2E8F0] focus:border-[#6D5EF4] focus:ring-[#6D5EF4] rounded-xl py-3 px-4 text-sm font-medium"
                        />
                      </div>
                      {/* Email */}
                      <div className="space-y-2">
                        <label className="block text-xs md:text-sm font-bold text-[#0F172A]">Email *</label>
                        <Input
                          type="email"
                          placeholder="your@email.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                          className="w-full bg-[#F8FAFF] border-[#E2E8F0] focus:border-[#6D5EF4] focus:ring-[#6D5EF4] rounded-xl py-3 px-4 text-sm font-medium"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Phone */}
                      <div className="space-y-2">
                        <label className="block text-xs md:text-sm font-bold text-[#0F172A]">Phone *</label>
                        <Input
                          type="tel"
                          placeholder="+91 XXXXXXXXXX"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                          className="w-full bg-[#F8FAFF] border-[#E2E8F0] focus:border-[#6D5EF4] focus:ring-[#6D5EF4] rounded-xl py-3 px-4 text-sm font-medium"
                        />
                      </div>
                      {/* Education */}
                      <div className="space-y-2">
                        <label className="block text-xs md:text-sm font-bold text-[#0F172A]">Education *</label>
                        <Input
                          type="text"
                          placeholder="e.g., B.Tech CSE"
                          value={formData.education}
                          onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                          required
                          className="w-full bg-[#F8FAFF] border-[#E2E8F0] focus:border-[#6D5EF4] focus:ring-[#6D5EF4] rounded-xl py-3 px-4 text-sm font-medium"
                        />
                      </div>
                    </div>

                    {/* Workshop Dropdown */}
                    <div className="space-y-2">
                      <label className="block text-xs md:text-sm font-bold text-[#0F172A]">Workshop *</label>
                      <div className="relative">
                        <select
                          value={formData.workshop}
                          onChange={(e) => setFormData({ ...formData, workshop: e.target.value })}
                          className="w-full bg-[#F8FAFF] border border-[#E2E8F0] focus:border-[#6D5EF4] focus:ring-[#6D5EF4] rounded-xl py-3.5 px-4 text-sm font-semibold text-[#475569] appearance-none cursor-pointer outline-none"
                          required
                        >
                          <option value="Free One Day Workshop on Artificial Intelligence">
                            Free One Day Workshop on Artificial Intelligence
                          </option>
                        </select>
                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-[#64748B]">
                          <ChevronDown size={18} />
                        </div>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-[#6D5EF4] hover:bg-[#5C4EE3] text-white font-bold py-4 rounded-xl text-base shadow-lg shadow-[#6D5EF4]/20 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200"
                      disabled={isPending}
                    >
                      {isPending ? 'Registering...' : 'Register for Workshop'}
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
