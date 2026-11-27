import React from "react";
import styles from "./styles.module.css";

const STEPS = ["עגלה", "פרטים", "סיכום", "תשלום"];

/** Checkout wayfinding as a plain breadcrumb: where am I, what's left. */
export default function Steps({ current }: { current: number }) {
  return (
    <ol className={styles.steps} aria-label="שלבי ההזמנה">
      {STEPS.map((label, i) => (
        <li
          key={label}
          className={styles.step}
          data-state={i < current ? "done" : i === current ? "current" : "todo"}
          aria-current={i === current ? "step" : undefined}
        >
          {label}
        </li>
      ))}
    </ol>
  );
}
