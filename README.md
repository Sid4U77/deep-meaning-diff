# DeepDiffPDF - Semantic Document Analysis

🔍 **AI-powered PDF comparison that understands meaning, not just text changes**

DeepDiffPDF is a revolutionary document analysis tool that goes beyond simple text differences to identify semantic changes between PDF documents. Using advanced machine learning embeddings, it highlights what actually changed in meaning.

![DeepDiffPDF Demo](https://via.placeholder.com/800x400/217-91-60/FFFFFF?text=DeepDiffPDF+Demo)

## ✨ Features

- **🎯 Semantic Analysis**: Detects meaningful differences, not just character changes
- **📊 Side-by-side Comparison**: Clean, professional PDF viewer with highlighted differences  
- **🎚️ Adjustable Sensitivity**: Fine-tune similarity threshold (50%-100%)
- **🎨 Visual Diff Categories**:
  - 🟢 **Added**: New content in Document B
  - 🔴 **Removed**: Content deleted from Document A  
  - 🟡 **Modified**: Semantically similar but changed content
- **📤 Export Options**: Download results as JSON or annotated PDF
- **🚀 Fast Processing**: Sentence-level analysis with confidence scores

## 🛠️ Technology Stack

### Frontend
- **React 18** + **TypeScript** - Modern, type-safe UI development
- **Vite** - Lightning-fast build tool and dev server  
- **TailwindCSS** - Utility-first styling with custom design system
- **shadcn/ui** - Beautiful, accessible component library
- **Lucide React** - Crisp, consistent icons

### Backend (Planned)
- **FastAPI** (Python) - High-performance API framework
- **PyMuPDF** - PDF text extraction and processing
- **SentenceTransformers** - MiniLM model for semantic embeddings
- **NumPy/SciPy** - Efficient similarity calculations

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Modern web browser with PDF support

### Installation

```bash
# Clone the repository
git clone https://github.com/yourname/deepdiffpdf.git
cd deepdiffpdf

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:8080` to see DeepDiffPDF in action!

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 📖 How It Works

1. **Upload Documents**: Drag & drop two PDF files into the comparison zones
2. **AI Processing**: Our semantic analysis engine:
   - Extracts text page-by-page using PyMuPDF
   - Generates sentence embeddings with MiniLM-L6-v2
   - Computes cosine similarity scores between all sentence pairs
   - Identifies additions, deletions, and semantic modifications
3. **Visual Results**: View differences with confidence scores and export options

## 🎨 Design Philosophy  

DeepDiffPDF emphasizes **clarity and professionalism**:
- Clean, minimal interface inspired by tools like GitHub and Notion
- Semantic color coding for immediate visual comprehension
- Responsive design that works on all devices
- Accessibility-first component architecture

## 🔧 Configuration

Adjust the similarity threshold to control detection sensitivity:
- **High threshold (90%+)**: Only major semantic changes  
- **Medium threshold (75-89%)**: Balanced detection
- **Low threshold (50-74%)**: Subtle differences and paraphrasing

## 📈 Roadmap

- [ ] **Backend Integration**: FastAPI + SentenceTransformers  
- [ ] **Advanced Models**: Support for domain-specific embeddings
- [ ] **Batch Processing**: Multiple document pairs
- [ ] **Real-time Collaboration**: Share analysis results
- [ ] **Custom Models**: Upload your own embedding models

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- 📚 [Documentation](https://deepdiffpdf.com/docs)
- 💬 [Discord Community](https://discord.gg/deepdiffpdf)  
- 🐛 [Issue Tracker](https://github.com/yourname/deepdiffpdf/issues)

---

## Why This Matters

Traditional diff tools only catch character-level changes. DeepDiffPDF understands context:

**Traditional diff** might miss:
```
"Revenue increased 15%" → "Earnings grew 15%"
```

**DeepDiffPDF** recognizes these are semantically similar but highlights the subtle terminology change that could be important in legal or financial contexts.

Perfect for:
- 📋 **Contract Reviews** - Spot meaningful clause changes
- 📊 **Report Comparisons** - Track evolving metrics and insights  
- 🎓 **Academic Papers** - Identify conceptual modifications
- ⚖️ **Legal Documents** - Catch critical terminology shifts

*Built with ❤️ for document professionals who demand precision*