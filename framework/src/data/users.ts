import type { User } from '../types/auth.ts';

const users: ReadonlyMap<string, User> = new Map([
  ['login@exam.com', { email: 'login@exam.com', role: 'user', password: '1234abcd' }],
  ['admin@exam.com', { email: 'admin@exam.com', role: 'admin', password: 'secret-key-1234' }],
]);

export function findUser(email: string): User | undefined {
  return users.get(email);
}
