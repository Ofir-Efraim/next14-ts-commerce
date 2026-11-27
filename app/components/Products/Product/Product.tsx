"use client";
import { product } from "@types";
import React, { useCallback, useContext, useState } from "react";
import styles from "./styles.module.css";
import Image from "next/image";
import Sheet from "@components/Sheet/Sheet";
import Stepper from "@components/Stepper/Stepper";
import { CartContext } from "@/app/CartContext";

type productProps = {
  product: product;
  priority?: boolean;
};

export default function Product({ product, priority }: productProps) {
  const { addItem, changeQuantity, cart } = useContext(CartContext);

  // Find the item with the matching ID
  const cartItem = cart.items.find((item) => item.id === product.id);

  // If the item exists, display its quantity
  const quantity = cartItem ? cartItem.quantity : 0;

  const [isOpen, setIsOpen] = useState(false);
  const openSheet = () => setIsOpen(true);
  const closeSheet = useCallback(() => setIsOpen(false), []);

  const handleAddItem = () => {
    addItem({
      name: product.name,
      id: product.id,
      price: product.price,
      picture: product.picture,
      quantity: 1,
    });
  };
  const handleDecreaseItem = () => {
    if (quantity > 0) {
      changeQuantity(product.id, "minus");
    }
  };

  const control = (size: "sm" | "lg") =>
    quantity === 0 ? (
      <button
        type="button"
        className={`btn btn-block ${size === "sm" ? `btn-outline ${styles.add}` : "btn-lg"}`}
        onClick={handleAddItem}
        aria-label={`הוספה לעגלה: ${product.name}`}
      >
        הוספה לעגלה
      </button>
    ) : (
      <Stepper
        value={quantity}
        onIncrease={handleAddItem}
        onDecrease={handleDecreaseItem}
        label={product.name}
        size={size === "sm" ? "md" : "lg"}
      />
    );

  return (
    <>
      <Sheet open={isOpen} onClose={closeSheet} title="פרטי מוצר">
        <div className={styles.detail}>
          <div className={styles.detailMedia}>
            <Image
              src={product.picture}
              alt={product.name}
              fill
              sizes="(min-width: 720px) 20rem, 100vw"
              className={styles.image}
            />
          </div>
          <div className={styles.detailInfo}>
            <h2 className={styles.detailName}>{product.name}</h2>
            <p className={styles.detailDescription}>{product.description}</p>
            <p className={`price ${styles.detailPrice}`}>{product.price} ₪</p>
            <div className={styles.detailControl}>{control("lg")}</div>
          </div>
        </div>
      </Sheet>

      <article className={styles.card} data-in-cart={quantity > 0}>
        <div className={styles.media}>
          <Image
            src={product.picture}
            alt=""
            fill
            sizes="(min-width: 1024px) 18rem, (min-width: 720px) 30vw, 50vw"
            priority={priority}
            className={styles.image}
          />
          <button
            type="button"
            className={styles.mediaHit}
            onClick={openSheet}
            tabIndex={-1}
            aria-hidden="true"
          />
        </div>
        <button
          type="button"
          className={styles.open}
          onClick={openSheet}
        >
          <span className={styles.name}>{product.name}</span>
          <span className={styles.description}>{product.description}</span>
          <span className={`price ${styles.price}`}>{product.price} ₪</span>
        </button>
        <div className={styles.control}>{control("sm")}</div>
      </article>
    </>
  );
}
