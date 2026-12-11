import { AccountPanel } from './components/AccountPanel.tsx';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';
import { LoginForm } from './components/LoginForm.tsx';
import { useAuthStore } from './store/authStore.ts';
import styles from './App.module.css';

export function App() {
  const isAuthorized = useAuthStore((state) => state.currentUser !== null);

  return (
    <div className={styles.container}>
      <Header />
      <main className={styles.content}>{isAuthorized ? <AccountPanel /> : <LoginForm />}</main>
      <Footer />
    </div>
  );
}
