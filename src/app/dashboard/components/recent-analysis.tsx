
'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function RecentAnalysis() {
    const recentScanImage = PlaceHolderImages.find(p => p.id === 'scan-history-scan001');

    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Analysis</CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                    <p className="text-sm text-muted-foreground">Analysis Date: 2024-01-20</p>
                    <h3 className="text-xl font-bold mt-2">Retinal Disease Detected</h3>
                    <p className="text-sm">Severity: <span className="text-orange-400 font-semibold">Moderate</span></p>
                </div>
                 <div className="relative h-48 w-full overflow-hidden rounded-lg">
                    {recentScanImage && (
                    <Image
                        src={recentScanImage.imageUrl}
                        alt="Recent retinal scan"
                        fill
                        className="object-cover"
                        data-ai-hint={recentScanImage.imageHint}
                    />
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
