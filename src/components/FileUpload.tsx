import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

interface FileUploadProps {
  onNotesUpload: (notes: string) => void;
}

export const FileUpload = ({ onNotesUpload }: FileUploadProps) => {
  const [dragActive, setDragActive] = useState(false);
  const [textNotes, setTextNotes] = useState('');
  const [fileName, setFileName] = useState('');

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (file.type === 'text/markdown' || file.name.endsWith('.md') || file.type === 'text/plain') {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setTextNotes(content);
      };
      reader.readAsText(file);
    } else {
      alert('Please upload a markdown (.md) or text (.txt) file.');
    }
  };

  const handleSubmit = () => {
    if (textNotes.trim()) {
      onNotesUpload(textNotes);
    }
  };

  const clearFile = () => {
    setFileName('');
    setTextNotes('');
  };

  return (
    <section className="py-20 px-4 bg-secondary/5">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Upload Your Knowledge
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Drop your markdown files or paste your notes to create your personalized 3D memory palace
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-card rounded-xl p-8 border border-border/50 shadow-card"
        >
          {/* File Drop Zone */}
          <div
            className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 ${
              dragActive 
                ? 'border-primary bg-primary/5' 
                : 'border-border hover:border-primary/50 hover:bg-primary/5'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              accept=".md,.txt"
              onChange={handleFileInput}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            
            <div className="space-y-4">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Upload className="w-8 h-8 text-primary" />
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Drop your files here or click to browse
                </h3>
                <p className="text-muted-foreground">
                  Supports Markdown (.md) and Text (.txt) files
                </p>
              </div>
            </div>
          </div>

          {/* File Preview */}
          {fileName && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 flex items-center justify-between bg-secondary/20 rounded-lg p-4"
            >
              <div className="flex items-center space-x-3">
                <FileText className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">{fileName}</span>
              </div>
              <button
                onClick={clearFile}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {/* Text Area */}
          <div className="mt-6">
            <label className="block text-sm font-medium mb-3">
              Or paste your notes directly:
            </label>
            <Textarea
              value={textNotes}
              onChange={(e) => setTextNotes(e.target.value)}
              placeholder="# My Knowledge Base

## Frontend Development
- React fundamentals
- State management
- Component architecture

## Backend Development
- API design
- Database management
- Authentication"
              className="min-h-[200px] bg-background/50 border-border/50 focus:border-primary"
            />
          </div>

          {/* Submit Button */}
          <div className="mt-6 flex justify-center">
            <Button
              onClick={handleSubmit}
              disabled={!textNotes.trim()}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
            >
              <Upload className="mr-2 h-5 w-5" />
              Create Memory Palace
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};