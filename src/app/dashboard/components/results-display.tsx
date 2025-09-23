
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import type { AiDiseaseDetectionOutput } from '@/ai/flows/ai-disease-detection';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface ResultsDisplayProps {
  results: AiDiseaseDetectionOutput | null;
  isLoading: boolean;
}

export default function ResultsDisplay({ results, isLoading }: ResultsDisplayProps) {
    if (isLoading) {
        return (
            <Card className="w-full">
                <CardHeader>
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-4">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-4 w-full" />
                    </div>
                    <div className="space-y-4">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-4 w-full" />
                    </div>
                </CardContent>
            </Card>
        );
    }
  
    const hasDetections = results && results.detectedConditions.length > 0;
    const sortedDetections = results?.detectedConditions.sort((a, b) => b.confidenceScore - a.confidenceScore);

    if (!results) {
        return (
            <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-full p-8">
                <AlertCircle className="w-12 h-12 mb-4" />
                <h3 className="font-semibold text-lg">Awaiting Analysis</h3>
                <p className="text-sm">Your results will appear here after analysis.</p>
            </div>
        );
    }
    
  return (
    <Card className="w-full bg-muted/20">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Analysis Results</CardTitle>
        <CardDescription>Confidence scores for potential conditions.</CardDescription>
      </CardHeader>
      <CardContent>
        {hasDetections ? (
          <div className="space-y-4">
            {sortedDetections?.map(({ condition, confidenceScore }) => (
              <div key={condition} className="space-y-2">
                <div className="flex justify-between items-baseline">
                    <span className="font-medium">{condition}</span>
                    <span className="text-sm font-semibold text-primary">
                        {(confidenceScore * 100).toFixed(1)}%
                    </span>
                </div>
                <Progress value={confidenceScore * 100} />
              </div>
            ))}
            <div className="pt-4 text-center">
                <p className="text-sm text-muted-foreground mb-4">A high-confidence detection was found. We recommend consulting a specialist.</p>
                <Button asChild>
                    <Link href="/dashboard/doctors">Find a Doctor</Link>
                </Button>
            </div>
          </div>
        ) : (
            <div className="flex flex-col items-center justify-center text-center text-green-600 p-8">
                <CheckCircle2 className="w-12 h-12 mb-4" />
                <h3 className="font-semibold text-lg">No Significant Conditions Detected</h3>
                <p className="text-sm text-muted-foreground">The AI did not find strong evidence of the tracked diseases. Regular check-ups are still recommended.</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
