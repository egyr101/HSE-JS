import type { FormEvent } from 'react';
import { useAuthStore } from '../store/authStore.ts';
import { AuthCard } from './AuthCard.tsx';
import { Button } from './Button.tsx';
import { FormFeedback } from './FormFeedback.tsx';
import { SessionCheckbox } from './SessionCheckbox.tsx';
import { SocialLoginButton } from './SocialLoginButton.tsx';
import { TextField } from './TextField.tsx';
import styles from './LoginForm.module.css';

export function LoginForm() {
  const email = useAuthStore((state) => state.email);
  const password = useAuthStore((state) => state.password);
  const setEmail = useAuthStore((state) => state.setEmail);
  const setPassword = useAuthStore((state) => state.setPassword);
  const login = useAuthStore((state) => state.login);
  const hasError = useAuthStore((state) => state.feedback?.kind === 'error');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    login();
  }

  return (
    <AuthCard title="Войти в аккаунт">
      <form
        className={styles.form}
        id="loginForm"
        aria-labelledby="follow-text"
        onSubmit={handleSubmit}
      >
        <SocialLoginButton provider="Google" />
        <SocialLoginButton provider="VK" />
        <span className={styles.separator}>или</span>
        <TextField
          id="formInputLogin"
          type="email"
          label="Логин"
          value={email}
          onChange={setEmail}
          hasError={hasError}
        />
        <TextField
          id="formInputPassword"
          type="password"
          label="Пароль"
          value={password}
          onChange={setPassword}
          hasError={hasError}
        />
        <SessionCheckbox />
        <FormFeedback />
        <Button type="submit" variant="primary" id="submitButton">
          Войти
        </Button>
      </form>
    </AuthCard>
  );
}
