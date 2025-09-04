# Memory Palace Maker 🏰

**Navigate Your Knowledge in 3D Space**

Transform your notes and outlines into immersive 3D memory palaces that enhance learning and memory retention through spatial visualization.

![Memory Palace Maker](https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1200&h=600&fit=crop)

## ✨ Features

### 🎮 Interactive 3D Experience
- **Immersive Navigation**: Explore your knowledge in a fully interactive 3D environment
- **Spatial Memory**: Leverage the ancient memory palace technique with modern technology
- **Real-time Interaction**: Hover, click, and navigate through your personalized learning space

### 🧠 Smart Content Processing
- **Auto-Layout Generation**: Automatically converts markdown and structured notes into spatial 3D layouts
- **Intelligent Parsing**: Transforms headings into rooms, sections into objects, and concepts into interactive elements
- **Color-Coded Topics**: Each knowledge domain gets its own color scheme for better organization

### 🎨 Modern Design
- **Beautiful UI**: Clean, modern interface built with React and Tailwind CSS
- **Smooth Animations**: Framer Motion powered transitions and interactions
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### 🔧 Developer-Friendly
- **TypeScript**: Full type safety and excellent developer experience
- **React Three Fiber**: Declarative 3D graphics with React paradigms
- **Modular Architecture**: Clean, maintainable code structure

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/memory-palace-maker.git
cd memory-palace-maker

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to see your Memory Palace Maker in action!

## 📁 Project Structure

```
src/
├── components/
│   ├── HeroSection.tsx          # Landing page hero with 3D background
│   ├── MemoryPalaceViewer.tsx   # Main 3D palace component
│   ├── FeatureCards.tsx         # Feature showcase cards
│   ├── HowItWorks.tsx          # Step-by-step guide
│   ├── TechStack.tsx           # Technology showcase
│   ├── FileUpload.tsx          # Note upload interface
│   ├── Footer.tsx              # Footer with CTAs
│   └── ui/                     # Reusable UI components
├── pages/
│   └── Index.tsx               # Main application entry
├── lib/
│   └── utils.ts               # Utility functions
└── index.css                  # Global styles and design system
```

## 🎯 How It Works

### 1. Upload Your Notes 📝
- Support for Markdown (.md) and text (.txt) files
- Drag & drop interface or direct text input
- Paste your existing notes directly into the editor

### 2. AI Processing 🤖
- Intelligent parsing of document structure
- Automatic spatial layout generation
- Rooms created from main headings (# Heading)
- Objects generated from subheadings (## Subheading)
- Concepts extracted from bullet points (- Item)

### 3. Explore Your Palace 🎮
- Navigate with mouse: click & drag to rotate, scroll to zoom
- Interactive tooltips on hover show detailed information
- Color-coded objects help categorize different topics
- Mini-map shows your current location in the palace

### 4. Save & Share 💾
- Export palace layouts for future use
- Share with others to help them learn
- Save progress and return to your palaces anytime

## 🛠 Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **3D Graphics**: Three.js with React Three Fiber
- **3D Helpers**: React Three Drei for common 3D components
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion for smooth transitions
- **Icons**: Lucide React for beautiful, consistent icons
- **Build Tool**: Vite for fast development and optimized builds

## 🎨 Design Philosophy

Memory Palace Maker combines the ancient art of memory palaces with cutting-edge web technology:

- **Spatial Learning**: Leverages human spatial memory capabilities
- **Visual Hierarchy**: Clear information architecture through 3D space
- **Interactive Discovery**: Learning through exploration and interaction
- **Aesthetic Appeal**: Beautiful design that makes learning enjoyable

## 🔮 Future Enhancements

### Planned Features
- **Backend Integration**: User accounts and cloud storage with FastAPI
- **Advanced AI**: GPT integration for intelligent content suggestions
- **Collaboration**: Share and collaborate on memory palaces
- **Mobile VR**: WebXR support for immersive mobile experiences
- **Templates**: Pre-built palace templates for common subjects
- **Analytics**: Learning progress tracking and optimization

### Technical Roadmap
- Database integration for persistent storage
- Real-time collaboration features
- Advanced 3D physics and interactions
- Export to VR formats (OBJ, GLTF)
- Offline-first architecture with PWA features

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run type checking
npm run type-check

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📸 Screenshots

### Hero Section
![Hero Section](https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop)

### 3D Memory Palace
![3D Palace View](https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=400&fit=crop)

### Interactive Features
![Interactive Elements](https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=400&fit=crop)

## 📄 License

MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by the ancient Greek and Roman memory palace technique
- Built with modern web technologies and React ecosystem
- Special thanks to the Three.js and React Three Fiber communities

---

**"Turn your knowledge into a palace you'll never forget"** 🏰✨

[Live Demo](https://memory-palace-maker.vercel.app) | [Documentation](https://docs.memory-palace-maker.com) | [Community](https://discord.gg/memory-palace-maker)