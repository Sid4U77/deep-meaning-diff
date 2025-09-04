import { motion } from 'framer-motion';
import { Github, ExternalLink, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Footer = () => {
  return (
    <footer className="py-16 px-4 border-t border-border/50">
      <div className="container mx-auto">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Ready to Build Your Memory Palace?
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Transform your knowledge into an unforgettable 3D experience and revolutionize the way you learn and remember.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg"
              >
                <ExternalLink className="mr-2 h-5 w-5" />
                Start Building Now
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                className="border-primary/20 text-foreground hover:bg-primary/5 px-8 py-4 text-lg"
                asChild
              >
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-5 w-5" />
                  View on GitHub
                </a>
              </Button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="border-t border-border/50 pt-8"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="text-lg font-bold bg-gradient-primary bg-clip-text text-transparent">
                  Memory Palace Maker
                </div>
                <div className="h-6 w-px bg-border/50" />
                <p className="text-muted-foreground text-sm">
                  Turn your knowledge into a palace you'll never forget
                </p>
              </div>
              
              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <a href="#" className="hover:text-foreground transition-colors">
                  Documentation
                </a>
                <a href="#" className="hover:text-foreground transition-colors">
                  Examples
                </a>
                <a href="#" className="hover:text-foreground transition-colors">
                  API Reference
                </a>
                <a href="#" className="hover:text-foreground transition-colors">
                  Community
                </a>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                © 2024 Memory Palace Maker. Built with passion for learning and memory enhancement.
              </p>
              
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <span>Made with</span>
                <Heart className="w-4 h-4 text-red-500 fill-current" />
                <span>for learners everywhere</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};