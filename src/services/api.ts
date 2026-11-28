import { Profile, SwipeResponse, MatchRecord } from '../types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function fetchFeed(): Promise<Profile[]> {
  const res = await fetch(`${API_BASE}/feed`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch feed');
  const data = await res.json();
  return data.profiles || [];
}

export async function sendSwipe(targetId: string, direction: 'like' | 'pass'): Promise<SwipeResponse> {
  const res = await fetch(`${API_BASE}/swipe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ targetId, direction }),
  });
  if (!res.ok) throw new Error('Failed to record swipe');
  return res.json();
}

export async function fetchMatches(): Promise<MatchRecord[]> {
  const res = await fetch(`${API_BASE}/matches`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch matches');
  const data = await res.json();
  return data.matches || [];
}

export async function resetDemo(): Promise<void> {
  const res = await fetch(`${API_BASE}/dev/reset`, { method: 'POST' });
  if (!res.ok) throw new Error('Failed to reset demo');
}
