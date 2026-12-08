import { describe, it, expect, beforeEach, vi } from 'vitest';

vi.spyOn(document, 'getElementById').mockReturnValue(null);

import { User, users, validatePassword, saveSession, checkAutoLogin } from './main';

describe('Класс User', () => {
  it('должен корректно создавать пользователя', () => {
    const user = new User('test@mail.com', 'user', 'password123');

    expect(user.email).toBe('test@mail.com');
    expect(user.role).toBe('user');
    expect(user.password).toBe('password123');
    expect(user.isAuthorized).toBe(false);
  });
});

describe('Функция validatePassword', () => {
  it('ошибка, если пароль короче 8 символов', () => {
    expect(validatePassword('Ab1')).toBe('Длина пароля должна быть от 8 до 32 символов');
  });

  it('ошибка, если пароль длиннее 32 символов', () => {
    const longPassword = 'a'.repeat(33) + '1';
    expect(validatePassword(longPassword)).toBe('Длина пароля должна быть от 8 до 32 символов');
  });

  it('ошибка, если нет цифр', () => {
    expect(validatePassword('PasswordWithoutDigits')).toBe(
      'В пароле должна быть хотя бы одна буква и хотя бы одна цифра',
    );
  });

  it('ошибка, если нет букв', () => {
    expect(validatePassword('1234567890')).toBe(
      'В пароле должна быть хотя бы одна буква и хотя бы одна цифра',
    );
  });

  it('возвращает пустую строку для корректного пароля', () => {
    expect(validatePassword('ValidPass1')).toBe('');
  });
});

describe('Работа с сессией', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();

    users.forEach((user) => {
      user.isAuthorized = false;
    });
  });

  it('saveSession сохраняет email и timestamp', () => {
    const testUser = new User('test@mail.com', 'user', '123');
    const mockTime = 1600000000000;
    vi.spyOn(Date, 'now').mockReturnValue(mockTime);

    saveSession(testUser);

    const savedData = localStorage.getItem('userSession');
    const parsedData = JSON.parse(savedData!);

    expect(parsedData.email).toBe('test@mail.com');
    expect(parsedData.timestamp).toBe(mockTime);
  });

  it('checkAutoLogin: удаляет сессию, если она истекла (больше 5 минут)', () => {
    const fiveMinutesAgo = Date.now() - 5 * 60 * 1000 - 1000;
    localStorage.setItem(
      'userSession',
      JSON.stringify({
        email: 'login@exam.com',
        timestamp: fiveMinutesAgo,
      }),
    );

    checkAutoLogin();

    expect(localStorage.getItem('userSession')).toBeNull();
    expect(users.get('login@exam.com')?.isAuthorized).toBe(false);
  });

  it('checkAutoLogin: авторизует пользователя, если сессия валидна', () => {
    const twoMinutesAgo = Date.now() - 2 * 60 * 1000;
    localStorage.setItem(
      'userSession',
      JSON.stringify({
        email: 'login@exam.com',
        timestamp: twoMinutesAgo,
      }),
    );

    checkAutoLogin();

    expect(localStorage.getItem('userSession')).not.toBeNull();
    expect(users.get('login@exam.com')?.isAuthorized).toBe(true);
  });
});
