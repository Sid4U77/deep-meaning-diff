import { motion } from 'framer-motion';
import { Box, Zap, Palette, Download, Eye, Navigation } from 'lucide-react';

const features = [
  {
    icon: Box,
    title: 'Auto-Layout Generation',
    description: 'Automatically converts your notes into spatial 3D layouts with rooms, halls, and objects representing different concepts.',
    color: 'from-purple-500 to-blue-500'
  },
  {
    icon: Eye,
    title: 'Interactive Tooltips',
    description: 'Hover over any object in your memory palace to see detailed information and connections to related concepts.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Palette,
    title: 'Color-Coded Topics',
    description: 'Each topic area gets its own color scheme, making it easier to navigate and remember different knowledge domains.',
    color: 'from-cyan-500 to-pink-500'
  },
  {
    icon: Navigation,
    title: '3D Navigation',
    description: 'Navigate your knowledge space with smooth 3D controls. Orbit, zoom, and explore your memory palace from any angle.',
    color: 'from-pink-500 to-yellow-500'
  },
  {
    icon: Zap,
    title: 'Real-time Processing',
    description: 'Upload markdown or structured notes and watch them transform into an immersive 3D experience in seconds.',
    color: 'from-yellow-500 to-green-500'
  },
  {
    icon: Download,
    title: 'Export & Save',
    description: 'Save your memory palaces for later use or export them to share with others. Your knowledge, preserved forever.',
    color: 'from-green-500 to-purple-500'
  }
];

export const FeatureCards = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Powerful Features
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to transform your knowledge into unforgettable 3D experiences
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <div className="h-full bg-gradient-card rounded-xl p-8 border border-border/50 shadow-card hover:shadow-elevated transition-all duration-300">
                <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${feature.color} p-4 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-full h-full text-white" />
                </div>
                
                <h3 className="text-xl font-semibold mb-4 text-foreground">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};