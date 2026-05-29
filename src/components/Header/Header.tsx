import styles from "./Header.module.css";

interface HeaderProps {
  tenantName: string;
}

export default function Header({ tenantName }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <h1 className={styles.name}>{tenantName}</h1>
        <p className={styles.sub}>Menú digital</p>
      </div>
    </header>
  );
}
