
export type DetectedCondition = {
  condition: string;
  confidenceScore: number;
};

export type ScanResult = {
  id: string;
  date: string;
  imageUrl: string;
  results: DetectedCondition[];
  doctor?: string;
  userEmail?: string;
};

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  location: string;
  availability: string[];
  avatarUrl: string;
};
