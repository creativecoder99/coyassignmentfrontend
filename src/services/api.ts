import { Profile, SwipeResponse, MatchRecord, Circle, CircleMember, NominationsResponse } from '../types';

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

/* =========================================================================
   FEATURE 1: VERIFIED CIRCLES API CLIENT
   ========================================================================= */

export async function fetchCircles(): Promise<Circle[]> {
  const res = await fetch(`${API_BASE}/api/circles`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch circles');
  const data = await res.json();
  return data.circles || [];
}

export async function fetchCircleMembers(circleId: string, query: string = ''): Promise<CircleMember[]> {
  const url = `${API_BASE}/api/circles/${circleId}/members${query ? `?q=${encodeURIComponent(query)}` : ''}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch circle members');
  const data = await res.json();
  return data.members || [];
}

/* =========================================================================
   FEATURE 2: NOMINATIONS LIFECYCLE & COOLDOWN API CLIENT
   ========================================================================= */

export async function fetchNominations(): Promise<NominationsResponse> {
  const res = await fetch(`${API_BASE}/api/nominations`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch nominations');
  return res.json();
}

export async function createNomination(nomination: {
  name: string;
  contact?: string;
  note?: string;
  circleId?: string;
}): Promise<any> {
  const res = await fetch(`${API_BASE}/api/nominations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(nomination),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to create nomination');
  return data;
}

export async function renewNomination(nominationId: string): Promise<any> {
  const res = await fetch(`${API_BASE}/api/nominations/${nominationId}/renew`, {
    method: 'POST',
  });
  if (!res.ok) throw new Error('Failed to renew nomination');
  return res.json();
}

export async function archiveNomination(nominationId: string): Promise<any> {
  const res = await fetch(`${API_BASE}/api/nominations/${nominationId}/archive`, {
    method: 'POST',
  });
  if (!res.ok) throw new Error('Failed to archive nomination');
  return res.json();
}
