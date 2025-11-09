export enum ClimbStatus {
  Sent = 'Sent',
  Project = 'Project',
}

export interface Climb {
  id: string;
  gym: string;
  date: string;
  grade: string;
  status: ClimbStatus;
  notes?: string;
  media?: string; // base64 encoded image
  attempts: number;
}

export interface WorkoutItem {
  id: string;
  type: 'Boulder' | 'Hangboard' | 'Campus' | 'Warm-up' | 'Cool-down' | 'Other';
  description: string;
  completed: boolean;
}

export interface WorkoutPlan {
  id: string;
  date: string;
  title: string;
  items: WorkoutItem[];
}

export interface UserProfile {
  name: string;
  memberSince: number;
  about: string;
}
