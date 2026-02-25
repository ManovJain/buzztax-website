import Button from "../Button";
import { messages } from "./messages";
import styles from "./styles.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <a href="/" className={styles.brand}>
        {messages.brand}
      </a>
      <nav className={styles.nav}>
        <a href="#pricing" className={styles.navLink}>
          {messages.pricing}
        </a>
        <Button variant="secondary" size="md" href="#login">
          {messages.login}
        </Button>
        <Button variant="dark" size="md" href="#signup">
          {messages.signUp}
        </Button>
      </nav>
    </header>
  );
}
