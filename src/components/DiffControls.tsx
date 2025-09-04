import { useState } from 'react';
import { Play, Settings, Download, BarChart3, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

interface DiffControlsProps {
  threshold: number;
  onThresholdChange: (threshold: number) => void;
  onProcess: () => void;
  isProcessing: boolean;
  compact?: boolean;
}

export const DiffControls = ({ 
  threshold, 
  onThresholdChange, 
  onProcess, 
  isProcessing,
  compact = false 
}: DiffControlsProps) => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  if (compact) {
    return (
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Label className="text-sm whitespace-nowrap">Similarity Threshold:</Label>
          <div className="w-32">
            <Slider
              value={[threshold]}
              onValueChange={(value) => onThresholdChange(value[0])}
              min={0.5}
              max={1.0}
              step={0.05}
              className="cursor-pointer"
            />
          </div>
          <Badge variant="secondary" className="min-w-12 justify-center">
            {(threshold * 100).toFixed(0)}%
          </Badge>
        </div>
        
        <Button onClick={onProcess} disabled={isProcessing} variant="outline" size="sm">
          {isProcessing ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <BarChart3 className="h-4 w-4 mr-2" />
          )}
          Reanalyze
        </Button>

        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Analysis Settings</h3>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => setShowAdvanced(!showAdvanced)}
        >
          <Settings className="h-4 w-4 mr-2" />
          {showAdvanced ? 'Hide' : 'Show'} Advanced
        </Button>
      </div>

      <div className="grid gap-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Similarity Threshold</Label>
            <Badge variant="secondary">
              {(threshold * 100).toFixed(0)}% match required
            </Badge>
          </div>
          <Slider
            value={[threshold]}
            onValueChange={(value) => onThresholdChange(value[0])}
            min={0.5}
            max={1.0}
            step={0.05}
            className="cursor-pointer"
          />
          <p className="text-sm text-muted-foreground">
            Lower values detect more subtle differences, higher values focus on major changes
          </p>
        </div>

        {showAdvanced && (
          <Card className="p-4 bg-muted/50">
            <div className="space-y-4">
              <h4 className="font-medium">Advanced Options</h4>
              <div className="grid gap-4 text-sm">
                <div className="flex justify-between">
                  <span>Embedding Model:</span>
                  <Badge variant="outline">MiniLM-L6-v2</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Analysis Granularity:</span>
                  <Badge variant="outline">Sentence-level</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Context Window:</span>
                  <Badge variant="outline">512 tokens</Badge>
                </div>
              </div>
            </div>
          </Card>
        )}

        <Button onClick={onProcess} disabled={isProcessing} className="w-full">
          {isProcessing ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Processing Documents...
            </>
          ) : (
            <>
              <Play className="h-4 w-4 mr-2" />
              Analyze Semantic Differences
            </>
          )}
        </Button>
      </div>
    </div>
  );
};