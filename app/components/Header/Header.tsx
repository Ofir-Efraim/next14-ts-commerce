import React from "react";
import styles from "./styles.module.css";
import CartIcon from "@components/CartIcon/CartIcon";
import Image from "next/image";
import logo from "@assets/logo.jpg";
import Link from "next/link";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href={"/"} className={styles.brand} aria-label="צחם, לעמוד הבית">
          <Image src={logo} alt="" width={40} height={40} priority className={styles.logo} />
          <span className={styles.wordmark}>צחם</span>
        </Link>

        <nav className={styles.nav} aria-label="ניווט ראשי">
          <Link href={"/products"} className={styles.navLink}>
            מוצרים
          </Link>
          <Link
            href={"/kosher"}
            className={styles.navLink}
            title="כשר פרווה בהשגחת הרבנות הראשית ראשון לציון"
          >
            כשר פרווה
          </Link>
          <Link href={"/cart"} className={styles.cart}>
            <CartIcon />
          </Link>
        </nav>
      </div>
    </header>
  );
}
