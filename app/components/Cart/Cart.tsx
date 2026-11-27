"use client";
import React, { useContext } from "react";
import styles from "./styles.module.css";
import { CartContext } from "@/app/CartContext";
import CartItem from "@components/Cart/CartItem/CartItem";
import CartDetails from "@components/Cart/CartDetails/CartDetails";
import EmptyCart from "@components/Cart/EmptyCart/EmptyCart";
export default function Cart() {
  const { cart } = useContext(CartContext);
  const empty = cart.items.length === 0;
  return (
    <div className="page">
      <header className={styles.head}>
        <h1 className={styles.title}>העגלה שלך</h1>
        {!empty && (
          <span className={styles.count}>
            {cart.totalItems === 1 ? "פריט אחד" : `${cart.totalItems} פריטים`}
          </span>
        )}
      </header>
      {empty ? (
        <EmptyCart />
      ) : (
        <div className={styles.cartContainer}>
          <ul className={styles.cartItemsContainer}>
            {cart.items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </ul>
          <div className={styles.cartDetailsContainer}>
            <CartDetails />
          </div>
        </div>
      )}
    </div>
  );
}
