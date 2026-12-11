import type { UserSession } from '../types/auth.ts';

export const SESSION_KEY = 'userSession';
export const SESSION_TTL = 5 * 60 * 1000;

// Доступ к localStorage может быть запрещен настройками браузера.
export function clearSession(): boolean {
  try {
    localStorage.removeItem(SESSION_KEY);
    return true;
  } catch {
    return false;
  }
}

export function saveSession(email: string): boolean {
  try {
    const session: UserSession = { email, timestamp: Date.now() };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return true;
  } catch {
    return false;
  }
}

export function readSession(): UserSession | null {
  try {
    const saved = localStorage.getItem(SESSION_KEY);
    if (!saved) return null;

    const session: unknown = JSON.parse(saved);
    if (
      typeof session !== 'object' ||
      session === null ||
      !('email' in session) ||
      typeof session.email !== 'string' ||
      !('timestamp' in session) ||
      typeof session.timestamp !== 'number' ||
      !Number.isFinite(session.timestamp) ||
      session.timestamp > Date.now() ||
      Date.now() - session.timestamp >= SESSION_TTL
    ) {
      clearSession();
      return null;
    }

    return { email: session.email, timestamp: session.timestamp };
  } catch {
    clearSession();
    return null;
  }
}
