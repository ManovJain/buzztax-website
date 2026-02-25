import { messages } from "./messages";
import styles from "./styles.module.css";

export default function FeaturesGrid() {
  return (
    <section id="use-cases" className={styles.section}>
      <h2 className={styles.heading}>{messages.heading}</h2>
      <div className={styles.grid}>
        {messages.features.map((feature) => (
          <div key={feature.title} className={styles.card}>
            <h3 className={styles.cardTitle}>{feature.title}</h3>
            <p className={styles.cardDescription}>{feature.description}</p>
            <div className={styles.cardIcons}>
              {feature.icons.map((icon, i) => (
                <span key={i}>{icon}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
