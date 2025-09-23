import Image from "next/image";
import DashboardLayout from "@/app/dashboard/layout";
import { mockDoctors } from "@/lib/data";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Medal, MapPin, Clock, Star } from "lucide-react";
import BookingForm from "./components/booking-form";

export default function DoctorProfilePage({ params }: { params: { id: string } }) {
  const doctor = mockDoctors.find(d => d.id === params.id);

  if (!doctor) {
    notFound();
  }

  const doctorImage = PlaceHolderImages.find(p => p.id === `doctor-avatar-${doctor.id}`);

  return (
    <DashboardLayout>
      <main className="flex-1 p-4 md:p-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1 space-y-6">
            <Card className="overflow-hidden">
                <div className="relative aspect-[4/3]">
                {doctorImage && (
                    <Image
                        src={doctorImage.imageUrl}
                        alt={`Photo of ${doctor.name}`}
                        fill
                        className="object-cover"
                        data-ai-hint={doctorImage.imageHint}
                        priority
                    />
                )}
                </div>
                <CardContent className="p-4">
                    <h1 className="text-2xl font-headline font-bold">{doctor.name}</h1>
                    <p className="text-primary font-semibold">{doctor.specialty}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                            <Star className="w-4 h-4 text-amber-400 fill-current" />
                            <span className="font-semibold">4.9</span>
                            <span>(128 reviews)</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-lg">Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                    <Medal className="w-5 h-5 text-muted-foreground" />
                    <span>{doctor.experience} years of experience</span>
                </div>
                 <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-muted-foreground" />
                    <span>{doctor.location}</span>
                </div>
                <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-muted-foreground" />
                    <span>Available on {doctor.availability.join(', ')}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-lg">Specialties</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                    <Badge>{doctor.specialty}</Badge>
                    <Badge variant="secondary">Retinal Imaging</Badge>
                    <Badge variant="secondary">Laser Surgery</Badge>
                </CardContent>
            </Card>
          </div>
          <div className="md:col-span-2">
             <BookingForm doctorName={doctor.name} />
          </div>
        </div>
      </main>
    </DashboardLayout>
  );
}
