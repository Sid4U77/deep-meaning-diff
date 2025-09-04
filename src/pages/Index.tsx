import { useState } from 'react';
import { FileUploadZone } from '@/components/FileUploadZone';
import { PDFViewer } from '@/components/PDFViewer';
import { DiffControls } from '@/components/DiffControls';
import { Header } from '@/components/Header';
import { Card } from '@/components/ui/card';

const Index = () => {
  const [fileA, setFileA] = useState<File | null>(null);
  const [fileB, setFileB] = useState<File | null>(null);
  const [similarityThreshold, setSimilarityThreshold] = useState(0.85);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileUpload = (file: File, zone: 'A' | 'B') => {
    if (zone === 'A') {
      setFileA(file);
    } else {
      setFileB(file);
    }
  };

  const processDiff = async () => {
    if (!fileA || !fileB) return;
    
    setIsProcessing(true);
    // Simulate processing time
    setTimeout(() => {
      setIsProcessing(false);
    }, 2000);
  };

  const showResults = fileA && fileB && !isProcessing;

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {!showResults ? (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                DeepDiffPDF
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Upload two PDFs to discover semantic differences beyond simple text comparison. 
                Our AI analyzes meaning, not just words.
              </p>
            </div>

            <Card className="p-8 shadow-elevated">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-card-foreground">Document A (Original)</h3>
                  <FileUploadZone
                    onFileSelect={(file) => handleFileUpload(file, 'A')}
                    selectedFile={fileA}
                    label="Upload first PDF"
                  />
                </div>
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-card-foreground">Document B (Comparison)</h3>
                  <FileUploadZone
                    onFileSelect={(file) => handleFileUpload(file, 'B')}
                    selectedFile={fileB}
                    label="Upload second PDF"
                  />
                </div>
              </div>

              {fileA && fileB && (
                <div className="mt-8 pt-8 border-t">
                  <DiffControls
                    threshold={similarityThreshold}
                    onThresholdChange={setSimilarityThreshold}
                    onProcess={processDiff}
                    isProcessing={isProcessing}
                  />
                </div>
              )}
            </Card>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Semantic Differences</h2>
              <DiffControls
                threshold={similarityThreshold}
                onThresholdChange={setSimilarityThreshold}
                onProcess={processDiff}
                isProcessing={isProcessing}
                compact
              />
            </div>
            <PDFViewer fileA={fileA} fileB={fileB} threshold={similarityThreshold} />
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;