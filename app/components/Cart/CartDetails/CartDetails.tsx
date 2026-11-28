"use client";
import React, { useContext } from "react";
import styles from "./styles.module.css";
import { CartContext } from "@/app/CartContext";
import Link from "next/link";
import { DELIVERY_MINIMUM } from "@/app/delivery";

const MINIMUM_ORDER = 60;

export default function CartDetails() {
  const { cart, clearCart } = useContext(CartContext);
  const blocked = cart.items.length === 0 || cart.totalPrice < MINIMUM_ORDER;
  const missing = Math.max(0, MINIMUM_ORDER - cart.totalPrice);
  return (
    <section className={styles.detailsContainer} aria-labelledby="cart-summary">
      <h2 id="cart-summary" className={styles.title}>
        סיכום פריטים
      </h2>
      <ul className={styles.lines}>
        {cart.items.map((item) => (
          <li key={item.id} className={styles.item}>
            <span className={styles.itemDescription}>
              {item.name}
              <span className={styles.qty}>× {item.quantity}</span>
            </span>
            <span className="price">₪ {item.price * item.quantity}</span>
          </li>
        ))}
      </ul>
      <div className={styles.totalPrice}>
        <span>מחיר כולל לתשלום</span>
        <span className={`price ${styles.amount}`}>₪ {cart.totalPrice}</span>
      </div>

      <p className={styles.minimum} data-met={!blocked}>
        {blocked
          ? `מינימום הזמנה 60 שקלים. חסרים עוד ₪${missing}.`
          : "מינימום הזמנה 60 שקלים."}{" "}
        {`למשלוח מינימום ${DELIVERY_MINIMUM} שקלים.`}
      </p>

      <div className={styles.actions}>
        <Link
          className="btn btn-lg btn-block"
          href={"/checkout"}
          aria-disabled={blocked}
          tabIndex={blocked ? -1 : undefined}
        >
          המשך הזמנה
        </Link>
        <div className={styles.secondary}>
          <Link className={styles.textAction} href={"/products"}>
            חזרה למוצרים
          </Link>
          <button
            type="button"
            className={styles.textAction}
            onClick={() => clearCart()}
          >
            נקה עגלה
          </button>
        </div>
      </div>
    </section>
  );
}
