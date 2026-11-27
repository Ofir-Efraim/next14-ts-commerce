import React from "react";
import styles from "./styles.module.css";
export default function Loader() {
  return (
    <div className={styles.backdrop} role="alertdialog" aria-busy="true" aria-label="מבצע הזמנה">
      <div className={styles.loaderContainer}>
        <span className={styles.spinner} aria-hidden="true" />
        <p className={styles.text}>מבצע הזמנה</p>
      </div>
    </div>
  );
}
