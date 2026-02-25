import { messages } from "./messages";
import styles from "./styles.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.ctaSection}>
        <h2 className={styles.heading}>{messages.heading}</h2>
        <p className={styles.subtitle}>{messages.subtitle}</p>
        <div className={styles.ctaImage} aria-label="Footer illustration" />
      </div>
      <div className={styles.bottom}>
        <nav className={styles.links}>
          {messages.links.map((link) => (
            <a key={link} href="#" className={styles.link}>
              {link}
            </a>
          ))}
        </nav>
        <span className={styles.madeWith}>{messages.madeWith}</span>
      </div>
    </footer>
  );
}
