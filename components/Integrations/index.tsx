import { messages } from "./messages";
import styles from "./styles.module.css";

export default function Integrations() {
  return (
    <section id="integrations" className={styles.section}>
      <h2 className={styles.heading}>{messages.heading}</h2>
      <div className={styles.grid}>
        {messages.tools.map((tool) => (
          <div key={tool} className={styles.tool}>
            <div className={styles.toolIcon} />
            <span>{tool}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
