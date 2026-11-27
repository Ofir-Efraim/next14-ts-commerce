import React from "react";
import styles from "./styles.module.css";
import Image from "next/image";
import Link from "next/link";
import instagram from "@assets/instagram.svg";
import facebook from "@assets/facebook.svg";
import phone from "@assets/phone.svg";

const links = [
  {
    href: "https://api.whatsapp.com/send?phone=972508489501&text&type=phone_number&app_absent=0",
    icon: phone,
    label: "וואטסאפ",
    detail: "050-848-9501",
  },
  {
    href: "https://instagram.com/zechem_glutenfreebread?igshid=YmMyMTA2M2Y=",
    icon: instagram,
    label: "אינסטגרם",
    detail: "zechem_glutenfreebread",
  },
  {
    href: "https://www.facebook.com/gil.efraim.37?mibextid=LQQJ4d",
    icon: facebook,
    label: "פייסבוק",
    detail: "צחם",
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <p className={styles.name}>צחם</p>
          <p className={styles.tagline}>לחם בריאות מזרעי צמחים</p>
          <Link href="/kosher" className={styles.kosher}>
            כשר פרווה בהשגחת הרבנות הראשית ראשון לציון
          </Link>
        </div>

        <ul className={styles.links} aria-label="יצירת קשר">
          {links.map((link) => (
            <li key={link.href}>
              <a
                rel="noopener noreferrer"
                target="_blank"
                className={styles.link}
                href={link.href}
              >
                <Image width={18} height={18} src={link.icon} alt="" />
                <span className={styles.label}>{link.label}</span>
                <span className={styles.detail} dir="ltr">
                  {link.detail}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
