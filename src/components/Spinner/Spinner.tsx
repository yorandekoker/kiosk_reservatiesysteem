import styles from "./Spinner.module.css";

const Spinner = () => {
  return (
    <div className={styles.spinner} role="status" aria-label="Verwerken...">
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className={styles.bar} style={{ "--i": i } as React.CSSProperties} />
      ))}
    </div>
  );
};

export default Spinner;
