import styles from './Tag.module.css';

const Tag = ({ children }) => <span className={styles.tag}>{children}</span>;

export default Tag;
