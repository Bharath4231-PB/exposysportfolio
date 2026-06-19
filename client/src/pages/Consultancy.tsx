import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

const T = {
  bg:        '#F8FAF4',
  sectionBg: '#F3F7EE',
  primary:   '#5B8C51',
  secondary: '#8FBF7A',
  highlight: '#E8B86D',
  text:      '#0F172A',
  muted:     '#4B5563',
  cardBg:    '#ffffff',
  border:    '#2B2B2B',
  cardShadow:'0 8px 24px rgba(0,0,0,0.06)',
  radius:    20,
} as const;

const cardStyle: React.CSSProperties = {
  background: T.cardBg,
  border: `1.5px solid ${T.border}`,
  borderRadius: T.radius,
  boxShadow: T.cardShadow,
};

interface ConsultancyProps {
  onNavigate: (section: string) => void;
}

export default function Consultancy({ onNavigate }: ConsultancyProps) {
  const consultancyProjects = [
    {
      title: 'Data Science',
      description: 'Consulting on predictive analysis, data pipelines, business intelligence dashboards, and statistical models.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Blockchain Technology',
      description: 'Smart contract development, decentralized consensus protocol auditing, and secure ledger configurations.',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'IOT (Internet of Things)',
      description: 'Embedded system firmware, sensor array integration, smart automation triggers, and edge network analytics.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Security & Encryption',
      description: 'End-to-end network penetration testing, digital threat mitigation, server hardening, and compliance.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Natural Language Processing',
      description: 'Developing custom semantic analysis engines, automated voice response, chatbots, and model training.',
      image: 'https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Image Processing',
      description: 'Deploying neural networks for object tracking, facial recognition modules, and automatic image enhancement.',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Machine Learning',
      description: 'Training and deploying deep learning models, classification algorithms, and high-performance ML workloads.',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Cloud Computing',
      description: 'Optimizing infrastructure scaling, serverless deployment pipelines, containerization, and resource budgeting.',
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80',
    },
  ];

  return (
    <div style={{
      background: `linear-gradient(to bottom, rgba(124,58,237,0.08) 0%, rgba(6,182,212,0.03) 35%, ${T.bg} 75%)`,
      color: T.text,
      minHeight: '100vh',
    }}>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute rounded-full blur-3xl animate-float"
            style={{ width: 500, height: 500, background: 'rgba(91,140,81,0.10)', top: '-8%', left: '-6%' }} />
          <div className="absolute rounded-full blur-3xl animate-float"
            style={{ width: 420, height: 420, background: 'rgba(143,191,122,0.08)', bottom: '5%', right: '-4%', animationDelay: '2s' }} />
        </div>

        <div className="container relative z-10">
          {/* Back */}
          <button onClick={() => onNavigate('home')}
            className="group flex items-center gap-2 text-sm font-semibold mb-10 transition-all duration-300"
            style={{ color: T.primary }}>
            <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" strokeWidth={1.5} />
            Back to Home
          </button>

          <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full shadow-sm"
              style={{ background: T.primary, border: `1.5px solid ${T.border}` }}>
              <span className="text-[11px] font-bold tracking-widest uppercase text-white">
                Consultancy Division
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.15]">
              Expert IT Consultancy & <br />
              <span style={{ color: T.primary }}>Project Implementation</span>
            </h1>

            <p className="text-base leading-relaxed" style={{ color: T.muted }}>
              We are a leading, professionally managed multi-disciplinary consultancy group in the field of Artificial Intelligence, Data Science, and Machine Learning. Our focus is to deliver customer satisfaction with state-of-the-art technological architectures and security standards.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid Section */}
      <section className="py-10 pb-32">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {consultancyProjects.map((proj, i) => (
              <div key={i} className="group relative overflow-hidden transition-all duration-400 min-h-[320px] flex flex-col justify-end"
                style={{ ...cardStyle, animationDelay: `${i * 0.05}s` }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)';
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 40px rgba(0,0,0,0.18)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                  (e.currentTarget as HTMLElement).style.boxShadow = T.cardShadow;
                }}
              >
                {/* Background image container with hover zoom */}
                <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-105"
                  style={{
                    backgroundImage: `url(${proj.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
                {/* Dark overlay gradient to ensure text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-slate-950/40 opacity-90 transition-opacity duration-300 group-hover:opacity-95" />

                {/* Content positioned over background */}
                <div className="relative z-10 p-6 text-white flex flex-col h-full justify-between pt-16">
                  <div>
                    <h3 className="text-lg font-bold mb-2 text-white group-hover:text-[#8FBF7A] transition-colors duration-300">{proj.title}</h3>
                    <p className="text-[0.82rem] leading-relaxed text-slate-200">{proj.description}</p>
                  </div>
                  <div className="mt-4 flex items-center gap-1.5 text-[0.80rem] font-bold text-[#8FBF7A]">
                    <CheckCircle2 size={13} /> Active Projects
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-20 bg-slate-950 text-white relative overflow-hidden">
        {/* Background design pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1.5px, transparent 1.5px)',
          backgroundSize: '24px 24px',
        }} />
        <div className="container text-center relative z-10 max-w-3xl">
          <h2 className="text-3xl font-bold mb-4">Have an ambitious project idea?</h2>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            Get in touch with our engineering architects today to discuss stack selection, resource costing, and delivery schedules.
          </p>
          <Button size="lg"
            className="group text-white font-bold px-10 py-6 text-base"
            style={{
              background: `linear-gradient(135deg, ${T.primary}, #7BAA6C)`,
              border: 'none', borderRadius: 14,
              boxShadow: '0 6px 24px rgba(91,140,81,0.30)',
              transition: 'all 0.35s cubic-bezier(0.22,1,0.36,1)',
            }}
            onClick={() => onNavigate('contact')}>
            Schedule A Strategy Session
            <ArrowRight size={16} strokeWidth={1.8} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>
    </div>
  );
}
