// ------------------------------------------------------------------
// Reusable Button — REFERENCE component showing the folder pattern:
//   components/common/Button/
//     ├── Button.jsx          (the component)
//     ├── Button.module.css   (scoped styles, co-located)
//     └── index.js            (barrel export -> clean imports)
//
// Every reusable UI piece should follow this shape. If a component
// grows its own logic, add a co-located hook (e.g. useThing.js) in
// the same folder.
// ------------------------------------------------------------------
import styles from './Button.module.css';

const Button = ({
  children,
  type = 'button',
  variant = 'primary', // 'primary' | 'secondary' | 'danger'
  disabled = false,
  onClick,
  ...rest
}) => {
  return (
    <button
      type={type}
      className={`${styles.button} ${styles[variant]}`}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
