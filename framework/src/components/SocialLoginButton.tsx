import googleLogo from '../assets/google-logo.webp';
import vkLogo from '../assets/vk-logo.webp';
import { useAuthStore } from '../store/authStore.ts';
import type { SocialProvider } from '../types/auth.ts';
import styles from './SocialLoginButton.module.css';

interface SocialLoginButtonProps {
  provider: SocialProvider;
}

export function SocialLoginButton({ provider }: SocialLoginButtonProps) {
  const loginWithProvider = useAuthStore((state) => state.loginWithProvider);

  return (
    <button type="button" className={styles.button} onClick={() => loginWithProvider(provider)}>
      <span className={styles.label}>Войти через {provider}</span>
      <img src={provider === 'Google' ? googleLogo : vkLogo} alt="" className={styles.image} />
    </button>
  );
}
