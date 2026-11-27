"use client";
import React, { useContext } from "react";
import styles from "./styles.module.css";
import { CartContext } from "@/app/CartContext";
import { BagIcon } from "@components/Icons/Icons";

export default function CartIcon() {
  const { cart } = useContext(CartContext);
  const count = cart.totalItems;
  return (
    <span className={styles.wrap}>
      <BagIcon size={24} />
      {count > 0 && (
        <span className={styles.count} aria-hidden="true">
          {count}
        </span>
      )}
      <span className="visually-hidden">
        {count > 0 ? `עגלה, ${count} פריטים` : "עגלה ריקה"}
      </span>
    </span>
  );
}
