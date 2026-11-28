"use client";
import { product } from "@types";
import Products from "@components/Products/Products";
import { useContext, useEffect, useState } from "react";
import { getProducts } from "../api";
import Link from "next/link";
import styles from "./styles.module.css";
import { CartContext } from "../CartContext";

export default function Home() {
  const [products, setProducts] = useState<product[]>([]);
  const { cart } = useContext(CartContext);
  const fetchProducts = async () => {
    const res = await getProducts();
    setProducts(res.data.products);
  };
  useEffect(() => {
    fetchProducts();
  }, []);
  return (
    <main>
      <div className={`page ${styles.page}`}>
        <header className={styles.head}>
          <h1 className={styles.title}>המוצרים שלנו</h1>
          <p className={styles.note}>
            כל המוצרים טבעוניים, ללא גלוטן וללא סוכר. מינימום הזמנה 60 ₪, ולמשלוח 120 ₪.
          </p>
        </header>
        {products.length > 0 ? (
          <Products products={products} />
        ) : (
          <div className={styles.skeleton} role="status" aria-label="טוען מוצרים">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={styles.skelCard}>
                <div className={styles.skelImg} />
                <div className={styles.skelLine} />
                <div className={styles.skelLineShort} />
              </div>
            ))}
          </div>
        )}
      </div>
      {products.length > 0 && (
        <div className={styles.dock}>
          <div className={styles.dockInner}>
            <p className={styles.summary}>
              <span className={styles.summaryCount}>
                {cart.totalItems === 0
                  ? "העגלה ריקה"
                  : cart.totalItems === 1
                  ? "פריט אחד בעגלה"
                  : `${cart.totalItems} פריטים בעגלה`}
              </span>
              <span className={`price ${styles.total}`}>
                {cart.totalPrice} ₪
              </span>
            </p>
            <Link href="/cart" className={`btn ${styles.cartButton}`}>
              מעבר לעגלה
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
