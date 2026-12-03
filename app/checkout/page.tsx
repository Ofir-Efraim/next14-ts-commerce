"use client";
import styles from "./styles.module.css";
import CheckoutButton from "../components/CheckoutButton/CheckoutButton";
import Steps from "../components/Steps/Steps";
import { CartContext } from "@/app/CartContext";
import { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  DELIVERY_MINIMUM,
  MAX_DELIVERY_FEE,
  MIN_DELIVERY_FEE,
} from "@/app/delivery";
export default function Home() {
  const { cart } = useContext(CartContext);
  const router = useRouter();
  const deliveryMissing = Math.max(0, DELIVERY_MINIMUM - cart.totalPrice);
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
              detail={
                deliveryMissing > 0
                  ? `מינימום ${DELIVERY_MINIMUM} ₪ למשלוח. חסרים עוד ${deliveryMissing} ₪.`
                  : "ראשון לציון והסביבה, מרכז, שפלה וירושלים"
              }
              cost={`${MIN_DELIVERY_FEE}-${MAX_DELIVERY_FEE} ₪`}
              disabled={deliveryMissing > 0}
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
