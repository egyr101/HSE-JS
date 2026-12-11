import { useAuthStore } from '../store/authStore.ts';
import styles from './SessionCheckbox.module.css';

export function SessionCheckbox() {
  const rememberSession = useAuthStore((state) => state.rememberSession);
  const setRememberSession = useAuthStore((state) => state.setRememberSession);

  return (
    <label htmlFor="save_session-checkbox" className={styles.label}>
      <span>Сохранять сессию</span>
      <input
        type="checkbox"
        name="save_session"
        id="save_session-checkbox"
        className={styles.checkbox}
        checked={rememberSession}
        onChange={(event) => setRememberSession(event.target.checked)}
      />
    </label>
  );
}
