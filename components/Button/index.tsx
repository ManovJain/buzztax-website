import styles from "./styles.module.css";

type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "dark";
  size?: "sm" | "md" | "lg";
  href?: string;
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
}: ButtonProps) {
  const className = `${styles.button} ${styles[variant]} ${styles[size]}`;

  if (href) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return <button className={className}>{children}</button>;
}
