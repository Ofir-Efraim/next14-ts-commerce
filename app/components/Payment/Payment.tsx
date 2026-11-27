import React from "react";
import styles from "./styles.module.css";
import paybox from "@assets/paybox_logo.png";
import Image from "next/image";
import { order } from "@/app/types";
import Steps from "../Steps/Steps";
type paymentProps = {
  order: order | null;
};
export default function Payment({ order }: paymentProps) {
  return (
    <section className={styles.paymentContainer}>
      <Steps current={3} />
      <h1 className={styles.message}>תודה רבה על שבחרת בצחם</h1>

      <dl className={styles.facts}>
        <div>
          <dt>{order?.address ? "משלוח" : "איסוף"}</dt>
          <dd>
            {order?.address ? (
              <>הזמנתך תגיע לכתובת {order.address}</>
            ) : (
              <>הזמנתך תחכה לך ב{order?.pickupSpot}</>
            )}
          </dd>
        </div>
        <div>
          <dt>לתשלום</dt>
          <dd className={`price ${styles.amount}`}>
            הזמנתך היא על סך ₪{order?.totalPrice}
          </dd>
        </div>
      </dl>

      <div className={styles.pay}>
        <p className={styles.optionsMessage}>
          לתשלום בפייבוקס ניתן ללחוץ על האייקון הבא
        </p>
        <a
          rel="noopener noreferrer"
          target="_blank"
          className={`btn btn-lg btn-block ${styles.paymentButton}`}
          href="https://links.payboxapp.com/G2TeFvil0Ub"
        >
          <Image width={28} height={28} src={paybox} alt="" />
          תשלום ב-PayBox
        </a>
      </div>
    </section>
  );
}
