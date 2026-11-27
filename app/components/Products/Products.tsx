import { product } from "@/app/types";
import Product from "@components/Products/Product/Product";
import React from "react";
import styles from "./styles.module.css";
type productsProps = {
  products: product[];
};
export default function Products({ products }: productsProps) {
  return (
    <div className={styles.grid}>
      {products.map((product, i) => (
        <Product key={product.id} product={product} priority={i < 2} />
      ))}
    </div>
  );
}
