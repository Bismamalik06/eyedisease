
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MainNav } from '@/components/layout/main-nav';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Footer } from '@/components/layout/footer';

export default function AboutPage() {
    const aboutImage = PlaceHolderImages.find(p => p.id === 'about-us-1');

    return (
        <div className="flex flex-col min-h-screen">
            <MainNav />
            <main className="flex-1">
                <section id="about" className="w-full py-20 md:py-32 bg-background">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">About VisionCheck</h2>
                        <p className="mt-4 text-muted-foreground">
                        VisionCheck was founded by a team of ophthalmologists, AI researchers, and software engineers with a shared goal: to make early detection of eye diseases accessible to everyone. We believe that technology can bridge the gap between patients and specialists, empowering individuals to take control of their health.
                        </p>
                        <p className="mt-4 text-muted-foreground">
                        Our mission is to prevent blindness through affordable and accurate AI-powered screening. By leveraging cutting-edge technology, we provide a reliable first line of defense against preventable vision loss.
                        </p>
                    </div>
                    <div className="relative h-80 w-full overflow-hidden rounded-lg shadow-2xl">
                        {aboutImage && (
                        <Image
                            src={aboutImage.imageUrl}
                            alt={aboutImage.description}
                            fill
                            className="object-cover"
                            data-ai-hint={aboutImage.imageHint}
                        />
                        )}
                    </div>
                    </div>
                </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
