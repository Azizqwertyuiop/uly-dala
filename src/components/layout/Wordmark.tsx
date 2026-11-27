import { assetUrl } from "@/lib/assets/url";
import styles from "./Wordmark.module.css";

/*
 * Логотип ULY DALA (от заказчика, 27.11.2026): горы с солнцем + надпись.
 * Маски PNG (scripts/brand-logo.mjs), цвет — currentColor: знак сам подстраивается под тон секции.
 * Ширину задаёт className; имя для скринридера — у ссылки-обёртки.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={`${styles.logo} ${className ?? ""}`}
      aria-hidden="true"
      style={
        {
          "--logo-mark": `url(${assetUrl("/assets/brand/logo-mark.png")})`,
          "--logo-text": `url(${assetUrl("/assets/brand/logo-text.png")})`,
        } as React.CSSProperties
      }
    >
      <span className={styles.mark} />
      <span className={styles.text} />
    </span>
  );
}
