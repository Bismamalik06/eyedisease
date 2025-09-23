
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
const aboutImage = PlaceHolderImages.find(p => p.id === 'about-us-1');

export default function Home() {
  const heroImageUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuC3eLHbzjsaJvrmqp8aLJsMpxIjcVHZ2g-8thDooGGxBEWukMWIQah1UbBCY9r7Nlof5XWMxpQsn2Ezq4XI5nMSM9LiEFi5Civf3q7m0iygIOhwqqogtURvPGMrxkuvaM-RJYfl11rbjFl1ySM4OGXh7xPfUo-C9QRpvco-BCUDk1WQZdBXjhJTq1rjXy_ekJ9hRG1jtJEIrKTp23R4X2Zx_S9p9w6qP6GFBCNFgNfqoSdId6YQnv34yQbwZw6lbhrcVkwlOIV58A";

  return (
    <div className="flex flex-col min-h-screen">
      <MainNav />
      <main className="flex-1">
        <div className="relative flex items-center justify-center py-20 lg:py-32 overflow-hidden min-h-[calc(100vh-65px)]">
            <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: `linear-gradient(to top, rgba(16, 29, 34, 0.9) 0%, rgba(16, 29, 34, 0.4) 50%, rgba(16, 29, 34, 0.9) 100%), url("${heroImageUrl}")`}}></div>
            <div className="absolute inset-0 bg-background/30 dark:bg-background/60"></div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <div className="max-w-3xl mx-auto">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tighter text-white">Welcome to Visionary</h1>
                    <p className="mt-4 text-base sm:text-lg lg:text-xl text-gray-200 dark:text-gray-300 max-w-2xl mx-auto">
                        Your partner in eye health. Our AI-powered technology detects retinal diseases early, and our seamless appointment booking system connects you with top specialists.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <Button asChild size="lg" className="min-w-[120px] h-12 px-6 text-base font-bold shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105">
                          <Link href="/dashboard">Get Started</Link>
                        </Button>
                        <Button asChild variant="outline" size="lg" className="min-w-[120px] h-12 px-6 bg-white/10 dark:bg-white/10 text-white text-base font-bold shadow-lg backdrop-blur-sm hover:bg-white/20 dark:hover:bg-white/20 border-0 hover:border-0 focus-visible:outline-white transition-all duration-300 ease-in-out transform hover:scale-105">
                          <Link href="#features">Learn More</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </div>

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

        <section id="about" className="w-full py-20 md:py-32 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">About Visionary</h2>
                <p className="mt-4 text-muted-foreground">
                  Visionary was founded by a team of ophthalmologists, AI researchers, and software engineers with a shared goal: to make early detection of eye diseases accessible to everyone. We believe that technology can bridge the gap between patients and specialists, empowering individuals to take control of their health.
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
          <p>&copy; {new Date().getFullYear()} Visionary. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
