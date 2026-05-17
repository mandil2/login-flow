import styles from './Illustration.module.css';

export function Illustration() {
  return (
    <div className={styles.wrapper}>
      <img
        src="/figma-illustration.svg"
        className={styles.svg}
        alt=""
        aria-hidden="true"
      />
    </div>
  );
}
