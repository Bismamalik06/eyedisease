import DashboardLayout from '../dashboard/layout';
import ResourceFinder from './components/resource-finder';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

export default function ResourcesPage() {
    const resourceHeaderImage = PlaceHolderImages.find(p => p.id === 'resources-header-1');

    return (
        <DashboardLayout>
            <main className="flex flex-1 flex-col">
                <div className="relative h-64 w-full">
                    {resourceHeaderImage && (
                        <Image
                            src={resourceHeaderImage.imageUrl}
                            alt={resourceHeaderImage.description}
                            fill
                            className="object-cover"
                            data-ai-hint={resourceHeaderImage.imageHint}
                        />
                    )}
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <div className="text-center text-white p-4">
                            <h1 className="text-4xl md:text-5xl font-headline font-bold">Educational Resources</h1>
                            <p className="mt-2 text-lg text-gray-200">Your trusted source for eye health information.</p>
                        </div>
                    </div>
                </div>
                <div className="flex-1 p-4 md:p-8">
                    <ResourceFinder />
                </div>
            </main>
        </DashboardLayout>
    );
}
