import { useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCw, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface PDFViewerProps {
  fileA: File;
  fileB: File;
  threshold: number;
}

// Mock diff data for demonstration
const mockDiffs = {
  page1: {
    added: [
      { id: '1', text: 'This paragraph was added in the new version and represents new content that wasn\'t present before.', score: 0.92 },
      { id: '2', text: 'Additional safety measures have been implemented.', score: 0.88 }
    ],
    removed: [
      { id: '3', text: 'This old paragraph was completely removed from the document.', score: 0.95 }
    ],
    modified: [
      { 
        id: '4', 
        original: 'The quarterly revenue increased by 15% compared to last year.',
        new: 'The quarterly revenue increased by 18% compared to last year.',
        score: 0.75
      }
    ]
  }
};

export const PDFViewer = ({ fileA, fileB, threshold }: PDFViewerProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [showDiffsOnly, setShowDiffsOnly] = useState(false);
  const totalPages = 5; // Mock total pages

  const filteredDiffs = {
    added: mockDiffs.page1.added.filter(diff => diff.score >= threshold),
    removed: mockDiffs.page1.removed.filter(diff => diff.score >= threshold),
    modified: mockDiffs.page1.modified.filter(diff => diff.score <= threshold)
  };

  const totalDiffs = filteredDiffs.added.length + filteredDiffs.removed.length + filteredDiffs.modified.length;

  return (
    <div className="space-y-6">
      {/* Viewer Controls */}
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm font-medium min-w-20 text-center">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            <Separator orientation="vertical" className="h-6" />

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}
              >
                <ZoomOut className="h-4 w-4" />
              </Button>
              <span className="text-sm min-w-16 text-center">{Math.round(zoom * 100)}%</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setZoom(Math.min(2, zoom + 0.25))}
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-diff-added-bg text-diff-added">
                +{filteredDiffs.added.length} Added
              </Badge>
              <Badge variant="secondary" className="bg-diff-removed-bg text-diff-removed">
                -{filteredDiffs.removed.length} Removed  
              </Badge>
              <Badge variant="secondary" className="bg-diff-modified-bg text-diff-modified">
                ~{filteredDiffs.modified.length} Modified
              </Badge>
            </div>

            <Separator orientation="vertical" className="h-6" />

            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowDiffsOnly(!showDiffsOnly)}
            >
              {showDiffsOnly ? <Eye className="h-4 w-4 mr-2" /> : <EyeOff className="h-4 w-4 mr-2" />}
              {showDiffsOnly ? 'Show All' : 'Diffs Only'}
            </Button>
          </div>
        </div>
      </Card>

      {/* Side-by-side PDF View */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Document A */}
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Document A (Original)</h3>
              <Badge variant="outline">{fileA.name}</Badge>
            </div>
            
            <div className="bg-muted/30 rounded-lg p-6 min-h-96" style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}>
              <div className="space-y-4 text-sm">
                <p className="leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
                
                <p className="leading-relaxed bg-diff-removed-bg text-diff-removed p-2 rounded border-l-4 border-diff-removed">
                  {filteredDiffs.removed[0]?.text}
                </p>
                
                <p className="leading-relaxed">
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                
                <p className="leading-relaxed bg-diff-modified-bg text-diff-modified p-2 rounded border-l-4 border-diff-modified">
                  {filteredDiffs.modified[0]?.original}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Document B */}
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Document B (Comparison)</h3>
              <Badge variant="outline">{fileB.name}</Badge>
            </div>
            
            <div className="bg-muted/30 rounded-lg p-6 min-h-96" style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}>
              <div className="space-y-4 text-sm">
                <p className="leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
                
                <p className="leading-relaxed bg-diff-added-bg text-diff-added p-2 rounded border-l-4 border-diff-added">
                  {filteredDiffs.added[0]?.text}
                </p>
                
                <p className="leading-relaxed">
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                
                <p className="leading-relaxed bg-diff-modified-bg text-diff-modified p-2 rounded border-l-4 border-diff-modified">
                  {filteredDiffs.modified[0]?.new}
                </p>

                <p className="leading-relaxed bg-diff-added-bg text-diff-added p-2 rounded border-l-4 border-diff-added">
                  {filteredDiffs.added[1]?.text}
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Diff Summary */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4">Semantic Analysis Summary</h3>
        <div className="grid gap-4">
          {filteredDiffs.added.map((diff) => (
            <div key={diff.id} className="flex items-start gap-3 p-3 bg-diff-added-bg rounded-lg border-l-4 border-diff-added">
              <Badge className="mt-1 bg-diff-added text-white">+</Badge>
              <div className="flex-1">
                <p className="text-sm">{diff.text}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Confidence: {(diff.score * 100).toFixed(0)}%
                </p>
              </div>
            </div>
          ))}
          
          {filteredDiffs.removed.map((diff) => (
            <div key={diff.id} className="flex items-start gap-3 p-3 bg-diff-removed-bg rounded-lg border-l-4 border-diff-removed">
              <Badge className="mt-1 bg-diff-removed text-white">-</Badge>
              <div className="flex-1">
                <p className="text-sm">{diff.text}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Confidence: {(diff.score * 100).toFixed(0)}%
                </p>
              </div>
            </div>
          ))}
          
          {filteredDiffs.modified.map((diff) => (
            <div key={diff.id} className="flex items-start gap-3 p-3 bg-diff-modified-bg rounded-lg border-l-4 border-diff-modified">
              <Badge className="mt-1 bg-diff-modified text-white">~</Badge>
              <div className="flex-1 space-y-2">
                <div>
                  <p className="text-xs text-muted-foreground">Original:</p>
                  <p className="text-sm">{diff.original}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Modified:</p>
                  <p className="text-sm">{diff.new}</p>
                </div>
                <p className="text-xs text-muted-foreground">
                  Similarity: {(diff.score * 100).toFixed(0)}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};