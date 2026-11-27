import React from "react";
import Link from "next/link";
import styles from "./styles.module.css";

type checkoutButtonProps = {
  text: string;
  detail?: string;
  cost: string;
  href: string;
};

export default function CheckoutButton({
  text,
  detail,
  cost,
  href,
}: checkoutButtonProps) {
  return (
    <Link href={href} className={styles.button}>
      <span className={styles.text}>
        <span className={styles.label}>{text}</span>
        {detail && <span className={styles.detail}>{detail}</span>}
      </span>
      <span className={`price ${styles.cost}`}>{cost}</span>
    </Link>
  );
}
