export interface Profile {
  id: string;
  name: string;
  age: number;
  gender: string;
  bio: string;
  collegeOrCity: string;
  photos: string[];
  interests: string[];
}

export interface SwipeResponse {
  success: boolean;
  match: boolean;
  matchedProfile?: Profile;
}

export interface MatchRecord {
  id: string;
  matchedUserId: string;
  matchedAt: string;
  matchedProfile: Profile;
}

export interface Circle {
  id: string;
  name: string;
  domain: string;
  memberCount: number;
}

export interface CircleMember {
  id: string;
  circleId: string;
  name: string;
  department: string;
  batch: string;
  photo: string;
}

export type NominationStatus = 'ACTIVE' | 'EXPIRING' | 'RENEWED' | 'ARCHIVED';

export interface Nomination {
  id: string;
  nominatorId: string;
  nomineeName: string;
  nomineeContact: string;
  contextNote: string;
  circleId?: string;
  status: NominationStatus;
  createdAt: string;
  expiresAt: string;
  daysRemaining: number;
}

export interface NominationsResponse {
  success: boolean;
  usedSlots: number;
  maxSlots: number;
  availableSlots: number;
  nominations: Nomination[];
}
