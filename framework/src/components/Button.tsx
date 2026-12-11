import type { ComponentPropsWithoutRef } from 'react';
import styles from './Button.module.css';

type ButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'style'> & {
  variant?: 'default' | 'primary';
};

export function Button({ children, type = 'button', variant = 'default', ...props }: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`${styles.button} ${variant === 'primary' ? styles.primary : ''}`}
    >
      <span className={styles.text}>{children}</span>
    </button>
  );
}
