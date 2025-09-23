
'use client';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

interface DoctorFiltersProps {
    location: string;
    specialty: string;
    onLocationChange: (value: string) => void;
    onSpecialtyChange: (value: string) => void;
}

export default function DoctorFilters({ location, specialty, onLocationChange, onSpecialtyChange }: DoctorFiltersProps) {
  return (
    <div className="flex flex-col md:flex-row gap-2">
        <Input 
            placeholder="Filter by location" 
            value={location}
            onChange={(e) => onLocationChange(e.target.value)}
            className="w-full md:w-[200px]"
        />
        <Select value={specialty} onValueChange={onSpecialtyChange}>
            <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Filter by specialty" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="all">All Specialties</SelectItem>
                <SelectItem value="diabetic-retinopathy">Diabetic Retinopathy</SelectItem>
                <SelectItem value="glaucoma-specialist">Glaucoma Specialist</SelectItem>
                <SelectItem value="macular-degeneration">Macular Degeneration</SelectItem>
                <SelectItem value="cataract-surgery">Cataract Surgery</SelectItem>
                <SelectItem value="general-ophthalmology">General Ophthalmology</SelectItem>
            </SelectContent>
        </Select>
    </div>
  )
}
