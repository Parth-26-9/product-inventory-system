import styles from './MultiSelect.module.css';
import { useMultiSelect } from './useMultiSelect.js';

const MultiSelect = ({ options = [], selected = [], onChange, placeholder = 'Select…' }) => {
  const { isOpen, toggleOpen, containerRef } = useMultiSelect();

  const toggleValue = (value) => {
    if (selected.includes(value)) {
      onChange(selected.filter((v) => v !== value));
    } else {
      onChange([...selected, value]);
    }
  };

  const selectedLabels = options
    .filter((option) => selected.includes(option.value))
    .map((option) => option.label);

  return (
    <div className={styles.wrapper} ref={containerRef}>
      <button type="button" className={styles.control} onClick={toggleOpen}>
        <span className={selectedLabels.length ? '' : styles.placeholder}>
          {selectedLabels.length ? selectedLabels.join(', ') : placeholder}
        </span>
        <span className={styles.caret}>▾</span>
      </button>

      {isOpen && (
        <ul className={styles.menu}>
          {options.length === 0 && <li className={styles.empty}>No options</li>}
          {options.map((option) => (
            <li key={option.value} className={styles.option}>
              <label className={styles.optionLabel}>
                <input
                  type="checkbox"
                  checked={selected.includes(option.value)}
                  onChange={() => toggleValue(option.value)}
                />
                {option.label}
              </label>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MultiSelect;
