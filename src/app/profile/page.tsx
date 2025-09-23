
'use client';

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Calendar as CalendarIcon, Upload } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const defaultAvatar = PlaceHolderImages.find((p) => p.id === 'user-avatar-1');
  const [avatarPreview, setAvatarPreview] = useState<string | null>(defaultAvatar?.imageUrl || null);
  const [name, setName] = useState("Your Name");
  const [email, setEmail] = useState("youremail@gmail.com");
  const [fallback, setFallback] = useState("YN");
  const [contact, setContact] = useState("+1 (555) 123-4567");
  const [medicalHistory, setMedicalHistory] = useState("e.g., Type 2 Diabetes diagnosed in 2015, family history of glaucoma...");
  const [dob, setDob] = useState<Date | undefined>();
  const [gender, setGender] = useState<string>('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedName = localStorage.getItem('user_name');
      const storedEmail = localStorage.getItem('user_email');
      const storedAvatar = localStorage.getItem('user_avatar');

      if (storedName) {
        setName(storedName);
        setFallback(storedName.split(' ').map(n => n[0]).join(''));
      }
      if (storedEmail) {
        setEmail(storedEmail);
      }
      if (storedAvatar) {
        setAvatarPreview(storedAvatar);
      }
    }
  }, []);

  const handleSaveChanges = () => {
    if (typeof window !== 'undefined') {
        localStorage.setItem('user_name', name);
        localStorage.setItem('user_email', email);
        if(avatarPreview) {
          localStorage.setItem('user_avatar', avatarPreview);
        }
        window.dispatchEvent(new Event('storage'));
    }
    toast({
      title: "Profile Updated",
      description: "Your changes have been saved successfully.",
    });
    setFallback(name.split(' ').map(n => n[0]).join(''));
  };
  
  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newAvatarUrl = reader.result as string;
        setAvatarPreview(newAvatarUrl);
      };
      reader.readAsDataURL(file);
    }
  };


  return (
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
            <div className="grid gap-4">
            <h1 className="text-2xl font-headline font-bold tracking-tight">Profile</h1>
            <Card>
                <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Update your personal details here.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <Avatar className="h-24 w-24">
                                {avatarPreview && <AvatarImage src={avatarPreview} alt="User Avatar" />}
                                <AvatarFallback>{fallback}</AvatarFallback>
                            </Avatar>
                            <Button size="icon" variant="outline" className="absolute bottom-0 right-0 rounded-full h-8 w-8" onClick={() => fileInputRef.current?.click()}>
                                <Upload className="h-4 w-4"/>
                                <span className="sr-only">Change picture</span>
                            </Button>
                            <Input ref={fileInputRef} type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
                        </div>
                        <div className="grid md:grid-cols-2 gap-4 flex-1">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                            </div>
                        </div>
                    </div>
                <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="contact">Contact Number</Label>
                        <Input id="contact" type="tel" value={contact} onChange={(e) => setContact(e.target.value)} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="dob">Date of Birth</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                variant={"outline"}
                                className={cn(
                                    "w-full justify-start text-left font-normal",
                                    !dob && "text-muted-foreground"
                                )}
                                >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {dob ? format(dob, "PPP") : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <Calendar
                                mode="single"
                                selected={dob}
                                onSelect={setDob}
                                captionLayout="dropdown-buttons"
                                fromYear={new Date().getFullYear() - 120}
                                toYear={new Date().getFullYear()}
                                initialFocus
                                />
                            </PopoverContent>
                        </Popover>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="gender">Gender</Label>
                        <Select value={gender} onValueChange={setGender}>
                            <SelectTrigger id="gender">
                                <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="male">Male</SelectItem>
                                <SelectItem value="female">Female</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                                <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                <CardTitle>Medical History</CardTitle>
                <CardDescription>This information helps provide better context for your results.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="medical-history">Relevant Medical History</Label>
                    <Textarea
                    id="medical-history"
                    value={medicalHistory}
                    onChange={(e) => setMedicalHistory(e.target.value)}
                    className="min-h-[120px]"
                    />
                </div>
                </CardContent>
            </Card>
            <div className="flex justify-end">
                <Button onClick={handleSaveChanges}>Save Changes</Button>
            </div>
            </div>
        </main>
  )
}
