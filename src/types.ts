export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string; // Full-time, Part-time, Remote
  category: string;
  description: string;
  requirements: string[];
  postedAt: string;
  logo: string;
}

export interface Application {
  id: string;
  jobId: string;
  status: 'Applied' | 'Interview' | 'Offer' | 'Rejected';
  appliedAt: string;
}

export interface UserStats {
  applications: number;
  interviews: number;
  offers: number;
}
