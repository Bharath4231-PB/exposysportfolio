import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  ArrowLeft, ArrowRight, Brain, Zap, TrendingUp, Shield,
  Activity, Cpu, Lock, CheckCircle2, Server, Terminal, Database, Code, Users
} from 'lucide-react';

/* ═══════════════════════════════════════════════════════════
   DESIGN TOKENS — OpenAI/NVIDIA inspired Enterprise Blue & Navy theme
   ═══════════════════════════════════════════════════════════ */
const T = {
  primary:      '#2563EB', // Enterprise Blue
  secondary:    '#3B82F6', // Electric Blue
  accent:       '#06B6D4', // Cyan Accent
  lightBg:      '#E0F2FE', // Light Blue
  navy:         '#0A2540', // Deep Navy
  bg:           '#F8FAFC', // Main Background
  sectionBg:    '#FFFFFF', // Alternate Section
  softSectionBg:'#F1F5F9', // Soft Section Background
  headings:     '#0F172A',
  bodyText:     '#475569',
  mutedText:    '#64748B',
  border:       '#E2E8F0',
  radius:       20,
  shadow:       '0 10px 25px rgba(10,37,64,0.05)',
  shadowLg:     '0 20px 40px rgba(10,37,64,0.08)',
} as const;

interface ServiceAIProps {
  onNavigate: (section: string) => void;
}

