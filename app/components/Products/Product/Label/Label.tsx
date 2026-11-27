import React from "react";
import styles from "./styles.module.css";
import { nutritionalValues } from "@/app/types";
type labelProps = {
  nutritionalValues: nutritionalValues;
};

type Row = {
  label: string;
  value: string;
  strong?: boolean;
  sub?: boolean;
  thick?: boolean;
};

export default function Label({ nutritionalValues: n }: labelProps) {
  const rows: Row[] = [
    { label: "קלוריות", value: `${n.calories}`, strong: true },
    { label: "קלוריות משומן", value: `${n.caloriesFromFat}`, sub: true },
    { label: "סך השומנים", value: `${n.fats} גרם`, strong: true, thick: true },
    { label: "שומן רווי", value: `${n.saturatedFat} גרם`, sub: true },
    { label: "שומן טראנס", value: `${n.transFat} גרם`, sub: true },
    { label: "כולסטרול", value: `${n.cholesterol} מיליגרם`, strong: true },
    { label: "נתרן", value: `${n.sodium} מיליגרם`, strong: true },
    { label: "פחמימות", value: `${n.carbs} גרם`, strong: true },
    { label: "סיבים תזונתיים", value: `${n.fiber} גרם`, sub: true },
    { label: "מתוכם סוכרים", value: `${n.sugars} גרם`, sub: true },
    { label: "חלבונים", value: `${n.protein} גרם`, strong: true },
  ];

  return (
    <section className={styles.nutrition}>
      <header className={styles.header}>
        <h3 className={styles.title}>ערכים תזונתיים</h3>
        <p className={styles.serving}>{`ערכים תזונתיים ל${n.servingSize} גרם`}</p>
      </header>
      <dl className={styles.facts}>
        {rows.map((row) => (
          <div
            key={row.label}
            className={[
              styles.row,
              row.sub ? styles.sub : "",
              row.thick ? styles.thick : "",
            ].join(" ")}
          >
            <dt className={row.strong ? styles.strong : undefined}>
              {row.label}
            </dt>
            <dd className="price">{row.value}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.ingredients}>
        <h3 className={styles.ingredientsTitle}>רכיבים</h3>
        <p>
          {n.ingredients.map((ingredient, index) => (
            <span key={ingredient}>
              {ingredient}
              {index !== n.ingredients.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
