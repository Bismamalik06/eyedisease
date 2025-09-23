
'use client';

import { MainNav } from '@/components/layout/main-nav';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Mail, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ContactPage() {
    const { toast } = useToast();
    const contactMapImage = PlaceHolderImages.find(p => p.id === 'contact-map-1');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        toast({
            title: "Message Sent!",
            description: "Thanks for reaching out. We'll get back to you shortly.",
        });
        (e.target as HTMLFormElement).reset();
    };

    return (
        <div className="flex flex-col min-h-screen">
            <MainNav />
            <main className="flex-1">
                <section className="w-full py-20 md:py-32 bg-background">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="text-center mb-12">
                            <h1 className="text-4xl md:text-5xl font-headline font-bold">Contact Us</h1>
                            <p className="mt-4 text-lg text-muted-foreground">We'd love to hear from you. Reach out with any questions or feedback.</p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-16">
                            <Card className="shadow-lg">
                                <CardHeader>
                                    <CardTitle>Send us a Message</CardTitle>
                                    <CardDescription>Fill out the form below and we'll get back to you as soon as possible.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <form className="space-y-4" onSubmit={handleSubmit}>
                                        <div className="space-y-2">
                                            <Label htmlFor="name">Name</Label>
                                            <Input id="name" placeholder="John Doe" required />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="email">Email</Label>
                                            <Input id="email" type="email" placeholder="john.doe@example.com" required />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="message">Message</Label>
                                            <Textarea id="message" placeholder="Your message..." required className="min-h-[120px]" />
                                        </div>
                                        <Button type="submit" className="w-full">Submit</Button>
                                    </form>
                                </CardContent>
                            </Card>
                             <div className="space-y-8">
                                <Card className='shadow-lg'>
                                    <CardHeader>
                                        <CardTitle>Contact Information</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4 text-muted-foreground">
                                        <div className="flex items-center gap-4">
                                            <Mail className="w-5 h-5 text-primary" />
                                            <a href="mailto:contact@visionary.com" className="hover:text-primary">contact@visionary.com</a>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <Phone className="w-5 h-5 text-primary" />
                                            <span>+1 (555) 123-4567</span>
                                        </div>
                                        <div className="flex items-start gap-4">
                                            <MapPin className="w-5 h-5 text-primary mt-1" />
                                            <span>123 Visionary Ave, Suite 100<br/>San Francisco, CA 94105</span>
                                        </div>
                                    </CardContent>
                                </Card>
                                <div className="relative h-64 w-full rounded-lg overflow-hidden shadow-lg">
                                     {contactMapImage && (
                                        <Image
                                            src={contactMapImage.imageUrl}
                                            alt={contactMapImage.description}
                                            fill
                                            className="object-cover"
                                            data-ai-hint={contactMapImage.imageHint}
                                        />
                                    )}
                                </div>
                            </div>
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
