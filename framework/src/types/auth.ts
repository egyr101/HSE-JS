export interface User {
  email: string;
  role: 'user' | 'admin';
  password: string;
}

export interface UserSession {
  email: string;
  timestamp: number;
}

export interface Feedback {
  kind: 'error' | 'info';
  message: string;
}

export type SocialProvider = 'Google' | 'VK';
