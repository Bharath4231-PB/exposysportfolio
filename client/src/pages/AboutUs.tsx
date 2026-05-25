import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Linkedin, Twitter, Users, Target, Lightbulb, ArrowRight } from 'lucide-react';

interface AboutUsProps {
  onNavigate: (section: string) => void;
}

export default function AboutUs({ onNavigate }: AboutUsProps) {
  const teamMembers = [
    {
      name: 'Y Vishnuvardhan',
      role: 'Founder & CEO',
      bio: 'Visionary leader with expertise in AI, Data Science, and Enterprise Solutions. IIT Alumni driving innovation in technology.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663645096638/DD9Aa597j6bDWzxLdkzoUD/team-member-1-KRriMb49dhKn8gjpBUSKmJ.webp',
    },
    {
      name: 'Srinivas C Reddy',
      role: 'Co Founder',
      bio: 'Technology strategist with deep expertise in enterprise solutions and business transformation. NIT Alumni.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663645096638/DD9Aa597j6bDWzxLdkzoUD/team-member-2-FS6GHu44bRXv3enVBdzpi9.webp',
    },
    {
      name: 'Rajesh Kumar',
      role: 'Lead AI/ML Engineer',
      bio: 'Expert in machine learning and deep learning. Passionate about building scalable AI solutions for enterprise clients.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663645096638/DD9Aa597j6bDWzxLdkzoUD/team-member-3-Kq56mSVGoMY2cmwUk4KEBC.webp',
    },
    {
      name: 'Priya Sharma',
      role: 'Product Manager',
      bio: 'Strategic thinker focused on delivering innovative products. Experienced in agile methodologies and user-centric design.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663645096638/DD9Aa597j6bDWzxLdkzoUD/team-member-4-EayKDJVhCDhoChSKJVb2VG.webp',
    },
    {
      name: 'Arjun Singh',
      role: 'DevOps Engineer',
      bio: 'Cloud infrastructure specialist with expertise in AWS and Kubernetes. Ensures seamless deployment and scaling.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663645096638/DD9Aa597j6bDWzxLdkzoUD/team-member-5-7M5qMpyFuFiP6R7ywXUkYf.webp',
    },
    {
      name: 'Neha Patel',
      role: 'UX/UI Designer',
      bio: 'Creative designer passionate about user experience. Specializes in creating intuitive and beautiful interfaces.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663645096638/DD9Aa597j6bDWzxLdkzoUD/team-member-6-AsLAce8PVpdB5F3Z8pkRmp.webp',
    },
    {
      name: 'Vikram Desai',
      role: 'Project Manager',
      bio: 'Experienced project manager with 15+ years in IT industry. Ensures projects are delivered on time and within budget.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663645096638/DD9Aa597j6bDWzxLdkzoUD/team-member-7-TPWWtx9MbMvZX8gqCuPEpE.webp',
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
            <Card className="p-8 glass-lg hover-glass transition-all-smooth hover:shadow-lg hover:-translate-y-2">
              <div className="mb-4 p-3 bg-accent/10 w-fit rounded-lg">
                <Target className="text-accent" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
              <p className="text-muted-foreground">
                To deliver innovative technology solutions that empower businesses to achieve their goals and transform their operations.
              </p>
            </Card>

            <Card className="p-8 glass-lg hover-glass transition-all-smooth hover:shadow-lg hover:-translate-y-2" style={{ animationDelay: '0.1s' }}>
              <div className="mb-4 p-3 bg-accent/10 w-fit rounded-lg">
                <Lightbulb className="text-accent" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
              <p className="text-muted-foreground">
                To be the leading technology partner for businesses worldwide, known for innovation, quality, and customer success.
              </p>
            </Card>

            <Card className="p-8 glass-lg hover-glass transition-all-smooth hover:shadow-lg hover:-translate-y-2" style={{ animationDelay: '0.2s' }}>
              <div className="mb-4 p-3 bg-accent/10 w-fit rounded-lg">
                <Users className="text-accent" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Our Values</h3>
              <p className="text-muted-foreground">
                Innovation, integrity, excellence, and customer-centricity guide everything we do and how we work.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Our Core Team</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Meet the talented professionals driving innovation at Exposys Data Labs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 stagger-children">
            {teamMembers.map((member, idx) => (
              <Card
                key={idx}
                className="overflow-hidden glass-lg hover-glass transition-all-smooth hover:shadow-lg hover:-translate-y-2 group"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div className="h-48 overflow-hidden bg-gradient-to-br from-accent/10 to-accent/5">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                  <p className="text-sm font-semibold text-accent mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{member.bio}</p>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-accent/10 rounded-lg transition-colors">
                      <Linkedin size={16} className="text-accent" />
                    </button>
                    <button className="p-2 hover:bg-accent/10 rounded-lg transition-colors">
                      <Twitter size={16} className="text-accent" />
                    </button>
                    <button className="p-2 hover:bg-accent/10 rounded-lg transition-colors">
                      <Mail size={16} className="text-accent" />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-24 bg-card">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12">Our Focus Areas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {focusAreas.map((area, idx) => (
              <div
                key={idx}
                className="p-4 glass-lg hover:bg-accent/10 transition-all-smooth rounded-lg text-center cursor-pointer hover:-translate-y-1"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <p className="font-semibold text-foreground">{area}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Board Members */}
      <section className="py-24 bg-background">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-6">Contact Our Leadership</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Have questions or want to discuss partnership opportunities? Reach out to our team.
          </p>
          <div className="inline-flex items-center gap-3 glass-lg px-8 py-4 rounded-full">
            <Mail className="text-accent" size={24} />
            <a href="mailto:hr@exposysdata.com" className="text-lg font-semibold text-accent hover:underline">
              hr@exposysdata.com
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-accent to-accent/80 text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Work With Us?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Let's collaborate to bring your vision to life with cutting-edge technology solutions.
          </p>
          <Button
            size="lg"
            className="bg-white text-accent hover:bg-white/90"
            onClick={() => onNavigate('contact')}
          >
            Get in Touch <ArrowRight className="ml-2" size={20} />
          </Button>
        </div>
      </section>
    </div>
  );
}
