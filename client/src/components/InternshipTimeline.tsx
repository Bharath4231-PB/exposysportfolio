import { CheckCircle2, Clock } from 'lucide-react';

export default function InternshipTimeline() {
  const timeline = [
    {
      step: 1,
      title: 'Application',
      description: 'Submit your application with resume and details',
      duration: '1-2 days',
    },
    {
      step: 2,
      title: 'Mini Project',
      description: 'Complete a mini project assignment to showcase skills',
      duration: '3-7 days',
    },
    {
      step: 3,
      title: 'Evaluation',
      description: 'Our team reviews your project and provides feedback',
      duration: '2-3 days',
    },
    {
      step: 4,
      title: 'Internship Begins',
      description: 'Start your internship with real projects and mentorship',
      duration: 'Variable',
    },
  ];

  return (
    <div className="py-12">
      <h3 className="text-2xl font-bold mb-8 text-center">Internship Process</h3>
      <div className="relative">
        {/* Timeline line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-accent to-accent/30 transform -translate-x-1/2" />

        {/* Timeline items */}
        <div className="space-y-8">
          {timeline.map((item, index) => (
            <div key={index} className="relative animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="md:flex items-center">
                {/* Left side - odd items */}
                {index % 2 === 0 && (
                  <div className="md:w-1/2 md:pr-8 md:text-right">
                    <div className="bg-card border border-border rounded-lg p-6 hover:border-accent transition-colors">
                      <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                      <p className="text-muted-foreground mb-3">{item.description}</p>
                      <div className="flex items-center justify-end gap-2 text-sm text-accent">
                        <Clock size={16} />
                        {item.duration}
                      </div>
                    </div>
                  </div>
                )}

                {/* Center - timeline dot */}
                <div className="flex justify-center md:w-0">
                  <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-accent rounded-full border-4 border-background">
                    <CheckCircle2 size={24} className="text-accent-foreground" />
                  </div>
                </div>

                {/* Right side - even items */}
                {index % 2 === 1 && (
                  <div className="md:w-1/2 md:pl-8">
                    <div className="bg-card border border-border rounded-lg p-6 hover:border-accent transition-colors">
                      <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                      <p className="text-muted-foreground mb-3">{item.description}</p>
                      <div className="flex items-center gap-2 text-sm text-accent">
                        <Clock size={16} />
                        {item.duration}
                      </div>
                    </div>
                  </div>
                )}

                {/* Placeholder for odd items */}
                {index % 2 === 0 && <div className="hidden md:block md:w-1/2" />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
