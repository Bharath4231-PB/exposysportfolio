import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, Brain, Zap, TrendingUp, Shield } from 'lucide-react';

interface ServiceAIProps {
  onNavigate: (section: string) => void;
}

export default function ServiceAI({ onNavigate }: ServiceAIProps) {
  const features = [
    {
      icon: Brain,
      title: 'Machine Learning Models',
      description: 'Custom ML models trained on your data for predictive analytics and automation.',
    },
    {
      icon: Zap,
      title: 'Real-time Processing',
      description: 'Process large datasets in real-time with optimized algorithms.',
    },
    {
      icon: TrendingUp,
      title: 'Data Analytics',
      description: 'Extract actionable insights from complex data patterns.',
    },
    {
      icon: Shield,
      title: 'Secure & Scalable',
      description: 'Enterprise-grade security with cloud-native architecture.',
    },
  ];

  const useCases = [
    {
      title: 'Predictive Maintenance',
      description: 'Predict equipment failures before they happen, reducing downtime by 40%.',
      image: '/manus-storage/ai-project-showcase_842537c9.png',
    },
    {
      title: 'Customer Intelligence',
      description: 'Understand customer behavior and personalize experiences at scale.',
      image: '/manus-storage/data-science-project_93d3bffe.png',
    },
    {
      title: 'Fraud Detection',
      description: 'Real-time anomaly detection to protect your business from fraud.',
      image: '/manus-storage/team-collaboration_b58c5e18.png',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-card to-background overflow-hidden py-20">
        {/* Background Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 bg-accent/20 rounded-full blur-3xl" style={{ top: '10%', left: '10%' }} />
          <div className="absolute w-96 h-96 bg-accent/10 rounded-full blur-3xl" style={{ bottom: '10%', right: '10%' }} />
        </div>

        <div className="container relative z-10">
          <button
            onClick={() => onNavigate('services')}
            className="flex items-center gap-2 text-accent hover:text-accent/80 mb-8 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Services
          </button>

          <div className="max-w-4xl">
            <div className="inline-block glass-lg px-6 py-3 rounded-full mb-6 animate-fade-in-down">
              <span className="text-sm font-semibold text-accent flex items-center gap-2">
                <Brain size={16} />
                AI & Machine Learning
              </span>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in-up">
              Intelligent Automation Powered by AI
            </h1>

            <p className="text-xl text-muted-foreground mb-12 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              Transform your business with cutting-edge artificial intelligence and machine learning solutions. From predictive analytics to autonomous systems, we deliver intelligent solutions that drive growth and innovation.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <Button
                size="lg"
                className="glass-lg hover:glass-glow text-lg px-8 py-6 group"
                onClick={() => onNavigate('contact')}
              >
                Start Your AI Journey
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="glass-lg hover:glass text-lg px-8 py-6"
                onClick={() => onNavigate('internship')}
              >
                Join Our Team
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 neon-section-bg">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center animate-fade-in-up">
            Our AI Capabilities
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 stagger-children">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={idx}
                  className="glass-lg p-8 hover-glass animate-fade-in-up"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="mb-4 p-4 bg-accent/10 w-fit rounded-lg">
                    <Icon className="text-accent" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-24 neon-section-bg-alt">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center animate-fade-in-up">
            Real-World Applications
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
            {useCases.map((useCase, idx) => (
              <Card
                key={idx}
                className="glass-lg overflow-hidden hover-glass group animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="h-48 bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center group-hover:from-accent/30 group-hover:to-accent/20 transition-colors">
                  <div className="text-center text-muted-foreground">
                    <Brain size={48} className="mx-auto mb-2 opacity-50" />
                    <p className="text-sm font-semibold">{useCase.image}</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{useCase.title}</h3>
                  <p className="text-muted-foreground">{useCase.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-24 neon-section-bg">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center animate-fade-in-up">
            Technology Stack
          </h2>
        </div>

        {/* Train Row */}
        <div className="train-track mb-4">
          <div className="train-belt">
            {[...['TensorFlow', 'PyTorch', 'Scikit-learn', 'Apache Spark', 'AWS SageMaker', 'Google Cloud AI', 'Azure ML', 'Kubernetes'], ...['TensorFlow', 'PyTorch', 'Scikit-learn', 'Apache Spark', 'AWS SageMaker', 'Google Cloud AI', 'Azure ML', 'Kubernetes'], ...['TensorFlow', 'PyTorch', 'Scikit-learn', 'Apache Spark', 'AWS SageMaker', 'Google Cloud AI', 'Azure ML', 'Kubernetes']].map((tech, idx) => (
              <div key={idx} className="train-card">
                <div className="train-card-icon">
                  <Brain className="text-accent" size={20} />
                </div>
                <span className="font-semibold text-sm text-foreground">{tech}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Train Row 2 (reverse) */}
        <div className="train-track">
          <div className="train-belt train-belt--reverse">
            {[...['Kubernetes', 'Azure ML', 'Google Cloud AI', 'AWS SageMaker', 'Apache Spark', 'Scikit-learn', 'PyTorch', 'TensorFlow'], ...['Kubernetes', 'Azure ML', 'Google Cloud AI', 'AWS SageMaker', 'Apache Spark', 'Scikit-learn', 'PyTorch', 'TensorFlow'], ...['Kubernetes', 'Azure ML', 'Google Cloud AI', 'AWS SageMaker', 'Apache Spark', 'Scikit-learn', 'PyTorch', 'TensorFlow']].map((tech, idx) => (
              <div key={idx} className="train-card">
                <div className="train-card-icon">
                  <Zap className="text-accent" size={20} />
                </div>
                <span className="font-semibold text-sm text-foreground">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-accent via-accent/80 to-accent text-accent-foreground">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
            Ready to Unlock AI Potential?
          </h2>
          <p className="text-lg mb-12 max-w-2xl mx-auto opacity-90 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Let's discuss how AI can transform your business and create competitive advantage.
          </p>
          <Button
            size="lg"
            className="bg-accent-foreground text-accent hover:bg-accent-foreground/90 px-8 py-6 text-lg animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
            onClick={() => onNavigate('contact')}
          >
            Schedule a Consultation
            <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}
