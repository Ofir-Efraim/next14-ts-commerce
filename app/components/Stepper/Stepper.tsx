"use client";
import React from "react";
import styles from "./styles.module.css";
import { MinusIcon, PlusIcon, TrashIcon } from "@components/Icons/Icons";

type StepperProps = {
  value: number;
  onIncrease: () => void;
  onDecrease: () => void;
  label: string;
  size?: "sm" | "md" | "lg";
};

export default function Stepper({
  value,
  onIncrease,
  onDecrease,
  label,
  size = "md",
}: StepperProps) {
  return (
    <div
      className={styles.stepper}
      data-size={size}
      role="group"
      aria-label={`כמות ${label}`}
    >
      <button
        type="button"
        className={styles.step}
        onClick={onIncrease}
        aria-label="הוסף לעגלה"
      >
        <PlusIcon size={18} strokeWidth={2.2} />
      </button>
      <output key={value} className={styles.value} aria-live="polite">
        {value}
      </output>
      <button
        type="button"
        className={styles.step}
        onClick={onDecrease}
        aria-label="הורד מהעגלה"
      >
        {value === 1 ? (
          <TrashIcon size={17} strokeWidth={2} />
        ) : (
          <MinusIcon size={18} strokeWidth={2.2} />
        )}
      </button>
    </div>
  );
}
