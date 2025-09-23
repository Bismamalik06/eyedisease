
'use client';

import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search } from "lucide-react"

interface DoctorFiltersProps {
    location: string;
    specialty: string;
    onLocationChange: (value: string) => void;
    onSpecialtyChange: (value: string) => void;
}

export default function DoctorFilters({ location, specialty, onLocationChange, onSpecialtyChange }: DoctorFiltersProps) {
  return (
    <div className="flex flex-col md:flex-row gap-2">
        <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
                type="search"
                placeholder="Search by location..."
                className="pl-8 sm:w-[200px] md:w-[200px] lg:w-[300px]"
                value={location}
                onChange={(e) => onLocationChange(e.target.value)}
            />
        </div>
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
