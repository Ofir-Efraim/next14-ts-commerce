"use client";
import React, { useContext } from "react";
import styles from "./styles.module.css";
import { cartItem } from "@types";
import Image from "next/image";
import { CartContext } from "@/app/CartContext";
import Stepper from "@components/Stepper/Stepper";

type cartItemProps = {
  item: cartItem;
};
export default function CartItem({ item }: cartItemProps) {
  const { clearItem, changeQuantity } = useContext(CartContext);
  return (
    <li className={styles.itemContainer}>
      <div className={styles.media}>
        <Image
          src={item.picture}
          alt={item.name}
          fill
          sizes="6rem"
          className={styles.image}
        />
      </div>
      <div className={styles.body}>
        <div className={styles.top}>
          <h2 className={styles.name}>{item.name}</h2>
          <button
            type="button"
            onClick={() => clearItem(item.id)}
            className={styles.remove}
            aria-label={`הסר פריט: ${item.name}`}
          >
            הסר
          </button>
        </div>
        <p className={`price ${styles.unit}`}>{item.price} ₪ ליחידה</p>
        <div className={styles.bottom}>
          <Stepper
            value={item.quantity}
            onIncrease={() => changeQuantity(item.id, "plus")}
            onDecrease={() => changeQuantity(item.id, "minus")}
            label={item.name}
            size="sm"
          />
          <p className={`price ${styles.price}`}>₪ {item.price * item.quantity}</p>
        </div>
      </div>
    </li>
  );
}
