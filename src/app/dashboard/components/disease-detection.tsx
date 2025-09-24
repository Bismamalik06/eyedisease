
'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { UploadCloud, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { aiDiseaseDetection } from '@/ai/flows/ai-disease-detection';
import type { AiDiseaseDetectionOutput } from '@/ai/flows/ai-disease-detection';
import ResultsDisplay from './results-display';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { saveScanResult } from '@/services/scans';

export default function DiseaseDetection() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<AiDiseaseDetectionOutput | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResults(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const droppedFile = event.dataTransfer.files?.[0];
    if (droppedFile) {
        setFile(droppedFile);
        setResults(null);
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result as string);
        };
        reader.readAsDataURL(droppedFile);
    }
  };

  const clearFile = () => {
    setFile(null);
    setPreview(null);
    setResults(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleAnalyze = async () => {
    if (!file || !preview) {
      toast({
        title: 'No file selected',
        description: 'Please select a retinal scan image to analyze.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setResults(null);

    try {
      const result = await aiDiseaseDetection({ photoDataUri: preview });
      setResults(result);

      // Save results to database
      const userEmail = localStorage.getItem('user_email') || 'anonymous';
      await saveScanResult(userEmail, preview, result.detectedConditions);

      toast({
        title: 'Analysis Complete',
        description: 'View the detection results below. The record has been saved to your history.',
      });
    } catch (error) {
      console.error('Analysis or saving failed:', error);
      toast({
        title: 'An Error Occurred',
        description: 'The analysis or saving process failed. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const uploadPlaceholder = PlaceHolderImages.find(p => p.id === 'retina-scan-placeholder-1');

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">AI Disease Detection</CardTitle>
        <CardDescription>
          Upload a retinal scan for an AI-powered analysis of conditions like Diabetic Retinopathy, Glaucoma, and Macular Degeneration.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div 
            className="relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted transition-colors"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            {preview ? (
              <>
                <Image src={preview} alt="Retina scan preview" fill style={{objectFit: 'contain'}} className="rounded-lg p-2" />
                <Button variant="destructive" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={(e) => { e.stopPropagation(); clearFile();}}>
                  <X className="h-4 w-4" />
                </Button>
              </>
            ) : (
                <>
                {uploadPlaceholder && (
                    <Image src={uploadPlaceholder.imageUrl} alt={uploadPlaceholder.description} fill style={{objectFit: 'cover'}} className="rounded-lg opacity-10" data-ai-hint={uploadPlaceholder.imageHint} />
                )}
                <div className="absolute flex flex-col items-center justify-center pt-5 pb-6 text-center z-10 p-4">
                    <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                    <p className="mb-2 text-sm text-muted-foreground">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground">PNG, JPG, or WEBP (MAX. 10MB)</p>
                </div>
                </>
            )}
            <Input
              ref={fileInputRef}
              id="file-upload"
              type="file"
              className="hidden"
              onChange={handleFileChange}
              accept="image/png, image/jpeg, image/webp"
            />
          </div>
          <Button onClick={handleAnalyze} disabled={!file || isLoading} className="w-full">
            {isLoading ? 'Analyzing...' : 'Analyze Scan'}
          </Button>
        </div>
        <div className="flex items-center justify-center">
            <ResultsDisplay results={results} isLoading={isLoading} />
        </div>
      </CardContent>
    </Card>
  );
}
