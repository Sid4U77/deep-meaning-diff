import { useState } from 'react';
import { HeroSection } from '@/components/HeroSection';
import { MemoryPalaceViewer } from '@/components/MemoryPalaceViewer';
import { FeatureCards } from '@/components/FeatureCards';
import { HowItWorks } from '@/components/HowItWorks';
import { TechStack } from '@/components/TechStack';
import { Footer } from '@/components/Footer';
import { FileUpload } from '@/components/FileUpload';

const Index = () => {
  const [showDemo, setShowDemo] = useState(false);
  const [notes, setNotes] = useState<string>('');

  const handleNotesUpload = (uploadedNotes: string) => {
    setNotes(uploadedNotes);
    setShowDemo(true);
  };

  const handleTryDemo = () => {
    // Load sample notes for demo
    const sampleNotes = `# Memory Palace Demo

## Frontend Development
- React fundamentals
- State management
- Component architecture
- Hooks and lifecycle

## 3D Graphics
- Three.js basics
- React Three Fiber
- 3D scene composition
- Lighting and materials

## Data Structures
- Arrays and objects
- Trees and graphs
- Hash tables
- Algorithms

## Web APIs
- Fetch and async
- LocalStorage
- WebGL context
- File handling`;
    
    setNotes(sampleNotes);
    setShowDemo(true);
  };

  return (
    <div className="min-h-screen bg-gradient-hero text-foreground">
      {!showDemo ? (
        <>
          <HeroSection onTryDemo={handleTryDemo} />
          <FeatureCards />
          <HowItWorks />
          <TechStack />
          <FileUpload onNotesUpload={handleNotesUpload} />
          <Footer />
        </>
      ) : (
        <div className="min-h-screen">
          <div className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  Memory Palace Viewer
                </h1>
                <p className="text-muted-foreground mt-2">
                  Navigate your knowledge in 3D space
                </p>
              </div>
              <button
                onClick={() => setShowDemo(false)}
                className="px-6 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors"
              >
                Back to Home
              </button>
            </div>
            <MemoryPalaceViewer notes={notes} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;