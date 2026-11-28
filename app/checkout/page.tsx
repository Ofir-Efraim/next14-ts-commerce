"use client";
import styles from "./styles.module.css";
import CheckoutButton from "../components/CheckoutButton/CheckoutButton";
import Steps from "../components/Steps/Steps";
import { CartContext } from "@/app/CartContext";
import { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
export default function Home() {
  const { cart } = useContext(CartContext);
  const router = useRouter();
  useEffect(() => {
    if (cart.items.length === 0) {
      if (typeof window !== "undefined") {
        router.push("/products");
      }
    }
  }, [cart.items.length, router]);
  return (
    <main>
      {cart.items.length === 0 ? (
        <p className="redirect-note">עגלה ריקה, עובר למוצרים ...</p>
      ) : (
        <div className="page page-narrow">
          <Steps current={1} />
          <h1 className="page-title">איך תרצו לקבל את ההזמנה?</h1>
          <div className={styles.buttonsContainer}>
            <CheckoutButton
              href="/checkout/delivery"
              text="משלוח"
              detail="לראשון לציון, רחובות, נס ציונה, תל אביב והרצליה"
              cost="30-40 ₪"
            />
            <CheckoutButton
              href="/checkout/pickup"
              text="איסוף עצמי \ בחר נקודת איסוף"
              detail="מאחת מנקודות האיסוף"
              cost="ללא עלות"
            />
          </div>
        </div>
      )}
    </main>
  );
}
