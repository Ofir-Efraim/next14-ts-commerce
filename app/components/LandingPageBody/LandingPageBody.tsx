import React from "react";
import styles from "./styles.module.css";
import Cover from "@assets/cover.jpg";
import Image from "next/image";
import Link from "next/link";
import FeaturedProducts from "./FeaturedProducts";

export default function LandingPageBody() {
  return (
    <>
      <div className={styles.intro}>
        {/* The loaves: edge to edge on phones, framed beside the text on desktop. */}
        <div className={styles.loafFrame}>
          <div className={styles.loaf}>
            <Image
              src={Cover}
              alt="לחמי צחם פרוסים על קרש עץ, עם משמשים ואגוזי מלך"
              sizes="(min-width: 1024px) 60vw, (min-width: 720px) 106vw, 150vw"
              priority
              className={styles.loafImg}
            />
          </div>
        </div>

        <section className={styles.hero}>
          <h1 className={styles.title}>ברוכים הבאים לצחם</h1>
          <div className={styles.heroSide}>
            <p className={styles.lede}>
              לחם בריאות מזרעי צמחים, משלושה-ארבעה רכיבים טבעיים. טבעוני, ללא
              גלוטן, ללא סוכר או תחליפי סוכר.
            </p>
            <Link className="btn btn-lg" href={"/products"}>
              להזמנות אונליין
            </Link>
          </div>
        </section>
      </div>

      <section className={styles.about} aria-labelledby="about-title">
        <h2 id="about-title" className={styles.aboutTitle}>
          על צחם
        </h2>
        <p className={styles.aboutText}>
          נעים מאוד ! אנו נרגשים להציג את ״צחם ״ - לחם בריאות מזרעי צמחים .
          המותג צחם נולד מאהבה כפולה וגדולה האחת לאישתי והשניה לבריאות . אהבה
          שסחפה אחריה רבים מהחברים ובני משפחה והמשיכה להתפתח ולגדול לכלל הלקוחות
          שהם מזמן חברים ! המוצרים של צחם פותחו ומיוצרים בדגש על 3-4 רכיבים
          טבעיים, תחת הדגש של הכי קרוב לטבע! כלל המוצרים טבעוניים, ללא גלוטן ללא
          סוכר או תחליפי סוכר . מזמינים אתכם להתמכר ולהתאהב בצחם❤️
        </p>

        {/* The brand's own drawn marks, cropped from the same collage */}
        <div className={styles.marks}>
          <div
            className={styles.mark}
            role="img"
            aria-label="ללא גלוטן, ללא סוכר, ללא קמח"
          >
            <Image
              src={Cover}
              alt=""
              sizes="(min-width: 720px) 80vw, 220vw"
              className={`${styles.markImg} ${styles.markStart}`}
            />
          </div>
          <div
            className={styles.mark}
            role="img"
            aria-label="טבעוני, ללא חומרים משמרים או מייצבים, ללא צבעי מאכל"
          >
            <Image
              src={Cover}
              alt=""
              sizes="(min-width: 720px) 80vw, 220vw"
              className={`${styles.markImg} ${styles.markEnd}`}
            />
          </div>
        </div>
      </section>

      <FeaturedProducts />
    </>
  );
}
