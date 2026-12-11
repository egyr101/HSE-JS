import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <p className={styles.text}>Самая крутая форма аутх эвер</p>
      </div>
    </header>
  );
}
