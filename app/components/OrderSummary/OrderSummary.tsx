import React, { useContext, useEffect, useState } from "react";
import styles from "./styles.module.css";
import { CartContext } from "@/app/CartContext";
import { CustomerContext } from "@/app/CustomerContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { submitOrder, is_coupon_code_valid } from "@/app/api";
import { AxiosError } from "axios";
import Loader from "../Loader/Loader";
import Steps from "../Steps/Steps";
import {
  addressWithCity,
  deliveryFee,
  DELIVERY_MINIMUM,
} from "@/app/delivery";

export default function OrderSummary() {
  const { cart } = useContext(CartContext);
  const { orderType, customer, discountPercentage, setDiscountPercentage } =
    useContext(CustomerContext);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [couponValid, setCouponValid] = useState(false);
  useEffect(() => {
    return setDiscountPercentage(0);
  }, [setDiscountPercentage]);
  const handleOrder = async () => {
    if (orderType === "delivery" && cart.totalPrice < DELIVERY_MINIMUM) {
      alert(`מינימום הזמנה למשלוח ${DELIVERY_MINIMUM} ₪`);
      return;
    }
    setLoading(true);
    const totalProductPrice = cart.totalPrice;
    const totalDeliveryPrice =
      orderType === "delivery" ? deliveryFee(customer.deliveryCity) : 0;
    const discountedPrice = Math.floor(
      totalProductPrice * (1 - discountPercentage / 100),
    );

    const { address, pickupSpot, deliveryCity, ...customerDetails } = customer;
    const order = {
      ...customerDetails,
      ...(orderType === "delivery"
        ? { address: addressWithCity(address, deliveryCity) }
        : { pickupSpot }),
      products: cart.items,
      totalPrice: discountedPrice + totalDeliveryPrice,
      status: "new",
      bagged: false,
      paid: false,
    };

    try {
      const response = await submitOrder(order);
      setDiscountPercentage(0);
      const order_id = response.data.order_id;
      router.push(`/checkout/payment/${order_id}`);
    } catch (error: AxiosError | any) {
      alert(error.response.data.error);
    } finally {
      setLoading(false);
    }
  };

  const handleCouponCode = async (e?: React.FormEvent) => {
    e?.preventDefault();
    try {
      const response = await is_coupon_code_valid(couponCode);
      if (response.data.is_coupon_code_valid) {
        setDiscountPercentage(response.data.discount_percentage);
        setCouponValid(true);
        setCouponMessage(
          `קוד קופון תקין, חסכת ${response.data.discount_percentage}%!`,
        );
      } else {
        setDiscountPercentage(0);
        setCouponValid(false);
        setCouponMessage("קוד קופון לא תקין");
      }
    } catch (error: AxiosError | any) {
      alert("Error validating coupon code.");
    }
  };

  const totalProductPrice = cart.totalPrice;
  const totalDeliveryPrice =
    orderType === "delivery" ? deliveryFee(customer.deliveryCity) : 0;
  const discountedPrice = Math.floor(
    totalProductPrice * (1 - discountPercentage / 100),
  );
  const originalTotalPrice = totalProductPrice + totalDeliveryPrice;
  const finalPrice = discountedPrice + totalDeliveryPrice;
  const destination =
    orderType === "delivery"
      ? addressWithCity(customer.address, customer.deliveryCity)
      : customer.pickupSpot;

  return (
    <div className={`page page-narrow ${styles.page}`}>
      <Steps current={2} />
      <Link
        href={
          orderType === "delivery" ? "/checkout/delivery" : "/checkout/pickup"
        }
        className={styles.back}
      >
        עריכת פרטים
      </Link>
      <h1 className="page-title">סיכום הזמנה</h1>

      <section className={styles.receipt} aria-labelledby="summary-items">
        <h2 id="summary-items" className={styles.title}>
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
          {orderType === "delivery" && (
            <li className={styles.item}>
              <span className={styles.itemDescription}>
                {customer.deliveryCity
                  ? `משלוח ל${customer.deliveryCity}`
                  : "משלוח"}
              </span>
              <span className="price">₪ {totalDeliveryPrice}</span>
            </li>
          )}
        </ul>

        {discountPercentage !== 0 && (
          <p className={styles.discountMessage}>
            קוד קופון מומש : {discountPercentage}% הנחה על המוצרים
          </p>
        )}

        <div className={styles.totalPrice}>
          <span>מחיר כולל לתשלום</span>
          <span className={styles.amounts}>
            {discountPercentage !== 0 && (
              <s className={`price ${styles.was}`}>₪ {originalTotalPrice}</s>
            )}
            <span className={`price ${styles.amount}`}>₪ {finalPrice}</span>
          </span>
        </div>

        {destination && (
          <dl className={styles.meta}>
            <div>
              <dt>
                {orderType === "delivery" ? "כתובת משלוח" : "נקודת איסוף"}
              </dt>
              <dd>{destination}</dd>
            </div>
            <div>
              <dt>שם</dt>
              <dd>
                {customer.firstName} {customer.lastName}
              </dd>
            </div>
            <div>
              <dt>טלפון</dt>
              <dd dir="ltr">{customer.phoneNumber}</dd>
            </div>
          </dl>
        )}
      </section>

      <form className={styles.coupon} onSubmit={handleCouponCode}>
        <label htmlFor="coupon" className="field-label">
          יש לכם קוד קופון?
        </label>
        <div className={styles.couponRow}>
          <input
            id="coupon"
            type="text"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
            placeholder="הזן קוד קופון"
            className={`input ${styles.couponInput}`}
            autoComplete="off"
            enterKeyHint="done"
          />
          <button
            type="submit"
            className={`btn btn-outline ${styles.couponButton}`}
          >
            ממש קוד קופון
          </button>
        </div>
        {couponMessage && (
          <p
            className={styles.couponMessage}
            data-valid={couponValid}
            role="status"
          >
            {couponMessage}
          </p>
        )}
      </form>

      <div className={styles.placeOrder}>
        {loading && <Loader />}
        <button
          type="button"
          className={`btn btn-lg btn-block ${styles.orderButton}`}
          onClick={handleOrder}
          disabled={loading}
        >
          <span>בצע הזמנה</span>
          <span className="price">₪ {finalPrice}</span>
        </button>
      </div>
    </div>
  );
}
