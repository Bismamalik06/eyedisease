
'use client'

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Eye, ShieldCheck, Stethoscope } from 'lucide-react';
import { MainNav } from '@/components/layout/main-nav';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const features = [
  {
    icon: <Eye className="w-10 h-10 text-primary" />,
    title: 'AI-Powered Detection',
    description: 'Upload your retinal scans and get instant analysis for conditions like Diabetic Retinopathy, Glaucoma, and more.',
  },
  {
    icon: <Stethoscope className="w-10 h-10 text-primary" />,
    title: 'Expert Doctor Directory',
    description: 'Find specialized ophthalmologists based on your results and schedule appointments seamlessly.',
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-primary" />,
    title: 'Secure & Private',
    description: 'Your health data is encrypted and handled with the utmost care, ensuring HIPAA and GDPR compliance.',
  },
];

const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image-1');

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <MainNav />
      <main className="flex-grow">
        <section className="relative w-full py-20 md:py-32 lg:py-40 bg-card overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6 animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold tracking-tighter">
                Clearer Vision,
                <br />
                Smarter Healthcare.
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                RetinaGuard uses advanced AI to analyze retinal scans, providing early detection of eye diseases. Take control of your eye health today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg">
                  <Link href="/dashboard">Get Started</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="#features">Learn More</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-64 md:h-96 rounded-xl overflow-hidden shadow-2xl animate-fade-in scale-105">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  style={{ objectFit: 'cover' }}
                  data-ai-hint={heroImage.imageHint}
                  priority
                />
              )}
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="space-y-4 text-center mb-12">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Key Features</div>
              <h2 className="text-3xl md:text-4xl font-headline font-bold">A New Perspective on Eye Care</h2>
              <p className="max-w-[700px] mx-auto text-muted-foreground">
                Everything you need to monitor your eye health and connect with professionals.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-3">
              {features.map((feature, index) => (
                <Card 
                  key={index} 
                  className="transform hover:scale-105 transition-transform duration-300 shadow-lg animate-fade-in-up"
                  style={{animationDelay: `${index * 150}ms`, animationFillMode: 'both'}}
                >
                  <CardHeader className="flex flex-col items-center text-center space-y-4">
                    {feature.icon}
                    <CardTitle className="font-headline">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-20 md:py-32 bg-card">
          <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">How It Works</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-accent mt-1 shrink-0" />
                  <div>
                    <h3 className="font-semibold">1. Upload Your Scan</h3>
                    <p className="text-muted-foreground">Securely upload a high-resolution image of your retinal scan.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-accent mt-1 shrink-0" />
                  <div>
                    <h3 className="font-semibold">2. AI Analysis</h3>
                    <p className="text-muted-foreground">Our model analyzes the image in seconds to detect potential conditions.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-accent mt-1 shrink-0" />
                  <div>
                    <h3 className="font-semibold">3. View Results & Connect</h3>
                    <p className="text-muted-foreground">Receive a detailed report and find qualified doctors near you.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative h-80 rounded-xl overflow-hidden shadow-2xl">
              {PlaceHolderImages.find(p => p.id === 'how-it-works-1') && 
                <Image
                    src={PlaceHolderImages.find(p => p.id === 'how-it-works-1')?.imageUrl || ''}
                    alt={PlaceHolderImages.find(p => p.id === 'how-it-works-1')?.description || ''}
                    fill
                    style={{objectFit: 'cover'}}
                    data-ai-hint={PlaceHolderImages.find(p => p.id === 'how-it-works-1')?.imageHint}
                />
              }
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-card border-t">
        <div className="container mx-auto px-4 md:px-6 py-6 flex justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} RetinaGuard. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
