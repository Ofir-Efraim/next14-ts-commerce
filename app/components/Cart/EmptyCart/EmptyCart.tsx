import React from "react";
import Link from "next/link";
import styles from "./styles.module.css";
import { BagIcon } from "@components/Icons/Icons";
export default function EmptyCart() {
  return (
    <div className={styles.emptyCartContainer}>
      <span className={styles.icon}>
        <BagIcon size={44} strokeWidth={1.25} />
      </span>
      <h2 className={styles.label}>העגלה ריקה</h2>
      <p className={styles.hint}>עוד לא בחרתם לחמים, עוגות או ממרחים.</p>
      <Link href="/products" className="btn btn-lg">
        חזרה למוצרים
      </Link>
    </div>
  );
}
