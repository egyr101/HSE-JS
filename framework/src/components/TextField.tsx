import styles from './TextField.module.css';

interface TextFieldProps {
  id: string;
  type: 'email' | 'password';
  label: string;
  value: string;
  onChange: (value: string) => void;
  hasError: boolean;
}

export function TextField({ id, type, label, value, onChange, hasError }: TextFieldProps) {
  return (
    <>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        name={type === 'email' ? 'email' : 'password'}
        type={type}
        required
        placeholder={label}
        className={styles.input}
        value={value}
        autoComplete={type === 'email' ? 'username' : 'current-password'}
        aria-invalid={hasError || undefined}
        aria-describedby={hasError ? 'form-feedback' : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
    </>
  );
}