export default function ServiceAI({ onNavigate }: ServiceAIProps) {
  // Counters for AI Impact Section
  const [accuracy, setAccuracy] = useState(0);
  const [records, setRecords] = useState(0);
  const [projects, setProjects] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setAccuracy(Math.min(Math.round((98 / steps) * step), 98));
      setRecords(Math.min(Math.round((50 / steps) * step), 50));
      setProjects(Math.min(Math.round((300 / steps) * step), 300));

      if (step >= steps) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: Brain,
      title: 'Machine Learning Models',
      description: 'Custom ML models trained on your data for predictive analytics and automation.',
      metric: '99.2%',
      metricLabel: 'Accuracy',
      glowColor: 'rgba(37,99,235,0.15)',
      image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: Zap,
      title: 'Real-time Processing',
      description: 'Process large datasets in real-time with optimized algorithms.',
      metric: '<120ms',
      metricLabel: 'Latency',
      glowColor: 'rgba(6,182,212,0.15)',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: TrendingUp,
      title: 'Data Analytics',
      description: 'Extract actionable insights from complex data patterns.',
      metric: '50M+',
      metricLabel: 'Records Processed',
      glowColor: 'rgba(59,130,246,0.15)',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: Shield,
      title: 'Secure & Scalable',
      description: 'Enterprise-grade security with cloud-native architecture.',
      metric: '99.99%',
      metricLabel: 'Uptime',
      glowColor: 'rgba(10,37,64,0.15)',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80'
    },
  ];

  const useCases = [
    {
      title: 'Predictive Maintenance',
      description: 'Predict equipment failures before they happen, reducing downtime by 40%.',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Customer Intelligence',
      description: 'Understand customer behavior and personalize experiences at scale.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Fraud Detection',
      description: 'Real-time anomaly detection to protect your business from fraud.',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const technologies = [
    { name: 'OpenAI', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/openai/openai-original.svg' },
    { name: 'Azure AI', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg' },
    { name: 'Google Vertex AI', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg' },
    { name: 'AWS SageMaker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
    { name: 'Databricks', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/databricks/databricks-original.svg' },
    { name: 'TensorFlow', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
    { name: 'PyTorch', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg' },
    { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
    { name: 'Apache Spark', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apache/apache-original.svg' },
    { name: 'Hugging Face', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
    { name: 'LangChain', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'MLflow', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' }
  ];

  return (
    <div className="w-full font-sans antialiased text-[#475569] bg-[#F8FAFC]">
      {/* ══════════════════════════════════════════════════════
          HERO
          ══════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#F8FAFC] py-20 border-b border-[#E2E8F0]">
        {/* Soft abstract blobs & glowing lights */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute rounded-full blur-3xl animate-float"
            style={{ width: 600, height: 600, background: 'rgba(37,99,235,0.08)', top: '-15%', left: '-5%' }} />
          <div className="absolute rounded-full blur-3xl animate-float"
            style={{ width: 500, height: 500, background: 'rgba(6,182,212,0.06)', bottom: '10%', right: '-5%', animationDelay: '3s' }} />
          <div className="absolute w-3 h-3 rounded-full animate-ping" style={{ background: T.primary, opacity: 0.3, top: '25%', right: '15%' }} />
          <div className="absolute w-2 h-2 rounded-full animate-pulse" style={{ background: T.accent, opacity: 0.4, top: '65%', right: '40%', animationDelay: '1.5s' }} />
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-8">
          {/* Back button */}
          <button onClick={() => onNavigate('services')}
            className="group flex items-center gap-2 text-sm font-semibold mb-12 transition-all duration-300 hover:opacity-80"
            style={{ color: T.primary }}>
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Services
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left text column */}
            <div className="lg:col-span-6 space-y-8 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full"
                style={{ background: 'rgba(37,99,235,0.06)', border: `1.5px solid rgba(37,99,235,0.15)` }}>
                <Brain size={14} className="text-blue-600 animate-pulse" />
                <span className="text-[11px] font-bold tracking-widest uppercase text-blue-600">
                  AI & Machine Learning
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-[#0F172A]">
                Intelligent Automation
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Powered by AI</span>
              </h1>

              <p className="text-[1.05rem] leading-relaxed max-w-xl text-[#475569]">
                Transform your business with cutting-edge artificial intelligence and machine learning solutions. From predictive analytics to autonomous systems, we deliver intelligent solutions that drive growth and innovation.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Button size="lg"
                  className="group text-white font-semibold px-8 py-6 text-[0.95rem] shadow-lg shadow-blue-500/20 hover:scale-[1.02] transition-transform duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${T.primary}, ${T.secondary})`,
                    borderRadius: 12,
                  }}
                  onClick={() => onNavigate('contact')}>
                  Get Started
                  <ArrowRight size={15} className="ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                </Button>
                <Button size="lg" variant="outline"
                  className="group font-semibold px-8 py-6 text-[0.95rem] hover:bg-slate-50 hover:scale-[1.02] transition-all duration-300"
                  style={{
                    background: '#FFFFFF', color: T.headings,
                    border: `1.5px solid ${T.border}`, borderRadius: 12,
                  }}
                  onClick={() => onNavigate('contact')}>
                  Talk to Our Experts
                  <Users size={15} className="ml-2 group-hover:scale-125 transition-transform duration-300" />
                </Button>
              </div>
            </div>

            {/* Right Dashboard Visualization */}
            <div className="lg:col-span-6 relative animate-scale-in" style={{ animationDelay: '0.15s' }}>
              {/* Outer Dashboard Mockup */}
              <div className="relative mx-auto max-w-[540px]">
                {/* Floating Widgets */}
                <div className="absolute -left-10 top-16 z-20 bg-white/95 backdrop-blur px-4 py-3 rounded-2xl border border-slate-100 shadow-xl flex items-center gap-3 animate-float">
                  <div className="p-2 bg-blue-50 rounded-xl">
                    <Cpu size={18} className="text-blue-600" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">AI Model Status</div>
                    <div className="text-xs font-bold text-slate-800">Training Active</div>
                  </div>
                </div>

                <div className="absolute -right-8 top-1/2 z-20 bg-white/95 backdrop-blur px-4 py-3 rounded-2xl border border-slate-100 shadow-xl flex items-center gap-3 animate-float" style={{ animationDelay: '1.5s' }}>
                  <div className="p-2 bg-cyan-50 rounded-xl">
                    <Activity size={18} className="text-cyan-600" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Inference Speed</div>
                    <div className="text-xs font-bold text-slate-800">120ms Latency</div>
                  </div>
                </div>

                <div className="absolute left-1/4 -bottom-6 z-20 bg-white/95 backdrop-blur px-6 py-3.5 rounded-2xl border border-slate-100 shadow-xl flex items-center gap-3 animate-float" style={{ animationDelay: '0.8s' }}>
                  <div className="p-2 bg-emerald-50 rounded-xl">
                    <CheckCircle2 size={18} className="text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Integrations</div>
                    <div className="Secure & Scalable text-xs font-bold text-slate-800">99.99% Secure</div>
                  </div>
                </div>

                {/* Main Dashboard Panel */}
                <div className="bg-white rounded-[24px] border border-[#E2E8F0] shadow-2xl p-6 relative overflow-hidden">
                  {/* Chrome header */}
                  <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-red-400" />
                      <span className="w-3 h-3 rounded-full bg-yellow-400" />
                      <span className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono">AI Analytics Panel</span>
                  </div>

                  {/* Top Stats Cards */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Model Accuracy</div>
                      <div className="text-2xl font-extrabold text-[#0F172A] mt-1 flex items-baseline gap-1">
                        98.6%
                        <span className="text-[10px] text-emerald-500 font-bold">▲ 0.4%</span>
                      </div>
                      {/* Mini sparkline */}
                      <div className="h-6 w-full mt-2">
                        <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                          <path d="M0,25 Q15,10 30,18 T60,5 T90,12 T100,2" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Predictions</div>
                      <div className="text-2xl font-extrabold text-[#0F172A] mt-1 flex items-baseline gap-1">
                        24.8K
                        <span className="text-[10px] text-emerald-500 font-bold">▲ 12.5%</span>
                      </div>
                      {/* Mini bar chart */}
                      <div className="flex items-end justify-between gap-1 h-6 mt-2">
                        <div className="bg-blue-100 w-full rounded-sm" style={{ height: '35%' }} />
                        <div className="bg-blue-200 w-full rounded-sm" style={{ height: '60%' }} />
                        <div className="bg-blue-300 w-full rounded-sm" style={{ height: '45%' }} />
                        <div className="bg-blue-400 w-full rounded-sm" style={{ height: '80%' }} />
                        <div className="bg-blue-600 w-full rounded-sm" style={{ height: '95%' }} />
                      </div>
                    </div>
                  </div>

                  {/* Mid Row Chart Indicator */}
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 mb-4 flex items-center justify-between">
                    <div>
                      <div className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Data Processed</div>
                      <div className="text-xl font-extrabold text-[#0F172A] mt-0.5">50.2M Records</div>
                    </div>
                    {/* Circle loader */}
                    <div className="relative w-10 h-10">
                      <svg className="w-full h-full transform -rotate-95" viewBox="0 0 36 36">
                        <path className="text-slate-200" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        <path className="text-blue-600" strokeDasharray="80, 100" strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-slate-600">80%</div>
                    </div>
                  </div>

                  {/* Console line */}
                  <div className="bg-[#0A2540] text-slate-300 p-3.5 rounded-xl font-mono text-[10px] space-y-1">
                    <div className="flex items-center gap-1.5 text-cyan-400">
                      <Terminal size={10} />
                      <span>ai_pipeline_running</span>
                    </div>
                    <div className="text-slate-400">&gt; model_evaluation_complete: epoch=90, val_loss=0.045</div>
                    <div className="text-emerald-400">&gt; production_model_accuracy = 98.6% (verified)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          AI CAPABILITIES SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white border-b border-[#E2E8F0]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-4">Our AI Capabilities</h2>
            <p className="text-slate-500">Accelerate your business digital transformation with tailored capabilities built on modern model architectures.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div key={idx}
                  className="group relative bg-[#FFFFFF] border border-[#E2E8F0] p-5 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
                  style={{
                    borderRadius: 20,
                    boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                  }}>
                  {/* Hover glow background effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[20px] pointer-events-none"
                    style={{
                      border: `1.5px solid ${T.primary}`,
                      boxShadow: `0 0 25px ${feat.glowColor}`,
                    }} />

                  <div className="space-y-4">
                    {/* Visual image */}
                    {feat.image && (
                      <div className="w-full h-32 rounded-xl overflow-hidden border border-slate-100 shrink-0">
                        <img src={feat.image} alt={feat.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-blue-50/50 text-[#2563EB]">
                        <Icon size={18} strokeWidth={1.8} />
                      </div>
                      <h3 className="text-base font-bold text-[#0F172A]">{feat.title}</h3>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed min-h-[48px]">{feat.description}</p>
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-3 flex items-center justify-between">
                    <span className="text-xs text-slate-400 font-semibold">{feat.metricLabel}</span>
                    <span className="text-sm font-extrabold text-[#2563EB]">{feat.metric}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          REAL-WORLD APPLICATIONS
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-4">Real-World Applications</h2>
            <p className="text-slate-500">Deploy enterprise solutions that integrate machine learning into active industrial and corporate systems.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {useCases.map((uc, idx) => (
              <Card key={idx}
                className="overflow-hidden border border-[#E2E8F0] transition-all duration-300 hover:shadow-xl group"
                style={{ borderRadius: 20, background: '#FFFFFF' }}>
                <div className="relative h-56 overflow-hidden">
                  <img src={uc.image} alt={uc.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/70 backdrop-blur px-2.5 py-1 rounded">Case Study</span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-[#0F172A]">{uc.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed h-12 overflow-hidden">{uc.description}</p>
                  <div className="pt-2">
                    <button onClick={() => onNavigate('contact')}
                      className="inline-flex items-center text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors group/btn">
                      Learn More
                      <ArrowRight size={13} className="ml-1 group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          TECHNOLOGY STACK
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white border-b border-[#E2E8F0] overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 mb-16">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-4">Technology Stack</h2>
            <p className="text-slate-500">Our solutions leverage official SDK integrations, robust frameworks, and state-of-the-art models.</p>
          </div>
        </div>

        {/* Double-marquee scrolling rows */}
        <div className="train-track mb-6">
          <div className="train-belt">
            {[...technologies, ...technologies, ...technologies].map((tech, idx) => (
              <div key={idx} className="train-card flex items-center gap-2 px-5 py-3 rounded-full border border-slate-100 shadow-sm bg-white hover:border-blue-400 hover:shadow transition-all duration-300">
                <img src={tech.logo} alt={tech.name} className="w-5 h-5 object-contain" />
                <span className="text-xs font-bold text-[#0F172A]">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="train-track">
          <div className="train-belt train-belt--reverse">
            {[...technologies, ...technologies, ...technologies].reverse().map((tech, idx) => (
              <div key={idx} className="train-card flex items-center gap-2 px-5 py-3 rounded-full border border-slate-100 shadow-sm bg-white hover:border-blue-400 hover:shadow transition-all duration-300">
                <img src={tech.logo} alt={tech.name} className="w-5 h-5 object-contain" />
                <span className="text-xs font-bold text-[#0F172A]">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          AI IMPACT SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-4">AI Impact Section</h2>
            <p className="text-slate-500">Measurable performance metrics demonstrating our enterprise-grade delivery standards.</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-8 bg-white border border-slate-100 rounded-2xl shadow-sm text-center space-y-2">
              <div className="text-4xl md:text-5xl font-black text-blue-600">{accuracy}%</div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Prediction Accuracy</div>
            </div>

            <div className="p-8 bg-white border border-slate-100 rounded-2xl shadow-sm text-center space-y-2">
              <div className="text-4xl md:text-5xl font-black text-blue-600">{records}M+</div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Records Analyzed</div>
            </div>

            <div className="p-8 bg-white border border-slate-100 rounded-2xl shadow-sm text-center space-y-2">
              <div className="text-4xl md:text-5xl font-black text-blue-600">{projects}+</div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Projects Delivered</div>
            </div>

            <div className="p-8 bg-white border border-slate-100 rounded-2xl shadow-sm text-center space-y-2">
              <div className="text-4xl md:text-5xl font-black text-blue-600">99.99%</div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">System Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CTA SECTION
          ══════════════════════════════════════════════════════ */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-br from-[#0A2540] to-[#0c3157] text-white">
        {/* Decorative Grid / Connection lines background */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="container relative z-10 mx-auto px-4 md:px-8 text-center max-w-4xl space-y-8">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Unlock the Power of Artificial Intelligence</h2>
          <p className="text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Transform your business with enterprise-grade AI solutions that improve efficiency, automate workflows, and accelerate growth.
          </p>
          <div className="pt-4">
            <Button size="lg"
              className="text-blue-600 font-bold px-8 py-6 text-sm hover:bg-slate-50 transition-colors shadow-xl shadow-blue-950/50 bg-white hover:scale-105 transition-transform"
              style={{ borderRadius: 12 }}
              onClick={() => onNavigate('contact')}>
              Schedule AI Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

