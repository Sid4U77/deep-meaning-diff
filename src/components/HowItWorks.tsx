import { motion } from 'framer-motion';
import { Upload, Cpu, Eye, Download } from 'lucide-react';

const steps = [
  {
    number: 1,
    icon: Upload,
    title: 'Upload Your Notes',
    description: 'Import your markdown files, structured outlines, or paste your notes directly into the platform.',
    color: 'from-purple-500 to-blue-500'
  },
  {
    number: 2,
    icon: Cpu,
    title: 'AI Processing',
    description: 'Our intelligent system analyzes your content structure and automatically generates a spatial layout.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    number: 3,
    icon: Eye,
    title: 'Explore Your Palace',
    description: 'Navigate through your 3D memory palace, interact with objects, and discover your knowledge in a new way.',
    color: 'from-cyan-500 to-pink-500'
  },
  {
    number: 4,
    icon: Download,
    title: 'Save & Share',
    description: 'Export your memory palace for future use or share it with others to help them learn too.',
    color: 'from-pink-500 to-purple-500'
  }
];

export const HowItWorks = () => {
  return (
    <section className="py-20 px-4 bg-secondary/5">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              How It Works
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Transform your knowledge into an immersive 3D experience in just four simple steps
          </p>
        </motion.div>
        
        <div className="relative">
          {/* Connection Lines */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent -translate-y-1/2" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="relative"
              >
                {/* Step Card */}
                <div className="bg-card rounded-xl p-8 border border-border/50 shadow-card hover:shadow-elevated transition-all duration-300 relative z-10">
                  {/* Step Number */}
                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                    {step.number}
                  </div>
                  
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${step.color} p-4 mb-6 mx-auto`}>
                    <step.icon className="w-full h-full text-white" />
                  </div>
                  
                  {/* Content */}
                  <div className="text-center">
                    <h3 className="text-xl font-semibold mb-4 text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
                
                {/* Connection Arrow (Desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-6 w-12 h-6 -translate-y-1/2 z-20">
                    <div className="w-full h-0.5 bg-primary/50 relative">
                      <div className="absolute right-0 top-1/2 w-0 h-0 -translate-y-1/2 border-l-4 border-l-primary/50 border-y-2 border-y-transparent" />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};