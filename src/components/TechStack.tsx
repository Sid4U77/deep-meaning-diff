import { motion } from 'framer-motion';

const technologies = [
  {
    name: 'React',
    logo: '⚛️',
    description: 'Modern UI framework',
    category: 'Frontend'
  },
  {
    name: 'Three.js',
    logo: '🎮',
    description: '3D graphics library',
    category: 'Graphics'
  },
  {
    name: 'React Three Fiber',
    logo: '🧵',
    description: 'React renderer for Three.js',
    category: 'Graphics'
  },
  {
    name: 'TypeScript',
    logo: '📘',
    description: 'Type-safe JavaScript',
    category: 'Language'
  },
  {
    name: 'Tailwind CSS',
    logo: '🎨',
    description: 'Utility-first CSS',
    category: 'Styling'
  },
  {
    name: 'Framer Motion',
    logo: '✨',
    description: 'Animation library',
    category: 'Animation'
  },
  {
    name: 'Vite',
    logo: '⚡',
    description: 'Fast build tool',
    category: 'Build'
  },
  {
    name: 'Lucide Icons',
    logo: '🎯',
    description: 'Beautiful icons',
    category: 'Icons'
  }
];

export const TechStack = () => {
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
              Built with Modern Tech
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
            Powered by cutting-edge technologies for the best performance and user experience
          </p>
          <p className="text-lg text-primary font-medium">
            "Where innovation meets memory enhancement"
          </p>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group"
            >
              <div className="bg-card rounded-xl p-6 border border-border/50 shadow-card hover:shadow-elevated transition-all duration-300 text-center h-full">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {tech.logo}
                </div>
                
                <h3 className="font-semibold text-foreground mb-2">
                  {tech.name}
                </h3>
                
                <p className="text-sm text-muted-foreground mb-3">
                  {tech.description}
                </p>
                
                <span className="inline-block px-3 py-1 text-xs bg-primary/10 text-primary rounded-full">
                  {tech.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground text-lg">
            Ready to dive deeper? Check out our{' '}
            <a 
              href="#" 
              className="text-primary hover:text-primary/80 underline underline-offset-4 transition-colors"
            >
              technical documentation
            </a>
            {' '}for implementation details.
          </p>
        </motion.div>
      </div>
    </section>
  );
};