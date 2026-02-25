import { messages } from "./messages";
import styles from "./styles.module.css";

export default function Screenshot() {
  return (
    <section id="product" className={styles.section}>
      <div className={styles.wrapper}>
        <div className={styles.imageContainer}>
          <div className={styles.screenshotOverlay}>
            <div className={styles.overlayBar}>
              <div className={styles.dot} />
              <div className={styles.dot} />
              <div className={styles.dot} />
            </div>
            <div className={styles.overlayLines}>
              <div className={styles.line} style={{ width: "70%" }} />
              <div className={styles.line} style={{ width: "90%" }} />
              <div className={styles.line} style={{ width: "60%" }} />
              <div className={styles.line} style={{ width: "80%" }} />
              <div className={styles.line} style={{ width: "50%" }} />
            </div>
          </div>
        </div>
        <p className={styles.caption}>{messages.caption}</p>
      </div>
    </section>
  );
}
