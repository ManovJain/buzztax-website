import { messages } from "./messages";
import styles from "./styles.module.css";

export default function CommandCenter() {
  return (
    <section id="command-center" className={styles.section}>
      <h2 className={styles.heading}>{messages.heading}</h2>
      {messages.features.map((feature) => (
        <div key={feature.title} className={styles.feature}>
          <div
            className={styles.featureImage}
            aria-label={`${feature.title} screenshot`}
          />
          <div className={styles.featureContent}>
            <h3 className={styles.featureTitle}>{feature.title}</h3>
            <p className={styles.featureDescription}>{feature.description}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
