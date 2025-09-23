
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Doctor } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Star, Medal } from 'lucide-react';

export default function DoctorCard({ doctor }: { doctor: Doctor }) {
    const doctorImage = PlaceHolderImages.find(p => p.id === `doctor-avatar-${doctor.id}`);
  return (
    <Card className="flex flex-col h-full overflow-hidden transform hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      <CardHeader className="p-0 relative">
        <div className="aspect-[4/3] w-full relative">
            {doctorImage && (
                <Image
                src={doctorImage.imageUrl}
                alt={`Photo of ${doctor.name}`}
                fill
                className="object-cover"
                data-ai-hint={doctorImage.imageHint}
                />
            )}
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="font-headline text-lg mb-1">{doctor.name}</CardTitle>
        <p className="text-sm text-primary font-medium">{doctor.specialty}</p>
        <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
            <div className='flex items-center gap-1'>
                <Medal className='w-4 h-4 text-amber-500' />
                <span>{doctor.experience} years</span>
            </div>
             <div className='flex items-center gap-1'>
                <Star className='w-4 h-4 text-amber-500' />
                <span>4.9</span>
            </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full">
          <Link href={`/dashboard/doctors/${doctor.id}`}>View Profile</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
