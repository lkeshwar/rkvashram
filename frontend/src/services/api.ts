const BASE_URL = '/api';

export async function fetchHeroes() {
  const res = await fetch(`${BASE_URL}/heroes`);
  if (!res.ok) throw new Error('Failed to fetch heroes');
  return res.json();
}

export async function fetchInspirations() {
  const res = await fetch(`${BASE_URL}/inspirations`);
  if (!res.ok) throw new Error('Failed to fetch inspirations');
  return res.json();
}

export async function fetchHeroDetail(id: string) {
  const res = await fetch(`${BASE_URL}/details/${id}`);
  if (!res.ok) throw new Error('Hero not found');
  return res.json();
}

export async function fetchEvents() {
  const res = await fetch(`${BASE_URL}/events`);
  if (!res.ok) throw new Error('Failed to fetch events');
  return res.json();
}

export async function fetchEvent(id: string) {
  const res = await fetch(`${BASE_URL}/events/${id}`);
  if (!res.ok) throw new Error('Event not found');
  return res.json();
}

export async function fetchVivekaKirana() {
  const res = await fetch(`${BASE_URL}/viveka-kirana`);
  if (!res.ok) throw new Error('Failed to fetch viveka kirana');
  return res.json();
}

export async function fetchMakkalaKoota() {
  const res = await fetch(`${BASE_URL}/vivekananda-makkala-koota`);
  if (!res.ok) throw new Error('Failed to fetch makkala koota');
  return res.json();
}

export async function fetchYuvaParishad() {
  const res = await fetch(`${BASE_URL}/yuva-parishad`);
  if (!res.ok) throw new Error('Failed to fetch yuva parishad');
  return res.json();
}

export async function fetchCulturalOrientation() {
  const res = await fetch(`${BASE_URL}/cultural-orientation`);
  if (!res.ok) throw new Error('Failed to fetch cultural orientation');
  return res.json();
}
