import type { Access, UserProfile } from '../types';

const TOKEN_KEY = 'wss-token';
const USER_KEY = 'wss-user';
const ACCESS_KEY = 'wss-accesses';
const ACTIVE_ACCESS_KEY = 'wss-active-access';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setSession(input: { token: string; user?: UserProfile; accesses?: Access[]; activeAccess?: Access }) {
  localStorage.setItem(TOKEN_KEY, input.token);
  if (input.user) localStorage.setItem(USER_KEY, JSON.stringify(input.user));
  if (input.accesses) localStorage.setItem(ACCESS_KEY, JSON.stringify(input.accesses));
  if (input.activeAccess) localStorage.setItem(ACTIVE_ACCESS_KEY, JSON.stringify(input.activeAccess));
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(ACTIVE_ACCESS_KEY);
}

export function getCurrentUser(): UserProfile | null {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function getAccesses(): Access[] {
  const raw = localStorage.getItem(ACCESS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function getActiveAccess(): Access | null {
  const raw = localStorage.getItem(ACTIVE_ACCESS_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function isAuthenticated() {
  return Boolean(getToken());
}
