
'use client';

import { notFound } from 'next/navigation';
import Image from 'next/image';
import { mockScanHistory } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

export default function ScanDetailsPage({ params }: { params: { id: string } }) {
  const scan = mockScanHistory.find((s) => s.id === params.id);

  if (!scan) {
    notFound();
  }

  const scanImage = PlaceHolderImages.find((p) => p.id === `scan-history-${scan.id}`);
  const hasDetections = scan.results.length > 0 && scan.results[0].condition !== 'No significant findings';
  const sortedDetections = [...scan.results].sort((a, b) => b.confidenceScore - a.confidenceScore);


  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="flex items-center justify-between">
        <div>
            <h1 className="text-2xl md:text-3xl font-headline font-bold">Scan Details</h1>
            <p className="text-muted-foreground">Scan ID: {scan.id}</p>
        </div>
        <p className="text-muted-foreground font-medium">{format(new Date(scan.date), 'MMMM d, yyyy')}</p>
      </div>

      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-3">
            <Card>
                <CardHeader>
                    <CardTitle>Retinal Scan Image</CardTitle>
                </CardHeader>
                <CardContent>
                    {scanImage && (
                    <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                        <Image
                        src={scanImage.imageUrl}
                        alt={`Scan from ${scan.date}`}
                        fill
                        className="object-cover"
                        data-ai-hint={scanImage.imageHint}
                        />
                    </div>
                    )}
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-2">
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
        </div>
      </div>
    </main>
  );
}
