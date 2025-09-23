
'use client';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Doctor } from "@/lib/types";

interface DoctorFiltersProps {
    doctors: Doctor[];
    name: string;
    specialty: string;
    onNameChange: (value: string) => void;
    onSpecialtyChange: (value: string) => void;
}

export default function DoctorFilters({ doctors, name, specialty, onNameChange, onSpecialtyChange }: DoctorFiltersProps) {
    const specialties = [...new Set(doctors.map(d => d.specialty))];

  return (
    <div className="flex flex-col md:flex-row gap-2">
        <Select value={name} onValueChange={onNameChange}>
            <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Filter by name" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="all">All Doctors</SelectItem>
                {doctors.map(doctor => (
                    <SelectItem key={doctor.id} value={doctor.name}>{doctor.name}</SelectItem>
                ))}
            </SelectContent>
        </Select>
        <Select value={specialty} onValueChange={onSpecialtyChange}>
            <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Filter by specialty" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="all">All Specialties</SelectItem>
                {specialties.map(spec => (
                     <SelectItem key={spec} value={spec.toLowerCase().replace(/ /g, '-')}>{spec}</SelectItem>
                ))}
            </SelectContent>
        </Select>
    </div>
  )
}
