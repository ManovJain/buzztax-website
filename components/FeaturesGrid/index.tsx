import type { Icon } from "@phosphor-icons/react";
import {
  PencilLine,
  Robot,
  MagnifyingGlass,
  Lightbulb,
  CurrencyDollar,
  ChartBar,
  ShieldCheck,
  ClipboardText,
  Bell,
  CalendarBlank,
  CalendarCheck,
  Sun,
} from "@phosphor-icons/react/dist/ssr";
import { messages } from "./messages";
import styles from "./styles.module.css";

const iconMap: Record<string, Icon> = {
  PencilLine,
  Robot,
  MagnifyingGlass,
  Lightbulb,
  CurrencyDollar,
  ChartBar,
  ShieldCheck,
  ClipboardText,
  Bell,
  CalendarBlank,
  CalendarCheck,
  Sun,
};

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
              {feature.icons.map((iconName, i) => {
                const Icon = iconMap[iconName];
                return Icon ? <Icon key={i} size={20} /> : null;
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
