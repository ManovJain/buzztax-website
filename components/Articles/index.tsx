import { messages } from "./messages";
import styles from "./styles.module.css";

export default function Articles() {
  return (
    <section id="blog" className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.heading}>{messages.heading}</h2>
        <div className={styles.arrows}>
          <button className={styles.arrow} aria-label="Previous">
            &larr;
          </button>
          <button className={styles.arrow} aria-label="Next">
            &rarr;
          </button>
        </div>
      </div>
      <div className={styles.grid}>
        {messages.articles.map((article) => (
          <a key={article.title} href="#" className={styles.card}>
            <div className={styles.cardImage} aria-label={article.title} />
            <h3 className={styles.cardTitle}>{article.title}</h3>
          </a>
        ))}
      </div>
    </section>
  );
}
