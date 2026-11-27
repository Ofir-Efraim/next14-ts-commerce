import React from "react";
import styles from "./styles.module.css";

const items = [
  { what: "עוגות", how: "העוגות טריות נא לשמור במקרר." },
  {
    what: "לחמים",
    how: "לחמים לשמור במקפיא - לשימוש לשים בטוסטר קופץ / תנור על חום גבוה (הקרספיות מקפיצה טעמים חבל על הזמן).",
  },
  {
    what: "תחתיות פיצה",
    how: "תחתיות פיצה לשמור במקפיא - לשימוש למרוח רטבים וגבינות טבעוניות / או כל דבר אחר שחשקה נפשכם מעל. לשים בתנור ב 200 מעלות ל 15-17 דקות.",
  },
  { what: "ממרחים", how: "ממרחים - לשמור בקרור." },
];

export default function Instructions() {
  return (
    <section className={styles.container} aria-labelledby="storage-title">
      <h2 id="storage-title" className={styles.title}>
        הנחיות לאחסנה ושימוש
      </h2>
      <p className={styles.intro}>
        למוצרים שלנו - צחם לחמי בריאות , ללא חומרים משמרים או מייצבים ומחומרים
        טיבעיים בלבד יש הנחיות שחשוב לנו להעביר ללקוחות ברכישה הראשונית.
      </p>
      <p className={styles.note}>לתשומת ליבך 😍</p>
      <dl className={styles.list}>
        {items.map((item) => (
          <div key={item.what} className={styles.row}>
            <dt>{item.what}</dt>
            <dd>{item.how}</dd>
          </div>
        ))}
      </dl>
      <p className={styles.signoff}>
        לבריאות🥬
        <br />
        {'"צחם" לחמי בריאות מזרעי צמחים 😍'}
      </p>
    </section>
  );
}
