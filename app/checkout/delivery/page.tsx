"use client";
import { CartContext } from "@/app/CartContext";
import { CustomerContext } from "@/app/CustomerContext";
import CheckoutForm from "@/app/components/CheckoutForm/CheckoutForm";
import { useRouter } from "next/navigation";
import { useContext, useEffect } from "react";
import { DELIVERY_MINIMUM } from "@/app/delivery";
export default function Home() {
  const { setOrderType, setCustomer } = useContext(CustomerContext);
  const { cart } = useContext(CartContext);
  const router = useRouter();
  useEffect(() => {
    setOrderType("delivery");
    setCustomer((prev) => {
      const next = { ...prev };
      delete next.pickupSpot;
      return next;
    });
  }, [setCustomer, setOrderType]);
  const belowMinimum = cart.totalPrice < DELIVERY_MINIMUM;
  useEffect(() => {
    if (cart.items.length === 0) {
      if (typeof window !== "undefined") {
        router.push("/products");
      }
    } else if (belowMinimum) {
      router.push("/checkout");
    }
  }, [cart.items.length, belowMinimum, router]);
  return (
    <main>
      {cart.items.length === 0 ? (
        <p className="redirect-note">עגלה ריקה, עובר למוצרים ...</p>
      ) : belowMinimum ? (
        <p className="redirect-note">
          מינימום {DELIVERY_MINIMUM} ₪ למשלוח, חוזר לבחירת אופן קבלה ...
        </p>
      ) : (
        <CheckoutForm />
      )}
    </main>
  );
}
