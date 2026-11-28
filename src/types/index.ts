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
