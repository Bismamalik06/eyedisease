
'use client';

import { useState } from 'react';
import DoctorCard from './components/doctor-card';
import DoctorFilters from './components/doctor-filters';
import { mockDoctors } from '@/lib/data';

export default function DoctorsPage() {
  const [location, setLocation] = useState('all');
  const [specialty, setSpecialty] = useState('all');

  const uniqueLocations = [...new Set(mockDoctors.map(doctor => doctor.location))];

  const filteredDoctors = mockDoctors.filter((doctor) => {
    const matchesLocation = location === 'all' || doctor.location === location;
    const matchesSpecialty = specialty === 'all' || doctor.specialty.toLowerCase().replace(/ /g, '-') === specialty;
    return matchesLocation && matchesSpecialty;
  });

  return (
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-headline font-bold">Find a Specialist</h1>
            <p className="text-muted-foreground">Browse and connect with top ophthalmologists.</p>
          </div>
          <div className="w-full md:w-auto">
             <DoctorFilters
                location={location}
                specialty={specialty}
                locations={uniqueLocations}
                onLocationChange={setLocation}
                onSpecialtyChange={setSpecialty}
             />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))
          ) : (
            <p className="text-muted-foreground col-span-full text-center">No doctors found matching your criteria.</p>
          )}
        </div>
      </main>
  );
}
