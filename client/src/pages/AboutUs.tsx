import { useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Linkedin, Twitter, Users, Target, Lightbulb, ArrowRight, Brain, Cpu, Network, LineChart, Zap, Database, Shield, Wifi, Cloud, Globe, Smartphone, MapPin } from 'lucide-react';

interface AboutUsProps {
  onNavigate: (section: string) => void;
  activeSection?: string;
}

export default function AboutUs({ onNavigate, activeSection }: AboutUsProps) {
  const teamMembers = [
    {
      name: 'Y Vishnuvardhan',
      role: 'Founder & CEO',
      bio: 'Visionary leader with expertise in AI, Data Science, and Enterprise Solutions. Driving innovation and steering the organization towards excellence.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663645096638/DD9Aa597j6bDWzxLdkzoUD/team-member-1-KRriMb49dhKn8gjpBUSKmJ.webp',
      accent: 'var(--gradient-violet)',
    },
    {
      name: 'Srinivas C Reddy',
      role: 'Co Founder',
      bio: 'Technology strategist with deep expertise in enterprise solutions and business transformation. NIT Alumni.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663645096638/DD9Aa597j6bDWzxLdkzoUD/team-member-2-FS6GHu44bRXv3enVBdzpi9.webp',
      accent: 'var(--gradient-cyan)',
    },
    {
      name: 'Rajesh Kumar',
      role: 'Lead AI/ML Engineer',
      bio: 'Expert in machine learning and deep learning. Passionate about building scalable AI solutions for enterprise clients.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663645096638/DD9Aa597j6bDWzxLdkzoUD/team-member-3-Kq56mSVGoMY2cmwUk4KEBC.webp',
      accent: 'var(--gradient-rose)',
    },
    {
      name: 'Priya Sharma',
      role: 'Product Manager',
      bio: 'Strategic thinker focused on delivering innovative products. Experienced in agile methodologies and user-centric design.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663645096638/DD9Aa597j6bDWzxLdkzoUD/team-member-4-EayKDJVhCDhoChSKJVb2VG.webp',
      accent: 'var(--gradient-emerald)',
    },
    {
      name: 'Arjun Singh',
      role: 'DevOps Engineer',
      bio: 'Cloud infrastructure specialist with expertise in AWS and Kubernetes. Ensures seamless deployment and scaling.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663645096638/DD9Aa597j6bDWzxLdkzoUD/team-member-5-7M5qMpyFuFiP6R7ywXUkYf.webp',
      accent: 'var(--gradient-amber)',
    },
    {
      name: 'Neha Patel',
      role: 'UX/UI Designer',
      bio: 'Creative designer passionate about user experience. Specializes in creating intuitive and beautiful interfaces.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663645096638/DD9Aa597j6bDWzxLdkzoUD/team-member-6-AsLAce8PVpdB5F3Z8pkRmp.webp',
      accent: 'var(--gradient-pink)',
    },
    {
      name: 'Vikram Desai',
      role: 'Project Manager',
      bio: 'Experienced project manager with 15+ years in IT industry. Ensures projects are delivered on time and within budget.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663645096638/DD9Aa597j6bDWzxLdkzoUD/team-member-7-TPWWtx9MbMvZX8gqCuPEpE.webp',
      accent: 'var(--gradient-indigo)',
    },
  ];

  const focusAreas = [
    { name: 'Artificial Intelligence', icon: Brain, color: 'var(--gradient-violet)' },
    { name: 'Machine Learning', icon: Cpu, color: 'var(--gradient-cyan)' },
    { name: 'Deep Learning', icon: Network, color: 'var(--gradient-rose)' },
    { name: 'Data Science', icon: LineChart, color: 'var(--gradient-emerald)' },
    { name: 'Automation', icon: Zap, color: 'var(--gradient-amber)' },
    { name: 'Big Data', icon: Database, color: 'var(--gradient-indigo)' },
    { name: 'Blockchain', icon: Shield, color: 'var(--gradient-pink)' },
    { name: 'IoT Solutions', icon: Wifi, color: 'var(--gradient-teal)' },
    { name: 'Robotics', icon: Cpu, color: 'var(--gradient-violet)' },
    { name: 'Cloud Computing', icon: Cloud, color: 'var(--gradient-blue)' },
    { name: 'Web Development', icon: Globe, color: 'var(--gradient-cyan)' },
    { name: 'Mobile Development', icon: Smartphone, color: 'var(--gradient-rose)' },
  ];

  const stats = [
    { number: '150+', label: 'Projects Completed', color: 'var(--gradient-violet)' },
    { number: '50+', label: 'Team Members', color: 'var(--gradient-cyan)' },
    { number: '100+', label: 'Happy Clients', color: 'var(--gradient-rose)' },
    { number: '10+', label: 'Years Experience', color: 'var(--gradient-emerald)' },
  ];

  useEffect(() => {
    if (activeSection === 'about-team') {
      const element = document.getElementById('team');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (activeSection === 'about-board') {
      const element = document.getElementById('board');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [activeSection]);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden py-16">
        {/* Gradient hero */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--gradient-violet)]/90 via-[var(--gradient-indigo)]/80 to-[var(--gradient-cyan)]/70 z-0" />
        <div className="absolute inset-0 z-0 opacity-15">
          <img src="/images/about_story.png" alt="About Hero" className="w-full h-full object-cover" />
        </div>

        <div className="container relative z-10 text-center">
          <div className="inline-block bg-white/20 backdrop-blur-sm px-5 py-2 rounded-full mb-5 border border-white/30">
            <span className="text-sm font-semibold text-white flex items-center gap-2 justify-center">
              <Users size={14} />
              About Exposys AI
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight text-white">
            Solving Real-World Problems Through <span className="text-[var(--gradient-cyan)]">Innovation</span>
          </h1>

          <p className="text-base text-white/80 max-w-2xl mx-auto">
            Based in Bengaluru, India, we specialize in cutting-edge technology solutions for businesses worldwide.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 bg-gradient-to-br from-white via-[rgba(124,58,237,0.03)] to-[rgba(6,182,212,0.03)]">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="animate-fade-in-left">
              <h2 className="text-3xl font-bold mb-4 text-foreground">Our <span className="text-primary">Story</span></h2>
              <p className="text-lg text-muted-foreground mb-4">
                Exposys Data Labs was founded with a vision to tap and train the best brainpower to solve real-world business challenges through innovation and technology.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                We focus on Automation, Big Data, Artificial Intelligence, Machine Learning, Deep Learning, and Data Science to deliver transformative solutions.
              </p>
              <p className="text-lg text-muted-foreground">
                Our team is dedicated to tapping and training the best talent to tackle tomorrow's challenges today.
              </p>
            </div>

            <div className="relative animate-fade-in-right h-full w-full min-h-[300px]">
              <div className="image-frame-animated img-tilt-hover">
                <div className="frame-inner">
                  <img 
                    src="/images/about_story.png" 
                    alt="Exposys AI Office - Our Story" 
                    className="w-full h-72 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 animate-fade-in-up">
            {stats.map((stat, idx) => (
              <Card
                key={idx}
                className="p-6 text-center glass-lg hover-glass transition-all duration-300 hover:-translate-y-2 rounded-3xl border border-[var(--gradient-violet)]/8 gradient-border-card"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="text-4xl font-bold mb-2" style={{ color: stat.color }}>{stat.number}</div>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 neon-section-bg">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
            <Card className="p-8 glass-lg hover-glass transition-all duration-300 hover:shadow-[0_12px_40px_rgba(124,58,237,0.12)] hover:-translate-y-3 rounded-3xl gradient-border-card">
              <div className="mb-4 p-3 bg-[var(--gradient-violet)]/10 w-fit rounded-2xl">
                <Target className="text-[var(--gradient-violet)]" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#1a1033]">Our Mission</h3>
              <p className="text-muted-foreground">
                To deliver innovative technology solutions that empower businesses to achieve their goals and transform their operations.
              </p>
            </Card>

            <Card className="p-8 glass-lg hover-glass transition-all duration-300 hover:shadow-[0_12px_40px_rgba(6,182,212,0.12)] hover:-translate-y-3 rounded-3xl gradient-border-card" style={{ animationDelay: '0.1s' }}>
              <div className="mb-4 p-3 bg-[var(--gradient-cyan)]/10 w-fit rounded-2xl">
                <Lightbulb className="text-[var(--gradient-cyan)]" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#1a1033]">Our Vision</h3>
              <p className="text-muted-foreground">
                To be the leading technology partner for businesses worldwide, known for innovation, quality, and customer success.
              </p>
            </Card>

            <Card className="p-8 glass-lg hover-glass transition-all duration-300 hover:shadow-[0_12px_40px_rgba(244,63,94,0.12)] hover:-translate-y-3 rounded-3xl gradient-border-card" style={{ animationDelay: '0.2s' }}>
              <div className="mb-4 p-3 bg-[var(--gradient-rose)]/10 w-fit rounded-2xl">
                <Users className="text-[var(--gradient-rose)]" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#1a1033]">Our Values</h3>
              <p className="text-muted-foreground">
                Innovation, integrity, excellence, and customer-centricity guide everything we do and how we work.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24 neon-section-bg-alt">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-[#1a1033]">Our Core <span className="text-gradient">Team</span></h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Meet the talented professionals driving innovation at Exposys Data Labs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 stagger-children">
            {teamMembers.map((member, idx) => (
              <Card
                key={idx}
                className="overflow-hidden glass-lg hover-glass transition-all duration-300 hover:shadow-[0_16px_50px_rgba(124,58,237,0.12)] hover:-translate-y-3 group rounded-3xl gradient-border-card"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold mb-1 text-[#1a1033]">{member.name}</h3>
                  <p className="text-sm font-semibold mb-3" style={{ color: member.accent }}>{member.role}</p>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{member.bio}</p>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-[var(--gradient-violet)]/10 rounded-xl transition-colors">
                      <Linkedin size={16} style={{ color: member.accent }} />
                    </button>
                    <button className="p-2 hover:bg-[var(--gradient-cyan)]/10 rounded-xl transition-colors">
                      <Twitter size={16} style={{ color: member.accent }} />
                    </button>
                    <button className="p-2 hover:bg-[var(--gradient-rose)]/10 rounded-xl transition-colors">
                      <Mail size={16} style={{ color: member.accent }} />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-24 neon-section-bg">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#1a1033]">Our Focus <span className="text-gradient">Areas</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {focusAreas.map((area, idx) => {
              const Icon = area.icon;
              return (
                <div
                  key={idx}
                  className="p-5 glass-lg hover:shadow-[0_8px_30px_rgba(124,58,237,0.1)] transition-all duration-300 rounded-2xl text-center cursor-pointer hover:-translate-y-2 flex flex-col items-center gap-3 gradient-border-card"
                  style={{ animationDelay: `${idx * 0.05}s` }}
                >
                  <div className="p-3 rounded-2xl" style={{ backgroundColor: `${area.color}15` }}>
                    <Icon size={24} style={{ color: area.color }} />
                  </div>
                  <p className="font-semibold text-foreground text-sm">{area.name}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Executive Board & Leadership Section */}
      <section id="board" className="py-24 neon-section-bg-alt">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-6 text-[#1a1033]">Executive Board & <span className="text-gradient">Leadership</span></h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Have questions or want to discuss partnership opportunities? Reach out to our board and management team.
          </p>
          <div className="inline-flex items-center gap-3 glass-lg px-8 py-4 rounded-full border border-[var(--gradient-violet)]/10 gradient-border-card">
            <Mail className="text-[var(--gradient-violet)]" size={24} />
            <a href="mailto:hr@exposysdata.com" className="text-lg font-semibold text-gradient-static hover:underline">
              hr@exposysdata.com
            </a>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-24 neon-section-bg">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#1a1033]">Our <span className="text-gradient">Location</span></h2>
          <div className="mb-8 rounded-3xl overflow-hidden glass-lg h-[400px] shadow-lg animate-fade-in-up border border-[var(--gradient-violet)]/10 gradient-border-card">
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
          <p className="text-center text-muted-foreground text-sm animate-fade-in-up">
            📍 YVR CAVE- Exposys Data Labs, Bengaluru
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--gradient-violet)] via-[var(--gradient-cyan)] to-[var(--gradient-rose)] animate-aurora bg-[length:400%_400%]" />
        <div className="container text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6 text-white">Ready to Work With Us?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto text-white/80">
            Let's collaborate to bring your vision to life with cutting-edge technology solutions.
          </p>
          <Button
            size="lg"
            className="bg-white text-[var(--gradient-violet)] hover:bg-white/90 rounded-2xl hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)] transition-all duration-300"
            onClick={() => onNavigate('contact')}
          >
            Get in Touch <ArrowRight className="ml-2" size={20} />
          </Button>
        </div>
      </section>
    </div>
  );
}
