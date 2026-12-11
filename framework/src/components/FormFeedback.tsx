import { useAuthStore } from '../store/authStore.ts';
import styles from './FormFeedback.module.css';

export function FormFeedback() {
  const feedback = useAuthStore((state) => state.feedback);
  if (!feedback) return null;

  return (
    <p
      id="form-feedback"
      className={`${styles.feedback} ${styles[feedback.kind]}`}
      role={feedback.kind === 'error' ? 'alert' : 'status'}
    >
      {feedback.message}
    </p>
  );
}
