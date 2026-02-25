import { Paperclip, ArrowUp } from "@phosphor-icons/react/dist/ssr";
import { messages } from "./messages";
import styles from "./styles.module.css";

export default function Hero() {
  return (
    <section id="buzztax" className={styles.hero}>
      <h1 className={styles.heading}>{messages.heading}</h1>
      <p className={styles.description}>{messages.description}</p>
      <a href="#" className={styles.cta}>
        {messages.cta}
      </a>
      <div className={styles.imageSection}>
        <div className={styles.floatingCard}>
          <div className={styles.floatingCardText}>
            Calculate my R&D tax credit for Q4 expenses |
          </div>
          <div className={styles.floatingCardBar}>
            <span className={styles.floatingCardIcon}>
              <Paperclip size={20} />
            </span>
            <div className={styles.floatingCardSend}>
              <ArrowUp size={16} weight="bold" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
