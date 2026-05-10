import { Card } from '@/components/ui/card';
import { Users, Target, Lightbulb } from 'lucide-react';
import { useEffect, useState } from 'react';

interface AboutProps {
  onNavigate: (section: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  const [stats, setStats] = useState({ projects: 0, team: 0, clients: 0, experience: 0 });

  useEffect(() => {
    // Animate stats
    const intervals = [
      setInterval(() => setStats(s => ({ ...s, projects: Math.min(s.projects + 5, 150) })), 20),
      setInterval(() => setStats(s => ({ ...s, team: Math.min(s.team + 1, 50) })), 30),
      setInterval(() => setStats(s => ({ ...s, clients: Math.min(s.clients + 2, 100) })), 25),
      setInterval(() => setStats(s => ({ ...s, experience: Math.min(s.experience + 0.1, 10) })), 50),
    ];
    return () => intervals.forEach(i => clearInterval(i));
  }, []);

  const team = [
    {
      name: 'Y Vishnuvardhan',
      role: 'Founder & CEO',
      bio: 'Visionary leader driving innovation in AI and data science.',
    },
    {
      name: 'Srinivas C Reddy',
      role: 'Co-Founder',
      bio: 'Technology strategist with expertise in enterprise solutions.',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-card to-background">
        <div className="container">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">About Exposys</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in-up">
              Solving real-world business problems through innovation and technology
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-left">
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-muted-foreground mb-4">
                Exposys Data Labs is based in Bengaluru, India, and specializes in solving real-world business problems through cutting-edge technology.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                We focus on Automation, Big Data, Artificial Intelligence, Machine Learning, Deep Learning, and Data Science to deliver transformative solutions.
              </p>
              <p className="text-lg text-muted-foreground">
                Our team is dedicated to tapping and training the best talent to tackle tomorrow's challenges today.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 animate-fade-in-right">
              <Card className="p-6 text-center border-border hover:border-accent transition-colors">
                <div className="text-4xl font-bold text-accent mb-2">{Math.round(stats.projects)}</div>
                <p className="text-muted-foreground">Projects Completed</p>
              </Card>
              <Card className="p-6 text-center border-border hover:border-accent transition-colors">
                <div className="text-4xl font-bold text-accent mb-2">{Math.round(stats.team)}</div>
                <p className="text-muted-foreground">Team Members</p>
              </Card>
              <Card className="p-6 text-center border-border hover:border-accent transition-colors">
                <div className="text-4xl font-bold text-accent mb-2">{Math.round(stats.clients)}</div>
                <p className="text-muted-foreground">Happy Clients</p>
              </Card>
              <Card className="p-6 text-center border-border hover:border-accent transition-colors">
                <div className="text-4xl font-bold text-accent mb-2">{stats.experience.toFixed(1)}+</div>
                <p className="text-muted-foreground">Years Experience</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-card">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
            <div className="p-8 bg-background border border-border rounded-xl hover:border-accent transition-all-smooth">
              <div className="mb-4 p-3 bg-accent/10 w-fit rounded-lg">
                <Target className="text-accent" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Our Mission</h3>
              <p className="text-muted-foreground">
                To tap and train the best brainpower to solve real-world challenges through innovation and technology.
              </p>
            </div>
            <div className="p-8 bg-background border border-border rounded-xl hover:border-accent transition-all-smooth">
              <div className="mb-4 p-3 bg-accent/10 w-fit rounded-lg">
                <Lightbulb className="text-accent" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Our Vision</h3>
              <p className="text-muted-foreground">
                To be a global leader in AI, data science, and emerging technologies that transform businesses and society.
              </p>
            </div>
            <div className="p-8 bg-background border border-border rounded-xl hover:border-accent transition-all-smooth">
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

      {/* Team Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center">Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto stagger-children">
            {team.map((member, index) => (
              <Card
                key={index}
                className="p-8 border-border hover:border-accent transition-all-smooth hover:shadow-lg"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-accent/20 rounded-full mb-4 flex items-center justify-center">
                  <Users className="text-accent" size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                <p className="text-accent font-semibold mb-3">{member.role}</p>
                <p className="text-muted-foreground">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-20 bg-card">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center">Our Focus Areas</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Data Science', 'Blockchain', 'IoT', 'Security', 'NLP', 'Image Processing', 'Machine Learning', 'Cloud Computing'].map((area, index) => (
              <div
                key={index}
                className="p-4 bg-background border border-border rounded-lg text-center hover:border-accent transition-colors"
              >
                <p className="font-semibold">{area}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
