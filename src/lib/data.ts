import type { Doctor, ScanResult } from '@/lib/types';

export const mockDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Evelyn Reed',
    specialty: 'Diabetic Retinopathy',
    experience: 15,
    location: 'New York, NY',
    availability: ['Monday', 'Wednesday', 'Friday'],
    avatarUrl: '/images/doctors/doc1.jpg',
  },
  {
    id: '2',
    name: 'Dr. Samuel Chen',
    specialty: 'Glaucoma Specialist',
    experience: 20,
    location: 'San Francisco, CA',
    availability: ['Tuesday', 'Thursday'],
    avatarUrl: '/images/doctors/doc2.jpg',
  },
  {
    id: '3',
    name: 'Dr. Maria Garcia',
    specialty: 'Macular Degeneration',
    experience: 12,
    location: 'Miami, FL',
    availability: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    avatarUrl: '/images/doctors/doc3.jpg',
  },
  {
    id: '4',
    name: 'Dr. Ben Carter',
    specialty: 'Cataract Surgery',
    experience: 18,
    location: 'Chicago, IL',
    availability: ['Wednesday', 'Friday'],
    avatarUrl: '/images/doctors/doc4.jpg',
  },
  {
    id: '5',
    name: 'Dr. Aisha Khan',
    specialty: 'General Ophthalmology',
    experience: 8,
    location: 'Houston, TX',
    availability: ['Monday', 'Friday'],
    avatarUrl: '/images/doctors/doc5.jpg',
  },
  {
    id: '6',
    name: 'Dr. Kenji Tanaka',
    specialty: 'Glaucoma Specialist',
    experience: 25,
    location: 'Los Angeles, CA',
    availability: ['Tuesday', 'Wednesday', 'Thursday'],
    avatarUrl: '/images/doctors/doc6.jpg',
  },
];

export const mockScanHistory: ScanResult[] = [
  {
    id: 'scan001',
    date: '2023-10-26T10:00:00Z',
    imageUrl: '/images/scans/scan1.jpg',
    results: [
      { condition: 'Diabetic Retinopathy', confidenceScore: 0.89 },
      { condition: 'Glaucoma', confidenceScore: 0.15 },
    ],
    doctor: 'Dr. Evelyn Reed',
  },
  {
    id: 'scan002',
    date: '2023-04-15T14:30:00Z',
    imageUrl: '/images/scans/scan2.jpg',
    results: [{ condition: 'No significant findings', confidenceScore: 0.95 }],
    doctor: 'Dr. Aisha Khan',
  },
  {
    id: 'scan003',
    date: '2022-11-02T09:15:00Z',
    imageUrl: '/images/scans/scan3.jpg',
    results: [{ condition: 'Cataracts', confidenceScore: 0.92 }],
    doctor: 'Dr. Ben Carter',
  },
    {
    id: 'scan004',
    date: '2022-05-20T11:45:00Z',
    imageUrl: '/images/scans/scan4.jpg',
    results: [
        { condition: 'Macular Degeneration', confidenceScore: 0.78 },
        { condition: 'Glaucoma', confidenceScore: 0.45 },
    ],
    doctor: 'Dr. Maria Garcia',
  },
];
