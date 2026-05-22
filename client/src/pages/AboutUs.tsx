import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Linkedin, Twitter, Users, Target, Lightbulb, ArrowRight } from 'lucide-react';

interface AboutUsProps {
  onNavigate: (section: string) => void;
}

export default function AboutUs({ onNavigate }: AboutUsProps) {
  const boardMembers = [
    {
      name: 'Y Vishnuvardhan',
      role: 'Founder & CEO',
      bio: 'Visionary leader with expertise in AI, Data Science, and Enterprise Solutions. IIT Alumni driving innovation in technology.',
      image: '/manus-storage/team-member-ceo_532b50fb.png',
    },
    {
      name: 'Srinivas C Reddy',
      role: 'Co Founder',
      bio: 'Technology strategist with deep expertise in enterprise solutions and business transformation. NIT Alumni.',
      image: '/manus-storage/team-member-cofounder_8e9249d0.png',
    },
  ];

  const focusAreas = [
    'Artificial Intelligence',
    'Machine Learning',
    'Deep Learning',
    'Data Science',
    'Automation',
    'Big Data',
    'Blockchain',
    'IoT Solutions',
    'Robotics',
    'Cloud Computing',
    'Web Development',
    'Mobile Development',
  ];

  const stats = [
    { number: '150+', label: 'Projects Completed' },
    { number: '50+', label: 'Team Members' },
    { number: '100+', label: 'Happy Clients' },
    { number: '10+', label: 'Years Experience' },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-background via-card to-background overflow-hidden py-20">
        {/* Background Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 bg-accent/20 rounded-full blur-3xl" style={{ top: '10%', left: '10%' }} />
          <div className="absolute w-96 h-96 bg-accent/10 rounded-full blur-3xl" style={{ bottom: '10%', right: '10%' }} />
        </div>

        <div className="container relative z-10 text-center">
          <div className="inline-block glass-lg px-6 py-3 rounded-full mb-6 animate-fade-in-down">
            <span className="text-sm font-semibold text-accent flex items-center gap-2 justify-center">
              <Users size={16} />
              About Exposys Data Labs
            </span>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in-up">
            Solving Real-World Problems Through Innovation
          </h1>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Based in Bengaluru, India, we specialize in cutting-edge technology solutions for businesses worldwide.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-left">
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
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

            <div className="grid grid-cols-2 gap-4 animate-fade-in-right">
              {stats.map((stat, idx) => (
                <Card
                  key={idx}
                  className="p-6 text-center glass-lg hover-glass transition-colors"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="text-4xl font-bold text-accent mb-2">{stat.number}</div>
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-card">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
            <div className="p-8 glass-lg hover-glass rounded-xl transition-all-smooth animate-fade-in-up">
              <div className="mb-4 p-3 bg-accent/10 w-fit rounded-lg">
                <Target className="text-accent" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
              <p className="text-muted-foreground">
                To tap and train the best brainpower to solve real-world challenges through innovation and technology.
              </p>
            </div>

            <div className="p-8 glass-lg hover-glass rounded-xl transition-all-smooth animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="mb-4 p-3 bg-accent/10 w-fit rounded-lg">
                <Lightbulb className="text-accent" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
              <p className="text-muted-foreground">
                To be a global leader in AI, data science, and emerging technologies that transform businesses and society.
              </p>
            </div>

            <div className="p-8 glass-lg hover-glass rounded-xl transition-all-smooth animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="mb-4 p-3 bg-accent/10 w-fit rounded-lg">
                <Users className="text-accent" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Our Values</h3>
              <p className="text-muted-foreground">
                Innovation, excellence, integrity, and collaboration in everything we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Board Section */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in-up">Our Team</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              Our Core Team Members are prestigious alumni of IIT and NIT
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto mb-16 stagger-children">
            {boardMembers.map((member, idx) => (
              <Card
                key={idx}
                className="p-8 glass-lg hover-glass transition-all-smooth hover:shadow-lg hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center text-4xl flex-shrink-0">
                    {member.image}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{member.name}</h3>
                    <p className="text-accent font-semibold">{member.role}</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6">{member.bio}</p>
                <div className="flex gap-3">
                  <button className="p-2 hover:bg-accent/10 rounded-lg transition-colors">
                    <Linkedin size={20} className="text-accent" />
                  </button>
                  <button className="p-2 hover:bg-accent/10 rounded-lg transition-colors">
                    <Twitter size={20} className="text-accent" />
                  </button>
                </div>
              </Card>
            ))}
          </div>

          {/* Contact Board Members */}
          <div className="max-w-2xl mx-auto glass-lg p-12 rounded-2xl text-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-2xl font-bold mb-4">Contact Our Board Members</h3>
            <p className="text-muted-foreground mb-6">
              For inquiries, partnerships, or business opportunities, reach out to our leadership team.
            </p>
            <div className="flex items-center justify-center gap-2 mb-6">
              <Mail className="text-accent" size={24} />
              <a href="mailto:hr@exposysdata.com" className="text-xl font-semibold text-accent hover:text-accent/80 transition-colors">
                hr@exposysdata.com
              </a>
            </div>
            <Button
              size="lg"
              className="glass-lg hover:glass-glow"
              onClick={() => window.location.href = 'mailto:hr@exposysdata.com'}
            >
              Send Email
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-24 bg-card">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center animate-fade-in-up">Our Focus Areas</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 stagger-children">
            {focusAreas.map((area, idx) => (
              <Card
                key={idx}
                className="p-6 glass-lg hover-glass text-center animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <p className="font-semibold">{area}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-accent via-accent/80 to-accent text-accent-foreground">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
            Ready to Work With Us?
          </h2>
          <p className="text-lg mb-12 max-w-2xl mx-auto opacity-90 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Let's discuss how we can help transform your business with innovative technology solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <Button
              size="lg"
              className="bg-accent-foreground text-accent hover:bg-accent-foreground/90 px-8 py-6 text-lg"
              onClick={() => onNavigate('contact')}
            >
              Get in Touch
              <ArrowRight className="ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-accent-foreground text-accent-foreground hover:bg-accent-foreground/10 px-8 py-6 text-lg"
              onClick={() => onNavigate('careers')}
            >
              Join Our Team
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
