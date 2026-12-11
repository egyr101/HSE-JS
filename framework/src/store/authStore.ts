import { create } from 'zustand';
import { findUser } from '../data/users.ts';
import type { Feedback, SocialProvider, User } from '../types/auth.ts';
import { clearSession, readSession, saveSession } from '../utils/session.ts';
import { validateEmail, validatePassword } from '../utils/validation.ts';

interface AuthState {
  email: string;
  password: string;
  rememberSession: boolean;
  currentUser: User | null;
  feedback: Feedback | null;
  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  setRememberSession: (rememberSession: boolean) => void;
  login: () => void;
  logout: () => void;
  restoreSession: () => void;
  loginWithProvider: (provider: SocialProvider) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  email: '',
  password: '',
  rememberSession: false,
  currentUser: null,
  feedback: null,

  setEmail: (email) => set({ email, feedback: null }),
  setPassword: (password) => set({ password, feedback: null }),
  setRememberSession: (rememberSession) => set({ rememberSession }),

  login: () => {
    const { email, password, rememberSession } = get();
    const normalizedEmail = email.trim();
    const validationError = validateEmail(normalizedEmail) || validatePassword(password);

    if (validationError) {
      set({ feedback: { kind: 'error', message: validationError } });
      return;
    }

    const user = findUser(normalizedEmail);
    if (!user || user.password !== password) {
      set({ feedback: { kind: 'error', message: 'Неверный логин или пароль' } });
      return;
    }

    const sessionUpdated = rememberSession ? saveSession(user.email) : clearSession();
    set({
      currentUser: user,
      email: normalizedEmail,
      password: '',
      feedback: sessionUpdated
        ? null
        : {
            kind: 'info',
            message: 'Вход выполнен. Браузер не разрешил обновить сохраненную сессию.',
          },
    });
  },

  logout: () => {
    const sessionCleared = clearSession();
    set({
      currentUser: null,
      email: '',
      password: '',
      rememberSession: false,
      feedback: sessionCleared
        ? null
        : {
            kind: 'info',
            message: 'Вы вышли. Браузер не разрешил удалить сохраненную сессию.',
          },
    });
  },

  restoreSession: () => {
    const session = readSession();
    const user = session ? findUser(session.email) : undefined;
    if (session && !user) clearSession();

    set({
      currentUser: user ?? null,
      email: user?.email ?? '',
      password: '',
      rememberSession: Boolean(user),
      feedback: null,
    });
  },

  loginWithProvider: (provider) =>
    set({
      feedback: {
        kind: 'info',
        message: `Вход через ${provider} пока не подключен. Используйте email и пароль.`,
      },
    }),
}));
