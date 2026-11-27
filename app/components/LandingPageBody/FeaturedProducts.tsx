"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./styles.module.css";
import { getProducts } from "@/app/api";
import { product } from "@types";

export default function FeaturedProducts() {
  const [products, setProducts] = useState<product[]>([]);

  useEffect(() => {
    getProducts()
      .then((res) => setProducts(res.data.products ?? []))
      .catch(() => setProducts([]));
  }, []);

  if (products.length === 0) return null;

  return (
    <section className={styles.featured} aria-labelledby="featured-title">
      <div className={styles.featuredHead}>
        <h2 id="featured-title" className={styles.featuredTitle}>
          מוצרים
        </h2>
        <Link href="/products" className={styles.allLink}>
          לכל {products.length} המוצרים
        </Link>
      </div>
      <ul className={styles.grid}>
        {products.slice(0, 4).map((p) => (
          <li key={p.id}>
            <Link href="/products" className={styles.item}>
              <div className={styles.itemMedia}>
                <Image
                  src={p.picture}
                  alt={p.name}
                  fill
                  sizes="(min-width: 1024px) 18rem, 50vw"
                  className={styles.itemImg}
                />
              </div>
              <span className={styles.itemName}>{p.name}</span>
              <span className={`price ${styles.itemPrice}`}>{p.price} ₪</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
