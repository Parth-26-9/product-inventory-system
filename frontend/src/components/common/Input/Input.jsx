import styles from './Input.module.css';

const Input = ({
  label,
  name,
  value,
  onChange,
  error,
  type = 'text',
  multiline = false,
  ...rest
}) => {
  const fieldClass = `${styles.field} ${error ? styles.hasError : ''}`;

  return (
    <div className={fieldClass}>
      {label && (
        <label htmlFor={name} className={styles.label}>
          {label}
        </label>
      )}

      {multiline ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className={styles.control}
          rows={3}
          {...rest}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          className={styles.control}
          {...rest}
        />
      )}

      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};

export default Input;
