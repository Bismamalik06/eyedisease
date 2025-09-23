'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { UploadCloud } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { aiDiseaseDetection } from '@/ai/flows/ai-disease-detection';
import type { AiDiseaseDetectionOutput } from '@/ai/flows/ai-disease-detection';
import ResultsDisplay from '../components/results-display';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import DashboardLayout from '../layout';
import UploadOptions from './components/upload-options';

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<AiDiseaseDetectionOutput | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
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
      toast({
        title: 'Analysis Complete',
        description: 'View the detection results below.',
      });
    } catch (error) {
      console.error('Analysis failed:', error);
      toast({
        title: 'Analysis Failed',
        description: 'An error occurred during analysis. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (results) {
    return (
        <DashboardLayout>
            <main className="flex-grow">
                <div className="container mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
                     <ResultsDisplay results={results} isLoading={isLoading} />
                </div>
            </main>
        </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <main className="flex-grow">
        <div className="container mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                Upload Retinal Images
              </h2>
              <p className="mt-3 text-lg text-muted-foreground sm:mt-4">
                Upload high-quality retinal images for analysis. Ensure images
                are clear and well-lit for accurate results.
              </p>
            </div>

            {preview ? (
                <div className="relative">
                    <Image src={preview} alt="Retina scan preview" width={1024} height={576} className="rounded-xl object-contain" />
                </div>
            ) : (
                <div
                    className="rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700 bg-card p-8 text-center"
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <UploadCloud className="text-4xl" />
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-card-foreground">
                    Drag and drop or browse files
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                    Supported formats: JPG, PNG. Max size: 10MB
                    </p>
                    <Button asChild variant="default" className="mt-6">
                        <label htmlFor="file-upload">Browse Files</label>
                    </Button>
                    <Input
                    id="file-upload"
                    type="file"
                    className="sr-only"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/png, image/jpeg"
                    />
                </div>
            )}
            
            <UploadOptions />

            <div className="flex justify-end">
              <Button
                size="lg"
                onClick={handleAnalyze}
                disabled={!file || isLoading}
              >
                {isLoading ? 'Analyzing...' : 'Upload Image'}
              </Button>
            </div>
          </div>
        </div>
      </main>
    </DashboardLayout>
  );
}
