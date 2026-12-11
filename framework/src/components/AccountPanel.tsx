import { useAuthStore } from '../store/authStore.ts';
import { AuthCard } from './AuthCard.tsx';
import { Button } from './Button.tsx';
import { FormFeedback } from './FormFeedback.tsx';
import styles from './AccountPanel.module.css';

export function AccountPanel() {
  const user = useAuthStore((state) => state.currentUser);
  const logout = useAuthStore((state) => state.logout);
  if (!user) return null;

  return (
    <AuthCard title={`С возвращением, ${user.email}`}>
      <div className={styles.content}>
        <FormFeedback />
        <Button onClick={logout}>Выйти</Button>
      </div>
    </AuthCard>
  );
}
