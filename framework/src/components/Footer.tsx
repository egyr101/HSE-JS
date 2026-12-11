import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.text}>Copyright © 2026. Формочка</p>
      </div>
    </footer>
  );
}
