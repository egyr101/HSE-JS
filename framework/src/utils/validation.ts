export function validatePassword(password: string): string {
  if (password.length < 8 || password.length > 32) {
    return 'Длина пароля должна быть от 8 до 32 символов';
  }

  if (!/\d/.test(password) || !/\p{L}/u.test(password)) {
    return 'В пароле должна быть хотя бы одна буква и хотя бы одна цифра';
  }

  return '';
}

export function validateEmail(email: string): string {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Введите корректный email';
}
